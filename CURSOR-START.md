# 호붕플레이 Cursor 시작 안내

2026-11-03 게시본 · 커밋 2dd53aa. 홈 1개, 도시 2개, 카테고리 16개입니다.

1. 압축을 풀고 Cursor에서 package.json이 있는 hobungplay 폴더를 여세요.
2. Windows에서는 WSL Ubuntu에서 프로젝트를 열고 Bash 터미널을 사용하세요. Linux용 Node.js 22.13 이상과 npm이 필요합니다.
3. 터미널에서 다음 명령을 순서대로 실행하고 표시된 로컬 주소를 여세요.

```bash
chmod +x scripts/*.sh
npm ci
npm run dev
```

개발 서버를 Ctrl+C로 종료한 후 npm test로 빌드와 검사를 실행하세요.

## 글을 수정할 곳

- AGENTS.md — 도시·카테고리, 페이지당 메인 키워드 하나, 실방문 후기, 사진 중앙 워터마크, 모바일·속도 원칙
- lib/home-content.ts — 홈 본문과 도시 소개
- lib/city-index.json — 지역 메인 타이틀·메타 설명과 16개 카테고리 앵커
- lib/city-notes.json — 호치민 일정과 치안 원고
- lib/category-copy.json — 도시별 카테고리 허브의 검색 제목·설명·본문
- lib/venue-data.ts — 실제 업체 기록
- public/media — 사이트 사진
- lib/site-config.ts — 대표 주소 및 검색 공개 설정. 도메인 연결 전 launchReady는 false입니다.

## Cursor 첫 요청

AGENTS.md와 CURSOR-START.md를 먼저 읽고 현재 프로젝트를 로컬에서 실행해 줘. 홈 → 호치민·붕따우 → 도시별 8개 카테고리가 잘 열리는지 확인해 줘. 지금은 로컬 확인 단계야. 도메인 연결과 배포는 내가 요청하면 진행해 줘.

## 배포 시점

Cursor는 편집 환경입니다. 이 폴더의 수정 내용은 별도 게시가 필요합니다. 도메인을 연결하는 날 대표 URL, canonical, 사이트맵, robots 및 launchReady 설정을 함께 점검하세요.
