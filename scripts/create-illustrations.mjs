import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const directory = fileURLToPath(new URL('../public/products/', import.meta.url));
await mkdir(directory, { recursive: true });
const defs = `<defs>
  <linearGradient id="cream" x1="0" y1="0" x2="1" y2=".8"><stop stop-color="#fff4d9"/><stop offset=".36" stop-color="#e8c995"/><stop offset=".75" stop-color="#bb8857"/><stop offset="1" stop-color="#95663d"/></linearGradient>
  <linearGradient id="shade" x1="0" y1="0" x2=".85" y2="1"><stop stop-color="#fff6df"/><stop offset=".4" stop-color="#f5dcac"/><stop offset=".78" stop-color="#d6ad75"/><stop offset="1" stop-color="#b88b54"/></linearGradient>
  <linearGradient id="clay" x1="0" y1="0" x2="1" y2=".2"><stop stop-color="#80563e"/><stop offset=".2" stop-color="#be8963"/><stop offset=".5" stop-color="#e0b086"/><stop offset=".8" stop-color="#b47c55"/><stop offset="1" stop-color="#805237"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#d4a16a"/><stop offset=".45" stop-color="#a66c3d"/><stop offset="1" stop-color="#704329"/></linearGradient>
  <linearGradient id="green" x1="0" y1="0" x2="1" y2=".4"><stop stop-color="#506b5d"/><stop offset=".38" stop-color="#9bb39d"/><stop offset=".75" stop-color="#728c79"/><stop offset="1" stop-color="#486355"/></linearGradient>
  <linearGradient id="fabric" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f0dbbd"/><stop offset=".5" stop-color="#d0ad85"/><stop offset="1" stop-color="#a77e57"/></linearGradient>
  <radialGradient id="light"><stop stop-color="#fff" stop-opacity=".43"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <filter id="blur" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="9"/></filter>
  <filter id="grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="3" stitchTiles="stitch"/></filter>
  <pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1h5M1 0v5" stroke="#392b20" stroke-opacity=".24" stroke-width=".7"/><path d="M0 3h5" stroke="#fff1d4" stroke-opacity=".35" stroke-width=".7"/></pattern>
</defs>`;
const shadow = (x, y, rx, ry) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#453322" opacity=".23" filter="url(#blur)"/>`;
const lamp = `
  <path d="M-47 0 C-53-10-43-25-34-34 C-26-46-23-64-22-88 L22-88 C23-64 26-46 34-34 C43-25 53-10 47 0 Q0 14-47 0Z" fill="url(#cream)"/>
  <ellipse cy="0" rx="47" ry="8" fill="#a6784b" opacity=".7"/>
  <path d="M-5-90v-38h10v38" fill="url(#wood)"/>
  <path d="M-83-122 Q-76-158-52-174 Q0-186 52-174 Q76-158 83-122 Q0-105-83-122Z" fill="url(#shade)"/>
  <ellipse cy="-122" rx="83" ry="10" fill="#be945c"/>
  <ellipse cy="-124" rx="76" ry="6" fill="#f8db9f"/>
  <path d="M-52-174 Q0-183 52-174" fill="none" stroke="#fff1d4" stroke-opacity=".65" stroke-width="2"/>`;
const mug = `
  <path d="M48-83 C101-99 109-31 54-30" fill="none" stroke="#9a684b" stroke-width="18"/>
  <path d="M48-85 C98-97 106-36 54-34" fill="none" stroke="url(#clay)" stroke-width="13"/>
  <path d="M-61-94 Q-60-27-43-7 Q0 9 43-7 Q60-27 61-94Z" fill="url(#clay)"/>
  <ellipse cy="-94" rx="61" ry="15" fill="#d5a37e"/><ellipse cy="-94" rx="52" ry="10" fill="#79523d"/>
  <path d="M-48-77q3 43 13 60" fill="none" stroke="#f0c39b" stroke-width="3" opacity=".4"/>`;
const speaker = `
  <path d="M-72-121 -54-136 63-128 79-112 79-18 62-5 -70-14Z" fill="url(#wood)"/>
  <path d="M-72-121 60-112 60-6 -72-15Z" fill="#96613d"/>
  <rect x="-64" y="-109" width="116" height="91" rx="10" fill="#8d775f" transform="skewY(4)"/>
  <rect x="-64" y="-109" width="116" height="91" rx="10" fill="url(#weave)" transform="skewY(4)"/>
  <path d="M-55-129 61-121 73-113" fill="none" stroke="#e3b784" stroke-width="2" opacity=".8"/>
  <circle cx="68" cy="-110" r="3" fill="#e8c18d"/>`;
const vase = `
  <path d="M-22-151 Q-17-121-39-99 Q-67-69-51-22 Q-43 0 0 3 Q43 0 51-22 Q67-69 39-99 Q17-121 22-151Z" fill="url(#green)"/>
  ${Array.from({length: 9}, (_,i) => { const x = (i-4)*9; return `<path d="M${x*.43} -143 Q${x*.8} -104 ${x*1.4} -65 Q${x*1.35} -22 ${x*.85} -5" fill="none" stroke="#344e40" stroke-opacity=".24" stroke-width="2.5"/>`; }).join('')}
  <ellipse cy="-151" rx="22" ry="6" fill="#b2c1a8"/><ellipse cy="-151" rx="16" ry="3.5" fill="#425e4e"/>`;
const tray = `
  <path d="M-85-48 8-89 92-49 91-33 -1 5 -85-31Z" fill="url(#wood)"/>
  <path d="M-85-48 8-89 92-49 -1-9Z" fill="#e0b27b"/>
  <path d="M-68-48 8-80 75-49 -1-18Z" fill="url(#wood)"/>
  <path d="M-56-48 9-74 63-49 -1-23Z" fill="#bf8c56"/>
  <path d="M-45-45 9-66M-29-39 27-60M-13-33 43-55" stroke="#89572f" stroke-opacity=".35" fill="none"/>`;
const cushion = `
  <path d="M-69-116 Q-28-103 0-113 Q37-119 68-126 Q59-88 71-54 Q79-26 68-8 Q30-19 0-8 Q-40 1-68 4 Q-59-28-71-62 Q-78-94-69-116Z" fill="url(#fabric)" stroke="#ad8a65" stroke-width="3"/>
  <path d="M-63-109 Q-23-99 0-107 Q38-110 61-118 Q54-85 64-52 Q70-29 62-15 Q29-24 0-15 Q-39-6-61-4 Q-53-32-64-63 Q-71-91-63-109Z" fill="url(#weave)" opacity=".8"/>
  <path d="M-64-106q22 16 26 30M62-113q-21 20-26 32M-60-6q20-20 26-31M62-17q-16-15-23-27" fill="none" stroke="#9d7855" stroke-opacity=".45" stroke-width="2"/>`;
function svg(width, height, content) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">${defs}${content}</svg>`;
}
const scenes = [
  ['lamp', '#e8decb', '#ddd0b8', lamp, 1.18],
  ['mug', '#e5d5c8', '#d8c4b3', mug, 1.23],
  ['speaker', '#dce3d9', '#cbd7c8', speaker, 1.25],
  ['vase', '#e2ded5', '#d3cfc3', vase, 1.18],
  ['tray', '#e7ddca', '#d8c9af', tray, 1.4],
  ['cushion', '#e5d6c6', '#d5c1aa', cushion, 1.28],
];
for (const [name, wall, floor, object, scale] of scenes) {
  const content = `<rect width="480" height="360" fill="${wall}"/><ellipse cx="115" cy="30" rx="380" ry="270" fill="url(#light)"/>
    <path d="M0 252 Q240 240 480 251 V360H0Z" fill="${floor}"/>
    ${shadow(249, 277, 105, 13)}<g transform="translate(240 270) scale(${scale})">${object}</g>
    <rect width="480" height="360" filter="url(#grain)" opacity=".035"/>`;
  await writeFile(directory + name + '.svg', svg(480, 360, content));
}
const hero = `<ellipse cx="375" cy="328" rx="280" ry="24" fill="#71836c" opacity=".25" filter="url(#blur)"/>
  <path d="M53 294 377 258 650 289 337 330Z" fill="#c6d2bd"/>
  <path d="M53 294 337 330 337 351 53 316Z" fill="#adbea5"/>
  <path d="M337 330 650 289 650 312 337 351Z" fill="#a3b59a"/>
  ${shadow(295, 295, 90, 10)}<g transform="translate(282 286) scale(1.45)">${lamp}</g>
  ${shadow(464, 292, 49, 9)}<g transform="translate(465 286) scale(.76)">${vase}</g>
  <path d="M466 171 Q454 127 439 105 M465 172 Q477 118 499 97 M465 170 Q470 129 467 113" fill="none" stroke="#718264" stroke-width="3"/>
  <g fill="#879a75"><path d="M448 123q-24-1-27-24 21 3 27 24Z"/><path d="M480 127q1-24 27-32-5 24-27 32Z"/><path d="M467 131q-16-14-8-33 14 13 8 33Z"/></g>`;
await writeFile(directory + 'hero.svg', svg(650, 360, hero));
