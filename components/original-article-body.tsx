import Link from 'next/link';
import { originalBlocks, type OriginalArticle } from '@/lib/vietnow-original';
import type { VietnowContent } from '@/lib/vietnow-content';
import { cities, type CitySlug } from '@/lib/guide-data';
import { isMagazineRegion, regionMagazinePath } from '@/lib/magazine-index';
import {ArticleGallery} from './article-gallery';
import {ArticleFoldNavigation} from './article-fold-navigation';
import { photosFor } from '@/lib/article-photos';
import {OriginalInline} from './original-inline';
import {ArticleTable} from './article-table';
import {articleFaqLayout} from '@/lib/article-faq-layout';
import type {OriginalBodyBlock} from '@/lib/vietnow-original';

export function OriginalArticleBody({content:a,original}:{content:VietnowContent;original:OriginalArticle}){
 const blocks=originalBlocks(original);
 const faqLayout=articleFaqLayout(blocks);
 const renderAnswer=(block:OriginalBodyBlock,index:number)=>{
  if(block.type==='table')return <ArticleTable key={index} head={block.rows[0]??[]} rows={block.rows.slice(1)} original={original}/>;
  if(block.type==='list')return <ul className="content-list" key={index}>{block.items.map((text,i)=><li key={i}><OriginalInline text={text} original={original}/></li>)}</ul>;
  return <p key={index}><OriginalInline text={block.text} original={original}/></p>;
 };
 const leadIndex=blocks.findIndex(block=>block.type==='paragraph');
 const headings=blocks.filter(block=>block.type==='h2');
 const photos=photosFor(a.path).filter(photo=>photo.placement!=='hero');
 const sections:{heading:Extract<OriginalBodyBlock,{type:'h2'|'h3'|'paragraph'|'quote'}>|null;indices:number[]}[]=[];
 for(let index=0;index<blocks.length;index++){
  const block=blocks[index];
  if(block.type==='h2')sections.push({heading:block,indices:[index]});
  else{if(!sections.length)sections.push({heading:null,indices:[]});sections[sections.length-1].indices.push(index);}
 }
 const foldSection=(title:string)=>a.kind==='venue'&&(/FAQ|자주.*질문/i.test(title)||(!/가격|비용|주대|추가|코스|위치|주소|영업|후기|방문|주의|체크|예약|30초|총정리/.test(title)&&/시설|분위기|특징|이용\s*방법|일정|추천|동선/.test(title)));
 const renderBlock=(index:number)=>{
  const block=blocks[index];
  if(index===leadIndex||faqLayout.skip.has(index))return null;
  const faq=faqLayout.groups.get(index);
  if(faq)return <section className="article-faq-card" key={index}><h3 className={/^Q\s*\d*[.．:：)\s]/i.test(faq.question)?'has-question-prefix':undefined}><OriginalInline text={faq.question} original={original}/></h3><div className="article-faq-answer">{faq.answers.map(renderAnswer)}</div></section>;
  if(block.type==='h2')return <h2 id={block.id} key={index}>{block.text}</h2>;
  if(block.type==='h3')return <h3 key={index}>{block.text}</h3>;
  if(block.type==='paragraph')return <p key={index}><OriginalInline text={block.text} original={original}/></p>;
  if(block.type==='quote')return <blockquote key={index}><OriginalInline text={block.text} original={original}/></blockquote>;
  if(block.type==='list')return <ul className="content-list" key={index}>{block.items.map((item,i)=><li key={i}><OriginalInline text={item} original={original}/></li>)}</ul>;
  return <ArticleTable key={index} head={block.rows[0]??[]} rows={block.rows.slice(1)} original={original}/>;
 };
 return <div className="vietnow-content"><ArticleFoldNavigation/>
  <div className="content-provenance"><b>{a.basis}</b><p>편집: 호붕플레이</p></div>
  <nav className="draft-toc" aria-label="본문 목차">{headings.map(block=><a key={block.id} href={'#'+block.id}>{block.text}</a>)}{photos.length>0&&<a href={'#original-photos-'+a.sourceNumber}>업체 사진 슬라이더</a>}</nav>
  <div className="original-body">{sections.map((section,index)=>section.heading&&foldSection(section.heading.text)?<details className="article-fold" key={index}><summary>{renderBlock(section.indices[0])}<span className="fold-hint" aria-hidden="true"/></summary><div className="article-fold-content">{section.indices.slice(1).map(renderBlock)}</div></details>:<div key={index}>{section.indices.map(renderBlock)}</div>)}</div>
  <ArticleGallery photos={photos} id={'original-photos-'+a.sourceNumber}/>
  {a.links.length>0&&<section className="article-section"><h2>관련 글과 업체 정보</h2><div className="related-grid">{isMagazineRegion(a.city)&&<Link href={regionMagazinePath(a.city)}>{cities[a.city as CitySlug].name} 매거진</Link>}{a.links.map(link=><Link href={link.href} key={link.href}>{link.label}</Link>)}</div></section>}
 </div>;
}
