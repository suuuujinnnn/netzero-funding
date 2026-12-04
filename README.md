# 국민대 넷제로 강의실 만들기 프로젝트

국민대 북악관 801호에서 사용하는 전력량에 상응하는 재생에너지 인증서(REC) 구매를 위해 참여를 모으는 사이트입니다. 목표는 **500,000원 · 5,000kWh**입니다. [운영 사이트](https://netzero-funding.vercel.app)

## 모금 단계별 화면

홈 화면은 로컬 브라우저에 예시 집계를 적용해 촬영했습니다. 두 홈 캡처 오른쪽에는 같은 금액일 때의 **명예의 전당 퍼즐**을 함께 실었습니다. 목표 달성률이 1/24씩 오를 때마다 교정 풍경이 한 조각씩 드러납니다.

### 모금 진행 중 · 100,000원 (20%)

확인된 입금이 목표 50만원의 20%에 도달한 홈입니다. 오른쪽 퍼즐에는 24조각 중 4조각이 보입니다.

![누적 모금액 10만원인 홈과 교정 풍경 네 조각이 드러난 퍼즐](docs/screenshots/progress.webp)

### 목표 달성 직후 · 500,000원 (100%)

확인액이 목표에 닿으면 홈에 달성 안내가 나타나고 양쪽에서 폭죽이 터집니다. 아래는 폭죽이 퍼지는 순간이며, 오른쪽에는 24조각이 모두 열린 교정 풍경이 보입니다. 폭죽은 같은 페이지에서 한 번 재생되며 기기의 동작 줄이기 설정을 따릅니다.

![50만원 달성 안내 위로 폭죽이 퍼지는 홈과 완성된 교정 퍼즐](docs/screenshots/goal.webp)

### 결과보고

상단 메뉴에서 결과보고를 선택하면 모금·참여 결과, REC 구매 수량, 탄소 감축 효과와 운영진을 볼 수 있습니다. 이 탭은 모금액과 관계없이 열립니다. 결과 수치는 별도로 작성하며 두 보고서의 PDF 다운로드 버튼은 현재 비활성 상태입니다. [결과보고 탭](https://netzero-funding.vercel.app/?tab=donate)

![결과보고 탭의 결과 요약, 보고서 다운로드 영역과 프로젝트 운영진](docs/screenshots/report.webp)

세 단계는 같은 Next.js 앱의 운영 흐름입니다. 모금 진행과 달성은 집계로 전환되고, 결과보고 내용은 별도로 편집합니다. 달성 연출이 추가된 시점은 커밋 `cb6139b`입니다. [홈 화면](src/views/project/ui/project-hero.tsx) · [달성 조건과 갱신](src/views/project/ui/live-project.tsx) · [결과보고 본문](src/views/project/ui/outcome-panel.tsx)

## 구글 폼 응답이 홈페이지에 반영되는 과정

1. **참여자가 제출합니다.** [구글 폼](https://forms.gle/BYB5QtEWabs9sryR6)의 응답이 연결된 비공개 스프레드시트의 `실제 응답` 탭에 쌓입니다.
2. **운영자가 입금을 대조합니다.** 해당 행의 J열에 실제 확인금액을 입력하고 I열을 `확인 완료`로 바꿉니다. 중복 입금은 한 행만 확인합니다. 확인된 입금은 총액·건수에 반영되고, 공개에 동의한 이름만 명단에 포함됩니다.
3. **Apps Script가 공개용 집계를 보냅니다.** `홈페이지집계` 탭의 A2(총액), B2(건수), C2 이하(공개 이름)를 읽습니다. 시트 편집 시와 5분 간격으로 확인하고, 변경된 집계를 공유 비밀값으로 인증해 `POST /api/funding`으로 전송합니다. [Apps Script](apps-script/Code.gs)
4. **사이트가 최신 집계를 표시합니다.** Next.js 서버는 집계를 검증해 비공개 Vercel Blob에 저장합니다. 브라우저는 `GET /api/funding`으로 이를 읽어 홈과 명예의 전당에 표시합니다. 첫 접속, 탭 복귀, 화면을 보는 동안 60초 간격으로 조회합니다. [API 라우트](src/app/api/funding/route.ts) · [집계 저장·조회](src/views/project/api/private-funding.ts)

최초 연결 시 Vercel 서버에 `BLOB_READ_WRITE_TOKEN`과 `FUNDING_SYNC_SECRET`을 설정합니다. Apps Script 속성에는 같은 `FUNDING_SYNC_SECRET`과 운영 API 주소 `FUNDING_SYNC_URL`을 저장한 뒤, 운영 계정으로 `installFundingSync`를 한 번 실행합니다. [시트 연결 및 검증 절차](docs/funding-sheet-setup.md)

## 로컬 실행과 검증

Node.js 24와 `package.json`에 지정된 pnpm을 사용합니다.

```bash
pnpm install --frozen-lockfile
pnpm dev
```

개발 서버 주소는 `http://localhost:3001/`입니다. 작업 후 서버를 종료합니다. 변경 검사는 `pnpm agent:verify`, 프로덕션 빌드의 로컬 실행은 `pnpm build` 후 `pnpm start --port 3001`입니다. Vercel은 저장소 루트에서 빌드합니다.

## 저장소 안내

- `src/app/`에는 페이지와 API 라우트가, `src/views/project/`에는 화면·탭·집계 로직이 있습니다.
- `assets/`는 디자인 원본, `public/assets/`는 사이트에 제공하는 자산, `docs/`는 기술 문서와 산정 근거 자료입니다.
- `.playwright/cli.config.json`은 공유 브라우저 설정입니다. 로컬 캡처·로그는 Git에서 제외하며, 임시 디자인 시안과 참고 파일은 `.artifacts/`에 둘 수 있습니다.

[아키텍처](docs/architecture.md) · [API 경계](docs/api-boundary.md) · [디자인](DESIGN.md) · [프론트엔드 규칙](docs/frontend-rules.md) · [자산](docs/assets.md) · [작업 흐름](docs/agent-workflow.md) · [UI 검증](docs/ui-verification.md) · [검사 명령](docs/test-and-doctor.md) · [배포 점검](docs/deployment-readiness.md)
