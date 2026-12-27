"use strict";
(() => {
  const C = window.CONFIG;
  const $ = (id) => document.getElementById(id);
  const dinero = new Intl.NumberFormat(C.idioma, { style: "currency", currency: C.moneda, maximumFractionDigits: C.moneda === "COP" ? 0 : 2 });

  function el(tag, props = {}, ...hijos) {
    const n = Object.assign(document.createElement(tag), props);
    n.append(...hijos);
    return n;
  }

  const tarjetas = C.productos.map((p) => {
    const li = el("li", {},
      el("img", { loading: "lazy", width: 800, height: 800, alt: p.nombre, src: `imagenes/${p.foto}` }),
      el("h3", { textContent: p.nombre }),
      el("p", { className: "detalle", textContent: p.detalle }));
    if (p.sabores) li.append(el("p", { className: "detalle", textContent: `Sabores: ${p.sabores.join(", ").toLowerCase()}` }));
    if (typeof p.precio === "number") li.append(el("p", { className: "precio", textContent: dinero.format(p.precio) }));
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

  const telefono = String(C.whatsapp).replace(/\D/g, "");
  if (telefono) {
    $("whatsapp").href = `https://wa.me/${telefono}?text=${encodeURIComponent(C.mensajeWhatsapp)}`;
    $("whatsapp").hidden = false;
  }
})();
