# Plan: bkit-github-guide-website

## Executive Summary

| 항목 | 내용 |
|------|------|
| Feature | bkit + GitHub 가이드 웹사이트 |
| 시작일 | 2026-03-31 |
| 예상 기간 | 1~2일 |

### Value Delivered (4-Perspective)

| 관점 | 내용 |
|------|------|
| **Problem** | bkit 완전 초보자가 VSCode 설치부터 GitHub 커밋/푸시까지 어디서부터 시작해야 할지 모름 |
| **Solution** | 단계별 스크린샷 + 복사 가능한 코드 블록으로 구성된 튜토리얼 웹사이트 |
| **Function UX Effect** | 4단계 흐름(VSCode → bkit → GitHub 연동 → 커밋/푸시)을 따라가면 누구나 완료 가능 |
| **Core Value** | 링크 하나로 팀원·지인에게 공유 가능한 bkit 온보딩 가이드 |

---

## Context Anchor

| 항목 | 내용 |
|------|------|
| **WHY** | bkit 초보자가 스스로 설정을 완료할 수 있도록 공유 가능한 튜토리얼이 필요 |
| **WHO** | bkit을 처음 접하는 완전 초보자 (개발 경험 불문) |
| **RISK** | 스크린샷이 버전 업데이트로 outdated될 수 있음 |
| **SUCCESS** | 가이드만 따라가면 bkit 설치 + GitHub 커밋/푸시 완료 가능 |
| **SCOPE** | 순수 HTML/CSS/JS, GitHub Pages 배포, V1 단일 페이지 |

---

## 1. 개요

bkit과 GitHub를 처음 사용하는 초보자를 위한 단계별 튜토리얼 웹사이트.  
순수 HTML/CSS/JS로 제작하여 GitHub Pages에 무료 배포한다.

## 2. 요구사항

### 필수 (V1)
- **R1**: 4단계 순서대로 따라할 수 있는 설치 가이드
  - Step 1: VSCode 설치
  - Step 2: bkit 설치 및 설정
  - Step 3: GitHub 연동 (GitHub CLI + 토큰)
  - Step 4: 커밋/푸시 실행
- **R2**: 모든 명령어에 복사 버튼이 있는 코드 블록
- **R3**: 각 단계에 실제 화면 스크린샷 삽입

### 제외 (V2)
- 다크 모드 토글
- 다국어 지원
- 검색 기능

## 3. 성공 기준

| 기준 | 측정 방법 |
|------|-----------|
| 초보자가 가이드만 보고 설정 완료 가능 | 지인 1명에게 테스트 |
| 모든 코드 블록에 복사 버튼 작동 | 클릭 시 클립보드에 복사 확인 |
| 모바일에서도 읽기 편함 | 스마트폰으로 확인 |
| GitHub Pages 배포 완료 | URL 접속 확인 |

## 4. 기술 스택

| 항목 | 선택 | 이유 |
|------|------|------|
| 마크업 | HTML5 | 빌드 툴 불필요 |
| 스타일 | CSS3 | 외부 의존성 없음 |
| 인터랙션 | Vanilla JS | 복사 버튼 등 최소 기능 |
| 배포 | GitHub Pages | 무료, 설정 간단 |

## 5. 페이지 구조

```
index.html         ← 메인 (단일 페이지)
style.css          ← 스타일
script.js          ← 복사 버튼 등 인터랙션
images/            ← 스크린샷 이미지
  step1-vscode.png
  step2-bkit.png
  step3-github.png
  step4-commit.png
```

## 6. User Intent Discovery (Plan Plus)

| 항목 | 답변 |
|------|------|
| 핵심 문제 | bkit 초보자가 스스로 설정을 못 함 |
| 대상 사용자 | bkit 완전 초보자 |
| 공유 방식 | 링크로 공유하는 공개 튜토리얼 |

## 7. Alternatives Explored (Plan Plus)

| 방식 | 선택 여부 | 이유 |
|------|-----------|------|
| A. 순수 HTML/CSS/JS | ✅ 선택 | 빌드 툴 없이 GitHub Pages 바로 배포 |
| B. Next.js | ❌ 제외 | Node.js 환경 필요, 초보자에게 복잡 |
| C. VitePress | ❌ 제외 | Node.js 환경 필요 |

## 8. YAGNI Review (Plan Plus)

| 기능 | V1 포함 | 이유 |
|------|---------|------|
| 단계별 설치 가이드 | ✅ | 핵심 콘텐츠 |
| 코드 블록 + 복사 버튼 | ✅ | UX 필수 |
| 스크린샷 이미지 | ✅ | 초보자 이해 필수 |
| 다크 모드 | ❌ V2 | 핵심 기능 아님 |

## 9. 다음 단계

```
/pdca design bkit-github-guide-website
```
