/* =====================================================================
   BOOMBAY — CONFIGURAÇÃO DO SITE
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que precisa ser editado a cada edição.
   Tudo marcado com  // TODO  é provisório e precisa ser confirmado.
   ===================================================================== */

window.BOOMBAY = {

  /* ---------------- CONTATO E REDES ---------------- */
  contato: {
    // WhatsApp da produção, só números com DDI+DDD. Ex: "5531999998888"
    // Enquanto estiver vazio, os formulários funcionam em "modo demonstração".
    whatsapp: "", // TODO
    email: "",    // TODO
    instagram: "https://www.instagram.com/boombaybrasil/",
    facebook: "https://www.facebook.com/boombayopenair/",
    tiktok: "https://www.tiktok.com/@boombaybrasil",
    x: "https://twitter.com/boombaybrasil",
  },

  /* ---------------- FUNDO DE ESTRELAS ----------------
     estrelas: quantidade (0 desliga o fundo)
     velocidade: quanto elas se movem sozinhas (0 = paradas, só piscando)
     reacaoRolagem: quanto aceleram ao rolar a página (0 = não reagem) */
  fundo: {
    estrelas: 140,
    velocidade: 0.12,
    reacaoRolagem: 0.15,
  },

  /* ---------------- ENVIO DOS FORMULÁRIOS ----------------
     Se preencher "endpoint" (Formspree, Google Apps Script, Make, etc.),
     os formulários enviam um POST em JSON para lá.
     Se ficar vazio e houver WhatsApp acima, o formulário abre o WhatsApp
     da produção já com a mensagem preenchida. */
  formularios: {
    endpoint: "", // TODO ex: "https://formspree.io/f/xxxxxx"
  },

  /* ---------------- PRÓXIMA EDIÇÃO ---------------- */
  evento: {
    edicao: "18 ANOS",
    tema: "Tema em breve",                     // TODO nome do tema
    chamada: "A maior rave de Minas chega à maioridade.",
    // Data/hora de abertura dos portões (horário de Brasília)
    data: "2027-04-24T14:00:00-03:00",         // TODO data provisória
    dataTexto: "24 de abril de 2027",          // TODO
    horario: "Portões às 14h · encerramento no dia seguinte", // TODO
    local: "Fazenda Vargem dos Coqueiros",
    endereco: "Rua Charneca, 6273 — Charneca, Betim · MG",
    mapaBusca: "Fazenda Vargem dos Coqueiros, Rua Charneca, 6273, Betim, MG",
    ingressos: "",                             // TODO link da bilheteria
    classificacao: "Proibido para menores de 18 anos",
  },

  /* ---------------- LINEUP ----------------
     destaque: 1 = headliner (gigante) · 2 = principal · 3 = demais
     anunciado: false deixa os nomes borrados com "revelação em breve". */
  lineup: {
    anunciado: true,
    artistas: [ // TODO todos os nomes abaixo são provisórios
      { nome: "Headliner 01", pais: "ISR", destaque: 1, foto: "assets/img/galeria/g17_17-sm.webp" },
      { nome: "Headliner 02", pais: "SWE", destaque: 1, foto: "assets/img/galeria/r17_05-sm.webp" },
      { nome: "Artista 03",   pais: "UK",  destaque: 2, foto: "assets/img/galeria/g17_21-sm.webp" },
      { nome: "Artista 04",   pais: "BRA", destaque: 2, foto: "assets/img/galeria/t17_01-sm.webp" },
      { nome: "Artista 05",   pais: "GER", destaque: 2, foto: "assets/img/galeria/r17_01-sm.webp" },
      { nome: "Artista 06",   pais: "BRA", destaque: 3 },
      { nome: "Artista 07",   pais: "POR", destaque: 3 },
      { nome: "Artista 08",   pais: "MEX", destaque: 3 },
      { nome: "Artista 09",   pais: "BRA", destaque: 3 },
      { nome: "Artista 10",   pais: "BRA", destaque: 3 },
      { nome: "Artista 11",   pais: "BRA", destaque: 3 },
      { nome: "Artista 12",   pais: "BRA", destaque: 3 },
    ],
  },

  /* ---------------- ANIVERSARIANTES ---------------- */
  aniversario: {
    // Quantos dias antes/depois da festa contam como "aniversariante"
    janelaDias: 30,
    beneficio: "Aniversariante da semana da festa entra na lista especial da Boombay. Faça seu cadastro e a produção confirma os benefícios pelo WhatsApp.", // TODO regras reais
  },

  /* ---------------- EXCURSÕES AUTORIZADAS ---------------- */
  excursoes: [ // TODO lista provisória
    { cidade: "Belo Horizonte", uf: "MG", responsavel: "Nome do responsável", whatsapp: "", instagram: "" },
    { cidade: "Juiz de Fora",   uf: "MG", responsavel: "Nome do responsável", whatsapp: "", instagram: "" },
    { cidade: "Uberlândia",     uf: "MG", responsavel: "Nome do responsável", whatsapp: "", instagram: "" },
    { cidade: "Divinópolis",    uf: "MG", responsavel: "Nome do responsável", whatsapp: "", instagram: "" },
    { cidade: "São Paulo",      uf: "SP", responsavel: "Nome do responsável", whatsapp: "", instagram: "" },
    { cidade: "Rio de Janeiro", uf: "RJ", responsavel: "Nome do responsável", whatsapp: "", instagram: "" },
  ],

  /* ---------------- COMISSÁRIOS AUTORIZADOS ----------------
     instagram sem o @. O público pode buscar por nome, cidade ou @. */
  comissarios: [ // TODO lista provisória
    { nome: "Comissário Exemplo 1", cidade: "Belo Horizonte", instagram: "exemplo.um",    whatsapp: "" },
    { nome: "Comissário Exemplo 2", cidade: "Betim",          instagram: "exemplo.dois",  whatsapp: "" },
    { nome: "Comissário Exemplo 3", cidade: "Contagem",       instagram: "exemplo.tres",  whatsapp: "" },
    { nome: "Comissário Exemplo 4", cidade: "Juiz de Fora",   instagram: "exemplo.quatro",whatsapp: "" },
    { nome: "Comissário Exemplo 5", cidade: "Uberlândia",     instagram: "exemplo.cinco", whatsapp: "" },
    { nome: "Comissário Exemplo 6", cidade: "Ipatinga",       instagram: "exemplo.seis",  whatsapp: "" },
  ],

  /* ---------------- PERGUNTAS FREQUENTES ---------------- */
  faq: [ // TODO revisar com a produção
    { p: "Qual a classificação etária?", r: "Evento proibido para menores de 18 anos. Leve documento oficial com foto." },
    { p: "Onde compro ingresso com segurança?", r: "Somente na bilheteria oficial ou com os comissários autorizados listados nesta página. Na dúvida, busque o @ do vendedor na aba Comissários." },
    { p: "Posso levar comida e bebida?", r: "Regras de entrada serão divulgadas junto com o ingresso. Consulte o regulamento da edição." },
    { p: "Como funciona a excursão?", r: "As excursões autorizadas saem de várias cidades. Fale direto com o responsável da sua cidade na aba Excursões." },
  ],

  /* ---------------- HISTÓRIA ---------------- */
  historia: {
    desde: 2009,
    // Números exibidos na home. Deixe null para esconder.
    publico: null,     // TODO ex: 15000
    seguidores: null,  // TODO ex: 120000
  },

  /* ---------------- EDIÇÕES ANTERIORES ---------------- */
  edicoes: [
    {
      titulo: "Boombay Interestelar", anos: "17 anos", data: "25 abr 2026",
      img: "assets/img/edicoes/hero3.webp", poster: "assets/img/edicoes/concept26.webp",
      texto: "Descoberto nas rotas interestelares, o Planeta Boombay é o ponto de encontro de naves de várias galáxias com uma missão: transformar minutos em memórias. Dance agora: o tempo não repete!",
      album: "g17",
    },
    {
      titulo: "Boombay Dubai", anos: "16 anos", data: "22–23 mar 2025",
      img: "assets/img/edicoes/ed16b.webp",
      texto: "Inspirada no luxo, nas dunas douradas e no brilho de Dubai, uma fusão entre o Oriente e a energia hipnótica da música eletrônica, com cenografia espetacular e experiências imersivas.",
      album: "g16",
    },
    {
      titulo: "Boombay Futurista", anos: "15 anos", data: "9 mar 2024",
      img: "assets/img/edicoes/ed15.webp",
      texto: "A edição histórica de 15 anos, com tema futurista e DJs renomados de todo o mundo. Os melhores momentos estão no aftermovie oficial.",
      video: "B7E-ZRsMVwU",
    },
  ],

  /* ---------------- VÍDEOS (IDs do YouTube) ---------------- */
  videos: [
    { id: "B7E-ZRsMVwU", titulo: "Aftermovie Oficial Boombay 15 Anos", sub: "Edição futurista · Film by 3 Vision Film", destaque: true },
    { id: "QE2aKOe2_r8", titulo: "Boombay — Vídeo da festa", sub: "Reviva a vibe" },
  ],
};
