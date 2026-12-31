// The four recordings of Burrow on the home page. They share one window.
import gitPhone from '../assets/work/burrow-git-phone.webp';
import palettePhone from '../assets/work/burrow-palette-phone.webp';
import splitPhone from '../assets/work/burrow-split-phone.webp';

export interface View {
  id: string;
  label: string;
  /** What the picture shows, for people who cannot see it */
  alt: string;
  still: string;
  /** Its own picture for phones, 874 x 1054 */
  phoneStill: string;
  video: string;
  /** The second of the recording that the still shows */
  startAt: number;
}

export const burrowViews: View[] = [
  {
    id: 'table',
    label: 'Table',
    alt: 'A folder of notes shown as a table, with a status, a due date and a word count for each note.',
    still: '/images/work/burrow-table.jpg',
    phoneStill: '/images/work/burrow-table-phone.jpg',
    video: '/video/burrow-table.mp4',
    startAt: 0,
  },
  {
    id: 'split',
    label: 'Split panes',
    alt: 'Two folders side by side. A photo of an elephant has just been moved from the Sri Lanka 2026 folder to a folder called images.',
    still: '/images/work/burrow-split.jpg',
    phoneStill: splitPhone.src,
    video: '/video/burrow-split.mp4',
    startAt: 6.3,
  },
  {
    id: 'palette',
    label: 'Command K',
    alt: 'A search box over the window. 2026 is typed, and the best match is a folder called Sri Lanka 2026.',
    still: '/images/work/burrow-palette.jpg',
    phoneStill: palettePhone.src,
    video: '/video/burrow-palette.mp4',
    startAt: 1.4,
  },
  {
    id: 'git',
    label: 'Git',
    alt: 'The changed files of a project, all ticked, beside the lines that changed in one of them. A message is typed, ready to commit.',
    still: '/images/work/burrow-git.jpg',
    phoneStill: gitPhone.src,
    video: '/video/burrow-git.mp4',
    startAt: 5.9,
  },
];
