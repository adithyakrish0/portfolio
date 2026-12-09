/**
 * Builds public/og.png (1200x630) for social previews.
 * Run it after you change your name or pitch:  npm run og
 * Output is committed, so the site needs no build step for it.
 */
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="glow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#5eead4" stop-opacity="0.18"/>
      <stop offset="100%" stop-color="#5eead4" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="#0b0d0c"/>
  <rect width="1200" height="360" fill="url(#glow)"/>
  <g stroke="#242a27" stroke-width="1">
    ${Array.from({ length: 12 }, (_, i) => `<line x1="${i * 100}" y1="0" x2="${i * 100}" y2="630"/>`).join("")}
  </g>
  <g font-family="Segoe UI, Helvetica, Arial, sans-serif">
    <rect x="72" y="72" width="44" height="44" rx="10" fill="#5eead4"/>
    <text x="94" y="102" font-size="26" font-weight="700" fill="#04211d" text-anchor="middle">A</text>
    <text x="132" y="102" font-size="22" fill="#9ba49e" letter-spacing="1">Trivandrum, Kerala · Open to AI roles</text>

    <text x="72" y="262" font-size="30" fill="#5eead4" letter-spacing="3">ADITHYAKRISHNAN</text>
    <text x="72" y="348" font-size="62" font-weight="700" fill="#f1f4f1" letter-spacing="-2">AI agents and automations</text>
    <text x="72" y="418" font-size="62" font-weight="700" fill="#f1f4f1" letter-spacing="-2">for real business work.</text>

    <text x="72" y="500" font-size="24" fill="#9ba49e">Shipped fast with agentic IDEs · Next.js · Supabase · Gemini</text>

    <line x1="72" y1="546" x2="1128" y2="546" stroke="#242a27" stroke-width="1"/>
    <text x="72" y="588" font-size="22" fill="#9ba49e">Final-year B.Tech AI &amp; ML</text>
    <text x="1128" y="588" font-size="22" fill="#9ba49e" text-anchor="end">github.com/adithyakrish0</text>
  </g>
</svg>`;

await mkdir("public", { recursive: true });
const png = await sharp(Buffer.from(svg)).png().toBuffer();
await writeFile("public/og.png", png);
console.log("Wrote public/og.png");
