// Renderiza cada capa do capas.html em 2x. Uso: node render.js <pasta-de-saida> [ids separados por vírgula]
const puppeteer = require('/Users/augustofonte/.npm/_npx/2a702a27d5483266/node_modules/puppeteer-core');
const path = require('path');
const SAIDA = process.argv[2];
const SO = (process.argv[3] || '').split(',').filter(Boolean);
const PECAS = [
  ['banner-tela', '01 Banner desktop (Tela cheia, Grande) 1920x340', 'jpg'],
  ['banner-ajuste', '02 Banner desktop (Ajuste ao conteudo, com lateral) 937x340', 'jpg'],
  ['banner-mob', '03 Banner mobile 430x340', 'jpg'],
  ['lateral-desk', '04 Imagem lateral desktop 340x960', 'jpg'],
  ['lateral-mob', '05 Imagem lateral mobile 420x794', 'jpg'],
  ['rodape-desk', '06 Imagem de rodape desktop (Grande) 580x340', 'jpg'],
  ['rodape-mob', '07 Imagem de rodape mobile (Grande) 420x340', 'jpg'],
  ['selo-desk', '08 Selo de garantia desktop 580x145', 'png'],
  ['selo-mob', '09 Selo de garantia mobile 420x145', 'png'],
  ['og', '10 Imagem da previa do link 1200x630', 'jpg'],
  ['logo', '11 Logo do criador 300x300', 'png'],
  ['produto', '12 Imagem do produto 1280x720', 'jpg'],
];
(async () => {
  const b = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', userDataDir: path.join(__dirname, '..', '_chrome-perfil'), args: ['--allow-file-access-from-files', '--disk-cache-size=1'] });
  const p = await b.newPage();
  await p.setViewport({ width: 2100, height: 1200, deviceScaleFactor: 2 });
  await p.goto('file://' + path.join(__dirname, 'capas.html'), { waitUntil: 'load' });
  await p.evaluate(() => document.fonts.ready);
  await new Promise(r => setTimeout(r, 600));
  await p.evaluate(() => { document.documentElement.style.background = 'transparent'; document.body.style.background = 'transparent'; });
  for (const [id, nome, ext] of PECAS) {
    if (SO.length && !SO.includes(id)) continue;
    const el = await p.$('#' + id);
    const arq = path.join(SAIDA, 'Studio Machine - ' + nome + '.' + ext);
    await el.screenshot(ext === 'png' ? { path: arq, type: 'png', omitBackground: true } : { path: arq, type: 'jpeg', quality: 90 });
    console.log('ok', path.basename(arq));
  }
  await b.close();
})().catch(e => { console.error('FALHOU', e.message); process.exit(1); });
