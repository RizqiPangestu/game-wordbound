import { Sprite, renderedArt } from "./Sprite";

/** An enemy: the picture rendered from its 3D model. */
export function EnemyArt({ art }: { art: string }) {
  const rendered = renderedArt(`enemy/${art}`);
  return rendered ? <Sprite {...rendered} /> : null;
}

/** An enemy looking straight at the player, for the map. */
export function EnemyPortrait({ art }: { art: string }) {
  const rendered = renderedArt(`portrait/${art}`);
  return rendered ? <Sprite {...rendered} /> : <EnemyArt art={art} />;
}

export const FLOATING_ENEMIES = new Set([
  "wisp", "bat", "harpy", "bacillus", "virus",
  "frostsprite", "cottoncloud", "fireimp", "jellyfish", "cuckoo", "drone", "pixelghost", "thunderbird", "winddjinn",
]);
