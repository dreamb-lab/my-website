# 나를 소개하는 웹사이트

HTML, CSS, JavaScript를 활용하여 제작한 반응형 개인 포트폴리오 웹사이트입니다.

외부 라이브러리 없이 순수 HTML, CSS, JavaScript를 사용하여 구현했으며, 사용자 이벤트에 따른 DOM 조작과 상태 변경을 경험하는 것을 목표로 제작했습니다.

## 배포 주소

https://dreamb-lab.github.io/my-website/

## 주요 기능

### 반응형 웹 디자인
- 모바일, 태블릿, 데스크톱 환경 지원
- Flexbox와 Grid를 활용한 레이아웃 구성
- 모바일 퍼스트 디자인

### 인터랙티브 기능
- 햄버거 메뉴 열기 및 닫기
- 네비게이션 부드러운 스크롤
- 스크롤 위치에 따른 헤더 스타일 변경
- 맨 위로 이동 버튼
- Intersection Observer를 활용한 스크롤 애니메이션
- 다크 모드 및 설정 저장

### Contact 폼
- 이름, 이메일, 메시지 필수값 검사
- 이메일 형식 검사
- 입력 오류 메시지 표시
- 제출 성공 메시지 표시

※ 실제 이메일 발송 기능은 포함하지 않습니다.

### GitHub API 연동
- GitHub REST API를 이용한 저장소 목록 불러오기
- 프로젝트 카드 동적 생성
- 로딩, 성공, 오류, 빈 상태 UI 구현
- 오류 발생 시 다시 시도 기능

## 사용 기술

- HTML5
- CSS3 (CSS Variables, Flexbox, Grid, Media Queries)
- JavaScript (ES6+, DOM, Fetch API, async/await, localStorage)
- GitHub REST API
- GitHub Pages

## 주요 설정값

- 맨 위로 버튼: 스크롤 300px 이상
- 헤더 배경 변경: 스크롤 60px 이상
- 스크롤 애니메이션 threshold: 0.2
- 태블릿 브레이크포인트: 768px
- 데스크톱 브레이크포인트: 1024px

## 스크린샷

### 데스크톱 화면
![Desktop Screenshot](images/screenshot-desktop.jpeg)

### 모바일 화면
![Mobile Screenshot](images/screenshot-mobile.jpeg)

### 다크 모드
![Dark Mode Screenshot](images/screenshot-dark.jpeg)
