const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');
const pessoas = require('./data');

function sanitizeFileName(nome) {
  return nome.replace(/[^a-z0-9_\-]/gi, '_');
}

const templatePath = path.join(__dirname, 'template.html');
const templateHtml = fs.readFileSync(templatePath, 'utf-8');

const headMatch = templateHtml.match(/<head[^>]*>([\s\S]*?)<\/head>/i);
const bodyMatch = templateHtml.match(/<body[^>]*>([\s\S]*?)<\/body>/i);

const headContent = headMatch ? headMatch[1] : '';
const bodyTemplate = bodyMatch ? bodyMatch[1] : templateHtml;

async function gerarCertificadoPessoa(nome, participacoes) {
  const certificadosDir = path.join(__dirname, 'certificados');
  if (!fs.existsSync(certificadosDir)) {
    fs.mkdirSync(certificadosDir, { recursive: true });
  }

  let pagesHtml = '';

  for (const { palestra, data } of participacoes) {
    let body = bodyTemplate
      .replace(/{{NOME}}/g, nome)
      .replace(/{{PALESTRA}}/g, palestra)
      .replace(/{{DATA}}/g, data);
    pagesHtml += `<section class="page">\n${body}\n</section>\n`;
  }

  const finalHtml = `
<!DOCTYPE html>
<html lang="pt-BR">
<head>
${headContent}
<style>
  .page {
    page-break-after: always;
  }
</style>
</head>
<body>
${pagesHtml}
</body>
</html>
  `;

  const tempHtmlPath = path.join(__dirname, 'temp_certificado.html');
  fs.writeFileSync(tempHtmlPath, finalHtml, 'utf-8');

  const pdfPath = path.join(
    certificadosDir,
    `${sanitizeFileName(nome)}_certificado.pdf`
  );

  const browser = await puppeteer.launch();
  const page = await browser.newPage();

  const fileUrl = 'file://' + tempHtmlPath.replace(/\\/g, '/');
  await page.goto(fileUrl, { waitUntil: 'networkidle0' });

  await page.pdf({
    path: pdfPath,
    format: 'A4',
    landscape: true,
    printBackground: true,
  });

  await browser.close();

  console.log('Certificado gerado:', pdfPath);
}

(async () => {
  for (const [nome, participacoes] of Object.entries(pessoas)) {
    await gerarCertificadoPessoa(nome, participacoes);
  }

  console.log('Envio de certificados concluído.');
})();
