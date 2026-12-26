> 2026-09-30 갱신: 아래 초기 작업 기록의 본문 이전 수량은 당시 상태다. 현재 46개 공개 게시물 모두 원문 본문 이전 완료. 기존 게시물·카테고리 URL 56개 연결을 유지하며 배포와 도메인 이전은 보류 중이다. 최신 범위와 제한사항은 `legacy-source-import-2026-09-29.md`를 따른다.

# 비엣나우 이전 점검 — 2026-09-29

## 운영 원칙
방문자 화면에는 검색 최적화 작업 용어를 노출하지 않는다. 방문 기록과 업체 안내는 구분한다. 실제 방문일을 내용 수정일과 혼동하지 않는다. 기존 유입과 페이지 속도를 우선하며, 근거 없이 검색 1위 유지나 성능 점수를 약속하지 않는다.

## 이번 작업
- 이전 원고 46개에서 검색 키워드 배치 메모와 이전 체크리스트 삭제.
- 실제 방문 기록을 새로 만들어 넣지 않음.
- 주소 자료가 있는 일반 업체에는 주소 기반 Google 지도 UI 제공. 클릭 전 외부 지도 요청 없음.
- 주소를 모르는 업체에 임의 좌표를 넣지 않음. 성적 서비스 업체의 위치 안내 확장 제외.
- 요약 문자의 분할 결과 재사용, 전체 텍스트 높이 확보, JS 없이도 요약 표시.
- 기사 경로 BreadcrumbList, 실제 내용 수정일, 현재 시험 사이트의 자기 참조 canonical.
- 빈 지역·숙소·카테고리·기본정보 페이지의 noindex 유지; 사이트맵에서 미완성 페이지 제외.

## 기존 사이트 대조 결과
https://vietnowtrip.com 공개 페이지에서 아래 7개의 제목을 확인하고 복원했다.
- /nhatrang-club → /nha-trang/club
- /nhatrang-bar → /nha-trang/bar
- /nhatrang-barbershop → /nha-trang/barbershop
- 키쇼클럽 글 → /nha-trang/club/kisho-club
- 알파클럽 글 → /nha-trang/club/alpha-club
- 지수클럽 글 → /nha-trang/club/jisoo-club
- 이발관 2호점 글 → /nha-trang/barbershop/nhatrang-barber-2

원래 개별 글은 한글 슬러그와 숫자 ID를 사용한다. 현재 새 경로와 다르다.
이 문서는 전체 URL 매핑표가 아니다. 리디렉션은 아직 설정하지 않았다.
전체 게시물의 원본 HTML, 실제 meta description, H2 순서, canonical, 작성일을 모두 확보하지 못했다.
검색 결과의 설명문을 원본 meta description이라고 가정하지 않는다.
46개 이전 원고는 원래 게시물의 원문 백업이 아니다. 본문 전체/H2 보존 완료로 표시하지 않는다.

## 도메인 전환 전 필수 자료
1. 기존 CMS의 게시물·카테고리 백업 (원래 URL, title, description, 본문 HTML, 작성/수정일).
2. Search Console의 페이지별 클릭·노출·검색어 내보내기. '1위'는 기기·지역·검색어별 확인 필요.
3. 기존 sitemap URL 목록, canonical과 www 리디렉션 정책.

## 전환 순서
가능하면 vietnowtrip.com과 기존 URL 경로를 보존한다. 변경이 불가피한 경로만 관련 새 페이지로 1:1 영구 리디렉션한다. 모든 글을 홈페이지로 리디렉션하지 않는다.
본문·URL·디자인을 함께 크게 바꾸는 대신 단계적으로 이전한다. 상위 유입 글부터 원문 대조한다.
최종 호스트 확정 후 siteConfig.url 변경. 이전 검수 완료 후에만 launchReady를 true로 설정한다.
현재는 시험 주소이며 전체 noindex다. 기존 vietnowtrip.com 서버/DNS/콘텐츠는 변경하지 않았다.
전환 후 200/404/리디렉션 체인, canonical, robots, sitemap, 구조화 데이터, Search Console 색인과 유입을 점검한다.

## 속도 확인
지도 SDK/자동 iframe 로딩 없음. 최초 문서에 요약 텍스트 포함. 글자 애니메이션 높이 예약.
실제 모바일 성능은 출시 도메인에서 측정해야 한다. 현장 사용자 데이터의 75백분위 기준 목표: LCP ≤2.5초, INP ≤200ms, CLS ≤0.1. 빌드 성공은 이 지표 통과를 의미하지 않는다.
이미지는 사용자 요청대로 추가하지 않았다. 추후 사진을 추가하면 AVIF/WebP, 크기 지정, 화면 아래 지연 로딩을 사용한다.

## 공식 근거
- https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes
- https://developers.google.com/search/docs/appearance/snippet
- https://developers.google.com/search/docs/appearance/core-web-vitals

## 수정일 자동 반영 (2026-09-29)
수정 기록은 `lib/page-revisions.json`에 보관한다. 게시 전 prebuild에서 콘텐츠 스냅샷을 비교하고 실제 데이터가 달라진 경로만 갱신한다. 기존 날짜는 재게시나 단순 날짜 필드 편집으로 바뀌지 않는다.
업체 모아보기의 가격·비용 설명은 개별 글의 해당 문단을 직접 사용한다. 상세 문단 수정 시 홈·도시·해당 업종의 표시 내용과 날짜도 함께 바뀐다. 본문에만 있는 내용이나 사진 변경은 목록에 보이지 않으므로 해당 업체 글만 갱신한다. 원본 방문일은 변경하지 않는다.
첫 적용일은 변경 기록 추적을 시작한 기준이다. 이후 내용 수정 시 자동 기록한다. 관리자/CMS 실시간 저장 기능은 없고 수정본 게시 시 실행된다.
화면의 최종 수정일, WebPage/Article/CollectionPage dateModified, 출시 후 sitemap lastmod는 같은 기록을 참조한다. 화면에는 베트남 시간, 기계용 날짜는 UTC ISO 8601로 저장한다.
일반 업체의 확인된 지도 주소에는 주소 복사 버튼이 있다. 클립보드 권한이 없으면 읽기 전용 입력창으로 직접 복사를 지원한다.
