(window.opening?.arrive||((run)=>run()))(()=>{
(() => {
const body = document.body, root = document.documentElement;
const canvas = Object.assign(document.createElement('canvas'), { className: 'air' });
canvas.setAttribute('aria-hidden', 'true');
const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'default' });
if (!gl) return;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const { sin, cos, abs, min, max, hypot, exp, sign, PI } = Math;
const clamp = (n, a, b) => min(b, max(a, n)), mix = (a, b, t) => a + (b - a) * t;
const linear = (hex) => [1, 3, 5].map((i) => (parseInt(hex.slice(i, i + 2), 16) / 255) ** 2.2);
const ROOM = linear('#e8eaed');
/* ---- shaders ---- */
const LIGHT = `
const vec3 KEY = normalize(vec3(-.5, .75, .6));
float card(vec2 p, vec2 b, float s) { vec2 d = smoothstep(-s, s, b - abs(p)); return d.x * d.y; }
vec3 room(vec3 d, float soft) {
vec3 c = mix(vec3(.30, .31, .34), vec3(.86, .88, .92), smoothstep(-.7, .6, d.y));
c *= mix(1., .32, smoothstep(.55, .95, abs(d.x)) * smoothstep(.9, .2, abs(d.y)) * (1. - soft));
vec3 r = normalize(cross(vec3(0, 1, 0), KEY)), u = cross(KEY, r); float z = dot(d, KEY);
if (z > 0.) { vec2 m = vec2(dot(d, r), dot(d, u)) / z; c += vec3(5.5, 5.4, 5.2) * card(m, vec2(.46, .30), .03 + soft * .9) * (1. - .55 * soft); }
vec3 k = normalize(vec3(.95, .15, .45)); r = normalize(cross(vec3(0, 1, 0), k)); u = cross(k, r); z = dot(d, k);
if (z > 0.) { vec2 m = vec2(dot(d, r), dot(d, u)) / z; c += 3.2 * card(m, vec2(.07, .75), .03 + soft * .6) * (1. - .6 * soft); }
return c;
}
vec3 show(vec3 c) { float m = max(c.r, max(c.g, c.b)); c /= 1. + max(0., m - .75) * .55; return pow(clamp(c, 0., 1.), vec3(1. / 2.2)); }`;
const PLACE = `
uniform vec2 size; uniform vec3 at; uniform mat3 M; uniform vec3 dent; uniform float puff;
void place(inout vec3 v, inout vec3 n) {
vec2 d = v.xy - dent.xy; float g = dent.z * exp(-dot(d, d) / .11) * smoothstep(-.1, .35, v.z);
n = normalize(n + vec3(-2. * d / .11 * g, 0.) * n.z); v.z -= g;
}
vec4 screen(vec3 v) { vec2 p = at.xy + v.xy * vec2(1, -1) * at.z * (1. + v.z * .07); return vec4(p / size * vec2(2, -2) + vec2(-1, 1), -v.z * .3, 1); }
float grow(vec3 c) { float k = mix(6.4, 4.2, puff); vec3 a = abs(c); return mix(.775, .815, puff) / pow(pow(a.x, k) + pow(a.y, k) + pow(a.z, k), 1. / k); }
vec3 out_(vec3 p) { float k = mix(6.4, 4.2, puff) - 1.; return normalize(sign(p) * pow(abs(p) + 1e-5, vec3(k))); }`;
const skin = [`layout(location=0) in vec3 c;${PLACE} out vec3 P, N, V;
void main() { P = c * grow(c); vec3 v = M * P, n = normalize(M * out_(P)); place(v, n); N = n; V = v; gl_Position = screen(v); }`,
`in vec3 P, N, V; uniform vec3 film; uniform mat3 M; uniform float inner, pass, puff, fade; out vec4 o;${LIGHT}
float welded(vec3 p) { vec3 a = abs(p); float hi = max(a.x, max(a.y, a.z)), lo = min(a.x, min(a.y, a.z)), mi = a.x + a.y + a.z - hi - lo; return smoothstep(.030, .014, (hi - mi) / hi); }
float folds(vec3 p) {
vec3 a = abs(p); float hi = max(a.x, max(a.y, a.z)), lo = min(a.x, min(a.y, a.z)), mi = a.x + a.y + a.z - hi - lo;
float al = a.x == lo ? p.x : a.y == lo ? p.y : p.z, e = (hi - mi) / hi;
float w = sin(al * 33. + 3. * sin(al * 7. + p.x * 2.)) * .55 + sin(al * 57. + p.y * 9.) * .3;
w *= smoothstep(0., .14, (mi - lo) / hi);
return w * exp(-e * 4.6) * smoothstep(1., .5, lo / hi) * mix(.0235, .015, puff) + .0045 * sin(p.x * 6. + p.y * 4.) * sin(p.z * 5. - p.y * 3.);
}
void main() {
vec2 e = vec2(.004, 0); float f = folds(P);
vec3 g = vec3(folds(P + e.xyy) - f, folds(P + e.yxy) - f, folds(P + e.yyx) - f) / e.x;
vec3 n = normalize(N), w = M * g; n = normalize(n - (w - n * dot(w, n)));
if (inner > .5) n = -n;
float c = max(n.z, 0.);
if (pass < .5) { // what the vinyl takes out of the light behind it
vec3 t = pow(film, vec3(min((inner > .5 ? .40 : .36) / max(c, .13), 2.6)));
t *= pow(film, vec3((inner > .5 ? .5 : 1.15) * welded(P)));
o = vec4(pow(mix(vec3(1), t, fade), vec3(1. / 2.2)), 1); return;
}
vec3 r = room(reflect(vec3(0, 0, -1), n), 0.);
float s = inner > .5 ? .035 + .4 * pow(1. - c, 4.) : .035 + .96 * pow(1. - c, 5.);
vec3 l = r * s * (inner > .5 ? film : vec3(1)) + film * .055 * (1. - c) * (1. - inner);
l *= 1. - .75 * welded(P);
o = vec4(show(l) * fade, 1);
}`];
const weld = [`layout(location=0) in vec3 c; layout(location=1) in vec3 d; layout(location=2) in vec3 m;${PLACE} out vec3 N; out float K;
void main() { vec3 P = c * grow(c), q = out_(P); vec3 v = M * (P + q * d.x + (d.z > .5 ? vec3(0) : m * d.y)), n = normalize(M * (d.z > .5 ? m : normalize(m) + q * .3)); place(v, n); N = n; K = d.z; gl_Position = screen(v); }`,
`in vec3 N; in float K; uniform vec3 film; uniform float pass, fade; out vec4 o;${LIGHT}
void main() {
vec3 n = normalize(N); if (n.z < 0.) n = -n;
if (pass < .5) { o = vec4(pow(mix(vec3(1), pow(film, vec3(K > .5 ? .55 : .42)), fade), vec3(1. / 2.2)), 1); return; }
float s = .04 + .5 * pow(1. - n.z, 4.); o = vec4(show(room(reflect(vec3(0, 0, -1), n), .05) * s + mix(film, vec3(1), .45) * (K > .5 ? .02 : .10)) * fade, 1);
}`];
const thing = [`layout(location=0) in vec4 p; layout(location=1) in vec4 n; layout(location=2) in vec4 c; layout(location=3) in vec4 m;
uniform vec2 size; uniform vec3 at; uniform mat3 M; uniform float big; out vec3 N, L, C; out float A; flat out vec3 S;
void main() { L = p.xyz; vec3 v = M * p.xyz * big; N = M * n.xyz; C = pow(c.rgb, vec3(2.2)); A = c.a; S = m.xyz * vec3(1, 1, 255);
vec2 q = at.xy + v.xy * vec2(1, -1) * at.z * (1. + v.z * .07); gl_Position = vec4(q / size * vec2(2, -2) + vec2(-1, 1), -v.z * .3, 1); }`,
`in vec3 N, L, C; in float A; flat in vec3 S; uniform vec3 film; uniform mat3 M; uniform float fade, crisp; out vec4 o;${LIGHT}
void main() {
vec3 n = normalize(N), a = C; float ao = A * A;
if (S.z > .5 && S.z < 1.5) a *= .86 + .14 * sin(L.y * 460.);
if (S.z > 1.5 && S.z < 2.5) { float y = L.y * 230.; n = normalize(n + M * vec3(0, cos(y) * .55 * crisp, 0)); ao *= .80 + .20 * sin(y); }
float d = max(dot(n, KEY), 0.), up = .5 + .5 * n.y;
vec3 light = d * vec3(2.05, 2., 1.9) * smoothstep(.15, .85, A) + mix(vec3(.42, .42, .46), vec3(.95, .98, 1.05), up) * ao;
vec3 e = room(reflect(vec3(0, 0, -1), n), S.x); float f = .04 + .5 * pow(1. - max(n.z, 0.), 5.) * (1. - S.x);
vec3 c = mix(a * light + e * f * ao * (1. - S.x * .6), a * e * (.35 + .65 * ao) + a * light * .12, S.y);
c /= pow(film, vec3(.30));
o = vec4(show(c), 1.) * fade;
}`];
const quad = `out vec2 u; uniform vec2 size; uniform vec4 box; void main() { u = vec2(gl_VertexID & 1, gl_VertexID >> 1); vec2 p = box.xy + u * box.zw; gl_Position = vec4(p / size * vec2(2, -2) + vec2(-1, 1), 0, 1); }`;
const wall = [quad, `in vec2 u; uniform vec3 film; out vec4 o; void main() { vec3 c = film * mix(1.035, .955, u.y); float g = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584)))); o = vec4(pow(c, vec3(1. / 2.2)) + (g - .5) / 255., 1); }`];
const glow = [quad, `in vec2 u; uniform vec3 film; uniform float fade; out vec4 o; void main() { vec2 p = (u - .5) * 4.6; float d = dot(p, p); float g = fract(52.98 * fract(dot(gl_FragCoord.xy, vec2(.0671, .00584))));
vec3 t = mix(vec3(1), pow(film, vec3(.62)) * .82, fade * exp(-d * .82) * smoothstep(5.29, 3., d)); o = vec4(pow(t, vec3(1. / 2.2)) + (g - .5) / 255., 1); }`];
const sign_ = [quad, `in vec2 u; uniform sampler2D A; uniform float fade; out vec4 o; void main() { o = texture(A, u) * fade; }`];
const program = ([v, f]) => {
const p = gl.createProgram();
for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) {
const x = gl.createShader(t);
gl.shaderSource(x, '#version 300 es\nprecision highp float;\n' + s);
gl.compileShader(x);
gl.attachShader(p, x);
}
gl.linkProgram(p);
if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
if (!gl.isContextLost()) console.error(gl.getAttachedShaders(p).map((x) => gl.getShaderInfoLog(x)).join(''), gl.getProgramInfoLog(p));
throw Error('No program');
}
const u = { p };
for (let i = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i--; ) { const { name } = gl.getActiveUniform(p, i); u[name] = gl.getUniformLocation(p, name); }
return u;
};
/* ---- shapes made here: the skin, its seams, a valve ---- */
const shapes = () => {
const v = [], t = [], N = 26;
for (let a = 0; a < 3; a++) for (const s of [-1, 1]) {
const at = v.length / 3;
for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) {
const p = [0, 0, 0], q = (k) => Math.tan(((k / N) * 2 - 1) * PI / 4);
p[a] = s; p[(a + 1) % 3] = q(i); p[(a + 2) % 3] = q(j) * s;
v.push(...p);
if (i < N && j < N) { const k = at + i * (N + 1) + j; t.push(k, k + N + 1, k + 1, k + 1, k + N + 1, k + N + 2); }
}
}
const w = [], x = [], S = 72;
for (let a = 0; a < 3; a++) for (const s of [-1, 1]) for (const r of [-1, 1]) {
const at = w.length / 9, m = [0, 0, 0];
m[(a + 1) % 3] = s; m[(a + 2) % 3] = -r;
for (let i = 0; i <= S; i++) {
const c = [0, 0, 0], k = i / S * 2 - 1, wave = sin(i * 1.13 + a * 2 + s) * 0.6 + sin(i * 0.57 + r) * 0.4, ends = min(1, (1 - abs(k)) * 9);
c[a] = k; c[(a + 1) % 3] = s; c[(a + 2) % 3] = r;
w.push(...c, -0.004, 0, 0, ...m, ...c, 0.046 + 0.007 * wave * ends, 0.010 * wave * ends, 0, ...m);
if (i < S) { const q = at + i * 2; x.push(q, q + 1, q + 2, q + 2, q + 1, q + 3); }
}
}
const frill = x.length, at = w.length / 9, ring = 28, rows = [[0.15, 0.002], [0.145, 0.014], [0.066, 0.016], [0.056, 0.03], [0.05, 0.085], [0.066, 0.095], [0.066, 0.115], [0.05, 0.125], [0, 0.125]];
rows.forEach(([r, h], i) => {
for (let j = 0; j <= ring; j++) {
const a = j / ring * 2 * PI, [r2, h2] = rows[min(i + 1, rows.length - 1)], [r1, h1] = rows[max(i - 1, 0)], n = [r1 - r2, h2 - h1], l = hypot(...n) || 1;
w.push(1, -0.42 + r * cos(a) * 1.18, 0.40 + r * sin(a) * 1.18, h, 0, 1, n[0] / l, n[1] / l * cos(a), n[1] / l * sin(a));
if (i < rows.length - 1 && j < ring) { const q = at + i * (ring + 1) + j; x.push(q, q + ring + 1, q + 1, q + 1, q + ring + 1, q + ring + 2); }
}
});
return [[v, t, [[0, 3, 0]], 12], [w, x.slice(0, frill), [[0, 3, 0], [1, 3, 12], [2, 3, 24]], 36], [w, x.slice(frill), [[0, 3, 0], [1, 3, 12], [2, 3, 24]], 36]];
};
const store = (data, index, layout, stride) => {
const a = gl.createVertexArray();
gl.bindVertexArray(a);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
for (const [i, n, at, type, whole] of layout) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, type || gl.FLOAT, !!whole, stride, at); }
gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, index, gl.STATIC_DRAW);
return { a, n: index.length };
};
/* ---- the cubes ---- */
const REST = [-0.62, 0.44];
const cubes = [...document.querySelectorAll('.item')].map((item, i) => ({
i, item, id: item.hash.slice(1), hold: item.querySelector('.hold'), card: document.getElementById(item.hash.slice(1)),
film: linear(getComputedStyle(item).getPropertyValue('--film').trim()).map((c) => max(c, 0.05)),
home: [0, 0, 1], x: 0, y: 0, r: 1, vx: 0, vy: 0, vr: 0,
yaw: REST[0], pitch: REST[1], roll: 0, wy: 0, wp: 0,
qx: 0, qy: 0, qu: 0, qv: 0, puff: 0, vp: 0, dent: [0, 0, 0], vd: 0, near: 0, moved: 0, phase: i * 2.4,
}));
const from = document.querySelector('.item[href="#skills"]');
const extras = [...document.querySelectorAll('.card')].filter((card) => !cubes.some((c) => c.card === card)).map((card) => ({
i: -1, id: card.id, card, item: null,
film: linear(card.style.getPropertyValue('--film').trim()),
}));
let P, skinMesh, seams, valve, things, name, W = 0, H = 0, dpr = 1, coarse = 1, open = null, wash = ROOM.slice(), shown = 1, ready = false;
let list = false, dead = false;
const more = () => { if (open) { const w = open.card.querySelector('.words'); w.classList.toggle('long', w.scrollHeight - w.clientHeight - w.scrollTop > 4); } };
const fit = () => {
for (const c of cubes) c.item.style.transform = 'none';
body.classList.remove('fits');
if (open) {
const w = open.card.querySelector('.words'), s = open.card.style, over = () => w.scrollHeight > w.clientHeight + 1 || root.scrollHeight > innerHeight;
let t = Math.round(clamp(innerHeight / 900, 1, 1.24) * 100) / 100;
s.setProperty('--t', t);
while (over() && t > 0.7) s.setProperty('--t', t = Math.round((t - 0.04) * 100) / 100);
const long = over();
if (long) s.setProperty('--t', 0.9);
long ? w.setAttribute('tabindex', '0') : w.removeAttribute('tabindex');
more();
}
body.classList.toggle('fits', root.scrollHeight <= innerHeight);
};
const measure = () => {
if (list) return;
fit();
W = root.clientWidth; H = max(innerHeight, body.offsetHeight);
dpr = min(devicePixelRatio || 1, 2) * coarse;
const w = Math.round(W * dpr), h = Math.round(H * dpr);
if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
for (const c of cubes) {
const was = c.item.style.transform;
c.item.style.transform = 'none';
const b = (c === open ? c.card.querySelector('.show') : c.hold).getBoundingClientRect();
c.item.style.transform = was;
c.home = [b.left + b.width / 2, b.top + scrollY + b.height / 2, c === open ? min(b.width * 0.40, b.height * 0.42, 330) : b.width * 0.44];
}
if (ready) lettering();
wake();
};
const lettering = () => {
if (open || list) return;
const h1 = document.querySelector('h1'), css = getComputedStyle(h1), b = h1.getBoundingClientRect(), pad = 20;
const same = [css.fontWeight, css.fontSize, css.fontFamily, dpr, b.width, b.height, ...[...h1.children].flatMap((s) => { const r = s.getBoundingClientRect(); return [r.left - b.left, r.top - b.top]; })].join();
const box = [b.left - pad, b.top + scrollY - pad];
if (name?.same === same) { [name.box[0], name.box[1]] = box; return; }
const c = document.createElement('canvas'), k = dpr;
c.width = Math.ceil(min(b.width + pad * 2, W + pad * 2) * k); c.height = Math.ceil((b.height + pad * 2) * k);
const g = c.getContext('2d');
g.scale(k, k);
g.font = `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`;
g.fillStyle = '#14171c';
for (const s of h1.children) {
const r = s.getBoundingClientRect(), m = g.measureText(s.textContent), up = m.fontBoundingBoxAscent, down = m.fontBoundingBoxDescent;
g.fillText(s.textContent, r.left + (r.width - m.width) / 2 - b.left + pad, r.top - b.top + pad + (r.height - up - down) / 2 + up);
}
if (!name) name = { t: gl.createTexture() };
gl.bindTexture(gl.TEXTURE_2D, name.t);
gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
for (const [a, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, v);
name.box = [...box, c.width / k, c.height / k];
name.same = same;
};
/* ---- motion ---- */
const hand = { x: -1e4, y: -1e4, on: false, held: null, turn: false, far: 0, id: -1, px: 0, py: 0, t: 0, vx: 0, vy: 0 };
let quiet = 0, last = 0, frame = 0, stirred = 0, calm = 1, slow = 0, count = 0;
const wake = () => { stirred = performance.now(); if (!frame && ready && !list && !document.hidden) { last = 0; frame = requestAnimationFrame(tick); } };
const spring = (x, v, to, k, c, h) => { v += (-k * (x - to) - c * v) * h; return [x + v * h, v]; };
const move = (c, h, now) => {
const held = hand.held === c && !hand.turn, big = c === open;
c.rest = mix(c.rest ?? 0, c.near ? 1 : 0, 1 - exp(-h * 7));
const float = still.matches ? 0 : calm * (open ? (big ? 0.22 : 0) : 1 - c.rest);
const wide = clamp(c.home[2] / 90, 0.25, 1.3);
let tx = c.home[0] + sin(now * 0.00050 + c.phase) * 9 * float * wide, ty = c.home[1] + cos(now * 0.00063 + c.phase * 1.7) * 10 * float * wide;
const ox = c.vx, oy = c.vy;
if (held) { tx = hand.x - hand.ox; ty = hand.y + scrollY - hand.oy; }
const k = held ? 420 : c.free > 0 ? 34 : 120, d = held ? 34 : c.free > 0 ? 5.6 : 20;
c.free = max(0, (c.free || 0) - h);
[c.x, c.vx] = spring(c.x, c.vx, tx, k, d, h);
[c.y, c.vy] = spring(c.y, c.vy, ty, k, d, h);
[c.r, c.vr] = spring(c.r, c.vr, c.home[2] * (1 + 0.05 * c.near * (open ? 1.6 : 1)), 120, 16, h);
const ax = (c.vx - ox) / h / 9000, ay = (c.vy - oy) / h / 9000;
[c.qx, c.qu] = spring(c.qx, c.qu, clamp(c.vx / 5200 - ax * 0.35, -0.2, 0.2), 330, 8, h);
[c.qy, c.qv] = spring(c.qy, c.qv, clamp(c.vy / 5200 - ay * 0.35, -0.2, 0.2), 330, 8, h);
[c.puff, c.vp] = spring(c.puff, c.vp, big ? 0.35 : c.near * 0.8, 190, 9, h);
[c.dent[2], c.vd] = spring(c.dent[2], c.vd, hand.held === c && !still.matches ? 0.30 : 0, 260, hand.held === c ? 26 : 8, h);
const lx = hand.on && !open ? clamp((hand.x - c.x) / 700, -0.5, 0.5) : 0, ly = hand.on && !open ? clamp((hand.y + scrollY - c.y) / 700, -0.4, 0.4) : 0;
if (!(hand.held === c && hand.turn)) {
const ry = REST[0] + (big ? 0.12 : 0) + lx * 0.8 + sin(now * 0.00041 + c.phase * 2) * 0.10 * float, rp = REST[1] - (big ? 0.10 : 0) + ly * 0.6 + cos(now * 0.00037 + c.phase) * 0.06 * float;
const near = ry + Math.round((c.yaw - ry) / (2 * PI)) * 2 * PI, loose = c.spin > 0;
c.spin = max(0, (c.spin || 0) - h);
c.wy += c.vx * 0.012 * h * (held ? 1.2 : 0.5); c.wp += c.vy * 0.008 * h * (held ? 1.2 : 0.5);
[c.yaw, c.wy] = spring(c.yaw, c.wy, near, loose ? 0 : 16, loose ? 1.1 : 5.2, h);
[c.pitch, c.wp] = spring(c.pitch, c.wp, rp, loose ? 6 : 16, 5.2, h);
}
c.roll = mix(c.roll, clamp(c.vx / 3600, -0.3, 0.3), 1 - exp(-h * 9));
};
const bump = () => {
for (let i = 0; i < cubes.length; i++) for (let j = i + 1; j < cubes.length; j++) {
const a = cubes[i], b = cubes[j];
if (a === open || b === open) continue;
const x = b.x - a.x, y = b.y - a.y, d = hypot(x, y) || 1, gap = (a.r + b.r) * 0.96 - d;
if (gap <= 0) continue;
const nx = x / d, ny = y / d, push = min(gap, 40) * 1.5 + max(0, (a.vx - b.vx) * nx + (a.vy - b.vy) * ny) * 0.5;
if (a !== hand.held) { a.vx -= nx * push; a.vy -= ny * push; a.free = 0.5; }
if (b !== hand.held) { b.vx += nx * push; b.vy += ny * push; b.free = 0.5; }
}
};
const step = (seconds, now) => {
let hot = null;
if (hand.on && !hand.held && !hand.touch) hot = cubes.find((c) => hypot(hand.x - c.x, hand.y + scrollY - c.y) < c.r * 0.98) || null;
const focus = document.activeElement?.matches?.('.item:focus-visible') ? cubes.find((c) => c.item === document.activeElement) : null;
for (const c of cubes) c.near = c === hot || c === hand.held || c === focus ? 1 : 0;
for (let left = min(seconds, 0.1); left > 1e-6; left -= 1 / 240) { const h = min(left, 1 / 240); for (const c of cubes) move(c, h, now); quiet -= h; if (!open && quiet <= 0) bump(); }
const to = open ? open.film.map((v, i) => mix(ROOM[i], v, 0.46) * 0.96 + 0.04) : ROOM, t = still.matches ? 1 : 1 - exp(-seconds * 6);
wash = wash.map((v, i) => mix(v, to[i], t));
shown = mix(shown, open ? 0 : 1, still.matches ? 1 : 1 - exp(-seconds * (open ? 20 : 7)));
};
const settle = () => {
for (const c of cubes) { [c.x, c.y, c.r] = c.home; c.vx = c.vy = c.vr = c.qx = c.qy = c.qu = c.qv = c.wy = c.wp = c.vp = c.vd = c.roll = 0; c.free = c.spin = 0; c.dent[2] = 0; const big = c === open; c.puff = big ? 0.35 : 0; c.yaw = REST[0] + (big ? 0.12 : 0); c.pitch = REST[1] - (big ? 0.10 : 0); }
wash = open ? open.film.map((v, i) => mix(ROOM[i], v, 0.46) * 0.96 + 0.04) : ROOM.slice();
shown = open ? 0 : 1;
};
/* ---- drawing ---- */
const turn = (y, p, r) => {
const a = cos(y), b = sin(y), c = cos(p), d = sin(p), e = cos(r), f = sin(r);
const m = [a, d * b, -c * b, 0, c, d, b, -d * a, c * a];
for (let i = 0; i < 9; i += 3) [m[i], m[i + 1]] = [e * m[i] + f * m[i + 1], e * m[i + 1] - f * m[i]];
return m;
};
const squash = (m, x, y) => {
const q = min(hypot(x, y), 0.15), nx = q ? x / hypot(x, y) : 1, ny = q ? -y / hypot(x, y) : 0, a = 1 + q, b = 1 - q * 0.45, o = m.slice();
for (let i = 0; i < 9; i += 3) { const l = m[i] * nx + m[i + 1] * ny, t = -m[i] * ny + m[i + 1] * nx; o[i] = l * a * nx - t * b * ny; o[i + 1] = l * a * ny + t * b * nx; o[i + 2] = m[i + 2] * b; }
return o;
};
const use = (p, c) => {
gl.useProgram(p.p);
gl.uniform2f(p.size, W, H);
if (!c) return;
gl.uniform3f(p.at, c.x, c.y, c.r);
gl.uniform3f(p.film, ...c.film);
gl.uniform1f(p.fade, 1);
if (p.puff) gl.uniform1f(p.puff, clamp(c.puff, -0.4, 1.4));
if (p.dent) gl.uniform3f(p.dent, ...c.dent);
};
const elements = (m) => { gl.bindVertexArray(m.a); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); };
const TINT = () => gl.blendFunc(gl.DST_COLOR, gl.ZERO), SCREEN = () => gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_COLOR), OVER = () => gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
const shadow = (c) => {
TINT(); use(P.glow);
const s = c.r * 4.6;
gl.uniform4f(P.glow.box, c.x + c.r * 0.46 - s / 2, c.y + c.r * 0.6 - s / 2, s, s); gl.uniform3f(P.glow.film, ...c.film); gl.uniform1f(P.glow.fade, clamp(c.r / 110, 0.6, 0.8)); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
};
const vinyl = (c) => {
gl.enable(gl.CULL_FACE);
const M = squash(turn(c.yaw, c.pitch, c.roll), c.qx, c.qy);
gl.clear(gl.DEPTH_BUFFER_BIT);
const film = (p, m, inner) => {
use(p, c); gl.uniformMatrix3fv(p.M, false, M); if (p.inner) gl.uniform1f(p.inner, inner);
TINT(); gl.uniform1f(p.pass, 0); elements(m);
SCREEN(); gl.uniform1f(p.pass, 1); elements(m);
};
gl.disable(gl.DEPTH_TEST); gl.cullFace(gl.FRONT); film(P.skin, skinMesh, 1);
const p = P.thing;
gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.cullFace(gl.BACK); OVER(); use(p, c);
gl.uniformMatrix3fv(p.M, false, turn(c.yaw + 0.26 - c.wy * 0.05, c.pitch - 0.08 - c.wp * 0.05, c.roll * 1.8));
gl.uniform1f(p.big, 0.80); gl.uniform1f(p.crisp, clamp(c.r * dpr / 150, 0, 1));
elements(things[c.i]);
gl.depthMask(false); gl.disable(gl.CULL_FACE); film(P.weld, seams, 0);
gl.disable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); film(P.skin, skinMesh, 0);
film(P.weld, valve, 0);
gl.depthMask(true);
};
const pictures = () => {
const side = 116, px = side * min(devicePixelRatio || 1, 2), keep = [W, H];
let across = Math.floor(canvas.width / px);
if (across * Math.floor(canvas.height / px) < cubes.length) { across = cubes.length; canvas.width = px * across; canvas.height = px; }
const place = (i) => [(i % across) * px, Math.floor(i / across) * px];
W = H = side;
gl.clearColor(232 / 255, 234 / 255, 237 / 255, 1); gl.clear(gl.COLOR_BUFFER_BIT);
gl.enable(gl.SCISSOR_TEST);
cubes.forEach((c, i) => {
const [x, y] = place(i);
gl.viewport(x, y, px, px); gl.scissor(x, y, px, px);
gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.enable(gl.BLEND); gl.bindVertexArray(null);
vinyl({ ...c, x: side * 0.46, y: side * 0.46, r: side * 0.36, yaw: REST[0], pitch: REST[1], roll: 0, qx: 0, qy: 0, wy: 0, wp: 0, puff: 0.2, dent: [0, 0, 0] }); // The glow is wider than the picture and would be cut off.
});
gl.disable(gl.SCISSOR_TEST);
cubes.forEach((c, i) => {
const at = c.card.querySelector('.show'), to = at.querySelector('.still') || at.appendChild(Object.assign(document.createElement('canvas'), { className: 'still' }));
const [x, y] = place(i);
to.width = to.height = px;
to.getContext('2d').drawImage(canvas, x, canvas.height - y - px, px, px, 0, 0, px, px);
});
[W, H] = keep;
};
const draw = () => {
if (!ready || list) return;
gl.viewport(0, 0, canvas.width, canvas.height);
gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE); gl.disable(gl.BLEND);
gl.bindVertexArray(null);
use(P.wall); gl.uniform4f(P.wall.box, 0, 0, W, H); gl.uniform3f(P.wall.film, ...wash); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
gl.enable(gl.BLEND);
if (name && shown > 0.004) { OVER(); use(P.sign); gl.bindTexture(gl.TEXTURE_2D, name.t); gl.uniform1f(P.sign.fade, shown); gl.uniform4f(P.sign.box, name.box[0], name.box[1], name.box[2], name.box[3]); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
const seen = cubes.filter((c) => c.r > 1 && c.y > -c.r * 2 && c.y < H + c.r * 2).sort((a, b) => (a === hand.held) - (b === hand.held) || (a === open) - (b === open) || a.r - b.r);
seen.forEach(shadow);
seen.forEach(vinyl);
for (const c of cubes) {
const x = c === open ? 0 : c.x - c.home[0], y = c === open ? 0 : c.y - c.home[1] + (c.r - c.home[2]) * 1.1;
const o = quiet > 0 && c !== open ? clamp(1.35 - hypot(x, y) / 60, 0, 1) : 1;
if (c.o !== o) c.item.style.opacity = c.o = o;
c.item.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;
}
};
let busy = false, stiller = still.matches;
const tick = (now) => {
frame = 0;
if (!busy && !hand.held && last && now - last < 12) { frame = requestAnimationFrame(tick); return; }
const gap = last ? now - last : 16;
last = now;
calm = clamp(calm + (now - stirred > 15000 ? -gap / 3000 : gap / 1200), 0, 1);
if (still.matches && !stiller && !hand.held) settle();
stiller = still.matches;
step(gap / 1000, now);
draw();
if (gap < 200) { slow = mix(slow, gap, 0.06); if (++count > 50 && slow > 24 && coarse > 0.5) { coarse *= 0.8; count = 0; slow = 16; measure(); } }
const moving = cubes.some((c) => abs(c.vx) + abs(c.vy) + abs(c.vr) > 0.4 || abs(c.wy) + abs(c.wp) > 0.004 || abs(c.qu) + abs(c.qv) > 0.004 || abs(c.vp) > 0.004 || abs(c.vd) > 0.004) || abs(shown - (open ? 0 : 1)) > 0.004;
busy = moving;
if ((!still.matches && calm > 0) || moving || hand.held) frame ||= requestAnimationFrame(tick);
};
/* ---- the address says what is showing ---- */
const hush = (on) => document.documentElement.classList.toggle('quiet', on);
hush(true);
addEventListener('keydown', (e) => { if (e.key === 'Tab' && !e.metaKey && !e.ctrlKey) hush(false); }, true);
addEventListener('pointerdown', () => hush(true), true);
const h1 = document.querySelector('h1'), view = document.querySelector('.view'), house = document.querySelector('.house');
const all = document.getElementById('overview'), entries = [...cubes, ...extras];
const here = () => { const id = location.hash.slice(1); try { return decodeURIComponent(id); } catch { return id; } };
const find = () => {
const path = here().split('/'), listed = path[0] === 'overview';
const [id, part] = listed ? path.slice(1) : path;
const next = entries.find((c) => c.id === id) || null, place = id ? document.getElementById(id) : null;
const deep = part === 'more' && !!next?.card.querySelector('.more');
if (next && !listed) return { next, deep, list: false };
return { next: null, list: listed || !!place?.matches('.part'), at: listed ? next?.card : place?.matches('.part') ? place : null, deep: deep && next.card };
};
const seats = new Map();
let key = 0;
const arrive = () => {
key = history.state?.key;
if (key) return seats.get(key) ?? history.state.top ?? null;
history.replaceState({ key: key = performance.timeOrigin + performance.now() }, '');
return null;
};
const colour = (film) => film.map((v, i) => mix(ROOM[i], v, 0.46) * 0.96 + 0.04);
const go = (jump) => {
if (dead) return;
const to = find(), was = open, before = list, seat = arrive(), { next } = to;
if (to.list) return summary(to, before, seat, jump);
const { deep } = to, turned = deep !== !!was?.card.matches('.deep');
if (next === was && !before && !turned && !jump) return;
const same = next && next === was && !jump, top = scrollY;
if (!same) quiet = next || was ? 1.1 : 0;
set(next, false, deep && next.card);
canvas.style.display = '';
scrollTo({ top: 0, behavior: 'instant' });
if (!before) for (const c of cubes) c.y -= top - scrollY;
if (open && !same) open.card.querySelector('.words').scrollTop = 0;
measure();
if (jump || before || still.matches) settle();
else if (open && open.i >= 0) { open.vp += same ? 3 : 6; open.wy += same ? (deep ? 3 : -3) : 4; }
if (open) (same && !deep ? open.card.querySelector('.go') : open.card.querySelector(deep ? 'h4' : 'h3')).focus({ preventScroll: true });
else if (!jump) (before ? view : was && (was.item || from))?.focus({ preventScroll: true });
draw();
wake();
};
const set = (next, listed, deep) => {
open = next; list = listed;
hand.held = null;
for (const c of entries) {
c.card.classList.toggle('deep', c.card === deep); c.card.classList.toggle('on', c === open);
c === open ? c.item?.setAttribute('aria-current', 'true') : c.item?.removeAttribute('aria-current'); c.free = c.spin = 0;
}
for (const part of document.querySelectorAll('.part')) part.classList.toggle('has', !!open && part.contains(open.card));
body.classList.toggle('list', list); body.classList.toggle('cubes', !list); body.classList.toggle('open', !!open);
const paint = open ? `rgb(${colour(open.film).map((v) => Math.round(255 * v ** (1 / 2.2))).join(',')})` : '';
root.style.background = paint;
document.querySelector('meta[name="theme-color"]').content = paint || '#ebedf0';
view.innerHTML = list ? 'Back to bubbles' : '<span><span class="wide">Work </span>summary</span>'; view.setAttribute('href', list ? '#all' : '#overview');
if (open) subject(open.card);
else if (!list) subject(null);
};
const cv = () => { for (const a of document.querySelectorAll('a[href^="resume.html"]')) a.setAttribute('href', 'resume.html#text' + (here() && here() !== 'all' ? '/' + here() : '')); };
addEventListener('hashchange', cv);
const subject = (place) => {
document.title = (place ? place.querySelector('h2, h3').textContent : list ? 'Work summary' : 'Résumé') + ', Rasheed Alhaddad';
const twin = place?.dataset.house;
house.setAttribute('href', './' + (twin ? '#' + twin : ''));
cv();
};
const gauge = () => root.style.setProperty('--bar', document.querySelector('.bar').offsetHeight + 'px');
let bound = null;
const glide = (at, smooth) => {
bound = smooth ? at : null;
if (!smooth) return at.scrollIntoView({ behavior: 'instant' });
requestAnimationFrame(() => { if (bound !== at || !list) return; bound = null; at.scrollIntoView({ behavior: 'smooth' }); });
};
const summary = ({ at, deep }, before, seat, jump) => {
const shut = before && all.querySelector('.deep'), turned = deep ? !deep.matches('.deep') : !!shut;
const hold = turned && (deep || shut), y = hold && hold.getBoundingClientRect().top;
set(null, true, deep);
subject(at);
gauge();
if (!before) {
cancelAnimationFrame(frame); frame = 0; canvas.style.display = 'none';
if (ready) pictures();
} else if (hold) scrollBy({ top: hold.getBoundingClientRect().top - y, behavior: 'instant' });
const back = seat !== null, smooth = before && !back && !still.matches, moved = !(hold && at === hold && before);
const aim = !at ? h1 : deep ? deep.querySelector('h4') : shut === at ? at.querySelector('.go') : at.querySelector('h2, h3');
if (at || !jump) aim.focus({ preventScroll: true });
bound = null;
if (back) scrollTo({ top: seat, behavior: 'instant' });
else if (!at) scrollTo({ top: 0, behavior: 'instant' });
else if (moved) glide(at, smooth);
if (!moved) aim.scrollIntoView({ block: 'nearest', behavior: 'instant' });
};
let touched = false, landing = null;
const land = () => {
if (touched || dead || !location.hash) return;
const { at, next, deep } = find();
if (list) { if (landing !== null) scrollTo({ top: landing, behavior: 'instant' }); else at?.scrollIntoView({ behavior: 'instant' }); }
const aim = (deep === true ? next.card : deep || at || open?.card)?.querySelector(deep ? 'h4' : 'h2, h3');
aim?.focus({ preventScroll: true });
};
const goTo = (id) => {
if (here() === id) return;
touched = true;
history.pushState(null, '', id ? '#' + id : location.pathname + location.search);
go();
};
const inList = (a) => {
const id = a.hash.slice(1), to = id === 'all' ? '' : entries.some((c) => c.id === id.split('/')[0]) ? 'overview/' + id : id;
if (here() !== to) return goTo(to);
const { at } = find();
if (at) glide(at, !still.matches);
at?.querySelector('h2, h3').focus({ preventScroll: true });
};
const slack = () => (hand.touch ? 12 : 6);
const listen = () => {
history.scrollRestoration = 'manual';
addEventListener('popstate', () => { touched = true; go(); });
addEventListener('pagehide', () => { if (list) history.replaceState({ key, top: scrollY }, ''); });
document.addEventListener('click', (e) => {
if (dead) return;
const a = e.target.closest('a[href^="#"]');
if (a) { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); if (list) inList(a); else if (!(a.matches('.item') && hand.far > slack() && e.detail)) goTo(a.hash === '#all' || a.matches('.item') && a.getAttribute('aria-current') ? '' : a.hash.slice(1)); return; }
if (open && hand.far <= slack() && !e.target.closest('.words, .head, .bar, .show') && !String(getSelection())) goTo('');
});
addEventListener('keydown', (e) => {
if (dead || e.metaKey || e.ctrlKey || e.altKey || !(open || list)) return;
if (list) { if (e.key === 'Escape') goTo(''); return; }
if (e.key === 'Escape') goTo(open.card.matches('.deep') ? open.id : '');
const words = open?.card.querySelector('.words'), far = { PageDown: 0.85, PageUp: -0.85, ' ': e.shiftKey ? -0.85 : 0.85, ArrowDown: 0.12, ArrowUp: -0.12, Home: -99, End: 99 }[e.key];
if (far && words && !words.contains(e.target) && !(e.key === ' ' && e.target.closest('button'))) { e.preventDefault(); words.scrollBy({ top: far * words.clientHeight, behavior: abs(far) > 0.5 && !still.matches ? 'smooth' : 'instant' }); }
const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
if (by) { e.preventDefault(); goTo(cubes[(open.i + (open.i < 0 && by < 0 ? 0 : by) + cubes.length) % cubes.length].id); }
});
addEventListener('wheel', (e) => { if (open && !e.ctrlKey && !e.target.closest('.words')) open.card.querySelector('.words').scrollTop += e.deltaY * (e.deltaMode ? 20 : 1); }, { passive: true });
addEventListener('dragstart', (e) => { if (e.target.closest?.('.item')) e.preventDefault(); });
addEventListener('pointerdown', (e) => {
if (e.button || !e.isPrimary) return;
hand.far = 0;
if (document.activeElement?.matches('.item')) document.activeElement.blur();
const item = e.target.closest('.item'), c = item ? cubes.find((c) => c.item === item) : e.target.closest('.show') && open?.i >= 0 ? open : null;
Object.assign(hand, { x: e.clientX, y: e.clientY, on: true, touch: e.pointerType === 'touch' });
if (!c) return;
if (hypot(hand.x - c.x, hand.y + scrollY - c.y) > c.r * 1.15 && c === open) return;
Object.assign(hand, { held: c, turn: c === open, id: e.pointerId, px: e.clientX, py: e.clientY, t: e.timeStamp, vx: 0, vy: 0, ox: e.clientX - c.x, oy: e.clientY + scrollY - c.y, sx: e.clientX, sy: e.clientY });
c.dent[0] = clamp((e.clientX - c.x) / c.r, -0.8, 0.8); c.dent[1] = clamp(-(e.clientY + scrollY - c.y) / c.r, -0.8, 0.8);
wake();
});
addEventListener('pointermove', (e) => {
if (!e.isPrimary) return;
Object.assign(hand, { x: e.clientX, y: e.clientY, on: true, touch: e.pointerType === 'touch' });
if (hand.held && !e.buttons) drop(e);
const c = hand.held;
if (c && e.pointerId === hand.id) {
const dx = e.clientX - hand.px, dy = e.clientY - hand.py, dt = max(1, e.timeStamp - hand.t) / 1000;
hand.far = max(hand.far, hypot(e.clientX - hand.sx, e.clientY - hand.sy));
hand.vx = mix(hand.vx, dx / dt, 0.4); hand.vy = mix(hand.vy, dy / dt, 0.4);
if (hand.turn) { c.yaw += dx * 0.009; c.pitch = clamp(c.pitch + dy * 0.007, -1.2, 1.3); c.wy = hand.vx * 0.009; c.wp = hand.vy * 0.007; }
hand.px = e.clientX; hand.py = e.clientY; hand.t = e.timeStamp;
}
wake();
}, { passive: true });
const drop = (e) => {
const c = hand.held;
if (!c || (e.pointerId !== undefined && e.pointerId !== hand.id)) return;
hand.held = null;
if (e.timeStamp - hand.t > 90) hand.vx = hand.vy = 0;
if (hand.turn) { c.wy = clamp(hand.vx * 0.009, -14, 14); c.wp = clamp(hand.vy * 0.007, -5, 5); c.spin = abs(c.wy) > 1.5 ? 1.6 : 0.25; }
else if (hand.far > slack()) { const v = hypot(hand.vx, hand.vy), s = min(1, 2600 / (v || 1)); c.vx = hand.vx * s; c.vy = hand.vy * s; c.free = 1.3; }
if (hand.touch) hand.on = false;
wake();
};
addEventListener('pointerup', drop);
addEventListener('pointercancel', (e) => { if (hand.held && e.pointerId === hand.id) { hand.vx = hand.vy = 0; hand.far = 0; drop(e); } });
document.addEventListener('pointerleave', () => { hand.on = false; });
addEventListener('blur', () => { hand.on = false; drop({ timeStamp: 1e12 }); });
addEventListener('scroll', () => { if (list) seats.set(key, scrollY); else wake(); }, { passive: true });
document.addEventListener('scroll', more, { capture: true, passive: true });
addEventListener('focusin', wake);
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
let w = innerWidth, h = innerHeight, ratio = devicePixelRatio;
const size = () => { if (w === innerWidth && h === innerHeight && ratio === devicePixelRatio) return; w = innerWidth; h = innerHeight; ratio = devicePixelRatio; if (dead || list) return; measure(); settle(); draw(); };
addEventListener('resize', size);
new ResizeObserver(() => { if (!dead) measure(); }).observe(document.querySelector('main'));
new ResizeObserver(gauge).observe(document.querySelector('.bar'));
still.addEventListener('change', wake);
};
const unfold = async (data) => {
const head = new DataView(data), n = head.getUint32(0, true), sizes = Array.from({ length: n }, (_, i) => [head.getUint32(4 + i * 8, true), head.getUint32(8 + i * 8, true)]);
const from = new Uint8Array(data);
let at = 4 + n * 8;
const pair = (count, i) => { const z = from[at + i] | (from[at + count + i] << 8); return (z >>> 1) ^ -(z & 1); };
const models = [];
let began = performance.now();
for (const [k, m] of sizes) {
const corners = new Uint8Array(k * 20), place = new Int16Array(corners.buffer), order = new Uint16Array(m), sides = m / 3;
for (let c = 0; c < 3; c++, at += 2 * k) for (let i = 0, was = 0; i < k; i++) place[i * 10 + c] = was += pair(k, i);
for (const c of [8, 9, 10, 12, 13, 14, 16, 17, 18]) for (let i = 0, was = 0; i < k; i++) corners[i * 20 + c] = was += from[at++];
for (let i = 0; i < k; i++) corners[i * 20 + 15] = from[at++];
for (let i = 0, was = 0; i < sides; i++) order[i * 3] = was += pair(sides, i);
at += 2 * sides;
for (let c = 1; c < 3; c++, at += 2 * sides) for (let i = 0; i < sides; i++) order[i * 3 + c] = order[i * 3] + pair(sides, i);
models.push([corners, order]);
if (performance.now() - began > 8) { await new Promise((r) => setTimeout(r)); began = performance.now(); }
}
return models;
};
const build = (models) => {
P = Object.fromEntries(Object.entries({ skin, weld, thing, wall, glow, sign: sign_ }).map(([k, v]) => [k, program(v)]));
const [a, b, v0] = shapes();
skinMesh = store(new Float32Array(a[0]), new Uint16Array(a[1]), a[2], a[3]);
seams = store(new Float32Array(b[0]), new Uint16Array(b[1]), b[2], b[3]);
valve = store(new Float32Array(v0[0]), new Uint16Array(v0[1]), v0[2], v0[3]);
things = models.map(([corners, order]) => store(corners, order, [[0, 4, 0, gl.SHORT, true], [1, 4, 8, gl.BYTE, true], [2, 4, 12, gl.UNSIGNED_BYTE, true], [3, 4, 16, gl.UNSIGNED_BYTE, true]], 20));
name = null;
};
const start = async () => {
body.prepend(canvas);
landing = history.state?.top ?? null;
go(true);
listen();
addEventListener('load', () => { setTimeout(land); setTimeout(() => { if (document.activeElement === body) land(); }, 150); });
new ResizeObserver(() => { if (list) land(); }).observe(all);
document.fonts.ready.then(land);
for (const e of ['wheel', 'pointerdown', 'keydown']) addEventListener(e, () => { touched = true; }, { once: true, passive: true });
const [data] = await Promise.all([
(window.early?.['assets/bubbles.mesh'] || fetch('assets/bubbles.mesh')).then((r) => { if (!r.ok) throw Error('No models'); return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).arrayBuffer(); }),
document.fonts.load('500 100px Baskervville').catch(() => {}),
]);
const models = await unfold(data);
build(models);
land();
const show = () => { ready = true; body.classList.add('drawn'); if (list) pictures(); else { measure(); settle(); } };
canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); ready = false; dead = true; cancelAnimationFrame(frame); frame = 0; plain(); });
canvas.addEventListener('webglcontextrestored', () => { build(models); dead = false; ready = true; open = null; list = false; body.classList.add('drawn'); go(true); });
show();
if (!open && !list && !still.matches) for (const c of cubes) { c.r *= 0.6; c.y += 60 + 20 * (c.i % 3); }
draw();
wake();
};
const plain = () => {
body.classList.remove('cubes', 'list', 'open', 'drawn');
root.style.background = '';
canvas.style.display = 'none';
for (const c of cubes) c.item.style.transform = c.item.style.opacity = '';
history.scrollRestoration = 'auto';
const id = here();
(document.getElementById(id) || document.getElementById(id.replace(/^overview\/|\/more$/g, '')))?.scrollIntoView();
};
start().catch((e) => { dead = true; ready = false; plain(); canvas.remove(); console.info('Without the cubes:', e.message); });
})();

});
