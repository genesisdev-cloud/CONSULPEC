import type { NextRequest } from 'next/server';
import { NextResponse } from 'next/server';

const canonicalHost = 'consulpec.com.py';

// Poner en false (y desplegar) para volver a publicar el sitio.
const MAINTENANCE_MODE = false;
const MAINTENANCE_ASSETS = ['/logo-consulpec-mark.png', '/favicon.svg'];

const maintenanceHtml = `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Sitio en mantenimiento | Consulpec</title>
<link rel="icon" href="/favicon.svg">
<style>
*{box-sizing:border-box}
body{margin:0;min-height:100vh;display:grid;place-items:center;padding:24px;background:#faf9f4;color:#17352b;font-family:Arial,Helvetica,sans-serif;text-align:center}
main{max-width:520px}
img{width:96px;height:96px;object-fit:contain;margin:0 auto 28px}
p.k{margin:0 0 14px;font-size:12px;font-weight:700;letter-spacing:.18em;text-transform:uppercase;color:#64736c}
h1{margin:0 0 16px;font-size:clamp(28px,6vw,40px);line-height:1.15}
p{margin:0;font-size:17px;line-height:1.6;color:#64736c}
</style>
</head>
<body>
<main>
<img src="/logo-consulpec-mark.png" alt="Consulpec">
<p class="k">Consulpec</p>
<h1>Sitio en mantenimiento</h1>
<p>Por el momento nuestra página no está disponible. Volveremos pronto.</p>
</main>
</body>
</html>`;

export function proxy(request: NextRequest) {
  if (MAINTENANCE_MODE) {
    if (MAINTENANCE_ASSETS.includes(request.nextUrl.pathname)) {
      return NextResponse.next();
    }

    return new NextResponse(maintenanceHtml, {
      status: 503,
      headers: {
        'Content-Type': 'text/html; charset=utf-8',
        'Retry-After': '86400',
        'Cache-Control': 'no-store',
      },
    });
  }

  if (request.nextUrl.hostname !== `www.${canonicalHost}`) {
    return NextResponse.next();
  }

  const canonicalUrl = request.nextUrl.clone();
  canonicalUrl.protocol = 'https';
  canonicalUrl.hostname = canonicalHost;

  return NextResponse.redirect(canonicalUrl, 308);
}
