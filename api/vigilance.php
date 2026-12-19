<?php
// Vigilance météo officielle des pays européens, relayée par MeteoAlarm (EUMETNET) au format CAP.
//   api/vigilance.php            → France (Météo-France), comme avant
//   api/vigilance.php?pays=es    → Espagne (AEMET), etc. ; &lang=fr|en|es choisit la langue des textes
// Les flux publics https://feeds.meteoalarm.org/api/v1/warnings/feeds-<pays> n'ont pas d'en-tête CORS :
// ce relais les lit côté serveur, les garde 10 minutes en cache et ne renvoie que l'essentiel.
// Le calcul des niveaux se fait dans js/vigilance.js.
declare(strict_types=1);
date_default_timezone_set('Europe/Paris');
@ini_set('memory_limit', '256M');
@set_time_limit(60);

// code ISO → nom du flux MeteoAlarm
const FLUX = [
    'fr' => 'france', 'es' => 'spain', 'pt' => 'portugal', 'it' => 'italy', 'de' => 'germany', 'be' => 'belgium',
    'nl' => 'netherlands', 'lu' => 'luxembourg', 'ch' => 'switzerland', 'at' => 'austria', 'ad' => 'andorra',
    'gb' => 'united-kingdom', 'ie' => 'ireland', 'dk' => 'denmark', 'no' => 'norway', 'se' => 'sweden', 'fi' => 'finland',
    'pl' => 'poland', 'cz' => 'czechia', 'sk' => 'slovakia', 'si' => 'slovenia', 'hr' => 'croatia', 'hu' => 'hungary',
    'gr' => 'greece', 'ro' => 'romania', 'bg' => 'bulgaria', 'rs' => 'serbia', 'ee' => 'estonia', 'lv' => 'latvia',
    'lt' => 'lithuania', 'is' => 'iceland', 'mt' => 'malta', 'cy' => 'cyprus', 'ba' => 'bosnia-herzegovina',
    'me' => 'montenegro', 'mk' => 'republic-of-north-macedonia', 'md' => 'moldova',
];
const LANGUES = ['fr', 'en', 'es'];
const TTL = 600;          // secondes
const GARDE = 48 * 3600;  // France : bulletins plus anciens ignorés

$pays = strtolower((string) ($_GET['pays'] ?? 'fr'));
$lang = strtolower((string) ($_GET['lang'] ?? 'fr'));
if (!isset(FLUX[$pays])) { http_response_code(400); header('Content-Type: application/json; charset=utf-8'); echo '{"erreur":"pays inconnu"}'; exit; }
if (!in_array($lang, LANGUES, true)) $lang = 'fr';
if ($pays === 'fr') $lang = 'fr';   // les bulletins de Météo-France restent en français

$dir = is_writable(__DIR__) ? __DIR__ : sys_get_temp_dir();
$cacheDe = fn(string $l) => $dir . '/.cache-vigilance' . ($pays === 'fr' ? '' : "-$pays-$l") . '.json';
$cache = $cacheDe($lang);

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function lire(string $url): ?string {
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_TIMEOUT => 40,
            CURLOPT_CONNECTTIMEOUT => 6,
            CURLOPT_ENCODING => '',
            CURLOPT_USERAGENT => 'lameteoducyclo.fr (vigilance)',
            CURLOPT_HTTPHEADER => ['Accept: application/json'],
        ]);
        $s = curl_exec($c);
        $code = (int) curl_getinfo($c, CURLINFO_HTTP_CODE);
        curl_close($c);
        return ($s !== false && $code === 200) ? $s : null;
    }
    $ctx = stream_context_create(['http' => ['timeout' => 40, 'header' => "User-Agent: lameteoducyclo.fr (vigilance)\r\nAccept: application/json\r\n"]]);
    $s = @file_get_contents($url, false, $ctx);
    return $s === false ? null : $s;
}

// Les flux peuvent peser plusieurs dizaines de Mo (Pays-Bas) : on décode alerte par alerte
// pour ne jamais tenir tout le flux en tableaux PHP ; $filtre (facultatif) réduit ou écarte chaque alerte
// au fil de la lecture (16 000 alertes vertes aux Pays-Bas dépassaient la mémoire permise par OVH).
function alertes(string $brut, ?callable $filtre = null): ?array {
    if (strpos($brut, '"warnings"') === false) return null;
    $pos = [];
    $o = 0;
    while (($p = strpos($brut, '{"alert":', $o)) !== false) { $pos[] = $p; $o = $p + 9; }
    if (!$pos) { $j = json_decode($brut, true); return is_array($j) && isset($j['warnings']) && is_array($j['warnings']) ? [] : null; }
    $out = [];
    $n = count($pos);
    for ($k = 0; $k < $n; $k++) {
        $fin = $k + 1 < $n ? $pos[$k + 1] : strlen($brut);
        $morceau = rtrim(substr($brut, $pos[$k], $fin - $pos[$k]), " \t\r\n,");
        $w = json_decode($morceau, true);
        if (!is_array($w) && $k + 1 === $n) {   // dernier : retirer la fin du tableau et de l'objet
            $m = preg_replace('/\]\s*(,\s*"[^"]*"\s*:\s*[^\]]*)?\}\s*$/s', '', $morceau);
            $w = json_decode((string) $m, true);
        }
        if (is_array($w) && isset($w['alert']) && is_array($w['alert'])) {
            $a = $filtre ? $filtre($w['alert']) : $w['alert'];
            if ($a !== null) $out[] = $a;
        }
        unset($w);
    }
    return $out;
}

function court(string $s, int $n): string { return function_exists('mb_substr') ? mb_substr($s, 0, $n) : substr($s, 0, $n); }

function param(array $info, string $nom): string {
    foreach ($info['parameter'] ?? [] as $p) if (($p['valueName'] ?? '') === $nom) return (string) ($p['value'] ?? '');
    return '';
}

// infos dans la langue voulue : la première de la liste qui existe, sinon la première venue
function infosLangue(array $infos, array $prefs): array {
    $par = [];
    foreach ($infos as $i) $par[strtolower(substr((string) ($i['language'] ?? ''), 0, 2))][] = $i;
    foreach ($prefs as $l) if (!empty($par[$l])) return $par[$l];
    return $par ? reset($par) : [];
}

// "lat,lon lat,lon …" → [[lat,lon],…] arrondi au millième, points doublons retirés
function polygone(string $s): array {
    $r = [];
    foreach (preg_split('/\s+/', trim($s)) as $pt) {
        $xy = explode(',', $pt);
        if (count($xy) < 2) continue;
        $q = [round((float) $xy[0], 3), round((float) $xy[1], 3)];
        $d = end($r);
        if (!$d || $d[0] !== $q[0] || $d[1] !== $q[1]) $r[] = $q;
    }
    return count($r) >= 4 ? $r : [];
}

// France : règle Météo-France (bulletin le plus récent), zones = noms de départements
function compacterFrance(array $alertes): array {
    $limite = time() - GARDE;
    $out = [];
    foreach ($alertes as $a) {
        if (($a['status'] ?? '') !== 'Actual') continue;
        $sent = strtotime((string) ($a['sent'] ?? ''));
        if (!$sent || $sent < $limite) continue;
        foreach ($a['info'] ?? [] as $i) {
            if (($i['language'] ?? '') !== 'fr-FR') continue;
            $niv = (int) param($i, 'awareness_level');   // "2; yellow; Moderate"
            $typ = (int) param($i, 'awareness_type');    // "1; Wind"
            if (!$niv || !$typ) continue;
            $zones = [];
            foreach ($i['area'] ?? [] as $ar) {
                $n = trim((string) ($ar['areaDesc'] ?? ''));
                if ($n !== '') $zones[] = $n;
            }
            if (!$zones) continue;
            $out[] = [
                's' => date('c', $sent),
                'on' => (string) ($i['onset'] ?? $i['effective'] ?? $a['sent']),
                'ex' => (string) ($i['expires'] ?? ''),
                'l' => $niv,
                't' => $typ,
                'ev' => (string) ($i['event'] ?? ''),
                'z' => $zones,
                'd' => $niv >= 2 ? (string) ($i['description'] ?? '') : '',
                'c' => $niv >= 2 ? (string) ($i['instruction'] ?? '') : '',
            ];
        }
    }
    usort($out, fn($x, $y) => strcmp($x['s'], $y['s']));
    return ['mode' => 'fr', 'source' => 'Météo-France via MeteoAlarm', 'infos' => $out];
}

// Autres pays : alertes en cours ou à venir, sans celles remplacées ou annulées.
// Une alerte vise des zones par code (EMMA_ID, NUTS…) ou par polygone.
// Lecture d'une alerte d'un autre pays : relève les alertes qu'elle remplace et les noms des zones
// (aussi dans les bulletins verts : l'Espagne en publie pour toutes ses zones), puis ne garde
// que ses infos jaunes ou plus, en cours ou à venir.
function filtreEurope(array &$remplacees, array &$noms): callable {
    $maintenant = time();
    return function (array $a) use (&$remplacees, &$noms, $maintenant): ?array {
        foreach (preg_split('/\s+/', trim((string) ($a['references'] ?? ''))) as $ref) {
            $p = explode(',', $ref);
            if (count($p) >= 2) $remplacees[$p[1]] = true;
        }
        $garde = [];
        foreach ($a['info'] ?? [] as $i) {
            foreach ($i['area'] ?? [] as $ar) {
                $desc = trim((string) ($ar['areaDesc'] ?? ''));
                if ($desc === '' || strpos($desc, ',') !== false) continue;
                foreach ($ar['geocode'] ?? [] as $g) {
                    $v = (string) ($g['value'] ?? '');
                    if (($g['valueName'] ?? '') === 'EMMA_ID' && !isset($noms[$v])) $noms[$v] = html_entity_decode($desc, ENT_QUOTES, 'UTF-8');
                }
            }
            if ((int) param($i, 'awareness_level') < 2) continue;
            $exT = strtotime((string) ($i['expires'] ?? ''));
            if ($exT && $exT < $maintenant) continue;
            $garde[] = $i;
        }
        if (!$garde) return null;
        $a['info'] = $garde;
        return $a;
    };
}

// Autres pays : alertes en cours ou à venir, sans celles remplacées ou annulées.
// Une alerte vise des zones par code (EMMA_ID, NUTS…) ou par polygone.
function compacterEurope(array $alertes, array $prefs, array $remplacees, array $noms): array {
    $maintenant = time();
    $groupes = [];
    $polys = [];
    $source = '';
    $web = '';
    foreach ($alertes as $a) {
        if (($a['status'] ?? '') !== 'Actual' || ($a['msgType'] ?? '') === 'Cancel') continue;
        if (isset($remplacees[(string) ($a['identifier'] ?? '')])) continue;
        $sent = strtotime((string) ($a['sent'] ?? '')) ?: 0;
        foreach (infosLangue($a['info'] ?? [], $prefs) as $i) {
            $niv = (int) param($i, 'awareness_level');
            $typ = (int) param($i, 'awareness_type');
            if ($niv < 2 || !$typ) continue;
            $ex = (string) ($i['expires'] ?? '');
            $exT = strtotime($ex);
            if ($exT && $exT < $maintenant) continue;
            $on = (string) ($i['onset'] ?? $i['effective'] ?? $a['sent'] ?? '');
            if ($source === '') { $source = (string) ($i['senderName'] ?? ''); $web = (string) ($i['web'] ?? ''); }
            $codes = [];
            $pids = [];
            foreach ($i['area'] ?? [] as $ar) {
                $desc = trim((string) ($ar['areaDesc'] ?? ''));
                $emma = [];
                $autres = [];
                foreach ($ar['geocode'] ?? [] as $g) {
                    $v = trim((string) ($g['value'] ?? ''));
                    if ($v === '') continue;
                    if (($g['valueName'] ?? '') === 'EMMA_ID') $emma[] = $v; else $autres[] = $v;
                }
                foreach ($emma ?: $autres as $v) $codes[$v] = true;
                foreach ($ar['polygon'] ?? [] as $ps) {
                    $poly = polygone((string) $ps);
                    if (!$poly) continue;
                    $id = 'p' . substr(md5(json_encode($poly)), 0, 8);
                    if (!isset($polys[$id])) $polys[$id] = ['n' => $desc, 'p' => $poly];
                    $pids[$id] = true;
                }
            }
            if (!$codes && !$pids) continue;
            $ev = (string) ($i['event'] ?? '');
            $cle = implode('|', [$on, $ex, $niv, $typ, $ev]);
            if (!isset($groupes[$cle])) {
                $groupes[$cle] = [
                    's' => $sent, 'on' => $on, 'ex' => $ex, 'l' => $niv, 't' => $typ, 'ev' => $ev,
                    'g' => [], 'p' => [],
                    'd' => court((string) ($i['description'] ?? ''), 600),
                    'c' => $niv >= 3 ? court((string) ($i['instruction'] ?? ''), 600) : '',
                ];
            }
            $groupes[$cle]['s'] = max($groupes[$cle]['s'], $sent);
            $groupes[$cle]['g'] += $codes;
            $groupes[$cle]['p'] += $pids;
        }
    }
    $out = [];
    foreach ($groupes as $g) {
        $g['s'] = date('c', $g['s']);
        $g['g'] = array_keys($g['g']);
        $g['p'] = array_keys($g['p']);
        $out[] = $g;
    }
    usort($out, fn($x, $y) => strcmp($x['s'], $y['s']));
    return ['mode' => 'max', 'source' => $source, 'web' => $web, 'infos' => $out, 'poly' => (object) $polys, 'noms' => (object) $noms];
}

$age = is_file($cache) ? time() - (int) filemtime($cache) : PHP_INT_MAX;
if ($age < TTL) {
    header('Cache-Control: public, max-age=' . max(30, TTL - $age));
    readfile($cache);
    exit;
}

// VIGILANCE_SOURCE (tests) : dossier local contenant feeds-<pays>.json
$src = getenv('VIGILANCE_SOURCE');
$brut = $src ? (@file_get_contents($src . '/feeds-' . FLUX[$pays] . '.json') ?: null) : lire('https://feeds.meteoalarm.org/api/v1/warnings/feeds-' . FLUX[$pays]);
$remplacees = [];
$noms = [];
$alertes = $brut !== null ? alertes($brut, $pays === 'fr' ? null : filtreEurope($remplacees, $noms)) : null;
unset($brut);
if ($alertes !== null) {
    // une seule lecture du flux sert les trois langues
    $json = '';
    foreach ($pays === 'fr' ? ['fr'] : LANGUES as $l) {
        $prefs = array_values(array_unique([$l, 'en', 'fr', 'es']));
        $r = $pays === 'fr' ? compacterFrance($alertes) : compacterEurope($alertes, $prefs, $remplacees, $noms);
        $j = json_encode(['maj' => date('c'), 'pays' => $pays] + $r, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
        $f = $cacheDe($l);
        @file_put_contents($f . '.tmp', $j);
        @rename($f . '.tmp', $f);
        if ($l === $lang) $json = $j;
    }
    header('Cache-Control: public, max-age=' . TTL);
    echo $json;
    exit;
}

// Source injoignable : l'ancienne copie si elle a moins de 12 h, sinon une erreur.
if (is_file($cache) && $age < 12 * 3600) {
    header('Cache-Control: public, max-age=120');
    header('X-Vigilance: ancienne copie');
    readfile($cache);
    exit;
}
http_response_code(503);
header('Cache-Control: no-store');
echo json_encode(['erreur' => 'Vigilance indisponible pour le moment'], JSON_UNESCAPED_UNICODE);
