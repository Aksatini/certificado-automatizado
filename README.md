# Certificados 🎓

Pequeno utilitário Node.js para gerar certificados em PDF a partir de um template HTML e de um arquivo `data.js` com os participantes.

---

## ✅ Funcionalidade
- Monta um HTML por participante a partir de `template.html` (substitui `{{NOME}}`, `{{PALESTRA}}` e `{{DATA}}`) e converte em PDF usando **Puppeteer**.
- Gera arquivos PDF na pasta `certificados/` e também cria `temp_certificado.html` temporário.

---

## 🔧 Requisitos
- Node.js (recomendo v16+)
- npm

---

## 📥 Instalação
No diretório do projeto:

```powershell
npm install
```

> Observação: o Puppeteer faz download do Chromium por padrão; verifique sua conexão se demorar.

---

## ▶️ Uso
1. Edite `data.js` para incluir os nomes e participações no formato:

```js
module.exports = {
  "Nome Completo": [
    { palestra: "Título da Palestra", data: "3 de setembro de 2025" }
  ],
  // ... mais pessoas
};
```
2. Execute:

```powershell
node index.js
```

Os PDFs serão gerados na pasta `certificados/`.

---

## 🗂 Estrutura do projeto
- `index.js` — script principal que gera os PDFs
- `data.js` — dados dos participantes
- `template.html` — template do certificado (placeholders: `{{NOME}}`, `{{PALESTRA}}`, `{{DATA}}`)
- `certificados/` — saída com os PDFs
- `temp_certificado.html` — HTML temporário usado para conversão
- `package.json` — dependências do projeto

---

## 💡 Dicas / Troubleshooting
- Se o Puppeteer falhar ao iniciar, verifique a versão do Node.js e dependências do Chromium no Windows.
- Para depuração, abra `temp_certificado.html` no navegador e verifique o layout antes de gerar o PDF.

---

## 🤝 Contribuição
Pull requests são bem-vindos. Se quiser adicionar recursos (por exemplo: envio por e-mail automático, geração em lote a partir de planilha), abra uma issue primeiro para alinharmos a implementação.

---

## 📜 Licença
Licença: **ISC** (conforme `package.json`).

---
