<h1 align="center"><img src="./assets/banner.svg" alt="bumpist-design" width="100%"></h1>

<p align="center">
  <a href="https://www.npmjs.com/package/@bumpist/ui"><img alt="npm: @bumpist/ui" src="https://img.shields.io/npm/v/@bumpist/ui?style=flat-square&label=%40bumpist%2Fui&color=4F46E5"></a>
  <a href="https://www.npmjs.com/package/@bumpist/tokens"><img alt="npm: @bumpist/tokens" src="https://img.shields.io/npm/v/@bumpist/tokens?style=flat-square&label=%40bumpist%2Ftokens&color=4F46E5"></a>
  <img alt="라이선스: MIT" src="https://img.shields.io/badge/license-MIT-555555?style=flat-square">
</p>

Bumpist로 만드는 서비스의 색, 모서리, 간격 같은 디자인 값(`@bumpist/tokens`)과 버튼, 입력창 같은 React 부품(`@bumpist/ui`)이에요. 글자가 잘 안 보이는 색 조합이면 디자인 값을 만들지 않고 멈춰요.

> [!NOTE]
> 0.1.0이에요. 테마는 paper 하나(라이트·다크, 소비자형·작업 공간형)이고, 부품은 16개예요. 부품을 상태별로 보는 Storybook은 저장소를 받아 내 컴퓨터에서 띄워요. 공개 사이트는 아직 없어요.

## 어떻게 쓰나요

[bumpist-agents](https://github.com/parksubeom/bumpist-agents)로 서비스를 만들면 따로 설치할 일이 없어요. 화면 설계 단계에서 고른 시안의 색으로 테마를 만들고, 세팅 단계에서 부품을 설치해요.

이미 있는 React 앱에 붙이려면 Claude Code에 이렇게 말해요.

```
https://github.com/parksubeom/bumpist-design/blob/main/docs/setup.md 를 읽고 이 앱에 bumpist-design을 붙여 줘
```

직접 설정하려면 [앱에 붙이기](docs/setup.md)를 보세요. React 19와 Tailwind CSS v4를 쓰는 앱이어야 해요.

## 지키는 원칙

- 배경에 순백을, 글자에 순흑을 쓰지 않아요.
- 구역은 선 대신 여백과 글자 크기로 나눠요.
- 성공, 주의, 오류는 브랜드 색의 밝기 차이와 글로 보여 줘요. 초록, 노랑, 빨강 신호등 색은 쓰지 않아요.

원칙 전체와 번호는 [테마와 원칙](docs/themes.md#디자인-원칙)에 있어요.

## 맞지 않는 경우

- 부품은 React용이에요. Vue나 Svelte에서는 `@bumpist/tokens`의 CSS 변수만 쓸 수 있어요.
- 순백 배경이나 테두리로 나누는 화면이 꼭 필요하다면 원칙과 계속 부딪혀요.
- 테마가 여러 개 필요하다면 지금은 직접 만들어야 해요.

## 더 알아보기

- [앱에 붙이기](docs/setup.md): 설치, CSS 불러오기, 테마 적용
- [테마와 원칙](docs/themes.md): 테마 고치기와 새로 만들기, 디자인 원칙, 테마와 프로필, 다른 도구와 주고받는 파일 형식
- [부품 목록](packages/ui/README.md), [토큰 이름](packages/tokens/README.md)
- [패키지 배포](docs/releasing.md): 메인테이너용

| 다른 Bumpist 저장소 | 들어 있는 것 |
| --- | --- |
| [bumpist-agents](https://github.com/parksubeom/bumpist-agents) | 아이디어 한 줄을 Next.js 서비스로 만드는 Claude Code 플러그인 |
| [bumpist-code](https://github.com/parksubeom/bumpist-code) | Claude Code가 작업 전에 읽는 프론트엔드 규칙 |
| [bumpist-ship](https://github.com/parksubeom/bumpist-ship) | 저장소에 자동 검사와 배포를 붙이는 설정 |
| [claude-distill](https://github.com/parksubeom/claude-distill) | Claude Code가 작업하며 알게 된 것과 함정을 기록하는 훅 |

## 라이선스

MIT
