# VX Confit

Página publicitaria con sistema de pedidos para la confitería VX Confit. El cliente
recorre el catálogo, arma su pedido y lo envía por WhatsApp.

## Uso

Abre `index.html` en el navegador. No requiere instalación ni servidor.

## Configuración

Todo lo propio del negocio está en `config.js`: número de WhatsApp, moneda,
productos y precios. Las fotos van en la carpeta `imagenes`.

- Sin número de WhatsApp, el pedido solo se copia como texto.
- Un producto con `precio: null` aparece como "Precio por confirmar".

## Límites actuales

Los pedidos no se guardan en una base de datos: solo viajan en el mensaje de
WhatsApp. No hay pagos en línea, inventario ni panel de administración.
