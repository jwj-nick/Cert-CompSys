import { useState, useCallback } from "react";

const problems = [
  { id: 1, q: "사이클 타임이 750ns인 기억장치에서 이론적으로 초당 몇 개의 데이터를 불러낼 수 있는가?", answers: ["1333333", "약 1,333,333", "약1333333", "1,333,333"], exp: "1초/750ns = 10⁹/750 ≈ 1,333,333개" },
  { id: 2, q: "4×2 RAM을 이용하여 16×4 메모리를 구성하려면 필요한 RAM 수는?", answers: ["8", "8개"], exp: "주소 확장: 16/4=4배, 데이터 확장: 4/2=2배\n4×2 = 8개" },
  { id: 3, q: "256×8 RAM으로 4KB 메모리를 구성할 때 필요한 RAM 개수는?", answers: ["16", "16개"], exp: "4KB=4096바이트, 4096/256=16개 (데이터폭 동일 8비트)" },
  { id: 4, q: "64Kbyte 주소공간, 4Kbyte 기억공간, 1페이지=512byte일 때\n페이지 수와 블록 수는?", answers: ["128, 8", "페이지 128개, 블록 8개", "128,8", "128 8"], exp: "페이지 수 = 64K/512 = 128\n블록 수 = 4K/512 = 8" },
  { id: 5, q: "기억장치 용량이 1M워드, 1워드=32비트일 때\nPC, MAR, MBR의 비트 수는?", answers: ["20, 20, 32", "20,20,32", "pc=20, mar=20, mbr=32"], exp: "1M = 2²⁰이므로 PC=MAR=20비트(주소)\nMBR=32비트(데이터=1워드)" },
  { id: 6, q: "1024워드, 각 워드 16비트일 때 PC, MAR, MBR의 비트 수는?", answers: ["10, 10, 16", "10,10,16", "pc=10, mar=10, mbr=16"], exp: "1024 = 2¹⁰이므로 PC=MAR=10비트\nMBR=16비트" },
  { id: 7, q: "콘덴서에 전하를 충전하는 원리를 이용하고\n재충전(Refresh)이 필요한 메모리는?", answers: ["dram", "dynamic ram"], exp: "DRAM은 커패시터 충전 원리를 사용하며\n주기적으로 리프레시가 필요합니다." },
  { id: 8, q: "양면 2장 디스크, 실린더 8개, 트랙당 16섹터, 섹터당 512byte일 때 총 용량은?", answers: ["256kb", "256 kb", "262144", "262144byte"], exp: "면 수 = 2장×2면 = 4\n총 섹터 = 4×8×16 = 512\n512×512B = 262,144B = 256KB" },
  { id: 9, q: "SSD에서 하나의 셀에 3비트를 저장하는 방식은?", answers: ["tlc", "triple level cell"], exp: "SLC=1비트, MLC=2비트, TLC=3비트, QLC=4비트" },
  { id: 10, q: "CPU보다 느린 주기억장치 속도를 보완하기 위해\nCPU와 주기억장치 사이에 사용하는 기억장치는?", answers: ["캐시", "캐시 메모리", "캐시메모리", "cache", "cache memory"], exp: "캐시 메모리는 CPU와 주기억장치 사이의 속도 차이를 줄여줍니다." },
  { id: 11, q: "전체 액세스 횟수 50, 캐시 히트 횟수 45일 때 캐시 미스율은?", answers: ["10%", "0.1", "10"], exp: "미스율 = (50-45)/50 = 5/50 = 0.1 = 10%" },
  { id: 12, q: "주기억장치 블록이 지정된 하나의 캐시 라인으로만 적재되는 사상 기법은?", answers: ["직접 사상", "direct mapping", "직접 매핑", "직접사상", "직접매핑"], exp: "직접 사상(Direct Mapping)\n- 위치 고정 → 구현 간단\n- 적중률이 낮은 단점" },
  { id: 13, q: "쓰기(Write) 동작 시 캐시와 주기억장치를 동시에 갱신하는 방식은?", answers: ["write through", "라이트 스루", "즉시 쓰기", "writethrough", "라이트스루", "즉시쓰기", "write-through"], exp: "Write-Through\n- 일관성 유지 쉬움\n- 버스 트래픽 증가 단점" },
  { id: 14, q: "캐시 액세스 시간 11ns, 주기억장치 20ns, 적중률 90%일 때\n평균 액세스 시간은?", answers: ["11.9", "11.9ns"], exp: "평균 = 0.9×11 + 0.1×20 = 9.9 + 2.0 = 11.9ns" },
  { id: 15, q: "주소가 아니라 기억된 정보의 일부를 이용하여\n원하는 정보를 찾는 기억장치는?", answers: ["연관 기억장치", "cam", "content addressable memory", "연관기억장치", "연관 메모리", "연관메모리"], exp: "연관 기억장치(CAM, Content Addressable Memory)\n내용(content)으로 검색하는 메모리입니다." },
  { id: 16, q: "주기억장치 접근시간 200ns, 캐시 적중률 0.9, 평균 접근시간 29ns일 때\n캐시 접근시간은?", answers: ["10", "10ns"], exp: "29 = 0.9×Tc + 0.1×200\n29 = 0.9Tc + 20\n0.9Tc = 9\nTc = 10ns" },
  { id: 17, q: "기억장치 모듈을 여러 개 가지고\nm개 연속 명령어를 동시 Fetch하는 기억장치는?", answers: ["인터리빙 메모리", "메모리 인터리빙", "인터리빙", "interleaved memory", "memory interleaving"], exp: "메모리 인터리빙(Interleaved Memory)\n다수 모듈로 병렬 접근하여 대역폭을 향상시킵니다." },
  { id: 18, q: "주기억장치를 큰 용량의 보조기억장치처럼\n사용할 수 있게 하는 메모리 관리 기법은?", answers: ["가상 메모리", "가상메모리", "virtual memory"], exp: "가상 메모리(Virtual Memory)\n주소 공간 확대가 목적이며 주기억장치 확장 효과를 제공합니다." },
  { id: 19, q: "20비트 논리주소: 세그먼트 4비트, 페이지 8비트, 워드 8비트일 때\n한 세그먼트의 최대 크기는?", answers: ["64kb", "65536", "64 kb", "65536byte"], exp: "세그먼트 내 = 페이지(8bit) + 워드(8bit) = 16비트\n2¹⁶ = 65,536B = 64KB" },
  { id: 20, q: "연속된 데이터를 기억장치 모듈에\n순차적으로 번갈아 처리하는 방식은?", answers: ["메모리 인터리빙", "memory interleaving", "인터리빙", "메모리인터리빙"], exp: "메모리 인터리빙\n모듈별 교차 배치로 동시 접근이 가능합니다." }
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
        <div style={S.title}>4-6. 메모리구조 이해하기</div>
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
      <div style={S.title}>4-6. 메모리구조 이해하기</div>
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
