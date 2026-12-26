"use strict";
(() => {
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  const dinero = new Intl.NumberFormat(C.idioma, { style: "currency", currency: C.moneda, maximumFractionDigits: C.moneda === "COP" ? 0 : 2 });
  const LLAVE = "vxconfit-pedido";
  const POR_CONFIRMAR = "Por confirmar";

  const producto = (id) => C.productos.find((p) => p.id === id);
  const tienePrecio = (p) => typeof p.precio === "number";

  function el(tag, props = {}, ...hijos) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...hijos);
    return n;
  }

  // --- Pedido guardado en el navegador: [{ id, sabor, cantidad }] ---
  let lineas = [];
  try {
    const g = JSON.parse(localStorage.getItem(LLAVE));
    if (Array.isArray(g)) {
      lineas = g.filter((l) => {
        const p = l && producto(l.id);
        return p && Number.isInteger(l.cantidad) && l.cantidad > 0 && (p.sabores ? p.sabores.includes(l.sabor) : !l.sabor);
      });
    }
  } catch { /* sin datos válidos: se empieza de cero */ }
  function guardar() {
    try { localStorage.setItem(LLAVE, JSON.stringify(lineas)); } catch { /* almacenamiento no disponible */ }
  }

  function selector(p, inicial, alCambiar) {
    let cantidad = inicial;
    const salida = el("output", { textContent: cantidad });
    const menos = el("button", { type: "button", textContent: "−", ariaLabel: `Menos: ${p.nombre}`, disabled: cantidad <= 1 });
    const mas = el("button", { type: "button", textContent: "+", ariaLabel: `Más: ${p.nombre}` });
    const mover = (d) => {
      cantidad = Math.max(1, cantidad + d);
      salida.textContent = cantidad;
      menos.disabled = cantidad <= 1;
      alCambiar(cantidad);
    };
    menos.onclick = () => mover(-1);
    mas.onclick = () => mover(1);
    return el("div", { className: "cantidad" }, menos, salida, mas);
  }

  // --- Catálogo ---
  const tarjetas = C.productos.map((p) => {
    let cantidad = 1;
    let sabores = null;
    const agregar = el("button", { type: "button", className: "boton", textContent: "Agregar", ariaLabel: `Agregar ${p.nombre}` });
    agregar.onclick = () => {
      const sabor = sabores ? sabores.value : "";
      const igual = lineas.find((l) => l.id === p.id && l.sabor === sabor);
      if (igual) igual.cantidad += cantidad;
      else lineas.push({ id: p.id, sabor, cantidad });
      guardar();
      pintarPedido();
      $("anuncio").textContent = `Agregado al pedido: ${cantidad} × ${p.nombre}`;
      agregar.textContent = "Agregado";
      setTimeout(() => { agregar.textContent = "Agregar"; }, 1500);
    };
    const li = el("li", {},
      el("img", { loading: "lazy", width: 800, height: 800, alt: p.nombre, src: `imagenes/${p.foto}` }),
      el("h3", { textContent: p.nombre }),
      el("p", { className: "detalle", textContent: p.detalle }),
      el("p", { className: "precio", textContent: tienePrecio(p) ? dinero.format(p.precio) : "Precio por confirmar" }));
    if (p.sabores) {
      sabores = el("select", {}, ...p.sabores.map((s) => el("option", { value: s, textContent: s })));
      li.append(el("label", { className: "sabor" }, "Sabor", sabores));
    }
    li.append(el("div", { className: "comprar" }, selector(p, 1, (c) => { cantidad = c; }), agregar));
    $("productos").append(li);
    return { p, li };
  });

  const categorias = ["Todo", ...new Set(C.productos.map((p) => p.categoria))];
  const filtros = categorias.map((c, i) => {
    const b = el("button", { type: "button", textContent: c, ariaPressed: String(i === 0) });
    b.onclick = () => {
      filtros.forEach((f) => { f.ariaPressed = String(f === b); });
      tarjetas.forEach(({ p, li }) => { li.hidden = i !== 0 && p.categoria !== c; });
    };
    return b;
  });
  $("filtros").append(...filtros);

  // --- Pedido ---
  const nombreLinea = (l) => producto(l.id).nombre + (l.sabor ? ` (${l.sabor.toLowerCase()})` : "");
  const importe = (l) => {
    const p = producto(l.id);
    return tienePrecio(p) ? dinero.format(p.precio * l.cantidad) : POR_CONFIRMAR;
  };
  // Si falta algún precio no se muestra un total parcial, que podría confundirse con el valor a pagar.
  const total = () => lineas.every((l) => tienePrecio(producto(l.id)))
    ? dinero.format(lineas.reduce((s, l) => s + producto(l.id).precio * l.cantidad, 0))
    : POR_CONFIRMAR;

  function pintarTotales() {
    $("total").textContent = total();
    $("contador").textContent = lineas.reduce((s, l) => s + l.cantidad, 0);
    $("vacio").hidden = lineas.length > 0;
    $("lleno").hidden = lineas.length === 0;
    $("copia").hidden = true;
    $("estado").textContent = "";
  }
  function pintarPedido() {
    $("lineas").replaceChildren(...lineas.map((l) => {
      const p = producto(l.id);
      const valor = el("span", { className: "importe", textContent: importe(l) });
      const quitar = el("button", { type: "button", className: "quitar", textContent: "Quitar", ariaLabel: `Quitar ${p.nombre}` });
      quitar.onclick = () => {
        lineas = lineas.filter((x) => x !== l);
        guardar();
        pintarPedido();
        $("cerrar").focus();
      };
      const titulo = el("div", {}, el("strong", { textContent: p.nombre }));
      if (l.sabor) titulo.append(el("small", { textContent: l.sabor }));
      return el("li", {}, el("img", { src: `imagenes/${p.foto}`, alt: "" }), titulo, valor,
        selector(p, l.cantidad, (c) => { l.cantidad = c; valor.textContent = importe(l); guardar(); pintarTotales(); }), quitar);
    }));
    pintarTotales();
  }
  function textoPedido() {
    const notas = $("notas").value.trim();
    return ["Hola VX Confit, quiero hacer este pedido:", "",
      ...lineas.map((l) => `- ${l.cantidad} × ${nombreLinea(l)}${tienePrecio(producto(l.id)) ? `: ${importe(l)}` : ""}`),
      "", `Total: ${total().toLowerCase()}`, `Nombre: ${$("nombre").value.trim()}`,
      ...(notas ? [`Entrega: ${notas}`] : [])].join("\n");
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

  pintarPedido();
})();
