export type MagazineArticle = {slug:string;title:string;summary:string;kind:string;city:string;category:string;sections:readonly (readonly [string,string])[]};
export const magazineArticles: MagazineArticle[] = [];
