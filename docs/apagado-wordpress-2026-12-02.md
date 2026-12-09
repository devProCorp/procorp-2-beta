# Apagado de WordPress en pro-corp.net — respaldo e inventario

**Fecha:** 2 de diciembre de 2026 · **Estado:** WordPress sigue encendido; esto es la preparación.
**Objetivo:** dejar de depender de WordPress (seguridad, mantenimiento) y que el `.htaccess` de producción salga del repo y se despliegue con el sitio, sin editarlo a mano.

## 1. Respaldo (hecho)

Fuera del servidor, en el Mac de Christian: `~/Documents/respaldos/pro-corp-net/2026-12-02-wordpress/` (permisos 700).

| Archivo | Contenido |
|---|---|
| `wordpress-db.sql.gz` | Volcado completo de la base (271 tablas, 9,9 MB), con `wp db export --single-transaction` |
| `wordpress-codigo.tar.gz` | `wp-admin`, `wp-includes`, `wp-content` sin `uploads` ni caché, `wp-*.php`, `index.php`, `xmlrpc.php`, `.htaccess` (148 MB, 16.609 archivos) |
| `uploads/` | `wp-content/uploads` (16 GB), copiado con `rsync` reanudable |

Contiene `wp-config.php` con credenciales: no subir a ningún servicio.

## 2. Qué hace hoy WordPress

Datos: registros de acceso del servidor del 31/10 al 02/12/2026 (no hay más antiguos) y la base de datos.

- **48 páginas** (`deploy/paginas-wordpress.csv`). Tráfico bajo: la más visitada tuvo 57 visitas humanas al mes. 9 ya no las sirve WordPress (ya están en el sitio nuevo, redirigen o las tapa una carpeta).
- **Formularios:** todos son **JotForm incrustado** (no Elementor: su tabla de envíos está vacía). Se trasladan tal cual al sitio nuevo; el repo ya tiene `scripts/jotform-*.sh`.
- **Chatbot n8n** (plugin `chatbot-n8n-plugin`) en todas las páginas de WordPress. El sitio nuevo ya tiene su asistente LIA.
- **Redirecciones internas:** 39 del plugin Redirection (7.452 usos; varias usadas esta semana) y 5 enlaces cortos de Pretty Links. **Exportadas** a `web/deploy/redirects-wordpress-plugins.conf`. Dos van desactivadas (`/blog` y `/portugal`) porque hoy las tapan carpetas reales y activarlas rompería el blog nuevo.
- **`/feed/`** (RSS, 215 visitas) y **`/sitemap_index.xml`** (Yoast): redirigir a `/blog/` y `/sitemap.xml`, o crear un RSS en el sitio nuevo.
- **API `wp-json`:** solo la leen rastreadores y lectores (posts, etiquetas, oEmbed). No se ve ninguna integración propia que dependa de ella.
- **`wp-login.php`: 3.526 intentos de inicio de sesión en un mes** (fuerza bruta). Razón de seguridad para apagarlo.
- **`/bck/` es una segunda instalación de WordPress publicada** (copia del sitio antiguo, con su propia API y 15.000 peticiones, en su mayoría de bots). Se apaga igual: `/bck/<slug>/` → `/blog/<slug>/` y el resto → portada.

## 3. Inventario de las 48 páginas

\*Visitas humanas con respuesta 2xx del 31/10 al 02/12 (se excluyen los bots identificables por su agente).

| Visitas* | URL | Tipo | Hoy | Recomendación |
|---:|---|---|---|---|
| 366 | `/politica-de-privacidad/` | legal | 200 NEXT | Ya en el sitio nuevo |
| 330 | `/tratamiento-de-datos-personales/` | legal | 200 NEXT | Ya en el sitio nuevo |
| 57 | `/pro-corp-sas/soluciones-legales-y-comunitarias/nacionalidad-europea-por-ley-sefardi/blog/` | contenido | 200 WP | 301 → /blog/ |
| 38 | `/pro-corp-sas/soluciones-legales-y-comunitarias/nacionalidad-europea-por-ley-sefardi/portugal/` | contenido | 200 WP | **Migrar** (servicio Portugal sefardí + JotForm) |
| 29 | `/pro-corp-sas/soluciones-legales-y-comunitarias/golden-visa/` | contenido | 200 WP | **Migrar** (JotForm 222844852999677, compartido con goldenespana y pro-corp-sas/contacto) |
| 28 | `/pro-corp-sas/soluciones-legales-y-comunitarias/nacionalidad-europea-por-ley-sefardi/` | contenido | 200 WP | **Migrar** como página índice sefardí (o 301 a la de España) |
| 25 | `/contacto-pcp/` | captacion | 200 WP | **Migrar** (JotForm de contacto) o 301 a /contact/ |
| 24 | `/equipo-dri/` | contenido | 200 WP | Decidir: DRI |
| 24 | `/pro-corp-sas/soluciones-legales-y-comunitarias/ley-de-memoria-democratica/` | contenido | 200 WP | **Migrar** (JotForm) |
| 23 | `/nomada-digital/` | contenido | 200 WP | **Migrar** (JotForm) o 301 a /legal-solutions/ (ya lista Nómada Digital) |
| 23 | `/pro-corp-sas/soluciones-legales-y-comunitarias/residencia-no-lucrativa/` | contenido | 200 WP | **Migrar** o 301 a /legal-solutions/ |
| 21 | `/asesoria/` | contenido | 200 WP | **Migrar** (JotForm, el mismo que Portugal) |
| 21 | `/webinars-agosto/` | contenido | 200 WP | 301 → /blog/ (evento pasado) |
| 21 | `/estadisticas-espana/` | contenido | 200 NEXT | Ya en el sitio nuevo |
| 21 | `/procorp-en-world-law-congress/` | contenido | 200 WP | Migrar como artículo del blog (autoridad) o 301 → /about/ |
| 19 | `/pro-corp-sas/contacto/` | captacion | 200 WP | 301 → /contact/ o golden visa (mismo formulario) |
| 17 | `/calculator-treas-corp/` | contenido | 200 WP | Decidir: calculadora (¿cliente Treas Corp?) |
| 16 | `/fcje-reapertura-nueva-oportunidad-certificado/` | contenido | 200 WP | **Migrar** (JotForm FCJE) |
| 14 | `/residencia-no-lucrativa-form/` | contenido | 200 WP | Migrar el formulario (JotForm) junto a residencia no lucrativa |
| 13 | `/pro-corp-sas/soluciones-legales-y-comunitarias/contratacion-estatal/rup/` | contenido | 200 WP | **Migrar** (JotForm RUP 2025) |
| 13 | `/pro-corp-sas/soluciones-legales-y-comunitarias/nacionalidad-europea-por-ley-sefardi/espana/` | contenido | 200 WP | **Migrar** (servicio España sefardí + JotForm) — es la página de servicio que pide el informe SEO |
| 13 | `/pro-corp-sas/soluciones-legales-y-comunitarias/` | contenido | 200 WP | 301 → /legal-solutions/ |
| 12 | `/pro-corp-sas/nacionalidades/` | contenido | 200 WP | 301 → /legal-solutions/ |
| 12 | `/tienes-dudas-de-como-construir-tu-arbol-genealogico/` | contenido | 200 WP | 301 → artículo de apellidos sefardíes del blog |
| 11 | `/informacion-latitud-58/` | contenido | 200 WP | Decidir: Latitud 58 (cliente; hay portal propio) |
| 10 | `/nacionalidad-espanola-rapida/` | contenido | 200 WP | **Migrar** (JotForm, compartido con demanda-sefardi) |
| 10 | `/inversion-acompanammiento-legal/` | contenido | 200 WP | 301 → /solutions/legal-solutions/ o migrar el JotForm |
| 10 | `/equipo/` | contenido | 403 otro | Ya no la sirve WP (la tapa la carpeta /equipo/) |
| 9 | `/pro-corp-sas/soluciones-legales-y-comunitarias/contratacion-estatal/` | contenido | 200 WP | **Migrar** junto a RUP |
| 9 | `/registro/` | captacion | 200 WP | Decidir: ¿formulario aún en uso? (JotForm) |
| 9 | `/pro-corp-sas/goldenespana/` | contenido | 200 WP | 301 → golden visa (mismo formulario) |
| 8 | `/pro-corp-sas/oportunidades-de-inversion/` | contenido | 200 WP | 301 → /projects/ (o migrar el JotForm) |
| 7 | `/blog3/` | contenido | 200 WP | 301 → /blog/ |
| 7 | `/pro-corp-en-la-prensa/` | contenido | 200 WP | Migrar a /about/ (prensa = señal de autoridad para GEO) o 301 |
| 7 | `/contacto-dri/` | captacion | 200 WP | Decidir: DRI (JotForm) |
| 6 | `/demanda-sefardi/` | contenido | 200 WP | **Migrar** o 301 a nacionalidad-espanola-rapida (mismo formulario) |
| 6 | `/politica-de-privacidad-mg/` | legal | 200 WP | Decidir: política de un tercero (Morgado); migrar tal cual si sigue vigente |
| 5 | `/virrey/` | contenido | 200 WP | Decidir: Virrey (¿cliente?) |
| 5 | `/carrusel-noticias-elementor/` | contenido | 200 WP | 301 → /blog/ |
| 5 | `/guia-practica-de-elecciones-espana-2023/` | contenido | 200 WP | 301 → /elecciones-2026/ |
| 4 | `/form-memoria-democratica/` | captacion | 200 WP | 301 → memoria democrática (o migrar el formulario) |
| 0 | `/latitud-58/` | contenido | 301 otro | Ya no la sirve WP (regla 301 → /85th-street/, exportada) |
| 0 | `/terminos-informe-genealogico-fjce/` | legal | 200 WP | **Migrar tal cual** (términos legales: pueden estar citados en contratos) |
| 0 | `/terminos-y-condiciones-estudio-de-viabilidad-genealogica/` | legal | 200 WP | **Migrar tal cual** (términos legales) |
| 0 | `/formulario-espana/` | captacion | 301 otro | Ya no la sirve WP (regla 301 → portada, exportada) |
| 0 | `/republica-dominicana/` | contenido | 403 otro | Ya no la sirve WP (la tapa una carpeta) |
| 0 | `/proteccion-patrimonial/` | contenido | 403 otro | Ya no la sirve WP (la tapa una carpeta) |
| 0 | `/pro-corp-sas/` | contenido | 301 otro | Ya no la sirve WP (regla 301 → portada, exportada) |
**Resumen:** 9 ya resueltas · ~20 para migrar (casi todas con su JotForm; varias comparten formulario y se pueden fusionar) · ~12 con 301 a una página equivalente · 7 que dependen de una decisión (DRI, Latitud 58, Virrey, Treas Corp, registro, política de Morgado).

## 4. Pasos para apagar

1. **Decidir** las 7 páginas marcadas «Decidir» y aprobar las recomendaciones.
2. **Migrar** al sitio nuevo las páginas con formulario y las legales (mismo slug: Apache sirve la carpeta antes que WordPress, así que cada página pasa al sitio nuevo en cuanto se despliega, sin tocar nada más).
3. **Añadir al `.htaccess` generado** `redirects-wordpress-plugins.conf`, los 301 del inventario, `/bck/`, `/feed/` y `/sitemap_index.xml`.
4. **Apagar** (reversible): quitar de `gen-htaccess.sh` el bloque de WordPress (su comodín pasa a `404.php`); renombrar `index.php`, `wp-login.php` y `xmlrpc.php`; desactivar los plugins. Se mantienen `wp-content/uploads` (lo sirve Apache sin WordPress) y la base de datos durante un periodo de vuelta atrás.
5. **`.htaccess` en el repo:** quitar `--exclude=.htaccess` del despliegue y el `chmod 444` del README; desde entonces se publica con el sitio.
6. **Tras 30 días sin incidencias:** retirar el código de WordPress y `/bck/` a `~/retirado-public_html/`.
7. **Comprobar** con `check-produccion.sh` más las URL de este inventario y las 40 redirecciones.

## 5. Estado de la migración (02/12/2026)

Christian aprobó el reparto. Hecho en la rama `feature/seo-geo-espanol`, sin desplegar:

- **18 páginas migradas** a `web/content/paginas-wp/` con `web/scripts/migrar-paginas-wp.py`, servidas en su URL original por `src/app/[...ruta]` con la plantilla `PaginaWp`. Los formularios son los mismos de JotForm (iframe oficial con ajuste de altura) y los términos genealógicos se muestran con el visor de PDF. Las 29 imágenes y PDF siguen en `/wp-content/uploads/` (comprobado en el servidor).
- **Contratación estatal** estaba vacía en WordPress: 301 a su página hija, RUP.
- **301 del reparto** en `deploy/paginas-migradas.conf`. **Redirecciones de los plugins** incluidas en `gen-htaccess.sh` (hacen falta ya: el sitio nuevo crea la carpeta `/pro-corp-sas/`, y sin la regla daría 403).
- El contenido se migró 1:1 con lo que ve el visitante, incluido lo desactualizado: Portugal dice «Recibimos clientes hasta noviembre del 2023» y memoria democrática habla de un plazo ya vencido. Revisarlo con el área legal.

**Pendiente:** las 7 páginas «Decidir» siguen en WordPress. Para publicar: desplegar el sitio e instalar el `.htaccess` generado **a la vez** (el `.htaccess` lleva los 301 y la regla de `/pro-corp-sas/`).
