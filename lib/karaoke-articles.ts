export type KaraokeArticle = {
  title: string;
  description: string;
  summary: string;
  coverage: string;
  sections: {id: string; title: string; paragraphs: string[]}[];
  sources: {name: string; url: string}[];
};

export const karaokeArticles: Record<string, KaraokeArticle> = {};
