// ============================================================
// CONFIGURAÇÃO — página A (dados + planos)
// ============================================================
window.CONFIG = {
  // Somente números, com DDI e DDD (ex.: 5594991960570)
  whatsapp: "5594991960570",

  // Vídeo principal da página
  video: {
    horizontal: { src: "media/avex-apresentacao-16x9.mp4", poster: "media/capa-apresentacao-16x9.jpg" },
    vertical: { src: "media/avex-apresentacao-9x16.mp4", poster: "media/capa-apresentacao-9x16.jpg" }
  },

  // Planos. "itens" aparece no card; "resumo" vai na mensagem do WhatsApp.
  // "destaque" mostra uma etiqueta no card (deixe "" para não mostrar).
  planos: [
    {
      nome: "Motion Start",
      quantidade: "1 vídeo",
      porVideo: "R$ 250",
      total: "R$ 250",
      descricao: "Para divulgar um produto, serviço ou oferta.",
      itens: ["1 vídeo animado", "Roteiro, narração e animação", "Arquivo pronto para publicação", "Pedido direto pelo WhatsApp"],
      resumo: "roteiro, narração e animação; arquivo pronto para publicação",
      destaque: ""
    },
    {
      nome: "Motion Pro",
      quantidade: "4 vídeos",
      porVideo: "R$ 200",
      total: "R$ 800",
      descricao: "Para apresentar diferentes serviços, produtos ou ofertas.",
      itens: ["4 vídeos animados", "Roteiro, narração e animação", "Planejamento dos temas", "Arquivos prontos para publicação"],
      resumo: "roteiro, narração e animação; planejamento dos temas; arquivos prontos para publicação",
      destaque: "mais comprado"
    },
    {
      nome: "Motion Max",
      quantidade: "8 vídeos",
      porVideo: "R$ 125",
      total: "R$ 1.000",
      descricao: "Para ter mais vídeos disponíveis para divulgar o negócio.",
      itens: ["8 vídeos animados", "Roteiro, narração e animação", "Planejamento dos temas", "Arquivos prontos para publicação"],
      resumo: "roteiro, narração e animação; planejamento dos temas; arquivos prontos para publicação",
      destaque: ""
    }
  ],

  // "P.A" no fim ajuda a saber de qual página veio o contato.
  refPagina: "P.A"
};

window.waUrl = (text) => `https://wa.me/${window.CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
