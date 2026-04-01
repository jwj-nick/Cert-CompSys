import { useState, useCallback } from "react";

const problems = [
  { id: 1, q: "명령어 인출(Fetch)과 실행 단계(Execute)를\n겹쳐서 처리하는 방식의 구조는?", answers: ["파이프라인", "pipeline", "파이프라이닝", "pipelining"], exp: "파이프라인(Pipeline)\n명령어 처리 단계를 중첩하여 처리율(Throughput)을 향상시킵니다." },
  { id: 2, q: "4단계 파이프라인(IF,ID,OF,EX), 클록 주파수 1GHz일 때\n20개 명령어 실행 시간은?", answers: ["23ns", "23 ns", "23나노초", "23"], exp: "1클록 = 1/1GHz = 1ns\n첫 명령어 4클록 + 나머지 19개 × 1클록\n= 4 + 19 = 23클록 = 23ns" },
  { id: 3, q: "이전 명령어가 접근할 레지스터를 기다려야 하는\n데이터 의존성에 의해 발생하는 파이프라인 해저드는?", answers: ["데이터 해저드", "data hazard", "데이터해저드"], exp: "데이터 해저드(Data Hazard)\n명령어 간 데이터 의존성으로 파이프라인 지연이 발생합니다.\n(RAW, WAR, WAW)" },
  { id: 4, q: "4세그먼트 파이프라인: t1=60ns, t2=70ns, t3=100ns, t4=80ns, tr=10ns\n비파이프라인 대비 속도 향상은 약 몇 배? (소수점 둘째자리 반올림)", answers: ["2.8", "2.8배"], exp: "비파이프라인 = 60+70+100+80 = 310ns\n파이프라인 클록 = max(100) + 10 = 110ns\n속도향상 = 310/110 ≈ 2.8배" },
  { id: 5, q: "배열 프로세서를 동기화시켜 동일 종류의 계산을\n병렬 실행하는 구조로 벡터/행렬 계산에 사용되는 프로세서는?", answers: ["배열 프로세서", "array processor", "배열프로세서"], exp: "배열 프로세서(Array Processor)\n다수의 PE(Processing Element)를 동기화하여\n벡터/행렬 연산을 병렬 처리합니다." },
  { id: 6, q: "Flynn 분류 중 여러 프로세서가 각각 다른 명령어를 수행하나\n하나의 데이터 스트림을 가지는 형태는?", answers: ["misd"], exp: "MISD(Multiple Instruction Single Data)\n하나의 데이터에 여러 명령어 스트림 적용\n실제 구현은 거의 없는 이론적 분류입니다." },
  { id: 7, q: "Flynn 분류에서 하나의 명령어로\n여러 데이터를 동시에 처리하는 구조는?", answers: ["simd"], exp: "SIMD(Single Instruction Multiple Data)\n하나의 명령어가 여러 데이터에 동시 적용\nGPU, 벡터 프로세서가 대표적 예입니다." }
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
        <div style={S.title}>4-8. 병렬 컴퓨터 구조</div>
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
      <div style={S.title}>4-8. 병렬 컴퓨터 구조</div>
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
