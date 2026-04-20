export const apps = [
  // ── Phase 1: 핵심 GAP ──
  {
    id: 'ds-sort-visualizer',
    title: '정렬 알고리즘 비교',
    description: '버블/선택/삽입/퀵/병합 step-by-step 시각화 + 복잡도 퀴즈',
    category: '자료구조',
  },
  {
    id: 'ds-graph-traversal',
    title: '그래프 탐색 (DFS/BFS)',
    description: 'DFS/BFS step-by-step 노드 방문순서, 스택/큐 상태 시각화',
    category: '자료구조',
  },
  {
    id: 'os-scheduling',
    title: 'CPU 스케줄링 시뮬레이션',
    description: 'FCFS/SJF/RR/SRT/HRN 간트차트 + 대기시간/반환시간 계산',
    category: 'OS',
  },
  {
    id: 'os-page-replacement',
    title: '페이지 교체 시뮬레이션',
    description: 'FIFO/LRU/OPT step-by-step 프레임 상태 + 부재횟수 비교',
    category: 'OS',
  },
  // ── Phase 2: 시험 출제 영역 ──
  {
    id: 'ds-stack-postfix',
    title: '스택 & 후위식',
    description: '중위→후위 변환 + 후위식 계산 스택 애니메이션',
    category: '자료구조',
  },
  {
    id: 'ds-hash-collision',
    title: '해시 충돌해결 시뮬레이션',
    description: '키 입력 → 선형탐사/이차탐사/체이닝 과정 시각화',
    category: '자료구조',
  },
  {
    id: 'ds-bigo-quiz',
    title: '빅오 & McCabe 퀴즈',
    description: '코드 보고 복잡도 판단 + E-N+2 순환복잡도 계산',
    category: '자료구조',
  },
  {
    id: 'net-congestion-ctrl',
    title: '혼잡/흐름제어 시각화',
    description: 'cwnd 그래프, Slow Start → Congestion Avoidance 시뮬레이션',
    category: '네트워크',
  },
  // ── Phase 3: 나머지 ──
  {
    id: 'ds-queue-circular',
    title: '큐 & 원형큐 시뮬레이션',
    description: 'enqueue/dequeue 시각화, front/rear 포인터 이동',
    category: '자료구조',
  },
  {
    id: 'ds-tree-traversal',
    title: '트리 순회 시각화',
    description: '전위/중위/후위 순회 애니메이션 + 직접 입력 연습',
    category: '자료구조',
  },
  {
    id: 'net-osi-protocol',
    title: 'OSI/프로토콜 퀴즈',
    description: '계층-프로토콜-장비-포트번호 매칭 퀴즈',
    category: '네트워크',
  },
  {
    id: 'net-subnet-calc',
    title: '서브넷 계산기',
    description: 'CIDR 입력 → 호스트수/서브넷/브로드캐스트 계산 연습',
    category: '네트워크',
  },
  {
    id: 'os-deadlock-quiz',
    title: '교착상태 퀴즈',
    description: '4조건 매칭 + 은행원 알고리즘 안전순서 판단',
    category: 'OS',
  },
  {
    id: 'arch-addressing-quiz',
    title: '주소지정방식 퀴즈',
    description: 'EA 계산 + 주소지정방식 이름↔설명 매칭',
    category: '컴퓨터구조',
  },
  {
    id: 'prog-pointer-tracing',
    title: '포인터 트레이싱',
    description: 'C 코드 → 출력값 맞추기 (포인터/비트연산/재귀)',
    category: '프로그래밍',
  },
];
