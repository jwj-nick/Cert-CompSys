// Registry of all study apps
// Each entry maps to a JSX file in jsxfiles/
export const apps = [
  {
    id: 'app1-number-systems',
    title: 'Number Systems',
    description: '2의 보수, 보수 뺄셈, 오버플로우, 가감산기 학습',
    category: 'Computer Architecture',
  },
  {
    id: 'app2-conversion-tree',
    title: 'Conversion & Tree',
    description: '진법 변환 (2/8/10/16진수), 이진 트리 순회',
    category: 'Computer Architecture',
  },
  {
    id: 'app3-code-systems',
    title: 'Code Systems',
    description: 'BCD, 3초과 코드, 그레이 코드 등 부호화 시스템',
    category: 'Computer Architecture',
  },
  {
    id: 'mod-n-counter-design',
    title: 'MOD-N Counter Design',
    description: '비동기 MOD-N 카운터 설계 도구 (파형 시각화, J/K/CP 로직)',
    category: 'Digital Logic',
  },
  {
    id: 'counter-circuit-exam',
    title: 'Counter Circuit Exam',
    description: '비동기 카운터 회로 설계 시험 (BCD, MOD-12, MOD-6)',
    category: 'Digital Logic',
  },
  {
    id: 'counter-types-quiz',
    title: 'Counter Types Quiz',
    description: '카운터 유형 단답형 퀴즈 (플립플롭, Johnson, MOD-N)',
    category: 'Digital Logic',
  },
  {
    id: 'counter-frequency-quiz',
    title: 'Counter Frequency Quiz',
    description: '카운터 분주기 주파수 계산 연습 (링, 리플, 존슨, MOD-N 체인)',
    category: 'Digital Logic',
  },
  {
    id: 'disk-scheduling-practice',
    title: 'Disk Scheduling Practice',
    description: '디스크 스케줄링 알고리즘 연습 (FCFS, SSTF, SCAN, C-SCAN, LOOK)',
    category: 'OS',
  },
  {
    id: 'hdd-counter-shortanswer',
    title: 'HDD & Counter Short Answer',
    description: 'HDD 접근 시간 + 카운터 설계 단답형 (10문항)',
    category: 'OS / Digital Logic',
  },
  {
    id: 'c-tracing-practice',
    title: 'C Tracing Practice',
    description: 'C 언어 코드 트레이싱 (포인터, 비트연산, 재귀, 구조체)',
    category: 'Programming',
  },
  {
    id: 'comprehensive-practice',
    title: 'Comprehensive Practice',
    description: '종합 연습 (OS, 컴퓨터구조, 디지털 논리)',
    category: 'Comprehensive',
  },
];
