import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createBrowser, sleep } from './lib/browser-session.mjs';
const base = process.env.TEST_BASE || 'http://localhost:3210';
const output = process.env.TEST_OUTPUT || '/tmp/shape-auto-motion-check';
await mkdir(output, { recursive: true });
const b = await createBrowser();
const failures = [];
let checks = 0;
function check(label, pass) { checks++; console.log(pass ? 'PASS' : 'FAIL', label); if (!pass) failures.push(label); }
async function wait(expression, label, timeout = 8000) {
  for (let i = 0; i < timeout / 50; i++) { if (await b.evaluate(expression)) return; await sleep(50); }
  throw new Error(`Timed out: ${label}`);
}
const status = id => b.evaluate(`__shapeAutoMotion.status().find(r=>r.id===${JSON.stringify(id)})`);
const media = value => b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value }] });
try {
  await b.send('Emulation.setFocusEmulationEnabled', { enabled: true });
  await media('no-preference');
  await b.navigate(`${base}/phan-1`, 1280, 720, '.el5-section');
  await wait('!!window.__shapeAutoMotion', 'engine');
  const recipes = await b.evaluate('__shapeAutoMotion.list()');
  const parts = [[1, 46, '.el5-section'], [2, 10, '.sc6-art']];
  const total = parts.reduce((sum, [, count]) => sum + count, 0);
  check(`${total} different designs`, recipes.length === total && new Set(recipes.map(r => r.id)).size === total);

  for (const [part, count, ready] of parts) {
    if (part === 2) await b.navigate(`${base}/phan-2`, 1280, 720, ready);
    await wait('!!window.__shapeAutoMotion', 'engine');
    const group = await b.evaluate('__shapeAutoMotion.status().filter(r=>r.mounted)');
    check(`part ${part} starts static`, group.length === count && group.every(r => r.instances[0].plays === 0));
    await b.evaluate(`(() => {
      // Advance only the wall clock. Animation timelines and scrolling stay real.
      window.wallTime = Date.now();
      Date.now = () => wallTime;
      window.starts = {};
      for (const { id, root } of __shapeAutoMotion.list()) {
        const scene = document.querySelector(root);
        if (!scene) continue;
        scene.addEventListener('shape:enter', () => {
          const active = scene.getAnimations({subtree:true});
          starts[id] = active.length;
        });
      }
    })()`);
    const go = async index => {
      const selector = JSON.stringify(group[index].root);
      await b.evaluate(index === 0 ? 'scrollTo(0, 10)' :
        `document.querySelector(${selector}).scrollIntoView({block:'center'})`);
      await sleep(120);
    };
    const finishAll = async () => {
      await b.evaluate(`document.getAnimations().forEach(a => {
        if (a.effect.getComputedTiming().endTime !== Infinity) a.finish();
      })`);
      await sleep(50);
    };
    await go(0);
    await b.evaluate('__shapeAutoMotion.pause()');
    await sleep(50);
    const clocks = await b.evaluate('document.getAnimations().map(a=>a.currentTime)');
    await sleep(100);
    check(`part ${part} pauses`, clocks.length > 0 && JSON.stringify(clocks) === JSON.stringify(await b.evaluate('document.getAnimations().map(a=>a.currentTime)')));
    await b.evaluate('__shapeAutoMotion.resume()');
    await sleep(50);
    check(`part ${part} resumes`, (await status(group[0].id)).running);
    for (let index = 0; index < count; index++) {
      const { id } = group[index];
      if (index) await go(index);
      const state = (await status(id)).instances[0];
      check(`${id} selectors and effects`, !state.mismatches.length && !state.errors.length);
      check(`${id} runs on scroll`, state.plays === 1 && await b.evaluate(`starts[${JSON.stringify(id)}] > 0`));
      await finishAll();
      const end = await status(id);
      check(`${id} finishes without idle loops`, end.instances[0].animations === 0 && end.instances[0].phase === 'complete');
      check(`${id} waits 60 seconds from completion`, end.nextPlayAt === (await b.evaluate('wallTime + 60000')));
    }
    await b.evaluate('wallTime += 59999');
    await go(0);
    await go(count - 1);
    check(`part ${part} no early replay`, await b.evaluate('__shapeAutoMotion.status().filter(r=>r.mounted).every(r=>r.instances[0].plays===1)'));
    await b.evaluate('wallTime += 1');
    await sleep(150);
    check(`part ${part} expiry alone never starts motion`, !(await b.evaluate('__shapeAutoMotion.status().some(r=>r.running)')));
    await go(0);
    check(`part ${part} scroll after cooldown starts a new run`, (await status(group[0].id)).instances[0].plays === 2);
    await media('reduce');
    await sleep(120);
    check(`part ${part} reduced motion cancels effects`, await b.evaluate('!__shapeAutoMotion.status().some(r=>r.running)'));
    await media('no-preference');
    await sleep(150);
    check(`part ${part} no restart from preference change`, await b.evaluate('!__shapeAutoMotion.status().some(r=>r.running)'));
  }

  // On tall phones the middle designs can stay partly visible throughout a scroll.
  await b.navigate(`${base}/phan-2?test=tall`, 390, 844, parts[1][2]);
  await wait('!!window.__shapeAutoMotion', 'tall phone engine');
  await b.evaluate('window.wallTime = Date.now() + 180000; Date.now = () => wallTime');
  const playCounts = () => b.evaluate('__shapeAutoMotion.status().filter(r=>r.mounted).map(r=>r.instances[0].plays)');
  const scrollPhone = async y => {
    await b.evaluate(`scrollTo(0, ${y})`);
    await sleep(150);
    await b.evaluate('document.getAnimations().forEach(a=>a.finish())');
    await sleep(50);
  };
  const throughGallery = async start => {
    await scrollPhone(start);
    // Keep each scroll short enough to visit the middle designs as this gallery grows.
    const end = await b.evaluate('document.documentElement.scrollHeight - innerHeight');
    for (let y = 400; y < end; y += 400) await scrollPhone(y);
    await scrollPhone(end);
  };
  const allPlayed = async count => {
    const plays = await playCounts();
    return plays.length === parts[1][1] && plays.every(n => n === count);
  };
  await throughGallery(20);
  await throughGallery(0);
  check('tall phone retains one run per design', await allPlayed(1));
  await b.evaluate('wallTime += 60000');
  await throughGallery(0);
  check('tall phone can revisit all designs after a minute', await allPlayed(2));

  // Keep the original mobile control checks for the initial interactive templates.
  for (const recipe of recipes.slice(0, 17)) {
    await b.navigate(`${base}/shapes/${recipe.id}`, 414, 900, recipe.root);
    await wait('!!window.__shapeAutoMotion', 'route engine');
    await media('reduce'); await sleep(100);
    check(`${recipe.id}: 414px no overflow`, await b.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'));
    check(`${recipe.id}: mobile selectors`, (await status(recipe.id)).instances.every(i => !i.mismatches.length));
    const interactive = await b.evaluate(`(() => {const root=document.querySelector(${JSON.stringify(recipe.root)});
      const e=[...root.querySelectorAll(${JSON.stringify(recipe.id === 'sr6-startup-rocket' ? '.sr6-timeline__pin' : '[aria-pressed]')})].find(e=>e.getClientRects().length);
      if(!e)return null; e.dispatchEvent(new MouseEvent('click',{bubbles:true})); window.__testControl=e; return true;})()`);
    if (interactive) {
      await sleep(60);
      check(`${recipe.id}: original React click`, await b.evaluate('__testControl.getAttribute("aria-pressed")==="true"'));
      await b.evaluate(`__testControl.focus(); __testControl.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));`);
      await sleep(60);
      check(`${recipe.id}: original Escape`, await b.evaluate('__testControl.getAttribute("aria-pressed")==="false"'));
    } else {
      const selector = recipe.id === 'ar5-arrow-ribbon' ? '.ar5-row' : '.ssd-level';
      await b.evaluate(`document.querySelector(${JSON.stringify(selector)}).focus()`); await sleep(80);
      check(`${recipe.id}: focus feedback`, await b.evaluate(`document.querySelector(${JSON.stringify(selector)}).className.includes('is-active')`));
    }
  }
  await media('no-preference');
  await b.navigate(`${base}/shapes/sr6-startup-rocket?instances=2`, 1440, 1000, '.sr6-module');
  await wait('window.__shapeAutoMotion?.status().find(r=>r.id==="sr6-startup-rocket").instances.length===2', 'two instances');
  check('independent duplicate instances', (await status('sr6-startup-rocket')).instances.length === 2);
  await b.navigate(base, 1440, 1000, '.lm6-module');
  await wait('!!window.__shapeAutoMotion', 'home engine');
  check('single root per shape on homepage', await b.evaluate('__shapeAutoMotion.status().filter(r=>r.mounted).every(r=>r.instances.length===1)'));
  await sleep(150);
  check('no automatic run on route change', await b.evaluate('!__shapeAutoMotion.status().some(r=>r.running)'));
  check('homepage renders all 46 shapes without gallery cards', await b.evaluate(`__shapeAutoMotion.status().filter(r=>r.mounted).length===46 && !document.querySelector('.shape-gallery-card') && !document.querySelector('.shape-studio')`));
  for (const width of [360, 414, 768, 1024]) {
    await b.send('Emulation.setDeviceMetricsOverride', { width, height: 900, deviceScaleFactor: 1, mobile: false });
    await sleep(150);
    check(`homepage ${width}px no overflow`, await b.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'));
  }
  await b.evaluate("sessionStorage.removeItem('shape:next:sr6-startup-rocket')");
  await b.navigate(`${base}/shapes/sr6-startup-rocket?motion-interaction`, 1440, 1000, '.sr6-module');
  await wait('!!window.__shapeAutoMotion', 'motion interactions');
  await b.evaluate(`window.dispatchEvent(new WheelEvent('wheel',{deltaY:40}));document.querySelector('.sr6-rocket__piece').click()`);
  await sleep(100);
  check('click during entrance remains React-owned', await b.evaluate(`document.querySelector('.sr6-rocket__piece').getAttribute('aria-pressed')==='true'`));
  await sleep(2300);
  await b.screenshot(`${output}/rocket-complete.png`);
  await b.navigate(`${base}/shapes/wh9-heart-ring`, 1440, 1000, '.wh9-module');
  await wait('!!window.__shapeAutoMotion', 'heart complete'); await sleep(2500);
  await b.screenshot(`${output}/heart-complete.png`);
  await b.send('Emulation.setScriptExecutionDisabled', { value: true });
  await b.navigate(`${base}/shapes/sr6-startup-rocket?no-js`, 414, 900, '.sr6-module');
  check('no-JS shape visible', await b.evaluate(`getComputedStyle(document.querySelector('.sr6-rocket__surface')).opacity==='1' && document.querySelector('.sr6-module').getBoundingClientRect().height>100`));
  await b.navigate(`${base}/?no-js`, 414, 900, '.lm6-module');
  check('no-JS homepage keeps the first 17 shapes visible', await b.evaluate(`['.ssd-wrapper','.ar5-module','.hfr6','.vt4','.ih8-module','.sr6-module','.st7-module','.s8f-module','.d8p-module','.ta4-module','.wh9-module','.gb5-root','.pn10-module','.cb5-module','.tc5-module','.pb4-module','.lm6-module'].every(s=>!!document.querySelector(s))`));
  await b.send('Emulation.setScriptExecutionDisabled', { value: false });
  check('no browser errors', b.errors.length === 0);
  if (b.errors.length) console.log(JSON.stringify(b.errors));
} finally { await b.close(); }
await writeFile(`${output}/results.json`, JSON.stringify({ checks, failures }, null, 2));
console.log(`TOTAL ${checks}; FAILURES ${failures.length}`);
assert.equal(failures.length, 0, failures.join('\n'));
