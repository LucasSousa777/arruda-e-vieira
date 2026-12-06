// Copia css/style.css para dentro do index.html, para o navegador não esperar um arquivo antes de desenhar a página.
// As páginas de área continuam usando /css/style.css.
// Rode sempre que mudar o css/style.css:  node ferramentas/embutir-css.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const pagina = join(RAIZ, 'index.html');
const css = readFileSync(join(RAIZ, 'css', 'style.css'), 'utf8').trim();
if (/<\/style/i.test(css)) throw new Error('O CSS tem "</style>" e não pode ser embutido.');

const bloco = `<style id="css-site">/* cópia de css/style.css, gerada por ferramentas/embutir-css.mjs: edite o style.css e rode o script */\n${css}\n</style>`;
let html = readFileSync(pagina, 'utf8');
const link = '<link rel="stylesheet" href="css/style.css">';
const existente = /<style id="css-site">[\s\S]*?<\/style>/;

if (existente.test(html)) html = html.replace(existente, () => bloco);
else if (html.includes(link)) html = html.replace(link, () => bloco);
else throw new Error('Não achei nem o <link> do style.css nem o bloco embutido no index.html.');

writeFileSync(pagina, html);
console.log(`CSS embutido no index.html (${Buffer.byteLength(css)} bytes).`);
