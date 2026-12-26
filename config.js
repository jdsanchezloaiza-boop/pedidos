// Aquí se cambia todo lo propio del negocio. No hace falta tocar los demás archivos.
window.CONFIG = {
  // Número de WhatsApp que recibe los pedidos: indicativo del país + número, solo dígitos.
  // Mientras esté vacío, el pedido se copia como texto en lugar de enviarse.
  whatsapp: "",

  // Moneda y formato de los precios.
  moneda: "COP",
  idioma: "es-CO",

  // Cambiar a false cuando los productos y precios sean los reales.
  preciosDeEjemplo: true,

  // dibujo: camiseta, gorra, mug, pendon, tarjeta o sticker.
  // minimo: cantidad mínima. paso: de cuánto en cuánto sube la cantidad.
  productos: [
    { id: "camiseta", nombre: "Camiseta estampada", detalle: "Algodón, estampado al frente", precio: 32000, minimo: 6, paso: 1, dibujo: "camiseta" },
    { id: "pendon", nombre: "Pendón", detalle: "Lona de 80 × 200 cm, con base", precio: 95000, minimo: 1, paso: 1, dibujo: "pendon" },
    { id: "mug", nombre: "Mug", detalle: "Cerámica de 11 onzas", precio: 18000, minimo: 6, paso: 1, dibujo: "mug" },
    { id: "gorra", nombre: "Gorra bordada", detalle: "Bordado al frente, cierre ajustable", precio: 28000, minimo: 6, paso: 1, dibujo: "gorra" },
    { id: "tarjeta", nombre: "Tarjetas de presentación", detalle: "9 × 5 cm, impresas a dos caras", precio: 150, minimo: 500, paso: 500, dibujo: "tarjeta" },
    { id: "sticker", nombre: "Stickers troquelados", detalle: "Vinilo de 6 cm, resistente al agua", precio: 600, minimo: 100, paso: 50, dibujo: "sticker" }
  ]
};
