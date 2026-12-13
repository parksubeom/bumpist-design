# @bumpist/ui

Bumpist 디자인 시스템의 React 부품이에요. [Radix Primitives](https://www.radix-ui.com/primitives)로 키보드와 화면 낭독기 동작을 맞추고, Tailwind CSS v4와 Bumpist 토큰으로 모양을 입혀요.

## 설치

```bash
pnpm add @bumpist/ui @bumpist/tokens
```

React 19와 Tailwind CSS v4가 필요해요.

## 연결

전역 CSS에서 Tailwind, 토큰, 부품 순서로 불러와요.

```css
@import "tailwindcss";
@import "@bumpist/tokens/tailwind.css";
@import "@bumpist/tokens/css";
@import "@bumpist/ui/styles.css";
```

서비스 전용 테마를 만들었다면 `@bumpist/tokens` 대신 그 테마의 `tailwind.css`와 `tokens.css`를 불러와요. 그다음 `<html>`에 테마와 모드, 프로필을 적어요.

```html
<html data-theme="paper" data-mode="light" data-profile="consumer">
```

- `data-profile="workspace"`인 요소 안에서는 부품이 작업 공간 크기(높이 40px, 14px 글자)로 바뀌어요. 바깥은 소비자형(높이 48px, 16px 글자)이에요.
- Tailwind 기본 색, 모서리, 그림자는 없어요. `bg-primary`, `text-fg`, `rounded-control`처럼 Bumpist 이름만 써요.

## 부품

| 부품 | 쓰는 곳 |
| --- | --- |
| `Button` | 다음에 할 일 하나: 저장, 보내기, 계속 |
| `IconButton` | 도구 모음과 줄마다 반복되는 작은 동작. `label` 필수 |
| `Field` + `Input` · `Textarea` · `Select` | 라벨, 도움말, 오류 문구가 연결된 입력 |
| `Checkbox` | 켜고 끄는 선택, 여러 개를 고르는 선택 |
| `Card` | 목록이나 격자의 항목 하나. `asChild`로 링크가 돼요 |
| `EmptyState` · `ErrorState` | 비어 있을 때, 불러오지 못했거나 볼 수 없을 때 |
| `Skeleton` | 모양을 아는 내용이 불러와지는 동안 |
| `Dialog` | 지우기 확인, 짧은 집중 작업. 휴대폰에서는 아래에서 올라와요 |
| `ToastProvider` + `useToast` | 동작 뒤의 짧은 알림. 오류는 닫을 때까지 남아요 |
| `Badge` | 항목 옆의 짧은 상태나 숫자. 상태는 항상 글로 |
| `Tabs` | 같은 것을 두 가지에서 다섯 가지로 나눠 보기 |
| `Table` | 작업 공간 화면에서 여러 줄 비교하기 |

```tsx
import { Button, Field, Input } from "@bumpist/ui";

export function SignInForm() {
  return (
    <form className="flex flex-col gap-stack">
      <Field label="이메일" description="로그인 링크를 보내 드려요">
        <Input type="email" name="email" autoComplete="email" />
      </Field>
      <Button type="submit">로그인 링크 받기</Button>
    </form>
  );
}
```

부품마다 언제 쓰고 언제 쓰지 말아야 하는지는 [`catalog.json`](./catalog.json)(C2)에 있어요. bumpist-agents는 이 파일을 읽고 화면을 설계해요.

## 개발

```bash
pnpm --filter @bumpist/ui test
pnpm --filter @bumpist/ui build
```

부품을 더하거나 이름을 바꾸면 `catalog.json`도 같이 고쳐요. 테스트가 둘이 맞는지 확인해요.
