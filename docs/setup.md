# 앱에 붙이기

[README로 돌아가기](../README.md)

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

Tailwind의 기본 색, 모서리, 그림자는 지워져요. `bg-gray-100` 대신 `bg-surface`, `rounded-md` 대신 `rounded-control`처럼 Bumpist 이름만 남아요. 부품 목록과 쓰는 법은 [packages/ui](../packages/ui/README.md), 토큰 이름은 [packages/tokens](../packages/tokens/README.md)에 있어요.
