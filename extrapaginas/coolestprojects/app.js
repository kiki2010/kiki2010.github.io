(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const store = {
    get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const TAPES = ["var(--yellow)", "var(--pink)", "var(--blue)", "var(--green)", "var(--orange)"];
  const AR = { landscape: "4/3", portrait: "3/4", square: "1/1" };
  const DEMO = ["landscape", "portrait", "square", "portrait", "landscape"];
  const DECO = ["★", "♥", "✿", "✦", "☺", "☼"];

  // Texto editable; se guarda en este navegador (localStorage)
  function editable(el, key, fallback = "") {
    const saved = store.get("cp:" + key);
    el.textContent = saved !== null ? saved : fallback;
    el.contentEditable = "true";
    el.spellcheck = false;
    el.addEventListener("blur", () => store.set("cp:" + key, el.textContent.trim()));
    el.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); el.blur(); } });
  }
  document.querySelectorAll("[data-edit]").forEach(el => editable(el, el.dataset.edit, SITE[el.dataset.edit] || ""));

  // Orientación automática a partir de las dimensiones reales
  function setOrient(fig, w, h) {
    if (!w || !h) return;
    const r = w / h, o = r > 1.15 ? "landscape" : r < 0.87 ? "portrait" : "square";
    fig.classList.remove("landscape", "portrait", "square");
    fig.classList.add(o);
    fig.querySelector(".media").style.setProperty("--ar", w + "/" + h);
  }

  // Lazy load de videos
  const vidObs = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { const v = e.target; v.src = v.dataset.src; vidObs.unobserve(v); }
  }), { rootMargin: "400px" });

  const lbList = [];
  function card(m, i) {
    const fig = document.createElement("figure");
    const auto = m.orientation === "auto";
    const o = auto ? (m.file ? "landscape" : DEMO[i % 5]) : m.orientation;
    fig.className = "polaroid reveal " + o;
    fig.style.cssText = `--r:${(m.id * 37) % 7 - 3}deg;--tr:${(m.id * 29) % 9 - 4}deg;--tc:${TAPES[m.id % 5]};margin-top:${(m.id * 53) % 4 * 14}px`;
    fig.innerHTML = `<span class="tape"></span><span class="num">${String(m.id).padStart(2, "0")}</span><div class="media" style="--ar:${AR[o]}"></div>`;
    const box = fig.querySelector(".media");

    if (m.file && m.type === "video") {
      const v = document.createElement("video");
      v.controls = true; v.preload = "metadata"; v.playsInline = true; v.muted = true; v.defaultMuted = true; v.setAttribute("muted", "");
      v.addEventListener("volumechange", () => { if (!v.muted) v.muted = true; }); // siempre sin audio
      v.dataset.src = m.file;
      v.addEventListener("loadedmetadata", () => auto && setOrient(fig, v.videoWidth, v.videoHeight));
      box.append(v); vidObs.observe(v);
    } else if (m.file) {
      const img = new Image();
      img.loading = "lazy"; img.decoding = "async"; img.src = m.file; img.alt = m.title || "Recuerdo " + m.id;
      img.addEventListener("load", () => auto && setOrient(fig, img.naturalWidth, img.naturalHeight));
      img.addEventListener("click", () => openLb(lbList.findIndex(x => x.fig === fig)));
      box.append(img); box.classList.add("zoom");
      lbList.push({ src: m.file, fig });
    } else {
      box.innerHTML = `<div class="ph"><b class="hand">foto o video ${String(m.id).padStart(2, "0")}</b><small>placeholder · ${m.category}</small></div>`;
    }

    const cap = document.createElement("figcaption");
    [["h3", "t", "title", "Título"], ["span", "d", "date", "Fecha"], ["p", "p", "description", "Descripción"],
     ["p", "c", "context", "Contexto"], ["p", "x hand", "extra", "Texto adicional"]].forEach(([tag, cls, f, ph]) => {
      const e = document.createElement(tag);
      e.className = cls; e.dataset.ph = ph; editable(e, `m${m.id}-${f}`, m[f]); cap.append(e);
    });
    fig.append(cap);
    return fig;
  }

  // Capítulos
  const main = $("#chapters"), links = $("#links");
  SECTIONS.forEach((s, i) => {
    links.insertAdjacentHTML("beforeend", `<a class="hand" href="#${s.id}">${s.title.toLowerCase()}</a>`);
    const sec = document.createElement("section");
    sec.id = s.id; sec.className = "chapter " + s.color;
    sec.innerHTML = `<div class="head"><h2 class="tag-h">${s.title}</h2><p class="hint hand">${s.hint}</p>
      <p class="chnote hand" data-ph="[Una nota sobre este capítulo]"></p></div><div class="board"></div>`;
    editable($(".chnote", sec), "note-" + s.id);
    const board = $(".board", sec);
    MEMORIES.filter(m => m.category === s.id).forEach((m, j) => board.append(card(m, j)));
    for (let k = 0; k < 3; k++) {
      const d = document.createElement("span");
      d.className = "stk"; d.setAttribute("aria-hidden", "true");
      d.textContent = DECO[(i * 3 + k) % DECO.length];
      d.style.cssText = `top:${8 + (i * 17 + k * 31) % 80}%;${k % 2 ? "right" : "left"}:${1 + (k * 3 + i) % 4}%;--r:${(i * 20 + k * 40) % 50 - 25}deg`;
      sec.append(d);
    }
    main.append(sec);
  });

  // Foto principal de portada
  const hm = $("#heroPhoto .media");
  if (SITE.heroImage) {
    const img = new Image(); img.src = SITE.heroImage; img.alt = "Foto principal";
    img.onload = () => setOrient($("#heroPhoto"), img.naturalWidth, img.naturalHeight);
    hm.append(img);
  } else hm.innerHTML = `<div class="ph"><b class="hand">imagen principal</b><small>placeholder</small></div>`;

  // Animaciones al hacer scroll
  const rev = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); rev.unobserve(e.target); }
  }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => rev.observe(el));

  // Navegación: sección activa
  const nav = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.querySelectorAll("a").forEach(a => a.classList.toggle("on", a.hash === "#" + e.target.id));
  }), { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll(".chapter").forEach(s => nav.observe(s));

  // Lightbox
  const lb = $("#lb"), lbImg = $("img", lb), lbCap = $(".lb-cap", lb);
  let cur = 0;
  function openLb(i) {
    if (i < 0) return;
    cur = (i + lbList.length) % lbList.length;
    const { src, fig } = lbList[cur];
    lbImg.src = src;
    lbCap.textContent = [$(".t", fig).textContent, $(".d", fig).textContent, $(".p", fig).textContent].filter(Boolean).join(" · ");
    lb.hidden = false; document.body.style.overflow = "hidden";
  }
  const closeLb = () => { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; };
  $(".lb-x", lb).onclick = closeLb;
  $(".lb-p", lb).onclick = () => openLb(cur - 1);
  $(".lb-n", lb).onclick = () => openLb(cur + 1);
  lb.addEventListener("click", e => { if (e.target === lb) closeLb(); });
  document.addEventListener("keydown", e => {
    if (lb.hidden) return;
    if (e.key === "Escape") closeLb();
    if (e.key === "ArrowLeft") openLb(cur - 1);
    if (e.key === "ArrowRight") openLb(cur + 1);
  });
})();
