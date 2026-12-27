# @bumpist/tokens

## 0.2.0

### Minor Changes

- 3246ab8: 실제 서비스의 디자인 시스템에서 가져온 테마는 모서리 둥글기를 그 서비스의 값으로 쓸 수 있어요. 테마에 `reference`(아카이브, 이름, 커밋)를 적으면 UI-005가 12px/16px 대신 0~32px을 허용하고, `inputs.radiusContainer`로 카드와 대화상자의 둥글기를 따로 정해요. `reference`가 없는 테마는 지금처럼 12px/16px이에요.

## 0.1.0

### Minor Changes

- 첫 공개 버전이에요. `@bumpist/tokens`는 paper 테마를 CSS 변수, Tailwind v4 설정, JSON으로 내보내고 만들 때 대비와 원칙을 검사해요. `@bumpist/ui`는 Radix와 Bumpist 토큰으로 만든 부품 16개(Button, IconButton, Input, Textarea, Select, Checkbox, Field, Card, EmptyState, ErrorState, Dialog, Skeleton, Toast, Badge, Tabs, Table)와 부품 목록(catalog.json, C2)을 담아요.
