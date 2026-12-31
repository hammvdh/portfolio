// The four pictures of Prayr on the home page: each screen on the web and on the phone.
import type { ImageMetadata } from 'astro';
import duas from '../assets/work/prayr-duas.webp';
import duasPhone from '../assets/work/prayr-duas-phone.webp';
import quran from '../assets/work/prayr-quran.webp';
import quranPhone from '../assets/work/prayr-quran-phone.webp';
import ramadan from '../assets/work/prayr-ramadan.webp';
import ramadanPhone from '../assets/work/prayr-ramadan-phone.webp';
import today from '../assets/work/prayr-today.webp';
import todayPhone from '../assets/work/prayr-today-phone.webp';

interface View {
  id: string;
  label: string;
  /** What the pictures show, for people who cannot see them */
  alt: string;
  phoneAlt: string;
  web: ImageMetadata;
  phone: ImageMetadata;
}

export const prayrViews: View[] = [
  {
    id: 'today',
    label: 'Today',
    alt: 'Today in Prayr on the web: a countdown to Fajr in Colombo, the day’s five prayer times and the prayer journal.',
    phoneAlt: 'Today in Prayr on a phone: the same countdown, and the five prayers to tick.',
    web: today,
    phone: todayPhone,
  },
  {
    id: 'quran',
    label: 'Qur’an',
    alt: 'Surah Al-Ikhlas in Prayr on the web, all four ayahs on one page.',
    phoneAlt: 'Surah Al-Ikhlas in Prayr on a phone.',
    web: quran,
    phone: quranPhone,
  },
  {
    id: 'duas',
    label: 'Du’as',
    alt: 'The du’a collections in Prayr on the web, starting with morning adhkar, evening adhkar and before sleep.',
    phoneAlt: 'A du’a for after salah in Prayr on a phone, in Arabic with its transliteration, translation and a counter.',
    web: duas,
    phone: duasPhone,
  },
  {
    id: 'ramadan',
    label: 'Ramadan',
    alt: 'A preview of Ramadan mode in Prayr on the web: the time until suhoor ends, the time of iftar and the du’a for it.',
    phoneAlt: 'The same preview of Ramadan mode in Prayr on a phone.',
    web: ramadan,
    phone: ramadanPhone,
  },
];
