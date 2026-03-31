# Design: bkit-github-guide-website

> 작성일: 2026-03-31 | Plan 기반 설계

## Context Anchor

| 항목 | 내용 |
|------|------|
| **WHY** | bkit 초보자가 스스로 설정을 완료할 수 있도록 공유 가능한 튜토리얼이 필요 |
| **WHO** | bkit을 처음 접하는 완전 초보자 (개발 경험 불문) |
| **RISK** | 스크린샷이 버전 업데이트로 outdated될 수 있음 |
| **SUCCESS** | 가이드만 따라가면 bkit 설치 + GitHub 커밋/푸시 완료 가능 |
| **SCOPE** | 순수 HTML/CSS/JS, GitHub Pages 배포, V1 단일 페이지 |

---

## 1. Overview

순수 HTML/CSS/JS로 제작하는 단일 페이지 튜토리얼 웹사이트.  
파일을 HTML/CSS/JS로 분리하여 유지보수 용이성과 단순함의 균형을 맞춘다.  
GitHub Pages에 바로 배포 가능하며, 빌드 도구 불필요.

## 2. Architecture Decision

**선택: Option B — 파일 분리 구조 (Pragmatic Balance)**

| 비교 | A (단일 파일) | B (파일 분리) ✅ | C (모듈 분리) |
|------|--------------|----------------|--------------|
| 파일 수 | 1개 | 4+이미지 | 10+ |
| 복잡도 | 최소 | 낮음 | 높음 |
| 유지보수 | 어려움 | 쉬움 | 복잡 |
| 배포 | 즉시 | GitHub Pages | 설정 필요 |

## 3. 파일 구조

```
d:\클로드코드\
├── index.html          ← 메인 페이지 (4단계 콘텐츠 포함)
├── style.css           ← 전체 스타일 (레이아웃, 타이포그래피, 코드 블록)
├── script.js           ← 복사 버튼 인터랙션
└── images/             ← 스크린샷 이미지 (나중에 추가)
    ├── step1-vscode.png
    ├── step2-bkit.png
    ├── step3-github.png
    └── step4-commit.png
```

## 4. index.html 구조

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <!-- 메타 태그, CSS 링크 -->
</head>
<body>
  <header>         <!-- 사이트 제목 + 간단한 소개 -->
  <nav>            <!-- Step 1~4 앵커 네비게이션 -->
  <main>
    <section id="step1">  <!-- VSCode 설치 -->
    <section id="step2">  <!-- bkit 설치 -->
    <section id="step3">  <!-- GitHub 연동 -->
    <section id="step4">  <!-- 커밋/푸시 -->
  </main>
  <footer>         <!-- 간단한 출처/링크 -->
  <script src="script.js">
</body>
```

## 5. 각 Step 섹션 구조

```html
<section id="stepN">
  <h2>Step N: 제목</h2>
  <p>설명 텍스트</p>
  <img src="images/stepN-xxx.png" alt="설명">
  <div class="code-block">
    <pre><code>명령어</code></pre>
    <button class="copy-btn">복사</button>
  </div>
</section>
```

## 6. style.css 설계

```
CSS 구조:
  /* Reset & Base */
  /* Layout: max-width 800px, 중앙 정렬 */
  /* Header */
  /* Navigation (sticky, Step 링크) */
  /* Section (각 Step) */
  /* Code Block (배경색 #1e1e1e, 흰 텍스트) */
  /* Copy Button */
  /* Screenshot Image (max-width: 100%, border-radius) */
  /* Responsive (모바일 @media max-width: 600px) */
```

**색상 팔레트:**
| 요소 | 색상 |
|------|------|
| 배경 | `#ffffff` |
| 텍스트 | `#333333` |
| 포인트 | `#0366d6` (GitHub 블루) |
| 코드 배경 | `#1e1e1e` |
| 코드 텍스트 | `#d4d4d4` |
| 복사 버튼 | `#28a745` |

## 7. script.js 설계

```javascript
// 복사 버튼 기능
// - 모든 .copy-btn 에 클릭 이벤트 등록
// - 클릭 시 인접 <code> 텍스트를 클립보드에 복사
// - 버튼 텍스트 "복사" → "복사됨!" 로 0.5초 변경
```

## 8. 콘텐츠 계획

### Step 1: VSCode 설치
- VSCode 다운로드 링크
- 설치 방법 (Windows 기준)
- 스크린샷: VSCode 실행 화면

### Step 2: bkit 설치 및 설정
```bash
# Claude Code 설치 (npm)
npm install -g @anthropic/claude-code

# bkit 플러그인 설치
/install-plugin bkit
```
- 스크린샷: bkit 설치 완료 화면

### Step 3: GitHub 연동
```bash
# GitHub CLI 설치 (winget)
winget install --id GitHub.cli --accept-source-agreements

# Git 설정
git config --global user.name "깃허브닉네임"
git config --global user.email "이메일@gmail.com"

# GitHub 로그인
gh auth login
```
- 스크린샷: gh auth status 결과 화면

### Step 4: 커밋/푸시
```bash
# 저장소 초기화
git init

# GitHub 저장소 생성 및 연결
gh repo create 저장소이름 --public

# 커밋 & 푸시
git add .
git commit -m "첫 번째 커밋"
git push -u origin main
```
- 스크린샷: GitHub 저장소 생성 완료 화면

## 9. 배포 계획

GitHub Pages 배포 (무료):
1. `claudecode` 저장소에 파일 푸시
2. GitHub → Settings → Pages → Source: main branch
3. 자동 배포 완료 → `https://jyfree70.github.io/claudecode/`

## 10. 테스트 계획

| 항목 | 방법 |
|------|------|
| 복사 버튼 동작 | 각 버튼 클릭 후 메모장에 붙여넣기 확인 |
| 모바일 반응형 | Chrome DevTools → iPhone 화면으로 확인 |
| 이미지 로딩 | 모든 이미지 경로 확인 |
| GitHub Pages 접속 | URL 직접 접속 확인 |

## 11. Implementation Guide

### 11.1 구현 순서
1. `index.html` — 기본 구조 + 4단계 콘텐츠 작성
2. `style.css` — 레이아웃 + 코드 블록 스타일
3. `script.js` — 복사 버튼 기능
4. `images/` — 스크린샷 추가 (선택, 나중에 추가 가능)
5. GitHub Pages 배포 설정

### 11.2 핵심 고려사항
- 코드 블록 복사 버튼: `navigator.clipboard.writeText()` 사용
- 이미지 없을 경우 `images/` 폴더 없어도 동작하게 처리
- 모바일 first CSS 작성

### 11.3 Session Guide

| 모듈 | 내용 | 예상 시간 |
|------|------|-----------|
| module-1 | index.html + 콘텐츠 | 30분 |
| module-2 | style.css | 20분 |
| module-3 | script.js + 복사 버튼 | 10분 |
| module-4 | GitHub Pages 배포 | 10분 |

```
/pdca do bkit-github-guide-website --scope module-1
/pdca do bkit-github-guide-website --scope module-2,module-3
/pdca do bkit-github-guide-website --scope module-4
```
