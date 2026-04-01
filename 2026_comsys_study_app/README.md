# CompSys Study Apps

정보처리기사 / 컴퓨터시스템 학습용 인터랙티브 앱 모음 (19개)

## Quick Start

```bash
cd study_apps
npm install        # 최초 1회
npm run dev        # 개발 서버 실행 → http://localhost:5173
```

브라우저에서 대시보드가 열리면 원하는 앱 카드를 클릭하여 실행.

## 앱 목록

| App | Category | 내용 |
|-----|----------|------|
| Number Systems | Computer Architecture | 2의 보수, 보수 뺄셈, 오버플로우, 가감산기 |
| Conversion & Tree | Computer Architecture | 진법 변환 (2/8/10/16진수), 이진 트리 순회 |
| Code Systems | Computer Architecture | BCD, 3초과 코드, 그레이 코드 등 부호화 시스템 |
| MOD-N Counter Design | Digital Logic | 비동기 MOD-N 카운터 설계, 파형 시각화 |
| Counter Circuit Exam | Digital Logic | BCD/MOD-12/MOD-6 카운터 회로 시험 |
| Counter Types Quiz | Digital Logic | 플립플롭, Johnson, MOD-N 단답형 퀴즈 |
| Counter Frequency Quiz | Digital Logic | 카운터 분주기 주파수 계산 (링, 리플, 존슨, MOD-N 체인) |
| Disk Scheduling Practice | OS | FCFS/SSTF/SCAN/C-SCAN/LOOK 알고리즘 연습 |
| HDD & Counter Short Answer | OS / Digital Logic | HDD 접근시간 + 카운터 설계 단답형 10문항 |
| C Tracing Practice | Programming | C 코드 트레이싱 (포인터, 비트연산, 재귀) |
| Comprehensive Practice | Comprehensive | OS + 컴퓨터구조 + 디지털논리 종합 |
| **4-1. 레지스터 전송과 마이크로 동작** | PART4 컴퓨터시스템 | 레지스터, 플래그, 시프트 연산 (10문항) |
| **4-2. 소프트웨어 이해와 구현** | PART4 컴퓨터시스템 | 컴파일러, 로더, 인터프리터 (7문항) |
| **4-3. CPU** | PART4 컴퓨터시스템 | 명령어 형식, 주소지정, 명령 사이클 (16문항) |
| **4-4. 마이크로 프로그램 제어구조** | PART4 컴퓨터시스템 | Fetch/Execute 마이크로 오퍼레이션 (5문항) |
| **4-5. 연산 프로세서 설계** | PART4 컴퓨터시스템 | 논리 연산, RISC/CISC, 펌웨어 (7문항) |
| **4-6. 메모리구조** | PART4 컴퓨터시스템 | 캐시, RAM 구성, 가상메모리, 인터리빙 (20문항) |
| **4-7. 입출력 구조** | PART4 컴퓨터시스템 | DMA, 인터럽트, 채널, 데이지체인 (13문항) |
| **4-8. 병렬 컴퓨터 구조** | PART4 컴퓨터시스템 | 파이프라인, Flynn 분류, 해저드 (7문항) |

## 구조

```
study_apps/
├── index.html              # Vite 엔트리
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx            # ReactDOM 마운트
│   ├── Dashboard.jsx       # 포탈/대시보드 (앱 선택 UI)
│   └── apps.js             # 앱 레지스트리 (메타데이터)
└── jsxfiles/               # 개별 학습 앱 (각각 독립 React 컴포넌트)
    ├── app1-number-systems.jsx
    ├── app2-conversion-tree.jsx
    ├── app3-code-systems.jsx
    ├── c-tracing-practice.jsx
    ├── comprehensive-practice.jsx
    ├── counter-circuit-exam.jsx
    ├── counter-frequency-quiz.jsx
    ├── counter-types-quiz.jsx
    ├── disk-scheduling-practice.jsx
    ├── hdd-counter-shortanswer.jsx
    ├── mod-n-counter-design.jsx
    ├── part4-1-register-transfer.jsx
    ├── part4-2-software.jsx
    ├── part4-3-cpu.jsx
    ├── part4-4-microprogram.jsx
    ├── part4-5-alu-design.jsx
    ├── part4-6-memory.jsx
    ├── part4-7-io.jsx
    └── part4-8-parallel.jsx
```

## 새 앱 추가하기 (2단계)

### Step 1: JSX 파일 추가

`jsxfiles/my-new-app.jsx` 생성. 아래 형식을 따를 것:

```jsx
import { useState } from "react";

export default function App() {
  return (
    <div style={{ maxWidth: 800, margin: "0 auto", padding: 24 }}>
      <h2>My New App</h2>
      {/* 내용 */}
    </div>
  );
}
```

- 반드시 `export default function App()` 패턴
- 외부 라이브러리 없이 React 훅만 사용
- 인라인 스타일 사용 (CSS 파일 불필요)

### Step 2: 레지스트리 등록

`src/apps.js` 에 엔트리 추가:

```js
{
  id: 'my-new-app',          // 파일명에서 .jsx 제외
  title: 'My New App',       // 대시보드에 표시될 제목
  description: '앱 설명',     // 카드에 표시될 설명
  category: 'Digital Logic',  // 필터 카테고리
},
```

저장 후 `npm run dev` 실행 중이면 자동 반영 (HMR).

## 빌드 & 배포

```bash
npm run build      # dist/ 에 정적 파일 생성
npm run preview    # 빌드 결과 로컬 미리보기
```

## 기술 스택

- React 18 + Vite 6
- 외부 UI 라이브러리 없음 (인라인 스타일)
- 각 앱은 lazy loading (대시보드에서 선택 시 로드)
