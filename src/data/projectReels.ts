// Real screen recordings for projects that have them: a short reel of clips with captions,
// played in the project's Work row. Clips are served by the product's own site (which allows
// cross-origin loading), so re-recording a clip there updates the portfolio too. Each clip has an
// H.264 file, an optional smaller HEVC file (Safari prefers it) and a poster frame.

export interface ReelClip {
  /** base URL without extension: `${base}.mp4`, `${base}-hevc.mp4`, `${base}.jpg` */
  base: string;
  caption: string;
  /** clip length in seconds (from the site's clips.json); paces the progress bar */
  seconds: number;
}

export interface Reel {
  alt: string;
  clips: ReelClip[];
}

const BURROW = 'https://tryburrow.app/clips';

export const projectReels: Record<string, Reel> = {
  burrow: {
    alt: 'Screen recordings of Burrow, a native Mac file manager: the Cmd+K command palette, split panes, a folder of notes as a table, a Markdown note with live embeds, and Git changes.',
    clips: [
      { base: `${BURROW}/palette`, caption: 'Cmd+K: jump anywhere, run any action', seconds: 6.93 },
      { base: `${BURROW}/split`, caption: 'Two folders side by side', seconds: 7.38 },
      { base: `${BURROW}/table`, caption: 'Any folder, as a database', seconds: 9.08 },
      { base: `${BURROW}/notes`, caption: 'Markdown notes with links and embeds', seconds: 8.23 },
      { base: `${BURROW}/git`, caption: 'Review and commit git changes in place', seconds: 7.35 },
    ],
  },
};
