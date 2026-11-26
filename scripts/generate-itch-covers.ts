import { mkdir, writeFile } from "node:fs/promises";
import { dirname } from "node:path";

import { ARTWORK_FONTS, renderArtworkPng } from "./lib/artwork-renderer";
import { publicPathToFilePath } from "./lib/paths";
import { formatArtworkMonth, getRoundArtworkDefinitions, type RoundArtwork } from "./lib/round-artwork";
import { assertAccent, escapeXml } from "./lib/svg";

const WIDTH = 630;
const HEIGHT = 500;

function createItchCoverSvg(artwork: RoundArtwork, illustrationDataUri: string): string {
  assertAccent(artwork.accent);
  const accent = escapeXml(artwork.accent);

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}">
  <defs>
    <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M 28 0 H 0 V 28" fill="none" stroke="#f2efe5" stroke-opacity="0.07" />
    </pattern>
  </defs>
  <rect width="${WIDTH}" height="${HEIGHT}" fill="#11110f" />
  <rect width="${WIDTH}" height="${HEIGHT}" fill="url(#grid)" />
  <rect x="22" y="22" width="586" height="456" fill="none" stroke="${accent}" stroke-opacity="0.65" stroke-width="2" />
  <rect x="46" y="43" width="12" height="12" fill="${accent}" />
  <text x="70" y="55" fill="#f2efe5" font-family="${ARTWORK_FONTS.mono}" font-size="17" letter-spacing="2">${escapeXml(formatArtworkMonth(artwork))}</text>
  <text x="584" y="55" fill="${accent}" font-family="${ARTWORK_FONTS.mono}" font-size="16" font-weight="700" letter-spacing="2" text-anchor="end">${escapeXml(artwork.editionLabel)}</text>
  <text x="586" y="306" fill="${accent}" fill-opacity="0.08" font-family="${ARTWORK_FONTS.background}" font-size="221" font-weight="800" letter-spacing="-16" text-anchor="end">${escapeXml(artwork.roundNumber)}</text>
  <image x="191" y="70" width="248" height="248" href="${illustrationDataUri}" />
  <g text-anchor="middle" font-family="${ARTWORK_FONTS.display}" font-size="54" font-weight="900" letter-spacing="-1">
    <text x="315" y="385" fill="#f2efe5">${escapeXml(artwork.titleLineOne)}</text>
    <text x="315" y="445" fill="${accent}">${escapeXml(artwork.titleLineTwo)}</text>
  </g>
</svg>`;
}

async function main(): Promise<void> {
  for (const artwork of getRoundArtworkDefinitions()) {
    if (artwork.locale !== "en" || !artwork.illustrationDataUri) continue;

    const outputPath = publicPathToFilePath(`/itch/round-${artwork.roundNumber}.png`);
    const png = renderArtworkPng(createItchCoverSvg(artwork, artwork.illustrationDataUri));
    await mkdir(dirname(outputPath), { recursive: true });
    await writeFile(outputPath, png);
    console.log(`${outputPath} (${WIDTH}x${HEIGHT})`);
  }
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : String(error));
  process.exitCode = 1;
});
