// node render.cjs <sketch> [seed] [out.png] : paints one sketch in headless Chrome.
const { spawn } = require('node:child_process');
const { mkdtempSync, rmSync, writeFileSync } = require('node:fs');
const os = require('node:os'), path = require('node:path'), { pathToFileURL } = require('node:url');
const [sketch = 'strata', seed = '11', out = path.join(__dirname, 'out', `${sketch}.png`)] = process.argv.slice(2);
const profile = mkdtempSync(path.join(os.tmpdir(), 'header-chrome-'));
const chrome = spawn('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', ['--headless=new', '--use-angle=metal', '--no-first-run', '--disable-background-networking', '--remote-debugging-pipe', `--user-data-dir=${profile}`], { stdio: ['ignore', 'ignore', 'ignore', 'pipe', 'pipe'] });
let id = 0, buf = ''; const wait = new Map(), errors = [];
chrome.stdio[4].setEncoding('utf8').on('data', d => {
  buf += d; let i;
  while ((i = buf.indexOf('\0')) >= 0) {
    const m = JSON.parse(buf.slice(0, i)); buf = buf.slice(i + 1);
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text);
    if (wait.has(m.id)) { const [ok, no] = wait.get(m.id); wait.delete(m.id); m.error ? no(new Error(m.error.message)) : ok(m.result); }
  }
});
const send = (method, params = {}, sessionId) => new Promise((ok, no) => { wait.set(++id, [ok, no]); chrome.stdio[3].write(JSON.stringify({ id, method, params, sessionId }) + '\0'); });
(async () => {
  const t0 = Date.now();
  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
  const run = async e => (await send('Runtime.evaluate', { expression: e, returnByValue: true }, sessionId)).result.value;
  await send('Runtime.enable', {}, sessionId);
  await send('Page.navigate', { url: `${pathToFileURL(path.join(__dirname, 'index.html'))}?sketch=${sketch}&seed=${seed}` }, sessionId);
  while (!(await run('document.body?.dataset.done'))) {
    if (errors.length) throw new Error(errors.join('\n'));
    if (Date.now() - t0 > 400000) throw new Error('timed out');
    await new Promise(r => setTimeout(r, 300));
  }
  writeFileSync(out, Buffer.from((await run("document.querySelector('canvas').toDataURL('image/png')")).split(',')[1], 'base64'));
  console.log(sketch, seed, `${((Date.now() - t0) / 1000).toFixed(1)}s`, out);
})().catch(e => { console.error(sketch, e.message); process.exitCode = 1; }).finally(() => {
  chrome.on('exit', () => rmSync(profile, { recursive: true, force: true, maxRetries: 5 })); chrome.kill();
});
