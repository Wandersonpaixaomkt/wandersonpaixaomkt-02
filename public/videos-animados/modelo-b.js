// Modelo B (sem formulário): botões EU QUERO, vídeos já feitos e WhatsApp fixo.
(() => {
  const { CONFIG, waUrl } = window;
  const msgs = CONFIG.mensagensModeloB;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // Links do WhatsApp: cada botão diz qual mensagem usar em data-wa
  document.querySelectorAll("[data-wa]").forEach((a) => { a.href = waUrl(msgs[a.dataset.wa]); });

  // ---------- Faixa de vídeos já feitos ----------
  const row = $("#worksRow");
  row.innerHTML = CONFIG.portfolio.map((v, i) => `
    <li class="work">
      <button class="work__btn" type="button" data-work="${i}" aria-label="Assistir: ${esc(v.title)} (${esc(v.duration)})">
        <img src="${esc(v.poster)}" alt="" width="540" height="960" loading="lazy">
        <span class="work__play" aria-hidden="true">▶</span>
        <span class="work__time mono">${esc(v.duration)}</span>
      </button>
      <p class="work__title">${esc(v.title)}</p>
    </li>`).join("");

  // Setas: rolam a faixa um "card" por vez
  document.querySelectorAll("[data-scroll]").forEach((btn) => btn.addEventListener("click", () => {
    const card = row.querySelector(".work");
    const step = card ? card.getBoundingClientRect().width + 16 : 300;
    row.scrollBy({ left: step * Number(btn.dataset.scroll), behavior: "smooth" });
  }));

  // ---------- Player em janela ----------
  const viewer = $("#viewer");
  const vVideo = $("#viewerVideo");

  row.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-work]");
    if (!btn) return;
    const v = CONFIG.portfolio[Number(btn.dataset.work)];
    $("#viewerTitle").textContent = v.title;
    $("#viewerCta").href = waUrl(msgs.videoPortfolio.replace("{titulo}", v.title));
    vVideo.poster = v.poster;
    vVideo.src = v.src;
    $("#promoVideo").pause();
    viewer.showModal();
    vVideo.play().catch(() => {});
  });

  const closeViewer = () => viewer.close();
  $("#viewerClose").addEventListener("click", closeViewer);
  viewer.addEventListener("click", (e) => { if (e.target === viewer) closeViewer(); });
  viewer.addEventListener("close", () => {
    vVideo.pause();
    vVideo.removeAttribute("src");
    vVideo.load();
  });
})();
