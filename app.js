const cop = n => new Intl.NumberFormat('es-CO', {
  style: 'currency', currency: 'COP', maximumFractionDigits: 0
}).format(n);

const el = (tag, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(tag), props);
  hijos.forEach(h => e.append(h));
  return e;
};

fetch('menu.json')
  .then(r => r.json())
  .then(({ restaurante, descripcion, categorias }) => {
    document.getElementById('nombre').textContent = restaurante;
    document.getElementById('descripcion').textContent = descripcion;
    document.title = `Menú · ${restaurante}`;

    const nav = document.getElementById('nav');
    const menu = document.getElementById('menu');
    menu.replaceChildren();

    categorias.forEach((cat, i) => {
      nav.append(el('a', { href: `#cat-${i}`, textContent: cat.nombre }));

      const titulo = el('h2', { textContent: cat.nombre });
      if (cat.icono) titulo.append(el('span', { className: 'icono', textContent: cat.icono }));
      const seccion = el('section', { id: `cat-${i}` }, titulo);

      cat.items.forEach(p => {
        const texto = el('div', { className: 'texto' },
          el('div', { className: 'linea' },
            el('h3', { textContent: p.nombre }),
            el('span', { className: 'puntos' }),
            el('span', { className: 'precio', textContent: cop(p.precio) })));
        if (p.descripcion) texto.append(el('p', { textContent: p.descripcion }));

        const art = el('article', {}, texto);
        if (p.imagen) {
          art.classList.add('con-foto');
          art.style.setProperty('--img', `url("img/${p.imagen}.webp")`);
        }
        seccion.append(art);
      });
      menu.append(seccion);
    });

    // Resalta en la barra la categoría que se está viendo
    const links = [...nav.children];
    const obs = new IntersectionObserver(entradas => {
      entradas.filter(e => e.isIntersecting).forEach(e => {
        links.forEach(a => a.classList.toggle('activa', a.hash === `#${e.target.id}`));
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    menu.querySelectorAll('section').forEach(s => obs.observe(s));
  })
  .catch(() => {
    document.getElementById('menu').innerHTML =
      '<p class="aviso">No se pudo cargar el menú. Intenta de nuevo.</p>';
  });
