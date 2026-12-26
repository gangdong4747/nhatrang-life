import assert from "node:assert/strict";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";

import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const vite = await createServer({
  appType: "custom",
  configFile: false,
  root,
  resolve: { alias: { "@": root } },
  server: { middlewareMode: true },
});

after(async () => {
  await vite.close();
});

test("forwards progress semantics to the primitive", async () => {
  const { Progress } = await vite.ssrLoadModule("/components/ui/progress.tsx");
  const html = renderToStaticMarkup(React.createElement(Progress, { value: 37 }));

  assert.match(html, /aria-valuenow="37"/);
  assert.match(html, /aria-valuetext="37%"/);
  assert.match(html, /data-state="loading"/);
});

test("emits chart themes for the starter's media dark mode", async () => {
  const { ChartStyle } = await vite.ssrLoadModule("/components/ui/chart.tsx");
  const html = renderToStaticMarkup(
    React.createElement(ChartStyle, {
      id: "contract",
      config: {
        latency: { theme: { light: "#ffffff", dark: "#000000" } },
      },
    }),
  );

  assert.match(html, /\[data-chart=contract\]/);
  assert.match(html, /@media \(prefers-color-scheme: dark\)/);
  assert.doesNotMatch(html, /\.dark/);
});

test("renders sidebar skeletons deterministically", async () => {
  const { SidebarMenuSkeleton } = await vite.ssrLoadModule(
    "/components/ui/sidebar.tsx",
  );
  const first = renderToStaticMarkup(React.createElement(SidebarMenuSkeleton));
  const second = renderToStaticMarkup(React.createElement(SidebarMenuSkeleton));

  assert.equal(first, second);
  assert.match(first, /--skeleton-width:70%/);
});

test('editorial photos, gallery photos and venue covers each carry exactly one decorative brand watermark',async()=>{
 const photo={id:'test',placement:'hero',src:'/media/test-1200.webp',width:1200,height:800,alt:'방문 사진',caption:'방문일과 사진 설명'};
 const {CityPhotoImage}=await vite.ssrLoadModule('/components/city-photo.tsx');
 const {ArticlePhoto}=await vite.ssrLoadModule('/components/article-photo.tsx');
 const {VenueCover}=await vite.ssrLoadModule('/components/venue-cover.tsx');
 for(const element of [React.createElement(CityPhotoImage,{city:'ho-chi-minh'}),React.createElement(ArticlePhoto,{photo}),React.createElement(VenueCover,{photo}),React.createElement(VenueCover,{photo,compact:true})]){
  const html=renderToStaticMarkup(element);
  assert.equal((html.match(/class="photo-watermark"/g)||[]).length,1);
  assert.match(html,/aria-hidden="true"/);
  assert.match(html,/hobung-watermark\.svg/);
  assert.match(html,/>호붕플레이<\/span>/);
  assert.doesNotMatch(html,/photo-credit/);
 }
 const html=renderToStaticMarkup(React.createElement(ArticlePhoto,{photo}));
 assert.match(html,/<figcaption>방문일과 사진 설명<\/figcaption>/);
});

test('article tables and swipe galleries preserve usable HTML without client-side widgets',async()=>{
 const {ArticleTable}=await vite.ssrLoadModule('/components/article-table.tsx');
 const {ArticleGallery}=await vite.ssrLoadModule('/components/article-gallery.tsx');
 const table=renderToStaticMarkup(React.createElement(ArticleTable,{head:['업체','가격'],rows:[['방문 업체','현장 확인']]}));
 assert.match(table,/<table aria-label="가격 및 이용 정보">/);
 assert.match(table,/<th scope="col">가격<\/th>/);
 assert.match(table,/<td[^>]+data-label="가격"/);
 const photo={id:'test',placement:'gallery',src:'/media/test-1200.webp',width:1200,height:800,alt:'방문 사진',caption:'방문 기록'};
 const gallery=renderToStaticMarkup(React.createElement(ArticleGallery,{photos:[photo,{...photo,id:'second'}]}));
 assert.match(gallery,/tabindex="0" role="region"/);
 assert.equal((gallery.match(/role="group"/g)||[]).length,2);
 assert.equal((gallery.match(/loading="lazy"/g)||[]).length,2);
 assert.equal((gallery.match(/class="photo-watermark"/g)||[]).length,2);
 assert.doesNotMatch(gallery,/<button/);
});
