<?php
/**
 * Servidor MCP (Streamable HTTP, sin sesiones) de solo lectura con la informacion publica del negocio.
 * Ficha: /.well-known/mcp/server-card.json. Compatible con PHP 7.0+.
 */

const SERVER_NAME = 'gustavobentancor';
const SERVER_VERSION = '1.0.0';
const PROTOCOLS = ['2025-06-18', '2025-03-26', '2024-11-05'];
const SITE = 'https://gustavobentancor.com';

header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Protocol-Version, Mcp-Session-Id');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function send($body, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}
function result($id, $result) { send(['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]); }
function fail($id, $code, $message, $status = 200) {
    send(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]], $status);
}

function business($en) {
    return [
        'name' => 'Gustavo Bentancor',
        'description' => $en
            ? 'Freelance front-end developer in Montevideo, Uruguay: fast websites, technical SEO, sites with an admin panel, redesign and migration.'
            : 'Desarrollador front-end freelance en Montevideo, Uruguay: sitios rápidos, SEO técnico, sitios con panel de administración, rediseño y migración.',
        'url' => SITE . ($en ? '/en/' : '/'),
        'telephone' => '+59896706297',
        'email' => 'info@gustavobentancor.com',
        'address' => ['locality' => 'Montevideo', 'country' => 'UY'],
        'areaServed' => 'Uruguay',
        'languages' => ['es', 'en'],
        'contactPage' => SITE . ($en ? '/en/contact/' : '/contacto-web/'),
    ];
}

function services($en) {
    $list = $en ? [
        ['Fast web development', 'Clear, fast sites, designed for phones and to show up on Google.', '/en/'],
        ['Technical SEO and performance', 'Core Web Vitals, Lighthouse and the technical base so Google understands your site.', '/en/'],
        ['Sites with an admin panel', 'PHP and MySQL: you update your content yourself, with users and secure access.', '/en/'],
        ['Redesign and migration', 'I renew your current site without losing the ranking you already have.', '/en/'],
    ] : [
        ['Desarrollo web rápido', 'Sitios claros y veloces, pensados para el celular y para aparecer en Google.', '/servicios/desarrollo-web-rapido/'],
        ['SEO técnico y rendimiento', 'Core Web Vitals, Lighthouse y la base técnica para que Google entienda tu web.', '/servicios/seo-tecnico/'],
        ['Sitios con panel de administración', 'PHP y MySQL: actualizas tu contenido tú mismo, con usuarios y accesos seguros.', '/servicios/sitios-con-panel/'],
        ['Rediseño y migración', 'Renuevo tu sitio actual sin perder el posicionamiento que ya tienes.', '/servicios/rediseno-y-migracion/'],
    ];
    return array_map(function ($s) { return ['name' => $s[0], 'description' => $s[1], 'url' => SITE . $s[2]]; }, $list);
}

function tools() {
    $schema = [
        'type' => 'object',
        'properties' => ['lang' => ['type' => 'string', 'enum' => ['es', 'en'], 'description' => 'Response language (default es)']],
    ];
    $ro = ['readOnlyHint' => true];
    return [
        ['name' => 'get_business_info', 'description' => 'Who Gustavo Bentancor is, where they work and how to contact them.', 'inputSchema' => $schema, 'annotations' => $ro],
        ['name' => 'list_services', 'description' => 'Web development services offered, with a link for each.', 'inputSchema' => $schema, 'annotations' => $ro],
    ];
}

$method = isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') { header('Allow: POST, OPTIONS'); fail(null, -32000, 'Method not allowed: use POST', 405); }

$raw = file_get_contents('php://input', false, null, 0, 16385);
if (strlen($raw) > 16384) { fail(null, -32600, 'Request too large', 413); }
$req = json_decode($raw, true);
if ($req === null) { fail(null, -32700, 'Parse error', 400); }
if (!is_array($req) || !isset($req['method']) || !is_string($req['method'])) { fail(null, -32600, 'Invalid request', 400); }
if (!array_key_exists('id', $req)) { http_response_code(202); exit; } // notificacion

$id = $req['id'];
$params = isset($req['params']) && is_array($req['params']) ? $req['params'] : [];

switch ($req['method']) {
    case 'initialize':
        $asked = isset($params['protocolVersion']) ? $params['protocolVersion'] : '';
        result($id, [
            'protocolVersion' => in_array($asked, PROTOCOLS, true) ? $asked : PROTOCOLS[0],
            'capabilities' => ['tools' => new stdClass()],
            'serverInfo' => ['name' => SERVER_NAME, 'version' => SERVER_VERSION],
        ]);
    case 'ping':
        result($id, new stdClass());
    case 'tools/list':
        result($id, ['tools' => tools()]);
    case 'tools/call':
        $args = isset($params['arguments']) && is_array($params['arguments']) ? $params['arguments'] : [];
        $en = isset($args['lang']) && $args['lang'] === 'en';
        $name = isset($params['name']) ? $params['name'] : '';
        if ($name === 'get_business_info') { $data = business($en); }
        elseif ($name === 'list_services') { $data = ['services' => services($en)]; }
        else { fail($id, -32602, 'Unknown tool'); }
        result($id, [
            'content' => [['type' => 'text', 'text' => json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES)]],
            'structuredContent' => $data,
        ]);
    default:
        fail($id, -32601, 'Method not found');
}
