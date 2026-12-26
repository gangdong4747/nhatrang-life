import type {ActiveCitySlug} from './guide-data';
export const cityPhotos = {
 'ho-chi-minh':{
  name:'호치민',src:'/media/cities/ho-chi-minh-1200.webp',width:1200,height:633,
  alt:'사이공강 건너에서 바라본 호치민 1군의 야경',date:'2024.07',
  author:'Tran Van Ngoc',source:'https://commons.wikimedia.org/wiki/File:Ho_Chi_Minh_City_Skyline_at_Night.jpg',
  license:'CC0',licenseUrl:'https://creativecommons.org/publicdomain/zero/1.0/',position:'50% 60%',
 },
 'vung-tau':{
  name:'붕따우',src:'/media/cities/vung-tau-1200.webp',width:1200,height:800,
  alt:'누이론에서 내려다본 붕따우 바이쯔억 해안과 바다',date:'2022.05',
  author:'NDTK08',source:'https://commons.wikimedia.org/wiki/File:Bai_Truoc_Vung_Tau.jpg',
  license:'CC BY 4.0',licenseUrl:'https://creativecommons.org/licenses/by/4.0/',position:'50% 70%',
 },
} satisfies Record<ActiveCitySlug,{name:string;src:string;width:number;height:number;alt:string;date:string;author:string;source:string;license:string;licenseUrl:string;position:string}>;
