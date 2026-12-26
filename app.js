"use strict";
(() => {
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  const dinero = new Intl.NumberFormat(C.idioma, { style: "currency", currency: C.moneda, maximumFractionDigits: C.moneda === "COP" ? 0 : 2 });
  const numero = new Intl.NumberFormat(C.idioma);
  const COLORES = [
    ["Amarillo", "#ffc800"], ["Rojo", "#d9262e"], ["Azul", "#1746c7"],
    ["Verde", "#0b6e4f"], ["Naranja", "#ff7a1a"], ["Negro", "#161616"]
  ];
  const MARCA_VACIA = "Tu marca";
  const LLAVE = "vxcontfi-pedido";

  // --- Estado guardado en el navegador ---
  let estado = { marca: "", color: COLORES[0][1], lineas: [] };
  try {
    const g = JSON.parse(localStorage.getItem(LLAVE));
    if (g && Array.isArray(g.lineas)) {
      estado = {
        marca: String(g.marca || "").slice(0, 18),
        color: COLORES.some((c) => c[1] === g.color) ? g.color : COLORES[0][1],
        lineas: g.lineas.filter((l) => producto(l.id) && Number.isInteger(l.cantidad) && l.cantidad >= producto(l.id).minimo)
      };
    }
  } catch { /* sin datos válidos: se empieza de cero */ }
  function guardar() {
    try { localStorage.setItem(LLAVE, JSON.stringify(estado)); } catch { /* almacenamiento no disponible */ }
  }
  function producto(id) { return C.productos.find((p) => p.id === id); }
  function nombreColor(hex) { return COLORES.find((c) => c[1] === hex)?.[0] ?? hex; }

  function el(tag, props = {}, ...hijos) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...hijos);
    return n;
  }

  // --- Dibujos: cada uno marca con data-ancho/data-alto el espacio disponible para el texto ---
  const texto = (x, y, ancho, alto, extra = "") =>
    `<text x="${x}" y="${y}" data-ancho="${ancho}" data-alto="${alto}" text-anchor="middle" dominant-baseline="central" font-family="Anybody, sans-serif" font-weight="800" ${extra}></text>`;
  const F = 'fill="var(--marca)"', T = 'fill="var(--sobre)"';
  const DIBUJOS = {
    camiseta: `<path ${F} d="M150 62 98 84 58 142l38 26 18-20v122h172V148l18 20 38-26-40-58-52-22c-8 22-92 22-100 0Z"/><path d="M150 62c8 22 92 22 100 0l-10-4c-10 14-70 14-80 0Z" fill="#000" opacity=".22"/>${texto(200, 158, 146, 44, T)}`,
    gorra: `<path ${F} d="M92 194c0-74 44-114 108-114s108 40 108 114Z"/><circle ${F} cx="200" cy="79" r="8"/><path d="M200 82v112M200 82c-46 24-62 60-64 112M200 82c46 24 62 60 64 112" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="2"/><path ${F} d="M84 194h232c14 20 18 34 14 44-70-24-190-24-260 0-4-10 0-24 14-44Z"/><path d="M84 194h232c14 20 18 34 14 44-70-24-190-24-260 0-4-10 0-24 14-44Z" fill="#000" opacity=".25"/>${texto(200, 158, 138, 38, T)}`,
    mug: `<path d="M276 112h22c50 0 50 92 0 92h-22" fill="none" stroke="#fff" stroke-width="18"/><path d="M106 72h176v176q0 16-16 16H122q-16 0-16-16Z" fill="#fff"/><path ${F} d="M106 112h176v96H106Z"/><path d="M106 72h26v192h-10q-16 0-16-16Z" fill="#000" opacity=".07"/>${texto(194, 160, 150, 46, T)}`,
    pendon: `<path d="M118 270h164v10H118Z" fill="#161616"/><path ${F} d="M136 24h128v246H136Z"/><path d="M132 20h136v7H132Z" fill="#161616"/>${texto(200, 147, 218, 74, `${T} transform="rotate(-90 200 147)"`)}`,
    tarjeta: `<g transform="rotate(-7 200 150)"><path d="M112 72h208v118H112Z" fill="#fff"/><path ${F} d="M132 164h70v7h-70Z"/><path d="M132 148h108v5H132ZM132 134h84v5h-84Z" fill="#bdbdbd"/></g><g transform="rotate(5 200 160)"><path ${F} d="M88 114h208v118H88Z"/>${texto(192, 173, 172, 52, T)}</g>`,
    sticker: `<g transform="rotate(-8 200 150)"><circle cx="200" cy="150" r="104" fill="#fff"/><circle ${F} cx="200" cy="150" r="93"/>${texto(200, 150, 158, 54, T)}</g>`
  };
  function svg(contenido, caja = "0 0 400 300") {
    return `<svg viewBox="${caja}" aria-hidden="true">${contenido}</svg>`;
  }
  const VALLA = svg(`<path d="M130 330h26v230h-26ZM444 330h26v230h-26Z" fill="var(--poste)"/><path d="M130 420 470 520M470 420 130 520" stroke="var(--poste)" stroke-width="7"/><path d="M8 40h584v300H8Z" fill="var(--poste)"/><path d="M22 54h556v272H22Z" fill="#fff"/><path d="M8 340h584v12H8Z" fill="#3a3a3a"/>${texto(300, 192, 490, 190, 'fill="#161616"')}`, "0 0 600 560");

  const lienzo = document.createElement("canvas").getContext("2d");
  function ajustarTextos() {
    const m = estado.marca.trim() || MARCA_VACIA;
    lienzo.font = "800 100px Anybody, sans-serif";
    const ancho = Math.max(1, lienzo.measureText(m).width);
    for (const t of document.querySelectorAll("text[data-ancho]")) {
      t.textContent = m;
      t.setAttribute("font-size", Math.min(+t.dataset.alto, (+t.dataset.ancho / ancho) * 100).toFixed(1));
    }
  }
  function pintarMarca() {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(estado.color.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    const luz = 0.2126 * r + 0.7152 * g + 0.0722 * b;
    const raiz = document.documentElement.style;
    raiz.setProperty("--marca", estado.color);
    raiz.setProperty("--sobre", luz > 0.2 ? "#161616" : "#ffffff");
    raiz.setProperty("--poste", luz < 0.02 ? "#8c8c8c" : "#161616");
    ajustarTextos();
  }

  function selector(p, cantidad, alCambiar) {
    const salida = el("output", { textContent: numero.format(cantidad) });
    const menos = el("button", { type: "button", textContent: "−", ariaLabel: `Menos: ${p.nombre}` });
    const mas = el("button", { type: "button", textContent: "+", ariaLabel: `Más: ${p.nombre}` });
    const mover = (d) => {
      cantidad = Math.max(p.minimo, cantidad + d);
      salida.textContent = numero.format(cantidad);
      menos.disabled = cantidad <= p.minimo;
      alCambiar(cantidad);
    };
    menos.disabled = cantidad <= p.minimo;
    menos.onclick = () => mover(-p.paso);
    mas.onclick = () => mover(p.paso);
    return el("div", { className: "cantidad" }, menos, salida, mas);
  }

  // --- Catálogo ---
  for (const p of C.productos) {
    let cantidad = p.minimo;
    const agregar = el("button", { type: "button", className: "principal", textContent: "Agregar", ariaLabel: `Agregar ${p.nombre}` });
    agregar.onclick = () => {
      const marca = estado.marca.trim();
      const igual = estado.lineas.find((l) => l.id === p.id && l.marca === marca && l.color === estado.color);
      if (igual) igual.cantidad += cantidad;
      else estado.lineas.push({ id: p.id, cantidad, marca, color: estado.color });
      guardar();
      pintarPedido();
      $("anuncio").textContent = `${p.nombre}: ${numero.format(cantidad)} en el pedido`;
      agregar.textContent = "Agregado";
      setTimeout(() => { agregar.textContent = "Agregar"; }, 1500);
    };
    const muestra = el("div", { className: "muestra" });
    muestra.innerHTML = svg(DIBUJOS[p.dibujo] ?? DIBUJOS.sticker);
    const precio = el("p", { className: "precio" }, el("strong", { textContent: dinero.format(p.precio) }), " por unidad");
    if (p.minimo > 1) precio.append(`, mínimo ${numero.format(p.minimo)}`);
    $("productos").append(el("li", {}, muestra,
      el("h3", { textContent: p.nombre }),
      el("p", { className: "detalle", textContent: p.detalle }),
      precio,
      el("div", { className: "comprar" }, selector(p, cantidad, (c) => { cantidad = c; }), agregar)));
  }
  $("aviso").hidden = !C.preciosDeEjemplo;
  $("valla").innerHTML = VALLA;

  // --- Pedido ---
  const importe = (l) => producto(l.id).precio * l.cantidad;
  const total = () => estado.lineas.reduce((s, l) => s + importe(l), 0);
  const descripcion = (l) => `${l.marca ? `Marca: ${l.marca}` : "Marca por definir"}, color ${nombreColor(l.color).toLowerCase()}`;

  function pintarTotales() {
    $("total").textContent = dinero.format(total());
    $("contador").textContent = estado.lineas.length;
    $("vacio").hidden = estado.lineas.length > 0;
    $("lleno").hidden = estado.lineas.length === 0;
    $("copia").hidden = true;
    $("estado").textContent = "";
  }
  function pintarPedido() {
    $("lineas").replaceChildren(...estado.lineas.map((l) => {
      const p = producto(l.id);
      const valor = el("span", { className: "importe", textContent: dinero.format(importe(l)) });
      const quitar = el("button", { type: "button", className: "quitar", textContent: "Quitar", ariaLabel: `Quitar ${p.nombre}` });
      quitar.onclick = () => {
        estado.lineas = estado.lineas.filter((x) => x !== l);
        guardar();
        pintarPedido();
        $("cerrar").focus();
      };
      return el("li", {},
        el("div", {}, el("strong", { textContent: p.nombre }), el("small", { textContent: descripcion(l) })), valor,
        selector(p, l.cantidad, (c) => { l.cantidad = c; valor.textContent = dinero.format(importe(l)); guardar(); pintarTotales(); }), quitar);
    }));
    pintarTotales();
  }
  function textoPedido() {
    const notas = $("notas").value.trim();
    return ["Hola, quiero hacer este pedido en vxcontfi:", "",
      ...estado.lineas.map((l) => `- ${numero.format(l.cantidad)} × ${producto(l.id).nombre} (${descripcion(l)}): ${dinero.format(importe(l))}`),
      "", `Total: ${dinero.format(total())}`, `Nombre: ${$("nombre").value.trim()}`,
      ...(notas ? [`Detalles: ${notas}`] : [])].join("\n");
  }
  const telefono = String(C.whatsapp).replace(/\D/g, "");
  $("boton-enviar").textContent = telefono ? "Enviar por WhatsApp" : "Copiar pedido";
  $("enviar").onsubmit = async (e) => {
    e.preventDefault();
    const mensaje = textoPedido();
    if (telefono) {
      window.open(`https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`, "_blank", "noopener");
      $("estado").textContent = "Abrimos WhatsApp con tu pedido escrito. Presiona enviar allí para terminar.";
      return;
    }
    $("copia").value = mensaje;
    $("copia").hidden = false;
    try {
      await navigator.clipboard.writeText(mensaje);
      $("estado").textContent = "Pedido copiado. Aún no se ha enviado a nadie.";
    } catch {
      $("copia").select();
      $("estado").textContent = "Selecciona y copia el texto. Aún no se ha enviado a nadie.";
    }
  };
  $("abrir").onclick = () => $("pedido").showModal();
  $("cerrar").onclick = () => $("pedido").close();
  $("pedido").onclick = (e) => { if (e.target === $("pedido") && e.clientX < $("pedido").getBoundingClientRect().left) $("pedido").close(); };

  // --- Personalización ---
  $("marca").value = estado.marca;
  $("marca").oninput = (e) => { estado.marca = e.target.value; guardar(); ajustarTextos(); };
  for (const [nombre, hex] of COLORES) {
    const radio = el("input", { type: "radio", name: "color", value: hex, checked: hex === estado.color, ariaLabel: nombre });
    radio.onchange = () => { estado.color = hex; guardar(); pintarMarca(); };
    const muestra = el("span");
    muestra.style.background = hex;
    $("colores").append(el("label", { title: nombre }, radio, muestra));
  }
  $("probar").onsubmit = (e) => {
    e.preventDefault();
    $("catalogo").scrollIntoView();
    $("catalogo").focus({ preventScroll: true });
  };

  pintarMarca();
  pintarPedido();
  document.fonts?.load("800 100px Anybody").then(ajustarTextos, () => {});
})();
