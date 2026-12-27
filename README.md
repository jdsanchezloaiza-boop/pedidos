# VX Confit

Página publicitaria de la confitería VX Confit. Muestra sus productos por
categoría; no recibe pedidos ni pagos.
Un botón fijo abre el chat de WhatsApp del vendedor.

## Uso

Abre `index.html` en el navegador. No requiere instalación ni servidor.

## Configuración

El número y el mensaje de WhatsApp están en el enlace del botón, al final de `index.html`.
Al cambiar `config.js`, `app.js` o `estilos.css`, sube el número de `?v=` en `index.html`
para que los navegadores no usen la copia anterior.

Los productos están en `config.js` y sus fotos en la carpeta `imagenes`.
El precio es opcional: con `precio: null` no se muestra.
