import records from './article-photos.json';
export type ArticlePhoto = {id:string; placement:string; src:string; width:number; height:number; alt:string; caption:string};
export function photosFor(path:string):ArticlePhoto[] {
  return (records as Record<string,ArticlePhoto[]>)[path] ?? [];
}
