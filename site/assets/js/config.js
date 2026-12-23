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
    facebook: "https://www.facebook.com/boombayopenair",
    tiktok: "https://www.tiktok.com/@boombaybrasil",
    youtube: "https://www.youtube.com/@boombaybrasil",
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

  /* ---------------- FOTOS ----------------
     Endereço público do Cloudflare R2 onde ficam as fotos dos álbuns.
     Os álbuns de cada edição são criados pela ferramenta ferramentas/fotos (veja o README). */
  fotos: {
    base: "https://pub-fe0d87bec7e547d7b4706730d6097a1c.r2.dev/fotos/",
  },

  /* ---------------- ENVIO DOS FORMULÁRIOS ----------------
     URL do Google Apps Script que grava os cadastros na planilha
     (passo a passo em integracoes/google-planilha/README.md).
     Também aceita outro serviço que receba POST em JSON (Formspree, Make…).
     Se ficar vazio e houver WhatsApp acima, o formulário abre o WhatsApp
     da produção já com a mensagem preenchida. */
  formularios: {
    endpoint: "https://script.google.com/macros/s/AKfycbxB79_7blAVWZWMFpSoYVhaHdep557schBCK6y4ZJexCnYyw6e3cRbu55i6ROQJRJiP/exec",
  },

  /* ---------------- PRÓXIMA EDIÇÃO ---------------- */
  evento: {
    edicao: "18 ANOS",
    tema: "",          // nome do tema (vazio = não aparece no banner)
    chamada: "A maior rave de Minas chega à maioridade.",
    // Data/hora de abertura dos portões (horário de Brasília)
    data: "2027-04-24T14:00:00-03:00",         // TODO confirmar horário dos portões
    dataTexto: "24 de abril de 2027",
    horario: "",       // ex: "Portões às 14h" (vazio = não aparece no banner)
    local: "Fazenda Vargem dos Coqueiros",
    endereco: "Rua Charneca, 6273 — Charneca, Betim · MG",
    mapaBusca: "Fazenda Vargem dos Coqueiros, Rua Charneca, 6273, Betim, MG",
    ingressos: "https://zig.tickets/eventos/boombay", // página de venda na Zig
    classificacao: "Proibido para menores de 18 anos",
  },

  /* ---------------- VENDA DE INGRESSOS (Zig) ----------------
     Antes da abertura o site mostra a contagem regressiva; na hora certa
     os botões viram "Comprar ingresso" sozinhos (se o link acima estiver preenchido).
     tipo (ex: "Meia-entrada · Social") e preço só aparecem depois da abertura das vendas.
     status de cada lote: "aberto" (à venda) · "esgotado" · "breve" (ainda não abriu)
     preco em reais, só números (ex: 99.9); vazio ("") = não mostra o valor no site. taxa: texto curto, ex "+ taxa" (vazio = não aparece). */
  vendas: {
    abertura: "2026-12-23T12:00:00-03:00",     // 23/12 às 12h (Brasília)
    aberturaTexto: "23 de dezembro, às 12h",
    lotes: [
      { nome: "Lote promocional", tipo: "Meia-entrada · Social", preco: 110, taxa: "", status: "aberto" },
    ],
  },

  /* ---------------- LINEUP ----------------
     destaque: 1 = headliner (gigante) · 2 = principal · 3 = demais
     anunciado: false mostra "Lineup em breve" com link para o Instagram. */
  lineup: {
    anunciado: false,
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
    // false mostra "Cadastro em breve" no lugar do formulário
    cadastroAberto: false,
    beneficio: "Aniversariante da semana da festa entra na lista especial da Boombay. Faça seu cadastro e a produção confirma os benefícios pelo WhatsApp.", // TODO regras reais
  },

  /* ---------------- EXCURSÕES AUTORIZADAS ----------------
     Enquanto a lista estiver vazia, a aba mostra só o cadastro de excursões.
     Ex: { cidade: "Belo Horizonte", uf: "MG", responsavel: "Nome", whatsapp: "5531999998888", instagram: "excursao.bh" } */
  excursoes: [],

  /* ---------------- COMISSÁRIOS AUTORIZADOS ----------------
     Aparecem no site só o nome, o @ e o botão de WhatsApp (o número fica só dentro do link).
     instagram sem o @ (pode ser uma lista quando a pessoa tem mais de um). whatsapp com 55 + DDD.
     O público pode buscar por nome ou @. Lista vazia = a aba mostra "Lista em breve".
     Ex: { nome: "Fulano de Tal", instagram: "fulano", whatsapp: "5531999998888" } */
  comissarios: [
    { nome: "Bianca Alexandra Melo Santos", instagram: "_melobibi", whatsapp: "5531999150914" },
    { nome: "Laura Faria", instagram: ["_lausf", "vizinhancaexcursoes"], whatsapp: "5531992966495" },
    { nome: "Aline Franciara Barros Teodoro", instagram: "ainekozakmusic", whatsapp: "5531982180742" },
    { nome: "Brunno Fonseca", instagram: "brunnf__", whatsapp: "5531997178020" },
    { nome: "Rafael Leonardo Ferreira de Souza", instagram: "rafaelcebolitus", whatsapp: "5531992978709" },
    { nome: "Cleonice Pereira dos Santos", instagram: "cleopsantos", whatsapp: "5531997238138" },
    { nome: "Michael Douglas Gomes Brito", instagram: "md7djoficial", whatsapp: "5531982596595" },
    { nome: "Matheus Lucas Silveira", instagram: "brotherstrip.exe", whatsapp: "5531995311085" },
    { nome: "Brenda Nascimento de Souza", instagram: "brendaxix", whatsapp: "5531993938561" },
    { nome: "Mateus Silva Lima", instagram: "mateusexcursoes", whatsapp: "5531992834051" },
    { nome: "Manu Minerva", instagram: "", whatsapp: "5531987035140" },
    { nome: "Gislayne Siqueira Silva", instagram: "gisiqsilva", whatsapp: "5531992420621" },
    { nome: "Martha Terezinha Libânio Sander", instagram: "marthavaidevan", whatsapp: "5531999188821" },
    { nome: "Ana Luiza Ribeiro Evangelista", instagram: "analuiza.r.e", whatsapp: "5531992803284" },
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
    publico: 150000,
    seguidores: 100000,
  },

  /* ---------------- EDIÇÕES ANTERIORES ---------------- */
  edicoes: [
    {
      titulo: "Boombay Interestelar", anos: "17 anos", data: "25 abr 2026",
      img: "assets/img/edicoes/hero3.webp", poster: "assets/img/edicoes/concept26.webp",
      texto: "Descoberto nas rotas interestelares, o Planeta Boombay é o ponto de encontro de naves de várias galáxias com uma missão: transformar minutos em memórias. Dance agora: o tempo não repete!",
      album: "17", video: "SD3Nf3gwwB0",
    },
    {
      titulo: "Boombay Dubai", anos: "16 anos", data: "22–23 mar 2025",
      img: "assets/img/edicoes/ed16b.webp",
      texto: "Inspirada no luxo, nas dunas douradas e no brilho de Dubai, uma fusão entre o Oriente e a energia hipnótica da música eletrônica, com cenografia espetacular e experiências imersivas.",
      album: "16", video: "QE2aKOe2_r8",
    },
    {
      titulo: "Boombay Futurista", anos: "15 anos", data: "9 mar 2024",
      img: "assets/img/edicoes/ed15.webp",
      texto: "A edição histórica de 15 anos, com tema futurista e DJs renomados de todo o mundo. Os melhores momentos estão no aftermovie oficial.",
      album: "15", video: "B7E-ZRsMVwU",
    },
  ],

  /* ---------------- REELS DO INSTAGRAM (página Vídeos) ----------------
     Cole o link de cada reel (no Instagram: ··· > Copiar link). Aparecem nesta
     ordem num carrossel e tocam no próprio site. Lista vazia mostra só o botão
     do Instagram. Ex: "https://www.instagram.com/reel/C1a2B3c4D5e/" */
  reels: [
    "https://www.instagram.com/reel/DdHtYhiOwA_/",
    "https://www.instagram.com/reel/DaOjR5ChWK8/",
    "https://www.instagram.com/reel/DZAdERcMiFx/",
    "https://www.instagram.com/reel/DX4So3NSXKP/",
    "https://www.instagram.com/reel/DXnDa90joE8/",
    "https://www.instagram.com/reel/DXm_QqFhgLc/",
    "https://www.instagram.com/reel/DXpRlV4kQcU/",
    "https://www.instagram.com/reel/DXlySmnDZ1a/",
    "https://www.instagram.com/reel/DXpTgRekWPC/",
    "https://www.instagram.com/reel/DZuvmKbsReQ/",
  ],

  /* ---------------- VÍDEOS (IDs do YouTube) ---------------- */
  videos: [ // o primeiro é o destaque (edição mais recente)
    { id: "SD3Nf3gwwB0", titulo: "Aftermovie Boombay 17 Anos", sub: "2026 · Interestelar", destaque: true },
    { id: "QE2aKOe2_r8", titulo: "Aftermovie Boombay 16 Anos", sub: "2025 · Dubai" },
    { id: "B7E-ZRsMVwU", titulo: "Aftermovie Boombay 15 Anos", sub: "2024 · Futurista · Film by 3 Vision Film" },
    { id: "gmna_jG94Vs", titulo: "Aftermovie Boombay 14 Anos", sub: "2023" },
  ],
};

/* Vendas abertas = já passou do horário de abertura E o link da Zig está preenchido */
window.BOOMBAY.vendasAbertas = function () {
  const C = window.BOOMBAY, abre = new Date((C.vendas || {}).abertura);
  return !!C.evento.ingressos && (isNaN(abre) || Date.now() >= abre);
};
