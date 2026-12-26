// Aquí se cambia todo lo propio del negocio. No hace falta tocar los demás archivos.
window.CONFIG = {
  // Número de WhatsApp que recibe los pedidos: indicativo del país + número, solo dígitos.
  // Mientras esté vacío, el pedido se copia como texto en lugar de enviarse.
  whatsapp: "",

  // Moneda y formato de los precios.
  moneda: "COP",
  idioma: "es-CO",

  // precio: solo el número, sin puntos (por ejemplo 4500). Con null se muestra "Precio por confirmar".
  // sabores: opcional; el cliente elige uno.
  // foto: nombre del archivo dentro de la carpeta imagenes.
  productos: [
    { id: "lokino", nombre: "Lokiño", detalle: "Caramelos masticables, 100 unidades", categoria: "Dulces", precio: null, foto: "lokino.webp" },
    { id: "cheese-tris", nombre: "Cheese Tris", detalle: "Pasabocas de maíz con queso, 150 g", categoria: "Pasabocas", precio: null, foto: "cheese-tris.webp" },
    { id: "nucita", nombre: "Nucita wafer", detalle: "Wafer con avellana, Colombina", categoria: "Galletas", precio: null, foto: "nucita.webp" },
    { id: "masmelos", nombre: "Masmelos", detalle: "Bolsa de masmelos de colores", categoria: "Dulces", precio: null, foto: "masmelos.webp" },
    { id: "flaps", nombre: "Flaps", detalle: "Cereal relleno, 150 g", categoria: "Pasabocas", precio: null, foto: "flaps.webp", sabores: ["Dulce de leche", "Chocolate"] },
    { id: "muuu", nombre: "Muuu", detalle: "Galletas de leche, 10 paquetes, 216 g", categoria: "Galletas", precio: null, foto: "muuu.webp" },
    { id: "merengues", nombre: "Merengues", detalle: "Caja de merengues de colores", categoria: "Dulces", precio: null, foto: "merengues.webp" },
    { id: "pepito", nombre: "Pepito", detalle: "Pasabocas de maíz horneado", categoria: "Pasabocas", precio: null, foto: "pepito.webp" },
    { id: "galletas-rellenas", nombre: "Galletas rellenas", detalle: "Bolsa de 5 galletas", categoria: "Galletas", precio: null, foto: "galletas-rellenas.webp" },
    { id: "cafe-gurme", nombre: "Café Gurmé", detalle: "Dulces de café, 50 unidades", categoria: "Dulces", precio: null, foto: "cafe-gurme.webp" },
    { id: "mega-bit", nombre: "Mega Bit", detalle: "Cereal de cacao relleno de chocolate", categoria: "Pasabocas", precio: null, foto: "mega-bit.webp" },
    { id: "maria", nombre: "María La Pampa", detalle: "Galletas dulces tipo María", categoria: "Galletas", precio: null, foto: "maria.webp" },
    { id: "yogurt", nombre: "Happy Iogurte", detalle: "Caramelos masticables Florestal, 250 g", categoria: "Dulces", precio: null, foto: "yogurt.webp" },
    { id: "kikitos", nombre: "Kikitos", detalle: "Pasabocas horneados de queso", categoria: "Pasabocas", precio: null, foto: "kikitos.webp" },
    { id: "babo", nombre: "Babo La Pampa", detalle: "Galletas rellenas de chocolate", categoria: "Galletas", precio: null, foto: "babo.webp" },
    { id: "flopito", nombre: "Flopito Baby", detalle: "Chupetas de fresa Florestal, 200 g", categoria: "Dulces", precio: null, foto: "flopito.webp" },
    { id: "galletas-caja", nombre: "Galletas en caja", detalle: "Caja de galletas redondas", categoria: "Galletas", precio: null, foto: "galletas-caja.webp" }
  ]
};
