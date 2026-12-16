# Publicar customsway.eu

Web estática (HTML, CSS y JS) sin dependencias ni compilación. Se sube tal cual.

## Opción recomendada: GitHub Pages (igual que el portal ALS)

1. En GitHub, crea un repositorio nuevo (por ejemplo `customsway-web`).
   - GitHub Pages es gratis en repositorios **públicos**. En privados necesita GitHub Pro.
2. Sube **todo el contenido de esta carpeta** a la raíz del repositorio (incluidos `CNAME` y `.nojekyll`).
   `PUBLICAR.md` y `.htaccess` pueden quedarse: GitHub los ignora.
3. En el repositorio, ve a **Settings → Pages**:
   - Source: *Deploy from a branch* → rama `main`, carpeta `/ (root)`.
   - Custom domain: `customsway.eu` (ya viene en el archivo `CNAME`).
4. Pide a **Dynan Algeciras** estos cambios en la zona DNS de `customsway.eu`:

   | Tipo  | Nombre | Valor                       |
   |-------|--------|-----------------------------|
   | A     | @      | 185.199.108.153             |
   | A     | @      | 185.199.109.153             |
   | A     | @      | 185.199.110.153             |
   | A     | @      | 185.199.111.153             |
   | CNAME | www    | marcoslekolas.github.io.    |

   - **No tocar** los registros MX, SPF, DKIM ni ningún otro de correo.
   - **No tocar** la redirección de `portal.customsway.eu`.
   - Si existe ya un registro A o CNAME para `@` o `www` apuntando al hosting actual, se sustituye por los de arriba.
5. Cuando los DNS propaguen (de minutos a 24 h), vuelve a **Settings → Pages** y marca **Enforce HTTPS**.

## Actualizar la web más adelante

- Cambia el número `?v=...` de todos los `<link>` y `<script>` de los seis HTML (español en la raíz, inglés en `en/`) por la fecha del día. Así nadie ve la versión antigua en caché.
- Sube los archivos cambiados al repositorio. GitHub Pages publica en 1-2 minutos.

## Si en vez de GitHub se usa un hosting con Apache o LiteSpeed

- Sube el contenido a `public_html` (o la carpeta raíz del dominio) por FTP o el gestor de archivos.
- El `.htaccess` ya va incluido: controla la caché, la compresión y los tipos de archivo.
- Puedes descomentar en `.htaccess` el bloque *HTTPS redirect* cuando el certificado SSL esté activo.

## Antes de publicar

- Completar en `aviso-legal.html`, `privacidad.html`, `en/legal-notice.html` y `en/privacy.html` los datos marcados como **[pendiente]** / **[pending]**: CIF, domicilio social y datos del Registro Mercantil.

## Contenido de la carpeta

- `index.html`: página principal (servicios, método, marco normativo, oficinas, contacto).
- `aviso-legal.html`, `privacidad.html`: páginas legales.
- `en/`: versión en inglés (`index.html`, `legal-notice.html`, `privacy.html`). El selector ES/EN de la cabecera enlaza ambas.
- `styles.css`, `main.js`, `lib/`: diseño y comportamiento (GSAP local, sin CDN).
- `assets/img/`: logos en SVG sacados del brandbook, mapa de oficinas y favicon.
- `assets/fonts/`: Montserrat alojada en el propio dominio (sin llamadas a Google, sin cookies).
- `CNAME`, `.nojekyll`: configuración para GitHub Pages. `.htaccess`: configuración para Apache.
- `robots.txt`, `sitemap.xml`: para buscadores.
