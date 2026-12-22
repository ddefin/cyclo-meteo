// Notification web chiffrée (RFC 8291, aes128gcm) et signée (VAPID, RFC 8292), avec WebCrypto seulement.
const te = new TextEncoder();
export const b64 = b => btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
export const unb64 = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/")), c => c.charCodeAt(0));
const concat = (...a) => { const o = new Uint8Array(a.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of a) { o.set(x, i); i += x.length; } return o; };
const EC = { name: "ECDH", namedCurve: "P-256" }, SIG = { name: "ECDSA", namedCurve: "P-256" };

export async function nouvellesCles() {
  const k = await crypto.subtle.generateKey(SIG, true, ["sign", "verify"]);
  return { publique: b64(await crypto.subtle.exportKey("raw", k.publicKey)), jwk: await crypto.subtle.exportKey("jwk", k.privateKey) };
}

async function hkdf(sel, ikm, info, n) {
  const k = await crypto.subtle.importKey("raw", ikm, "HKDF", false, ["deriveBits"]);
  return new Uint8Array(await crypto.subtle.deriveBits({ name: "HKDF", hash: "SHA-256", salt: sel, info }, k, n * 8));
}

export async function chiffrer(texte, p256dh, auth) {
  const ua = unb64(p256dh), secret = unb64(auth);
  const eph = await crypto.subtle.generateKey(EC, true, ["deriveBits"]);
  const as = new Uint8Array(await crypto.subtle.exportKey("raw", eph.publicKey));
  const uaKey = await crypto.subtle.importKey("raw", ua, EC, false, []);
  const ecdh = new Uint8Array(await crypto.subtle.deriveBits({ name: "ECDH", public: uaKey }, eph.privateKey, 256));
  const ikm = await hkdf(secret, ecdh, concat(te.encode("WebPush: info\0"), ua, as), 32);
  const sel = crypto.getRandomValues(new Uint8Array(16));
  const cek = await hkdf(sel, ikm, te.encode("Content-Encoding: aes128gcm\0"), 16);
  const nonce = await hkdf(sel, ikm, te.encode("Content-Encoding: nonce\0"), 12);
  const cle = await crypto.subtle.importKey("raw", cek, "AES-GCM", false, ["encrypt"]);
  const corps = new Uint8Array(await crypto.subtle.encrypt({ name: "AES-GCM", iv: nonce }, cle, concat(te.encode(texte), new Uint8Array([2]))));
  return concat(sel, new Uint8Array([0, 0, 16, 0]), new Uint8Array([as.length]), as, corps); // taille d'enregistrement 4096
}

export async function jeton(endpoint, cles, sujet) {
  const j = o => b64(te.encode(JSON.stringify(o)));
  const base = j({ typ: "JWT", alg: "ES256" }) + "." + j({ aud: new URL(endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: sujet });
  const k = await crypto.subtle.importKey("jwk", cles.jwk, SIG, false, ["sign"]);
  return base + "." + b64(await crypto.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, k, te.encode(base)));
}

// Seuls les vrais services de notification sont acceptés : la fonction ne doit pas pouvoir appeler n'importe quelle adresse.
export function serviceConnu(endpoint) {
  try {
    const u = new URL(endpoint);
    return u.protocol === "https:" && !u.port && !u.username && /(^|\.)(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)$/.test(u.hostname);
  } catch { return false; }
}

// Renvoie le code HTTP du service (201 = accepté, 404/410 = abonnement supprimé) et son message.
export async function envoyer(abo, message, cles, sujet, dureeVie = 4 * 3600) {
  const r = await fetch(abo.endpoint, {
    method: "POST", redirect: "manual", signal: AbortSignal.timeout(10000),
    headers: {
      Authorization: `vapid t=${await jeton(abo.endpoint, cles, sujet)}, k=${cles.publique}`,
      "Content-Encoding": "aes128gcm", "Content-Type": "application/octet-stream", TTL: String(dureeVie), Urgency: "high"
    },
    body: await chiffrer(JSON.stringify(message), abo.p256dh, abo.auth)
  });
  return { code: r.status, texte: (await r.text()).slice(0, 200) };
}
