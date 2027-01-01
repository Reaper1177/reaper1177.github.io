const $ = (s) => document.querySelector(s);
const { body } = document, view = $('.view'), pages = $('.pages'), back = $('.back'), out = $('output');
const { min, max, round } = Math;
const POINT = 96 / 72; // A point of paper in CSS pixels, at 100%.
const hush = (on) => document.documentElement.classList.toggle('quiet', on);
hush(true);
addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.metaKey && !e.ctrlKey) hush(false); }, true);
addEventListener('pointerdown', () => hush(true), true);
const home = () => {
const from = /^#([a-z0-9-]+(?:\/[a-z0-9-]+)*)$/.exec(location.hash)?.[1] || '';
const [first, ...rest] = from.split('/');
return first === 'text' ? 'text.html' + (rest.length ? '#' + rest.join('/') : '') : './' + (from ? '#' + from : '');
};
const aim = () => { back.href = home(); };
aim();
addEventListener('hashchange', aim);
back.addEventListener('click', (e) => {
if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
const file = (url) => new URL(url).origin + new URL(url).pathname.replace(/index\.html$/, '');
if (document.referrer && history.length > 1 && file(document.referrer) === file(back.href)) { e.preventDefault(); history.back(); }
});
const get = (file) => window.early?.[file] || fetch(file);
ReadableStream.prototype[Symbol.asyncIterator] ??= async function* () {
const reader = this.getReader();
try { for (let step; !(step = await reader.read()).done; ) yield step.value; } finally { reader.releaseLock(); }
};
const unpack = async (name) => {
const r = await get(`assets/${name}.pack`);
if (!r.ok) throw Error('Missing ' + name);
const code = await new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
return URL.createObjectURL(new Blob([code], { type: 'text/javascript' }));
};
const start = async () => {
const [engine, worker, data] = await Promise.all([
unpack('pdf'), unpack('pdf-worker'),
get(body.dataset.pdf).then((r) => { if (!r.ok) throw Error('Missing résumé'); return r.arrayBuffer(); }),
]);
const pdfjs = await import(engine);
pdfjs.GlobalWorkerOptions.workerSrc = worker;
const file = await pdfjs.getDocument({ data, isEvalSupported: false }).promise;
const sheets = [];
for (let n = 1; n <= file.numPages; n++) {
const page = await file.getPage(n), { width, height } = page.getViewport({ scale: 1 });
const text = await page.getTextContent();
const spots = text.items.filter((t) => t.str.trim()).map((t) => [t.transform[4], t.transform[4] + t.width]);
const sheet = Object.assign(document.createElement('div'), { className: 'sheet' });
sheet.style.setProperty('--shape', `${width} / ${height}`);
const inner = sheet.appendChild(Object.assign(document.createElement('div'), { className: 'page' }));
const words = inner.appendChild(Object.assign(document.createElement('div'), { className: 'textLayer' }));
await new pdfjs.TextLayer({ textContentSource: text, container: words, viewport: page.getViewport({ scale: 1 }) }).render();
words.style.width = words.style.height = '';
pages.append(sheet);
sheets.push({ page, width, height, sheet, inner, words, left: max(0, min(...spots.map((s) => s[0])) - 9), right: min(width, max(...spots.map((s) => s[1])) + 9) });
}
let scale = 1, mode = 'start', shown = 0, timer = 0;
const phone = () => view.clientWidth <= 700;
const span = (s) => (phone() ? [s.left, s.right] : [0, s.width]);
const widest = () => max(...sheets.map((s) => { const [a, b] = span(s); return b - a; }));
const fits = () => {
const css = getComputedStyle(view);
return (view.clientWidth - parseFloat(css.paddingLeft) - parseFloat(css.paddingRight)) / (widest() * POINT);
};
const least = () => min(0.5, fits());
const draw = async (s) => {
s.job?.cancel();
const k = scale * POINT;
const dots = devicePixelRatio * (navigator.maxTouchPoints ? 2 : 1), room = Math.sqrt(12e6 / (s.width * s.height * k * k));
const viewport = s.page.getViewport({ scale: k * min(max(dots, 1.5), room) });
const canvas = Object.assign(document.createElement('canvas'), { width: round(viewport.width), height: round(viewport.height) });
canvas.setAttribute('aria-hidden', 'true');
const job = s.job = s.page.render({ canvas, viewport });
try { await job.promise; } catch (e) { if (e.name === 'RenderingCancelledException') return; throw e; }
if (s.job !== job) return;
s.inner.querySelector('canvas')?.remove();
s.inner.prepend(canvas);
};
const redraw = () => Promise.all(sheets.map(draw));
const set = (next, at) => {
const was = scale, fit = fits();
scale = min(3, max(least(), next));
const box = pages.getBoundingClientRect(), frame = view.getBoundingClientRect();
const spare = view.scrollWidth <= view.clientWidth + 1;
const x = at ? at.x - frame.left : view.clientWidth / 2, y = at ? at.y - frame.top : view.clientHeight / 2;
const px = x - (box.left - frame.left), py = y - (box.top - frame.top);
for (const s of sheets) {
const [a, b] = span(s), k = scale * POINT;
s.sheet.style.width = (b - a) * k + 'px'; s.sheet.style.height = s.height * k + 'px';
s.inner.style.width = s.width * k + 'px'; s.inner.style.height = s.height * k + 'px'; s.inner.style.left = -a * k + 'px';
s.words.style.setProperty('--total-scale-factor', k);
}
if (shown) {
view.scrollLeft = spare && !at ? 0 : view.scrollLeft + px * (scale / was - 1);
view.scrollTop += py * (scale / was - 1);
}
out.textContent = round(scale * 100) + '%';
$('[data-zoom=out]').disabled = scale <= least() + 0.001;
$('[data-zoom=in]').disabled = scale >= 2.999;
$('[data-zoom=fit]').setAttribute('aria-pressed', Math.abs(scale - fit) < 0.004);
};
const later = () => { clearTimeout(timer); timer = setTimeout(redraw, 90); };
const zoom = (next, how = 'own', at) => { mode = how; set(next, at); later(); };
const steps = { in: () => zoom(scale * 1.25), out: () => zoom(scale / 1.25), fit: () => zoom(fits(), 'fit') };
const settle = () => set(mode === 'fit' ? fits() : mode === 'start' ? min(fits(), 1.3) : scale);
settle();
await redraw();
shown = 1;
body.classList.add('ready');
view.setAttribute('aria-label', `Résumé PDF, ${file.numPages === 1 ? '1 page' : file.numPages + ' pages'}`);
for (const b of document.querySelectorAll('[data-zoom]')) b.addEventListener('click', () => steps[b.dataset.zoom]());
let wide = view.clientWidth, dots = devicePixelRatio;
new ResizeObserver(() => {
if (view.clientWidth === wide && devicePixelRatio === dots) return;
wide = view.clientWidth; dots = devicePixelRatio;
settle(); later();
}).observe(view);
view.addEventListener('wheel', (e) => {
if (!e.ctrlKey) return;
e.preventDefault();
zoom(scale * Math.exp(-max(-60, min(60, e.deltaY * (e.deltaMode ? 20 : 1))) * 0.008), 'own', { x: e.clientX, y: e.clientY });
}, { passive: false });
addEventListener('keydown', (e) => {
if (e.metaKey || e.ctrlKey || e.altKey) return;
if (e.key === 'Escape') return back.click();
const key = { '+': 'in', '=': 'in', '-': 'out', 0: 'fit' }[e.key];
if (key) { e.preventDefault(); return steps[key](); }
const far = { PageDown: 0.9, PageUp: -0.9, ArrowDown: 0.1, ArrowUp: -0.1, Home: -99, End: 99, ' ': e.shiftKey ? -0.9 : 0.9 }[e.key];
if (far && document.activeElement === body) { e.preventDefault(); view.focus({ preventScroll: true }); view.scrollBy({ top: far * view.clientHeight }); }
});
};
start().catch((e) => {
pages.replaceChildren();
body.classList.remove('ready');
$('.wait').innerHTML = `<p role="status">This browser couldn’t show the résumé here.</p><p><a href="${body.dataset.pdf}">Open the PDF file</a></p>`;
console.info('Without the viewer:', e.message);
});
