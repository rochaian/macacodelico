(() => {
  const root = document.documentElement;
  const C = window.ASPILIA_CONTATO;
  const PRODUTOS = window.ASPILIA_PRODUTOS || [];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => 1 - Math.pow(1 - t, 3);
  const LANDSCAPE = new Set(["duas-meninas", "img_9157", "img_9356", "img_9540", "img_9544", "capa-colecao"]);

  const whats = (texto) => `https://wa.me/${C.whatsapp}?text=${encodeURIComponent(texto)}`;
  const srcset = (name) => LANDSCAPE.has(name)
    ? `img/${name}-sm.webp 720w, img/${name}.webp 1600w`
    : `img/${name}-sm.webp 480w, img/${name}.webp 1067w`;

  /* ---------- Herbário ---------- */
  const grid = document.getElementById("specimens");
  const tilts = [-1.1, .8, -.4, 1.2, -.9, .5];
  PRODUTOS.forEach((p, i) => {
    const no = String(i + 1).padStart(2, "0");
    const cores = p.cores.map(([n, hex]) => `<span class="swatch"><i style="background:${hex}"></i>${n}</span>`).join("");
    const msg = `Oi! Vi o site da coleção Aspília e quero a peça Nº ${no}: ${p.nome}.`;
    const el = document.createElement("article");
    el.className = "sheet reveal";
    el.dataset.cat = p.categoria;
    el.style.setProperty("--tilt", `${tilts[i % tilts.length]}deg`);
    el.innerHTML = `
      <button class="sheet__media" type="button" aria-label="Ver outra foto: ${p.nome}" ${p.alt ? "" : "disabled"}>
        <img src="img/${p.img}-sm.webp" srcset="${srcset(p.img)}" sizes="(max-width: 760px) 90vw, 360px" alt="${p.nome}" loading="lazy">
        ${p.alt ? `<img class="alt" src="img/${p.alt}-sm.webp" srcset="${srcset(p.alt)}" sizes="(max-width: 760px) 90vw, 360px" alt="" loading="lazy"><span class="sheet__flip">↻ virar</span>` : ""}
      </button>
      <div class="sheet__label">
        <p class="sheet__no">Espécime nº ${no}</p>
        <h3 class="sheet__name">${p.nome}</h3>
        <dl>
          <dt>Cor</dt><dd><span class="swatches">${cores}</span></dd>
          <dt>Propriedade</dt><dd>${p.propriedade}</dd>
          ${p.preco ? `<dt>Preço</dt><dd>${p.preco}</dd>` : ""}
        </dl>
        <div class="sheet__actions">
          <a class="btn btn--ink" href="${whats(msg)}" target="_blank" rel="noopener">Quero essa</a>
          <a class="btn btn--line" href="${p.loja || C.loja}" target="_blank" rel="noopener">${p.loja ? "Ver na loja" : "Loja"}</a>
        </div>
      </div>`;
    const media = el.querySelector(".sheet__media");
    media.addEventListener("click", () => el.classList.toggle("is-flipped"));
    grid.appendChild(el);
  });

  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      document.querySelectorAll(".chip").forEach((c) => {
        const on = c === chip;
        c.classList.toggle("is-on", on);
        c.setAttribute("aria-pressed", on);
      });
      grid.querySelectorAll(".sheet").forEach((s) => {
        s.classList.toggle("is-hidden", f !== "todos" && s.dataset.cat !== f);
      });
    });
  });

  /* ---------- CTAs ---------- */
  document.getElementById("cta-whats").href = whats("Oi! Vi o site da coleção Aspília e quero comprar.");
  document.getElementById("cta-loja").href = C.loja;
  document.getElementById("cta-insta").href = C.instagram;

  /* ---------- Reveal ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -10% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  /* ---------- Scroll: o detox ---------- */
  const ritual = document.getElementById("ritual");
  const steps = [...document.querySelectorAll(".step")];
  const thresholds = [0, .24, .5, .74];
  const meter = document.querySelector(".meter");
  const meterNum = document.querySelector(".meter__num");
  const nav = document.querySelector(".nav");
  const look = document.querySelector(".lookbook");
  const track = document.querySelector(".lookbook__track");
  const desktop = window.matchMedia("(min-width: 761px)");

  function sizeLookbook() {
    if (desktop.matches) {
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      look.style.height = `${window.innerHeight + extra}px`;
    } else {
      look.style.height = "";
      track.style.transform = "";
    }
  }

  let ticking = false;
  function update() {
    ticking = false;
    const vh = window.innerHeight;

    // Ritual
    const r = ritual.getBoundingClientRect();
    const total = ritual.offsetHeight - vh;
    const p = clamp(-r.top / total);
    const detox = ease(clamp(p / .72));
    root.style.setProperty("--detox", detox.toFixed(4));
    root.style.setProperty("--draw", clamp(p / .6).toFixed(4));
    root.style.setProperty("--bloom", ease(clamp((p - .42) / .28)).toFixed(4));

    let idx = 0;
    thresholds.forEach((t, i) => { if (p >= t) idx = i; });
    steps.forEach((s, i) => s.classList.toggle("is-active", i === idx));

    const pct = Math.round((1 - detox) * 100);
    meterNum.textContent = `${pct}%`;
    meter.classList.toggle("is-clean", pct < 35);
    meter.classList.toggle("is-hidden", r.bottom < vh * .6);
    nav.classList.toggle("is-solid", r.bottom < vh * .5);

    // Lookbook horizontal
    if (desktop.matches) {
      const lr = look.getBoundingClientRect();
      const range = look.offsetHeight - vh;
      const q = range > 0 ? clamp(-lr.top / range) : 0;
      const extra = Math.max(0, track.scrollWidth - window.innerWidth);
      track.style.transform = `translate3d(${-q * extra}px,0,0)`;
    }
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", () => { sizeLookbook(); update(); });
  window.addEventListener("load", () => { sizeLookbook(); update(); });
  sizeLookbook();
  update();
})();
