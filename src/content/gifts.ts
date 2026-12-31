import type { AlbumPhoto } from './album';

export interface GiftVideo {
  id: string;
  src: string;
  poster: string;
  width: number;
  height: number;
  hasAudio: boolean;
  bgPrimary: string;
  bgSecondary: string;
  accent: string;
}

export type GiftPageLayout = 'single' | 'duo-side' | 'duo-staggered' | 'video';

export interface GiftPage {
  id: string;
  chapter: string;
  layout: GiftPageLayout;
  photos?: AlbumPhoto[];
  video?: GiftVideo;
  quoteBn: string;
  bgPrimary: string;
  bgSecondary: string;
  accent: string;
}

export const GIFTS_DIVIDER = {
  eyebrowBn: 'আলাদা কিছু পাতা',
  titleBn: 'তোমার দেওয়া উপহার',
  subtitleBn:
    'প্রতিদিন তুমি যে ফুল, আঁকা ছবি আর ছোট্ট মুহূর্তগুলো পাঠাতে, সব আমি আলাদা করে জমিয়ে রেখেছি।',
  ctaBn: 'উপহারগুলো দেখো',
};

const G: Record<string, AlbumPhoto> = {
  g01: { id: 'g01', src: '/gifts/g01.webp', width: 960, height: 1280, bgPrimary: '#c7d3b4', bgSecondary: '#b1c59a', accent: '#66803f', alt: 'তোমার দেওয়া সাদা জবা' },
  g02: { id: 'g02', src: '/gifts/g02.webp', width: 960, height: 1280, bgPrimary: '#bec7ad', bgSecondary: '#a4b18e', accent: '#4e5d3f', alt: 'একটি সাদা জবা ফুল' },
  g03: { id: 'g03', src: '/gifts/g03.webp', width: 960, height: 1280, bgPrimary: '#bdb9b3', bgSecondary: '#a29d98', accent: '#4b3f3f', alt: 'হাতের তালুতে তিনটি ছোট্ট গোলাপ' },
  g04: { id: 'g04', src: '/gifts/g04.webp', width: 720, height: 1280, bgPrimary: '#b7b6b2', bgSecondary: '#999996', accent: '#3f3f3f', alt: 'হাতে ধরা গোলাপি ও লাল গোলাপ' },
  g05: { id: 'g05', src: '/gifts/g05.webp', width: 960, height: 1280, bgPrimary: '#d2d8ba', bgSecondary: '#c2cba2', accent: '#848b44', alt: 'হলুদ ফুলের ছোট্ট উপহার' },
  g06: { id: 'g06', src: '/gifts/g06.webp', width: 720, height: 1280, bgPrimary: '#cdc8c0', bgSecondary: '#b9b4ab', accent: '#746254', alt: 'ছোট্ট সাদা ফুল' },
  g07: { id: 'g07', src: '/gifts/g07.webp', width: 720, height: 1280, bgPrimary: '#e4dacc', bgSecondary: '#dccebd', accent: '#b29074', alt: 'লালচে পাঁপড়ির ফুল' },
  g08: { id: 'g08', src: '/gifts/g08.webp', width: 960, height: 1280, bgPrimary: '#bebaae', bgSecondary: '#a39f90', accent: '#4e3f3f', alt: 'সোনালী কসমস ফুল' },
  g09: { id: 'g09', src: '/gifts/g09.webp', width: 720, height: 1280, bgPrimary: '#b8b5ae', bgSecondary: '#9a9790', accent: '#3f3f3f', alt: 'আঙুলের ডগায় শিউলি ফুল' },
  g10: { id: 'g10', src: '/gifts/g10.webp', width: 720, height: 1280, bgPrimary: '#dcd5cb', bgSecondary: '#d0c7bb', accent: '#9d8471', alt: 'তোমার হাতে আঁকা পেন্সিল স্কেচ' },
  g11: { id: 'g11', src: '/gifts/g11.webp', width: 720, height: 1280, bgPrimary: '#d3c9be', bgSecondary: '#c2b6a8', accent: '#85654e', alt: 'ছোট্ট বেগুনি ফুল' },
  g12: { id: 'g12', src: '/gifts/g12.webp', width: 960, height: 1280, bgPrimary: '#d0cbb5', bgSecondary: '#beb99b', accent: '#7d6a3f', alt: 'উজ্জ্বল গোলাপি জারবেরা' },
  g13: { id: 'g13', src: '/gifts/g13.webp', width: 720, height: 1280, bgPrimary: '#c6c0af', bgSecondary: '#b0a892', accent: '#644c3f', alt: 'সোনালী সূর্যমুখী ফুল' },
  g14: { id: 'g14', src: '/gifts/g14.webp', width: 720, height: 1245, bgPrimary: '#cec2be', bgSecondary: '#bbaba9', accent: '#785250', alt: 'এক ঝুড়ি বেগুনি শাপলা' },
  g15: { id: 'g15', src: '/gifts/g15.webp', width: 720, height: 1280, bgPrimary: '#cac7bd', bgSecondary: '#b5b2a6', accent: '#6e5e4b', alt: 'হাতে ধরা এক কাপ চা' },
  g16: { id: 'g16', src: '/gifts/g16.webp', width: 720, height: 1280, bgPrimary: '#e0d0c8', bgSecondary: '#d6c0b8', accent: '#a8766b', alt: 'কমলা জবা ফুল' },
  g17: { id: 'g17', src: '/gifts/g17.webp', width: 720, height: 1280, bgPrimary: '#d5d3cd', bgSecondary: '#c6c5bf', accent: '#8b8077', alt: 'খাতায় আঁকা স্কেচ' },
  g18: { id: 'g18', src: '/gifts/g18.webp', width: 715, height: 953, bgPrimary: '#d0ceb9', bgSecondary: '#bfbda1', accent: '#7e7342', alt: 'গোলাপি জবা' },
  g19: { id: 'g19', src: '/gifts/g19.webp', width: 720, height: 1280, bgPrimary: '#d9d2cf', bgSecondary: '#cbc3c2', accent: '#957d7c', alt: 'জলের ওপর গোলাপি শাপলা' },
  g20: { id: 'g20', src: '/gifts/g20.webp', width: 720, height: 960, bgPrimary: '#d2d7bc', bgSecondary: '#c2caa5', accent: '#848948', alt: 'একটি বাগানবিলাস ফুল' },
  g21: { id: 'g21', src: '/gifts/g21.webp', width: 720, height: 960, bgPrimary: '#d5d4b9', bgSecondary: '#c6c6a1', accent: '#8c8243', alt: 'একগুচ্ছ গোলাপি বাগানবিলাস' },
  g22: { id: 'g22', src: '/gifts/g22.webp', width: 960, height: 1280, bgPrimary: '#d5c8c5', bgSecondary: '#c6b4b2', accent: '#8c6260', alt: 'নৌকায় হাতে ধরা লাল শাপলা' },
  g23: { id: 'g23', src: '/gifts/g23.webp', width: 960, height: 1280, bgPrimary: '#d5d2bc', bgSecondary: '#c6c3a5', accent: '#8b7d49', alt: 'হাতভর্তি সাদা বাগানবিলাস' },
  g24: { id: 'g24', src: '/gifts/g24.webp', width: 960, height: 1280, bgPrimary: '#c4d2da', bgSecondary: '#acc3d2', accent: '#5d7d99', alt: 'নীল আকাশ ও সবুজ মাঠ' },
  g25: { id: 'g25', src: '/gifts/g25.webp', width: 960, height: 1280, bgPrimary: '#c6ccc5', bgSecondary: '#b0bab2', accent: '#646d60', alt: 'সবুজ চা বাগানের পথ' },
  g26: { id: 'g26', src: '/gifts/g26.webp', width: 960, height: 1280, bgPrimary: '#cbc9c0', bgSecondary: '#b7b5ac', accent: '#716355', alt: 'চা বাগানের গাছ' },
  g27: { id: 'g27', src: '/gifts/g27.webp', width: 720, height: 1280, bgPrimary: '#eae9e7', bgSecondary: '#e6e5e6', accent: '#c4b9bd', alt: 'সূর্যমুখী হাতে ছোট্ট ভূতের আঁকা' },
  g28: { id: 'g28', src: '/gifts/g28.webp', width: 720, height: 1280, bgPrimary: '#dcd3ca', bgSecondary: '#d0c4bb', accent: '#9e7e70', alt: 'ছোট্ট বিড়ালছানা' },
  g29: { id: 'g29', src: '/gifts/g29.webp', width: 960, height: 1280, bgPrimary: '#d4cbc2', bgSecondary: '#c5b9ae', accent: '#8a6a59', alt: 'নৌকায় হাতে ধরা কচুরিপানা ফুল' },
  g30: { id: 'g30', src: '/gifts/g30.webp', width: 540, height: 720, bgPrimary: '#ddcfc1', bgSecondary: '#d2beac', accent: '#a27456', alt: 'চুড়ি পরা হাতে বেগুনি ফুল' },
  g31: { id: 'g31', src: '/gifts/g31.webp', width: 960, height: 1280, bgPrimary: '#c8c7b7', bgSecondary: '#b3b39e', accent: '#69603f', alt: 'হালকা পীচ রঙের জবা' },
  g32: { id: 'g32', src: '/gifts/g32.webp', width: 960, height: 1280, bgPrimary: '#d0c8bc', bgSecondary: '#beb3a5', accent: '#7d6048', alt: 'গোলাপি চন্দ্রমল্লিকা' },
  g33: { id: 'g33', src: '/gifts/g33.webp', width: 715, height: 953, bgPrimary: '#d1cfbd', bgSecondary: '#c0bfa6', accent: '#81754b', alt: 'টবের বেগুনি ফুল' },
};

const V: Record<string, GiftVideo> = {
  v01: { id: 'v01', src: '/gifts/v01.mp4', poster: '/gifts/v01-poster.webp', width: 356, height: 638, hasAudio: true, bgPrimary: '#dfd5c4', bgSecondary: '#d5c7b1', accent: '#a7835e' },
  v02: { id: 'v02', src: '/gifts/v02.mp4', poster: '/gifts/v02-poster.webp', width: 360, height: 640, hasAudio: false, bgPrimary: '#b1aea9', bgSecondary: '#8f8d89', accent: '#3f3f3f' },
  v03: { id: 'v03', src: '/gifts/v03.mp4', poster: '/gifts/v03-poster.webp', width: 540, height: 960, hasAudio: false, bgPrimary: '#c7c2bd', bgSecondary: '#b1aaa6', accent: '#66514b' },
  v04: { id: 'v04', src: '/gifts/v04.mp4', poster: '/gifts/v04-poster.webp', width: 540, height: 960, hasAudio: false, bgPrimary: '#d1c0b9', bgSecondary: '#bfa7a0', accent: '#804b40' },
  v05: { id: 'v05', src: '/gifts/v05.mp4', poster: '/gifts/v05-poster.webp', width: 540, height: 960, hasAudio: false, bgPrimary: '#d1cbc4', bgSecondary: '#bfb8b1', accent: '#7f695f' },
  v06: { id: 'v06', src: '/gifts/v06.mp4', poster: '/gifts/v06-poster.webp', width: 540, height: 960, hasAudio: true, bgPrimary: '#cec5bd', bgSecondary: '#bcafa7', accent: '#79594d' },
};

const CH = 'তোমার দেওয়া উপহার';

export const GIFT_PAGES: GiftPage[] = [
  { id: 'gp-01', chapter: CH, layout: 'duo-side', photos: [G.g01, G.g02], quoteBn: 'সাদা জবার পাঁপড়িতে সকালের রোদ আর তোমার পাঠানো প্রথম ফুল।', bgPrimary: G.g01.bgPrimary, bgSecondary: G.g02.bgSecondary, accent: G.g01.accent },
  { id: 'gp-02', chapter: CH, layout: 'duo-staggered', photos: [G.g03, G.g04], quoteBn: 'হাতের তালুতে ছোট্ট গোলাপ আর তোমার নিরিবিলি যত্ন।', bgPrimary: G.g03.bgPrimary, bgSecondary: G.g04.bgSecondary, accent: G.g03.accent },
  { id: 'gp-03', chapter: CH, layout: 'duo-side', photos: [G.g05, G.g06], quoteBn: 'পথের ধার থেকে তুলে নেওয়া ছোট্ট ফুল, তবু আমার কাছে অনেক দামি।', bgPrimary: G.g05.bgPrimary, bgSecondary: G.g06.bgSecondary, accent: G.g05.accent },
  { id: 'gp-04', chapter: CH, layout: 'duo-staggered', photos: [G.g07, G.g08], quoteBn: 'রোদের রঙ মেখে থাকা হলুদ কসমস আর লালচে পাঁপড়ি।', bgPrimary: G.g07.bgPrimary, bgSecondary: G.g08.bgSecondary, accent: G.g07.accent },
  { id: 'gp-05', chapter: CH, layout: 'duo-side', photos: [G.g09, G.g11], quoteBn: 'আঙুলের ডগায় ধরে রাখা ছোট্ট শিউলি আর বেগুনি ফুল।', bgPrimary: G.g09.bgPrimary, bgSecondary: G.g11.bgSecondary, accent: G.g11.accent },
  { id: 'gp-06', chapter: CH, layout: 'single', photos: [G.g10], quoteBn: 'পেন্সিলের দাগে তোমার আঁকা ছবি, প্রতিটি রেখায় সময়।', bgPrimary: G.g10.bgPrimary, bgSecondary: G.g10.bgSecondary, accent: G.g10.accent },
  { id: 'gp-07', chapter: CH, layout: 'duo-staggered', photos: [G.g12, G.g13], quoteBn: 'তোমার হাতে ধরে থাকা উজ্জ্বল গোলাপি আর সোনালী ফুল।', bgPrimary: G.g12.bgPrimary, bgSecondary: G.g13.bgSecondary, accent: G.g12.accent },
  { id: 'gp-08', chapter: CH, layout: 'single', photos: [G.g14], quoteBn: 'এক ঝুড়ি বেগুনি শাপলা, দেখলেই মনটা ভালো হয়ে যেত।', bgPrimary: G.g14.bgPrimary, bgSecondary: G.g14.bgSecondary, accent: G.g14.accent },
  { id: 'gp-09', chapter: CH, layout: 'single', photos: [G.g15], quoteBn: 'এক কাপ চা, আর তার সাথে তোমার পাঠানো বিকেলের খবর।', bgPrimary: G.g15.bgPrimary, bgSecondary: G.g15.bgSecondary, accent: G.g15.accent },
  { id: 'gp-10', chapter: CH, layout: 'video', video: V.v03, quoteBn: 'চায়ের কাপের উষ্ণতা, তোমার পাঠানো এক টুকরো সন্ধ্যা।', bgPrimary: V.v03.bgPrimary, bgSecondary: V.v03.bgSecondary, accent: V.v03.accent },
  { id: 'gp-11', chapter: CH, layout: 'duo-side', photos: [G.g16, G.g18], quoteBn: 'কমলা আর গোলাপি জবার রঙিন এক দুপুর।', bgPrimary: G.g16.bgPrimary, bgSecondary: G.g18.bgSecondary, accent: G.g16.accent },
  { id: 'gp-12', chapter: CH, layout: 'single', photos: [G.g17], quoteBn: 'খাতার পাতায় তোমার আরেকটি দারুণ পেন্সিল স্কেচ।', bgPrimary: G.g17.bgPrimary, bgSecondary: G.g17.bgSecondary, accent: G.g17.accent },
  { id: 'gp-13', chapter: CH, layout: 'single', photos: [G.g19], quoteBn: 'স্থির জলের ওপর ধরে রাখা একটি গোলাপি শাপলা।', bgPrimary: G.g19.bgPrimary, bgSecondary: G.g19.bgSecondary, accent: G.g19.accent },
  { id: 'gp-14', chapter: CH, layout: 'duo-staggered', photos: [G.g20, G.g21], quoteBn: 'সবুজ ঘাসের ওপর বাগানবিলাসের উজ্জ্বল গোলাপি রঙ।', bgPrimary: G.g20.bgPrimary, bgSecondary: G.g21.bgSecondary, accent: G.g21.accent },
  { id: 'gp-15', chapter: CH, layout: 'duo-side', photos: [G.g22, G.g23], quoteBn: 'নৌকার পাটাতনে শাপলা আর হাতভর্তি সাদা বাগানবিলাস।', bgPrimary: G.g22.bgPrimary, bgSecondary: G.g23.bgSecondary, accent: G.g22.accent },
  { id: 'gp-16', chapter: CH, layout: 'duo-staggered', photos: [G.g24, G.g25], quoteBn: 'নীল আকাশের নিচে সবুজ চা বাগানের শান্ত পথ।', bgPrimary: G.g24.bgPrimary, bgSecondary: G.g25.bgSecondary, accent: G.g24.accent },
  { id: 'gp-17', chapter: CH, layout: 'single', photos: [G.g26], quoteBn: 'সবুজের মাঝে দাঁড়িয়ে থাকা একা গাছটি।', bgPrimary: G.g26.bgPrimary, bgSecondary: G.g26.bgSecondary, accent: G.g26.accent },
  { id: 'gp-18', chapter: CH, layout: 'single', photos: [G.g27], quoteBn: 'সূর্যমুখী হাতে ছোট্ট ভূতের এই আঁকাটা দেখে হাসি থামেনি।', bgPrimary: G.g27.bgPrimary, bgSecondary: G.g27.bgSecondary, accent: G.g27.accent },
  { id: 'gp-19', chapter: CH, layout: 'video', video: V.v04, quoteBn: 'ছোট্ট একটা কিটক্যাট আর তোমার মিষ্টি মুহূর্ত।', bgPrimary: V.v04.bgPrimary, bgSecondary: V.v04.bgSecondary, accent: V.v04.accent },
  { id: 'gp-20', chapter: CH, layout: 'duo-side', photos: [G.g29, G.g30], quoteBn: 'কচুরিপানার বেগুনি ফুল, চুড়ি পরা হাতে মানিয়েছে দারুণ।', bgPrimary: G.g29.bgPrimary, bgSecondary: G.g30.bgSecondary, accent: G.g29.accent },
  { id: 'gp-21', chapter: CH, layout: 'single', photos: [G.g31], quoteBn: 'হালকা পীচ রঙের এই জবাটা খুব সুন্দর।', bgPrimary: G.g31.bgPrimary, bgSecondary: G.g31.bgSecondary, accent: G.g31.accent },
  { id: 'gp-22', chapter: CH, layout: 'duo-staggered', photos: [G.g32, G.g33], quoteBn: 'গোলাপি চন্দ্রমল্লিকা আর টবের বেগুনি ফুল।', bgPrimary: G.g32.bgPrimary, bgSecondary: G.g33.bgSecondary, accent: G.g32.accent },
  { id: 'gp-23', chapter: CH, layout: 'single', photos: [G.g28], quoteBn: 'মিষ্টি এই বিড়ালছানার ছবি, তোমার দিনের ছোট্ট আনন্দ।', bgPrimary: G.g28.bgPrimary, bgSecondary: G.g28.bgSecondary, accent: G.g28.accent },
  { id: 'gp-24', chapter: CH, layout: 'video', video: V.v05, quoteBn: 'চেয়ারের নিচে লুকিয়ে থাকা দুষ্টু বিড়ালছানা।', bgPrimary: V.v05.bgPrimary, bgSecondary: V.v05.bgSecondary, accent: V.v05.accent },
  { id: 'gp-25', chapter: CH, layout: 'video', video: V.v06, quoteBn: 'কানে গোলাপি ফিতে বাঁধা মিষ্টি বিড়ালছানার ডাক।', bgPrimary: V.v06.bgPrimary, bgSecondary: V.v06.bgSecondary, accent: V.v06.accent },
  { id: 'gp-26', chapter: CH, layout: 'video', video: V.v02, quoteBn: 'রাতের অন্ধকারে মিটমিটে সবুজ আলোর ছোট্ট ক্লিপ।', bgPrimary: V.v02.bgPrimary, bgSecondary: V.v02.bgSecondary, accent: V.v02.accent },
  { id: 'gp-27', chapter: CH, layout: 'video', video: V.v01, quoteBn: 'তোমার পাঠানো এই ভিডিওটাও যত্নে রাখা আছে।', bgPrimary: V.v01.bgPrimary, bgSecondary: V.v01.bgSecondary, accent: V.v01.accent },
];

export const GIFT_PHOTOS: AlbumPhoto[] = GIFT_PAGES.flatMap((p) => p.photos ?? []);
