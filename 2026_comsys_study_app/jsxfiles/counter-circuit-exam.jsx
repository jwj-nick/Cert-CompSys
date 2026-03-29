import { useState } from "react";

const problems = [
  {
    id: 1,
    type: "회로도",
    title: "비동기식 10진(BCD) 상향 카운터 설계",
    q: "JK 플립플롭 4개를 사용하여 비동기식 10진 상향 카운터를 설계하시오.\n\n(1) 필요한 FF 수: ____개\n(2) 각 FF의 J, K 입력값: J=__, K=__\n(3) 클럭 연결 방식: CLK → FF0, FF0의 __출력 → FF1의 CLK, ...\n(4) 리셋 조건: 카운트 ____일 때 __와 __의 AND → 전체 CLR\n(5) 리셋에 사용되는 게이트: ____게이트",
    blanks: [
      { label: "(1) FF 수", a: "4", unit: "개" },
      { label: "(2) J, K 입력", a: "1, 1", hint: "토글 모드" },
      { label: "(3) 다음 FF로 연결하는 출력", a: "Q", hint: "Q 또는 Q'" },
      { label: "(4-1) 리셋 감지 카운트값", a: "10", hint: "= 1010₂" },
      { label: "(4-2) AND 입력 2개", a: "Q3, Q1", hint: "1010에서 1인 비트" },
      { label: "(5) 게이트 종류", a: "AND", unit: "" }
    ],
    circuitDesc: `[비동기식 10진 카운터 회로 구성]

CLK ──▷ FF0(Q0) ──▷ FF1(Q1) ──▷ FF2(Q2) ──▷ FF3(Q3)
        J=K=1      J=K=1      J=K=1      J=K=1

        Q3 ──┐
             ├── AND ──▷ 모든 FF의 CLR
        Q1 ──┘

카운트: 0000 → 0001 → ... → 1001(9) → 1010(10) 순간감지 → CLR → 0000`,
    exp: "비동기식이므로:\n① 모든 JK FF는 J=K=1 (토글 모드)\n② 각 FF의 Q 출력 → 다음 FF의 CLK (리플 연결)\n③ 카운트 10(=1010)이 순간 발생하면 Q3·Q1=1 감지\n④ AND 게이트 출력을 모든 FF의 CLR에 연결 → 즉시 0000\n\n※ 상향 카운터: Q 출력 연결\n※ 하향 카운터: Q' 출력 연결\n\n시험에서 이 회로도를 직접 그릴 수 있어야 함!"
  },
  {
    id: 2,
    type: "회로도",
    title: "비동기식 MOD-12 상향 카운터 설계",
    q: "JK 플립플롭을 사용하여 비동기식 MOD-12 상향 카운터를 설계하시오.\n\n(1) 필요한 FF 수: ____개\n(2) 카운트 범위: 0 ~ ____\n(3) 리셋 감지할 카운트값(2진수): ________\n(4) 리셋에 필요한 AND 게이트 입력: __와 __\n(5) 리셋 로직 외 나머지 구성은 MOD-16과 동일한가? (Y/N)",
    blanks: [
      { label: "(1) FF 수", a: "4", unit: "개", hint: "⌈log₂12⌉" },
      { label: "(2) 최대 카운트값", a: "11", hint: "0부터 N-1까지" },
      { label: "(3) 리셋 감지값 (2진수)", a: "1100", hint: "12₁₀ = ?₂" },
      { label: "(4) AND 입력 2개", a: "Q3, Q2", hint: "1100에서 1인 비트" },
      { label: "(5) 나머지 동일 여부", a: "Y", hint: "" }
    ],
    circuitDesc: `[비동기식 MOD-12 카운터 회로 구성]

CLK ──▷ FF0(Q0) ──▷ FF1(Q1) ──▷ FF2(Q2) ──▷ FF3(Q3)
        J=K=1      J=K=1      J=K=1      J=K=1

        Q3 ──┐
             ├── AND ──▷ 모든 FF의 CLR
        Q2 ──┘

카운트: 0000 → 0001 → ... → 1011(11) → 1100(12) 순간감지 → CLR → 0000`,
    exp: "MOD-12: 0~11까지 12개 상태\n12 = 1100₂ → Q3=1, Q2=1 감지\n\n0~11 범위에서 Q3=1이고 Q2=1인 상태가 있는지 확인:\n8=1000, 9=1001, 10=1010, 11=1011\n→ Q3·Q2가 모두 1인 경우 없음 ✓\n→ 12(1100)에서 처음으로 Q3·Q2=1 → 안전하게 감지 가능"
  },
  {
    id: 3,
    type: "회로도",
    title: "비동기식 MOD-6 상향 카운터 설계",
    q: "JK 플립플롭을 사용하여 비동기식 MOD-6 상향 카운터를 설계하시오.\n\n(1) 필요한 FF 수: ____개\n(2) 카운트 범위: 0 ~ ____\n(3) 리셋 감지값(2진수): ______\n(4) AND 게이트 입력: __와 __",
    blanks: [
      { label: "(1) FF 수", a: "3", unit: "개", hint: "⌈log₂6⌉" },
      { label: "(2) 최대 카운트값", a: "5", hint: "" },
      { label: "(3) 리셋 감지값", a: "110", hint: "6₁₀ = ?₂" },
      { label: "(4) AND 입력", a: "Q2, Q1", hint: "110에서 1인 비트" }
    ],
    circuitDesc: `[비동기식 MOD-6 카운터]

CLK ──▷ FF0(Q0) ──▷ FF1(Q1) ──▷ FF2(Q2)
        J=K=1      J=K=1      J=K=1

        Q2 ──┐
             ├── AND ──▷ 모든 FF의 CLR
        Q1 ──┘

카운트: 000 → 001 → 010 → 011 → 100 → 101 → (110 감지→CLR) → 000`,
    exp: "MOD-6: 0~5까지 6개 상태, FF 3개\n6 = 110₂ → Q2·Q1 감지\n\n확인: 0~5에서 Q2=1이고 Q1=1인 상태?\n4=100, 5=101 → Q2·Q1이 동시에 1인 경우 없음 ✓"
  },
  {
    id: 4,
    type: "단답형",
    title: "카운터 상태 수 계산",
    q: "다음 각 카운터의 상태 수를 구하시오.\n\n(1) 5비트 리플 카운터: ____개\n(2) 5비트 링 카운터: ____개\n(3) 5비트 존슨 카운터: ____개\n(4) MOD-10 카운터: ____개\n(5) 5비트 존슨 카운터에서 3번째 클럭 후 상태(초기 00000): __________",
    blanks: [
      { label: "(1) 5비트 리플", a: "32", unit: "개", hint: "2ⁿ" },
      { label: "(2) 5비트 링", a: "5", unit: "개", hint: "n" },
      { label: "(3) 5비트 존슨", a: "10", unit: "개", hint: "2n" },
      { label: "(4) MOD-10", a: "10", unit: "개", hint: "" },
      { label: "(5) 3번째 클럭 후", a: "11100", hint: "왼쪽부터 1 채움" }
    ],
    exp: "리플/동기: 2ⁿ = 2⁵ = 32\n링: n = 5\n존슨: 2n = 2×5 = 10\n\n5비트 존슨 상태 변화:\n00000 →(1) 10000 →(2) 11000 →(3) 11100\n→(4) 11110 →(5) 11111 →(6) 01111\n→(7) 00111 →(8) 00011 →(9) 00001 → 00000\n\n3번째 클럭 후: 11100"
  },
  {
    id: 5,
    type: "단답형",
    title: "MOD-N 카운터 FF 수 계산",
    q: "다음 각 MOD-N 카운터에 필요한 최소 FF 수를 구하시오.\n\n(1) MOD-5: ____개\n(2) MOD-10: ____개\n(3) MOD-16: ____개\n(4) MOD-32: ____개\n(5) MOD-100: ____개\n\n(6) 위 중 리셋 로직이 필요 없는 것의 번호: ________",
    blanks: [
      { label: "(1) MOD-5", a: "3", unit: "개" },
      { label: "(2) MOD-10", a: "4", unit: "개" },
      { label: "(3) MOD-16", a: "4", unit: "개" },
      { label: "(4) MOD-32", a: "5", unit: "개" },
      { label: "(5) MOD-100", a: "7", unit: "개" },
      { label: "(6) 리셋 불필요", a: "(3),(4)", hint: "2의 거듭제곱" }
    ],
    exp: "⌈log₂N⌉ 계산:\nMOD-5: 2²=4<5, 2³=8≥5 → 3개\nMOD-10: 2³=8<10, 2⁴=16≥10 → 4개\nMOD-16: 2⁴=16=16 → 4개 (정확히 일치!)\nMOD-32: 2⁵=32=32 → 5개\nMOD-100: 2⁶=64<100, 2⁷=128≥100 → 7개\n\nN이 2의 거듭제곱이면 리셋 불필요:\nMOD-16(2⁴), MOD-32(2⁵) → (3)과 (4)"
  },
  {
    id: 6,
    type: "단답형",
    title: "비동기식 리셋 감지 로직",
    q: "비동기식 MOD-N 카운터에서 리셋 AND 게이트의 입력을 결정하시오.\n\n(1) MOD-10: N=10=1010₂ → AND 입력: __, __\n(2) MOD-12: N=12=1100₂ → AND 입력: __, __\n(3) MOD-6:  N=6=110₂  → AND 입력: __, __\n(4) MOD-14: N=14=1110₂ → AND 입력: __, __, __\n(5) MOD-5:  N=5=101₂  → AND 입력: __, __",
    blanks: [
      { label: "(1) MOD-10", a: "Q3, Q1", hint: "1010에서 1인 비트" },
      { label: "(2) MOD-12", a: "Q3, Q2", hint: "1100에서 1인 비트" },
      { label: "(3) MOD-6", a: "Q2, Q1", hint: "110에서 1인 비트" },
      { label: "(4) MOD-14", a: "Q3, Q2, Q1", hint: "1110에서 1인 비트, 3입력 AND" },
      { label: "(5) MOD-5", a: "Q2, Q0", hint: "101에서 1인 비트" }
    ],
    exp: "리셋 감지 규칙:\nN을 2진수로 변환 → 1인 비트 위치의 Q를 AND 입력으로 사용\n\n단, 0~(N-1) 범위에서 해당 AND 조건이 먼저 발생하지 않는지 확인 필요!\n\nMOD-10: 1010 → Q3·Q1 (0~9에서 Q3=Q1=1인 경우 없음 ✓)\nMOD-12: 1100 → Q3·Q2 (0~11에서 Q3=Q2=1인 경우 없음 ✓)\nMOD-6: 110 → Q2·Q1 (0~5에서 Q2=Q1=1인 경우 없음 ✓)\nMOD-14: 1110 → Q3·Q2·Q1 (0~13에서 Q3=Q2=Q1=1은 7(0111)→Q3=0이므로 없음 ✓)\nMOD-5: 101 → Q2·Q0 (0~4에서 Q2=Q0=1인 경우 없음 ✓)"
  },
  {
    id: 7,
    type: "단답형",
    title: "존슨 카운터 상태 추적",
    q: "4비트 존슨 카운터에 대해 답하시오.\n\n(1) 총 상태 수: ____개\n(2) 초기값 0000에서 5번째 클럭 후 상태: ________\n(3) 상태 1111에서 다음 클럭 후 상태: ________\n(4) 링 카운터와의 구조적 차이(한 단어): ________\n(5) 존슨 카운터의 다른 이름 2가지: ________, ________",
    blanks: [
      { label: "(1) 상태 수", a: "8", unit: "개" },
      { label: "(2) 5번째 클럭 후", a: "0111", hint: "0000→1000→1100→1110→1111→?" },
      { label: "(3) 1111 다음", a: "0111", hint: "Q̄3=0이 D0으로" },
      { label: "(4) 구조적 차이", a: "반전", hint: "피드백의 ___" },
      { label: "(5-1) 다른 이름 1", a: "뫼비우스", hint: "" },
      { label: "(5-2) 다른 이름 2", a: "스위치테일", hint: "" }
    ],
    exp: "4비트 존슨: 2×4 = 8상태\n\n상태 순서:\n0000→1000→1100→1110→1111→0111→0011→0001→(반복)\n\n5번째: 0000(0)→1000(1)→1100(2)→1110(3)→1111(4)→0111(5)\n1111 다음: Q̄3=0이 D0으로 입력 → 0111\n\n존슨 = 뫼비우스(Möbius) = 스위치테일(Switched-tail)\n= 트위스트 링(Twisted Ring)\n\n링과의 차이: 피드백의 반전(inversion) 여부\n링: Q→D (비반전), 존슨: Q̄→D (반전)"
  },
  {
    id: 8,
    type: "단답형",
    title: "카운터 용어 매칭",
    q: "다음 설명에 해당하는 카운터 이름을 쓰시오.\n\n(1) 모든 FF의 출력이 다음 FF의 클럭으로 연결: ________카운터\n(2) Up/Down 제어 입력으로 방향 전환 가능: ________카운터\n(3) n개 FF로 n개 상태, One-hot 인코딩: ________카운터\n(4) 마지막 FF 보수 출력을 첫 FF에 피드백: ________카운터\n(5) 특정 카운트값에서 리셋하여 N개 상태만 사용: ________카운터",
    blanks: [
      { label: "(1)", a: "리플", hint: "= 비동기" },
      { label: "(2)", a: "업다운", hint: "= 가역" },
      { label: "(3)", a: "링", hint: "= 순환" },
      { label: "(4)", a: "존슨", hint: "= 뫼비우스" },
      { label: "(5)", a: "MOD-N", hint: "= 모듈러" }
    ],
    exp: "(1) 리플(비동기) 카운터 - FF 출력→다음 CLK\n(2) 업/다운(가역, 양방향) 카운터\n(3) 링(순환) 카운터 - One-hot = 하나의 1이 순환\n(4) 존슨(뫼비우스, 스위치테일) 카운터 - 보수(Q̄) 피드백\n(5) MOD-N(모듈러) 카운터 - 리셋으로 N개 상태\n\n시험에서는 별칭으로 출제되므로 모든 이름을 알아야 함!"
  },
  {
    id: 9,
    type: "회로도",
    title: "비동기식 하향(Down) MOD-10 카운터",
    q: "비동기식 하향 10진 카운터를 JK FF로 설계할 때, 상향 카운터와의 차이점을 서술하시오.\n\n(1) 각 FF의 J, K 입력: J=__, K=__ (상향과 동일/다름?)\n(2) 다음 FF 클럭에 연결하는 출력: ____ (Q 또는 Q')\n(3) 카운트 순서: 0000(0) → ________(?) → ________(?) → ...\n(4) 리셋 감지값은 상향과 동일한가? (Y/N): ____",
    blanks: [
      { label: "(1) J, K 입력", a: "1, 1", hint: "토글 모드 동일" },
      { label: "(2) 연결 출력", a: "Q'", hint: "상향은 Q, 하향은?" },
      { label: "(3-1) 0 다음 상태", a: "1111", hint: "0에서 하향 → 15" },
      { label: "(3-2) 그 다음 상태", a: "1110", hint: "15 → 14 → ..." },
      { label: "(4) 리셋 감지 동일여부", a: "N", hint: "" }
    ],
    circuitDesc: `[비동기식 하향 MOD-10 카운터]

CLK ──▷ FF0(Q0) ──Q'──▷ FF1(Q1) ──Q'──▷ FF2(Q2) ──Q'──▷ FF3(Q3)
        J=K=1          J=K=1          J=K=1          J=K=1

하향 카운트: 0→15→14→13→...→7→6→(0110 감지→CLR)→0
또는: 카운트 범위를 0→9→8→...→1→0 으로 설계 시
9 다음이 0이 되도록 리셋 조건이 달라짐`,
    exp: "하향 카운터의 핵심 차이: Q' 출력을 다음 FF 클럭으로 연결\n\n상향: Q 출력 연결 → 0,1,2,...,15\n하향: Q' 출력 연결 → 0,15,14,...,1\n\n하향 MOD-10은 설계 방식에 따라 다름:\n방식A: 15→6(=0110)을 감지하여 리셋\n  → 15,14,13,...,7,6(감지)→리셋→0→15...\n  → 10개 상태: 0,15,14,13,12,11,10,9,8,7\n\n방식B: 프리셋을 이용하여 0→9로 점프\n  → 0 감지 시 1001(9)을 프리셋\n\n시험에서는 주로 상향이 출제되지만,\n\"하향으로 바꾸려면?\" → \"Q 대신 Q' 연결\"이 핵심 답"
  },
  {
    id: 10,
    type: "서술형",
    title: "동기식 vs 비동기식 BCD 카운터 비교",
    q: "동기식 BCD 카운터와 비동기식 BCD 카운터를 비교하여 서술하시오.\n\n(1) 클럭 연결 방식의 차이:\n(2) 속도 차이와 그 이유:\n(3) 각각의 장점 1가지:\n(4) 비동기식 리셋 방식의 문제점:\n(5) 동기식에서 각 FF의 J,K 입력은 어떻게 결정하는가?",
    blanks: [
      { label: "(1) 클럭 차이", a: "비동기는 직렬 동기는 공통", hint: "비동기: FF→FF, 동기: 공통CLK" },
      { label: "(2) 속도", a: "동기식이 빠르다", hint: "전파지연 때문" },
      { label: "(3-1) 비동기 장점", a: "회로가 단순하다", hint: "" },
      { label: "(3-2) 동기 장점", a: "전파지연이 없다", hint: "또는 고속동작 가능" },
      { label: "(4) 비동기 리셋 문제점", a: "글리치 발생", hint: "순간적 잘못된 상태" },
      { label: "(5) 동기식 J,K 결정", a: "여기표와 카르노맵", hint: "상태표→여기표→간소화" }
    ],
    exp: "비교 정리:\n\n[비동기식 BCD]\n• 클럭: FF0→FF1→FF2→FF3 (직렬/리플)\n• 리셋: Q3·Q1 감지 → CLR\n• 장점: 회로 단순, 설계 쉬움\n• 단점: 전파지연 누적, 글리치 발생\n  (1010 상태가 순간적으로 나타났다 사라짐)\n\n[동기식 BCD]\n• 클럭: 모든 FF에 동일 CLK\n• 각 FF의 J,K: 상태표 → 여기표(Excitation Table) → 카르노맵으로 간소화\n• 장점: 전파지연 없음, 글리치 없음, 고속\n• 단점: 회로 복잡 (AND 게이트 등 추가)\n\n동기식 설계 순서:\n① 상태표 작성 (현재상태→다음상태)\n② JK FF 여기표로 각 FF의 J,K 입력 결정\n③ 카르노맵으로 J,K 논리식 간소화\n④ 회로 구현"
  }
];

function BlankInput({ blank, index }) {
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [showHint, setShowHint] = useState(false);

  const normalize = (s) => s.replace(/\s+/g, "").replace(/'/g, "'").toLowerCase()
    .replace(/，/g, ",").replace(/개/g, "").replace(/게이트/g, "");

  const check = () => {
    if (!input.trim()) return;
    const userNorm = normalize(input);
    const answers = Array.isArray(blank.a) ? blank.a : [blank.a];
    const isCorrect = answers.some(a => {
      const aNorm = normalize(a);
      return userNorm === aNorm || userNorm.includes(aNorm) || aNorm.includes(userNorm);
    });
    setCorrect(isCorrect);
    setChecked(true);
  };

  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      gap: "6px",
      marginBottom: "6px",
      flexWrap: "wrap"
    }}>
      <span style={{
        fontSize: "12px",
        color: "#555",
        minWidth: "120px",
        fontWeight: 600
      }}>{blank.label}</span>
      <input
        type="text"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={e => e.key === "Enter" && check()}
        placeholder="답 입력"
        style={{
          width: "140px",
          padding: "7px 10px",
          borderRadius: "6px",
          border: correct === true ? "2px solid #2E7D32"
            : correct === false ? "2px solid #C62828"
            : "1px solid #ccc",
          fontSize: "13px",
          fontFamily: "monospace",
          background: correct === true ? "#E8F5E9"
            : correct === false ? "#FFEBEE" : "#fff",
          outline: "none"
        }}
      />
      {blank.unit && <span style={{ fontSize: "12px", color: "#888" }}>{blank.unit}</span>}
      {!checked ? (
        <button onClick={check} style={{
          padding: "6px 12px", borderRadius: "5px", border: "none",
          background: "#1565C0", color: "#fff", fontSize: "11px",
          fontWeight: 600, cursor: "pointer"
        }}>확인</button>
      ) : (
        <>
          {correct
            ? <span style={{ color: "#2E7D32", fontWeight: 700, fontSize: "13px" }}>✓</span>
            : <span style={{ color: "#C62828", fontSize: "11px" }}>✗ {blank.a}</span>
          }
        </>
      )}
      {blank.hint && (
        <button
          onClick={() => setShowHint(!showHint)}
          style={{
            padding: "3px 8px", borderRadius: "4px", border: "1px solid #ddd",
            background: showHint ? "#FFF8E1" : "#fafafa", fontSize: "10px",
            cursor: "pointer", color: "#888"
          }}
        >💡</button>
      )}
      {showHint && blank.hint && (
        <span style={{ fontSize: "11px", color: "#E65100", fontStyle: "italic" }}>{blank.hint}</span>
      )}
    </div>
  );
}

function ProblemCard({ p }) {
  const [showCircuit, setShowCircuit] = useState(false);
  const [showExp, setShowExp] = useState(false);

  const typeColor = p.type === "회로도" ? "#E65100" : p.type === "서술형" ? "#6A1B9A" : "#1565C0";

  return (
    <div style={{
      background: "#fff",
      borderRadius: "12px",
      marginBottom: "14px",
      overflow: "hidden",
      border: `1px solid ${typeColor}20`,
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
    }}>
      <div style={{
        padding: "10px 14px",
        background: `${typeColor}08`,
        borderBottom: `1px solid ${typeColor}15`,
        display: "flex",
        alignItems: "center",
        gap: "8px",
        flexWrap: "wrap"
      }}>
        <span style={{
          background: typeColor, color: "#fff", padding: "3px 10px",
          borderRadius: "12px", fontSize: "11px", fontWeight: 700
        }}>{p.id}</span>
        <span style={{
          fontSize: "11px", color: typeColor, fontWeight: 600,
          background: `${typeColor}12`, padding: "2px 8px", borderRadius: "4px"
        }}>{p.type}</span>
        <span style={{ fontSize: "13px", color: "#333", fontWeight: 600 }}>{p.title}</span>
      </div>

      <div style={{ padding: "14px" }}>
        <pre style={{
          background: "#f8f9fa", padding: "14px", borderRadius: "8px",
          fontSize: "13px", lineHeight: "1.8", whiteSpace: "pre-wrap",
          color: "#222", border: "1px solid #e9ecef", margin: "0 0 14px",
          fontFamily: "'Noto Sans KR', sans-serif"
        }}>{p.q}</pre>

        <div style={{
          padding: "10px 12px",
          background: "#fafafa",
          borderRadius: "8px",
          marginBottom: "12px"
        }}>
          {p.blanks.map((blank, i) => (
            <BlankInput key={i} blank={blank} index={i} />
          ))}
        </div>

        <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
          {p.circuitDesc && (
            <button onClick={() => setShowCircuit(!showCircuit)} style={{
              padding: "7px 12px", borderRadius: "6px", border: "1px solid #ddd",
              background: showCircuit ? "#FFF3E0" : "#fafafa", cursor: "pointer",
              fontSize: "12px", color: "#555"
            }}>🔌 회로도 {showCircuit ? "닫기" : "보기"}</button>
          )}
          <button onClick={() => setShowExp(!showExp)} style={{
            padding: "7px 12px", borderRadius: "6px", border: "1px solid #ddd",
            background: showExp ? "#E3F2FD" : "#fafafa", cursor: "pointer",
            fontSize: "12px", color: "#555"
          }}>📝 해설 {showExp ? "닫기" : "보기"}</button>
        </div>

        {showCircuit && p.circuitDesc && (
          <pre style={{
            marginTop: "10px", padding: "14px", background: "#1a1a2e",
            borderRadius: "8px", fontSize: "12px", color: "#e0e0e0",
            lineHeight: "1.7", whiteSpace: "pre-wrap",
            fontFamily: "'Fira Code', 'Consolas', monospace",
            border: `2px solid ${typeColor}40`
          }}>{p.circuitDesc}</pre>
        )}

        {showExp && (
          <pre style={{
            marginTop: "10px", padding: "14px", background: "#f5f5f5",
            borderRadius: "8px", fontSize: "12px", color: "#333",
            lineHeight: "1.8", whiteSpace: "pre-wrap",
            borderLeft: `4px solid ${typeColor}`,
            fontFamily: "'Noto Sans KR', monospace"
          }}>{p.exp}</pre>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all" ? problems
    : problems.filter(p => p.type === filter);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1117 0%, #161b22 100%)",
      padding: "20px 16px"
    }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        <div style={{
          textAlign: "center", marginBottom: "24px", padding: "24px 16px",
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
          borderRadius: "16px", border: "1px solid #30363d"
        }}>
          <h1 style={{ color: "#e6edf3", fontSize: "20px", fontWeight: 700, margin: 0 }}>
            카운터 설계 · 실기 실전문제
          </h1>
          <p style={{ color: "#8b949e", fontSize: "13px", margin: "8px 0 0" }}>
            회로도 설계 + 단답형 + 서술형 · {problems.length}문제
          </p>
        </div>

        <div style={{
          display: "flex", gap: "4px", marginBottom: "18px", padding: "10px",
          background: "#161b22", borderRadius: "10px", border: "1px solid #30363d"
        }}>
          {[
            { id: "all", label: `전체 (${problems.length})`, c: "#58a6ff" },
            { id: "회로도", label: `회로도 설계 (${problems.filter(p=>p.type==="회로도").length})`, c: "#E65100" },
            { id: "단답형", label: `단답형 (${problems.filter(p=>p.type==="단답형").length})`, c: "#1565C0" },
            { id: "서술형", label: `서술형 (${problems.filter(p=>p.type==="서술형").length})`, c: "#6A1B9A" }
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              flex: 1, padding: "8px 4px", borderRadius: "8px",
              border: filter === f.id ? `2px solid ${f.c}` : "1px solid #30363d",
              background: filter === f.id ? `${f.c}15` : "transparent",
              color: filter === f.id ? f.c : "#8b949e",
              cursor: "pointer", fontSize: "11px", fontWeight: filter === f.id ? 700 : 400
            }}>{f.label}</button>
          ))}
        </div>

        <div style={{
          padding: "10px 14px", background: "#161b22", borderRadius: "8px",
          marginBottom: "16px", border: "1px solid #30363d",
          fontSize: "12px", color: "#8b949e", lineHeight: "1.7"
        }}>
          <strong style={{ color: "#FFB300" }}>📌 실기 출제 패턴</strong><br />
          • 회로도: "~카운터를 JK FF로 설계하시오" → 리셋 로직이 핵심<br />
          • 단답형: FF 수, 상태 수, 상태 추적, 용어 매칭<br />
          • 서술형: 동기 vs 비동기 비교, 설계 절차
        </div>

        {filtered.map(p => (
          <ProblemCard key={p.id} p={p} />
        ))}

        <div style={{
          textAlign: "center", padding: "20px", color: "#484f58", fontSize: "12px"
        }}>
          카운터 설계 실전 · 컴퓨터시스템기사 실기 · 2026
        </div>
      </div>
    </div>
  );
}
