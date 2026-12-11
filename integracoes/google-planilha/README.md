# Formulários do site → Planilha do Google

Os cadastros do site (excursões, comissários, aniversariantes e e-mails de novidades) caem numa planilha do Google, cada formulário na sua aba.

## Instalação (uma vez, ~5 minutos)

1. Entre em **sheets.new** com a conta Google da Boombay e dê um nome à planilha (ex: *Boombay — Cadastros do site*).
2. Menu **Extensões › Apps Script**.
3. Apague o que estiver no editor, cole todo o conteúdo de `Codigo.gs` (esta pasta) e clique no disquete (**Salvar**).
4. No topo, ao lado de "Depurar", escolha a função **configurar** e clique em **Executar**.
   - O Google pede autorização: **Revisar permissões** › escolha a conta › **Avançado** › **Acessar (não seguro)** › **Permitir**.
     (O aviso aparece porque o script é seu e não passou pela verificação do Google; ele só mexe nesta planilha.)
   - Volte na planilha: devem aparecer as abas **Excursões, Comissários, Aniversariantes e Novidades (e-mails)**.
5. **Implantar › Nova implantação** › na engrenagem, escolha **App da Web**:
   - Descrição: `site`
   - Executar como: **Eu**
   - Quem pode acessar: **Qualquer pessoa**
   - Clique em **Implantar** e copie a **URL do app da Web** (termina em `/exec`).
6. Coloque a URL em `site/assets/js/config.js`:
   ```js
   formularios: {
     endpoint: "https://script.google.com/macros/s/XXXXXXXX/exec",
   },
   ```

Para conferir, abra a URL `/exec` no navegador: deve aparecer *"Boombay: integração com a planilha funcionando."*

## Como fica a planilha

| Aba | Colunas |
|---|---|
| Excursões | Recebido em · Edição · Responsável · Cidade de saída · UF · WhatsApp · Pessoas · Instagram · Chamar |
| Comissários | Recebido em · Edição · Nome · WhatsApp · Instagram · Cidade · Experiência · Chamar |
| Aniversariantes | Recebido em · Edição · Nome · Nascimento · WhatsApp · Instagram · Cidade · E-mail · Autorizou contato · Chamar |
| Novidades (e-mails) | Recebido em · Edição · E-mail |

A coluna **Chamar** traz o link `wa.me` que abre a conversa no WhatsApp com a pessoa.

## Bom saber

- **Compartilhar com a equipe:** botão *Compartilhar* da planilha, normalmente. Quem só precisa ver pode ter acesso de leitor.
- **Mudou o `Codigo.gs`?** Depois de colar a nova versão: *Implantar › Gerenciar implantações › lápis › Versão: Nova versão › Implantar*. A URL continua a mesma.
- **Pode renomear as abas?** Não: o script procura pelo nome. Se renomear, ele cria uma aba nova com o nome original.
- **Pode adicionar colunas no fim** (ex: "Status", "Observação") para a equipe controlar o atendimento; o script só preenche as colunas dele.
- **Proteção:** os formulários têm um campo invisível contra robôs, e qualquer texto que comece com `=`, `+`, `-` ou `@` é gravado como texto (nunca como fórmula).
- **Privacidade (LGPD):** a planilha guarda nome, WhatsApp e e-mail de pessoas. Compartilhe só com quem precisa e apague cadastros antigos depois de cada edição.
