// uso: node shoot.cjs outdir fps start end   (ou: node shoot.cjs outdir list t1,t2,...)
const { chromium } = require('playwright');
(async () => {
  const [,, dir, a, b, c] = process.argv;
  const ts = a === 'list' ? b.split(',').map(Number) : [...Array(Math.round((+c - +b) * +a)).keys()].map(i => +b + i / +a);
  const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await br.newPage({ viewport: { width: +(process.env.VW || 1920), height: +(process.env.VH || 1080) } });
  p.on('pageerror', e => console.log('ERR', e.message)); p.on('console', m => m.type() === 'error' && console.log('CONSOLE', m.text()));
  await p.goto('http://localhost:8765/' + (process.env.PAGE || 'index.html'));
  await p.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
  const start = a === 'list' ? 0 : Math.round(+b * +a);
  let n = 0; const t0 = Date.now();
  for (const t of ts) {
    await p.evaluate(x => window.renderAt(x), t);
    const name = a === 'list' ? `t${t.toFixed(2)}` : `f${String(start + n).padStart(4, '0')}`;
    await p.screenshot({ path: `${dir}/${name}.png` });
    n++;
  }
  console.log('frames', n, 'avg ms', Math.round((Date.now() - t0) / n));
  await br.close();
})();
