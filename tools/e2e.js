const { chromium, devices } = require('playwright');
(async () => {
  const b = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {});
  const ctx = await b.newContext({ ...devices['iPhone 13'] });
  const p = await ctx.newPage(); const errs = [];
  p.on('console', m => { if (m.type() === 'error' || m.type() === 'warning') errs.push(m.text()); });
  p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
  const base = process.env.SPARK_URL || 'http://localhost:8765/';
  await p.goto(base + '#/today'); await p.waitForTimeout(800);
  await p.screenshot({ path: '/tmp/s1-learn.png' });
  await p.goto(base + '#/topic/m1t3/1'); await p.waitForTimeout(300); await p.screenshot({ path: '/tmp/s2-lesson.png', fullPage: true });
  // read every part of every topic
  const ts = await p.evaluate(() => SPARK.topics.map(t => [t.id, t.sections.length]));
  for (const [id, n] of ts) for (let i = 0; i <= n; i++) { await p.goto(base + '#/topic/' + id + '/' + i); }
  await p.screenshot({ path: '/tmp/s3-recap.png', fullPage: true });
  // practise
  await p.goto(base + '#/practise/threeI'); await p.waitForTimeout(200);
  await p.fill('input[inputmode=decimal]', '42'); await p.click('text=Check'); await p.waitForTimeout(200);
  await p.screenshot({ path: '/tmp/s4-practise.png', fullPage: true });
  // quiz full run
  await p.goto(base + '#/quiz/m1t5');
  for (let i = 0; i < 10; i++) {
    if (await p.$('.opt')) await p.click('.opt >> nth=0'); else { await p.fill('input[inputmode=decimal]', '1'); await p.click('text=Check'); }
    await p.click('button:has-text("Next"), button:has-text("See my score")');
  }
  await p.screenshot({ path: '/tmp/s5-quizdone.png' });
  // exam
  await p.goto(base + '#/exam'); await p.click('text=Start exam');
  for (let i = 0; i < 25; i++) { if (await p.$('.opt')) await p.click('.opt >> nth=1'); else await p.fill('input[inputmode=decimal]', '10'); const hand = await p.$('button:has-text("Hand in")'); if (hand) { await hand.click(); break; } await p.click('button:has-text("Next")'); }
  await p.screenshot({ path: '/tmp/s6-exam.png' });
  // exam: going back keeps the choice, and leaving takes two taps
  await p.goto(base + '#/practise'); await p.goto(base + '#/exam'); await p.selectOption('select >> nth=0', 'all'); await p.click('text=Start exam');
  let picked = null;
  for (let i = 0; i < 24 && !picked; i++) { if (await p.$('.opt')) { await p.click('.opt >> nth=2'); picked = await p.textContent('.opt.sel'); } await p.click('.foot button:has-text("Next")'); }
  await p.click('.foot button:has-text("Back")');
  const examBack = picked === await p.textContent('.opt.sel');
  await p.click('.navback'); const stillIn = !!(await p.$('.timer')); await p.click('.navback'); await p.waitForTimeout(100);
  const examLeave = stillIn && !(await p.$('.timer')) && !(await p.$('body.focus'));
  // every other screen opens, fits the width and shows the right tab
  const screens = { today: 'today', learn: 'today', settings: 'today', course: 'course', 'course/m13': 'course', practise: 'practise', maths: 'practise', quiz: 'practise', exam: 'practise', review: 'practise', tools: 'tools', formulas: 'tools', glossary: 'tools', scenarios: 'tools', 'scenario/sc1': 'tools', interview: 'tools', 'interview/talk': 'tools', 'interview/rapid': 'tools' };
  const screenProblems = [];
  for (const [h, tab] of Object.entries(screens)) {
    await p.goto(base + '#/' + h); await p.waitForTimeout(60);
    const r = await p.evaluate(() => ({ h1: !!document.querySelector('h1, [aria-level="1"]'), wide: document.documentElement.scrollWidth > innerWidth, tab: (document.querySelector('.tabs a[aria-current]') || { dataset: {} }).dataset.tab,
      small: [...document.querySelectorAll('a.btn, button, .item, .way, .navback, .iconbtn')].filter(e => e.offsetParent && e.getBoundingClientRect().height < 44).length }));
    if (!r.h1 || r.wide || r.tab !== tab || r.small) screenProblems.push([h, r]);
  }
  // course search
  await p.goto(base + '#/course'); await p.fill('.search', 'earthing'); const searchHits = await p.locator('.item:visible').count();
  // review
  await p.goto(base + '#/review'); await p.waitForTimeout(200); await p.screenshot({ path: '/tmp/s7-review.png' });
  const fc = await p.$('text=Show answer'); if (fc) { await fc.click(); await p.screenshot({ path: '/tmp/s7b-card.png' }); }
  await p.goto(base + '#/settings'); await p.screenshot({ path: '/tmp/s8-settings.png', fullPage: true });
  const sw = await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); return !!r; });
  // offline check
  await p.goto(base + '#/learn'); await p.waitForTimeout(1500);
  await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(500);
  const offlineOk = await p.evaluate(() => !!document.querySelector('.board'));
  await p.goto(base + '#/topic/m0t4/2'); const offTopic = await p.evaluate(() => document.querySelector('h1') && document.querySelector('h1').textContent);
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);
  console.log(JSON.stringify({ sw, offlineOk, offTopic, overflow, examBack, examLeave, screenProblems, searchHits, errs }, null, 1));
  await b.close();
})();
