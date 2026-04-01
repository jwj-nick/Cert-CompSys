import { useState, useCallback, useMemo } from "react";

const PRIMARY = "#2563eb";
const COLORS = {
  bg: "#f0f4f8",
  card: "#ffffff",
  primary: PRIMARY,
  primaryLight: "#dbeafe",
  correct: "#16a34a",
  correctBg: "#dcfce7",
  wrong: "#dc2626",
  wrongBg: "#fee2e2",
  text: "#1e293b",
  dim: "#64748b",
  border: "#e2e8f0",
};

const problems = [
  {
    q: "16비트 시스템 레지스터에서 16비트를 직렬로 입력하기 위해 필요한 클록 수는?",
    answers: ["16"],
    numeric: 16,
    explanation: "직렬 전송은 한 클록에 1비트씩 전송하므로 16비트 전송에 16클록이 필요하다.",
  },
  {
    q: "32비트 레지스터 16개가 있을 때 레지스터 간에 직접 병렬 전송한다면 몇 개의 선이 필요한가?",
    answers: ["512", "32×16", "32x16"],
    numeric: 512,
    explanation: "32비트 × 16개 = 512개의 선이 필요하다.",
  },
  {
    q: "프로그램을 구성하고 있는 명령어들의 실행순서를 지정하여 주는 레지스터는?",
    answers: ["프로그램 카운터", "pc", "program counter"],
    numeric: null,
    explanation: "PC(Program Counter)는 다음에 실행할 명령어의 주소를 가리킨다.",
  },
  {
    q: "메모리로부터 명령을 읽어오는 과정에서 필요한 레지스터를 모두 고르시오:\n① Accumulator  ② MAR  ③ MBR  ④ PC",
    answers: ["②③④", "2,3,4", "②, ③, ④", "mar, mbr, pc", "②③④", "234"],
    numeric: null,
    explanation: "Fetch 과정: PC→MAR, M[MAR]→MBR. 누산기(Accumulator)는 실행 단계에서 사용된다.",
  },
  {
    q: "오버플로우, 언더플로우, 자리올림, 계산상태 등의 PSW를 저장하는 레지스터는?",
    answers: ["상태 레지스터", "플래그 레지스터", "flag register", "status register"],
    numeric: null,
    explanation: "플래그 레지스터(상태 레지스터)는 프로그램 상태 워드(PSW)를 저장한다.",
  },
  {
    q: "8비트 레지스터에 11011001이 있을 때 SRA 7, 3 (우측 산술이동 3회) 수행 결과는?",
    answers: ["11111011", "1111 1011"],
    numeric: null,
    explanation: "산술 우측 시프트는 부호비트(MSB=1)를 유지하며 우측 이동.\n11011001 → 11101100 → 11110110 → 11111011",
  },
  {
    q: "주소의 변경, 서브루틴 연결 및 반복 연산 횟수를 세는 레지스터는?",
    answers: ["인덱스 레지스터", "index register"],
    numeric: null,
    explanation: "인덱스 레지스터는 주소 변경, 반복 카운트에 사용된다.",
  },
  {
    q: "명령어의 시작 번지를 기억하고 있는 레지스터는?",
    answers: ["베이스 레지스터", "base register"],
    numeric: null,
    explanation: "베이스 레지스터는 프로그램의 시작 번지를 저장한다.",
  },
  {
    q: "저장된 값의 원소 또는 오퍼랜드의 자리를 이동하는 레지스터는?",
    answers: ["시프트 레지스터", "shift register"],
    numeric: null,
    explanation: "시프트 레지스터는 비트 단위로 좌/우 이동을 수행한다.",
  },
  {
    q: "연산 결과가 틀렸음을 나타내주는 플래그는?",
    answers: ["오버플로우 플래그", "overflow flag", "v", "of"],
    numeric: null,
    explanation: "오버플로우 플래그(V)는 연산 결과가 표현 범위를 초과했음을 표시한다.",
  },
];

function normalize(s) {
  return s.trim().toLowerCase().replace(/\s+/g, " ");
}

function checkAnswer(input, problem) {
  const norm = normalize(input);
  if (!norm) return false;
  // Check numeric
  if (problem.numeric !== null) {
    const num = parseFloat(norm);
    if (!isNaN(num) && num === problem.numeric) return true;
  }
  // Check string matches
  return problem.answers.some((a) => normalize(a) === norm);
}

const styles = {
  container: {
    minHeight: "100vh",
    background: COLORS.bg,
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    color: COLORS.text,
    padding: "20px",
    boxSizing: "border-box",
  },
  inner: {
    maxWidth: 640,
    margin: "0 auto",
  },
  header: {
    textAlign: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: 700,
    color: COLORS.primary,
    margin: "0 0 4px",
  },
  subtitle: {
    fontSize: 14,
    color: COLORS.dim,
    margin: 0,
  },
  progressBar: {
    width: "100%",
    height: 8,
    background: COLORS.border,
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 20,
  },
  progressFill: (pct) => ({
    width: `${pct}%`,
    height: "100%",
    background: COLORS.primary,
    borderRadius: 4,
    transition: "width 0.3s ease",
  }),
  scoreRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 14,
    color: COLORS.dim,
    marginBottom: 12,
  },
  card: {
    background: COLORS.card,
    borderRadius: 12,
    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
    padding: "28px 24px",
    marginBottom: 16,
  },
  qNumber: {
    fontSize: 13,
    fontWeight: 600,
    color: COLORS.primary,
    marginBottom: 8,
  },
  qText: {
    fontSize: 16,
    lineHeight: 1.6,
    whiteSpace: "pre-line",
    marginBottom: 20,
  },
  input: {
    width: "100%",
    padding: "12px 14px",
    fontSize: 15,
    border: `2px solid ${COLORS.border}`,
    borderRadius: 8,
    outline: "none",
    boxSizing: "border-box",
    transition: "border-color 0.2s",
  },
  inputFocused: {
    borderColor: COLORS.primary,
  },
  btnPrimary: {
    display: "inline-block",
    padding: "10px 28px",
    fontSize: 15,
    fontWeight: 600,
    color: "#fff",
    background: COLORS.primary,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    marginTop: 14,
  },
  btnDisabled: {
    opacity: 0.5,
    cursor: "not-allowed",
  },
  feedback: (isCorrect) => ({
    marginTop: 16,
    padding: "14px 16px",
    borderRadius: 8,
    background: isCorrect ? COLORS.correctBg : COLORS.wrongBg,
    border: `1px solid ${isCorrect ? COLORS.correct : COLORS.wrong}`,
  }),
  feedbackTitle: (isCorrect) => ({
    fontWeight: 700,
    fontSize: 15,
    color: isCorrect ? COLORS.correct : COLORS.wrong,
    marginBottom: 6,
  }),
  feedbackText: {
    fontSize: 14,
    lineHeight: 1.5,
    whiteSpace: "pre-line",
    color: COLORS.text,
  },
  correctAnswer: {
    fontSize: 13,
    color: COLORS.dim,
    marginTop: 6,
  },
  resultCard: {
    textAlign: "center",
    padding: "40px 24px",
  },
  resultScore: {
    fontSize: 48,
    fontWeight: 800,
    color: COLORS.primary,
  },
  resultLabel: {
    fontSize: 16,
    color: COLORS.dim,
    marginTop: 4,
  },
  resultPct: (pct) => ({
    fontSize: 20,
    fontWeight: 700,
    color: pct >= 70 ? COLORS.correct : COLORS.wrong,
    marginTop: 12,
  }),
  retryBtn: {
    display: "inline-block",
    padding: "12px 36px",
    fontSize: 16,
    fontWeight: 600,
    color: "#fff",
    background: COLORS.primary,
    border: "none",
    borderRadius: 8,
    cursor: "pointer",
    marginTop: 24,
  },
  wrongItem: {
    textAlign: "left",
    padding: "12px 16px",
    background: COLORS.wrongBg,
    borderRadius: 8,
    marginBottom: 8,
    fontSize: 14,
    lineHeight: 1.5,
  },
};

export default function App() {
  const [current, setCurrent] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [answered, setAnswered] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [wrongs, setWrongs] = useState([]);
  const [focused, setFocused] = useState(false);

  const total = problems.length;
  const problem = problems[current];
  const pct = useMemo(() => Math.round((current / total) * 100), [current, total]);

  const handleSubmit = useCallback(() => {
    if (answered || !userInput.trim()) return;
    const correct = checkAnswer(userInput, problem);
    setIsCorrect(correct);
    setAnswered(true);
    if (correct) {
      setScore((s) => s + 1);
    } else {
      setWrongs((w) => [...w, { q: problem.q, yourAnswer: userInput, correct: problem.answers[0] }]);
    }
  }, [answered, userInput, problem]);

  const handleNext = useCallback(() => {
    if (current + 1 >= total) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setUserInput("");
      setAnswered(false);
      setIsCorrect(false);
    }
  }, [current, total]);

  const handleRetry = useCallback(() => {
    setCurrent(0);
    setUserInput("");
    setAnswered(false);
    setIsCorrect(false);
    setScore(0);
    setFinished(false);
    setWrongs([]);
  }, []);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Enter") {
        if (!answered) handleSubmit();
        else handleNext();
      }
    },
    [answered, handleSubmit, handleNext]
  );

  if (finished) {
    const finalPct = Math.round((score / total) * 100);
    return (
      <div style={styles.container}>
        <div style={styles.inner}>
          <div style={styles.header}>
            <h1 style={styles.title}>4-1. 레지스터 전송과 마이크로 동작</h1>
          </div>
          <div style={{ ...styles.card, ...styles.resultCard }}>
            <div style={styles.resultScore}>
              {score} / {total}
            </div>
            <div style={styles.resultLabel}>정답 수</div>
            <div style={styles.resultPct(finalPct)}>{finalPct}%</div>
            {wrongs.length > 0 && (
              <div style={{ marginTop: 24, textAlign: "left" }}>
                <div style={{ fontSize: 15, fontWeight: 700, marginBottom: 10, color: COLORS.wrong }}>
                  오답 정리
                </div>
                {wrongs.map((w, i) => (
                  <div key={i} style={styles.wrongItem}>
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>{w.q}</div>
                    <div>
                      내 답: <span style={{ color: COLORS.wrong }}>{w.yourAnswer}</span> → 정답:{" "}
                      <span style={{ color: COLORS.correct, fontWeight: 600 }}>{w.correct}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button style={styles.retryBtn} onClick={handleRetry}>
              다시 풀기
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={styles.header}>
          <h1 style={styles.title}>4-1. 레지스터 전송과 마이크로 동작</h1>
          <p style={styles.subtitle}>단답형 퀴즈 · {total}문항</p>
        </div>

        <div style={styles.progressBar}>
          <div style={styles.progressFill(pct)} />
        </div>

        <div style={styles.scoreRow}>
          <span>
            문제 {current + 1} / {total}
          </span>
          <span>
            정답 {score}개
          </span>
        </div>

        <div style={styles.card}>
          <div style={styles.qNumber}>Q{current + 1}</div>
          <div style={styles.qText}>{problem.q}</div>

          <input
            style={{
              ...styles.input,
              ...(focused ? styles.inputFocused : {}),
              ...(answered
                ? { borderColor: isCorrect ? COLORS.correct : COLORS.wrong, background: "#fafafa" }
                : {}),
            }}
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={handleKeyDown}
            placeholder="답을 입력하세요"
            disabled={answered}
            autoFocus
          />

          {!answered ? (
            <button
              style={{
                ...styles.btnPrimary,
                ...(!userInput.trim() ? styles.btnDisabled : {}),
              }}
              onClick={handleSubmit}
              disabled={!userInput.trim()}
            >
              확인
            </button>
          ) : (
            <>
              <div style={styles.feedback(isCorrect)}>
                <div style={styles.feedbackTitle(isCorrect)}>
                  {isCorrect ? "정답입니다!" : "오답입니다"}
                </div>
                {!isCorrect && (
                  <div style={styles.correctAnswer}>
                    정답: {problem.answers[0]}
                  </div>
                )}
                <div style={styles.feedbackText}>{problem.explanation}</div>
              </div>
              <button style={styles.btnPrimary} onClick={handleNext}>
                {current + 1 >= total ? "결과 보기" : "다음"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
