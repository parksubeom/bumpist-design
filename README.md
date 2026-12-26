<h1 align="center"><img src="./assets/banner.svg" alt="bumpist-design" width="100%"></h1>

<p align="center">
  <a href="https://www.npmjs.com/package/@bumpist/ui"><img alt="npm: @bumpist/ui" src="https://img.shields.io/npm/v/@bumpist/ui?style=flat-square&label=%40bumpist%2Fui&color=4F46E5"></a>
  <a href="https://www.npmjs.com/package/@bumpist/tokens"><img alt="npm: @bumpist/tokens" src="https://img.shields.io/npm/v/@bumpist/tokens?style=flat-square&label=%40bumpist%2Ftokens&color=4F46E5"></a>
  <img alt="라이선스: MIT" src="https://img.shields.io/badge/license-MIT-555555?style=flat-square">
</p>

디자인 토큰(`@bumpist/tokens`)과 React 부품(`@bumpist/ui`)이 들어 있는 디자인 시스템이에요. 토큰을 만들 때 글자 대비와 디자인 원칙을 검사해서, 기준에 못 미치는 테마는 파일을 만들지 않고 멈춰요.

> [!NOTE]
> 0.1.1이에요. 테마는 paper 하나(라이트·다크, 소비자형·작업 공간형)이고, 부품은 16개예요. 부품을 상태별로 보는 Storybook은 저장소를 받아 내 컴퓨터에서 띄워요. 공개 사이트는 아직 없어요.

## 앱에서 쓰기

React 19와 Tailwind CSS v4를 쓰는 앱에 설치해요.

```bash
pnpm add @bumpist/ui @bumpist/tokens
```

전역 CSS에서 이 순서로 불러와요.

```css
@import "tailwindcss";
@import "@bumpist/tokens/tailwind.css";
@import "@bumpist/tokens/css";
@import "@bumpist/ui/styles.css";
```

`<html>`에 테마를 적으면 부품을 바로 쓸 수 있어요. `data-mode`를 빼면 라이트, `data-profile`을 빼면 소비자형이에요.

```html
<html data-theme="paper" data-mode="dark" data-profile="workspace">
```

```tsx
import { Button } from "@bumpist/ui";

<Button>저장</Button>;
```

Tailwind의 기본 색, 모서리, 그림자는 지워져요. `bg-gray-100` 대신 `bg-surface`, `rounded-md` 대신 `rounded-control`처럼 Bumpist 이름만 남아요. 부품 목록과 쓰는 법은 [packages/ui](./packages/ui/README.md), 토큰 이름은 [packages/tokens](./packages/tokens/README.md)에 있어요.

## 테마를 고치거나 새로 만들기

```bash
git clone https://github.com/parksubeom/bumpist-design.git
cd bumpist-design
pnpm install
pnpm build
```

이렇게 나오면 통과예요. 대비 쌍 22개는 11개 조합을 라이트와 다크에서 한 번씩 잰 것이에요.

```
✓ paper: 22 contrast pairs pass, UI-003/005/010 pass
✓ dist/tokens.css, dist/tailwind.css, dist/tokens.json
```

테마는 `packages/tokens/src/themes/`의 JSON 파일 하나예요. 라이트와 다크의 배경, 표면, 글자, 메인 색, 서브 색 같은 값을 직접 적고, 성공·주의·오류 색은 빌드가 메인 색과 서브 색에서 밝기만 바꿔 만들어요. 새 테마는 `paper.tokens.json`을 복사해 `id`와 색을 바꾸고 다시 `pnpm build`하면 같은 `tokens.css`에 들어가요.

기준을 어기면 어느 값이 문제인지 알려 주고 멈춰요. 예를 들어 라이트 배경을 `#FFFFFF`로 바꾸면 이렇게 나와요.

```
✗ token build stopped by the gate:
  - paper light: UI-003 bg is pure white (#FFFFFF)
```

부품은 `pnpm --filter @bumpist/storybook dev`로 띄운 Storybook(http://localhost:6006)에서 모드와 프로필을 바꿔 가며 볼 수 있어요.

## 디자인 원칙

화면은 테두리와 그림자 대신 여백과 글자 크기로 나눠요. 원칙마다 번호가 있고, 토큰 빌드가 막는 것과 코드 리뷰에서 보는 것이 나뉘어요. 리뷰 기준은 [bumpist-code의 `rules/30-design.md`](https://github.com/parksubeom/bumpist-code/blob/main/rules/30-design.md)예요.

| 번호 | 원칙 | 확인하는 곳 |
| --- | --- | --- |
| UI-001 | 색은 토큰으로만 써요 | Tailwind 기본 색을 지운 설정, 리뷰 |
| UI-003 | 배경은 순백, 글자는 순흑이 아니에요 | 토큰 빌드 |
| UI-004 | 구역은 칸막이 선이 아니라 여백과 글자 크기로 나눠요 | 리뷰 |
| UI-005 | 모서리는 버튼·입력창 12px, 카드 16px 두 가지예요. 실제 서비스의 디자인 시스템에서 가져온 테마는 그 서비스의 값(0~32px)을 그대로 써요 | 토큰 빌드 |
| UI-006 | 요소 사이는 24px 이상, 작업 공간형은 16px 이상이에요 | 간격 토큰, 리뷰 |
| UI-007 | 소비자형은 휴대폰 화면부터 설계해요 | 리뷰 |
| UI-008 | 소비자형에는 왼쪽 메뉴와 위쪽 메뉴를 함께 두는 관리자 화면 틀을 쓰지 않아요 | 리뷰 |
| UI-009 | 아이콘에 네모 배경을 씌우거나 꾸밈으로 늘어놓지 않아요 | 리뷰 |
| UI-010 | 성공·주의·오류는 초록·노랑·빨강 대신 브랜드 색의 밝기 차이로 보여 주고, 글을 함께 붙여요 | 토큰 빌드 |

## 테마와 프로필

**테마**는 서비스의 생김새이고, **프로필**은 쓰임새예요. 테마 하나가 두 프로필을 모두 가져요. 테마가 CSS로 내보내는 값은 지금 색, 모서리, 그림자, 간격이에요. 글꼴과 움직임은 테마 파일에 적어 두기만 해요.

- **소비자형**: 휴대폰으로 잠깐 들어와 한두 가지 일을 끝내는 화면. 375px 폭부터 설계하고, 부품 높이 48px, 글자 16px이에요.
- **작업 공간형**: 하루에 여러 번 오래 쓰는 업무 화면. 1280px 폭부터 설계하고, 부품 높이 40px, 글자 14px이에요. 접히는 왼쪽 메뉴를 써도 돼요.

대부분의 서비스는 둘을 섞어 써요. 가입과 소개 페이지는 소비자형, 로그인한 뒤의 화면은 작업 공간형이에요.

지금 있는 테마는 **paper**(담백하고 정돈된 화면, SaaS와 생산성 도구용) 하나예요. 아래 다섯 개는 계획만 있고, 색은 대비 검사를 거치기 전 초안이에요.

<details>
<summary>계획 중인 테마 다섯 개</summary>

| 테마 | 생김새 | 어울리는 서비스 | 메인 색 | 서브 색 | 배경 | 모서리 |
| --- | --- | --- | --- | --- | --- | --- |
| midnight | 어두운 화면이 기본 | 개발 도구, 모니터링 | `#22D3EE` | `#A78BFA` | `#0B1020` | 12px |
| clinic | 부드럽고 차분함 | 헬스케어, 핀테크, 예약 | `#14B8A6` | `#FB7185` | `#F6FAF9` | 16px |
| studio | 잡지 같은 편집 디자인 | 콘텐츠, 커머스, 포트폴리오 | `#166534` | `#CA8A04` | `#FAF7F2` | 12px |
| bold | 큰 글자 | 크리에이터, 이벤트, 출시 페이지 | `#2563EB` | `#F97316` | `#F5F5F4` | 12px |
| pop | 밝은 색 | 소비자 앱, 커뮤니티, 교육 | `#8B5CF6` | `#F472B6` | `#FBF7FF` | 16px |

</details>

## 맞지 않는 경우

- 부품은 React용이에요. Vue나 Svelte에서는 `@bumpist/tokens`의 CSS 변수만 쓸 수 있어요.
- 순백 배경이나 테두리로 나누는 화면이 꼭 필요하다면 원칙과 계속 부딪혀요.
- 테마가 여러 개 필요하다면 지금은 직접 만들어야 해요.

<details>
<summary>다른 도구와 주고받는 파일 형식</summary>

이 형식에 맞춘 다른 디자인 시스템도 [bumpist-agents](https://github.com/parksubeom/bumpist-agents)에서 쓸 수 있어요.

- C1 테마: 색, 글꼴, 모서리, 모드별 값, 프로필별 여백 ([스키마](https://parksubeom.github.io/bumpist-design/schemas/theme/v0.json))
- C2 부품 목록: 부품마다 언제 쓰는지, 언제 쓰면 안 되는지, 필요한 상태 ([스키마](https://parksubeom.github.io/bumpist-design/schemas/catalog/v0.json), [`packages/ui/catalog.json`](./packages/ui/catalog.json))

</details>

## 패키지 배포 (메인테이너)

1. 바꾼 패키지마다 `pnpm changeset`으로 변경 내용을 적어 PR에 함께 올려요.
2. 합치면 `release` 워크플로가 버전을 올리는 PR(`chore(release): 패키지 버전 올리기`)을 열어요.
3. 그 PR을 합치면 npm에 없는 버전을 배포해요. 토큰 없이 npm trusted publishing으로 로그인하고 provenance가 붙어요.

npmjs.com의 `@bumpist/tokens`, `@bumpist/ui` 설정에 trusted publisher가 있어야 해요. 저장소 `parksubeom/bumpist-design`, 워크플로 파일 `release.yml`, 바로 배포 허용으로 등록해요. 처음 등록하면 2일 안에 배포해야 만료되지 않아요. 그래서 버전 PR을 합치기 직전에, 그 PR이 버전을 올리는 패키지만 등록해요. 다른 패키지는 그 패키지의 버전이 처음 오를 때 등록해요.

## Bumpist 저장소

따로 써도 되고, 함께 쓰면 위의 파일 형식으로 서로 이어져요.

| 저장소 | 들어 있는 것 |
| --- | --- |
| [bumpist-code](https://github.com/parksubeom/bumpist-code) | Claude Code가 작업 전에 읽는 프론트엔드 규칙과 스킬 (Vue, React, Next.js) |
| **bumpist-design** (여기) | 디자인 토큰과 React 부품 (`@bumpist/tokens`, `@bumpist/ui`) |
| [bumpist-agents](https://github.com/parksubeom/bumpist-agents) | 아이디어를 Next.js 서비스로 만드는 Claude Code 플러그인 |
| [bumpist-ship](https://github.com/parksubeom/bumpist-ship) | GitHub Actions 재사용 워크플로: 검사, Vercel 배포, npm 배포 |
| [claude-distill](https://github.com/parksubeom/claude-distill) | Claude Code 세션에서 알게 된 것과 함정을 기록하는 훅 |

## 라이선스

MIT
