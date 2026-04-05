import { useState, useCallback } from "react";

const problems = [
  // 원문제 1 + 변형
  { id: 1, q: "이미 만들어진 제품을 역으로 추적하여 처음의 문서나 설계기법 등의 자료를 얻어내는\n소프트웨어 유지보수 방법은?", answers: ["역공학", "리버스 엔지니어링", "reverse engineering", "리버스엔지니어링"], exp: "역공학(Reverse Engineering)\n기존 시스템/제품을 분석하여 설계 정보, 사양, 문서 등을\n역으로 도출하는 기법입니다." },
  { id: 2, q: "[변형] 역공학의 반대 개념으로, 분석/설계 결과를 바탕으로\n실제 코드를 생성하는 과정을 무엇이라 하는가?", answers: ["순공학", "forward engineering", "정공학", "순방향 공학"], exp: "순공학(Forward Engineering)\n요구사항→설계→코드로 진행하는 일반적인 개발 과정" },

  // 원문제 2 + 변형
  { id: 3, q: "소프트웨어 테스트 기법 2가지 중,\n입력과 출력만을 고려하여 테스트하는 방법은?", answers: ["블랙박스 테스트", "블랙박스", "black box", "black box test", "black-box test"], exp: "블랙박스 테스트(Black-Box Test)\n내부 구조를 모르는 상태에서 입출력만으로 검증\n예: 동등분할, 경계값 분석, 원인-결과 그래프" },
  { id: 4, q: "소프트웨어 테스트 기법 중,\n내부 구조와 로직을 고려하여 테스트하는 방법은?", answers: ["화이트박스 테스트", "화이트박스", "white box", "white box test", "white-box test"], exp: "화이트박스 테스트(White-Box Test)\n프로그램 내부 경로/로직을 검증\n예: 문장 검증, 분기 검증, 경로 검증, 조건 검증" },

  // 원문제 3 + 변형
  { id: 5, q: "소프트웨어 테스트 순서를 올바르게 나열하시오:\n(보기) 시스템 테스팅, 인수 테스팅, 컴포넌트 테스팅, 통합 테스팅", answers: ["컴포넌트-통합-시스템-인수", "단위-통합-시스템-인수", "컴포넌트 통합 시스템 인수", "컴포넌트테스팅,통합테스팅,시스템테스팅,인수테스팅"], exp: "V-모델 테스트 순서:\n① 컴포넌트(단위) → ② 통합 → ③ 시스템 → ④ 인수\n작은 단위에서 큰 단위로 진행" },
  { id: 6, q: "[변형] 여러 모듈을 결합하여 모듈 간 인터페이스 오류를\n검증하는 테스트 단계는?", answers: ["통합 테스트", "통합테스트", "integration test", "통합 테스팅", "integration testing"], exp: "통합 테스트(Integration Test)\n단위 테스트 후 모듈 결합 시 인터페이스를 검증\nBig Bang, Top-Down, Bottom-Up, Sandwich 방식" },
  { id: 7, q: "[변형] 최종 사용자가 요구사항 충족 여부를\n확인하기 위해 수행하는 마지막 단계 테스트는?", answers: ["인수 테스트", "인수테스트", "acceptance test", "인수 테스팅", "acceptance testing"], exp: "인수 테스트(Acceptance Test)\n사용자 관점에서 요구사항 충족 여부 확인\n알파 테스트(개발자 환경), 베타 테스트(사용자 환경)" },

  // 원문제 4 + 변형
  { id: 8, q: "SPICE의 5개 범주 중\n'시스템과 소프트웨어 개발, 유지보수'가 속하는 범주는?", answers: ["공학", "engineering", "공학 프로세스"], exp: "SPICE 5개 범주:\n고객-공급자(Customer-Supplier), 공학(Engineering),\n지원(Support), 관리(Management), 조직(Organization)\n개발/유지보수는 '공학' 범주" },
  { id: 9, q: "[변형] SPICE 5대 범주 중 품질보증, 형상관리, 문서화가 속하는 범주는?", answers: ["지원", "support", "지원 프로세스"], exp: "지원(Support) 범주\n프로세스 수행을 뒷받침하는 활동들:\n품질보증, 형상관리, 문서화, 검증, 확인 등" },

  // 원문제 5 + 변형
  { id: 10, q: "재공학 유형 중,\n기존 소프트웨어의 명세서를 확인하고 동작을 이해하며\n재공학 대상을 선정하는 활동은?", answers: ["분석", "analysis"], exp: "분석(Analysis)\n재공학의 첫 단계로 기존 시스템을 파악하여\n대상을 선정하는 활동" },
  { id: 11, q: "재공학 유형 중, 기능을 변경하지 않고 소프트웨어 형태를\n다른 표현으로 변경하는 활동은?", answers: ["재구성", "restructuring", "재구조화"], exp: "재구성(Restructuring)\n기능 유지, 형태만 변경 (예: 비구조적→구조적 코드)\n같은 추상화 수준 내에서 표현 변경" },
  { id: 12, q: "재공학 유형 중, 기존 소프트웨어를 다른 운영체제나\n하드웨어 환경에서 사용하도록 변환하는 작업은?", answers: ["이식", "migration", "마이그레이션"], exp: "이식(Migration)\n플랫폼 간 이동. 예: Windows→Linux, 32bit→64bit" },
  { id: 13, q: "[변형] 재공학의 4가지 주요 활동을 순서대로 나열:\n(보기) 분석, 재구성, 이식, 역공학", answers: ["분석-역공학-재구성-이식", "분석 역공학 재구성 이식", "분석,역공학,재구성,이식"], exp: "재공학 4단계:\n분석(Analysis) → 역공학(Reverse Eng.)\n→ 재구성(Restructuring) → 이식(Migration)" },

  // 원문제 6 + 변형
  { id: 14, q: "입력 데이터의 영역을 유사한 도메인별로 유효값/무효값으로\n그룹핑하고 대푯값으로 테스트 케이스를 도출하는 검사 기법은?", answers: ["동등분할", "동등분할 테스트", "equivalence class testing", "equivalence partitioning", "동치분할", "동치 분할"], exp: "동등분할(Equivalence Partitioning)\n입력 영역을 유사한 그룹으로 나누고\n각 그룹의 대푯값만 테스트" },
  { id: 15, q: "[변형] 입력 데이터의 경계값을 사용하여\n테스트 케이스를 도출하는 기법은?", answers: ["경계값 분석", "경계값분석", "boundary value analysis", "경계값 분석 테스트"], exp: "경계값 분석(Boundary Value Analysis)\n입력 경계(최소, 최대, +1, -1)에서 오류가 자주 발생\n동등분할 보완 기법" },
  { id: 16, q: "[변형] 블랙박스 테스트 기법 중,\n입력 조건과 출력 결과의 인과관계를 분석하여\n테스트 케이스를 도출하는 기법은?", answers: ["원인-결과 그래프", "원인 결과 그래프", "cause-effect graph", "원인결과그래프"], exp: "원인-결과 그래프(Cause-Effect Graph)\n입력조건(원인)과 출력(결과)을 그래프로 표현하여\n테스트 케이스를 체계적으로 도출" },

  // 원문제 7 + 변형
  { id: 17, q: "개별 모듈을 시험하여 모듈이 정확하게 구현되었는지,\n예정한 기능이 제대로 수행되는지를 점검하는 테스트는?", answers: ["단위 테스트", "단위테스트", "unit test", "unit testing", "단위 테스팅"], exp: "단위 테스트(Unit Test)\n가장 작은 단위(함수/메서드/모듈) 검증\n개발자가 주로 수행, 화이트박스 기법 위주" },
  { id: 18, q: "[변형] 단위 테스트에서 아직 구현되지 않은 상위 모듈을\n대체하는 임시 모듈은?", answers: ["드라이버", "driver", "테스트 드라이버"], exp: "드라이버(Driver)\n상향식(Bottom-Up) 통합 테스트에서 사용\n하위 모듈을 호출하는 임시 상위 모듈 역할" },
  { id: 19, q: "[변형] 단위 테스트에서 아직 구현되지 않은 하위 모듈을\n대체하는 임시 모듈은?", answers: ["스텁", "stub", "테스트 스텁"], exp: "스텁(Stub)\n하향식(Top-Down) 통합 테스트에서 사용\n호출되는 하위 모듈 역할의 더미" },

  // 원문제 8 + 변형
  { id: 20, q: "소프트웨어 프로세스를 평가 및 개선하는 국제표준으로,\n고객-공급자/공학/지원/관리/조직의 5개 범주로 나뉘는 표준은?", answers: ["spice", "software process improvement and capability determination", "iso 15504", "iso/iec 15504"], exp: "SPICE (ISO/IEC 15504)\nSoftware Process Improvement and Capability dEtermination\n프로세스 성숙도를 6단계(0~5)로 평가" },
  { id: 21, q: "[변형] 미국 카네기멜론대 SEI에서 개발한\n소프트웨어 프로세스 성숙도 모델로 5단계로 평가하는 표준은?", answers: ["cmm", "capability maturity model", "cmmi"], exp: "CMM/CMMI (Capability Maturity Model Integration)\n1단계 초기 → 2관리 → 3정의 → 4정량적관리 → 5최적화\nSPICE와 유사한 목적, 미국 표준" },
  { id: 22, q: "[변형] CMMI의 5단계 중 1단계(가장 낮은 단계)는?", answers: ["초기", "initial", "초기 단계", "1단계"], exp: "CMMI 성숙도 5단계:\n1초기(Initial) → 2관리(Managed) → 3정의(Defined)\n→ 4정량적관리(Quantitatively Managed) → 5최적화(Optimizing)" }
];

const normalize = (s) => s.trim().toLowerCase().replace(/\s+/g, "").replace(/[()]/g, "");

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
        <div style={S.title}>소프트웨어 공학</div>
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
      <div style={S.title}>소프트웨어 공학</div>
      <div style={S.subtitle}>원문제 8 + 변형 14 = 총 {total}문항</div>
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
