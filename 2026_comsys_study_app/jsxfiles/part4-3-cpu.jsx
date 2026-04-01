import React, { useState, useCallback } from "react";

const PROBLEMS = [
  {
    id: 1,
    question:
      '여러 형태에 따른 기본적인 마이크로 동작을 수행하도록 설계한 장치(ⓐ)와, 마이크로 동작들의 순서를 발생하도록 설계한 장치(ⓑ)는?',
    check: (v) => {
      const s = v.toLowerCase();
      return (
        (s.includes("처리") && s.includes("제어")) ||
        (s.includes("datapath") && s.includes("control"))
      );
    },
    answer: "ⓐ: 처리장치(데이터패스), ⓑ: 제어장치",
    explanation:
      "처리장치(데이터패스)는 연산 수행, 제어장치는 동작 순서 제어를 담당합니다.",
  },
  {
    id: 2,
    question:
      "연산장치에 속하는 것을 모두 고르시오:\n① Adder  ② Shift Register  ③ Program Counter  ④ Complementer",
    check: (v) => {
      const s = v.replace(/\s/g, "").toLowerCase();
      return (
        s.includes("①②④") ||
        s.includes("124") ||
        s.includes("1,2,4") ||
        (s.includes("adder") &&
          s.includes("shift") &&
          s.includes("complementer"))
      );
    },
    answer: "①②④ (Adder, Shift Register, Complementer)",
    explanation:
      "PC(Program Counter)는 제어장치 소속입니다. 가산기, 시프트 레지스터, 보수기는 연산장치에 해당합니다.",
  },
  {
    id: 3,
    question:
      "입출력장치와 주기억장치 사이에 자료 전달을 위한 통신 경로는?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return s.includes("버스") || s.includes("bus");
    },
    answer: "버스 (Bus)",
    explanation:
      "버스(Bus)는 CPU, 메모리, I/O 간 데이터 전송 통로입니다.",
  },
  {
    id: 4,
    question:
      "메모리로부터 읽혀진 명령어의 OP-Code가 들어가는 CPU 레지스터는?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("명령 레지스터") ||
        s.includes("명령레지스터") ||
        s === "ir" ||
        s.includes("instruction register")
      );
    },
    answer: "명령 레지스터 (IR, Instruction Register)",
    explanation:
      "IR(Instruction Register)은 현재 실행 중인 명령어를 저장하는 레지스터입니다.",
  },
  {
    id: 5,
    question:
      "데이터 단위가 8비트인 메모리에서 용량이 64Kbyte인 경우 어드레스 핀의 개수는?",
    check: (v) => {
      const s = v.trim().replace(/개/g, "");
      return s === "16";
    },
    answer: "16개",
    explanation:
      "64K = 2^16이므로 어드레스 핀 16개가 필요합니다.",
  },
  {
    id: 6,
    question:
      "다음 0주소 명령어 프로그램에서 X의 값은?\nPUSH A(1), PUSH B(2), PUSH C(3), ADD, PUSH D(3), PUSH E(2), ADD, MUL, POP X",
    check: (v) => v.trim() === "25",
    answer: "25",
    explanation:
      "C+B=5 (스택: 1,5), D+E=5 (스택: 1,5,5), 5×5=25 (스택: 1,25), POP X → X=25",
  },
  {
    id: 7,
    question:
      "명령어 처리 과정을 올바른 순서로 나열하시오:\n① 인터럽트 조사  ② 디코딩  ③ 인스트럭션 페치  ④ 오퍼랜드 페치  ⑤ 실행",
    check: (v) => {
      const s = v.replace(/\s/g, "").replace(/,/g, "");
      return s.includes("③②④⑤①") || s.includes("32451");
    },
    answer: "③②④⑤① (Fetch→Decode→Operand Fetch→Execute→Interrupt Check)",
    explanation:
      "명령어 처리 순서: 인스트럭션 페치 → 디코딩 → 오퍼랜드 페치 → 실행 → 인터럽트 조사",
  },
  {
    id: 8,
    question: "누산기가 꼭 필요한 명령 형식은?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("1주소") ||
        s.includes("1-address") ||
        s === "1" ||
        s.includes("일주소")
      );
    },
    answer: "1주소 명령어",
    explanation:
      "1주소 명령어는 누산기(Accumulator)를 암묵적 오퍼랜드로 사용합니다.",
  },
  {
    id: 9,
    question:
      "CPU에서 연산 시 1개의 오퍼랜드 역할을 하고 연산 결과가 저장되는 레지스터는?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("누산기") ||
        s.includes("accumulator") ||
        s === "ac"
      );
    },
    answer: "누산기 (Accumulator, AC)",
    explanation:
      "누산기(Accumulator)는 연산의 중간 결과를 저장하는 레지스터입니다.",
  },
  {
    id: 10,
    question: "연산 결과를 항상 누산기에 저장하는 명령어 형식은?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("1주소") ||
        s.includes("1-address") ||
        s === "1" ||
        s.includes("일주소")
      );
    },
    answer: "1주소 명령어",
    explanation:
      "1주소 명령어 형식은 AC ← AC OP 메모리 형태로 결과를 항상 누산기에 저장합니다.",
  },
  {
    id: 11,
    question:
      "MUL B, C, T / ADD T, D, A 형식의 명령어는?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("3주소") ||
        s.includes("3-address") ||
        s === "3" ||
        s.includes("삼주소")
      );
    },
    answer: "3주소 명령어",
    explanation:
      "오퍼랜드 3개(소스 2개 + 목적지 1개)를 명시하는 3주소 명령어입니다.",
  },
  {
    id: 12,
    question:
      "표(Table) 형식의 자료를 처리할 때 가장 유용한 주소지정 방식은?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("인덱스") ||
        s.includes("indexed") ||
        s.includes("index")
      );
    },
    answer: "인덱스 주소지정 (Indexed Addressing)",
    explanation:
      "인덱스 주소지정은 기준 주소 + 인덱스로 배열/표 접근에 유리합니다.",
  },
  {
    id: 13,
    question:
      "레지스터 초기화와 상수 지정에 많이 사용하는 주소지정 방식은?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("즉치") ||
        s.includes("즉시") ||
        s.includes("immediate")
      );
    },
    answer: "즉치 주소지정 (Immediate Addressing)",
    explanation:
      "즉치(Immediate) 방식은 오퍼랜드 자체가 데이터이므로 상수 지정에 적합합니다.",
  },
  {
    id: 14,
    question:
      "상대주소모드에서 분기 명령어 주소=256AH, 변위=-75H, 명령어 길이=3바이트일 때 분기 후 주소는?",
    check: (v) => {
      const s = v.toUpperCase().trim().replace("0X", "");
      return s === "24F8H" || s === "24F8";
    },
    answer: "24F8H",
    explanation:
      "256AH + 3 = 256DH (다음 명령어 주소), 256DH - 75H = 24F8H",
  },
  {
    id: 15,
    question:
      "주소부의 값을 특정 값과 계산하여 상대적 위치로 데이터를 지정하는 번지지정 방식은?",
    check: (v) => {
      const s = v.toLowerCase().trim();
      return (
        s.includes("상대") ||
        s.includes("relative")
      );
    },
    answer: "상대 주소지정 (Relative Addressing)",
    explanation:
      "상대 주소지정은 PC + 변위(Displacement)로 유효주소를 계산합니다.",
  },
  {
    id: 16,
    question:
      "주기억장치 200번지의 명령어 주소필드 값이 200일 때 상대주소지정방식의 유효주소는?",
    check: (v) => v.trim() === "400",
    answer: "400",
    explanation:
      "상대주소 = PC(200) + 주소필드(200) = 400",
  },
];

export default function App() {
  const [current, setCurrent] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = PROBLEMS.length;
  const problem = PROBLEMS[current];

  const handleCheck = useCallback(() => {
    if (checked || !userInput.trim()) return;
    const correct = problem.check(userInput);
    setIsCorrect(correct);
    if (correct) setScore((s) => s + 1);
    setChecked(true);
  }, [checked, userInput, problem]);

  const handleNext = useCallback(() => {
    if (current + 1 >= total) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setUserInput("");
      setChecked(false);
      setIsCorrect(false);
    }
  }, [current, total]);

  const handleRestart = useCallback(() => {
    setCurrent(0);
    setUserInput("");
    setChecked(false);
    setIsCorrect(false);
    setScore(0);
    setFinished(false);
  }, []);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        if (!checked) handleCheck();
        else handleNext();
      }
    },
    [checked, handleCheck, handleNext]
  );

  const progressPct = ((current + (checked ? 1 : 0)) / total) * 100;

  const styles = {
    container: {
      minHeight: "100vh",
      background: "#f0f4f8",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "24px 16px",
      fontFamily:
        '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    },
    header: {
      width: "100%",
      maxWidth: 680,
      marginBottom: 24,
    },
    title: {
      fontSize: 22,
      fontWeight: 700,
      color: "#1e293b",
      margin: "0 0 6px 0",
    },
    subtitle: {
      fontSize: 14,
      color: "#64748b",
      margin: 0,
    },
    progressBar: {
      width: "100%",
      height: 8,
      background: "#e2e8f0",
      borderRadius: 4,
      marginTop: 12,
      overflow: "hidden",
    },
    progressFill: {
      height: "100%",
      width: `${progressPct}%`,
      background: "#2563eb",
      borderRadius: 4,
      transition: "width 0.3s ease",
    },
    scoreRow: {
      display: "flex",
      justifyContent: "space-between",
      fontSize: 13,
      color: "#64748b",
      marginTop: 6,
    },
    card: {
      width: "100%",
      maxWidth: 680,
      background: "#fff",
      borderRadius: 12,
      boxShadow: "0 2px 12px rgba(0,0,0,0.08)",
      padding: "28px 32px",
    },
    qNum: {
      fontSize: 13,
      fontWeight: 600,
      color: "#2563eb",
      marginBottom: 8,
    },
    qText: {
      fontSize: 16,
      lineHeight: 1.6,
      color: "#1e293b",
      whiteSpace: "pre-line",
      marginBottom: 20,
    },
    inputRow: {
      display: "flex",
      gap: 10,
    },
    input: {
      flex: 1,
      padding: "10px 14px",
      fontSize: 15,
      border: "2px solid #e2e8f0",
      borderRadius: 8,
      outline: "none",
      transition: "border-color 0.2s",
    },
    inputFocus: {
      borderColor: "#2563eb",
    },
    btn: {
      padding: "10px 22px",
      fontSize: 15,
      fontWeight: 600,
      border: "none",
      borderRadius: 8,
      cursor: "pointer",
      transition: "background 0.2s",
    },
    checkBtn: {
      background: "#2563eb",
      color: "#fff",
    },
    checkBtnDisabled: {
      background: "#94a3b8",
      color: "#fff",
      cursor: "not-allowed",
    },
    nextBtn: {
      background: "#2563eb",
      color: "#fff",
    },
    feedback: {
      marginTop: 16,
      padding: "12px 16px",
      borderRadius: 8,
      fontSize: 14,
      fontWeight: 600,
    },
    correct: {
      background: "#f0fdf4",
      color: "#16a34a",
      border: "1px solid #bbf7d0",
    },
    wrong: {
      background: "#fef2f2",
      color: "#dc2626",
      border: "1px solid #fecaca",
    },
    explanation: {
      marginTop: 12,
      padding: "14px 16px",
      background: "#f8fafc",
      borderRadius: 8,
      border: "1px solid #e2e8f0",
    },
    explainLabel: {
      fontSize: 12,
      fontWeight: 700,
      color: "#2563eb",
      marginBottom: 4,
    },
    explainText: {
      fontSize: 14,
      lineHeight: 1.6,
      color: "#334155",
      margin: 0,
    },
    answerText: {
      fontSize: 13,
      color: "#64748b",
      marginTop: 6,
    },
    resultCard: {
      textAlign: "center",
      padding: "48px 32px",
    },
    resultEmoji: {
      fontSize: 48,
      marginBottom: 16,
    },
    resultScore: {
      fontSize: 28,
      fontWeight: 700,
      color: "#1e293b",
      margin: "0 0 8px 0",
    },
    resultSub: {
      fontSize: 15,
      color: "#64748b",
      margin: "0 0 24px 0",
    },
    restartBtn: {
      padding: "12px 32px",
      fontSize: 16,
      fontWeight: 600,
      background: "#2563eb",
      color: "#fff",
      border: "none",
      borderRadius: 8,
      cursor: "pointer",
    },
  };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h1 style={styles.title}>4-3. CPU Architecture</h1>
        </div>
        <div style={{ ...styles.card, ...styles.resultCard }}>
          <div style={styles.resultEmoji}>{pct >= 80 ? "🎉" : pct >= 50 ? "💪" : "📖"}</div>
          <p style={styles.resultScore}>
            {score} / {total} ({pct}%)
          </p>
          <p style={styles.resultSub}>
            {pct >= 80
              ? "훌륭합니다! CPU 아키텍처를 잘 이해하고 있습니다."
              : pct >= 50
              ? "좋습니다! 틀린 문제를 복습해보세요."
              : "CPU 아키텍처 개념을 다시 정리해보세요."}
          </p>
          <button style={styles.restartBtn} onClick={handleRestart}>
            다시 풀기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>4-3. CPU Architecture</h1>
        <p style={styles.subtitle}>CPU 구조 단답형 퀴즈 (16문항)</p>
        <div style={styles.progressBar}>
          <div style={styles.progressFill} />
        </div>
        <div style={styles.scoreRow}>
          <span>
            {current + 1} / {total}
          </span>
          <span>
            정답: {score}
          </span>
        </div>
      </div>

      <div style={styles.card}>
        <div style={styles.qNum}>문제 {current + 1}</div>
        <div style={styles.qText}>{problem.question}</div>

        <div style={styles.inputRow}>
          <input
            style={styles.input}
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="답을 입력하세요"
            disabled={checked}
          />
          {!checked ? (
            <button
              style={{
                ...styles.btn,
                ...(userInput.trim()
                  ? styles.checkBtn
                  : styles.checkBtnDisabled),
              }}
              onClick={handleCheck}
              disabled={!userInput.trim()}
            >
              확인
            </button>
          ) : (
            <button
              style={{ ...styles.btn, ...styles.nextBtn }}
              onClick={handleNext}
            >
              {current + 1 < total ? "다음" : "결과 보기"}
            </button>
          )}
        </div>

        {checked && (
          <>
            <div
              style={{
                ...styles.feedback,
                ...(isCorrect ? styles.correct : styles.wrong),
              }}
            >
              {isCorrect ? "정답입니다!" : "오답입니다."}
            </div>
            {!isCorrect && (
              <div style={styles.answerText}>
                정답: {problem.answer}
              </div>
            )}
            <div style={styles.explanation}>
              <div style={styles.explainLabel}>해설</div>
              <p style={styles.explainText}>{problem.explanation}</p>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
