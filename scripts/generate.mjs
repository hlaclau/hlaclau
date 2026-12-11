// Generates assets/header.svg (no dependencies): node scripts/generate.mjs
import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const b64 = (p) => readFileSync(join(root, p)).toString("base64");

// Catppuccin Mocha
const C = { base: "#1e1e2e", mantle: "#181825", surface: "#313244", text: "#cdd6f4", sub: "#bac2de", mauve: "#cba6f7", pink: "#f5c2e7", blue: "#89b4fa" };
const W = 1200, H = 360;
const PALETTE = ["#f5e0dc","#f2cdcd","#f5c2e7","#cba6f7","#f38ba8","#eba0ac","#fab387","#f9e2af","#a6e3a1","#94e2d5","#89dceb","#74c7ec","#89b4fa","#b4befe"];
const bars = PALETTE.map((c, i) => `<rect x="${80 + i * 22}" y="318" width="16" height="5" rx="2.5" fill="${c}"/>`).join("\n");

writeFileSync(join(root, "assets/header.svg"), `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" fill="none">
<title>hlaclau</title>
<style>
@font-face{font-family:BG;font-weight:400;src:url(data:font/ttf;base64,${b64("scripts/fonts/bricolage-400.ttf")}) format("truetype")}
@font-face{font-family:BG;font-weight:700;src:url(data:font/ttf;base64,${b64("scripts/fonts/bricolage-700.ttf")}) format("truetype")}
.name{font:700 60px BG,"Helvetica Neue",Arial,sans-serif;letter-spacing:-1.5px;fill:${C.text}}
.at{fill:${C.mauve}}
.sub{font:400 28px BG,"Helvetica Neue",Arial,sans-serif;fill:${C.sub}}
.loc{font:400 20px BG,"Helvetica Neue",Arial,sans-serif;fill:${C.mauve};letter-spacing:.3px}
.rise{animation:rise 1.2s cubic-bezier(.2,.7,.2,1) both}
@keyframes rise{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
</style>
<defs>
<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${C.base}"/><stop offset="1" stop-color="${C.mantle}"/></linearGradient>
<linearGradient id="a" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${C.mauve}"/><stop offset="1" stop-color="${C.pink}"/></linearGradient>
<radialGradient id="glow" cx=".2" cy=".5" r=".5"><stop offset="0" stop-color="${C.mauve}" stop-opacity=".22"/><stop offset="1" stop-color="${C.mauve}" stop-opacity="0"/></radialGradient>
<clipPath id="c"><rect width="${W}" height="${H}" rx="20"/></clipPath>
<linearGradient id="fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity="1"/></linearGradient>
<mask id="mk"><rect x="760" y="0" width="440" height="${H}" fill="url(#fade)"/></mask>
</defs>
<g clip-path="url(#c)">
<rect width="${W}" height="${H}" fill="url(#g)"/>
<rect width="${W}" height="${H}" fill="url(#glow)"/>
<circle cx="1000" cy="150" r="230" fill="${C.mauve}" fill-opacity=".10"/>
<image href="data:image/png;base64,${b64("assets/akemi.png")}" x="790" y="-20" width="390" height="520" mask="url(#mk)"/>
<text x="78" y="190" class="name rise">hlaclau</text>
<text x="80" y="234" class="sub rise" style="animation-delay:.25s">student in computer science</text>
<circle cx="86" cy="274" r="4" fill="${C.mauve}"/>
<text x="100" y="280" class="loc rise" style="animation-delay:.4s">Bordeaux, France</text>
${bars}
</g>
<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" stroke="${C.mauve}" stroke-opacity=".25"/>
</svg>
`);
console.log("assets/header.svg written");
