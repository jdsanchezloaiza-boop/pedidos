# vxcontfi

Página publicitaria con sistema de pedidos. El visitante escribe su marca, la ve
impresa en los productos y arma un pedido que llega por WhatsApp.

## Uso

Abre `index.html` en el navegador. No requiere instalación ni servidor.

## Configuración

Todo lo propio del negocio está en `config.js`: número de WhatsApp, moneda,
productos, precios y cantidades mínimas. Cuando los precios sean los reales,
cambia `preciosDeEjemplo` a `false`.

## Límites actuales

Los pedidos no se guardan en una base de datos: solo viajan en el mensaje de
WhatsApp. No hay pagos en línea, inventario ni panel de administración.
