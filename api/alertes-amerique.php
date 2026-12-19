<?php
// Alertes météo officielles des États-Unis (National Weather Service) et du Canada (Environnement Canada),
// pour un point, au même format que api/vigilance.php hors de France (lu par js/vigilance.js).
//   api/alertes-amerique.php?pays=us&lat=40.71&lon=-74.01&lang=fr|en|es
// Sources publiques, sans clé :
//  - https://api.weather.gov/alerts/active?point=lat,lon (le NWS exige un User-Agent identifiable, d'où ce relais)
//  - https://api.weather.gc.ca/collections/weather-alerts/items?bbox=… (OGC API de l'ECCC, alertes par polygone)
declare(strict_types=1);
date_default_timezone_set('UTC');
@set_time_limit(30);

const TTL = 600;
const UA = 'lameteoducyclo.fr (alertes, https://www.lameteoducyclo.fr/)';

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');

function sortir(int $code, array $j, int $age = TTL): void {
    http_response_code($code);
    header('Cache-Control: ' . ($code === 200 ? 'public, max-age=' . $age : 'no-store'));
    echo json_encode($j, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

$pays = strtolower((string) ($_GET['pays'] ?? ''));
$lat = (float) ($_GET['lat'] ?? 'x');
$lon = (float) ($_GET['lon'] ?? 'x');
$lang = strtolower((string) ($_GET['lang'] ?? 'fr'));
if (!in_array($pays, ['us', 'ca'], true) || !is_numeric($_GET['lat'] ?? null) || !is_numeric($_GET['lon'] ?? null) || abs($lat) > 90 || abs($lon) > 180) sortir(400, ['erreur' => 'paramètres']);
if (!in_array($lang, ['fr', 'en', 'es'], true)) $lang = 'fr';
// un point au quart de degré près : les alertes couvrent un comté ou une région
$lat = round($lat * 4) / 4;
$lon = round($lon * 4) / 4;

// ?diag=1 : pour la maintenance, quelques alertes du pays entier (pas seulement du point) et les champs de la première, sans cache ni filtre
$diag = isset($_GET['diag']);

$dir = is_writable(__DIR__) ? __DIR__ : sys_get_temp_dir();
$cache = sprintf('%s/.cache-alertes-%s-%s-%.2f_%.2f.json', $dir, $pays, $pays === 'ca' && $lang === 'fr' ? 'fr' : 'en', $lat, $lon);
$age = is_file($cache) ? time() - (int) filemtime($cache) : PHP_INT_MAX;
if (!$diag && $age < TTL) { header('Cache-Control: public, max-age=' . max(30, TTL - $age)); readfile($cache); exit; }
// ménage de temps en temps : copies de plus d'un jour
if (mt_rand(1, 50) === 1) foreach (glob($dir . '/.cache-alertes-*.json') ?: [] as $f) if (time() - (int) @filemtime($f) > 86400) @unlink($f);

function lire(string $url): ?string {
    $src = getenv('ALERTES_SOURCE');   // tests : dossier local contenant us.json et ca.json
    if ($src) return @file_get_contents($src . '/' . (strpos($url, 'weather.gov') !== false ? 'us' : 'ca') . '.json') ?: null;
    if (function_exists('curl_init')) {
        $c = curl_init($url);
        curl_setopt_array($c, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => true, CURLOPT_TIMEOUT => 15, CURLOPT_CONNECTTIMEOUT => 6,
            CURLOPT_ENCODING => '', CURLOPT_USERAGENT => UA, CURLOPT_HTTPHEADER => ['Accept: application/geo+json, application/json']]);
        $s = curl_exec($c);
        $code = (int) curl_getinfo($c, CURLINFO_HTTP_CODE);
        curl_close($c);
        return ($s !== false && $code === 200) ? $s : null;
    }
    $ctx = stream_context_create(['http' => ['timeout' => 15, 'header' => 'User-Agent: ' . UA . "\r\nAccept: application/geo+json\r\n"]]);
    $s = @file_get_contents($url, false, $ctx);
    return $s === false ? null : $s;
}

// phénomène (codes MeteoAlarm, voir js/vigilance.js) d'après le nom anglais de l'alerte ; 99 = autre
function phenomene(string $nom): int {
    $n = strtolower($nom);
    $regles = [
        '/tornado|thunderstorm/' => 3,
        '/wind chill|extreme cold|cold weather|arctic outflow|frost|freeze(?!ing)/' => 6,
        '/blizzard|snow|winter|ice storm|freezing|sleet|lake effect/' => 2,
        '/heat/' => 5,
        '/fog/' => 4,
        '/flood/' => 12,
        '/rain/' => 10,
        '/surf|coastal|surge|rip current|marine|beach|tsunami|small craft|seas/' => 7,
        '/fire|red flag/' => 8,
        '/avalanche/' => 9,
        '/wind|gale|hurricane|tropical storm|typhoon|dust|squall/' => 1,
    ];
    foreach ($regles as $re => $t) if (preg_match($re, $n)) return $t;
    return 99;
}
function diagnostic($j): void {
    $f = is_array($j) ? ($j['features'][0]['properties'] ?? null) : null;
    $ex = [];
    if (is_array($f)) foreach ($f as $k => $v) $ex[$k] = is_scalar($v) ? court((string) $v, 80) : gettype($v);
    sortir(200, ['n' => is_array($j) ? count($j['features'] ?? []) : null, 'champs' => $ex], 0);
}
function court(string $s, int $n): string { $s = trim(preg_replace('/\s+/', ' ', $s)); return function_exists('mb_substr') ? mb_substr($s, 0, $n) : substr($s, 0, $n); }

$infos = [];
$nom = '';
if ($pays === 'us') {
    $brut = lire($diag ? 'https://api.weather.gov/alerts/active?status=actual&limit=3' : sprintf('https://api.weather.gov/alerts/active?point=%.4f,%.4f', $lat, $lon));
    $j = $brut !== null ? json_decode($brut, true) : null;
    if ($diag) diagnostic($j);
    if (!is_array($j) || !isset($j['features'])) $infos = null;
    else foreach ($j['features'] as $f) {
        $p = $f['properties'] ?? [];
        if (($p['status'] ?? '') !== 'Actual' || ($p['messageType'] ?? '') === 'Cancel') continue;
        $niv = ['Extreme' => 4, 'Severe' => 3, 'Moderate' => 2, 'Minor' => 2][$p['severity'] ?? ''] ?? 0;
        if (!$niv) continue;
        $ex = (string) ($p['ends'] ?? '') ?: (string) ($p['expires'] ?? '');
        if ($ex !== '' && strtotime($ex) < time()) continue;
        if ($nom === '') $nom = trim(explode(';', (string) ($p['areaDesc'] ?? ''))[0]);
        $infos[] = [
            's' => (string) ($p['sent'] ?? ''), 'on' => (string) (($p['onset'] ?? '') ?: ($p['effective'] ?? '')), 'ex' => $ex,
            'l' => $niv, 't' => phenomene((string) ($p['event'] ?? '')), 'ev' => (string) ($p['event'] ?? ''), 'g' => ['*'], 'p' => [],
            'd' => court((string) ($p['description'] ?? ''), 600), 'c' => $niv >= 3 ? court((string) ($p['instruction'] ?? ''), 600) : '',
        ];
    }
    $source = 'National Weather Service';
    $web = sprintf('https://forecast.weather.gov/MapClick.php?lat=%.4f&lon=%.4f', $lat, $lon);
} else {
    $l = $lang === 'fr' ? 'fr' : 'en';
    $d = 0.02;
    $brut = lire($diag ? 'https://api.weather.gc.ca/collections/weather-alerts/items?f=json&limit=3'
        : sprintf('https://api.weather.gc.ca/collections/weather-alerts/items?f=json&limit=100&bbox=%.4f,%.4f,%.4f,%.4f', $lon - $d, $lat - $d, $lon + $d, $lat + $d));
    $j = $brut !== null ? json_decode($brut, true) : null;
    if ($diag) diagnostic($j);
    if (!is_array($j) || !isset($j['features'])) $infos = null;
    else foreach ($j['features'] as $f) {
        $p = $f['properties'] ?? [];
        $v = fn(string $k) => (string) (($p[$k . '_' . $l] ?? '') ?: ($p[$k . '_en'] ?? '') ?: ($p[$k] ?? ''));
        $couleur = strtolower((string) (($p['risk_colour_en'] ?? '') ?: ($p['risk_colour'] ?? '')));
        $type = strtolower((string) ($p['alert_type'] ?? ''));
        $niv = ['red' => 4, 'orange' => 3, 'yellow' => 2][$couleur] ?? (['warning' => 3, 'watch' => 2, 'advisory' => 2][$type] ?? 0);
        if (!$niv || (($p['status_en'] ?? $p['status'] ?? '') === 'ended')) continue;
        $ex = (string) (($p['event_end_datetime'] ?? '') ?: ($p['expiration_datetime'] ?? ''));
        if ($ex !== '' && strtotime($ex) < time()) continue;
        if ($nom === '') $nom = $v('feature_name');
        $en = (string) (($p['alert_name_en'] ?? '') ?: ($p['alert_short_name_en'] ?? ''));
        $infos[] = [
            's' => (string) ($p['publication_datetime'] ?? ''), 'on' => (string) (($p['validity_datetime'] ?? '') ?: ($p['publication_datetime'] ?? '')), 'ex' => $ex,
            'l' => $niv, 't' => phenomene($en), 'ev' => $v('alert_name') ?: $en, 'g' => ['*'], 'p' => [],
            'd' => court($v('alert_text'), 600), 'c' => '',
        ];
    }
    $source = $l === 'fr' ? 'Environnement Canada' : 'Environment Canada';
    $web = $l === 'fr' ? 'https://meteo.gc.ca/' : 'https://weather.gc.ca/';
}

if ($infos === null) {
    if (is_file($cache) && $age < 12 * 3600) { header('X-Vigilance: ancienne copie'); header('Cache-Control: public, max-age=120'); readfile($cache); exit; }
    sortir(503, ['erreur' => 'Alertes indisponibles pour le moment']);
}
// deux alertes identiques (même phénomène, même niveau, même période) : une seule
$vu = [];
$infos = array_values(array_filter($infos, function ($i) use (&$vu) { $k = $i['t'] . '|' . $i['l'] . '|' . $i['on'] . '|' . $i['ex'] . '|' . $i['ev']; if (isset($vu[$k])) return false; return $vu[$k] = true; }));
$json = json_encode(['maj' => date('c'), 'pays' => $pays, 'mode' => 'max', 'source' => $source, 'web' => $web, 'infos' => $infos, 'poly' => (object) [], 'noms' => (object) ($nom !== '' ? ['*' => $nom] : [])],
    JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
@file_put_contents($cache . '.tmp', $json);
@rename($cache . '.tmp', $cache);
header('Cache-Control: public, max-age=' . TTL);
echo $json;
