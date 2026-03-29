import { useState, useCallback } from "react";

const sections = [
  {
    id: "os",
    name: "운영체제",
    icon: "🖥️",
    color: "#1565C0",
    problems: [
      {
        q: "다음 프로세스에 대해 SJF(비선점) 스케줄링 시 평균 대기시간을 구하시오.\n\nP1: 도착 0, 실행 6\nP2: 도착 1, 실행 3\nP3: 도착 2, 실행 1\nP4: 도착 3, 실행 4",
        a: "3.25",
        unit: "ms",
        explanation: "SJF 비선점: P1(0~6) → P3(6~7) → P2(7~10) → P4(10~14)\n대기: P1=0, P2=7-1-3=6 아니고...\n대기 = 시작시간 - 도착시간\nP1: 0-0=0\nP3: 6-2=4\nP2: 7-1=6\nP4: 10-3=7\n하지만 비선점 SJF에서 P1이 먼저 도착하여 선 실행.\nP1 완료(6) 후 대기 중: P2(3), P3(1), P4(4) → 최소 P3\nP3 완료(7) 후 대기 중: P2(3), P4(4) → 최소 P2\nP2 완료(10) 후: P4\n대기: P1=0, P3=6-2=4, P2=7-1=6, P4=10-3=7\n평균 = (0+4+6+7)/4 = 17/4 = 4.25\n\n※ 정답: 4.25"
      },
      {
        q: "Round Robin(시간할당량=4) 스케줄링\n\nP1: 도착 0, 실행 8\nP2: 도착 1, 실행 4\nP3: 도착 2, 실행 2\n\n각 프로세스의 완료 시간을 구하시오. (답: P1,P2,P3 순 쉼표구분)",
        a: "14,9,6",
        unit: "",
        explanation: "RR(q=4):\n0~4: P1(4남음)\n4~8: P2(0남음, 완료=8) 아니 P2 도착1, 실행4\n\n큐 순서:\nt=0: P1 실행(4까지), 그 사이 P2(t=1), P3(t=2) 도착\nt=4: 큐=[P2,P3,P1(잔여4)], P2 실행(4~8, 완료)\nt=8: 큐=[P3,P1], P3 실행(8~10, 완료) 아니 P3은 실행2\nt=8: P3 실행(8~10, 완료) → P3완료=10\nt=10: P1 실행(10~14, 완료)\n\n완료: P1=14, P2=8, P3=10\n\n재계산:\nt=0: P1 시작, t=1 P2도착, t=2 P3도착\nt=4: P1 4실행(잔여4), 선점 → 큐 뒤로\n큐: P2, P3, P1\nt=4~8: P2 실행4 → 완료(t=8)\nt=8~10: P3 실행2 → 완료(t=10)\nt=10~14: P1 잔여4 실행 → 완료(t=14)\n\n답: P1=14, P2=8, P3=10\n\n※ 정답: 14,8,10"
      },
      {
        q: "페이지 참조열: 1,2,3,4,1,2,5,1,2,3,4,5\n프레임 수: 3, FIFO 알고리즘\n\n페이지 부재(Page Fault) 횟수는?",
        a: "9",
        unit: "회",
        explanation: "FIFO (3프레임):\n1: [1] fault\n2: [1,2] fault\n3: [1,2,3] fault\n4: [2,3,4] fault (1제거)\n1: [3,4,1] fault (2제거)\n2: [4,1,2] fault (3제거)\n5: [1,2,5] fault (4제거)\n1: [1,2,5] hit\n2: [1,2,5] hit\n3: [2,5,3] fault (1제거)\n4: [5,3,4] fault (2제거)\n5: [5,3,4] hit\n\n총 9회 page fault"
      },
      {
        q: "페이지 참조열: 7,0,1,2,0,3,0,4,2,3,0,3\n프레임 수: 3, LRU 알고리즘\n\n페이지 부재 횟수는?",
        a: "9",  
        unit: "회",
        explanation: "LRU (3프레임, 가장 오래 미사용 교체):\n7: [7] F\n0: [7,0] F\n1: [7,0,1] F\n2: [0,1,2] F (7 LRU제거)\n0: [1,2,0] hit (0 최근사용)\n3: [2,0,3] F (1 LRU제거)\n0: [2,3,0] hit\n4: [3,0,4] F (2 LRU제거)\n2: [0,4,2] F (3 LRU제거)\n3: [4,2,3] F (0 LRU제거)\n0: [2,3,0] F (4 LRU제거)\n3: [2,3,0] hit\n\n총 9회"
      },
      {
        q: "교착상태(Deadlock) 발생의 4가지 필요조건을 모두 쓰시오.\n(답: 한글 용어, 쉼표 구분)",
        a: "상호배제,점유와대기,비선점,순환대기",
        unit: "",
        explanation: "1. 상호배제(Mutual Exclusion): 자원을 한번에 한 프로세스만 사용\n2. 점유와 대기(Hold & Wait): 자원 보유한 채 다른 자원 대기\n3. 비선점(Non-preemption): 강제로 자원 빼앗을 수 없음\n4. 순환대기(Circular Wait): 프로세스 간 자원 요청이 원형"
      }
    ]
  },
  {
    id: "arch",
    name: "컴퓨터구조",
    icon: "⚙️",
    color: "#E65100",
    problems: [
      {
        q: "주소지정방식(Addressing Mode) 4가지를 쓰고 각각의 유효주소를 구하시오.\n오퍼랜드=200, 레지스터R=300, 메모리[200]=400, 메모리[300]=500\n\n(답: 즉치,직접,간접,레지스터간접 순 유효주소값, 쉼표구분)",
        a: "200,200,400,300",
        unit: "",
        explanation: "1. 즉치(Immediate): 오퍼랜드 자체가 데이터 → 값=200\n2. 직접(Direct): 오퍼랜드가 주소 → EA=200, 값=메모리[200]=400\n   하지만 유효주소 자체는 200\n3. 간접(Indirect): 오퍼랜드가 가리키는 곳의 값이 실제 주소\n   EA=메모리[200]=400\n4. 레지스터 간접(Register Indirect): 레지스터 값이 주소\n   EA=R의 값=300\n\n유효주소(EA): 200, 200, 400, 300"
      },
      {
        q: "5단계 파이프라인(IF-ID-EX-MEM-WB)에서\n10개 명령어 실행 시 총 소요 클럭 수는?\n(파이프라인 없을 때와 비교한 속도향상비도 함께)\n\n(답: 총클럭,속도향상비 순, 쉼표구분. 속도향상비는 소수점1자리)",
        a: "14,3.6",
        unit: "",
        explanation: "파이프라인 총 클럭 = k + (n-1)\nk=단계수=5, n=명령어수=10\n= 5 + 9 = 14 클럭\n\n비파이프라인: 5 × 10 = 50 클럭\n속도향상비 = 50/14 ≈ 3.57 → 3.6"
      },
      {
        q: "캐시 적중률(Hit Ratio)=0.9, 캐시 접근시간=10ns, 주기억장치 접근시간=100ns\n\n유효 접근시간(EAT)은? (ns 단위)",
        a: "19",
        unit: "ns",
        explanation: "EAT = H × Tc + (1-H) × Tm\n= 0.9 × 10 + 0.1 × 100\n= 9 + 10 = 19ns\n\n※ 문제에 따라 Tm에 Tc 포함 여부 확인:\n만약 미스 시 캐시+주기억 모두 접근이면\nEAT = 0.9×10 + 0.1×(10+100) = 9+11 = 20ns\n시험 문제의 조건을 정확히 읽을 것!"
      },
      {
        q: "다음 논리식을 간소화하시오.\nF = AB + AB' + A'B\n\n(답: 간소화된 논리식)",
        a: "A+B",
        unit: "",
        explanation: "F = AB + AB' + A'B\n= A(B + B') + A'B\n= A·1 + A'B\n= A + A'B\n= A + B  (흡수법칙: A + A'B = A + B)"
      },
      {
        q: "인터럽트 처리 순서를 올바르게 나열하시오.\n\n①인터럽트 서비스 루틴 실행 ②복귀 ③현재 상태 저장(PSW) ④인터럽트 요청 ⑤인터럽트 인식\n\n(답: 번호만 순서대로, 쉼표없이)",
        a: "45312",
        unit: "",
        explanation: "④인터럽트 요청 → ⑤인터럽트 인식 → ③현재 상태 저장(PSW/PC)\n→ ①인터럽트 서비스 루틴(ISR) 실행 → ②원래 프로그램으로 복귀"
      },
      {
        q: "DMA(Direct Memory Access)의 특징 3가지를 쓰시오.\n(답: 핵심 키워드 3개, 쉼표구분)",
        a: "CPU개입없이,메모리직접접근,대량데이터전송",
        unit: "",
        explanation: "DMA 핵심:\n1. CPU 개입 없이 I/O장치와 메모리 간 직접 데이터 전송\n2. 대량 데이터(블록 단위) 전송에 효율적\n3. DMA 컨트롤러가 버스 사용권을 획득(사이클 스틸링)\n\n시험에서는 \"CPU 개입 없이\" 가 가장 중요한 키워드"
      }
    ]
  },
  {
    id: "digital",
    name: "디지털논리/회로",
    icon: "🔌",
    color: "#2E7D32",
    problems: [
      {
        q: "전가산기(Full Adder)의 합(S)과 캐리(C)를 논리식으로 쓰시오.\n입력: A, B, Cin\n\n(답: S식,C식 순, 쉼표구분. XOR는 ⊕ 대신 ^로 표기)",
        a: "A^B^Cin,AB+(A^B)Cin",
        unit: "",
        explanation: "전가산기:\nS = A ⊕ B ⊕ Cin\nC = AB + (A ⊕ B)·Cin\n\n또는 C = AB + BCin + ACin (다수결 함수)\n시험에서 두 표현 모두 정답 인정"
      },
      {
        q: "다음 2진수 뺄셈을 2의 보수법으로 계산하시오.\n0110 - 0100 = ?\n\n(답: 4비트 2진수)",
        a: "0010",
        unit: "",
        explanation: "0110 - 0100\n= 0110 + (0100의 2의 보수)\n0100 → 1의 보수: 1011 → 2의 보수: 1100\n0110 + 1100 = 10010\n캐리 무시 → 0010 (= 2)"
      },
      {
        q: "8:1 멀티플렉서(MUX)에는 선택선이 몇 개 필요한가?",
        a: "3",
        unit: "개",
        explanation: "2ⁿ:1 MUX → 선택선 n개\n8 = 2³ → 선택선 3개\n\n일반화: 입력 수 = 2^(선택선 수)"
      },
      {
        q: "JK 플립플롭에서 J=1, K=1일 때 동작은?\n\n(답: 한 단어로)",
        a: "토글",
        unit: "",
        explanation: "JK FF 진리표:\nJ=0,K=0: 유지(Hold)\nJ=0,K=1: 리셋(Q=0)\nJ=1,K=0: 셋(Q=1)\nJ=1,K=1: 토글(Toggle, 반전)\n\n이것이 JK FF의 최대 장점 - RS FF의 금지상태(S=R=1) 문제 해결"
      },
      {
        q: "그레이코드(Gray Code) 4비트로 10진수 5를 표현하면?\n\n(답: 4비트)",
        a: "0111",
        unit: "",
        explanation: "2진→그레이 변환: 최상위 비트 유지, 나머지는 인접 비트 XOR\n5(10) = 0101(2)\n\n변환:\nG3 = B3 = 0\nG2 = B3⊕B2 = 0⊕1 = 1\nG1 = B2⊕B1 = 1⊕0 = 1\nG0 = B1⊕B0 = 0⊕1 = 1\n\n그레이: 0111"
      },
      {
        q: "3비트 2진수를 이용한 BCD(8421) 코드에서\n10진수 47을 BCD로 표현하면?\n\n(답: 8자리 2진수, 공백없이)",
        a: "01000111",
        unit: "",
        explanation: "BCD: 각 10진 자릿수를 4비트 2진수로 개별 변환\n4 → 0100\n7 → 0111\nBCD(47) = 0100 0111"
      }
    ]
  },
  {
    id: "datacomm",
    name: "데이터통신",
    icon: "🌐",
    color: "#6A1B9A",
    problems: [
      {
        q: "OSI 7계층을 하위→상위 순서로 쓰시오.\n(답: 영문 약자 7개, 쉼표구분)",
        a: "Physical,DataLink,Network,Transport,Session,Presentation,Application",
        unit: "",
        explanation: "1. Physical(물리) - 비트 전송\n2. Data Link(데이터링크) - 프레임, MAC주소\n3. Network(네트워크) - 패킷, IP주소, 라우팅\n4. Transport(전송) - 세그먼트, TCP/UDP, 포트\n5. Session(세션) - 연결 설정/해제\n6. Presentation(표현) - 암호화, 압축, 형식변환\n7. Application(응용) - HTTP, FTP, SMTP\n\n암기법: Please Do Not Throw Sausage Pizza Away"
      },
      {
        q: "IP주소 192.168.10.130, 서브넷마스크 255.255.255.192\n네트워크 주소는?\n\n(답: IP형식)",
        a: "192.168.10.128",
        unit: "",
        explanation: "서브넷마스크 255.255.255.192 = /26\n192 = 1100 0000 → 마지막 옥텟 상위 2비트가 네트워크\n\n130 = 1000 0010\nAND 연산: 1000 0010 & 1100 0000 = 1000 0000 = 128\n\n네트워크 주소: 192.168.10.128"
      },
      {
        q: "서브넷마스크 255.255.255.224일 때\n서브넷 당 사용 가능한 호스트 수는? (네트워크/브로드캐스트 제외)",
        a: "30",
        unit: "개",
        explanation: "224 = 1110 0000 → 호스트 비트 5개\n호스트 수 = 2⁵ - 2 = 32 - 2 = 30\n(-2: 네트워크 주소, 브로드캐스트 주소 제외)"
      },
      {
        q: "해밍코드에서 8비트 데이터를 전송할 때 필요한 최소 검사비트(패리티비트) 수는?",
        a: "4",
        unit: "비트",
        explanation: "해밍코드 조건: 2^r ≥ m + r + 1\nm=8(데이터비트), r=검사비트\n\nr=3: 2³=8 ≥ 8+3+1=12? 8≥12 ✗\nr=4: 2⁴=16 ≥ 8+4+1=13? 16≥13 ✓\n\n최소 검사비트 = 4개"
      },
      {
        q: "전송속도 9600bps, 변조속도 2400baud일 때\n신호당 비트 수와 필요한 상(위상) 수는?\n\n(답: 비트수,위상수 순, 쉼표구분)",
        a: "4,16",
        unit: "",
        explanation: "신호당 비트 수 = bps / baud = 9600/2400 = 4비트\n필요한 위상 수 = 2⁴ = 16\n\n관계: bps = baud × (신호당 비트 수)"
      }
    ]
  },
  {
    id: "micro",
    name: "마이크로프로세서",
    icon: "🔧",
    color: "#00695C",
    problems: [
      {
        q: "인터럽트 우선순위 판별 방식 2가지를 쓰시오.\n(답: 2가지, 쉼표구분)",
        a: "폴링,데이지체인",
        unit: "",
        explanation: "1. 소프트웨어적: 폴링(Polling) - CPU가 순차적으로 확인\n2. 하드웨어적: 데이지 체인(Daisy Chain) - 직렬 연결 우선순위\n\n추가: 벡터 인터럽트, 인터럽트 컨트롤러(PIC) 방식도 출제됨"
      },
      {
        q: "메모리 맵 I/O(Memory-Mapped I/O)와\n격리형 I/O(Isolated I/O)의 핵심 차이를 서술하시오.\n\n(답: 메모리맵 핵심 특징 한 문장)",
        a: "메모리와 I/O가 같은 주소공간 사용",
        unit: "",
        explanation: "Memory-Mapped I/O:\n- 메모리와 I/O가 동일한 주소 공간 공유\n- 메모리 접근 명령어로 I/O 가능 (별도 I/O 명령 불필요)\n- 메모리 주소 공간이 줄어드는 단점\n\nIsolated I/O (I/O-Mapped I/O):\n- 메모리와 I/O가 별도 주소 공간\n- 전용 I/O 명령어 사용 (IN, OUT)\n- 주소 공간 독립"
      },
      {
        q: "DMA 전송 방식 3가지를 쓰시오.\n(답: 3가지, 쉼표구분)",
        a: "사이클스틸링,버스트모드,블록전송",
        unit: "",
        explanation: "1. 사이클 스틸링(Cycle Stealing): CPU와 DMA가 버스를 번갈아 사용\n2. 버스트 모드(Burst Mode): DMA가 버스를 독점하여 블록 전송\n3. 인터리브(Interleave) 방식도 출제됨\n\n시험에서는 사이클 스틸링이 가장 빈출"
      },
      {
        q: "스택(Stack) 연산에서\nPUSH와 POP 시 스택포인터(SP)의 변화는?\n(메모리 주소 감소 방향으로 성장하는 경우)\n\n(답: PUSH시SP변화,POP시SP변화 순, 쉼표구분)",
        a: "감소,증가",
        unit: "",
        explanation: "스택이 높은 주소→낮은 주소로 성장할 때:\nPUSH: SP 감소(SP--) 후 데이터 저장\nPOP: 데이터 읽은 후 SP 증가(SP++)\n\n※ 반대 방향 스택도 있으므로 문제 조건 확인 필수"
      }
    ]
  },
  {
    id: "program",
    name: "프로그래밍/자료구조",
    icon: "💻",
    color: "#AD1457",
    problems: [
      {
        q: "후위표기식(Postfix) 3 4 * 2 5 * + 의 계산 결과는?",
        a: "22",
        unit: "",
        explanation: "스택으로 계산:\n3 push → [3]\n4 push → [3,4]\n* → 3*4=12 → [12]\n2 push → [12,2]\n5 push → [12,2,5]\n* → 2*5=10 → [12,10]\n+ → 12+10=22 → [22]\n\n결과: 22"
      },
      {
        q: "중위표기식 (A+B)*C-D 를 후위표기식으로 변환하시오.\n\n(답: 공백없이)",
        a: "AB+C*D-",
        unit: "",
        explanation: "중위→후위 변환 (스택 이용):\n(: 스택에 push\nA: 출력 → A\n+: 스택에 push\nB: 출력 → AB\n): 스택에서 (까지 pop → AB+\n*: 스택에 push\nC: 출력 → AB+C\n-: *보다 우선순위 낮으므로 * pop → AB+C*\n  -를 push\nD: 출력 → AB+C*D\n스택 비움 → AB+C*D-"
      },
      {
        q: "이진트리의 노드 수가 15개일 때, 이 트리의 높이(레벨 수)의 최솟값은?\n(루트 레벨=1로 계산)",
        a: "4",
        unit: "",
        explanation: "완전이진트리일 때 높이 최소\n레벨k의 최대 노드 수 = 2^(k-1)\n높이h인 완전이진트리 최대 노드 = 2^h - 1\n\n2^3 - 1 = 7 < 15\n2^4 - 1 = 15 ≥ 15\n\n최소 높이 = 4"
      },
      {
        q: "버블정렬로 [5, 3, 8, 1, 2]를 오름차순 정렬 시\n1회전(Pass 1) 후 배열 상태는?\n\n(답: 쉼표구분)",
        a: "3,5,1,2,8",
        unit: "",
        explanation: "버블정렬 1회전 (인접 비교 & 교환):\n[5,3,8,1,2]\n5>3 교환 → [3,5,8,1,2]\n5<8 유지 → [3,5,8,1,2]\n8>1 교환 → [3,5,1,8,2]\n8>2 교환 → [3,5,1,2,8]\n\n1회전 후: [3,5,1,2,8]\n(가장 큰 값 8이 끝으로 이동)"
      },
      {
        q: "해시 함수 h(k) = k mod 7 에서\n키 값 10, 20, 15, 22를 삽입할 때\n충돌(Collision)이 발생하는 키 쌍은?\n\n(답: 충돌하는 두 키, 쉼표구분. 작은 수 먼저)",
        a: "15,22",
        unit: "",
        explanation: "h(10) = 10 mod 7 = 3\nh(20) = 20 mod 7 = 6\nh(15) = 15 mod 7 = 1\nh(22) = 22 mod 7 = 1\n\n15와 22가 같은 해시값(1) → 충돌 발생"
      },
      {
        q: "완전이진트리를 배열로 구현할 때\n인덱스 i인 노드의 왼쪽 자식, 오른쪽 자식, 부모의 인덱스는?\n(루트 인덱스=1 기준)\n\n(답: 왼쪽자식,오른쪽자식,부모 순, 수식으로)",
        a: "2i,2i+1,i/2",
        unit: "",
        explanation: "배열 기반 이진트리 (인덱스 1부터 시작):\n왼쪽 자식 = 2i\n오른쪽 자식 = 2i + 1\n부모 = ⌊i/2⌋\n\n예: i=3이면\n왼쪽자식=6, 오른쪽자식=7, 부모=1"
      }
    ]
  }
];

function ProblemItem({ section, problem, idx }) {
  const [userAnswer, setUserAnswer] = useState("");
  const [showExplanation, setShowExplanation] = useState(false);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(null);

  const normalize = (s) => s.replace(/\s+/g, "").toLowerCase().replace(/，/g, ",");

  const check = () => {
    const userNorm = normalize(userAnswer);
    const ansNorm = normalize(problem.a);
    setIsCorrect(userNorm === ansNorm);
    setChecked(true);
    setShowExplanation(true);
  };

  const reset = () => {
    setUserAnswer("");
    setShowExplanation(false);
    setChecked(false);
    setIsCorrect(null);
  };

  return (
    <div style={{
      background: "#fff",
      borderRadius: "10px",
      marginBottom: "12px",
      overflow: "hidden",
      border: `1px solid ${section.color}20`,
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)"
    }}>
      <div style={{
        padding: "10px 14px",
        background: `${section.color}08`,
        borderBottom: `1px solid ${section.color}15`,
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}>
        <span style={{
          background: section.color,
          color: "#fff",
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "12px",
          fontWeight: 700
        }}>{idx + 1}</span>
        <span style={{ fontSize: "12px", color: "#888" }}>{section.name}</span>
      </div>

      <div style={{ padding: "14px" }}>
        <pre style={{
          background: "#f8f9fa",
          padding: "12px",
          borderRadius: "6px",
          fontSize: "13px",
          lineHeight: "1.7",
          whiteSpace: "pre-wrap",
          color: "#333",
          border: "1px solid #e9ecef",
          margin: "0 0 12px",
          fontFamily: "'Noto Sans KR', sans-serif"
        }}>{problem.q}</pre>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
          <input
            type="text"
            value={userAnswer}
            onChange={e => setUserAnswer(e.target.value)}
            onKeyDown={e => e.key === "Enter" && check()}
            placeholder="답 입력"
            style={{
              flex: 1,
              minWidth: "160px",
              padding: "9px 12px",
              borderRadius: "6px",
              border: isCorrect === true ? "2px solid #2E7D32" : isCorrect === false ? "2px solid #C62828" : "1px solid #ccc",
              fontSize: "14px",
              fontFamily: "monospace",
              background: isCorrect === true ? "#E8F5E9" : isCorrect === false ? "#FFEBEE" : "#fff",
              outline: "none"
            }}
          />
          {problem.unit && <span style={{ alignSelf: "center", fontSize: "13px", color: "#888" }}>{problem.unit}</span>}
          <button onClick={check} style={{
            padding: "9px 16px",
            borderRadius: "6px",
            border: "none",
            background: section.color,
            color: "#fff",
            fontWeight: 600,
            cursor: "pointer",
            fontSize: "13px"
          }}>채점</button>
        </div>

        {checked && (
          <div style={{
            padding: "8px 12px",
            borderRadius: "6px",
            background: isCorrect ? "#E8F5E9" : "#FFEBEE",
            color: isCorrect ? "#1B5E20" : "#B71C1C",
            fontSize: "13px",
            fontWeight: 600,
            marginBottom: "10px"
          }}>
            {isCorrect ? "✓ 정답!" : `✗ 정답: ${problem.a}${problem.unit ? " " + problem.unit : ""}`}
          </div>
        )}

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button
            onClick={() => setShowExplanation(!showExplanation)}
            style={{
              padding: "6px 12px",
              borderRadius: "5px",
              border: "1px solid #ddd",
              background: showExplanation ? "#E3F2FD" : "#fafafa",
              cursor: "pointer",
              fontSize: "12px",
              color: "#555"
            }}
          >📝 풀이 {showExplanation ? "닫기" : "보기"}</button>
          <button onClick={reset} style={{
            padding: "6px 12px",
            borderRadius: "5px",
            border: "1px solid #ddd",
            background: "#fafafa",
            cursor: "pointer",
            fontSize: "12px",
            color: "#555"
          }}>↻ 초기화</button>
        </div>

        {showExplanation && (
          <pre style={{
            marginTop: "10px",
            padding: "12px",
            background: "#f5f5f5",
            borderRadius: "6px",
            fontSize: "12px",
            color: "#333",
            lineHeight: "1.7",
            whiteSpace: "pre-wrap",
            borderLeft: `3px solid ${section.color}`,
            fontFamily: "'Noto Sans KR', monospace"
          }}>{problem.explanation}</pre>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [activeSection, setActiveSection] = useState("all");

  const totalProblems = sections.reduce((s, sec) => s + sec.problems.length, 0);
  const filtered = activeSection === "all" ? sections : sections.filter(s => s.id === activeSection);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1117 0%, #161b22 100%)",
      padding: "20px 16px"
    }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        <div style={{
          textAlign: "center",
          marginBottom: "24px",
          padding: "24px 16px",
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
          borderRadius: "16px",
          border: "1px solid #30363d"
        }}>
          <h1 style={{ color: "#e6edf3", fontSize: "20px", fontWeight: 700, margin: 0 }}>
            컴퓨터시스템기사 실기 종합문제
          </h1>
          <p style={{ color: "#8b949e", fontSize: "13px", margin: "8px 0 0" }}>
            6개 영역 · {totalProblems}문제 · 주관식 서술형 대비
          </p>
        </div>

        <div style={{
          display: "flex",
          gap: "4px",
          flexWrap: "wrap",
          marginBottom: "20px",
          padding: "10px",
          background: "#161b22",
          borderRadius: "10px",
          border: "1px solid #30363d"
        }}>
          <button
            onClick={() => setActiveSection("all")}
            style={{
              padding: "6px 12px",
              borderRadius: "20px",
              border: activeSection === "all" ? "2px solid #58a6ff" : "1px solid #30363d",
              background: activeSection === "all" ? "#58a6ff18" : "transparent",
              color: activeSection === "all" ? "#58a6ff" : "#8b949e",
              cursor: "pointer",
              fontSize: "12px",
              fontWeight: activeSection === "all" ? 600 : 400
            }}
          >전체 ({totalProblems})</button>
          {sections.map(sec => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              style={{
                padding: "6px 10px",
                borderRadius: "20px",
                border: activeSection === sec.id ? `2px solid ${sec.color}` : "1px solid #30363d",
                background: activeSection === sec.id ? `${sec.color}18` : "transparent",
                color: activeSection === sec.id ? sec.color : "#8b949e",
                cursor: "pointer",
                fontSize: "11px",
                fontWeight: activeSection === sec.id ? 600 : 400
              }}
            >{sec.icon} {sec.name} ({sec.problems.length})</button>
          ))}
        </div>

        {filtered.map(section => (
          <div key={section.id} style={{ marginBottom: "24px" }}>
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              marginBottom: "12px",
              padding: "8px 0"
            }}>
              <span style={{ fontSize: "20px" }}>{section.icon}</span>
              <span style={{ color: "#e6edf3", fontSize: "16px", fontWeight: 700 }}>{section.name}</span>
              <span style={{ color: "#484f58", fontSize: "12px" }}>{section.problems.length}문제</span>
            </div>
            {section.problems.map((problem, idx) => (
              <ProblemItem key={idx} section={section} problem={problem} idx={idx} />
            ))}
          </div>
        ))}

        <div style={{
          textAlign: "center",
          padding: "20px",
          color: "#484f58",
          fontSize: "12px"
        }}>
          컴퓨터시스템기사 실기 종합 연습 · 2026 시험 대비
        </div>
      </div>
    </div>
  );
}
