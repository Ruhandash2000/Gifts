export interface AlbumPhoto {
  id: string;
  src: string;
  width: number;
  height: number;
  bgPrimary: string;
  bgSecondary: string;
  accent: string;
  alt: string;
}

export type PageLayout = 'single' | 'duo-side' | 'duo-staggered';

export interface AlbumPage {
  pageNumber: number;
  chapter: string;
  layout: PageLayout;
  photos: AlbumPhoto[];
  quoteBn: string;
  bgPrimary: string;
  bgSecondary: string;
  accent: string;
}

const PHOTO_MAP: Record<string, AlbumPhoto> = {
  '001': { id: '001', src: '/photos/001.webp', width: 960, height: 1280, bgPrimary: '#d1bbab', bgSecondary: '#e0ae89', accent: '#d58953', alt: 'Photograph 001' },
  '002': { id: '002', src: '/photos/002.webp', width: 960, height: 1280, bgPrimary: '#d2cac6', bgSecondary: '#c7abaa', accent: '#ae8387', alt: 'Photograph 002' },
  '003': { id: '003', src: '/photos/003.webp', width: 960, height: 1280, bgPrimary: '#d2bfb4', bgSecondary: '#dca68e', accent: '#ce7c5b', alt: 'Photograph 003' },
  '004': { id: '004', src: '/photos/004.webp', width: 960, height: 1280, bgPrimary: '#c2b4ab', bgSecondary: '#c29891', accent: '#a6665f', alt: 'Photograph 004' },
  '005': { id: '005', src: '/photos/005.webp', width: 960, height: 1280, bgPrimary: '#d6bead', bgSecondary: '#e9b485', accent: '#e4934c', alt: 'Photograph 005' },
  '006': { id: '006', src: '/photos/006.webp', width: 960, height: 960, bgPrimary: '#d1c8bc', bgSecondary: '#d1a5a9', accent: '#be7a84', alt: 'Photograph 006' },
  '007': { id: '007', src: '/photos/007.webp', width: 960, height: 960, bgPrimary: '#d1d3ca', bgSecondary: '#c7d1cc', accent: '#aebfbc', alt: 'Photograph 007' },
  '008': { id: '008', src: '/photos/008.webp', width: 960, height: 1280, bgPrimary: '#d0bcb0', bgSecondary: '#dca48e', accent: '#cf795b', alt: 'Photograph 008' },
  '009': { id: '009', src: '/photos/009.webp', width: 960, height: 960, bgPrimary: '#d0c3b0', bgSecondary: '#d6b29e', accent: '#c69074', alt: 'Photograph 009' },
  '010': { id: '010', src: '/photos/010.webp', width: 960, height: 1280, bgPrimary: '#c3b3a9', bgSecondary: '#c59991', accent: '#aa6760', alt: 'Photograph 010' },
  '011': { id: '011', src: '/photos/011.webp', width: 960, height: 1280, bgPrimary: '#c6cabe', bgSecondary: '#c5ccbd', accent: '#aab8a3', alt: 'Photograph 011' },
  '012': { id: '012', src: '/photos/012.webp', width: 960, height: 1280, bgPrimary: '#c6b7ac', bgSecondary: '#c89688', accent: '#b06352', alt: 'Photograph 012' },
  '013': { id: '013', src: '/photos/013.webp', width: 960, height: 960, bgPrimary: '#c9c2ad', bgSecondary: '#d9c2a3', accent: '#caa87b', alt: 'Photograph 013' },
  '014': { id: '014', src: '/photos/014.webp', width: 960, height: 1280, bgPrimary: '#d1bcb0', bgSecondary: '#d9a48c', accent: '#ca7957', alt: 'Photograph 014' },
  '015': { id: '015', src: '/photos/015.webp', width: 960, height: 1280, bgPrimary: '#d2b8ba', bgSecondary: '#e78eae', accent: '#e0578d', alt: 'Photograph 015' },
  '016': { id: '016', src: '/photos/016.webp', width: 960, height: 1280, bgPrimary: '#cec5af', bgSecondary: '#d5cf9d', accent: '#c4bc72', alt: 'Photograph 016' },
  '017': { id: '017', src: '/photos/017.webp', width: 960, height: 1280, bgPrimary: '#d6bfad', bgSecondary: '#eab688', accent: '#e59551', alt: 'Photograph 017' },
  '018': { id: '018', src: '/photos/018.webp', width: 960, height: 1280, bgPrimary: '#c3bbb3', bgSecondary: '#cfaaaa', accent: '#ba8286', alt: 'Photograph 018' },
  '019': { id: '019', src: '/photos/019.webp', width: 960, height: 1280, bgPrimary: '#cbc2b4', bgSecondary: '#d3bf9f', accent: '#c0a375', alt: 'Photograph 019' },
  '020': { id: '020', src: '/photos/020.webp', width: 960, height: 1280, bgPrimary: '#c4b4aa', bgSecondary: '#c89991', accent: '#b0685f', alt: 'Photograph 020' },
  '021': { id: '021', src: '/photos/021.webp', width: 960, height: 960, bgPrimary: '#d3d5cf', bgSecondary: '#c9d0cf', accent: '#b1bdc0', alt: 'Photograph 021' },
  '022': { id: '022', src: '/photos/022.webp', width: 960, height: 960, bgPrimary: '#d5d2b8', bgSecondary: '#d6cfa3', accent: '#c6bc7b', alt: 'Photograph 022' },
  '023': { id: '023', src: '/photos/023.webp', width: 960, height: 1280, bgPrimary: '#cbc2c1', bgSecondary: '#d6a4aa', accent: '#c67986', alt: 'Photograph 023' },
  '024': { id: '024', src: '/photos/024.webp', width: 960, height: 1280, bgPrimary: '#c9c8b4', bgSecondary: '#d6c68a', accent: '#c6ae54', alt: 'Photograph 024' },
  '025': { id: '025', src: '/photos/025.webp', width: 960, height: 1280, bgPrimary: '#d0bbaf', bgSecondary: '#dea58e', accent: '#d27b5b', alt: 'Photograph 025' },
  '026': { id: '026', src: '/photos/026.webp', width: 960, height: 960, bgPrimary: '#d0c8ba', bgSecondary: '#d0a5a9', accent: '#bc7a85', alt: 'Photograph 026' },
  '027': { id: '027', src: '/photos/027.webp', width: 960, height: 1280, bgPrimary: '#d7bdab', bgSecondary: '#ebb282', accent: '#e59048', alt: 'Photograph 027' },
  '028': { id: '028', src: '/photos/028.webp', width: 960, height: 1280, bgPrimary: '#c6bbb3', bgSecondary: '#b9968c', accent: '#996458', alt: 'Photograph 028' },
  '029': { id: '029', src: '/photos/029.webp', width: 960, height: 960, bgPrimary: '#c9cfc2', bgSecondary: '#bac9ab', accent: '#9ab287', alt: 'Photograph 029' },
  '030': { id: '030', src: '/photos/030.webp', width: 960, height: 1280, bgPrimary: '#cec9c5', bgSecondary: '#c0aaac', accent: '#a38289', alt: 'Photograph 030' },
  '031': { id: '031', src: '/photos/031.webp', width: 960, height: 960, bgPrimary: '#d2d2bc', bgSecondary: '#d4ccaf', accent: '#c3b88f', alt: 'Photograph 031' },
  '032': { id: '032', src: '/photos/032.webp', width: 960, height: 1280, bgPrimary: '#c4b4aa', bgSecondary: '#c89b94', accent: '#af6c64', alt: 'Photograph 032' },
  '033': { id: '033', src: '/photos/033.webp', width: 960, height: 1280, bgPrimary: '#c9c9bc', bgSecondary: '#d0c597', accent: '#bcad68', alt: 'Photograph 033' },
  '034': { id: '034', src: '/photos/034.webp', width: 960, height: 1280, bgPrimary: '#c9c7ae', bgSecondary: '#c6c98e', accent: '#adb45a', alt: 'Photograph 034' },
  '035': { id: '035', src: '/photos/035.webp', width: 960, height: 1280, bgPrimary: '#d1b8ad', bgSecondary: '#dca18c', accent: '#ce7557', alt: 'Photograph 035' },
  '036': { id: '036', src: '/photos/036.webp', width: 960, height: 1280, bgPrimary: '#c5bdb3', bgSecondary: '#c3b3a3', accent: '#a8917b', alt: 'Photograph 036' },
  '037': { id: '037', src: '/photos/037.webp', width: 960, height: 960, bgPrimary: '#c9cfc2', bgSecondary: '#b9c8ac', accent: '#98b189', alt: 'Photograph 037' },
  '038': { id: '038', src: '/photos/038.webp', width: 960, height: 960, bgPrimary: '#bbbcb6', bgSecondary: '#d1caa6', accent: '#beb480', alt: 'Photograph 038' },
  '039': { id: '039', src: '/photos/039.webp', width: 960, height: 1280, bgPrimary: '#d0c7c2', bgSecondary: '#c0a19f', accent: '#a37475', alt: 'Photograph 039' },
  '040': { id: '040', src: '/photos/040.webp', width: 960, height: 1280, bgPrimary: '#d7cfc9', bgSecondary: '#ccb1ab', accent: '#b68d88', alt: 'Photograph 040' },
  '041': { id: '041', src: '/photos/041.webp', width: 960, height: 1280, bgPrimary: '#cabeb1', bgSecondary: '#d4baa0', accent: '#c29b77', alt: 'Photograph 041' },
  '042': { id: '042', src: '/photos/042.webp', width: 960, height: 1280, bgPrimary: '#c8b9b2', bgSecondary: '#c19387', accent: '#a45e50', alt: 'Photograph 042' },
  '043': { id: '043', src: '/photos/043.webp', width: 960, height: 1280, bgPrimary: '#c6c8b6', bgSecondary: '#c0c596', accent: '#a4ad67', alt: 'Photograph 043' },
  '044': { id: '044', src: '/photos/044.webp', width: 960, height: 960, bgPrimary: '#cbbead', bgSecondary: '#dfada6', accent: '#d38881', alt: 'Photograph 044' },
  '045': { id: '045', src: '/photos/045.webp', width: 960, height: 1280, bgPrimary: '#ccc3b7', bgSecondary: '#ccbaa7', accent: '#b79b81', alt: 'Photograph 045' },
  '046': { id: '046', src: '/photos/046.webp', width: 960, height: 960, bgPrimary: '#d1bcae', bgSecondary: '#e0ab8e', accent: '#d5835a', alt: 'Photograph 046' },
  '047': { id: '047', src: '/photos/047.webp', width: 960, height: 1280, bgPrimary: '#cdbab5', bgSecondary: '#daafb5', accent: '#cc8b98', alt: 'Photograph 047' },
  '048': { id: '048', src: '/photos/048.webp', width: 960, height: 960, bgPrimary: '#c9cac2', bgSecondary: '#c3cecf', accent: '#a8bac0', alt: 'Photograph 048' },
  '049': { id: '049', src: '/photos/049.webp', width: 960, height: 1280, bgPrimary: '#d1bdb1', bgSecondary: '#daa88e', accent: '#cc7f5a', alt: 'Photograph 049' },
  '050': { id: '050', src: '/photos/050.webp', width: 960, height: 1280, bgPrimary: '#cbb5b4', bgSecondary: '#e193a7', accent: '#d65e81', alt: 'Photograph 050' },
  '051': { id: '051', src: '/photos/051.webp', width: 960, height: 1280, bgPrimary: '#cbc4c1', bgSecondary: '#be9e9d', accent: '#a06f72', alt: 'Photograph 051' },
  '052': { id: '052', src: '/photos/052.webp', width: 960, height: 960, bgPrimary: '#cdc9b9', bgSecondary: '#c7b8a2', accent: '#ae9879', alt: 'Photograph 052' },
  '053': { id: '053', src: '/photos/053.webp', width: 960, height: 1280, bgPrimary: '#c3b9b1', bgSecondary: '#cda7a7', accent: '#b87e81', alt: 'Photograph 053' },
  '054': { id: '054', src: '/photos/054.webp', width: 960, height: 1280, bgPrimary: '#c6cabd', bgSecondary: '#c0cabf', accent: '#a4b4a8', alt: 'Photograph 054' },
  '055': { id: '055', src: '/photos/055.webp', width: 960, height: 1280, bgPrimary: '#d6bfad', bgSecondary: '#e8b587', accent: '#e29450', alt: 'Photograph 055' },
  '056': { id: '056', src: '/photos/056.webp', width: 960, height: 1280, bgPrimary: '#c2bab2', bgSecondary: '#d0adac', accent: '#bc8789', alt: 'Photograph 056' },
  '057': { id: '057', src: '/photos/057.webp', width: 960, height: 1280, bgPrimary: '#d5c6c4', bgSecondary: '#df98ae', accent: '#d3668d', alt: 'Photograph 057' },
  '058': { id: '058', src: '/photos/058.webp', width: 960, height: 1280, bgPrimary: '#c4b2aa', bgSecondary: '#c6928d', accent: '#ac5c59', alt: 'Photograph 058' },
  '059': { id: '059', src: '/photos/059.webp', width: 960, height: 1280, bgPrimary: '#cacbbc', bgSecondary: '#d1c9a0', accent: '#bdb276', alt: 'Photograph 059' },
  '060': { id: '060', src: '/photos/060.webp', width: 960, height: 1280, bgPrimary: '#d1c9c3', bgSecondary: '#c6aba7', accent: '#ac8382', alt: 'Photograph 060' },
  '061': { id: '061', src: '/photos/061.webp', width: 960, height: 960, bgPrimary: '#ccc3bd', bgSecondary: '#c3a4ab', accent: '#a87989', alt: 'Photograph 061' },
  '062': { id: '062', src: '/photos/062.webp', width: 960, height: 1280, bgPrimary: '#b9b3aa', bgSecondary: '#baafa2', accent: '#998a7a', alt: 'Photograph 062' },
  '063': { id: '063', src: '/photos/063.webp', width: 960, height: 1280, bgPrimary: '#d2beb2', bgSecondary: '#dba68d', accent: '#cd7c59', alt: 'Photograph 063' },
  '064': { id: '064', src: '/photos/064.webp', width: 960, height: 1280, bgPrimary: '#c5c2ab', bgSecondary: '#d6ce9d', accent: '#c6bb72', alt: 'Photograph 064' },
  '065': { id: '065', src: '/photos/065.webp', width: 960, height: 1280, bgPrimary: '#d4beae', bgSecondary: '#edbb83', accent: '#ea9d4a', alt: 'Photograph 065' },
  '066': { id: '066', src: '/photos/066.webp', width: 960, height: 960, bgPrimary: '#cdcfc9', bgSecondary: '#c4cdcf', accent: '#aab9c0', alt: 'Photograph 066' },
  '067': { id: '067', src: '/photos/067.webp', width: 960, height: 1280, bgPrimary: '#c2b2a8', bgSecondary: '#c69790', accent: '#ad645e', alt: 'Photograph 067' },
  '068': { id: '068', src: '/photos/068.webp', width: 960, height: 1280, bgPrimary: '#d7c0af', bgSecondary: '#e9b88b', accent: '#e39856', alt: 'Photograph 068' },
  '069': { id: '069', src: '/photos/069.webp', width: 960, height: 1280, bgPrimary: '#c0c1af', bgSecondary: '#c3c9a1', accent: '#a8b278', alt: 'Photograph 069' },
  '070': { id: '070', src: '/photos/070.webp', width: 960, height: 1280, bgPrimary: '#d2ccc3', bgSecondary: '#d0c2b6', accent: '#bca99a', alt: 'Photograph 070' },
  '071': { id: '071', src: '/photos/071.webp', width: 960, height: 1280, bgPrimary: '#c2bab1', bgSecondary: '#d0aba9', accent: '#bb8484', alt: 'Photograph 071' },
  '072': { id: '072', src: '/photos/072.webp', width: 960, height: 1280, bgPrimary: '#c0b1a7', bgSecondary: '#c2968e', accent: '#a6625b', alt: 'Photograph 072' },
  '073': { id: '073', src: '/photos/073.webp', width: 960, height: 960, bgPrimary: '#c7cec1', bgSecondary: '#b9c9b3', accent: '#98b295', alt: 'Photograph 073' },
  '074': { id: '074', src: '/photos/074.webp', width: 960, height: 1280, bgPrimary: '#c1b2a8', bgSecondary: '#c49a91', accent: '#a9695f', alt: 'Photograph 074' },
  '075': { id: '075', src: '/photos/075.webp', width: 960, height: 1280, bgPrimary: '#cfc9c6', bgSecondary: '#c2a3a2', accent: '#a6777a', alt: 'Photograph 075' },
  '076': { id: '076', src: '/photos/076.webp', width: 960, height: 1280, bgPrimary: '#d4bfaf', bgSecondary: '#eebb83', accent: '#eb9d49', alt: 'Photograph 076' },
  '077': { id: '077', src: '/photos/077.webp', width: 960, height: 1280, bgPrimary: '#c9cbba', bgSecondary: '#d1c997', accent: '#beb269', alt: 'Photograph 077' },
  '078': { id: '078', src: '/photos/078.webp', width: 960, height: 960, bgPrimary: '#d1d2c8', bgSecondary: '#c4cbc0', accent: '#a9b5a9', alt: 'Photograph 078' },
  '079': { id: '079', src: '/photos/079.webp', width: 960, height: 1279, bgPrimary: '#d9c0c0', bgSecondary: '#ee92b1', accent: '#ea5d91', alt: 'Photograph 079' },
  '080': { id: '080', src: '/photos/080.webp', width: 960, height: 1280, bgPrimary: '#cfcac7', bgSecondary: '#c2a5a6', accent: '#a67b80', alt: 'Photograph 080' },
  '081': { id: '081', src: '/photos/081.webp', width: 960, height: 1280, bgPrimary: '#d0c8c6', bgSecondary: '#c29d9e', accent: '#a76e74', alt: 'Photograph 081' },
  '082': { id: '082', src: '/photos/082.webp', width: 960, height: 1280, bgPrimary: '#ccaeb0', bgSecondary: '#e793aa', accent: '#e05e86', alt: 'Photograph 082' },
  '083': { id: '083', src: '/photos/083.webp', width: 960, height: 1280, bgPrimary: '#d6cdc7', bgSecondary: '#d3afac', accent: '#c18a8a', alt: 'Photograph 083' },
  '084': { id: '084', src: '/photos/084.webp', width: 960, height: 1280, bgPrimary: '#d9c1b0', bgSecondary: '#ecbb8b', accent: '#e79d55', alt: 'Photograph 084' },
  '085': { id: '085', src: '/photos/085.webp', width: 960, height: 960, bgPrimary: '#c7c0ac', bgSecondary: '#d5c3a4', accent: '#c4a97d', alt: 'Photograph 085' },
  '086': { id: '086', src: '/photos/086.webp', width: 960, height: 1280, bgPrimary: '#d7c0ad', bgSecondary: '#e9b788', accent: '#e49751', alt: 'Photograph 086' },
  '087': { id: '087', src: '/photos/087.webp', width: 960, height: 1280, bgPrimary: '#c7b7b0', bgSecondary: '#c18f87', accent: '#a45850', alt: 'Photograph 087' },
  '088': { id: '088', src: '/photos/088.webp', width: 960, height: 1280, bgPrimary: '#d2bfb3', bgSecondary: '#eabd90', accent: '#e5a05e', alt: 'Photograph 088' },
  '089': { id: '089', src: '/photos/089.webp', width: 960, height: 960, bgPrimary: '#ded4c4', bgSecondary: '#dccaae', accent: '#cfb58c', alt: 'Photograph 089' },
  '090': { id: '090', src: '/photos/090.webp', width: 960, height: 1280, bgPrimary: '#cac0b5', bgSecondary: '#d0bcaa', accent: '#bb9f86', alt: 'Photograph 090' },
  '091': { id: '091', src: '/photos/091.webp', width: 960, height: 960, bgPrimary: '#c9c0ad', bgSecondary: '#cab593', accent: '#b39362', alt: 'Photograph 091' },
  '092': { id: '092', src: '/photos/092.webp', width: 960, height: 960, bgPrimary: '#bfc0af', bgSecondary: '#c2be9d', accent: '#a6a272', alt: 'Photograph 092' },
  '093': { id: '093', src: '/photos/093.webp', width: 960, height: 1280, bgPrimary: '#cfb6a9', bgSecondary: '#dfa489', accent: '#d37953', alt: 'Photograph 093' },
  '094': { id: '094', src: '/photos/094.webp', width: 960, height: 960, bgPrimary: '#d3d4c9', bgSecondary: '#c9d0bf', accent: '#b2bda7', alt: 'Photograph 094' },
  '095': { id: '095', src: '/photos/095.webp', width: 960, height: 1280, bgPrimary: '#cec6b2', bgSecondary: '#c7d0a6', accent: '#aebe80', alt: 'Photograph 095' },
  '096': { id: '096', src: '/photos/096.webp', width: 960, height: 1280, bgPrimary: '#d2c8c4', bgSecondary: '#d1aaa9', accent: '#bd8285', alt: 'Photograph 096' },
  '097': { id: '097', src: '/photos/097.webp', width: 960, height: 1280, bgPrimary: '#d1ceca', bgSecondary: '#c2b1aa', accent: '#a68e87', alt: 'Photograph 097' },
  '098': { id: '098', src: '/photos/098.webp', width: 960, height: 540, bgPrimary: '#d9c2a9', bgSecondary: '#eec880', accent: '#ecb245', alt: 'Photograph 098' },
  '099': { id: '099', src: '/photos/099.webp', width: 960, height: 1280, bgPrimary: '#cbb5b4', bgSecondary: '#e193a7', accent: '#d65e81', alt: 'Photograph 099' },
  '100': { id: '100', src: '/photos/100.webp', width: 960, height: 1280, bgPrimary: '#cbc5c4', bgSecondary: '#c8a4a8', accent: '#b07983', alt: 'Photograph 100' },
  '101': { id: '101', src: '/photos/101.webp', width: 960, height: 1280, bgPrimary: '#c2bab0', bgSecondary: '#ceaba8', accent: '#b98483', alt: 'Photograph 101' },
};

export const ALBUM_PAGES: AlbumPage[] = [
  { pageNumber: 1, chapter: "শাপলার বিল", layout: 'single', photos: [PHOTO_MAP['070']], quoteBn: "কুয়াশা ভেজা ভোরে শান্ত জলের ওপর ফুটে থাকা শাপলা।", bgPrimary: '#d2ccc3', bgSecondary: '#d0c2b6', accent: '#bca99a' },
  { pageNumber: 2, chapter: "শাপলার বিল", layout: 'duo-staggered', photos: [PHOTO_MAP['002'], PHOTO_MAP['015']], quoteBn: "নৌকার গলুইয়ে বসে হাতে একগুচ্ছ গোলাপি শাপলা।", bgPrimary: '#d2cac6', bgSecondary: '#e78eae', accent: '#ae8387' },
  { pageNumber: 3, chapter: "শাপলার বিল", layout: 'single', photos: [PHOTO_MAP['023']], quoteBn: "সকালের নরম রোদে ফুটে থাকা ফুল আর স্নিগ্ধ হাসি।", bgPrimary: '#cbc2c1', bgSecondary: '#d6a4aa', accent: '#c67986' },
  { pageNumber: 4, chapter: "শাপলার বিল", layout: 'duo-side', photos: [PHOTO_MAP['030'], PHOTO_MAP['060']], quoteBn: "ভোরের মৃদু আলোয় ভরে থাকা শান্ত এক বিল।", bgPrimary: '#cec9c5', bgSecondary: '#c6aba7', accent: '#a38289' },
  { pageNumber: 5, chapter: "শাপলার বিল", layout: 'duo-staggered', photos: [PHOTO_MAP['039'], PHOTO_MAP['051']], quoteBn: "দুই হাত ভরে তুলে নেওয়া ভোরের তাজা শাপলা।", bgPrimary: '#d0c7c2', bgSecondary: '#be9e9d', accent: '#a37475' },
  { pageNumber: 6, chapter: "শাপলার বিল", layout: 'single', photos: [PHOTO_MAP['040']], quoteBn: "দিগন্তজোড়া ফুলের মাঝে চুপচাপ বসে থাকা এক সকাল।", bgPrimary: '#d7cfc9', bgSecondary: '#ccb1ab', accent: '#b68d88' },
  { pageNumber: 7, chapter: "শাপলার বিল", layout: 'duo-side', photos: [PHOTO_MAP['050'], PHOTO_MAP['099']], quoteBn: "পাপড়ির গায়ে লেগে থাকা শিশির আর নীল ওড়নার ছায়া।", bgPrimary: '#cbb5b4', bgSecondary: '#e193a7', accent: '#d65e81' },
  { pageNumber: 8, chapter: "শাপলার বিল", layout: 'duo-staggered', photos: [PHOTO_MAP['075'], PHOTO_MAP['080']], quoteBn: "হালকা বাতাসে এলোমেলো চুল আর হাতে ধরা শাপলা।", bgPrimary: '#cfc9c6', bgSecondary: '#c2a5a6', accent: '#a6777a' },
  { pageNumber: 9, chapter: "শাপলার বিল", layout: 'single', photos: [PHOTO_MAP['079']], quoteBn: "স্থির জলের আয়নায় ফুটে ওঠা একগুচ্ছ গোলাপি রঙ।", bgPrimary: '#d9c0c0', bgSecondary: '#ee92b1', accent: '#ea5d91' },
  { pageNumber: 10, chapter: "শাপলার বিল", layout: 'duo-side', photos: [PHOTO_MAP['081'], PHOTO_MAP['083']], quoteBn: "ফুলের মৃদু গন্ধে চোখ বুজে হারিয়ে যাওয়া মুহূর্ত।", bgPrimary: '#d0c8c6', bgSecondary: '#d3afac', accent: '#a76e74' },
  { pageNumber: 11, chapter: "শাপলার বিল", layout: 'single', photos: [PHOTO_MAP['082']], quoteBn: "অজস্র গোলাপি পাপড়ির আড়ালে শান্ত এক সকাল।", bgPrimary: '#ccaeb0', bgSecondary: '#e793aa', accent: '#e05e86' },
  { pageNumber: 12, chapter: "শাপলার বিল", layout: 'duo-staggered', photos: [PHOTO_MAP['096'], PHOTO_MAP['097']], quoteBn: "শাপলার বিলে ভেসে থাকা নৌকায় নিরিবিলি সময়।", bgPrimary: '#d2c8c4', bgSecondary: '#c2b1aa', accent: '#bd8285' },
  { pageNumber: 13, chapter: "শাপলার বিল", layout: 'single', photos: [PHOTO_MAP['100']], quoteBn: "এই ভোরের আলো আর ফুলের রঙ মনে থেকে যাবে।", bgPrimary: '#cbc5c4', bgSecondary: '#c8a4a8', accent: '#b07983' },
  { pageNumber: 14, chapter: "শরতের কাশবন", layout: 'single', photos: [PHOTO_MAP['007']], quoteBn: "নীল আকাশে সাদা মেঘ আর কাশবনের নরম ঢেউ।", bgPrimary: '#d1d3ca', bgSecondary: '#c7d1cc', accent: '#aebfbc' },
  { pageNumber: 15, chapter: "শরতের কাশবন", layout: 'duo-side', photos: [PHOTO_MAP['021'], PHOTO_MAP['048']], quoteBn: "বাতাসে দুলতে থাকা কাশফুল আর শরতের স্নিগ্ধ রোদ।", bgPrimary: '#d3d5cf', bgSecondary: '#c3cecf', accent: '#b1bdc0' },
  { pageNumber: 16, chapter: "শরতের কাশবন", layout: 'single', photos: [PHOTO_MAP['022']], quoteBn: "নদীর পাড়ে সবুজ ঘাসে বসে থাকা শান্ত বিকেল।", bgPrimary: '#d5d2b8', bgSecondary: '#d6cfa3', accent: '#c6bc7b' },
  { pageNumber: 17, chapter: "শরতের কাশবন", layout: 'duo-staggered', photos: [PHOTO_MAP['029'], PHOTO_MAP['037']], quoteBn: "মেঘের ছায়া নেমে আসা খোলা আকাশের নিচে।", bgPrimary: '#c9cfc2', bgSecondary: '#b9c8ac', accent: '#9ab287' },
  { pageNumber: 18, chapter: "শরতের কাশবন", layout: 'single', photos: [PHOTO_MAP['034']], quoteBn: "পুকুরের শান্ত জলে সবুজের ছায়া আর নীরবতা।", bgPrimary: '#c9c7ae', bgSecondary: '#c6c98e', accent: '#adb45a' },
  { pageNumber: 19, chapter: "শরতের কাশবন", layout: 'duo-side', photos: [PHOTO_MAP['043'], PHOTO_MAP['066']], quoteBn: "নারকেল পাতার ফাঁকে রোদ আর শরতের মৃদু বাতাস।", bgPrimary: '#c6c8b6', bgSecondary: '#c4cdcf', accent: '#a4ad67' },
  { pageNumber: 20, chapter: "শরতের কাশবন", layout: 'duo-staggered', photos: [PHOTO_MAP['073'], PHOTO_MAP['078']], quoteBn: "সাদা মেঘের নিচে কাশবনের মাঝে স্থির এক বিকেল।", bgPrimary: '#c7cec1', bgSecondary: '#c4cbc0', accent: '#98b295' },
  { pageNumber: 21, chapter: "শরতের কাশবন", layout: 'duo-side', photos: [PHOTO_MAP['089'], PHOTO_MAP['091']], quoteBn: "পা ছুঁয়ে বয়ে যাওয়া নদীর জল আর একটি কাশফুল।", bgPrimary: '#ded4c4', bgSecondary: '#cab593', accent: '#cfb58c' },
  { pageNumber: 22, chapter: "শরতের কাশবন", layout: 'single', photos: [PHOTO_MAP['094']], quoteBn: "সেদিন আকাশটা সত্যিই একটু বেশি নীল ছিল।", bgPrimary: '#d3d4c9', bgSecondary: '#c9d0bf', accent: '#b2bda7' },
  { pageNumber: 23, chapter: "মাটির শিল্পালয়", layout: 'single', photos: [PHOTO_MAP['016']], quoteBn: "রঙ লাগার আগেই রোদের আলোয় জেগে ওঠা কাঁচা মাটি।", bgPrimary: '#cec5af', bgSecondary: '#d5cf9d', accent: '#c4bc72' },
  { pageNumber: 24, chapter: "মাটির শিল্পালয়", layout: 'duo-staggered', photos: [PHOTO_MAP['019'], PHOTO_MAP['062']], quoteBn: "শিল্পালয়ের আলোছায়ায় গড়ে ওঠা নিখুঁত দেবীপ্রতিমা।", bgPrimary: '#cbc2b4', bgSecondary: '#baafa2', accent: '#c0a375' },
  { pageNumber: 25, chapter: "মাটির শিল্পালয়", layout: 'single', photos: [PHOTO_MAP['036']], quoteBn: "মাটির মুখাবয়বের পাশে লুকিয়ে থাকা মৃদু হাসি।", bgPrimary: '#c5bdb3', bgSecondary: '#c3b3a3', accent: '#a8917b' },
  { pageNumber: 26, chapter: "মাটির শিল্পালয়", layout: 'single', photos: [PHOTO_MAP['041']], quoteBn: "দুই হাতে পরম যত্নে ধরে রাখা মাটির প্রশান্ত মুখ।", bgPrimary: '#cabeb1', bgSecondary: '#d4baa0', accent: '#c29b77' },
  { pageNumber: 27, chapter: "মাটির শিল্পালয়", layout: 'duo-side', photos: [PHOTO_MAP['045'], PHOTO_MAP['064']], quoteBn: "কাঁচা মাটির গন্ধ আর শরতের নরম রোদ।", bgPrimary: '#ccc3b7', bgSecondary: '#d6ce9d', accent: '#b79b81' },
  { pageNumber: 28, chapter: "মাটির শিল্পালয়", layout: 'duo-staggered', photos: [PHOTO_MAP['090'], PHOTO_MAP['095']], quoteBn: "রঙহীন মাটির মাঝেও ফুটে ওঠা অনন্য সৌন্দর্য।", bgPrimary: '#cac0b5', bgSecondary: '#c7d0a6', accent: '#bb9f86' },
  { pageNumber: 29, chapter: "সোনালী মাঠ", layout: 'single', photos: [PHOTO_MAP['011']], quoteBn: "সোনালী ধানের ক্ষেতে আকাশী রঙের শান্ত উপস্থিতি।", bgPrimary: '#c6cabe', bgSecondary: '#c5ccbd', accent: '#aab8a3' },
  { pageNumber: 30, chapter: "সোনালী মাঠ", layout: 'duo-side', photos: [PHOTO_MAP['024'], PHOTO_MAP['077']], quoteBn: "পাকা ধানের শীষে বুলিয়ে দেওয়া চুড়ি পরা হাত।", bgPrimary: '#c9c8b4', bgSecondary: '#d1c997', accent: '#c6ae54' },
  { pageNumber: 31, chapter: "সোনালী মাঠ", layout: 'duo-staggered', photos: [PHOTO_MAP['033'], PHOTO_MAP['054']], quoteBn: "বাতাসে দুলছে সোনালী ধান আর নির্মল এক বিকেল।", bgPrimary: '#c9c9bc', bgSecondary: '#c0cabf', accent: '#bcad68' },
  { pageNumber: 32, chapter: "সোনালী মাঠ", layout: 'duo-side', photos: [PHOTO_MAP['059'], PHOTO_MAP['069']], quoteBn: "সবুজ আর সোনালীর মাঝে এক ফালি শান্ত রোদ।", bgPrimary: '#cacbbc', bgSecondary: '#c3c9a1', accent: '#bdb276' },
  { pageNumber: 33, chapter: "ছায়াঘেরা পথ", layout: 'single', photos: [PHOTO_MAP['061']], quoteBn: "এক কাপ গরম চা আর পাশে রাখা একটি গোলাপি ফুল।", bgPrimary: '#ccc3bd', bgSecondary: '#c3a4ab', accent: '#a87989' },
  { pageNumber: 34, chapter: "ছায়াঘেরা পথ", layout: 'duo-staggered', photos: [PHOTO_MAP['006'], PHOTO_MAP['026']], quoteBn: "গাছের ছায়ায় কাঠের টেবিলে নিরিবিলি এক দুপুর।", bgPrimary: '#d1c8bc', bgSecondary: '#d0a5a9', accent: '#be7a84' },
  { pageNumber: 35, chapter: "ছায়াঘেরা পথ", layout: 'duo-side', photos: [PHOTO_MAP['009'], PHOTO_MAP['044']], quoteBn: "কোঁকড়ানো চুলে গোঁজা ফুল আর আঙুলের কোমল স্পর্শ।", bgPrimary: '#d0c3b0', bgSecondary: '#dfada6', accent: '#c69074' },
  { pageNumber: 36, chapter: "ছায়াঘেরা পথ", layout: 'duo-staggered', photos: [PHOTO_MAP['013'], PHOTO_MAP['085']], quoteBn: "পুরনো গাছের গায়ে রাখা ফুল আর শান্ত চাহনি।", bgPrimary: '#c9c2ad', bgSecondary: '#d5c3a4', accent: '#caa87b' },
  { pageNumber: 37, chapter: "ছায়াঘেরা পথ", layout: 'single', photos: [PHOTO_MAP['031']], quoteBn: "সবুজ গাছের ছায়ার নিচে ধীর পায়ে হেঁটে যাওয়া।", bgPrimary: '#d2d2bc', bgSecondary: '#d4ccaf', accent: '#c3b88f' },
  { pageNumber: 38, chapter: "ছায়াঘেরা পথ", layout: 'single', photos: [PHOTO_MAP['038']], quoteBn: "নীল হলুদ কাঠের দরজার সামনে পেছন ফিরে তাকানো।", bgPrimary: '#bbbcb6', bgSecondary: '#d1caa6', accent: '#beb480' },
  { pageNumber: 39, chapter: "ছায়াঘেরা পথ", layout: 'duo-side', photos: [PHOTO_MAP['052'], PHOTO_MAP['092']], quoteBn: "ছায়াঘেরা পথের ধারে থমকে থাকা কিছু মুহূর্ত।", bgPrimary: '#cdc9b9', bgSecondary: '#c2be9d', accent: '#ae9879' },
  { pageNumber: 40, chapter: "শারদীয়া সকাল", layout: 'single', photos: [PHOTO_MAP['098']], quoteBn: "হলুদ শাড়ির ভাঁজে লাল চুড়ির কোমল স্পর্শ।", bgPrimary: '#d9c2a9', bgSecondary: '#eec880', accent: '#ecb245' },
  { pageNumber: 41, chapter: "শারদীয়া সকাল", layout: 'duo-side', photos: [PHOTO_MAP['005'], PHOTO_MAP['017']], quoteBn: "লাল পাড় হলুদ শাড়িতে শরতের উজ্জ্বল সকাল।", bgPrimary: '#d6bead', bgSecondary: '#eab688', accent: '#e4934c' },
  { pageNumber: 42, chapter: "শারদীয়া সকাল", layout: 'duo-staggered', photos: [PHOTO_MAP['027'], PHOTO_MAP['055']], quoteBn: "ঢাকের বাদ্যি আর ধূপের গন্ধে ভরা পূজার দিন।", bgPrimary: '#d7bdab', bgSecondary: '#e8b587', accent: '#e59048' },
  { pageNumber: 43, chapter: "শারদীয়া সকাল", layout: 'single', photos: [PHOTO_MAP['065']], quoteBn: "আলোকিত প্রতিমার সামনে দাঁড়িয়ে থাকা স্নিগ্ধ মুহূর্ত।", bgPrimary: '#d4beae', bgSecondary: '#edbb83', accent: '#ea9d4a' },
  { pageNumber: 44, chapter: "শারদীয়া সকাল", layout: 'duo-side', photos: [PHOTO_MAP['068'], PHOTO_MAP['076']], quoteBn: "হলুদের উষ্ণতা আর উৎসবের নির্মল আনন্দ।", bgPrimary: '#d7c0af', bgSecondary: '#eebb83', accent: '#e39856' },
  { pageNumber: 45, chapter: "শারদীয়া সকাল", layout: 'single', photos: [PHOTO_MAP['084']], quoteBn: "চোখ নামিয়ে মৃদু হাসি আর প্রশান্ত নীরবতা।", bgPrimary: '#d9c1b0', bgSecondary: '#ecbb8b', accent: '#e79d55' },
  { pageNumber: 46, chapter: "শারদীয়া সকাল", layout: 'duo-staggered', photos: [PHOTO_MAP['086'], PHOTO_MAP['088']], quoteBn: "পূজার রঙিন সাজ আর সকালের পবিত্র আলো।", bgPrimary: '#d7c0ad', bgSecondary: '#eabd90', accent: '#e49751' },
  { pageNumber: 47, chapter: "উৎসবের সন্ধ্যা", layout: 'single', photos: [PHOTO_MAP['003']], quoteBn: "সন্ধ্যার আলোয় লাল শাড়িতে উৎসবের উজ্জ্বলতা।", bgPrimary: '#d2bfb4', bgSecondary: '#dca68e', accent: '#ce7c5b' },
  { pageNumber: 48, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-side', photos: [PHOTO_MAP['001'], PHOTO_MAP['008']], quoteBn: "প্রতিমার সোনালী আলোর নিচে হাসিমুখে কাটানো সন্ধ্যা।", bgPrimary: '#d1bbab', bgSecondary: '#dca48e', accent: '#d58953' },
  { pageNumber: 49, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-staggered', photos: [PHOTO_MAP['004'], PHOTO_MAP['010']], quoteBn: "আলো ঝলমলে মণ্ডপের মাঝে চেনা সেই হাসি।", bgPrimary: '#c2b4ab', bgSecondary: '#c59991', accent: '#a6665f' },
  { pageNumber: 50, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-side', photos: [PHOTO_MAP['014'], PHOTO_MAP['025']], quoteBn: "লাল শাড়ির আঁচলে জড়িয়ে থাকা পূজার রাত।", bgPrimary: '#d1bcb0', bgSecondary: '#dea58e', accent: '#ca7957' },
  { pageNumber: 51, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-staggered', photos: [PHOTO_MAP['020'], PHOTO_MAP['032']], quoteBn: "কথা, হাসি আর সন্ধ্যার মৃদু কোলাহল।", bgPrimary: '#c4b4aa', bgSecondary: '#c89b94', accent: '#b0685f' },
  { pageNumber: 52, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-side', photos: [PHOTO_MAP['035'], PHOTO_MAP['046']], quoteBn: "উৎসবের আলোর সামনে ধরে রাখা আনন্দঘন সময়।", bgPrimary: '#d1b8ad', bgSecondary: '#e0ab8e', accent: '#ce7557' },
  { pageNumber: 53, chapter: "উৎসবের সন্ধ্যা", layout: 'single', photos: [PHOTO_MAP['058']], quoteBn: "ভিড়ের মাঝেও শান্ত, সমাহিত এক দৃষ্টি।", bgPrimary: '#c4b2aa', bgSecondary: '#c6928d', accent: '#ac5c59' },
  { pageNumber: 54, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-staggered', photos: [PHOTO_MAP['049'], PHOTO_MAP['063']], quoteBn: "সন্ধ্যারতির আলোয় লাল আর সোনালী রঙের মায়া।", bgPrimary: '#d1bdb1', bgSecondary: '#dba68d', accent: '#cc7f5a' },
  { pageNumber: 55, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-side', photos: [PHOTO_MAP['067'], PHOTO_MAP['072']], quoteBn: "হাসির রেখায় আঁকা উৎসবের সুন্দর রাত।", bgPrimary: '#c2b2a8', bgSecondary: '#c2968e', accent: '#ad645e' },
  { pageNumber: 56, chapter: "উৎসবের সন্ধ্যা", layout: 'duo-staggered', photos: [PHOTO_MAP['074'], PHOTO_MAP['093']], quoteBn: "আলো নিভে গেলেও মনের ভেতর থেকে যাওয়া স্মৃতি।", bgPrimary: '#c1b2a8', bgSecondary: '#dfa489', accent: '#a9695f' },
  { pageNumber: 57, chapter: "শেষ আলোর মায়া", layout: 'duo-side', photos: [PHOTO_MAP['012'], PHOTO_MAP['028']], quoteBn: "উৎসবের গোধূলিতে উষ্ণ রঙের সহজ হাসি।", bgPrimary: '#c6b7ac', bgSecondary: '#b9968c', accent: '#b06352' },
  { pageNumber: 58, chapter: "শেষ আলোর মায়া", layout: 'duo-staggered', photos: [PHOTO_MAP['042'], PHOTO_MAP['087']], quoteBn: "ভিড়ের পথ পেরিয়েও চোখে লেগে থাকা আন্তরিকতা।", bgPrimary: '#c8b9b2', bgSecondary: '#c18f87', accent: '#a45e50' },
  { pageNumber: 59, chapter: "শেষ আলোর মায়া", layout: 'single', photos: [PHOTO_MAP['057']], quoteBn: "গোলাপি আভার মাঝে স্থির হয়ে থাকা এক মুহূর্ত।", bgPrimary: '#d5c6c4', bgSecondary: '#df98ae', accent: '#d3668d' },
  { pageNumber: 60, chapter: "শেষ আলোর মায়া", layout: 'single', photos: [PHOTO_MAP['047']], quoteBn: "শুকনো গোলাপের রঙের শাড়িতে শান্ত বসে থাকা।", bgPrimary: '#cdbab5', bgSecondary: '#daafb5', accent: '#cc8b98' },
  { pageNumber: 61, chapter: "শেষ আলোর মায়া", layout: 'duo-side', photos: [PHOTO_MAP['018'], PHOTO_MAP['053']], quoteBn: "রাতের স্নিগ্ধ আলোয় গোলাপি শাড়ির আভিজাত্য।", bgPrimary: '#c3bbb3', bgSecondary: '#cda7a7', accent: '#ba8286' },
  { pageNumber: 62, chapter: "শেষ আলোর মায়া", layout: 'duo-staggered', photos: [PHOTO_MAP['056'], PHOTO_MAP['071']], quoteBn: "কোলাহল থেমে যাওয়ার পর নেমে আসা প্রশান্তি।", bgPrimary: '#c2bab2', bgSecondary: '#d0aba9', accent: '#bc8789' },
  { pageNumber: 63, chapter: "শেষ আলোর মায়া", layout: 'single', photos: [PHOTO_MAP['101']], quoteBn: "সময়ের পাতায় সযত্নে রাখা শেষ আলোর স্মৃতি।", bgPrimary: '#c2bab0', bgSecondary: '#ceaba8', accent: '#b98483' },
];

export const ALBUM_PHOTOS: AlbumPhoto[] = ALBUM_PAGES.flatMap((p) => p.photos);

/** Lookup each photo's matched Bengali caption for the Lightbox */
export const PHOTO_CAPTION_BY_ID: Record<string, string> = Object.fromEntries(
  ALBUM_PAGES.flatMap((p) => p.photos.map((ph) => [ph.id, p.quoteBn]))
);

/**
 * Eight delicate chapter keepsake tokens tucked naturally onto the opening
 * page of each chapter (zero em-dashes, one consistent quiet Bengali voice).
 */
export const CHAPTER_TOKENS: Record<string, { label: string; note: string }> = {
  'শাপলার বিল': {
    label: 'প্রথম স্মৃতি',
    note: 'ভোরের কুয়াশা আর গোলাপি শাপলার এই সকালটা আজও মনে পড়লে মন শান্ত হয়ে যায়।',
  },
  'শরতের কাশবন': {
    label: 'শরতের চিঠি',
    note: 'সাদা মেঘ আর কাশফুলের মতোই তোমার উপস্থিতি ছিল হালকা ও স্নিগ্ধ।',
  },
  'মাটির শিল্পালয়': {
    label: 'শিল্পের নীরবতা',
    note: 'রঙ ছাড়াই কাঁচা মাটিতে যেমন মায়া থাকে, কিছু মানুষের সৌন্দর্যও ঠিক তেমন।',
  },
  'সোনালী মাঠ': {
    label: 'হেমন্তের রোদ',
    note: 'কোনো তাড়া ছাড়া একটি খোলা মাঠ আর নরম রোদের বিকেল।',
  },
  'ছায়াঘেরা পথ': {
    label: 'এক কাপ চা',
    note: 'একটি ফুল আর এক কাপ চায়ের মতো ছোট মুহূর্তগুলোই সবচেয়ে বেশি মনে থাকে।',
  },
  'শারদীয়া সকাল': {
    label: 'সকালের আলো',
    note: 'হলুদ শাড়ি আর লাল চুড়ির এই সকালগুলো ছিল উৎসবের সবচেয়ে সুন্দর অংশ।',
  },
  'উৎসবের সন্ধ্যা': {
    label: 'আলোর সন্ধ্যা',
    note: 'হাজার মানুষের ভিড়ের মাঝেও তোমার হাসিটা আলাদা করে চোখে পড়ত।',
  },
  'শেষ আলোর মায়া': {
    label: 'শেষের প্রশান্তি',
    note: 'সব কোলাহল থেমে যাওয়ার পর যে নীরব সম্মান থেকে যায়, এই পাতাগুলো তারই জন্য।',
  },
};

export const OPENING_DEDICATION = {
  eyebrowBn: 'একটি ছোট্ট অ্যালবাম',
  titleBn: 'সব কথা বলা হয়ে ওঠে না।',
  subtitleBn: 'তাই কিছু প্রিয় দিন চুপচাপ এই পাতাগুলোতে রেখে দিলাম।',
  hintBn: 'ডানে-বামে টেনে বা ট্যাপ করে পাতা উল্টাও',
};

export const CLOSING_TOKEN = {
  sealedLabel: 'শেষ পাতা',
  sealedHint: 'খুলতে ট্যাপ করো',
  lines: [
    'বইয়ের ভাঁজে রাখা শুকনো ফুলের মতোই এই দিনগুলো যত্নে রইল।',
    'সব কিছু আগের মতো না থাকলেও, তোমার দেওয়া প্রতিটি ফুল আর সুন্দর সময়গুলোর জন্য মন থেকে ধন্যবাদ।',
    'যেখানেই থাকো, ভালো থেকো।',
  ],
  signature: 'রোহান',
};
