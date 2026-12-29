(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (s = "") =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Placeholder gradient for missing images
  const hues = [32, 200, 340, 150, 260, 15, 180, 290, 60];
  const ph = (i) => `background:linear-gradient(135deg,hsl(${hues[i % hues.length]} 45% 62%),hsl(${(hues[i % hues.length] + 40) % 360} 40% 38%))`;

  // Header / hero
  document.title = S.name;
  $("brand").textContent = S.name;
  $("heroEyebrow").textContent = S.location;
  $("heroTitle").innerHTML = `Hi, I'm ${esc(S.name.split(" ")[0])}.<br><span>${esc(S.role)}</span>`;
  $("heroLead").textContent = S.heroLead;
  $("heroLinks").innerHTML =
    `<a class="btn" href="#work">See my work</a><a class="btn ghost" href="#photography">View photographs</a>`;

  // About
  $("aboutPhoto").innerHTML = S.about.photo
    ? `<img src="${esc(S.about.photo)}" alt="${esc(S.name)}" loading="lazy">`
    : `<div class="ph" style="${ph(0)}"><span>${esc(S.name.split(" ").map((w) => w[0]).join(""))}</span></div>`;
  $("aboutText").innerHTML = S.about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("");
  $("skills").innerHTML = S.about.skills.map((s) => `<li>${esc(s)}</li>`).join("");

  // Work
  $("workGrid").innerHTML = S.work
    .map(
      (w, i) => `
    <${w.link ? `a href="${esc(w.link)}" target="_blank" rel="noopener"` : "div"} class="card">
      <div class="card-img">${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)}" loading="lazy">` : `<div class="ph cover" style="${ph(i + 2)}"><span>${esc(w.cover || w.title)}</span></div>`}</div>
      <div class="card-body">
        <span class="tag">${esc(w.tag)}</span>
        <h3>${esc(w.title)}${w.link ? ' <span class="arrow">↗</span>' : ""}</h3>
        <p>${esc(w.description)}</p>
      </div>
    </${w.link ? "a" : "div"}>`
    )
    .join("");

  // Photography + filters (full image opens in the lightbox, small one shows in the grid)
  S.photos.forEach((p) => { p.src = "images/photos/" + p.file; p.thumb = "images/photos/thumb/" + p.file; });
  const cats = ["All", ...new Set(S.photos.map((p) => p.category))];
  let current = "All";
  let visible = [];
  const renderGallery = () => {
    visible = S.photos.filter((p) => current === "All" || p.category === current);
    $("gallery").innerHTML = visible
      .map(
        (p, i) => `
      <button class="shot" data-i="${i}" aria-label="${esc(p.caption)}">
        <img src="${esc(p.thumb)}" alt="${esc(p.caption)}" style="aspect-ratio:${esc(p.ratio || "auto")}" loading="lazy">
        <span class="shot-cap">${esc(p.caption)}</span>
      </button>`
      )
      .join("");
    $("photoFilters").innerHTML = cats
      .map((c) => `<button class="${c === current ? "active" : ""}" data-c="${esc(c)}">${esc(c)}</button>`)
      .join("");
  };
  $("photoFilters").addEventListener("click", (e) => {
    const c = e.target.dataset.c;
    if (c) { current = c; renderGallery(); }
  });
  renderGallery();

  // Lightbox
  const lb = $("lightbox");
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("figcaption");
  let idx = 0;
  const show = (i) => {
    idx = (i + visible.length) % visible.length;
    const p = visible[idx];
    lbImg.src = p.src;
    lbImg.alt = p.caption;
    lbCap.textContent = p.caption;
    lb.hidden = false;
    document.body.style.overflow = "hidden";
  };
  const close = () => { lb.hidden = true; document.body.style.overflow = ""; };
  $("gallery").addEventListener("click", (e) => {
    const b = e.target.closest(".shot");
    if (b) show(+b.dataset.i);
  });
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-prev").onclick = () => show(idx - 1);
  lb.querySelector(".lb-next").onclick = () => show(idx + 1);
  lb.addEventListener("click", (e) => { if (e.target === lb) close(); });
  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });

  // Experience
  $("timeline").innerHTML = S.experience
    .map(
      (x) => `<li><span class="when">${esc(x.when)}</span><div><h3>${esc(x.title)}</h3><p class="org">${esc(x.org)}</p>${x.note ? `<p>${esc(x.note)}</p>` : ""}</div></li>`
    )
    .join("");

  // More
  $("moreGrid").innerHTML = S.more
    .map((m) => `<${m.link ? `a href="${esc(m.link)}" target="_blank" rel="noopener"` : "div"} class="more-item"><span class="tag">${esc(m.type)}</span><span>${esc(m.title)}</span>${m.link ? '<span class="arrow">→</span>' : ""}</${m.link ? "a" : "div"}>`)
    .join("");

  // Contact
  $("contactText").textContent = S.email
    ? "Sourcing handmade goods, or just want to say hi? My inbox is open."
    : "Sourcing handmade goods, or just want to say hi? Find me here.";
  $("contactEmail").hidden = !S.email;
  $("contactEmail").textContent = S.email;
  $("contactEmail").href = `mailto:${S.email}`;
  $("socials").innerHTML = S.socials
    .map((s) => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.label)}</a>`)
    .join("");
  $("footer").innerHTML = `© ${new Date().getFullYear()} ${esc(S.name)} · driptorafat.com`;

  // Theme
  const root = document.documentElement;
  try {
    const saved = localStorage.getItem("theme");
    if (saved) root.dataset.theme = saved;
  } catch (_) {}
  $("themeToggle").onclick = () => {
    const dark = root.dataset.theme
      ? root.dataset.theme === "dark"
      : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
  };
})();
