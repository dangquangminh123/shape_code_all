import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import postcss from 'postcss';
import { createBrowser, sleep } from './lib/browser-session.mjs';

// Feature-removal regression, NOT an iOS emulator. Run on real iOS as well.
const base = process.env.TEST_BASE || 'http://localhost:3210';
const output = process.env.TEST_OUTPUT || '/tmp/shape-responsive-check';
const widths = (process.env.TEST_WIDTHS || '320,375,414,430,520,640,768,1024,1440').split(',').map(Number);
const modes = (process.env.TEST_MODES || 'modern,legacy').split(',');
await mkdir(output, { recursive: true });
let checks = 0;
const failures = [];
const b = await createBrowser();

function record(label, pass) {
  checks++;
  console.log(pass ? 'PASS' : 'FAIL', label);
  if (!pass) failures.push(label);
}

async function checkGalleryReturn() {
  await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  await b.navigate(`${base}/phan-1`, 414, 736, '.el5-section');
  const result = await b.evaluate(`(async () => {
    const frame = () => new Promise(resolve => requestAnimationFrame(resolve));
    const waitFor = async selector => {
      const start = performance.now();
      while (!document.querySelector(selector)) {
        if (performance.now() - start > 8000) throw Error('Missing ' + selector);
        await frame();
      }
    };
    await waitFor('nav a[aria-current="page"]');
    await frame();
    await frame();
    const height = document.body.scrollHeight;
    const trophyMask = () => getComputedStyle(document.querySelector('.tc5-cup')).webkitMaskImage;
    const deferred = !matchMedia('(scripting: enabled)').matches || trophyMask() === 'none';
    document.querySelector('nav a[href="/phan-2"]').click();
    await waitFor('.hc4-art');
    const start = performance.now();
    document.querySelector('nav a[href="/phan-1"]').click();
    await waitFor('.ssd-wrapper');
    await frame();
    const elapsed = Math.round(performance.now() - start);
    const slots = [...document.querySelectorAll('[data-shape]')];
    const mounted = slots.filter(slot => slot.firstElementChild).length;
    const stable = Math.abs(document.body.scrollHeight - height) <= 2;
    const reveal = async slot => {
      slot.scrollIntoView({ block: 'center' });
      const start = performance.now();
      while (!slot.firstElementChild || getComputedStyle(slot).opacity !== '1') {
        if (performance.now() - start > 8000) throw Error('Hidden shape ' + slot.dataset.shape);
        await frame();
      }
    };
    let maskLoaded = false;
    for (const slot of slots) {
      await reveal(slot);
      if (slot.querySelector('.tc5-cup')) maskLoaded = trophyMask().includes('tc5-first-cup-mask.svg');
    }
    const released = !matchMedia('(scripting: enabled)').matches || trophyMask() === 'none';
    await reveal(document.querySelector('.tc5-cup').closest('[data-shape]'));
    const restored = trophyMask().includes('tc5-first-cup-mask.svg');
    return { elapsed, mounted, stable, deferred, maskLoaded, released, restored,
      count: slots.filter(slot => slot.firstElementChild).length,
      last: !!document.querySelector('.el5-section') };
  })()`);
  console.log(`Back to part 1 in ${result.elapsed}ms with ${result.mounted} shapes mounted`);
  record('return renders only nearby shapes', result.mounted > 0 && result.mounted < 6);
  record('return preserves scroll height', result.stable);
  record('offscreen trophy mask loads on approach', result.deferred && result.maskLoaded);
  record('trophy mask is released and restored on reverse scroll', result.released && result.restored);
  record('scrolling restores all 46 shapes', result.count === 46 && result.last);
}

async function checkPartTwo() {
  await b.navigate(`${base}/phan-2`, 414, 736, '.hc4-art');
  const sizes = [...widths.map(width => [width, 736]), [1435, 980], [782, 900], [685, 560], [736, 414], [568, 320]];
  for (const [width, height] of sizes) {
    await b.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: true });
    await sleep(120);
    const result = await b.evaluate(`(() => {
      const scene = document.querySelector('.hc4-art');
      const circles = [...scene.querySelectorAll('.hc4-paper')].map(n => n.getBoundingClientRect());
      const cords = [...scene.querySelectorAll('.hc4-hanger line')].map(n => n.getBoundingClientRect());
      return {
        route: document.querySelector('nav a[aria-current="page"]')?.textContent === 'Phần 2'
          && !document.querySelector('.ssd-wrapper, .el5-section'),
        fits: document.documentElement.scrollWidth <= ${width} && scene.getBoundingClientRect().bottom <= ${height} + 1,
        circles: circles.length === 4 && circles.every((r, i) => r.left > 0 && r.right < innerWidth
          && Math.abs(r.width - r.height) < 1 && r.width >= 60 && (!i || circles[i - 1].left < r.left)),
        stagger: circles[2].top < circles[0].top && circles[0].top < circles[1].top && circles[1].top < circles[3].top,
        cords: cords.length === 4 && cords.every((r, i) => Math.abs(r.top - scene.getBoundingClientRect().top) < 1
          && Math.abs(r.left - circles[i].left - circles[i].width / 2) < 4),
        reduced: scene.getAnimations({ subtree: true }).length === 0
          && [...scene.querySelectorAll('.hc4-part')].every(n => getComputedStyle(n).opacity === '1'),
      };
    })()`);
    for (const [name, pass] of Object.entries(result)) record(`HC4 ${width}x${height} ${name}`, pass);

    const bullseye = await b.evaluate(`(() => {
      const scene = document.querySelector('.bt4-art');
      const frame = scene.getBoundingClientRect();
      const target = scene.querySelector('.bt4-target image').getBoundingClientRect();
      // Compare the arrow tip and the tilted target's center in their cropped SVG viewBoxes.
      const arrow = scene.querySelector('.bt4-arrow image').getBoundingClientRect();
      const steps = [...scene.querySelectorAll('.bt4-step')];
      const badges = steps.map(step => step.querySelector('svg').getBoundingClientRect());
      return {
        fits: frame.height <= innerHeight + 1 && target.left > 0 && target.top >= frame.top
          && target.bottom <= frame.bottom && frame.right <= innerWidth + 1,
        hit: Math.abs(arrow.left + arrow.width * .014 - target.left - target.width * .529) < 1
          && Math.abs(arrow.top + arrow.height * .972 - target.top - target.height * .462) < 1,
        labels: steps.map(s => s.querySelector('.bt4-number').textContent).join() === '01,02,03,04'
          && badges.every((r, i) => r.left > arrow.right && Math.abs(r.width - r.height) < 1
            && Math.abs(r.left - badges[0].left) < 1 && (!i || badges[i-1].bottom < r.top)),
        copy: steps.every((step, i) => {
          const badge = badges[i];
          const lines = [...step.querySelectorAll('.bt4-title, .bt4-short, tspan')]
            .map(el => el.getBoundingClientRect()).filter(r => r.width);
          return lines.length >= 2 && lines.every(r => r.left > badge.right && r.right < frame.right
            && r.top >= badge.top - badge.height * .17 && r.bottom <= badge.bottom + badge.height * .17);
        }),
        reduced: scene.getAnimations({ subtree: true }).length === 0
          && [...scene.querySelectorAll('.bt4-part')].every(n => getComputedStyle(n).opacity === '1'),
      };
    })()`);
    for (const [name, pass] of Object.entries(bullseye)) record(`BT4 ${width}x${height} ${name}`, pass);

    const paper = await b.evaluate(`(() => {
      const scene = document.querySelector('.pr5-art');
      const frame = scene.getBoundingClientRect();
      const rows = [...scene.querySelectorAll('.pr5-row')].reverse();
      const rolls = rows.map(row => row.querySelector('.pr5-roll rect').getBoundingClientRect());
      return {
        sequence: rows.map(r => r.querySelector('.pr5-number').textContent).join() === '01,02,03,04,05'
          && scene.querySelectorAll('.pr5-heading circle').length === 5,
        column: rolls.every((r, i) => r.left >= 0 && r.top >= frame.top && r.bottom <= frame.bottom
          && Math.abs(r.left - rolls[0].left) < 1 && (!i || (r.top < rolls[i-1].bottom && r.top > rolls[i-1].top))),
        paper: rows.every((row, i) => {
          const rect = row.querySelector('.pr5-sheet rect').getBoundingClientRect();
          const icon = row.querySelector('.pr5-icon').getBoundingClientRect();
          const lines = [...row.querySelectorAll('.pr5-print text, .pr5-print tspan')]
            .map(n => n.getBoundingClientRect()).filter(r => r.width);
          return rect.right <= innerWidth && row.querySelectorAll('.pr5-sheet use').length === 2
            && icon.right < rect.right && lines.length >= 3
            && lines.every(r => r.left > rolls[i].right && r.right < icon.left
              && r.top > rect.top + .21 * rect.height && r.bottom < rect.top + .88 * rect.height);
        }),
        reduced: !scene.getAnimations({ subtree: true }).length
          && [...scene.querySelectorAll('.pr5-part, .pr5-print')].every(n => getComputedStyle(n).opacity === '1'),
      };
    })()`);
    for (const [name, pass] of Object.entries(paper)) record(`PR5 ${width}x${height} ${name}`, pass);

    const dart = await b.evaluate(`(() => {
      const scene = document.querySelector('.da4-art');
      const rect = selector => scene.querySelector(selector).getBoundingClientRect();
      const board = rect('.da4-target image'), arrow = rect('.da4-dart image');
      const backs = [...scene.querySelectorAll('.da4-back')].reverse();
      const badges = [...scene.querySelectorAll('.da4-badge')];
      return {
        fits: arrow.left >= 0 && board.right <= innerWidth + 1 && board.width > 0
          && document.documentElement.scrollWidth <= innerWidth + 1,
        hitsCenter: Math.abs(arrow.right - (board.left + board.width * 134 / 312)) < 1
          && Math.abs(arrow.top + arrow.height / 2 - board.top - board.height / 2) < 1,
        fourWraps: backs.length === 4 && badges.map(n => n.textContent).join() === '1,2,3,4'
          && badges.every((node, i) => {
            const r = node.getBoundingClientRect();
            return r.top > arrow.top && r.bottom < arrow.bottom &&
              (!i || r.left > badges[i-1].getBoundingClientRect().right);
          }),
        printFits: backs.every(back => {
          const icon = back.querySelector('circle').getBoundingClientRect();
          const label = back.querySelector('.da4-copy').getBoundingClientRect();
          const center = icon.left + icon.width / 2;
          return label.width > 0 && label.top > icon.bottom && label.bottom < arrow.top + arrow.height * .2
            && Math.abs(label.left + label.width / 2 - center) + label.width / 2 < icon.width * .77;
        }),
      };
    })()`);
    for (const [name, pass] of Object.entries(dart)) record(`DA4 ${width}x${height} ${name}`, pass);

    const pencil = await b.evaluate(`(() => {
      const scene = document.querySelector('.pc4-art');
      const box = scene.getBoundingClientRect();
      const tabs = [...scene.querySelectorAll('.pc4-tab')];
      const blocks = [...scene.querySelectorAll('.pc4-block')].map(node => node.getBoundingClientRect());
      const tip = scene.querySelector('.pc4-nib').getBoundingClientRect();
      return {
        fits: box.left >= 0 && box.right <= innerWidth + 1 && box.height <= innerHeight + 1
          && document.documentElement.scrollWidth <= innerWidth + 1,
        diagonal: blocks.length === 4 && blocks.every((block, i) => {
          const previous = i ? blocks[i - 1] : tip;
          return block.left > previous.left && block.top < previous.top && block.bottom > previous.top;
        }),
        arrows: tabs.length === 4 && tabs.every((tab, i) => {
          const rect = tab.querySelector('rect').getBoundingClientRect();
          const block = blocks[i];
          return rect.top < block.bottom && rect.bottom > block.top
            && (i % 2 ? rect.right > block.left && rect.right < block.right
              : rect.left < block.right && rect.left > block.left);
        }),
        contents: tabs.every((tab, i) => {
          const label = tab.querySelector('.pc4-label').getBoundingClientRect();
          const icon = tab.querySelector('.pc4-icon').getBoundingClientRect();
          const rect = tab.querySelector('rect').getBoundingClientRect();
          return label.top >= rect.top && label.bottom <= rect.bottom
            && label.left >= 0 && label.right <= innerWidth && icon.left >= 0 && icon.right <= innerWidth
            && (i % 2 ? icon.right < label.left : icon.left > label.right);
        }),
        reduced: !scene.getAnimations({ subtree: true }).length && tabs.every(t => getComputedStyle(t).opacity === '1'),
      };
    })()`);
    for (const [name, pass] of Object.entries(pencil)) record(`PC4 ${width}x${height} ${name}`, pass);

    const swot = await b.evaluate(`(() => {
      const scene = document.querySelector('.sw4-art');
      const box = scene.getBoundingClientRect();
      const pieces = [...scene.querySelectorAll('.sw4-piece')].map(n => n.getBoundingClientRect());
      const rows = [...scene.querySelectorAll('.sw4-content')];
      const center = r => r.left + r.width / 2;
      return {
        fits: box.left >= 0 && box.right <= innerWidth + 1 && box.height <= innerHeight + 1
          && Math.abs(box.width - box.height) < 1 && document.documentElement.scrollWidth <= innerWidth + 1,
        noBands: !scene.querySelector(':scope > rect'),
        positions: pieces.length === 4 && rows.length === 4 && rows.every((row, i) => {
          const piece = pieces[i];
          const pin = row.querySelector('.sw4-pin').getBoundingClientRect();
          const name = row.querySelector('.sw4-name').getBoundingClientRect();
          const question = row.querySelector('.sw4-question').getBoundingClientRect();
          return pin.left > piece.left && pin.right < piece.right && pin.top > piece.top && pin.bottom < piece.bottom
            && name.left >= box.left && name.right <= box.right && (i % 2 ? name.left > piece.right : name.right < piece.left)
            && Math.abs(center(pin) - center(question)) < 1
            && (i < 2 ? question.bottom < piece.top : question.top > piece.bottom);
        }),
        questions: rows.every((row, i) => {
          const lines = [...row.querySelectorAll('tspan')];
          const other = rows[i + 1]?.querySelector('.sw4-question').getBoundingClientRect();
          return lines.length === (i < 2 ? 2 : 3) && lines.every(line => {
            const r = line.getBoundingClientRect();
            return r.top >= box.top && r.bottom <= box.bottom && (i % 2 || r.right < other.left);
          });
        }),
        reduced: !scene.getAnimations({ subtree: true }).length && rows.every(r => getComputedStyle(r).opacity === '1'),
      };
    })()`);
    for (const [name, pass] of Object.entries(swot)) record(`SW4 ${width}x${height} ${name}`, pass);

    const suitcase = await b.evaluate(`(() => {
      const scene = document.querySelector('.sc4-art');
      const box = scene.getBoundingClientRect();
      const panels = [...scene.querySelectorAll('.sc4-panel')];
      const center = r => r.x + r.width / 2;
      return {
        fits: box.left >= 0 && box.right <= innerWidth + 1 && box.height <= innerHeight + 1
          && Math.abs(box.width * 980 / 1089 - box.height) < 1 && document.documentElement.scrollWidth <= innerWidth + 1,
        contents: panels.length === 4 && panels.every((panel, i) => {
          const bounds = name => panel.querySelector('.sc4-' + name).getBBox();
          const number = bounds('number'), title = bounds('heading'), body = bounds('body'), icon = bounds('icon');
          const top = i === 1 || i === 2;
          return panel.querySelectorAll('tspan').length === 3 && Math.abs(center(title) - center(body)) < 2
            && (i < 2 ? center(number) < center(title) && body.x > 157 && body.x + body.width < 481
              : center(number) > center(title) && body.x > 608 && body.x + body.width < 932)
            && number.y > (top ? 222 : 563) && number.y + number.height < title.y
            && title.y + title.height < body.y && body.y + body.height < icon.y && icon.y + icon.height < (top ? 573 : 890);
        }),
        reduced: !scene.getAnimations({ subtree: true }).length && getComputedStyle(scene.querySelector('.sc4-case')).transform === 'none',
      };
    })()`);
    for (const [name, pass] of Object.entries(suitcase)) record(`SC4 ${width}x${height} ${name}`, pass);

    const papers = await b.evaluate(`(() => {
      const scene = document.querySelector('.hp4-art');
      const box = scene.getBoundingClientRect();
      const rows = [...scene.querySelectorAll('.hp4-row')];
      const scale = box.width / 782;
      return {
        fits: box.left >= 0 && box.right <= innerWidth + 1 && box.height <= innerHeight + 1
          && Math.abs(900 * scale - box.height) < 1 && document.documentElement.scrollWidth <= innerWidth + 1,
        slots: rows.length === 4 && rows.every((row, i) => {
          const paper = row.querySelector('.hp4-paper');
          const r = paper.getBoundingClientRect();
          return Math.abs(r.left - box.left - 157 * scale) < 1 && Math.abs(r.top - box.top - (85.3 + i * 190.9) * scale) < 1
            && Math.abs(r.width - 468 * scale) < 1 && Math.abs(r.height - 161 * scale) < 1
            && getComputedStyle(paper).webkitMaskImage.includes('hp4-paper.svg');
        }),
        contents: rows.every(row => {
          const bounds = sel => row.querySelector(sel).getBoundingClientRect();
          const paper = bounds('.hp4-paper'), icon = bounds('.hp4-icon'), rule = bounds('.hp4-rule');
          const copy = [...row.querySelectorAll('.hp4-copy, .hp4-short')].filter(n => n.getBoundingClientRect().width);
          if (copy.length !== 1 || copy[0].childElementCount !== 3) return false;
          const body = copy[0].getBoundingClientRect();
          return bounds('.hp4-title').bottom < rule.top + 1 && body.top >= rule.top - 2
            && body.bottom < icon.top + 1 && icon.bottom < paper.bottom && body.left > paper.left && body.right < paper.right;
        }),
        reduced: !scene.getAnimations({ subtree: true }).length && rows.every(r => getComputedStyle(r).opacity === '1'),
      };
    })()`);
    for (const [name, pass] of Object.entries(papers)) record(`HP4 ${width}x${height} ${name}`, pass);

    const clover = await b.evaluate(`(() => {
      const scene = document.querySelector('.cl4-art');
      const box = scene.getBoundingClientRect();
      const scale = box.width / 685;
      const x = box.left + 347 * scale, y = box.top + 275 * scale;
      const leaves = [...scene.querySelectorAll('.cl4-leaf')];
      const letters = [...scene.querySelectorAll('.cl4-letter')];
      const ctx = document.createElement('canvas').getContext('2d');
      const quadrant = (rect, i) => (i % 2 ? rect.left > x : rect.right < x) && (i < 2 ? rect.bottom < y : rect.top > y);
      return {
        fits: box.left >= 0 && box.right <= innerWidth + 1 && box.height <= innerHeight + 1
          && Math.abs(560 * scale - box.height) < 1 && document.documentElement.scrollWidth <= innerWidth + 1,
        noBands: !scene.querySelector(':scope > rect, :scope > line')
          && getComputedStyle(scene.parentElement).backgroundColor === 'rgb(255, 255, 255)',
        leaves: leaves.length === 4 && leaves.every((leaf, i) => {
          const r = leaf.querySelector('use').getBoundingClientRect();
          const label = leaf.querySelector('.cl4-label').getBoundingClientRect();
          return Math.abs(r.width - 248 * scale) < 1 && Math.abs(r.height - r.width) < 1
            && quadrant(label, i) && label.left > r.left && label.right < r.right
            && label.top > r.top && label.bottom < r.bottom && (i < 2 ? label.bottom < y - 94 * scale : label.top > y + 94 * scale);
        }),
        center: letters.map(n => n.textContent).join('') === 'SWOT' && letters.every((n, i) => {
          // SVG text bounds include empty descender space. Check the visible capitals against the ring.
          ctx.font = getComputedStyle(n).font;
          const metrics = ctx.measureText(n.textContent);
          const baseline = n.y.baseVal[0].value;
          const r = n.getBBox();
          const dx = Math.max(-r.x, r.x + r.width);
          const dy = Math.max(metrics.actualBoundingBoxAscent - baseline, baseline + metrics.actualBoundingBoxDescent);
          return quadrant(n.getBoundingClientRect(), i) && Math.hypot(dx, dy) < 88.3;
        }),
        reduced: !scene.getAnimations({ subtree: true }).length && leaves.every(leaf => getComputedStyle(leaf).opacity === '1'),
      };
    })()`);
    for (const [name, pass] of Object.entries(clover)) record(`CL4 ${width}x${height} ${name}`, pass);

    const sixPanel = await b.evaluate(`(() => {
      const scene = document.querySelector('.sc6-art');
      const box = scene.getBoundingClientRect();
      const panels = [...scene.querySelectorAll('.sc6-panel')];
      const handle = scene.querySelector('.sc6-handle').getBoundingClientRect();
      const buckle = scene.querySelector('[mask="url(#sc6-buckle)"]').getBoundingClientRect();
      const center = r => r.left + r.width / 2;
      const headings = panels.map(p => p.querySelector('.sc6-heading').getBoundingClientRect());
      return {
        fits: box.left >= 0 && box.right <= innerWidth + 1 && box.height <= innerHeight + 1
          && Math.abs(box.width * 980 / 929 - box.height) < 1 && document.documentElement.scrollWidth <= innerWidth,
        order: panels.map(n => n.querySelector('.sc6-number').textContent).join('') === '010203040506'
          && headings[0].right < headings[1].left && headings[1].right < headings[2].left
          && headings[3].left > headings[4].right && headings[4].left > headings[5].right,
        hardware: Math.abs(center(handle) - center(box)) < 1 && Math.abs(center(buckle) - center(box)) < 1
          && handle.bottom < headings[0].top && buckle.bottom < headings[4].top,
        contents: panels.length === 6 && panels.every((panel, i) => {
          const lines = [...panel.querySelectorAll('tspan')].filter(n => n.getBoundingClientRect().width);
          const number = panel.querySelector('.sc6-number').getBoundingClientRect();
          const icon = panel.querySelector('.sc6-icon').getBoundingClientRect();
          const title = headings[i];
          const first = lines[0].getBoundingClientRect(), last = lines.at(-1).getBoundingClientRect();
          return lines.length === 3 && number.bottom < title.top && title.bottom < first.top && last.bottom < icon.top
            && icon.bottom < (i < 3 ? buckle.top : box.bottom)
            && (i !== 4 || number.right < buckle.left)
            && lines.every(n => {
              const line = n.getBoundingClientRect();
              return Math.abs(center(line) - center(title)) < 1 && line.width < 238 * box.width / 929;
            });
        }),
        reduced: !scene.getAnimations({ subtree: true }).length && getComputedStyle(scene.querySelector('.sc6-case')).transform === 'none',
      };
    })()`);
    for (const [name, pass] of Object.entries(sixPanel)) record(`SC6 ${width}x${height} ${name}`, pass);
  }

  await b.send('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }] });
  async function reveal(selector, scroll) {
    const active = await b.evaluate(`(async () => {
      const scene = document.querySelector('${selector}');
      ${scroll}
      const start = performance.now();
      while (!scene.hasAttribute('data-shape-playing')) {
        if (performance.now() - start > 3000) return false;
        await new Promise(resolve => requestAnimationFrame(resolve));
      }
      return true;
    })()`);
    record(`${selector} starts on scroll`, active);
  }

  record('Part 2 waits for scrolling', await b.evaluate('!document.querySelector("[data-shape-playing]")'));
  await reveal('.hc4-art', 'scrollTo(0, 16)');
  // Compare the browser's animation schedule without taking time-sensitive snapshots.
  record('HC4 cords, cards, then four lights in order', await b.evaluate(`(() => {
    const timings = selector => [...document.querySelectorAll(selector)]
      .map(node => node.getAnimations()[0]?.effect.getComputedTiming());
    const cords = timings('.hc4-hanger'), cards = timings('.hc4-card'), lights = timings('.hc4-halo');
    return [...cords, ...cards, ...lights].every(Boolean) && lights.length === 4
      && Math.max(...cords.map(t => t.endTime)) <= Math.min(...cards.map(t => t.delay))
      && Math.max(...cards.map(t => t.endTime)) <= lights[0].delay
      && lights.every((t, i) => !i || lights[i - 1].delay < t.delay);
  })()`));
  await reveal('.bt4-art', "scene.scrollIntoView({ block: 'center' })");
  record('BT4 target, arrow, then four steps in order', await b.evaluate(`(() => {
    const scene = document.querySelector('.bt4-art');
    const timeline = [...scene.querySelectorAll('.bt4-target, .bt4-arrow, .bt4-step')]
      .map(node => node.getAnimations()[0]?.effect.getComputedTiming());
    return timeline.length === 6 && timeline.every((t, i) => t && (!i || timeline[i-1].endTime <= t.delay));
  })()`));
  await reveal('.pr5-art', "scene.scrollIntoView({ block: 'center' })");
  record('PR5 unrolls each printed sheet before the next roll enters', await b.evaluate(`(() => {
    const scene = document.querySelector('.pr5-art');
    let previousEnd = 0;
    for (const row of [...scene.querySelectorAll('.pr5-row')].reverse()) {
      const timing = cls => row.querySelector(cls).getAnimations()[0]?.effect.getComputedTiming();
      const roll = timing('.pr5-roll'), sheet = timing('.pr5-sheet'), print = timing('.pr5-print');
      if (!roll || !sheet || !print || roll.delay < previousEnd || sheet.delay < roll.endTime
        || print.delay < sheet.delay || print.endTime > sheet.endTime) return false;
      previousEnd = sheet.endTime;
    }
    return previousEnd > 0;
  })()`));
  await reveal('.da4-art', "scene.scrollIntoView({ block: 'center' })");
  record('DA4 target, dart, then one continuous path per ribbon in order', await b.evaluate(`(() => {
    const scene = document.querySelector('.da4-art');
    const timing = selector => scene.querySelector(selector).getAnimations()[0]?.effect.getComputedTiming();
    const target = timing('.da4-target'), dart = timing('.da4-dart');
    const paths = [...scene.querySelectorAll('.da4-trace')];
    const backs = [...scene.querySelectorAll('.da4-back')].reverse();
    const fronts = [...scene.querySelectorAll('.da4-front')];
    if (!target || !dart || target.endTime > dart.delay || paths.length !== 4) return false;
    let previousEnd = dart.endTime;
    return paths.every((path, index) => {
      const effect = path.getAnimations()[0]?.effect;
      const run = effect?.getComputedTiming();
      if (!run || run.delay < previousEnd) return false;
      previousEnd = run.endTime;
      const frames = effect.getKeyframes();
      const mask = 'url(#' + path.parentNode.id + ')';
      const point = fraction => path.getPointAtLength(path.getTotalLength() * fraction);
      // Tucked tip, number across the front, loop below the shaft, then upright copy.
      return [fronts[index], backs[index]].every(g => g.getAttribute('mask') === mask && !g.getAnimations().length)
        && parseFloat(frames[0].strokeDashoffset) > 0 && parseFloat(frames.at(-1).strokeDashoffset) === 0
        && point(.1).x > 300 && point(.1).y < 385 && point(.25).x > 200
        && point(.38).y > 455 && point(.62).x < 110 && point(1).y < 80;
    });
  })()`));
  await b.evaluate(`(() => {
    const rect = document.querySelector('.pc4-art').getBoundingClientRect();
    scrollBy(0, rect.top + rect.height * .75 - innerHeight);
  })()`);
  await sleep(120);
  record('PC4 waits until the pencil point enters the viewport', await b.evaluate(`(() => {
    const scene = document.querySelector('.pc4-art');
    return scene.querySelector('.pc4-nib').getBoundingClientRect().bottom > innerHeight &&
      !scene.hasAttribute('data-shape-playing');
  })()`));
  await reveal('.pc4-art', "scene.scrollIntoView({ block: 'center' })");
  record('PC4 point, four barrel blocks with matching tabs, then heading', await b.evaluate(`(() => {
    const scene = document.querySelector('.pc4-art');
    const timing = selector => [...scene.querySelectorAll(selector)].map(n => n.getAnimations()[0]?.effect.getComputedTiming());
    const blocks = timing('.pc4-block'), tabs = timing('.pc4-tab');
    const [point] = timing('.pc4-nib'), [heading] = timing('.pc4-heading');
    return point && heading && blocks.length === 4 && tabs.length === 4
      && blocks.every((piece, i) => piece && tabs[i] && piece.delay >= (i ? tabs[i-1].endTime : point.endTime)
        && tabs[i].delay >= piece.endTime) && heading.delay >= tabs[3].endTime;
  })()`));
  await reveal('.sw4-art', "scene.scrollIntoView({ block: 'center' })");
  record('SW4 pieces travel separately and land before the contents appear', await b.evaluate(`(() => {
    const scene = document.querySelector('.sw4-art');
    const effects = selector => [...scene.querySelectorAll(selector)].map(n => n.getAnimations()[0]?.effect);
    const pieces = effects('.sw4-piece');
    const leaves = effects('.sw4-piece, .sw4-lift, .sw4-lift rect');
    const contents = effects('.sw4-initial, .sw4-name, .sw4-pin, .sw4-line, .sw4-question');
    return pieces.length === 4 && leaves.length === 12 && contents.length === 20 && [...leaves, ...contents].every(Boolean)
      && new Set(pieces.map(e => e.getKeyframes()[0].transform)).size === 4
      && pieces.every(e => {
        const xs = e.getKeyframes().map(f => new DOMMatrix(f.transform).e);
        return Math.max(...xs) - Math.min(...xs) > 500;
      })
      // Computed durations involving negative delays can carry sub-millisecond rounding errors.
      && Math.round(Math.max(...leaves.map(e => e.getComputedTiming().endTime))) <= Math.min(...contents.map(e => e.getTiming().delay));
  })()`));
  await reveal('.sc4-art', "scene.scrollIntoView({ block: 'center' })");
  record('SC4 falls as one piece, rocks both ways and settles', await b.evaluate(`(() => {
    const scene = document.querySelector('.sc4-art');
    const animations = scene.getAnimations({ subtree: true });
    const effect = animations[0]?.effect;
    if (animations.length !== 1 || effect.target !== scene.querySelector('.sc4-case')) return false;
    const frames = effect.getKeyframes().map(f => new DOMMatrix(f.transform));
    return frames[0].f <= -891 && frames.some(m => m.b > .02) && frames.some(m => m.b < -.02)
      && frames.at(-1).isIdentity && effect.getTiming().iterations === 1;
  })()`));
  await reveal('.hp4-art', "scene.scrollIntoView({ block: 'center' })");
  record('HP4 papers fade in one at a time and swing from fixed top edges', await b.evaluate(`(() => {
    const rows = [...document.querySelectorAll('.hp4-row')];
    const starts = new Set();
    let ready = 0;
    return rows.length === 4 && rows.every(row => {
      const sheet = row.querySelector('.hp4-swing');
      const swing = sheet.getAnimations()[0]?.effect, fade = row.getAnimations()[0]?.effect;
      if (!swing || !fade || parseFloat(getComputedStyle(sheet).transformOrigin.split(' ')[1]) !== 0) return false;
      const { delay, duration } = fade.getTiming();
      const frames = fade.getKeyframes(), moves = swing.getKeyframes().map(f => new DOMMatrix(f.transform));
      if (delay < ready || swing.getTiming().delay !== delay || frames[0].opacity !== '0') return false;
      ready = Math.round(delay + frames.find(f => f.opacity === '1').computedOffset * duration);
      starts.add(moves[0].toString());
      return moves[0].m23 * moves[1].m23 < 0 && moves.at(-1).isIdentity && frames.at(-1).opacity === '1';
    }) && starts.size === 4;
  })()`));
  await reveal('.cl4-art', "scene.scrollIntoView({ block: 'center' })");
  record('CL4 leaves cross the scene, flip and land before paired labels appear', await b.evaluate(`(() => {
    const scene = document.querySelector('.cl4-art');
    const leaves = [...scene.querySelectorAll('.cl4-leaf')];
    const letters = [...scene.querySelectorAll('.cl4-letter')];
    const effect = node => node.getAnimations()[0]?.effect;
    const landing = Math.max(...leaves.map(leaf => effect(leaf.parentElement).getComputedTiming().endTime));
    const paths = new Set();
    return leaves.length === 4 && leaves.every((leaf, i) => {
      const drift = effect(leaf.closest('.cl4-drift')), flutter = effect(leaf.closest('.cl4-flutter'));
      const xs = drift.getKeyframes().map(f => new DOMMatrix(f.transform).e);
      const frames = flutter.getKeyframes().map(f => new DOMMatrix(f.transform));
      const ys = frames.map(m => m.f);
      const start = effect(leaf.querySelector('.cl4-label')).getTiming().delay;
      paths.add(xs.join(','));
      return start >= landing && start === effect(letters[i]).getTiming().delay
        && Math.max(...xs) - Math.min(...xs) > 320 && Math.max(...ys) - Math.min(...ys) > 250
        && frames.some(m => m.a * m.d - m.b * m.c < 0) && frames.at(-1).isIdentity && xs.at(-1) === 0;
    }) && paths.size === 4;
  })()`));
  await reveal('.sc6-art', "scene.scrollIntoView({ block: 'center' })");
  record('SC6 falls together, then only the body swings from the top and settles', await b.evaluate(`(() => {
    const scene = document.querySelector('.sc6-art');
    const drop = scene.querySelector('.sc6-drop'), handle = scene.querySelector('.sc6-handle');
    const body = scene.querySelector('.sc6-case');
    const fall = drop.getAnimations()[0]?.effect, swing = body.getAnimations()[0]?.effect;
    if (!fall || !swing || handle.parentElement !== drop || body.parentElement !== drop
      || scene.getAnimations({subtree:true}).length !== 2) return false;
    const moves = effect => effect.getKeyframes().map(f => new DOMMatrix(f.transform));
    const downward = moves(fall), turns = moves(swing);
    return downward[0].f < -904 && downward.at(-1).isIdentity
      && fall.getComputedTiming().endTime === swing.getTiming().delay
      && getComputedStyle(body).transformOrigin === '717.5px 213.5px'
      && turns[1].b > .04 && turns[2].b < -.03 && turns.at(-1).isIdentity
      && turns.slice(2).every((m, i) => Math.abs(m.b) < Math.abs(turns[i+1].b));
  })()`));
  await b.evaluate('document.getAnimations().forEach(a => a.finish())');
  await b.send('Emulation.setDeviceMetricsOverride', { width: 414, height: 736, deviceScaleFactor: 1, mobile: true });
  await b.evaluate('scrollTo(0, 0)');
  await sleep(150);
  await b.evaluate('scrollTo(0, document.body.scrollHeight)');
  await sleep(150);
  record('414x736 early returns stay static', await b.evaluate(`__shapeAutoMotion.status()
    .filter(r => r.mounted).every(r => r.instances[0].plays === 1 && !r.running)`));
}

function legacyCSS(text) {
  const css = postcss.parse(text);
  css.walkAtRules('container', rule => rule.remove());
  css.walkAtRules('supports', rule => {
    if (/container-type|cqw/.test(rule.params)) {
      if (/^not\b/.test(rule.params)) rule.replaceWith(...rule.nodes);
      else rule.remove();
    }
  });
  css.walkDecls(decl => {
    if (/[\d.]cq[whib]\b|[\d.]dvh\b|color-mix\(/.test(decl.value) || /^container(?:-|$)/.test(decl.prop)) decl.remove();
  });
  return css.toString();
}

try {
  // Measure the settled geometry, including after the 414px screenshot scrolls.
  await b.send('Emulation.setEmulatedMedia', {features:[{name:'prefers-reduced-motion',value:'reduce'}]});
  for (const mode of modes) {
    await b.navigate(`${base}/?responsive-test=${mode}`, widths[0], 736, '.pn10-ribbon');
    if (mode === 'legacy') {
      // Transform source CSS, not CSSOM: CSSOM has discarded earlier fallbacks.
      const sheets = await b.evaluate(`Array.from(document.styleSheets).map(s => ({href:s.href,text:s.ownerNode.textContent}))`);
      const transformed = await Promise.all(sheets.map(async s => legacyCSS(s.href ? await fetch(s.href).then(r => r.text()) : s.text)));
      await b.evaluate(`(() => {
        Array.from(document.styleSheets).forEach(s => {s.disabled=true;});
        const s=document.createElement('style'); s.textContent=${JSON.stringify(transformed.join('\n'))};
        document.head.append(s);
      })()`);
    }
    for (const width of widths) {
      await b.send('Emulation.setDeviceMetricsOverride', {width,height:736,deviceScaleFactor:1,mobile:true});
      await b.send('Emulation.setTouchEmulationEnabled', {enabled:true});
      await sleep(120);
      const result = await b.evaluate(`(() => {
        const q=s=>Array.from(document.querySelectorAll(s));
        const el=s=>document.querySelector(s);
        const cs=e=>getComputedStyle(e);
        const r=e=>e.getBoundingClientRect();
        const fits=e=>e.scrollWidth<=e.clientWidth+1 && e.scrollHeight<=e.clientHeight+1;
        const inside=(a,b)=>{a=r(a);b=r(b);return a.left>=b.left-1&&a.right<=b.right+1&&a.top>=b.top-1&&a.bottom<=b.bottom+1;};
        const ordered=nodes=>nodes.every((e,i)=>!i||r(e).top>=r(nodes[i-1]).bottom-1);
        const mobile=innerWidth<=520;
        const out={
          viewport:innerWidth===${width},
          defaultPart:location.pathname==='/phan-1'&&el('nav a[aria-current="page"]')?.textContent==='Phần 1',
          allModules:q('[data-shape] > *').length===46&&!el('.hc4-section'),
          noPageOverflow:document.documentElement.scrollWidth<=innerWidth+1,
          stackCopyFits:q('.ssd-content-box').every(fits),
          giftCopyFits:q('.gb5-body-copy').every(fits),
          giftIconBounds:q('.gb5-mini-icon-box').every(e=>r(e).width<=40&&r(e).height<=40&&q('.gb5-mini-icon-box svg').every(svg=>r(svg).width<=40&&r(svg).height<=40)),
          giftTimelineFits:q('.gb5-mini-caption').every(e=>inside(e,el('.gb5-stage'))),
          heartCoreFits:inside(el('.wh9-core-copy'),el('.wh9-stage'))&&r(el('.wh9-core-copy')).height<r(el('.wh9-stage')).height*.4,
          starCopyFits:q('.s8f-star__copy strong,.s8f-star__copy span').every(e=>inside(e,el('.s8f-wheel'))),
          tubeCaptionFits:inside(el('.vt4__tube-caption'),el('.vt4__tube')),
          arrowsCopyFits:q('.ar5-arrow-content').every(e=>q('.ar5-arrow-title,.ar5-arrow-desc').filter(t=>e.contains(t)).every(t=>inside(t,e))),
          creamBehind:q('.st7-piece').every(e=>+cs(e.querySelector('.st7-tube')).zIndex>+cs(e.querySelector('.st7-marker')).zIndex),
          railBehind:+cs(el('.pn10-rail')).zIndex<+cs(el('.pn10-ribbons')).zIndex,
          clipboardLayers:+cs(el('.cb5-board')).zIndex>+cs(el('.cb5-rails')).zIndex,
          clipboardComposition:Math.abs(r(el('.cb5-stage')).height/r(el('.cb5-stage')).width-.555)<.001,
          clipboardCopy:q('.cb5-row__copy,.cb5-checklist li').every(fits),
          clipboardContent:q('.cb5-row').length===5&&q('.cb5-checklist li').length===5&&q('.cb5-row__icon svg').length===5,
          clipboardNoDecorations:q('.cb5-heading,.cb5-business-icons').length===0&&!/business\\s+infographic/i.test(el('.cb5-module').textContent),
          clipboardCompact:Math.abs(r(el('.cb5-artwork')).top-r(el('.cb5-stage')).top)<1&&Math.abs(r(el('.cb5-artwork')).height-r(el('.cb5-stage')).height)<1,
          clipboardNamed:el('.cb5-module').getAttribute('aria-label')==='Bảng kẹp & năm bước phát triển',
          clipboardBounds:q('.cb5-row__icon,.cb5-row__copy,.cb5-row__number').every(e=>inside(e,e.closest('.cb5-row')))&&q('.cb5-checklist li').every(e=>inside(e,el('.cb5-paper'))),
          clipboardTapTargets:q('.cb5-row').every(e=>r(e).height>=24&&r(e).width>=24),
          trophyComposition:q('.tc5-control').length===5&&Math.abs(r(el('.tc5-artwork')).height/r(el('.tc5-artwork')).width-500/715)<.001,
          trophyHorizontal:q('.tc5-cup').every(e=>Math.abs(r(e).top-r(el('.tc5-cup')).top)<1),
          trophyBounds:q('.tc5-cup,.tc5-caption').every(e=>inside(e,el('.tc5-artwork'))),
          trophyNoDecorations:q('.tc5-heading,.tc5-podium,.tc5-module header,.tc5-module h2').length===0&&!el('.tc5-module').textContent.includes('Năm bước nhỏ, một hành trình lớn.'),
          trophyNamed:el('.tc5-module').getAttribute('aria-label')==='Năm cúp thành tựu'&&!el('.tc5-module').hasAttribute('aria-labelledby'),
          // Desktop headings have negative margins. Check the actual text against its column.
          trophyCopy:q('.tc5-cup__number').every(fits)&&q('.tc5-caption > *').filter(e=>r(e).width)
            .every(e=>fits(e)&&r(e).left>=r(e.closest('.tc5-step')).left-1&&r(e).right<=r(e.closest('.tc5-step')).right+1),
          trophyTapTargets:q('.tc5-control').every(e=>r(e).height>=44&&r(e).width>=40),
          trophyWhite:cs(el('.tc5-module')).backgroundColor==='rgb(255, 255, 255)',
          pumpComposition:q('.pb4-control').length===4&&Math.abs(r(el('.pb4-artwork')).height/r(el('.pb4-artwork')).width-350/525)<.001,
          pumpCopy:q('.pb4-caption,.pb4-label').every(fits),
          pumpBounds:q('.pb4-body,.pb4-cap,.pb4-caption').every(e=>inside(e,el('.pb4-artwork'))),
          pumpContent:q('.pb4-band').length===4&&q('.pb4-caption__icon svg').length===4,
          pumpWhite:cs(el('.pb4-module')).backgroundColor==='rgb(255, 255, 255)',
          levelsComposition:q('.lm6-control').length===6&&Math.abs(r(el('.lm6-artwork')).height/r(el('.lm6-artwork')).width-610/960)<.001,
          levelsHorizontal:q('.lm6-arrow').every(e=>Math.abs(r(e).top-r(el('.lm6-arrow')).top)<1),
          levelsAlternating:q('.lm6-caption').every((e,i)=>i%2?r(e).top>r(q('.lm6-reflection')[i]).bottom:r(e).bottom<r(q('.lm6-arrow')[i]).top),
          levelsCopy:q('.lm6-caption,.lm6-caption h3,.lm6-caption li').every(fits),
          levelsBounds:q('.lm6-arrow,.lm6-caption,.lm6-reflection').every(e=>inside(e,el('.lm6-artwork'))),
          levelsNoTitle:q('.lm6-heading,.lm6-module h1,.lm6-module h2,.lm6-module header').length===0&&!el('.lm6-module').textContent.includes('6 giai đoạn'),
          levelsWhite:cs(el('.lm6-module')).backgroundColor==='rgb(255, 255, 255)',
          levelsIcons:q('.lm6-caption li svg').length===12
        };
        if(mobile){
          out.stackSingleColumn=r(el('.ssd-content-col')).top>=r(el('.ssd-stack')).bottom;
          out.tubeReflow=cs(el('.vt4__tube')).position==='relative';
          out.rocketReflow=cs(el('.sr6-module__stage')).flexDirection==='column'&&ordered(q('.sr6-timeline__step'));
          out.starDescriptionHidden=q('.s8f-caption__description').every(e=>cs(e).display==='none');
          out.heartTextScaled=parseFloat(cs(el('.wh9-core-copy span:last-child')).fontSize)<10;
        }
        return out;
      })()`);
      for (const [name, pass] of Object.entries(result)) record(`${mode} ${width}: ${name}`, pass);
      if (width===414) {
        for (const [name,selector] of [['stack','.ssd-wrapper'],['tube','.vt4'],['rocket','.sr6-module'],['star','.s8f-module'],['heart','.wh9-module'],['gift','.gb5-timeline-zone'],['clipboard','.cb5-module'],['trophies','.tc5-module'],['pump-bottle','.pb4-module'],['levels-marks','.lm6-module']]) {
          await b.evaluate(`document.querySelector('${selector}').scrollIntoView({block:'start'})`);
          await b.screenshot(`${output}/${mode}-${width}-${name}.png`);
        }
      }
    }
  }
  await checkPartTwo();
  await checkGalleryReturn();
  assert.equal(b.errors.length,0,JSON.stringify(b.errors));
} finally { await b.close(); }
await writeFile(`${output}/results.json`,JSON.stringify({checks,failures},null,2));
console.log(`TOTAL ${checks}; FAILURES ${failures.length}`);
assert.deepEqual(failures,[]);
