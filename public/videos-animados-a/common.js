// Comportamento comum às duas páginas: vídeo principal e entrada dos elementos ao rolar
(() => {
  const { CONFIG } = window;
  document.documentElement.classList.add("js");
  const $ = (s) => document.querySelector(s);

  // ---------- Vídeo: vertical no celular em pé, horizontal no resto ----------
  const player = $("#player");
  const video = $("#promoVideo");
  const portraitPhone = window.matchMedia("(max-width: 640px) and (orientation: portrait)");
  const setSource = () => {
    // Não troca o arquivo se a pessoa já começou a assistir
    if (video.currentTime > 0) return;
    const vertical = portraitPhone.matches;
    const source = vertical ? CONFIG.video.vertical : CONFIG.video.horizontal;
    if (video.getAttribute("src") === source.src) return;
    video.src = source.src;
    video.poster = source.poster;
    player.classList.toggle("is-vertical", vertical);
  };
  setSource();
  portraitPhone.addEventListener("change", setSource);

  $("#playBtn").addEventListener("click", () => {
    video.muted = false;
    video.play().catch(() => {});
    video.focus();
  });
  video.addEventListener("play", () => player.classList.add("is-playing"));

  // ---------- Entrada dos elementos ao rolar ----------
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const targets = document.querySelectorAll(".reveal");
  if (reduced || !("IntersectionObserver" in window)) {
    targets.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
    // Pequeno atraso em cascata entre irmãos
    targets.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      const i = siblings.indexOf(el);
      if (i > 0) el.style.transitionDelay = `${Math.min(i, 4) * 80}ms`;
      io.observe(el);
    });
  }
})();
