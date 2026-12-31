export interface AlbumPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
}

export type AlbumBlock =
  | { type: 'single'; chapter?: string; photo: AlbumPhoto; note?: string; noteLang?: 'en' | 'bn' }
  | { type: 'pair'; chapter?: string; photos: [AlbumPhoto, AlbumPhoto]; note?: string }
  | { type: 'flowers'; label: string; lang?: 'en' | 'bn' };

/**
 * Curated 16-photo keepsake collection.
 * Replace captions or swap image paths anytime in this single file.
 */
export const ALBUM_PHOTOS: AlbumPhoto[] = [
  { id: '01', src: '/photos/01.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 01' },
  { id: '02', src: '/photos/02.webp', width: 1200, height: 1200, alt: 'Keepsake photograph 02' },
  { id: '03', src: '/photos/03.webp', width: 1200, height: 1200, alt: 'Keepsake photograph 03' },
  { id: '04', src: '/photos/04.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 04' },
  { id: '05', src: '/photos/05.webp', width: 1200, height: 1200, alt: 'Keepsake photograph 05' },
  { id: '06', src: '/photos/06.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 06' },
  { id: '07', src: '/photos/07.webp', width: 1200, height: 1200, alt: 'Keepsake photograph 07' },
  { id: '08', src: '/photos/08.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 08' },
  { id: '09', src: '/photos/09.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 09' },
  { id: '10', src: '/photos/10.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 10' },
  { id: '11', src: '/photos/11.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 11' },
  { id: '12', src: '/photos/12.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 12' },
  { id: '13', src: '/photos/13.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 13' },
  { id: '14', src: '/photos/14.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 14' },
  { id: '15', src: '/photos/15.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 15' },
  { id: '16', src: '/photos/16.webp', width: 1200, height: 1600, alt: 'Keepsake photograph 16' },
];

export const ALBUM_BLOCKS: AlbumBlock[] = [
  { type: 'single', chapter: 'I', photo: ALBUM_PHOTOS[0] },
  { type: 'pair', chapter: 'II', photos: [ALBUM_PHOTOS[1], ALBUM_PHOTOS[2]] },
  { type: 'single', chapter: 'III', photo: ALBUM_PHOTOS[3] },
  { type: 'pair', chapter: 'IV', photos: [ALBUM_PHOTOS[4], ALBUM_PHOTOS[5]] },
  { type: 'single', chapter: 'V', photo: ALBUM_PHOTOS[6] },
  { type: 'pair', chapter: 'VI', photos: [ALBUM_PHOTOS[7], ALBUM_PHOTOS[8]] },
  {
    type: 'flowers',
    label: 'Pressed between quiet pages',
    lang: 'en',
  },
  { type: 'single', chapter: 'VII', photo: ALBUM_PHOTOS[9] },
  { type: 'pair', chapter: 'VIII', photos: [ALBUM_PHOTOS[10], ALBUM_PHOTOS[11]] },
  { type: 'single', chapter: 'IX', photo: ALBUM_PHOTOS[12] },
  { type: 'pair', chapter: 'X', photos: [ALBUM_PHOTOS[13], ALBUM_PHOTOS[14]] },
  { type: 'single', chapter: 'XI', photo: ALBUM_PHOTOS[15] },
];

/**
 * Editable keepsake token placed at the very end of the album.
 * Keep it short, honest, and quiet.
 */
export const CLOSING_TOKEN = {
  sealedLabel: 'A small token',
  sealedHint: 'Tap to open',
  lines: [
    'I kept these quietly, the way a flower stays pressed between pages.',
    'There is nothing asked of you here — only respect for the time that existed.',
    'I wish you well, truly.',
  ],
  signature: '— R',
};
