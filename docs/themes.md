# 테마와 원칙

[README로 돌아가기](../README.md)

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

### 계획 중인 테마 다섯 개

| 테마 | 생김새 | 어울리는 서비스 | 메인 색 | 서브 색 | 배경 | 모서리 |
| --- | --- | --- | --- | --- | --- | --- |
| midnight | 어두운 화면이 기본 | 개발 도구, 모니터링 | `#22D3EE` | `#A78BFA` | `#0B1020` | 12px |
| clinic | 부드럽고 차분함 | 헬스케어, 핀테크, 예약 | `#14B8A6` | `#FB7185` | `#F6FAF9` | 16px |
| studio | 잡지 같은 편집 디자인 | 콘텐츠, 커머스, 포트폴리오 | `#166534` | `#CA8A04` | `#FAF7F2` | 12px |
| bold | 큰 글자 | 크리에이터, 이벤트, 출시 페이지 | `#2563EB` | `#F97316` | `#F5F5F4` | 12px |
| pop | 밝은 색 | 소비자 앱, 커뮤니티, 교육 | `#8B5CF6` | `#F472B6` | `#FBF7FF` | 16px |

## 다른 도구와 주고받는 파일 형식

이 형식에 맞춘 다른 디자인 시스템도 [bumpist-agents](https://github.com/parksubeom/bumpist-agents)에서 쓸 수 있어요.

- C1 테마: 색, 글꼴, 모서리, 모드별 값, 프로필별 여백 ([스키마](https://parksubeom.github.io/bumpist-design/schemas/theme/v0.json))
- C2 부품 목록: 부품마다 언제 쓰는지, 언제 쓰면 안 되는지, 필요한 상태 ([스키마](https://parksubeom.github.io/bumpist-design/schemas/catalog/v0.json), [`packages/ui/catalog.json`](../packages/ui/catalog.json))
