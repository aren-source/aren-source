// Builds the SVG assets for Aren's GitHub profile README.
// Run: node build.mjs <path-to-aren-site>
import { createRequire } from 'node:module';
import { writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const SITE = process.argv[2] ?? '/home/user/aren-site';
const require = createRequire(join(SITE, 'package.json'));
const sharp = require('sharp');
const OUT = new URL('../assets/', import.meta.url).pathname;
mkdirSync(OUT, { recursive: true });

const FONT = `Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function dataUri(file, width, opts = {}) {
  let img = sharp(file).resize({ width, ...opts });
  const buf = opts.png ? await img.webp({ quality: 82, alphaQuality: 90 }).toBuffer() : await img.jpeg({ quality: 78, mozjpeg: true }).toBuffer();
  return `data:image/${opts.png ? 'webp' : 'jpeg'};base64,${buf.toString('base64')}`;
}

function wrap(text, max) {
  const lines = [];
  let line = '';
  for (const word of text.split(' ')) {
    if ((line + ' ' + word).trim().length > max) { lines.push(line); line = word; }
    else line = (line + ' ' + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

// ---------- Banner ----------
const orb = await dataUri(join(SITE, 'public/logo-orb.webp'), 300, { png: true });

function banner(theme) {
  const dark = theme === 'dark';
  const c = dark
    ? { bg: '#141416', border: '#2c2c31', text: '#f5f5f5', muted: '#a2a2a7', dot: '#ffffff', dotA: 0.07,
        chrome: ['#f4f6fb', '#9fb4ff', '#d3b8ff', '#ffd9a0', '#f4f6fb'], glow: '#6f7dff' }
    : { bg: '#ffffff', border: '#dedee2', text: '#111113', muted: '#65656a', dot: '#111113', dotA: 0.08,
        chrome: ['#1d2030', '#3550d6', '#7647d1', '#a8650f', '#1d2030'], glow: '#9aa6ff' };
  const lines = [
    "I study how companies make decisions.",
    "I'm curious how technology changes business.",
    "I want to learn how great teams are run.",
  ];
  const stops = c.chrome.map((col, i) => `<stop offset="${(i / (c.chrome.length - 1)).toFixed(2)}" stop-color="${col}"/>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 420" width="1200" height="420" role="img" aria-label="Aren Farkhehpur. Technology, Strategy, Management. Student in Helsinki.">
<defs>
  <linearGradient id="chrome" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
    ${stops}
    <animateTransform attributeName="gradientTransform" type="translate" values="0 0;1200 0" dur="9s" repeatCount="indefinite"/>
  </linearGradient>
  <radialGradient id="glow" cx="0.5" cy="0.5" r="0.5">
    <stop offset="0" stop-color="${c.glow}" stop-opacity="${dark ? 0.32 : 0.28}"/>
    <stop offset="1" stop-color="${c.glow}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="line" x1="0" x2="1">
    <stop offset="0" stop-color="${c.text}" stop-opacity="0"/>
    <stop offset="0.5" stop-color="${c.text}" stop-opacity="0.35"/>
    <stop offset="1" stop-color="${c.text}" stop-opacity="0"/>
  </linearGradient>
  <pattern id="dots" width="24" height="24" patternUnits="userSpaceOnUse">
    <circle cx="2" cy="2" r="1.1" fill="${c.dot}" fill-opacity="${c.dotA}"/>
  </pattern>
  <linearGradient id="fadeR" x1="0" x2="1">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/>
    <stop offset="1" stop-color="#fff" stop-opacity="1"/>
  </linearGradient>
  <mask id="dotsMask"><rect width="1200" height="420" fill="url(#fadeR)"/></mask>
  <clipPath id="card"><rect x="1" y="1" width="1198" height="418" rx="28"/></clipPath>
  <clipPath id="orbClip"><circle cx="940" cy="210" r="132"/></clipPath>
  <style>
    .t { font-family: ${FONT}; }
    .rot { opacity: 0; animation: rot 12s infinite; }
    .r2 { animation-delay: 4s; } .r3 { animation-delay: 8s; }
    @keyframes rot { 0% { opacity: 0; transform: translateY(12px); } 4%, 29% { opacity: 1; transform: translateY(0); } 33%, 100% { opacity: 0; transform: translateY(-12px); } }
    .spin { transform-origin: 940px 210px; animation: spin 40s linear infinite; }
    @keyframes spin { to { transform: rotate(360deg); } }
    .breathe { transform-origin: 940px 210px; animation: breathe 6s ease-in-out infinite; }
    @keyframes breathe { 50% { transform: scale(1.08); opacity: .75; } }
    .ring { transform-origin: 940px 210px; animation: spin 60s linear infinite reverse; }
    @media (prefers-reduced-motion: reduce) { .rot, .spin, .breathe, .ring { animation: none; } .r1 { opacity: 1; } }
  </style>
</defs>
<g clip-path="url(#card)">
  <rect width="1200" height="420" fill="${c.bg}"/>
  <rect width="1200" height="420" fill="url(#dots)" mask="url(#dotsMask)"/>
  <circle class="breathe" cx="940" cy="210" r="250" fill="url(#glow)"/>
  <g class="ring" fill="none" stroke="${c.text}">
    <circle cx="940" cy="210" r="168" stroke-opacity="0.14" stroke-dasharray="2 10"/>
    <circle cx="940" cy="210" r="196" stroke-opacity="0.08"/>
  </g>
  <g clip-path="url(#orbClip)"><image class="spin" href="${orb}" x="808" y="78" width="264" height="264"/></g>
  <circle cx="940" cy="210" r="132" fill="none" stroke="#ffffff" stroke-opacity="${dark ? 0.18 : 0.5}"/>

  <text class="t" x="72" y="104" font-size="15" font-weight="600" letter-spacing="3.2" fill="${c.muted}">HELSINKI · STUDENT AT RESSU · 18</text>
  <text class="t" x="68" y="192" font-size="78" font-weight="650" letter-spacing="-2.4" fill="url(#chrome)">Aren Farkhehpur</text>
  <text class="t" x="72" y="246" font-size="27" font-weight="500" letter-spacing="-0.3" fill="${c.text}">Technology · Strategy · Management</text>
  <g class="t" font-size="21" fill="${c.muted}">
    ${lines.map((l, i) => `<text class="rot r${i + 1}" x="72" y="292">${esc(l)}</text>`).join('\n    ')}
  </g>
  <rect x="72" y="336" width="560" height="1" fill="url(#line)"/>
  <text class="t" x="72" y="370" font-size="16" font-weight="500" fill="${c.muted}">arenfarkhehpur.com</text>
  <circle cx="246" cy="364.5" r="3.5" fill="#34c759"><animate attributeName="fill-opacity" values="1;.35;1" dur="2.4s" repeatCount="indefinite"/></circle>
  <text class="t" x="258" y="370" font-size="16" font-weight="500" fill="${c.muted}">Building, learning, saying hello</text>
</g>
<rect x="0.5" y="0.5" width="1199" height="419" rx="28" fill="none" stroke="${c.border}"/>
</svg>`;
}
writeFileSync(join(OUT, 'banner-dark.svg'), banner('dark'));
writeFileSync(join(OUT, 'banner-light.svg'), banner('light'));

// ---------- Project cards ----------
const projects = [
  { id: 'valv', n: '01', title: 'Valv', img: 'valv.png', glow: '#2dd4bf', host: 'valv.online',
    text: 'A private, phone-first app for long-term wealth: your net worth, how much you put in versus how much grew, and your goals, in a one-minute monthly check-in.',
    meta: 'Web app' },
  { id: 'finland', n: '02', title: 'The Mind of the World', img: 'finland.png', glow: '#ff9f43', host: 'arenfarkhehpur.com',
    text: 'Finland can’t be the factory of the world. But it can be the mind of the world. An interactive poster on reaching a $1 trillion Finland by 2049.',
    meta: 'Interactive poster' },
  { id: 'sortsight', n: '03', title: 'SortSight', img: 'sortsight.jpg', glow: '#ff5a36', host: 'sortsight.arenfarkhehpur.com',
    text: 'A smart bin that recognises waste on the device itself — no cloud, no photo leaves the bin. Built in a weekend with Team Galilean Moons at Junction 2026.',
    meta: 'Hackathon · Junction 2026' },
  { id: 'varn', n: '04', title: 'Varn', img: 'varn.png', glow: '#a78bfa', host: 'varn.arenfarkhehpur.com',
    text: 'Learn under your own night sky: every course is a constellation, every topic a star. The better you remember it, the brighter it shines.',
    meta: 'Web app · in Finnish' },
];

for (const p of projects) {
  const pic = await dataUri(join(SITE, 'src/assets/projects', p.img), 800, { height: 380, fit: 'cover', position: 'top' });
  const body = wrap(p.text, 54);
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 680" width="800" height="680" role="img" aria-label="${esc(p.title)}: ${esc(p.text)}">
<defs>
  <clipPath id="c"><rect x="1" y="1" width="798" height="678" rx="26"/></clipPath>
  <linearGradient id="shade" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0.55" stop-color="#161618" stop-opacity="0"/>
    <stop offset="1" stop-color="#161618" stop-opacity="1"/>
  </linearGradient>
  <radialGradient id="g" cx="0.15" cy="1" r="0.9">
    <stop offset="0" stop-color="${p.glow}" stop-opacity="0.22"/>
    <stop offset="1" stop-color="${p.glow}" stop-opacity="0"/>
  </radialGradient>
  <linearGradient id="sheen" x1="0" x2="1">
    <stop offset="0" stop-color="#fff" stop-opacity="0"/>
    <stop offset="0.5" stop-color="#fff" stop-opacity="0.10"/>
    <stop offset="1" stop-color="#fff" stop-opacity="0"/>
  </linearGradient>
  <style>
    .t { font-family: ${FONT}; }
    .sh { animation: sh 7s ease-in-out infinite; }
    @keyframes sh { 0% { transform: translateX(-500px); } 45%, 100% { transform: translateX(1000px); } }
    @media (prefers-reduced-motion: reduce) { .sh { display: none; } }
  </style>
</defs>
<g clip-path="url(#c)">
  <rect width="800" height="680" fill="#161618"/>
  <rect width="800" height="680" fill="url(#g)"/>
  <image href="${pic}" x="0" y="0" width="800" height="380" preserveAspectRatio="xMidYMin slice"/>
  <rect y="0" width="800" height="382" fill="url(#shade)"/>
  <rect class="sh" x="0" y="0" width="260" height="680" fill="url(#sheen)" transform="skewX(-18)"/>
  <text class="t" x="40" y="434" font-size="38" font-weight="650" letter-spacing="-1" fill="#f5f5f5">${esc(p.title)}</text>
  <text class="t" x="760" y="432" font-size="18" font-weight="600" letter-spacing="2" fill="#6e6e74" text-anchor="end">${p.n}</text>
  <g class="t" font-size="22" fill="#c2c2c8">
    ${body.map((l, i) => `<text x="40" y="${476 + i * 32}">${esc(l)}</text>`).join('\n    ')}
  </g>
  <rect x="40" y="614" width="720" height="1" fill="#ffffff" fill-opacity="0.08"/>
  <text class="t" x="40" y="650" font-size="17" font-weight="500" fill="#8e8e94">${esc(p.meta)} · ${esc(p.host)}</text>
  <text class="t" x="760" y="650" font-size="17" font-weight="600" fill="#f5f5f5" text-anchor="end">Visit ↗</text>
</g>
<rect x="0.5" y="0.5" width="799" height="679" rx="26" fill="none" stroke="#2c2c31"/>
</svg>`;
  writeFileSync(join(OUT, `project-${p.id}.svg`), svg);
}

// ---------- Divider ----------
writeFileSync(join(OUT, 'divider.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 12" width="1200" height="12" aria-hidden="true">
<defs>
  <linearGradient id="d" x1="0" x2="1200" gradientUnits="userSpaceOnUse" spreadMethod="reflect">
    <stop offset="0" stop-color="#8b8b93" stop-opacity="0"/>
    <stop offset="0.3" stop-color="#9fb4ff"/>
    <stop offset="0.5" stop-color="#c7a6ff"/>
    <stop offset="0.7" stop-color="#ffc98a"/>
    <stop offset="1" stop-color="#8b8b93" stop-opacity="0"/>
  </linearGradient>
  <linearGradient id="m" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="mk"><rect width="1200" height="12" fill="url(#m)"/></mask>
</defs>
<g mask="url(#mk)"><rect x="0" y="5.5" width="1200" height="1.2" fill="url(#d)" opacity="0.8">
  <animate attributeName="opacity" values=".45;.9;.45" dur="6s" repeatCount="indefinite"/></rect></g>
</svg>`);

// ---------- Buttons (dark pill, reads well on both themes) ----------
const icons = {
  globe: '<circle cx="0" cy="0" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><ellipse cx="0" cy="0" rx="3.6" ry="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M-8 0h16" stroke="currentColor" stroke-width="1.6"/>',
  linkedin: '<rect x="-8" y="-8" width="16" height="16" rx="3" fill="currentColor"/><path d="M-4.6 -1.6v6.2M-4.6 -4.4v.1M-1.4 4.6v-6.2M-1.4 0.6c0-1.6 1.1-2.4 2.4-2.4 1.4 0 2.2.9 2.2 2.6v3.8" stroke="#141416" stroke-width="1.7" stroke-linecap="round" fill="none"/>',
  mail: '<rect x="-8.5" y="-6" width="17" height="12" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M-7.5 -4.6 0 1l7.5-5.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
};
for (const [file, label, icon, w] of [
  ['btn-website', 'arenfarkhehpur.com', 'globe', 236],
  ['btn-linkedin', 'LinkedIn', 'linkedin', 140],
  ['btn-email', 'Say hello', 'mail', 148],
]) {
  writeFileSync(join(OUT, `${file}.svg`), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} 44" width="${w}" height="44" role="img" aria-label="${label}">
<rect x="0.5" y="0.5" width="${w - 1}" height="43" rx="21.5" fill="#141416" stroke="#3a3a40"/>
<g transform="translate(26 22)" color="#f5f5f5">${icons[icon]}</g>
<text x="44" y="27.5" font-family="${FONT}" font-size="15" font-weight="600" fill="#f5f5f5">${label}</text>
</svg>`);
}
console.log('built');
