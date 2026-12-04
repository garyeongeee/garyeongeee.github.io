# 동래 푸르지오 에듀포레 공식 홈페이지 (prugioeduforet.com)

`https://prugioeduforet.com` 사이트를 GitHub Pages로 옮긴 저장소입니다.
기존 닷홈 호스팅에 올라가 있던 정적 사이트를 그대로(경로 구조 포함) 옮겨 왔습니다.

## 화면 구성

| 주소 | 내용 |
|---|---|
| `/` | 첫 화면. `www.prugio.com/hb/2025/eduforet/index.html`로 이동 |
| `/www.prugio.com/hb/2025/eduforet/index.html` | 메인 |
| `/www.prugio.com/hb/2025/eduforet/pages/*.html` | 서브페이지 (사업개요·입지환경·프리미엄·오시는길·단지설계·조경설계·단지배치도·평면안내·E모델하우스·인테리어·시스템·커뮤니티·언론보도·이벤트 등) |
| `/www.prugio.com/hb/2025/eduforet/customer/customer.html` | 관심고객등록·방문예약 |
| `/www.prugio.com/hb/2025/eduforet/assets/` | css / js / 이미지 / 동영상 |
| `/hb/2025/eduforet/...` | 일부 페이지가 절대경로(`/hb/...`)로 부르는 이미지 사본 |

## 수정 방법

1. 고칠 파일을 직접 편집합니다. 메인은 `www.prugio.com/hb/2025/eduforet/index.html`,
   방문예약은 같은 폴더의 `customer/customer.html`입니다.
2. `main` 브랜치에 커밋·푸시하면 1~2분 안에 `https://garyeongeee.github.io/` 에 자동 반영됩니다.

## 메모

- `.nojekyll` 이 있어야 `_` 로 시작하는 폴더·파일이 그대로 배포됩니다.
- 커스텀 도메인(`prugioeduforet.com`) 연결 전이라 `CNAME` 파일은 아직 넣지 않았습니다.
- 구글 애널리틱스(GA4)·구글 애즈 전환 태그(`AW-18610686579`)는 메인과 방문예약 페이지에 들어 있습니다.
