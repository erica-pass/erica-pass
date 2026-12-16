# ERICA PASS

한양대학교 ERICA 학생을 위한 단과대학별 제휴 혜택 안내 서비스입니다.

[ERICA PASS 웹페이지 열기](https://erica-pass.github.io/erica-pass/)

## 프로젝트 소개

같은 매장에서도 소속 단과대학에 따라 혜택과 이용 조건이 다릅니다. ERICA PASS는 학생회마다 흩어져 있던 제휴 공지를 한곳에 모아, 학생이 자기 단과대학의 혜택을 찾아볼 수 있도록 만든 오픈소스SW 팀 프로젝트입니다. 2026년 학생회 제휴 안내 게시물 39건을 바탕으로 10개 단과대학·칼리지의 제휴 정보를 정리했습니다.

## 이용 방법

1. 첫 화면에서 소속 단과대학을 선택합니다. 검색창에 `공대`, `소융대` 같은 약칭을 입력해도 됩니다.
2. 한식, 중식, 일식, 양식, 카페, 디저트, 놀거리 등 원하는 업종을 고르거나 업체명을 검색합니다.
3. 업체 카드의 **이용 조건 및 원문**을 열면 적용 기간, 학생증 제시 등 이용 조건과 해당 학생회 공지를 확인할 수 있습니다.

## 기여 내역

팀에서 소속 단과대학을 먼저 고르고 업종별로 업체를 찾는 이용 흐름을 기획하고, 단과대학별 학생회 공지 링크를 수집했습니다.


## 팀원별 기여 내역

| 이름 | 담당 역할 | 세부 기여 내용 |
| --- | --- | --- |
| 박시우 | 프로젝트 총괄 및 개발 | 웹사이트 구현, GitHub 저장소 관리, Issue 및 PR 관리, GitHub Pages 배포 |
| 박서언 | 서비스 기획 | 웹사이트 기능 구성, 사용자 이용 흐름 설계 |
| 김민성 | 자료 조사 | 단과대학별 학생회 제휴 정보 및 업체 자료 수집 |
| 이세한 | 데이터 정리 | 제휴 업체 업종 분류, 혜택 및 이용 조건 정리 |
| 손영재 | UI/UX 및 테스트 | 웹사이트 디자인 개선, 모바일 환경 및 기능 점검 |

프로젝트 초기에는 팀원들과 함께 서비스 기획, 자료 조사 및 웹사이트 개발을 진행하였으며, 프로젝트 총괄을 담당한 박시우의 계정을 중심으로 작업 내용을 관리하였습니다. 이후 팀원별 Github 계정을 활용하여 코드 수정, 기능 개선 및 문서 작성에 참여하였습니다. 또한 Issue, Branch, Commit, Pr, Merge 등을 활용하여 변경사항과 협업 과정을 체계적으로 관리하였습니다. 

초기 작접 특성상 일부 commit 기록은 하나의 계정에 집중되어 있으나, 팀원별 실제 역할과 기여 ㅐ용은 위의 기여 내역에 정리하였습니다. 

| 기여자 | 작업 내용 | 작업 기록 |
| --- | --- | --- |
| [@erica-pass](https://github.com/erica-pass) | 단과대학별 업체 데이터와 검색 화면을 저장소에 추가하고, 화면 스타일과 README의 서비스 링크를 반영했습니다. | [업체 데이터·검색 화면](https://github.com/erica-pass/erica-pass/commit/acfb771adcad5dbd155fa0f12c61d3873ca57347) · [화면 스타일](https://github.com/erica-pass/erica-pass/commit/e108e92a57599725efc4fcaf1e8eea44f92539e7) · [서비스 링크](https://github.com/erica-pass/erica-pass/commit/a4a769bf7d5d2102edfbb134e886d36e324bae9d) |

GitHub Copilot은 단일 HTML 파일에 화면과 데이터를 통합하고 GitHub Pages 배포 설정을 작성하는 데 보조 도구로 사용했습니다. [HTML 통합 및 배포 설정](https://github.com/erica-pass/erica-pass/commit/b220c75877df79bd766667ffd78579f64de37e53)

## 주요 기능 개선 및 협업 기록

| 작업 내용 | Issue | Pull Request |
| --- | --- | --- |
| 업체명 오타 허용 검색 기능 개선 | [Issue #1](https://github.com/erica-pass/erica-pass/issues/1) | [PR #4](https://github.com/erica-pass/erica-pass/pull/4) |
| 모바일 검색 및 공지 링크 사용성 개선 | [Issue #3](https://github.com/erica-pass/erica-pass/issues/3) | [PR #5](https://github.com/erica-pass/erica-pass/pull/5) |

각 기능별로 작업 브랜치를 생성하고 코드 수정, Commit, Pull Request, Merge 과정을 진행했습니다.

업체명 오타 검색 기능의 코드 개선에는 ChatGPT를 보조 도구로 활용했습니다.

## 실행 및 배포

HTML, CSS, JavaScript로 구현했으며 GitHub Pages에서 배포합니다. 제휴 정보와 화면은 이 저장소에서 관리합니다. 배포에 사용하는 [index.html](./index.html)은 브라우저에서 직접 열어도 실행됩니다.
