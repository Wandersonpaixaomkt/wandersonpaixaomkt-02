// ============================================================
// CONFIGURAÇÃO — compartilhada pelas duas páginas
//   index.html     → modelo A (com formulário)
//   modelo-b.html  → modelo B (botão EU QUERO + vídeos já feitos)
// ============================================================
window.CONFIG = {
  // Somente números, com DDI e DDD (ex.: 5594991960570)
  whatsapp: "5594991960570",

  // Vídeo principal das páginas
  video: {
    horizontal: { src: "media/avex-apresentacao-16x9.mp4", poster: "media/capa-apresentacao-16x9.jpg" },
    vertical: { src: "media/avex-apresentacao-9x16.mp4", poster: "media/capa-apresentacao-9x16.jpg" }
  },

  // Vídeos já feitos (modelo B). Para trocar, edite a lista: título, duração, arquivo e capa.
  portfolio: [
    { title: "Lojistas e prestadores", duration: "0:50", src: "media/portfolio/lojistas-prestadores.mp4", poster: "media/portfolio/lojistas-prestadores.jpg" },
    { title: "Como sua empresa é encontrada na internet", duration: "2:44", src: "media/portfolio/presenca-digital.mp4", poster: "media/portfolio/presenca-digital.jpg" },
    { title: "Google Meu Negócio", duration: "0:32", src: "media/portfolio/google-meu-negocio.mp4", poster: "media/portfolio/google-meu-negocio.jpg" },
    { title: "Clínica com horários vagos", duration: "1:57", src: "media/portfolio/clinicas-agenda.mp4", poster: "media/portfolio/clinicas-agenda.jpg" },
    { title: "Aplicativo Política 365", duration: "0:34", src: "media/portfolio/app-politica-365.mp4", poster: "media/portfolio/app-politica-365.jpg" },
    { title: "Sorteio da igreja", duration: "0:36", src: "media/portfolio/sorteio-igreja.mp4", poster: "media/portfolio/sorteio-igreja.jpg" }
  ],

  // Mensagens do modelo B. "P.B" no fim ajuda a saber de qual página veio o contato.
  mensagensModeloB: {
    euQuero: "Olá! Vi a página de vídeos animados e quero um vídeo para divulgar meu negócio. Pode me passar mais informações? P.B",
    videoPortfolio: "Olá! Vi o vídeo \"{titulo}\" na página e quero um vídeo animado parecido para o meu negócio. Pode me passar mais informações? P.B",
    flutuante: "Olá! Estou na página de vídeos animados e quero tirar uma dúvida. P.B"
  }
};

window.waUrl = (text) => `https://wa.me/${window.CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
