# @bumpist/tokens

Bumpist 디자인 시스템의 디자인 토큰이에요. 같은 값을 CSS 변수, Tailwind CSS v4 테마, JSON 세 가지로 내보내요. 지금 들어 있는 테마는 paper 하나예요.

## 설치

```bash
pnpm add @bumpist/tokens
```

| 불러오는 경로 | 들어 있는 것 |
| --- | --- |
| `@bumpist/tokens/css` | 테마·모드·프로필별 CSS 변수(`--bp-sys-*`) |
| `@bumpist/tokens/tailwind.css` | 위 변수를 Tailwind 이름으로 잇는 `@theme`. Tailwind 기본 색, 모서리, 그림자를 지워요 |
| `@bumpist/tokens/tokens.json` | 테마 → 모드 → 프로필 순서의 값 (디자인 도구나 스크립트용) |

## 쓰기

Tailwind CSS v4를 쓰면 둘 다 불러와요.

```css
@import "tailwindcss";
@import "@bumpist/tokens/tailwind.css";
@import "@bumpist/tokens/css";
```

Tailwind 없이 쓰면 `@bumpist/tokens/css`만 불러오고 `var(--bp-sys-color-primary)`처럼 써요.

`<html>`에 테마를 적어요. `data-mode`를 빼면 라이트, `data-profile`을 빼면 소비자형이에요. `data-profile`은 페이지 안의 요소에도 따로 적을 수 있어요.

```html
<html data-theme="paper" data-mode="light" data-profile="consumer">
```

## 이름

| Tailwind | CSS 변수 | 쓰는 곳 |
| --- | --- | --- |
| `bg` · `surface` · `surface-raised` | `--bp-sys-color-bg` · `-surface` · `-surface-raised` | 페이지 배경, 한 단계 들어간 면, 떠 있는 면 |
| `fg` · `fg-muted` | `--bp-sys-color-text` · `-text-muted` | 본문 글자, 보조 글자 |
| `primary` · `on-primary` | `--bp-sys-color-primary` · `-primary-fg` | 메인 색과 그 위의 글자 |
| `accent` · `on-accent` | `--bp-sys-color-accent` · `-accent-fg` | 서브 색과 그 위의 글자 |
| `positive` · `notice` · `negative` | `--bp-sys-color-positive` · `-notice` · `-negative` | 성공, 주의, 오류 |
| `focus-ring` · `input` | `--bp-sys-color-focus-ring` · `-input` | 키보드 초점 테두리, 입력창 경계 |
| `rounded-control` · `rounded-container` | `--bp-sys-radius-control` · `-container` | 버튼·입력창 12px, 카드·시트 16px |
| `shadow-overlay` | `--bp-sys-shadow-overlay` | 대화상자, 드롭다운, 토스트처럼 떠 있는 것 |
| `gap-stack` · `gap-section` (`p-*`, `space-y-*`도 같음) | `--bp-sys-space-stack` · `-section` | 요소 사이 24px·구역 사이 48px, 작업 공간형은 16px·32px |

이 조합은 빌드에서 글자 대비를 확인해요. `fg`·`fg-muted`와 `bg`·`surface`, `on-primary`와 `primary`, `on-accent`와 `accent`, 상태 색과 `bg`는 4.5:1 이상, `focus-ring`·`input`과 `bg`는 3:1 이상이에요. 다른 조합은 확인하지 않으니 위의 짝으로 써요.

## 테마를 만들기

테마 파일 형식(C1)과 빌드, 디자인 원칙 검사는 [bumpist-design](https://github.com/parksubeom/bumpist-design#테마를-고치거나-새로-만들기)에 있어요.

## 라이선스

MIT
