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
  {
    id: 'part4-1-register-transfer',
    title: '4-1. 레지스터 전송과 마이크로 동작',
    description: '레지스터, 플래그, 시프트 연산 단답형 (10문항)',
    category: 'PART4 컴퓨터시스템',
  },
  {
    id: 'part4-2-software',
    title: '4-2. 소프트웨어 이해와 구현',
    description: '컴파일러, 로더, 인터프리터 등 단답형 (7문항)',
    category: 'PART4 컴퓨터시스템',
  },
  {
    id: 'part4-3-cpu',
    title: '4-3. CPU',
    description: '명령어 형식, 주소지정, 명령 사이클 단답형 (16문항)',
    category: 'PART4 컴퓨터시스템',
  },
  {
    id: 'part4-4-microprogram',
    title: '4-4. 마이크로 프로그램 제어구조',
    description: 'Fetch/Execute 마이크로 오퍼레이션 단답형 (5문항)',
    category: 'PART4 컴퓨터시스템',
  },
  {
    id: 'part4-5-alu-design',
    title: '4-5. 연산 프로세서 설계',
    description: '논리 연산, RISC/CISC, 펌웨어 단답형 (7문항)',
    category: 'PART4 컴퓨터시스템',
  },
  {
    id: 'part4-6-memory',
    title: '4-6. 메모리구조',
    description: '캐시, RAM 구성, 가상메모리, 인터리빙 단답형 (20문항)',
    category: 'PART4 컴퓨터시스템',
  },
  {
    id: 'part4-7-io',
    title: '4-7. 입출력 구조',
    description: 'DMA, 인터럽트, 채널, 데이지체인 단답형 (13문항)',
    category: 'PART4 컴퓨터시스템',
  },
  {
    id: 'software-engineering',
    title: '소프트웨어 공학',
    description: '테스트, 재공학, SPICE, CMMI 단답형 (22문항: 원문제 8 + 변형 14)',
    category: 'Software Engineering',
  },
  {
    id: 'part4-8-parallel',
    title: '4-8. 병렬 컴퓨터 구조',
    description: '파이프라인, Flynn 분류, 해저드 단답형 (7문항)',
    category: 'PART4 컴퓨터시스템',
  },
];
