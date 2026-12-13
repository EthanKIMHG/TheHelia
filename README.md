# The Helia

더헬리아 산후조리원 공식 웹사이트 프론트엔드입니다.

객실, 서비스, 예약/가격, 위치, FAQ, 고객 후기 정보를 제공하는 정보형 웹사이트입니다. Next.js App Router 기반으로 한국어/영어 페이지를 구성하고, 관리자는 로그인 후 사이트의 운영 정보를 수정할 수 있습니다.

## Pages

- Home
- The Helia 소개 / 위치
- Room & Suites: VIP, VVIP, Prestige
- Service: Helia Spa, Baby Spa, Infant Room, Mom's Class, Dining Gallery (`/ko/service/dining`, `/en/service/dining`)
- Reservation / Price
- Stories: FAQ, Guest Reviews

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Framer Motion, GSAP, Lenis
- Vercel Analytics / Speed Insights

## Project Structure

- `src/app`: App Router pages, layouts, metadata, sitemap, robots
- `src/components`: page sections, shared layout, header/footer, common UI
- `src/context`: theme and locale client state
- `src/lib`: site constants, SEO helpers, utility functions
- `public`: images, fonts, favicon assets

## Getting Started

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 사이트 관리

로컬에서 프로젝트 루트의 `.env.local`에 16자 이상의 고유한 `HELIA_ADMIN_PASSWORD`를 설정하고 서버를 시작합니다. [관리자 화면](http://localhost:3000/admin)에서 로그인합니다. 비밀번호를 바꾼 뒤에는 서버를 다시 시작합니다.

- 내용 수정 후 **변경 검토 → 사이트에 반영**을 누르면 열어 본 모든 메뉴와 언어의 변경이 함께 저장됩니다. 방문자는 페이지를 새로 열면 반영된 내용을 볼 수 있습니다. 저장 전 편집 내용은 탭을 닫으면 사라집니다.
- 요금은 만원 단위입니다. 금액, 연락처, 상담 시간과 지도 좌표는 공통입니다. 할인율 문구와 주소를 포함한 한·영 안내는 각각 수정합니다. 위치를 옮길 경우 지도 검색명과 좌표도 갱신합니다.
- FAQ 답변에 `{phone}`과 `{kakao}`를 사용하면 대표 연락처가 자동으로 들어갑니다. 계약·환불 FAQ는 가격표의 환불 규정, 약관 원문과 별도로 관리하므로 변경 전 확인합니다.
- 상담과 점심 시간은 시·분을 선택합니다. 운영하지 않는 날은 휴무를, 점심시간이 없으면 없음을 선택합니다.
- 홈 공지는 언어별로 **공지 팝업 → 팝업 추가**에서 등록합니다. 화살표로 표시 순서를 정하고 각 팝업의 게시 여부와 기간을 설정합니다. 홈에서는 화면 너비 980px 이상일 때 두 건씩, 그보다 좁으면 한 건씩 표시하며 오늘 하루 보지 않기는 팝업별로 적용됩니다.
- 한국 시간 기준으로 시작과 종료 시각을 분 단위로 선택하며 종료 분까지 표시합니다. 오늘 하루, 7일간, 30일간은 오늘을 포함합니다.
- **공지 팝업 → 파일 선택**에서 이미지를 고르고 제목과 내용을 비우면 안내장이 팝업에 바로 표시됩니다. 이미지 설명은 화면 읽기 프로그램에 사용됩니다. 이미지는 다운로드 링크 없이 표시하고 PDF와 TXT만 다운로드로 제공합니다.
- 공지에는 정지 이미지 한 장(JPG, PNG, WebP)과 첨부 파일 한 개(PDF, UTF-8 TXT)를 각각 최대 4MB까지 넣을 수 있습니다. 미리보기는 브라우저에서 처리하고 **사이트에 반영**할 때 업로드합니다. 이미지는 최대 3,200만 화소까지 받으며 WebP로 변환합니다.
- 게시를 끄거나 기간이 끝나면 방문자는 해당 공지 파일을 열 수 없습니다. 동일한 파일을 다른 팝업에서 게시 중인 경우는 제외합니다. 교체하거나 제거한 파일은 저장소에서 자동 삭제되지 않습니다.
- 기본 로컬 저장 경로는 `.helia/site.json`과 `.helia/notice/`입니다. 로컬 데이터와 비밀번호는 Git과 배포에서 제외합니다.

### Vercel 환경 설정

서버 전용 환경 변수 `HELIA_ADMIN_PASSWORD`, `HELIA_REDIS_REST_URL`, `HELIA_REDIS_REST_TOKEN`을 설정하고 다시 배포합니다. 저장소는 Upstash Redis REST API의 GET 및 EVAL 명령을 사용합니다. Preview와 Production에는 각각 다른 저장소와 비밀번호를 사용하세요. 같은 환경 내 프리뷰들은 저장소를 공유하면 동일한 콘텐츠를 표시합니다. 저장소 설정이 없는 Vercel 배포에서는 코드의 기본 콘텐츠가 표시되고 관리 기능은 잠깁니다. 로컬 데이터는 자동으로 전송되지 않습니다.

공지 업로드에는 별도의 비공개 Vercel Blob 저장소가 필요합니다. 해당 저장소의 읽기·쓰기 토큰을 서버 환경 변수 `HELIA_BLOB_READ_WRITE_TOKEN`으로 설정합니다. 기존 공개 이미지용 토큰과 구분하고 Preview와 Production을 분리합니다.

### 방문자 콘텐츠 캐시

- Redis를 연결하면 한국어와 영어 화면이 서버의 Next.js Data Cache 한 건을 공유합니다. 게시에 성공하면 해당 태그를 무효화해 다음 방문 때 새 내용을 읽습니다. 열어 둔 화면에는 새로고침이 필요합니다. 5분이 지난 캐시는 다음 요청에서 기존 값을 제공하며 갱신을 시도합니다.
- 예약 공지는 캐시를 읽은 뒤 매 요청마다 한국 시간으로 판단합니다. 로그인, 관리자 조회와 저장, 공지 첨부 공개 여부 확인은 항상 저장소를 직접 사용합니다.
- Redis 장애 시 기존 캐시를 이용합니다. 캐시가 없고 읽기까지 실패하면 사이트 기본 문구와 요금이 표시되고 공지는 숨겨집니다. 이 기본값을 장애 중에 캐시로 저장하지 않습니다. 관리자 저장 실패는 오류로 표시됩니다.
- 로컬 회귀 테스트는 `pnpm build` 후 `node scripts/check-content-cache.mjs`로 실행합니다. 테스트에는 OpenSSL이 필요하며 임시 로컬 HTTPS 서버로 Redis 응답과 장애를 재현합니다.

## Link

- Live: [https://thehelia.co.kr](https://thehelia.co.kr)
