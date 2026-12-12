# ⚽ PitchLab

**THINK. PLAN. PLAY.**

나만의 축구 전술을 설계하고 시각화할 수 있는 인터랙티브 웹 기반 전술 보드 서비스입니다.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Zustand](https://img.shields.io/badge/Zustand-443E38?style=flat-square)
![Konva](https://img.shields.io/badge/Konva-0D83CD?style=flat-square)

## 1. 프로젝트 소개

PitchLab은 축구 팬과 전술에 관심 있는 사용자가 자신만의 포메이션을 구성하고, 선수의 움직임과 패스 경로를 시각적으로 표현할 수 있도록 기획한 웹 서비스입니다.

복잡한 설정이나 별도의 프로그램 설치 없이 웹 브라우저에서 직관적으로 전술을 설계할 수 있는 환경을 제공하는 것을 목표로 합니다.

향후 축구 경기 데이터와 AI를 활용한 전술 분석 서비스로 확장할 계획입니다.

## 2. 프로젝트 개요

| 구분 | 내용 |
| --- | --- |
| 프로젝트명 | PitchLab |
| 개발 형태 | 개인 프로젝트 |
| 플랫폼 | Web |
| 개발 분야 | Frontend |
| 개발 기간 | 2026.12 |
| 주요 기능 | 인터랙티브 축구 전술 보드 |
| 버전 | v1.0 |

## 3. 주요 기능

### Interactive Tactics Board

- Canvas 기반 축구 경기장 구현
- Drag & Drop을 활용한 자유로운 선수 배치
- 선수 이름, 등번호 및 색상 커스터마이징
- 축구공 객체 추가 및 이동
- 개별 객체 삭제 및 전술판 초기화

### Formation Presets

- 4-3-3, 4-4-2, 3-5-2 등 12가지 포메이션 제공
- 포메이션 미리보기 UI
- 선택한 포메이션에 따른 선수 자동 배치
- 포메이션 변경 시 기존 선수 정보 유지

### Team & Match Mode

- 우리 팀과 상대 팀 구분
- Single Team Mode: 단일 팀 중심의 전술 설계
- Match Mode: 상대 팀을 포함한 전술 설계
- 팀별 포메이션 설정 및 선수 관리

### Tactical Drawing

- 선수 이동 경로를 나타내는 실선 화살표
- 패스 경로를 나타내는 점선 화살표
- 실시간 화살표 그리기 미리보기
- 지우개 도구를 통한 객체 삭제

### Undo & Redo

- 전술판 변경 이력 관리
- 최대 50개의 작업 이력 저장
- 실행 취소 및 다시 실행
- 키보드 단축키 지원

### Export & Responsive Design

- 완성된 전술판 PNG 이미지 내보내기
- 데스크톱 및 모바일 반응형 UI
- 화면 크기에 따른 Canvas 자동 스케일링

## 4. 기술 스택

| 분류 | 기술 |
| --- | --- |
| Frontend | React |
| Language | TypeScript |
| Build Tool | Vite |
| State Management | Zustand |
| Canvas Rendering | Konva, React Konva |
| Styling | CSS |
| Icons | Lucide React |
| Version Control | Git, GitHub |
| Code Quality | ESLint |

## 5. 핵심 기술 구현

### 전역 상태 관리

Zustand를 활용하여 선수 정보, 팀 정보, 포메이션, 축구공, 화살표 및 편집 도구의 상태를 통합적으로 관리했습니다.

전술판과 각 UI 컴포넌트가 공통 상태를 참조하도록 구성하여 컴포넌트 간 데이터 전달의 복잡성을 줄였습니다.

### Canvas 기반 인터랙션

React Konva를 활용하여 경기장과 선수, 축구공, 화살표를 Canvas 객체로 구현했습니다.

각 객체에 클릭, 터치 및 드래그 이벤트를 적용하여 사용자가 전술판과 직접 상호작용할 수 있도록 설계했습니다.

### 포메이션 좌표 자동 생성

포메이션 문자열을 기반으로 수비, 미드필드, 공격 라인별 선수 수를 계산하고 경기장 내부 좌표를 자동으로 생성하는 로직을 구현했습니다.

이를 통해 포메이션별 좌표를 개별적으로 하드코딩하지 않고 다양한 포메이션을 제공할 수 있도록 구성했습니다.

### Snapshot 기반 편집 이력 관리

전술판의 상태를 Snapshot 형태로 저장하고, 이전 상태와 이후 상태를 각각 관리하여 Undo 및 Redo 기능을 구현했습니다.

선수 이동, 객체 추가 및 삭제, 포메이션 변경 등의 작업을 이전 상태로 복원할 수 있습니다.

### 반응형 Canvas 및 좌표 변환

ResizeObserver를 활용하여 경기장 컨테이너의 크기 변화를 감지하고, 화면 너비에 따라 Canvas의 표시 크기를 조정했습니다.

내부 좌표 체계는 유지하면서 화면 좌표를 경기장 좌표로 변환하여 화면 크기에 따른 전술 데이터의 일관성을 유지하도록 설계했습니다.

## 6. 프로젝트 구조

```text
pitchlab/
├── public/
├── src/
│   ├── assets/        # 이미지 및 정적 리소스
│   ├── components/    # UI 및 전술판 컴포넌트
│   ├── constants/     # 경기장 설정 및 포메이션
│   ├── hooks/         # 커스텀 훅
│   ├── store/         # Zustand 전역 상태 관리
│   ├── types/         # TypeScript 타입 정의
│   ├── App.tsx
│   ├── App.css
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── README.md
```

## 7. 실행 방법

### Repository Clone

```bash
git clone https://github.com/dori-20/pitchlab.git
cd pitchlab
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

브라우저에서 `http://localhost:5173`에 접속합니다.

### Production Build

```bash
npm run build
```

## 8. 향후 개발 계획

- [ ] 전술판 저장 및 불러오기
- [ ] 전술 공유 링크 생성
- [ ] 선수 움직임 애니메이션
- [ ] 축구 경기 및 선수 데이터 API 연동
- [ ] K리그 기반 팀 및 선수 정보 제공
- [ ] AI 기반 상대 팀 전술 분석
- [ ] AI 기반 포메이션 및 대응 전술 추천

---

**PitchLab — Every great game begins with a plan.**
