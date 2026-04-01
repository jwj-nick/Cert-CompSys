import { useState, useCallback } from "react";

const problems = [
  {
    id: 1,
    q: "16진수 80H가 들어있는 8비트 레지스터에서 0, 2, 4번째 비트를 Set하려면 어떤 값을 OR 연산해야 하는가?",
    answers: ["15h", "15", "0x15", "00010101"],
    exp: "0,2,4번 비트 = 00010101(2) = 15H\n80H(10000000) OR 15H(00010101) = 95H(10010101)"
  },
  {
    id: 2,
    q: "두 데이터의 비교(Compare)를 위한 논리 연산은?",
    answers: ["xor", "배타적or", "배타적 or", "exclusive or", "exclusiveor"],
    exp: "XOR 연산으로 두 데이터가 같으면 0, 다르면 1이 출력됩니다."
  },
  {
    id: 3,
    q: "A=0011, B=1010일 때 Selective-Set 연산 결과는?",
    answers: ["1011"],
    exp: "Selective-Set은 A OR B 연산입니다.\n0011 OR 1010 = 1011"
  },
  {
    id: 4,
    q: "특정 비트를 반전시킬 때 사용하는 연산은?",
    answers: ["xor", "배타적or", "배타적 or", "exclusive or"],
    exp: "XOR 연산으로 특정 비트를 토글(반전)할 수 있습니다.\nA XOR 1 = A' (반전), A XOR 0 = A (유지)"
  },
  {
    id: 5,
    q: "제어 논리가 ROM에 마이크로프로그램으로 구성되어 있는 것은?",
    answers: ["펌웨어", "firmware"],
    exp: "펌웨어(Firmware)는 하드웨어와 소프트웨어의 중간 형태로\nROM에 저장된 마이크로프로그램입니다."
  },
  {
    id: 6,
    q: "프로그램 길이가 길어지지만 수행 속도가 빠르고,\n명령어 길이가 고정적이며 해독이 쉬운 방식은?",
    answers: ["risc"],
    exp: "RISC(Reduced Instruction Set Computer)\n- 단순한 명령어, 고정 길이\n- 레지스터 중심 연산, 파이프라인에 유리\n- 프로그램 길이↑, 실행 속도↑"
  },
  {
    id: 7,
    q: "명령어와 주소지정 방식이 복잡하고,\n고급 언어 알고리즘을 쉽게 표현할 수 있는 방식은?",
    answers: ["cisc"],
    exp: "CISC(Complex Instruction Set Computer)\n- 다양한 명령어, 가변 길이\n- 메모리 직접 접근 가능, 풍부한 기능\n- 설계/구현에 시간 소요"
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
    if (currentIdx + 1 >= total) { setFinished(true); return; }
    setCurrentIdx((i) => i + 1);
    setUserInput(""); setChecked(false); setIsCorrect(false);
  }, [currentIdx, total]);

  const handleRestart = useCallback(() => {
    setCurrentIdx(0); setUserInput(""); setChecked(false);
    setIsCorrect(false); setScore(0); setFinished(false);
  }, []);

  const handleKeyDown = useCallback((e) => {
    if (e.key === "Enter") { if (!checked) handleCheck(); else handleNext(); }
  }, [checked, handleCheck, handleNext]);

  const S = {
    container: { fontFamily: "'Pretendard','Noto Sans KR',sans-serif", background: "#f0f4f8", minHeight: "100vh", padding: "20px 16px", display: "flex", flexDirection: "column", alignItems: "center" },
    inner: { maxWidth: 560, width: "100%" },
    title: { fontSize: 20, fontWeight: 800, color: "#1e293b", textAlign: "center", marginBottom: 4 },
    subtitle: { fontSize: 13, color: "#64748b", textAlign: "center", marginBottom: 20 },
    progressBar: { width: "100%", height: 8, background: "#e2e8f0", borderRadius: 4, marginBottom: 6, overflow: "hidden" },
    progressFill: { height: "100%", background: "#2563eb", borderRadius: 4, transition: "width 0.3s ease" },
    progressText: { fontSize: 12, color: "#94a3b8", textAlign: "right", marginBottom: 16 },
    card: { background: "#fff", borderRadius: 12, padding: "24px 20px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", border: "1px solid #e2e8f0" },
    qLabel: { fontSize: 11, fontWeight: 700, color: "#2563eb", marginBottom: 8, letterSpacing: 1 },
    qText: { fontSize: 15, fontWeight: 600, color: "#1e293b", lineHeight: 1.6, marginBottom: 20, whiteSpace: "pre-line" },
    input: { width: "100%", padding: "12px 14px", fontSize: 15, border: "2px solid #e2e8f0", borderRadius: 8, outline: "none", boxSizing: "border-box" },
    btn: { marginTop: 12, width: "100%", padding: "12px 0", fontSize: 15, fontWeight: 700, color: "#fff", background: "#2563eb", border: "none", borderRadius: 8, cursor: "pointer" },
    btnDisabled: { background: "#94a3b8", cursor: "not-allowed" },
    badge: { display: "inline-block", padding: "4px 12px", borderRadius: 20, fontSize: 13, fontWeight: 700, marginTop: 12, marginBottom: 8 },
    correct: { background: "#dcfce7", color: "#16a34a" },
    wrong: { background: "#fee2e2", color: "#dc2626" },
    expPanel: { marginTop: 16, padding: "14px 16px", background: "#f8fafc", borderRadius: 8, border: "1px solid #e2e8f0" },
    expLabel: { fontSize: 11, fontWeight: 700, color: "#2563eb", marginBottom: 6 },
    expText: { fontSize: 13, color: "#475569", lineHeight: 1.6, whiteSpace: "pre-line" },
    answerText: { fontSize: 13, color: "#dc2626", fontWeight: 600, marginBottom: 6 },
    scoreCard: { background: "#fff", borderRadius: 12, padding: "32px 24px", boxShadow: "0 2px 12px rgba(0,0,0,0.07)", textAlign: "center", border: "1px solid #e2e8f0" },
    scoreNum: { fontSize: 48, fontWeight: 800, color: "#2563eb", marginBottom: 4 },
  };

  if (finished) {
    return (
      <div style={S.container}><div style={S.inner}>
        <div style={S.title}>4-5. 연산 프로세서의 설계 및 연산 알고리즘</div>
        <div style={{ ...S.subtitle, marginBottom: 24 }}>결과</div>
        <div style={S.scoreCard}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 8 }}>퀴즈 완료!</div>
          <div style={S.scoreNum}>{score}/{total}</div>
          <div style={{ fontSize: 14, color: "#64748b", marginBottom: 24 }}>{Math.round((score/total)*100)}% 정답률</div>
          <button style={{ ...S.btn, width: "auto", padding: "12px 32px" }} onClick={handleRestart}>다시 풀기</button>
        </div>
      </div></div>
    );
  }

  return (
    <div style={S.container}><div style={S.inner}>
      <div style={S.title}>4-5. 연산 프로세서의 설계 및 연산 알고리즘</div>
      <div style={S.subtitle}>단답형 퀴즈 ({total}문항)</div>
      <div style={S.progressBar}><div style={{ ...S.progressFill, width: `${progress}%` }} /></div>
      <div style={S.progressText}>{currentIdx + 1} / {total} ({score}점)</div>
      <div style={S.card}>
        <div style={S.qLabel}>문제 {problem.id}</div>
        <div style={S.qText}>{problem.q}</div>
        <input style={{ ...S.input, ...(checked ? (isCorrect ? { borderColor: "#16a34a" } : { borderColor: "#dc2626" }) : {}) }}
          type="text" value={userInput} onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={handleKeyDown} placeholder="정답을 입력하세요" disabled={checked} autoFocus />
        {!checked ? (
          <button style={{ ...S.btn, ...(!userInput.trim() ? S.btnDisabled : {}) }} onClick={handleCheck} disabled={!userInput.trim()}>확인</button>
        ) : (<>
          <div style={{ ...S.badge, ...(isCorrect ? S.correct : S.wrong) }}>{isCorrect ? "정답!" : "오답"}</div>
          {!isCorrect && <div style={S.answerText}>정답: {problem.answers[0]}</div>}
          <div style={S.expPanel}><div style={S.expLabel}>해설</div><div style={S.expText}>{problem.exp}</div></div>
          <button style={S.btn} onClick={handleNext}>{currentIdx + 1 >= total ? "결과 보기" : "다음 문제"}</button>
        </>)}
      </div>
    </div></div>
  );
}
