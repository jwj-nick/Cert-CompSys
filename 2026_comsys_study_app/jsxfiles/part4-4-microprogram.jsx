import { useState, useCallback } from "react";

const problems = [
  {
    id: 1,
    q: "CPU 클록이 100MHz일 때, 인출 사이클에 소요되는 시간은?\n(인출 사이클은 3개의 마이크로 명령어로 구성)",
    a: ["30ns", "30 ns", "30나노초"],
    display: "30ns",
    exp: "1클록 = 1/100MHz = 10ns\n3개 마이크로 명령어 × 10ns = 30ns"
  },
  {
    id: 2,
    q: "FETCH 단계:\nMAR←PC, MBR←M[MAR], PC←PC+( ), IR←MBR[OP]\n\n빈칸에 들어갈 값은?",
    a: ["1", "d"],
    display: "1 (또는 d)",
    exp: "PC는 다음 명령어를 가리키기 위해 1 증가\n(명령어 길이가 1워드인 경우)\nd는 명령어 길이를 의미하기도 함"
  },
  {
    id: 3,
    q: "ADD 명령어의 마이크로 오퍼레이션\nt0: MAR←MBR(addr)\nt1: MBR←M(MAR)\nt2: (?)\n\nt2에 들어갈 마이크로 오퍼레이션은?",
    a: ["AC←AC+MBR", "AC ← AC + MBR", "AC<-AC+MBR", "AC←AC+MBR"],
    display: "AC ← AC + MBR",
    exp: "ADD 명령은 누산기(AC)와 메모리 데이터(MBR)를\n더해 누산기에 저장하는 연산\n\nt0: MAR←MBR(addr)  → 주소 전달\nt1: MBR←M(MAR)     → 메모리 읽기\nt2: AC←AC+MBR      → 덧셈 실행"
  },
  {
    id: 4,
    q: "다음 마이크로 연산이 나타내는 명령어는?\n\nMAR←MBR(addr)\nMBR←M(MAR)\nAC←0\nAC←AC+MBR",
    a: ["LDA", "LOAD", "로드", "lda", "load"],
    display: "LDA (LOAD)",
    exp: "AC를 0으로 초기화한 후 메모리 값을 더하므로\nLOAD(LDA) 명령\n\n핵심: AC←0 후 AC←AC+MBR\n= AC에 메모리 값을 직접 적재하는 것과 동일"
  },
  {
    id: 5,
    q: "다음 마이크로 동작은 어떤 명령어를 나타내는가?\n\nMAR←MBR(ADDR)\nMBR←AC\nM(MAR)←MBR",
    a: ["STA", "STORE", "저장", "sta", "store"],
    display: "STA (STORE)",
    exp: "AC 값을 MBR을 통해 메모리에 저장하므로\nSTORE(STA) 명령\n\nMAR←MBR(ADDR)  → 저장할 주소 설정\nMBR←AC          → AC 값을 MBR에 복사\nM(MAR)←MBR     → MBR 값을 메모리에 기록"
  }
];

const PRIMARY = "#2563eb";
const GREEN = "#16a34a";
const RED = "#dc2626";

export default function App() {
  const [qi, setQi] = useState(0);
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [results, setResults] = useState([]);

  const normalize = useCallback((s) => {
    return s.replace(/\s+/g, "").toLowerCase()
      .replace(/←/g, "<-").replace(/→/g, "->")
      .replace(/\u00a0/g, "");
  }, []);

  const handleCheck = useCallback(() => {
    if (!input.trim() || checked) return;
    const p = problems[qi];
    const userNorm = normalize(input);
    const isCorrect = p.a.some(ans => normalize(ans) === userNorm);
    setCorrect(isCorrect);
    setChecked(true);
    if (isCorrect) setScore(s => s + 1);
    setResults(r => [...r, { q: p.q, correct: isCorrect, userAns: input, display: p.display }]);
  }, [input, checked, qi, normalize]);

  const handleNext = useCallback(() => {
    if (qi + 1 >= problems.length) {
      setDone(true);
      return;
    }
    setQi(qi + 1);
    setInput("");
    setChecked(false);
    setCorrect(null);
  }, [qi]);

  const handleRestart = useCallback(() => {
    setQi(0);
    setInput("");
    setChecked(false);
    setCorrect(null);
    setScore(0);
    setDone(false);
    setResults([]);
  }, []);

  const progress = done ? 100 : ((qi) / problems.length) * 100;

  // --- Result Screen ---
  if (done) {
    const pct = Math.round((score / problems.length) * 100);
    return (
      <div style={{ minHeight: "100vh", background: "#f0f4f8", padding: "20px 16px" }}>
        <div style={{ maxWidth: 600, margin: "0 auto" }}>
          {/* Progress bar full */}
          <div style={{ height: 6, background: "#e2e8f0", borderRadius: 3, marginBottom: 24 }}>
            <div style={{ height: "100%", background: PRIMARY, borderRadius: 3, width: "100%" }} />
          </div>

          <div style={{
            background: "#fff", borderRadius: 16, padding: "32px 24px",
            textAlign: "center", boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 20
          }}>
            <div style={{ fontSize: 48, fontWeight: 800, color: pct >= 80 ? GREEN : pct >= 60 ? PRIMARY : RED }}>
              {pct}%
            </div>
            <div style={{ fontSize: 15, color: "#64748b", marginTop: 4 }}>
              {problems.length}문제 중 {score}문제 정답
            </div>
          </div>

          {results.filter(r => !r.correct).length > 0 && (
            <div style={{
              background: "#fff", borderRadius: 12, padding: "16px 18px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.04)", marginBottom: 16
            }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: RED, marginBottom: 12 }}>오답 복습</div>
              {results.filter(r => !r.correct).map((r, i) => (
                <div key={i} style={{
                  padding: "10px 0", borderBottom: i < results.filter(x => !x.correct).length - 1 ? "1px solid #f1f5f9" : "none"
                }}>
                  <div style={{ fontSize: 13, color: "#334155", whiteSpace: "pre-wrap", marginBottom: 4, lineHeight: 1.6 }}>{r.q}</div>
                  <div style={{ fontSize: 12, color: RED }}>내 답: {r.userAns}</div>
                  <div style={{ fontSize: 12, color: GREEN }}>정답: {r.display}</div>
                </div>
              ))}
            </div>
          )}

          <button onClick={handleRestart} style={{
            width: "100%", padding: "14px", borderRadius: 10, border: "none",
            background: PRIMARY, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer"
          }}>다시 풀기</button>
        </div>
      </div>
    );
  }

  // --- Quiz Screen ---
  const p = problems[qi];

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4f8", padding: "20px 16px" }}>
      <div style={{ maxWidth: 600, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 16 }}>
          <h1 style={{ fontSize: 18, fontWeight: 800, color: "#1e293b", margin: "0 0 4px" }}>
            4-4. 마이크로 프로그램 제어구조 이해하기
          </h1>
          <p style={{ fontSize: 12, color: "#94a3b8", margin: 0 }}>
            컴퓨터시스템기사 · 단답형 {problems.length}문제
          </p>
        </div>

        {/* Progress */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
          <div style={{ flex: 1, height: 6, background: "#e2e8f0", borderRadius: 3 }}>
            <div style={{
              height: "100%", background: PRIMARY, borderRadius: 3,
              width: `${progress}%`, transition: "width 0.3s ease"
            }} />
          </div>
          <span style={{ fontSize: 13, color: "#64748b", fontWeight: 600, minWidth: 44, textAlign: "right" }}>
            {qi + 1}/{problems.length}
          </span>
        </div>

        {/* Score */}
        <div style={{
          display: "flex", justifyContent: "flex-end", marginBottom: 12
        }}>
          <span style={{
            fontSize: 12, color: PRIMARY, fontWeight: 700,
            background: "#eff6ff", padding: "4px 12px", borderRadius: 12
          }}>
            점수: {score}/{qi + (checked ? 1 : 0)}
          </span>
        </div>

        {/* Question Card */}
        <div style={{
          background: "#fff", borderRadius: 14, padding: "20px 18px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 16
        }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8, marginBottom: 14
          }}>
            <span style={{
              background: PRIMARY, color: "#fff", padding: "3px 12px",
              borderRadius: 12, fontSize: 12, fontWeight: 700
            }}>Q{p.id}</span>
          </div>

          <pre style={{
            background: "#f8fafc", padding: 16, borderRadius: 10,
            fontSize: 14, lineHeight: 1.8, whiteSpace: "pre-wrap",
            color: "#1e293b", border: "1px solid #e2e8f0", margin: 0,
            fontFamily: "'Noto Sans KR', sans-serif"
          }}>{p.q}</pre>
        </div>

        {/* Input + Button */}
        <div style={{
          background: "#fff", borderRadius: 14, padding: "16px 18px",
          boxShadow: "0 2px 12px rgba(0,0,0,0.06)", marginBottom: 16
        }}>
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="text"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => {
                if (e.key === "Enter") {
                  if (!checked) handleCheck();
                  else handleNext();
                }
              }}
              placeholder="답을 입력하세요"
              disabled={checked}
              style={{
                flex: 1, padding: "12px 14px", borderRadius: 10,
                border: correct === true ? `2px solid ${GREEN}`
                  : correct === false ? `2px solid ${RED}`
                  : "1px solid #d1d5db",
                fontSize: 15, fontFamily: "monospace",
                background: correct === true ? "#f0fdf4"
                  : correct === false ? "#fef2f2" : "#fff",
                outline: "none", color: "#1e293b"
              }}
            />
            {!checked ? (
              <button onClick={handleCheck} style={{
                padding: "12px 24px", borderRadius: 10, border: "none",
                background: PRIMARY, color: "#fff", fontWeight: 700,
                cursor: input.trim() ? "pointer" : "not-allowed",
                fontSize: 14, opacity: input.trim() ? 1 : 0.5
              }}>채점</button>
            ) : (
              <button onClick={handleNext} style={{
                padding: "12px 24px", borderRadius: 10, border: "none",
                background: PRIMARY, color: "#fff", fontWeight: 700,
                cursor: "pointer", fontSize: 14
              }}>{qi + 1 >= problems.length ? "결과" : "다음"}</button>
            )}
          </div>
        </div>

        {/* Result + Explanation */}
        {checked && (
          <div style={{
            background: "#fff", borderRadius: 14, padding: "16px 18px",
            boxShadow: "0 2px 12px rgba(0,0,0,0.06)"
          }}>
            <div style={{
              padding: "10px 14px", borderRadius: 10,
              background: correct ? "#f0fdf4" : "#fef2f2",
              marginBottom: 14
            }}>
              <span style={{ fontWeight: 700, fontSize: 14, color: correct ? GREEN : RED }}>
                {correct ? "✓ 정답!" : "✗ 오답"}
              </span>
              {!correct && (
                <div style={{ marginTop: 6, fontSize: 13, color: RED, fontWeight: 600 }}>
                  정답: {p.display}
                </div>
              )}
            </div>

            <pre style={{
              margin: 0, padding: 14, background: "#f8fafc", borderRadius: 10,
              fontSize: 13, color: "#334155", lineHeight: 1.8,
              whiteSpace: "pre-wrap", borderLeft: `4px solid ${PRIMARY}`,
              fontFamily: "'Noto Sans KR', monospace"
            }}>{p.exp}</pre>
          </div>
        )}

        {/* Footer */}
        <div style={{ textAlign: "center", padding: "24px 0 8px", color: "#94a3b8", fontSize: 11 }}>
          마이크로 프로그램 제어구조 · 컴퓨터시스템기사 · 2026
        </div>
      </div>
    </div>
  );
}
