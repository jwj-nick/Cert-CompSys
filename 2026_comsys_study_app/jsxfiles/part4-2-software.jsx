import { useState, useCallback } from "react";

const problems = [
  {
    id: 1,
    q: "고수준 언어로 작성된 프로그램을 기계어로 번역하기 위한 프로그램은?",
    answers: ["컴파일러", "compiler"],
    exp: "컴파일러는 고급 언어 전체를 기계어로 번역하는 프로그램입니다."
  },
  {
    id: 2,
    q: "기계어 프로그램의 상대 번지를 절대 번지로 바꾸고 여러 프로그램을 연결하여 실행 가능 상태로 만드는 프로그램은?",
    answers: ["로더", "loader"],
    exp: "로더는 링킹+로딩을 수행하여 실행 가능 상태로 만듭니다."
  },
  {
    id: 3,
    q: "소스프로그램의 번역이 이루어지는 컴퓨터와 번역된 기계어가 이용되는 컴퓨터가 서로 다른 기종일 때 사용하는 번역기는?",
    answers: ["크로스 컴파일러", "cross compiler", "크로스컴파일러"],
    exp: "크로스 컴파일러는 다른 플랫폼용 코드를 생성하는 컴파일러입니다."
  },
  {
    id: 4,
    q: "어셈블리어에서 기계어와 1대 1의 대응 관계가 있는 코드는?",
    answers: ["니모닉 코드", "mnemonic code", "니모닉", "니모닉코드"],
    exp: "니모닉 코드는 기계어 명령을 기억하기 쉬운 기호로 표현한 것입니다. (ADD, MOV 등)"
  },
  {
    id: 5,
    q: "프로그램 개발 단계 중 시스템의 오류(버그)를 찾아내고 수정하는 작업은?",
    answers: ["디버깅", "debugging"],
    exp: "디버깅은 프로그램의 오류를 찾아 수정하는 과정입니다."
  },
  {
    id: 6,
    q: "BASIC과 같이 고급 언어를 한 단계씩 기계어로 해석하여 실행하는 언어처리 프로그램은?",
    answers: ["인터프리터", "interpreter"],
    exp: "인터프리터는 소스코드를 한 줄씩 해석하여 즉시 실행합니다."
  },
  {
    id: 7,
    q: "사용자가 작성한 프로그램을 실행하면서 에러를 검출할 때 사용되는 시스템 소프트웨어는?",
    answers: ["디버거", "debugger"],
    exp: "디버거는 프로그램 실행 중 에러를 검출하고 추적하는 도구입니다."
  }
];

const normalize = (s) => s.trim().toLowerCase().replace(/\s+/g, "");

export default function App() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userInput, setUserInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const total = problems.length;
  const problem = problems[currentIdx];
  const progress = ((currentIdx + (checked ? 1 : 0)) / total) * 100;

  const handleCheck = useCallback(() => {
    if (!userInput.trim() || checked) return;
    const userNorm = normalize(userInput);
    const correct = problem.answers.some((ans) => normalize(ans) === userNorm);
    setIsCorrect(correct);
    setChecked(true);
    if (correct) setScore((s) => s + 1);
  }, [userInput, checked, problem]);

  const handleNext = useCallback(() => {
    if (currentIdx + 1 >= total) {
      setFinished(true);
      return;
    }
    setCurrentIdx((i) => i + 1);
    setUserInput("");
    setChecked(false);
    setIsCorrect(false);
  }, [currentIdx, total]);

  const handleRestart = useCallback(() => {
    setCurrentIdx(0);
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

  const styles = {
    container: {
      fontFamily: "'Pretendard', 'Noto Sans KR', sans-serif",
      background: "#f0f4f8",
      minHeight: "100vh",
      padding: "20px 16px",
      display: "flex",
      flexDirection: "column",
      alignItems: "center"
    },
    inner: {
      maxWidth: 560,
      width: "100%"
    },
    title: {
      fontSize: 20,
      fontWeight: 800,
      color: "#1e293b",
      textAlign: "center",
      marginBottom: 4
    },
    subtitle: {
      fontSize: 13,
      color: "#64748b",
      textAlign: "center",
      marginBottom: 20
    },
    progressBar: {
      width: "100%",
      height: 8,
      background: "#e2e8f0",
      borderRadius: 4,
      marginBottom: 6,
      overflow: "hidden"
    },
    progressFill: {
      height: "100%",
      background: "#2563eb",
      borderRadius: 4,
      transition: "width 0.3s ease"
    },
    progressText: {
      fontSize: 12,
      color: "#94a3b8",
      textAlign: "right",
      marginBottom: 16
    },
    card: {
      background: "#fff",
      borderRadius: 12,
      padding: "24px 20px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
      border: "1px solid #e2e8f0"
    },
    qLabel: {
      fontSize: 11,
      fontWeight: 700,
      color: "#2563eb",
      marginBottom: 8,
      letterSpacing: 1
    },
    qText: {
      fontSize: 15,
      fontWeight: 600,
      color: "#1e293b",
      lineHeight: 1.6,
      marginBottom: 20
    },
    input: {
      width: "100%",
      padding: "12px 14px",
      fontSize: 15,
      border: "2px solid #e2e8f0",
      borderRadius: 8,
      outline: "none",
      boxSizing: "border-box",
      transition: "border-color 0.2s"
    },
    inputCorrect: {
      borderColor: "#16a34a"
    },
    inputWrong: {
      borderColor: "#dc2626"
    },
    checkBtn: {
      marginTop: 12,
      width: "100%",
      padding: "12px 0",
      fontSize: 15,
      fontWeight: 700,
      color: "#fff",
      background: "#2563eb",
      border: "none",
      borderRadius: 8,
      cursor: "pointer",
      transition: "background 0.2s"
    },
    checkBtnDisabled: {
      background: "#94a3b8",
      cursor: "not-allowed"
    },
    nextBtn: {
      marginTop: 12,
      width: "100%",
      padding: "12px 0",
      fontSize: 15,
      fontWeight: 700,
      color: "#fff",
      background: "#2563eb",
      border: "none",
      borderRadius: 8,
      cursor: "pointer"
    },
    resultBadge: {
      display: "inline-block",
      padding: "4px 12px",
      borderRadius: 20,
      fontSize: 13,
      fontWeight: 700,
      marginTop: 12,
      marginBottom: 8
    },
    correctBadge: {
      background: "#dcfce7",
      color: "#16a34a"
    },
    wrongBadge: {
      background: "#fee2e2",
      color: "#dc2626"
    },
    expPanel: {
      marginTop: 16,
      padding: "14px 16px",
      background: "#f8fafc",
      borderRadius: 8,
      border: "1px solid #e2e8f0"
    },
    expLabel: {
      fontSize: 11,
      fontWeight: 700,
      color: "#2563eb",
      marginBottom: 6
    },
    expText: {
      fontSize: 13,
      color: "#475569",
      lineHeight: 1.6,
      whiteSpace: "pre-line"
    },
    answerText: {
      fontSize: 13,
      color: "#dc2626",
      fontWeight: 600,
      marginBottom: 6
    },
    scoreCard: {
      background: "#fff",
      borderRadius: 12,
      padding: "32px 24px",
      boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
      textAlign: "center",
      border: "1px solid #e2e8f0"
    },
    scoreTitle: {
      fontSize: 18,
      fontWeight: 800,
      color: "#1e293b",
      marginBottom: 8
    },
    scoreNum: {
      fontSize: 48,
      fontWeight: 800,
      color: "#2563eb",
      marginBottom: 4
    },
    scoreSub: {
      fontSize: 14,
      color: "#64748b",
      marginBottom: 24
    },
    restartBtn: {
      padding: "12px 32px",
      fontSize: 15,
      fontWeight: 700,
      color: "#fff",
      background: "#2563eb",
      border: "none",
      borderRadius: 8,
      cursor: "pointer"
    }
  };

  if (finished) {
    const pct = Math.round((score / total) * 100);
    return (
      <div style={styles.container}>
        <div style={styles.inner}>
          <div style={styles.title}>4-2. 소프트웨어 이해와 구현</div>
          <div style={{ ...styles.subtitle, marginBottom: 24 }}>결과</div>
          <div style={styles.scoreCard}>
            <div style={styles.scoreTitle}>퀴즈 완료!</div>
            <div style={styles.scoreNum}>
              {score}/{total}
            </div>
            <div style={styles.scoreSub}>{pct}% 정답률</div>
            <button style={styles.restartBtn} onClick={handleRestart}>
              다시 풀기
            </button>
          </div>
        </div>
      </div>
    );
  }

  const inputStyle = {
    ...styles.input,
    ...(checked ? (isCorrect ? styles.inputCorrect : styles.inputWrong) : {})
  };

  return (
    <div style={styles.container}>
      <div style={styles.inner}>
        <div style={styles.title}>4-2. 소프트웨어 이해와 구현</div>
        <div style={styles.subtitle}>단답형 퀴즈 ({total}문항)</div>

        {/* Progress bar */}
        <div style={styles.progressBar}>
          <div
            style={{ ...styles.progressFill, width: `${progress}%` }}
          />
        </div>
        <div style={styles.progressText}>
          {currentIdx + 1} / {total} ({score}점)
        </div>

        {/* Card */}
        <div style={styles.card}>
          <div style={styles.qLabel}>문제 {problem.id}</div>
          <div style={styles.qText}>{problem.q}</div>

          <input
            style={inputStyle}
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="정답을 입력하세요"
            disabled={checked}
            autoFocus
          />

          {!checked ? (
            <button
              style={{
                ...styles.checkBtn,
                ...(!userInput.trim() ? styles.checkBtnDisabled : {})
              }}
              onClick={handleCheck}
              disabled={!userInput.trim()}
            >
              확인
            </button>
          ) : (
            <>
              <div
                style={{
                  ...styles.resultBadge,
                  ...(isCorrect ? styles.correctBadge : styles.wrongBadge)
                }}
              >
                {isCorrect ? "정답!" : "오답"}
              </div>

              {!isCorrect && (
                <div style={styles.answerText}>
                  정답: {problem.answers[0]}
                </div>
              )}

              <div style={styles.expPanel}>
                <div style={styles.expLabel}>해설</div>
                <div style={styles.expText}>{problem.exp}</div>
              </div>

              <button style={styles.nextBtn} onClick={handleNext}>
                {currentIdx + 1 >= total ? "결과 보기" : "다음 문제"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
