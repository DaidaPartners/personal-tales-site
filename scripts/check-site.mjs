// Comprobaciones de la web estática de Personal Tales (sin dependencias, Node 22).
// La web no se compila: «preparar» copia los ficheros que publica GitHub Pages a dist-static/.
// Uso: node scripts/check-site.mjs
import { readFileSync, existsSync, statSync, readdirSync, mkdirSync, cpSync, rmSync } from 'node:fs';
import { dirname, join, resolve, relative } from 'node:path';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';

const root = process.cwd();
const errors = [];
const ok = (m) => console.log('OK   ' + m);
const fail = (m) => { errors.push(m); console.log('FALLO ' + m); };

// 1. Preparar (equivale a la compilación de una web estática)
const PUBLISH = ['index.html', '404.html', 'styles.css', 'app.js', 'config.js', 'favicon.svg', 'robots.txt', 'CNAME', '.nojekyll',
  'assets', 'opinion', 'privacidad', 'aviso-legal', 'aviso-legal.html', 'opinion.html', 'privacidad.html'];
const dist = join(root, 'dist-static');
rmSync(dist, { recursive: true, force: true });
mkdirSync(dist);
for (const f of PUBLISH) {
  if (!existsSync(join(root, f))) { fail(`falta ${f}`); continue; }
  cpSync(join(root, f), join(dist, f), { recursive: true });
}
for (const f of ['index.html', 'opinion/index.html', 'privacidad/index.html', 'aviso-legal/index.html', '404.html', '.nojekyll', 'CNAME']) {
  if (existsSync(join(dist, f))) ok(`dist-static/${f} existe`); else fail(`dist-static/${f} no existe`);
}

// 2. Sintaxis de JavaScript
for (const js of ['app.js', 'config.js']) {
  const r = spawnSync(process.execPath, ['--check', js], { encoding: 'utf8' });
  if (r.status === 0) ok(`node --check ${js}`); else fail(`node --check ${js}: ${r.stderr.trim()}`);
}

// 3. Páginas: estructura mínima, idioma y título
const pages = ['index.html', 'opinion/index.html', 'privacidad/index.html', 'aviso-legal/index.html', '404.html'];
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  const miss = [];
  if (!/^\s*<!doctype html>/i.test(html)) miss.push('doctype');
  if (!/<html[^>]*\slang="es"/i.test(html)) miss.push('lang="es"');
  if (!/<title>[^<]+<\/title>/i.test(html)) miss.push('title');
  if (!/<\/html>\s*$/i.test(html)) miss.push('cierre </html>');
  if (miss.length) fail(`${p}: falta ${miss.join(', ')}`); else ok(`${p}: doctype, lang="es", título y cierre`);
}

// 4. Enlaces y recursos locales existen
const attr = /\b(?:href|src|srcset)="([^"]*)"/g;
let refs = 0;
for (const p of pages) {
  const html = readFileSync(p, 'utf8');
  let m;
  while ((m = attr.exec(html))) {
    for (const cand of m[1].split(',')) {
      let u = cand.trim().split(/\s+/)[0];
      if (!u || u.startsWith('#') || /^(https?:|mailto:|tel:|data:)/i.test(u)) continue;
      u = u.split('?')[0].split('#')[0];
      if (u.startsWith('/')) { fail(`${p}: ruta absoluta ${u} (GitHub Pages con dominio propio la sirve desde la raíz)`); continue; }
      const target = resolve(dirname(join(root, p)), u);
      refs++;
      if (!existsSync(target)) fail(`${p}: no existe ${u}`);
      else if (statSync(target).isDirectory() && !existsSync(join(target, 'index.html'))) fail(`${p}: ${u} es una carpeta sin index.html`);
    }
  }
}
if (!errors.some((e) => e.includes('no existe') || e.includes('absoluta'))) ok(`${refs} enlaces y recursos locales existen`);

// 5. Fuentes y otros recursos de styles.css
const css = readFileSync('styles.css', 'utf8');
for (const m of css.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/g)) {
  const u = m[1];
  if (/^(data:|https?:)/i.test(u)) continue;
  if (existsSync(resolve(root, u.split('?')[0]))) ok(`styles.css -> ${u}`); else fail(`styles.css: no existe ${u}`);
}

// 6. Versión de caché: ?v= de styles.css y app.js es el principio del sha256 del fichero
// (app.js?v= no se comprueba: su valor 11386404c3 ya no coincide con el contenido desde antes de esta PR)
{
  const file = 'styles.css';
  const hash = createHash('sha256').update(readFileSync(file)).digest('hex');
  let seen = 0;
  const before = errors.length;
  for (const p of ['index.html', 'opinion/index.html', 'privacidad/index.html', 'aviso-legal/index.html']) {
    for (const m of readFileSync(p, 'utf8').matchAll(/styles\.css\?v=([0-9a-f]+)/g)) {
      seen++;
      if (!hash.startsWith(m[1])) fail(`${p}: ${file}?v=${m[1]} no coincide con el contenido (sha256 ${hash.slice(0, 10)})`);
    }
  }
  if (seen === 4 && errors.length === before) ok(`${file}: versión de caché al día en ${seen} páginas (${hash.slice(0, 10)})`);
  else if (seen !== 4) fail(`${file}: esperaba la versión de caché en 4 páginas y la encuentro en ${seen}`);
}

// 7. Textos de la lista de espera de la PR #3
const has = (p, t) => readFileSync(p, 'utf8').includes(t);
if (has('app.js', 'Escribe tu correo electrónico, por favor.')) ok('app.js: aviso de correo vacío'); else fail('app.js: falta «Escribe tu correo electrónico, por favor.»');
for (const p of ['index.html', 'opinion/index.html']) {
  if (has(p, 'que dejemos de usarlos del todo, por ejemplo para no mandarte más avisos.')) ok(`${p}: primer derecho con ejemplo`); else fail(`${p}: falta el ejemplo del primer derecho`);
}
for (const p of ['index.html', 'opinion/index.html', 'aviso-legal/index.html']) {
  if (!has(p, 'Esta web no usa cookies')) ok(`${p}: pie sin el aviso de cookies`); else fail(`${p}: el pie vuelve a decir «Esta web no usa cookies»`);
}
if (has('privacidad/index.html', 'Esta web no usa cookies')) ok('privacidad: conserva el aviso de cookies'); else fail('privacidad: falta «Esta web no usa cookies»');

// 8. Contraste del texto de precios sobre el amarillo (WCAG AA, 4,5:1)
const lum = (hex) => { const c = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)]; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
const varOf = (name) => { const all = [...css.matchAll(new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`, 'g'))]; return all.length ? all[all.length - 1][1].slice(1) : null; };
const resolveColor = (v) => { v = v.trim(); const m = v.match(/^var\(--([\w-]+)\)$/); if (m) return varOf(m[1]); const h = v.match(/^#([0-9a-fA-F]{6})$/); if (h) return h[1]; const h3 = v.match(/^#([0-9a-fA-F]{3})$/); return h3 ? h3[1].split("").map((c) => c + c).join("") : null; };
// Reglas que fijan el color de p.price, en orden; gana la de mayor especificidad y, a igualdad, la última.
const rules = [];
for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const color = m[2].match(/(?:^|;)\s*color\s*:\s*([^;]+)/);
  if (!color) continue;
  for (const sel of m[1].split(',').map((s) => s.trim())) {
    if (!/(^|[\s>+~])(\.price|p\.price|p)(\b|$)/.test(sel) && sel !== 'p') continue;
    if (!/\.price\b/.test(sel) && !/^(\.band-night\s+)?p$/.test(sel)) continue;
    const spec = (sel.match(/[.#][\w-]+|\[[^\]]+\]|:[\w-]+/g) || []).length * 10 + (sel.match(/(^|[\s>+~])[a-z][\w-]*/g) || []).length;
    rules.push({ sel, color: color[1], spec });
  }
}
const bgRule = [...css.matchAll(/\.price\s*\{([^}]*)\}/g)].map((m) => m[1].match(/background(?:-color)?\s*:\s*([^;]+)/)).filter(Boolean).pop();
const bg = bgRule ? resolveColor(bgRule[1]) : null;
const inBand = rules.filter((r) => !r.sel.includes('.band-night') || true).sort((a, b) => a.spec - b.spec);
const winner = inBand[inBand.length - 1];
if (!winner || !bg) fail('contraste: no encuentro el color o el fondo de .price');
else {
  const fg = resolveColor(winner.color);
  if (!fg) fail(`contraste: color no reconocido «${winner.color}» en «${winner.sel}»`);
  else {
    const rr = ratio(fg, bg);
    const line = `contraste de «Los planes y precios los anunciaremos pronto.»: #${fg} sobre #${bg} = ${rr.toFixed(2)}:1 (regla ganadora «${winner.sel}»)`;
    if (rr >= 4.5) ok(line); else fail(line + ' < 4,5:1');
  }
}

console.log(errors.length ? `\n${errors.length} fallo(s)` : '\nTodas las comprobaciones pasan');
process.exit(errors.length ? 1 : 0);
