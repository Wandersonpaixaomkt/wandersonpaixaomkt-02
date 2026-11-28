// Página A: planos → popup com dados do cliente → WhatsApp.
// WhatsApp, vídeos e planos ficam em config.js; vídeo e animações em common.js.
(() => {
  const { CONFIG, waUrl } = window;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- Cards dos planos ----------
  $("#plansList").innerHTML = CONFIG.planos.map((p, i) => `
    <li class="plan${p.destaque ? " plan--featured" : ""}">
      ${p.destaque ? `<p class="plan__tag mono">${esc(p.destaque)}</p>` : ""}
      <h3 class="plan__name">${esc(p.nome)}</h3>
      <p class="plan__price">${esc(p.total)}</p>
      <p class="plan__desc">${esc(p.descricao)}</p>
      <ul class="plan__list">${p.itens.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
      <button class="btn btn--block plan__btn" type="button" data-plan="${i}">Quero este plano</button>
    </li>`).join("");

  // ---------- Popup com os dados ----------
  const dialog = $("#orderDialog");
  const form = $("#contactForm");
  const f = form.elements;
  let plan = null;

  $("#plansList").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-plan]");
    if (!btn) return;
    plan = CONFIG.planos[Number(btn.dataset.plan)];
    $("#orderTitle").textContent = plan.nome;
    $("#orderPrice").textContent = plan.total;
    $("#orderStatus").textContent = "";
    $("#orderSubmit").lastChild.textContent = "Enviar pelo WhatsApp";
    $("#promoVideo").pause();
    dialog.showModal();
  });

  $("#orderClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });

  f.whatsapp.addEventListener("input", () => { f.whatsapp.value = maskPhone(f.whatsapp.value); });

  const RULES = {
    nome: () => f.nome.value.trim().length < 2 ? "Informe seu nome." : "",
    whatsapp: () => {
      const d = f.whatsapp.value.replace(/\D/g, "");
      if (!d) return "Informe seu telefone com WhatsApp.";
      return d.length < 10 ? "Informe o número com DDD, por exemplo (94) 99999-9999." : "";
    }
  };

  function validateField(name) {
    const msg = RULES[name]();
    $(`#${name}-err`).textContent = msg;
    f[name].setAttribute("aria-invalid", !!msg);
    return !msg;
  }

  // Revalida ao sair do campo depois da primeira tentativa
  form.addEventListener("focusout", (e) => {
    if (form.dataset.tried && RULES[e.target.name]) validateField(e.target.name);
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    form.dataset.tried = "1";
    const invalid = Object.keys(RULES).filter((name) => !validateField(name));
    if (invalid.length) { f[invalid[0]].focus(); return; }

    const url = waUrl(buildMessage(plan));
    const win = window.open(url, "_blank");
    if (win) win.opener = null; else location.href = url;
    // Só orienta; o envio acontece no WhatsApp
    $("#orderStatus").textContent = "WhatsApp aberto. Confirme o envio da mensagem por lá.";
    $("#orderSubmit").lastChild.textContent = "Abrir WhatsApp novamente";
  });

  function buildMessage(p) {
    return [
      `Nome: ${f.nome.value.trim()}`,
      `Telefone: ${f.whatsapp.value.trim()}`,
      // E-mail é opcional: só entra na mensagem se foi preenchido
      ...(f.email.value.trim() ? [`E-mail: ${f.email.value.trim()}`] : []),
      "",
      "Olá gostaria de contratar",
      `Plano: ${p.nome}`,
      `Quantidade: ${p.quantidade}`,
      `Inclui: ${p.resumo}`,
      "",
      CONFIG.refPagina
    ].join("\n");
  }

  function maskPhone(v) {
    const d = v.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0, 11);
    if (d.length <= 2) return d.length ? `(${d}` : "";
    if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
    if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
    return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  }
})();
