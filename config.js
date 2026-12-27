// Aquí se cambia todo lo propio del negocio. No hace falta tocar los demás archivos.
window.CONFIG = {
  // WhatsApp del vendedor: indicativo del país + número, solo dígitos (Colombia: 57 y los 10 dígitos).
  // Mientras esté vacío, el botón de WhatsApp no aparece.
  whatsapp: "",
  mensajeWhatsapp: "Hola VX Confit, vi su catálogo y quiero más información.",

  // Moneda y formato de los precios.
  moneda: "COP",
  idioma: "es-CO",

  // precio: solo el número, sin puntos (por ejemplo 4500). Con null no se muestra precio.
  // sabores: opcional; se muestran debajo del producto.
  // foto: nombre del archivo dentro de la carpeta imagenes.
  productos: [
    { id: "lokino", nombre: "Lokiño", detalle: "Caramelos masticables, 100 unidades", categoria: "Dulces", precio: null, foto: "lokino.webp" },
    { id: "cheese-tris", nombre: "Cheese Tris", detalle: "Snacks de maíz con queso, 150 g", categoria: "Snacks", precio: null, foto: "cheese-tris.webp" },
    { id: "nucita", nombre: "Nucita wafer", detalle: "Wafer con avellana, Colombina", categoria: "Galletas", precio: null, foto: "nucita.webp" },
    { id: "masmelos", nombre: "Huevos de gato", detalle: "Bolsa de masmelos de colores", categoria: "Dulces", precio: null, foto: "masmelos.webp" },
    { id: "flaps", nombre: "Flip", detalle: "Cereal relleno, 150 g", categoria: "Snacks", precio: null, foto: "flaps.webp", sabores: ["Dulce de leche", "Chocolate"] },
    { id: "muuu", nombre: "Muuu", detalle: "Galletas de leche, 10 paquetes, 216 g", categoria: "Galletas", precio: null, foto: "muuu.webp" },
    { id: "merengues", nombre: "Suspiros", detalle: "Caja de suspiros de colores", categoria: "Dulces", precio: null, foto: "merengues.webp" },
    { id: "pepito", nombre: "Pepito", detalle: "Snacks de maíz horneado", categoria: "Snacks", precio: null, foto: "pepito.webp" },
    { id: "galletas-rellenas", nombre: "Galletas rellenas", detalle: "Bolsa de 5 galletas", categoria: "Galletas", precio: null, foto: "galletas-rellenas.webp" },
    { id: "cafe-gurme", nombre: "Café Gurmé", detalle: "Dulces de café, 50 unidades", categoria: "Dulces", precio: null, foto: "cafe-gurme.webp" },
    { id: "mega-bit", nombre: "Mega Bit", detalle: "Cereal de cacao relleno de chocolate", categoria: "Snacks", precio: null, foto: "mega-bit.webp" },
    { id: "maria", nombre: "María La Pampa", detalle: "Galletas dulces tipo María", categoria: "Galletas", precio: null, foto: "maria.webp" },
    { id: "yogurt", nombre: "Happy Iogurte", detalle: "Caramelos masticables Florestal, 250 g", categoria: "Dulces", precio: null, foto: "yogurt.webp" },
    { id: "kikitos", nombre: "Kikitos", detalle: "Snacks horneados de queso", categoria: "Snacks", precio: null, foto: "kikitos.webp" },
    { id: "babo", nombre: "Babo La Pampa", detalle: "Galletas rellenas de chocolate", categoria: "Galletas", precio: null, foto: "babo.webp" },
    { id: "flopito", nombre: "Flopito Baby", detalle: "Chupetas de fresa Florestal, 200 g", categoria: "Dulces", precio: null, foto: "flopito.webp" },
    { id: "galletas-caja", nombre: "Polvorosas", detalle: "Caja de galletas polvorosas", categoria: "Galletas", precio: null, foto: "galletas-caja.webp" }
  ]
};
