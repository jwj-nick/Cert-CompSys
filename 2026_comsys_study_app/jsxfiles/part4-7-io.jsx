import { useState, useCallback } from "react";

const problems = [
  { id: 1, q: "별도의 DMA 제어기를 이용하여 CPU 개입 없이\n주기억장치와 입출력 모듈 간 데이터를 전송하는 방식은?", answers: ["dma", "직접 메모리 액세스", "direct memory access", "직접메모리액세스"], exp: "DMA(Direct Memory Access)\nCPU를 거치지 않고 메모리와 I/O 간 직접 데이터 전송합니다." },
  { id: 2, q: "I/O 프로세서에 의해 CPU 관여 없이\nI/O를 수행하는 방법은?", answers: ["채널", "channel", "i/o 채널", "i/o채널"], exp: "채널(I/O Channel)\n독립적인 I/O 프로세서로 CPU 부담을 줄입니다." },
  { id: 3, q: "CPU가 명령어 수행 사이를 이용하여\n하나의 데이터 워드를 전송하는 DMA 방식은?", answers: ["사이클 스틸링", "cycle stealing", "사이클스틸링"], exp: "Cycle Stealing\nCPU가 버스를 사용하지 않는 틈에 DMA가 버스를 빌려 사용합니다." },
  { id: 4, q: "DMA 데이터 전송 절차를 올바른 순서로 나열하시오.\nⓐ데이터 전송 ⓑ버스 사용 요구 ⓒ인터럽트 ⓓ버스 사용 허가", answers: ["ⓑⓓⓐⓒ", "b,d,a,c", "bdac", "ⓑ,ⓓ,ⓐ,ⓒ", "b d a c"], exp: "① Bus Request → ② Bus Grant → ③ Data Transfer → ④ Interrupt" },
  { id: 5, q: "하나의 채널에 복수의 입출력장치를\n시분할 공유하는 채널은?", answers: ["멀티플렉서 채널", "multiplexer channel", "멀티플렉서채널", "멀티플렉서"], exp: "멀티플렉서 채널(Multiplexer Channel)\n저속 장치 여러 개를 시분할로 동작시킵니다." },
  { id: 6, q: "예기치 않은 일이 발생했을 때\n제어 프로그램에 알려주는 것은?", answers: ["인터럽트", "interrupt"], exp: "인터럽트(Interrupt)\n비동기적 이벤트를 CPU에 알리는 메커니즘입니다." },
  { id: 7, q: "시스템 타이머에서 일정 시간 만료 시\n발생하는 인터럽트 종류는?", answers: ["외부 인터럽트", "external interrupt", "외부인터럽트"], exp: "외부 인터럽트\n타이머, 전원 이상 등 CPU 외부에서 발생하는 인터럽트입니다." },
  { id: 8, q: "외부 인터럽트 중 타이머에 의해\n발생하는 인터럽트는?", answers: ["타이머 인터럽트", "timer interrupt", "타이머인터럽트", "클록 인터럽트"], exp: "타이머 인터럽트\n일정 시간 간격으로 발생하여 시분할 처리에 사용됩니다." },
  { id: 9, q: "소프트웨어적 인터럽트 우선순위 처리 기법은?", answers: ["폴링", "polling"], exp: "폴링(Polling)\n소프트웨어로 인터럽트 플래그를 순차 검사하여 우선순위를 판별합니다." },
  { id: 10, q: "중재 동작이 끝날 때마다 모든 마스터 우선순위가\n한 단계씩 낮아지는 우선순위 방식은?", answers: ["회전 우선순위", "rotating priority", "라운드 로빈", "회전우선순위", "라운드로빈"], exp: "회전(Rotating) 우선순위\n공평한 버스 접근 기회를 제공합니다." },
  { id: 11, q: "인터럽트 발생 시 요청 신호 플래그를 검사하여\n가장 높은 우선순위의 인터럽트를 찾는 방식은?", answers: ["폴링", "polling", "소프트웨어 폴링", "소프트웨어폴링"], exp: "폴링(Polling)\n플래그를 순차적으로 검사하여 인터럽트 원인을 판별합니다." },
  { id: 12, q: "I/O 주변장치 인식을 위해 0과 1로\n특정 코드를 할당하는 방식은?", answers: ["벡터 인터럽트", "vectored interrupt", "벡터인터럽트"], exp: "벡터 인터럽트(Vectored Interrupt)\n각 장치에 고유 코드를 부여하여 빠르게 인식합니다." },
  { id: 13, q: "인터럽트 순위가 높은 장치부터 낮은 장치까지\n직렬 연결하여 우선순위를 판별하는 방식은?", answers: ["데이지 체인", "daisy chain", "데이지체인"], exp: "데이지 체인(Daisy Chain)\n하드웨어적 직렬 연결로 우선순위를 자동 판별합니다." }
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
        <div style={S.title}>4-7. 입출력 구조</div>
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
      <div style={S.title}>4-7. 입출력 구조</div>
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
