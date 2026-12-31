import type { APIRoute } from 'astro';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import satori from 'satori';
import { html } from 'satori-html';
import { pngResponse, svgToPng } from '../../lib/brand';

// Share picture (1200×630): name, headline and address, set like the first screen of the site.

// Satori needs static (non-variable) woff/ttf fonts, hence @fontsource/geist rather than the
// variable package the site itself uses.
const font = (weight: number) =>
  readFile(join(process.cwd(), `node_modules/@fontsource/geist/files/geist-latin-${weight}-normal.woff`));

// Satori measures some words too wide when letters are tightened ("software"), so every word is its
// own box and each line sets its own gap to look even.
const line = (text: string, gap: number) =>
  `<div style="display:flex;gap:${gap}px">${text.split(' ').map((word) => `<div style="display:flex">${word}</div>`).join('')}</div>`;

export const GET: APIRoute = async () => {
  const [regular, semibold] = await Promise.all([font(400), font(600)]);

  const markup = html(`
    <div style="display:flex;flex-direction:column;justify-content:space-between;width:1200px;height:630px;padding:72px 80px;background:#fbfbfa;color:#16171a;font-family:Geist">
      <div style="display:flex;font-size:32px;font-weight:600">Hammadh Arquil</div>
      <div style="display:flex;flex-direction:column;font-size:112px;font-weight:600;line-height:1.04;letter-spacing:-5px">
        ${line('I design and build', 24)}
        ${line('software products.', 8)}
      </div>
      <div style="display:flex;font-size:32px;color:#5c5f66">hammadh.dev</div>
    </div>
  `);

  const svg = await satori(markup as any, {
    width: 1200,
    height: 630,
    fonts: [
      { name: 'Geist', data: regular, weight: 400, style: 'normal' },
      { name: 'Geist', data: semibold, weight: 600, style: 'normal' },
    ],
  });
  return pngResponse(svgToPng(svg));
};
