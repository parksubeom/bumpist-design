# 패키지 배포 (메인테이너)

[README로 돌아가기](../README.md)

1. 바꾼 패키지마다 `pnpm changeset`으로 변경 내용을 적어 PR에 함께 올려요.
2. 합치면 `release` 워크플로가 버전을 올리는 PR(`chore(release): 패키지 버전 올리기`)을 열어요. 이 PR을 열려면 저장소 Settings > Actions > General에서 "Allow GitHub Actions to create and approve pull requests"가 켜져 있어야 해요.
3. 그 PR을 합치면 npm에 없는 버전을 배포해요. 토큰 없이 npm trusted publishing으로 로그인하고 provenance가 붙어요.

npmjs.com의 `@bumpist/tokens`, `@bumpist/ui` 설정에 trusted publisher가 있어야 해요. 저장소 `parksubeom/bumpist-design`, 워크플로 파일 `release.yml`, 바로 배포 허용으로 등록해요. 처음 등록하면 2일 안에 배포해야 만료되지 않아요. 그래서 버전 PR을 합치기 직전에, 그 PR이 버전을 올리는 패키지만 등록해요. 다른 패키지는 그 패키지의 버전이 처음 오를 때 등록해요.
