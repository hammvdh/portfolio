import type { ImageMetadata } from 'astro';
import batmanPoster from '../assets/design/batman-poster-2020.webp';
import ethosHeader from '../assets/design/ethos-header-2022.webp';
import fazeCellium from '../assets/design/faze-cellium-2020.webp';
import fazeVictory from '../assets/design/faze-victory-2020.webp';
import formalHeader from '../assets/design/formal-header-2022.webp';
import garc1maHeader from '../assets/design/garc1ma-header-2022.webp';
import gengBirthday from '../assets/design/geng-birthday-2021.webp';
import gengVictory from '../assets/design/geng-victory-2021.webp';
import gengWatchParty from '../assets/design/geng-watch-party-2021.webp';
import gengWelcome from '../assets/design/geng-welcome-2021.webp';
import gfuelPoster from '../assets/design/gfuel-poster-2019.webp';
import gfuelBrb from '../assets/design/gfuel-stream-brb-2021.webp';
import gfuelOffline from '../assets/design/gfuel-stream-offline-2021.webp';
import gfuelStarting from '../assets/design/gfuel-stream-starting-2021.webp';
import godzillaPoster from '../assets/design/godzilla-vs-kong-poster-2021.webp';
import jarvisHeader from '../assets/design/jarvis-header-2020.webp';
import logoGalactica from '../assets/design/logo-galactica.webp';
import logoLetterR from '../assets/design/logo-letter-r.webp';
import logoShield from '../assets/design/logo-shield-pathway.webp';
import mandalorianPoster from '../assets/design/mandalorian-poster-2020.webp';
import obeyAdvert from '../assets/design/obey-advert-2020.webp';
import obeyDylhero from '../assets/design/obey-dylhero-2020.webp';
import obeyRecruitment from '../assets/design/obey-recruitment-2020.webp';
import rygProtein from '../assets/design/ryg-isolate-protein-2020.webp';
import rygPreworkout from '../assets/design/ryg-preworkout-2020.webp';
import sceptreAdvert from '../assets/design/sceptre-advert-2019.webp';
import scumpHeader from '../assets/design/scump-header-2021.webp';
import sentinelsGameDay from '../assets/design/sentinels-game-day-2021.webp';
import sentinelsLiveNow from '../assets/design/sentinels-live-now-2021.webp';
import sentinelsVictory from '../assets/design/sentinels-victory-2021.webp';
import stontedBrb from '../assets/design/stonted-stream-brb-2021.webp';
import stontedOffline from '../assets/design/stonted-stream-offline-2021.webp';
import stontedStarting from '../assets/design/stonted-stream-starting-2021.webp';
import tenzHeader from '../assets/design/tenz-header-2021.webp';
import torontoDefeat from '../assets/design/toronto-ultra-defeat-2021.webp';
import torontoVictory from '../assets/design/toronto-ultra-victory-2021.webp';
import wajaHeader from '../assets/design/waja-header-2023.webp';
import wordFaze from '../assets/design/word-victory-faze.webp';
import wordGeng from '../assets/design/word-victory-geng.webp';
import wordSentinels from '../assets/design/word-victory-sentinels.webp';
import wordToronto from '../assets/design/word-victory-toronto.webp';
import zehBrb from '../assets/design/zeh-stream-brb-2021.webp';
import zehOffline from '../assets/design/zeh-stream-offline-2021.webp';
import zehStarting from '../assets/design/zeh-stream-starting-2021.webp';
import zeltaHeader from '../assets/design/zelta-header-2022.webp';

export interface Artwork {
  image: ImageMetadata;
  /** The big words on the art, or what it shows when it has none, for people who cannot see it */
  reads: string;
}

export interface DesignPiece {
  /** Its place on /design, e.g. /design#gfuel */
  id: string;
  name: string;
  /** What it is. Never "client", "made for" or "concept". */
  what: string;
  /** Who shared the work */
  credit?: string;
  year: number | string;
  /** In the order the viewer on /design shows them */
  art: Artwork[];
}

export const describe = ({ name, what, year }: DesignPiece, { reads }: Artwork) => `${name}, ${what}, ${year}: ${reads}`;

/* ── Match days ──────────────────────────────────────────────────────────── */

export const genG: DesignPiece = {
  id: 'gen-g',
  name: 'Gen.G',
  what: 'Match day graphics',
  year: 2021,
  art: [
    { image: gengVictory, reads: 'Victory' },
    { image: gengWelcome, reads: 'Welcome' },
    { image: gengWatchParty, reads: 'Watch parties' },
    { image: gengBirthday, reads: 'Happy birthday Bdd' },
  ],
};

export const atlantaFaze: DesignPiece = {
  id: 'atlanta-faze',
  name: 'Atlanta FaZe',
  what: 'Match day graphics',
  year: 2020,
  art: [
    { image: fazeVictory, reads: 'Victory' },
    { image: fazeCellium, reads: 'Cellium' },
  ],
};

export const sentinels: DesignPiece = {
  id: 'sentinels',
  name: 'Sentinels',
  what: 'Match day graphics',
  year: 2021,
  art: [
    { image: sentinelsVictory, reads: 'Victory' },
    { image: sentinelsGameDay, reads: 'Game day' },
    { image: sentinelsLiveNow, reads: 'Live now' },
  ],
};

export const torontoUltra: DesignPiece = {
  id: 'toronto-ultra',
  name: 'Toronto Ultra',
  what: 'Result graphics',
  credit: 'with\u00a0@visualsbykarma',
  year: 2021,
  art: [
    { image: torontoVictory, reads: 'Victory' },
    { image: torontoDefeat, reads: 'Defeat' },
  ],
};

/** The word "Victory" cut from each team's own graphic: the four buttons on /design */
export const victoryWords = [
  { piece: genG, word: wordGeng },
  { piece: atlantaFaze, word: wordFaze },
  { piece: sentinels, word: wordSentinels },
  { piece: torontoUltra, word: wordToronto },
];

/** The same result graphic for four teams. On the home page they share one frame. */
export const victories = [torontoUltra, atlantaFaze, genG, sentinels].map((piece) => ({
  piece,
  image: piece.art.find(({ reads }) => reads === 'Victory')!.image,
  caption: [piece.name, piece.what.toLowerCase(), piece.credit, piece.year].filter(Boolean).join(', '),
}));

export const obeyAlliance: DesignPiece = {
  id: 'obey-alliance',
  name: 'Obey Alliance',
  what: 'Social graphics',
  year: 2020,
  art: [
    { image: obeyRecruitment, reads: 'Obey is recruiting' },
    { image: obeyAdvert, reads: 'Use code Obey for 10% off' },
    { image: obeyDylhero, reads: 'Obey Dylhero' },
  ],
};

/* ── Headers ─────────────────────────────────────────────────────────────── */

export const waja: DesignPiece = {
  id: 'waja',
  name: 'Waja',
  what: 'Channel header',
  year: 2023,
  art: [{ image: wajaHeader, reads: 'Waja' }],
};

export const ethos: DesignPiece = {
  id: 'nrg-ethos',
  name: 'NRG Ethos',
  what: 'Channel header',
  year: 2022,
  art: [{ image: ethosHeader, reads: 'NRG Ethos' }],
};

export const formal: DesignPiece = {
  id: 'formal',
  name: 'FormaL',
  what: 'Channel header',
  year: 2022,
  art: [{ image: formalHeader, reads: 'FormaL' }],
};

export const scump: DesignPiece = {
  id: 'scump',
  name: 'Scump',
  what: 'Channel header',
  year: 2021,
  art: [{ image: scumpHeader, reads: 'Scump' }],
};

export const garc1ma: DesignPiece = {
  id: 'garc1ma',
  name: 'Garc1ma',
  what: 'Channel header',
  year: 2022,
  art: [{ image: garc1maHeader, reads: 'Garc1ma' }],
};

export const tenz: DesignPiece = {
  id: 'tenz',
  name: 'TenZ',
  what: 'Channel header',
  year: 2021,
  art: [{ image: tenzHeader, reads: 'TenZ' }],
};

export const zelta: DesignPiece = {
  id: 'soar-zelta',
  name: 'SoaR Zelta',
  what: 'Channel header',
  year: 2022,
  art: [{ image: zeltaHeader, reads: 'SoaR Zelta' }],
};

export const jarvis: DesignPiece = {
  id: 'faze-jarvis',
  name: 'FaZe Jarvis',
  what: 'Channel header',
  year: 2020,
  art: [{ image: jarvisHeader, reads: 'FaZe Jarvis' }],
};

export const headers = [waja, ethos, formal, scump, garc1ma, tenz, zelta, jarvis];

/* ── Stream screens ──────────────────────────────────────────────────────── */

export const zeh: DesignPiece = {
  id: 'zeh',
  name: 'Zeh',
  what: 'Stream package',
  year: 2021,
  art: [
    { image: zehStarting, reads: 'Starting soon' },
    { image: zehBrb, reads: 'Be right back' },
    { image: zehOffline, reads: 'Offline' },
  ],
};

export const stonted: DesignPiece = {
  id: 'stonted',
  name: 'Stonted',
  what: 'Stream package',
  year: 2021,
  art: [
    { image: stontedStarting, reads: 'Starting soon' },
    { image: stontedBrb, reads: 'Be right back' },
    { image: stontedOffline, reads: 'Offline' },
  ],
};

// Offline first: on "Starting" the last letter reads as a C when it is small.
export const gfuelStream: DesignPiece = {
  id: 'gfuel-stream',
  name: 'G FUEL',
  what: 'Stream package',
  year: 2021,
  art: [
    { image: gfuelOffline, reads: 'Offline' },
    { image: gfuelStarting, reads: 'Starting' },
    { image: gfuelBrb, reads: 'Be right back' },
  ],
};

/* ── Posters and adverts ─────────────────────────────────────────────────── */

export const godzilla: DesignPiece = {
  id: 'godzilla-vs-kong',
  name: 'Godzilla vs Kong',
  what: 'Unofficial poster',
  year: 2021,
  art: [{ image: godzillaPoster, reads: 'One will fall' }],
};

export const batman: DesignPiece = {
  id: 'the-batman',
  name: 'The Batman',
  what: 'Unofficial poster',
  year: 2020,
  art: [{ image: batmanPoster, reads: 'The Batman' }],
};

export const mandalorian: DesignPiece = {
  id: 'the-mandalorian',
  name: 'The Mandalorian',
  what: 'Unofficial poster',
  year: 2020,
  art: [{ image: mandalorianPoster, reads: 'The Mandalorian' }],
};

export const posters = [godzilla, batman, mandalorian];

export const gfuel: DesignPiece = {
  id: 'gfuel',
  name: 'G FUEL',
  what: 'Product poster',
  year: 2019,
  art: [{ image: gfuelPoster, reads: 'G FUEL energy formula, green apple' }],
};

export const ryg: DesignPiece = {
  id: 'ryg',
  name: 'RYG',
  what: 'Supplement adverts',
  year: 2020,
  art: [
    { image: rygPreworkout, reads: 'Pre-workout' },
    { image: rygProtein, reads: 'Isolate protein' },
  ],
};

export const sceptre: DesignPiece = {
  id: 'sceptre',
  name: 'Sceptre',
  what: 'Monitor advert',
  year: 2019,
  art: [{ image: sceptreAdvert, reads: 'a tiger walks out of a forest' }],
};

/* ── Logos ───────────────────────────────────────────────────────────────── */

export const logoMarks: DesignPiece = {
  id: 'logo-marks',
  name: 'Logo marks',
  what: 'Three marks',
  year: '2018 to 2020',
  art: [
    { image: logoShield, reads: 'a blue shield with a path and a star' },
    { image: logoGalactica, reads: 'a football with a ring, like a planet' },
    { image: logoLetterR, reads: 'a red letter R' },
  ],
};
