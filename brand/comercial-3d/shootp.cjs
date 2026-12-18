const { chromium } = require('playwright');
(async () => {
  const br = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  const p = await br.newPage({ viewport: { width: 2160, height: 2160 } });
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('http://localhost:8765/profile.html');
  await p.waitForFunction(() => window.ready === true, null, { timeout: 120000 });
  for (const v of ['frente', 'angulo']) { await p.evaluate(x => window.renderProfile(x), v); await p.screenshot({ path: `perfil-${v}-2160.png` }); }
  await br.close();
})();
