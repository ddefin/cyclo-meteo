<?php
// Vigilance météo de Météo-France, relayée par MeteoAlarm (EUMETNET) au format CAP.
// Le flux public https://feeds.meteoalarm.org/api/v1/warnings/feeds-france n'a pas d'en-tête CORS :
// ce relais le lit côté serveur, le garde 10 minutes en cache et ne renvoie que l'essentiel
// (bulletins en français des 48 dernières heures). Le calcul des niveaux se fait dans js/vigilance.js.
declare(strict_types=1);
date_default_timezone_set('Europe/Paris');

const SOURCE = 'https://feeds.meteoalarm.org/api/v1/warnings/feeds-france';
const TTL = 600;          // secondes
const GARDE = 48 * 3600;  // bulletins plus anciens ignorés

$cache = (is_writable(__DIR__) ? __DIR__ : sys_get_temp_dir()) . '/.cache-vigilance.json';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function lire(string $url): ?string {
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_FOLLOWLOCATION => true,
            CURLOPT_TIMEOUT => 12,
            CURLOPT_CONNECTTIMEOUT => 6,
            CURLOPT_USERAGENT => 'lameteoducyclo.fr (vigilance)',
            CURLOPT_HTTPHEADER => ['Accept: application/json'],
        ]);
        $s = curl_exec($c);
        $code = (int) curl_getinfo($c, CURLINFO_HTTP_CODE);
        curl_close($c);
        return ($s !== false && $code === 200) ? $s : null;
    }
    $ctx = stream_context_create(['http' => ['timeout' => 12, 'header' => "User-Agent: lameteoducyclo.fr (vigilance)\r\nAccept: application/json\r\n"]]);
    $s = @file_get_contents($url, false, $ctx);
    return $s === false ? null : $s;
}

function param(array $info, string $nom): string {
    foreach ($info['parameter'] ?? [] as $p) if (($p['valueName'] ?? '') === $nom) return (string) ($p['value'] ?? '');
    return '';
}

function compacter(string $brut): ?array {
    $j = json_decode($brut, true);
    if (!is_array($j) || !isset($j['warnings']) || !is_array($j['warnings'])) return null;
    $limite = time() - GARDE;
    $out = [];
    foreach ($j['warnings'] as $w) {
        $a = $w['alert'] ?? null;
        if (!is_array($a) || ($a['status'] ?? '') !== 'Actual') continue;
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
    return $out;
}

$age = is_file($cache) ? time() - (int) filemtime($cache) : PHP_INT_MAX;
if ($age < TTL) {
    header('Cache-Control: public, max-age=' . max(30, TTL - $age));
    readfile($cache);
    exit;
}

$brut = lire(SOURCE);
$infos = $brut !== null ? compacter($brut) : null;
if ($infos !== null) {
    $json = json_encode(['maj' => date('c'), 'source' => 'Météo-France via MeteoAlarm', 'infos' => $infos], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    @file_put_contents($cache . '.tmp', $json);
    @rename($cache . '.tmp', $cache);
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
