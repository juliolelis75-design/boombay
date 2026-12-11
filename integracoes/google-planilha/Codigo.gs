/** @OnlyCurrentDoc */
/* =====================================================================
   BOOMBAY — Recebe os formulários do site e grava na planilha
   ---------------------------------------------------------------------
   Como instalar (passo a passo completo no README.md desta pasta):
   1. Na planilha: Extensões > Apps Script, apague o que tiver e cole este arquivo.
   2. Escolha a função "configurar" no topo e clique em Executar (autorize).
   3. Implantar > Nova implantação > App da Web
      Executar como: Eu · Quem pode acessar: Qualquer pessoa
   4. Copie a URL que termina em /exec e coloque em
      site/assets/js/config.js > formularios.endpoint
   ===================================================================== */

// Uma aba por formulário. [campo enviado pelo site, título da coluna]
const ABAS = {
  excursao: {
    nome: "Excursões",
    campos: [["nome", "Responsável"], ["cidade", "Cidade de saída"], ["uf", "UF"], ["whatsapp", "WhatsApp"], ["pessoas", "Pessoas"], ["instagram", "Instagram"]],
  },
  comissario: {
    nome: "Comissários",
    campos: [["nome", "Nome"], ["whatsapp", "WhatsApp"], ["instagram", "Instagram"], ["cidade", "Cidade"], ["experiencia", "Experiência"]],
  },
  aniversario: {
    nome: "Aniversariantes",
    campos: [["nome", "Nome"], ["nascimento", "Nascimento"], ["whatsapp", "WhatsApp"], ["instagram", "Instagram"], ["cidade", "Cidade"], ["email", "E-mail"], ["consent", "Autorizou contato"]],
  },
  newsletter: {
    nome: "Novidades (e-mails)",
    campos: [["email", "E-mail"]],
  },
};

/** Rode uma vez pelo editor: cria as abas e pede a autorização. */
function configurar() {
  Object.keys(ABAS).forEach((k) => aba_(ABAS[k]));
  const padrao = SpreadsheetApp.getActive().getSheetByName("Página1") || SpreadsheetApp.getActive().getSheetByName("Sheet1");
  if (padrao && padrao.getLastRow() === 0 && SpreadsheetApp.getActive().getSheets().length > 1) SpreadsheetApp.getActive().deleteSheet(padrao);
}

/** O site envia os cadastros para cá. */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d._hp) return json_({ ok: true });              // campo invisível preenchido = robô
    const cfg = ABAS[d.tipo];
    if (!cfg) return json_({ ok: false, erro: "formulário desconhecido" });
    lock.waitLock(20000);                               // evita dois envios na mesma linha
    const sh = aba_(cfg);
    const linha = [new Date(), limpa_(d.edicao)].concat(cfg.campos.map(([k]) => limpa_(k === "consent" ? (d[k] ? "Sim" : "Não") : d[k])));
    if (cfg.campos.some(([k]) => k === "whatsapp")) linha.push(linkWhats_(d.whatsapp));
    sh.appendRow(linha);
    return json_({ ok: true });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, erro: String(err) });
  } finally {
    lock.releaseLock();
  }
}

/** Abrir a URL /exec no navegador mostra se está no ar. */
function doGet() {
  return ContentService.createTextOutput("Boombay: integração com a planilha funcionando.");
}

/* ---------------- auxiliares ---------------- */
function aba_(cfg) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName(cfg.nome);
  if (!sh) sh = ss.insertSheet(cfg.nome);
  if (sh.getLastRow() === 0) {
    const titulos = ["Recebido em", "Edição"].concat(cfg.campos.map((c) => c[1]));
    if (cfg.campos.some(([k]) => k === "whatsapp")) titulos.push("Chamar");
    sh.appendRow(titulos);
    sh.getRange(1, 1, 1, titulos.length).setFontWeight("bold").setBackground("#120a00").setFontColor("#ffc21a");
    sh.setFrozenRows(1);
    sh.getRange("A:A").setNumberFormat("dd/MM/yyyy HH:mm");
  }
  return sh;
}

// Texto limpo; impede que algo digitado vire fórmula na planilha
function limpa_(v) {
  const s = String(v == null ? "" : v).trim().slice(0, 600);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

// Link clicável para o WhatsApp da pessoa
function linkWhats_(v) {
  let n = String(v || "").replace(/\D/g, "");
  if (!n) return "";
  if (n.length <= 11) n = "55" + n;
  return "https://wa.me/" + n;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
