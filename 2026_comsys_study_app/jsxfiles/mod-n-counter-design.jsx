import { useState, useMemo } from "react";

// Generate MOD-16 waveform data using half-clock units
function generateWaveform(modN) {
  const numCounts = 17;
  const halfUnits = numCounts * 2;
  const vals = { count: [], q1: [], q2: [], q4: [], q8: [] };
  
  let q1 = 0, q2 = 0, q4 = 0, q8 = 0;
  let prevCount = 0, prevQ1 = 0, prevQ2 = 0, prevQ4 = 0;

  for (let h = 0; h < halfUnits; h++) {
    const countVal = h % 2 === 0 ? 1 : 0;

    if (h > 0) {
      const countFell = prevCount === 1 && countVal === 0;
      if (countFell) q1 = 1 - q1;
      const q1Fell = prevQ1 === 1 && q1 === 0;
      if (q1Fell) q2 = 1 - q2;
      const q2Fell = prevQ2 === 1 && q2 === 0;
      if (q2Fell) q4 = 1 - q4;
      const q4Fell = prevQ4 === 1 && q4 === 0;
      if (q4Fell) q8 = 1 - q8;
    }

    vals.count.push(countVal);
    vals.q1.push(q1);
    vals.q2.push(q2);
    vals.q4.push(q4);
    vals.q8.push(q8);
    prevCount = countVal;
    prevQ1 = q1;
    prevQ2 = q2;
    prevQ4 = q4;
  }
  return { vals, halfUnits, numCounts };
}

function Waveform({ modN, highlightCount, setHighlightCount, showProblem }) {
  const { vals, halfUnits, numCounts } = useMemo(() => generateWaveform(modN), [modN]);

  const HW = 30;
  const totalW = halfUnits * HW;
  const sigH = 36;
  const gap = 16;
  const labelW = 56;
  const padL = labelW + 8;
  const padTop = 24;

  const signals = [
    { name: "Count", key: "count", color: "#E65100" },
    { name: "Q1", key: "q1", color: "#1565C0" },
    { name: "Q2", key: "q2", color: "#2E7D32" },
    { name: "Q4", key: "q4", color: "#6A1B9A" },
    { name: "Q8", key: "q8", color: "#C62828" },
  ];

  const svgW = padL + totalW + 16;
  const svgH = padTop + signals.length * (sigH + gap) + 70;

  const getBit = (v, b) => (v >> b) & 1;

  const drawSignal = (sig, sigIdx) => {
    const y0 = padTop + sigIdx * (sigH + gap);
    const yHigh = y0;
    const yLow = y0 + sigH;
    const data = vals[sig.key];
    const els = [];

    els.push(
      <text key={`l-${sigIdx}`} x={labelW - 4} y={y0 + sigH / 2 + 5}
        textAnchor="end" fontSize="13" fontWeight="700"
        fill={sig.color} fontFamily="monospace">{sig.name}</text>
    );

    for (let h = 0; h < halfUnits; h++) {
      const x = padL + h * HW;
      const val = data[h];
      const yVal = val ? yHigh : yLow;

      if (h > 0 && data[h] !== data[h - 1]) {
        const yPrev = data[h - 1] ? yHigh : yLow;
        els.push(
          <line key={`t-${sigIdx}-${h}`} x1={x} y1={yPrev} x2={x} y2={yVal}
            stroke={sig.color} strokeWidth="2" />
        );
        if (sig.key !== "count" && data[h - 1] === 1 && data[h] === 0) {
          els.push(
            <polygon key={`a-${sigIdx}-${h}`}
              points={`${x},${yLow + 4} ${x - 4},${yLow - 3} ${x + 4},${yLow - 3}`}
              fill={sig.color} opacity="0.5" />
          );
        }
      }
      if (h < halfUnits - 1) {
        els.push(
          <line key={`h-${sigIdx}-${h}`} x1={x} y1={yVal} x2={x + HW} y2={yVal}
            stroke={sig.color} strokeWidth="2" />
        );
      }
    }
    return els;
  };

  const drawLabels = () => {
    const els = [];
    const yBase = padTop + signals.length * (sigH + gap) + 6;
    const criticalCount = modN - 1;
    const problemCount = modN;

    for (let c = 0; c < numCounts; c++) {
      const xCenter = padL + c * 2 * HW + HW;
      const hIdx = c * 2 + 1;
      if (hIdx >= halfUnits) continue;
      const qVal = vals.q8[hIdx] * 8 + vals.q4[hIdx] * 4 + vals.q2[hIdx] * 2 + vals.q1[hIdx];
      const bits = `${vals.q8[hIdx]}${vals.q4[hIdx]}${vals.q2[hIdx]}${vals.q1[hIdx]}`;

      const isCritical = qVal === criticalCount;
      const isProblem = qVal === problemCount && modN < 16;
      const isOutOfRange = modN < 16 && qVal >= modN;

      let bgColor = "transparent";
      let borderColor = "transparent";
      let textColor = "#333";

      if (isCritical) { bgColor = "#FFF8E1"; borderColor = "#FFB300"; textColor = "#E65100"; }
      else if (isProblem) { bgColor = "#FFEBEE"; borderColor = "#C62828"; textColor = "#C62828"; }
      else if (isOutOfRange) { textColor = "#ccc"; }

      els.push(
        <g key={`cl-${c}`}
          onMouseEnter={() => setHighlightCount(c)}
          onMouseLeave={() => setHighlightCount(null)}
          style={{ cursor: "pointer" }}>
          {highlightCount === c && (
            <rect x={padL + c * 2 * HW} y={padTop - 5}
              width={HW * 2} height={signals.length * (sigH + gap) - gap + 10}
              fill="#FFB300" opacity="0.08" rx="2" />
          )}
          <rect x={xCenter - 16} y={yBase - 8} width={32} height={34} rx="4"
            fill={bgColor} stroke={borderColor} strokeWidth="1.5" />
          <text x={xCenter} y={yBase + 5} textAnchor="middle"
            fontSize="13" fontWeight="700" fill={textColor} fontFamily="monospace">
            {qVal}
          </text>
          <text x={xCenter} y={yBase + 18} textAnchor="middle"
            fontSize="8" fill={isOutOfRange && !isCritical && !isProblem ? "#ddd" : "#999"} fontFamily="monospace">
            {bits}
          </text>
        </g>
      );
    }
    return els;
  };

  const drawEdgeLines = () => {
    const els = [];
    for (let c = 0; c < numCounts; c++) {
      const h = c * 2 + 1;
      if (h >= halfUnits) continue;
      const x = padL + h * HW;
      els.push(
        <line key={`fe-${c}`} x1={x} y1={padTop - 5}
          x2={x} y2={padTop + signals.length * (sigH + gap) - gap}
          stroke="#E65100" strokeWidth="0.5" strokeDasharray="2,6" opacity="0.2" />
      );
    }
    return els;
  };

  return (
    <div style={{ overflowX: "auto" }}>
      <svg width={svgW} height={svgH} viewBox={`0 0 ${svgW} ${svgH}`}
        style={{ display: "block" }}>
        {drawEdgeLines()}
        {signals.map((sig, idx) => drawSignal(sig, idx))}
        {drawLabels()}
      </svg>
    </div>
  );
}

const modProblems = {
  10: {
    title: "MOD-10 (BCD 카운터)",
    target: "0~9 카운트, 9 다음 0으로",
    transition: "9(1001) → 0(0000)",
    blocked: "10(1010)이 나타나면 안 됨",
    questions: [
      {
        id: "q2j",
        q: "Q2의 J는 어떻게 해야 할까요?",
        hint: "9→10 전이에서 Q2가 토글되면 안 됩니다. Q8=1인 동안만 차단하면...",
        answer: "Q̄8 (Q8의 보수)",
        explanation: "0~7(Q8=0): Q̄8=1 → J=1,K=1 → 정상 토글\n8~9(Q8=1): Q̄8=0 → J=0,K=1 → Q2 리셋/유지\n\n이렇게 하면 9에서 Q1↓가 발생해도 Q2가 토글되지 않음"
      },
      {
        id: "q8cp",
        q: "Q8의 CP(클럭)는 어디서 와야 할까요?",
        hint: "MOD-16에서 Q8의 CP=Q4. 하지만 0~9 범위에서 Q4↓는 7→8 한 번뿐. 9→0에서 Q8을 리셋시킬 클럭이 없습니다.",
        answer: "Q1",
        explanation: "Q1↓는 카운트 1,3,5,7,9에서 발생 → 충분한 엣지\n7→8: Q1↓ + J 조건 → Q8 셋\n9→0: Q1↓ + J 조건 → Q8 리셋\nQ4를 CP로 쓰면 9→0 전이에서 Q8을 건드릴 수 없음"
      },
      {
        id: "q8j",
        q: "Q8의 J는 어떻게 해야 할까요?",
        hint: "Q8이 셋(0→1)되어야 하는 순간은 7→8뿐. Q1↓가 CP이므로, Q1↓가 발생하는 모든 순간(1,3,5,7,9) 중 7에서만 J=1이면...",
        answer: "Q2 · Q4 (AND)",
        explanation: "Q1↓ 발생 시점의 Q2,Q4 값:\n카운트 1(0001): Q2=0,Q4=0 → J=0 ✓\n카운트 3(0011): Q2=1,Q4=0 → J=0 ✓\n카운트 5(0101): Q2=0,Q4=1 → J=0 ✓\n카운트 7(0111): Q2=1,Q4=1 → J=1 ✓ (셋!)\n카운트 9(1001): Q2=0,Q4=0 → J=0 ✓ (K=1이므로 리셋)"
      }
    ],
    summary: {
      ff0: { cp: "Count", j: "1", k: "1" },
      ff1: { cp: "Q1↓", j: "Q̄8", k: "1" },
      ff2: { cp: "Q2↓", j: "1", k: "1" },
      ff3: { cp: "Q1↓", j: "Q2·Q4", k: "1" },
    }
  },
  12: {
    title: "MOD-12 카운터",
    target: "0~11 카운트, 11 다음 0으로",
    transition: "11(1011) → 0(0000)",
    blocked: "12(1100)이 나타나면 안 됨",
    questions: [
      {
        id: "q4j",
        q: "Q4의 J는 어떻게 해야 할까요?",
        hint: "12=1100. 11→12 전이에서 Q4가 토글되면 안 됩니다. Q8=1인 동안만 차단...",
        answer: "Q̄8 (Q8의 보수)",
        explanation: "0~7(Q8=0): Q̄8=1 → 정상 토글\n8~11(Q8=1): Q̄8=0 → Q4 토글 차단\n\n11(1011)에서 Q2↓→Q4 토글 시도 → J=0으로 차단 → 12 방지"
      },
      {
        id: "q8cp_12",
        q: "Q8의 CP는?",
        hint: "Q4↓는 0~11 범위에서 7→8 한 번. 11→0에서 Q8 리셋 불가.",
        answer: "Q2",
        explanation: "Q2↓는 카운트 3,7,11에서 발생\n7→8: Q2↓ + J 조건 → Q8 셋\n11→0: Q2↓ + J 조건 → Q8 리셋"
      },
      {
        id: "q8j_12",
        q: "Q8의 J는?",
        hint: "Q2↓가 발생하는 순간(3,7,11) 중 7에서만 Q8을 셋해야...",
        answer: "Q4",
        explanation: "Q2↓ 시점의 Q4 값:\n카운트 3(0011): Q4=0 → J=0 ✓\n카운트 7(0111): Q4=1 → J=1 ✓ (셋!)\n카운트 11(1011): Q4=0 → J=0 ✓ (K=1이므로 리셋)"
      }
    ],
    summary: {
      ff0: { cp: "Count", j: "1", k: "1" },
      ff1: { cp: "Q1↓", j: "1", k: "1" },
      ff2: { cp: "Q2↓", j: "Q̄8", k: "1" },
      ff3: { cp: "Q2↓", j: "Q4", k: "1" },
    }
  }
};

function QuestionCard({ question, revealed, onReveal }) {
  const [showHint, setShowHint] = useState(false);

  return (
    <div style={{
      background: "#fff",
      borderRadius: "10px",
      marginBottom: "10px",
      border: revealed ? "2px solid #2E7D32" : "1px solid #e0e0e0",
      overflow: "hidden"
    }}>
      <div style={{
        padding: "12px 14px",
        background: revealed ? "#E8F5E9" : "#fafafa",
        borderBottom: "1px solid #eee"
      }}>
        <div style={{ fontSize: "14px", fontWeight: 600, color: "#333" }}>{question.q}</div>
      </div>
      <div style={{ padding: "12px 14px" }}>
        {!revealed && (
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button onClick={() => setShowHint(!showHint)} style={{
              padding: "6px 14px", borderRadius: "6px", border: "1px solid #ddd",
              background: showHint ? "#FFF8E1" : "#fafafa", cursor: "pointer",
              fontSize: "12px", color: "#555"
            }}>💡 힌트 {showHint ? "닫기" : "보기"}</button>
            <button onClick={onReveal} style={{
              padding: "6px 14px", borderRadius: "6px", border: "none",
              background: "#1565C0", color: "#fff", cursor: "pointer",
              fontSize: "12px", fontWeight: 600
            }}>정답 확인</button>
          </div>
        )}
        
        {showHint && !revealed && (
          <div style={{
            marginTop: "8px", padding: "10px", background: "#FFF8E1",
            borderRadius: "6px", fontSize: "12px", color: "#5D4037",
            borderLeft: "3px solid #FFB300", lineHeight: "1.6"
          }}>{question.hint}</div>
        )}

        {revealed && (
          <div>
            <div style={{
              padding: "10px 14px", background: "#E8F5E9", borderRadius: "8px",
              marginBottom: "8px"
            }}>
              <span style={{ fontSize: "12px", color: "#666" }}>정답: </span>
              <span style={{ fontSize: "16px", fontWeight: 700, color: "#1B5E20", fontFamily: "monospace" }}>
                {question.answer}
              </span>
            </div>
            <pre style={{
              padding: "10px", background: "#f5f5f5", borderRadius: "6px",
              fontSize: "12px", color: "#333", lineHeight: "1.7",
              whiteSpace: "pre-wrap", fontFamily: "monospace", margin: 0
            }}>{question.explanation}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [selectedMod, setSelectedMod] = useState(10);
  const [highlightCount, setHighlightCount] = useState(null);
  const [revealed, setRevealed] = useState({});
  const [showSummary, setShowSummary] = useState(false);

  const problem = modProblems[selectedMod];

  const revealQuestion = (qId) => {
    setRevealed(prev => ({ ...prev, [qId]: true }));
  };

  const resetAll = () => {
    setRevealed({});
    setShowSummary(false);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1117 0%, #161b22 100%)",
      padding: "20px 12px"
    }}>
      <div style={{ maxWidth: "960px", margin: "0 auto" }}>
        <div style={{
          textAlign: "center", marginBottom: "20px", padding: "20px 16px",
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
          borderRadius: "16px", border: "1px solid #30363d"
        }}>
          <h1 style={{ color: "#e6edf3", fontSize: "20px", fontWeight: 700, margin: 0 }}>
            비동기 MOD-N 카운터 설계 연습
          </h1>
          <p style={{ color: "#8b949e", fontSize: "13px", margin: "8px 0 0" }}>
            MOD-16 파형 → 변형 포인트 찾기 → J/CP 결정
          </p>
        </div>

        {/* MOD selector */}
        <div style={{
          display: "flex", gap: "8px", marginBottom: "16px", padding: "10px 14px",
          background: "#161b22", borderRadius: "10px", border: "1px solid #30363d"
        }}>
          <span style={{ color: "#8b949e", fontSize: "13px", alignSelf: "center" }}>문제 선택:</span>
          {Object.keys(modProblems).map(mod => (
            <button key={mod} onClick={() => { setSelectedMod(Number(mod)); resetAll(); }}
              style={{
                padding: "8px 18px", borderRadius: "8px",
                border: selectedMod === Number(mod) ? "2px solid #FFB300" : "1px solid #30363d",
                background: selectedMod === Number(mod) ? "#FFB30018" : "transparent",
                color: selectedMod === Number(mod) ? "#FFB300" : "#8b949e",
                cursor: "pointer", fontSize: "14px",
                fontWeight: selectedMod === Number(mod) ? 700 : 400
              }}>MOD-{mod}</button>
          ))}
        </div>

        {/* Problem info */}
        <div style={{
          padding: "14px", background: "#161b22", borderRadius: "10px",
          marginBottom: "16px", border: "1px solid #30363d",
          fontSize: "13px", color: "#8b949e", lineHeight: "1.8"
        }}>
          <div style={{ fontSize: "15px", fontWeight: 700, color: "#e6edf3", marginBottom: "6px" }}>
            {problem.title}
          </div>
          <div>목표: <strong style={{ color: "#58a6ff" }}>{problem.target}</strong></div>
          <div>핵심 전이: <strong style={{ color: "#FFB300" }}>{problem.transition}</strong></div>
          <div>차단: <strong style={{ color: "#f85149" }}>{problem.blocked}</strong></div>
        </div>

        {/* Waveform */}
        <div style={{
          background: "#fff", borderRadius: "12px", padding: "12px 8px",
          marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
        }}>
          <div style={{ fontSize: "12px", color: "#888", padding: "0 8px 8px", lineHeight: "1.6" }}>
            MOD-16 기준 파형 · <span style={{ color: "#FFB300" }}>노란 박스</span> = 마지막 유효 카운트({selectedMod - 1}) ·
            <span style={{ color: "#C62828" }}> 빨간 박스</span> = 차단할 카운트({selectedMod})
          </div>
          <Waveform modN={selectedMod} highlightCount={highlightCount}
            setHighlightCount={setHighlightCount} />
        </div>

        {/* Questions */}
        <div style={{ marginBottom: "16px" }}>
          <div style={{
            fontSize: "15px", fontWeight: 700, color: "#e6edf3",
            marginBottom: "12px", padding: "0 4px"
          }}>
            ✏️ 파형을 보고 생각해 보세요
          </div>
          {problem.questions.map(q => (
            <QuestionCard key={q.id} question={q}
              revealed={!!revealed[q.id]}
              onReveal={() => revealQuestion(q.id)} />
          ))}
        </div>

        {/* Summary */}
        <button onClick={() => setShowSummary(!showSummary)} style={{
          width: "100%", padding: "12px", borderRadius: "10px",
          border: "1px solid #30363d", background: showSummary ? "#1565C0" : "#161b22",
          color: showSummary ? "#fff" : "#8b949e", cursor: "pointer",
          fontSize: "14px", fontWeight: 600, marginBottom: "16px"
        }}>
          📋 최종 설계 결과표 {showSummary ? "닫기" : "보기"}
        </button>

        {showSummary && (
          <div style={{
            background: "#fff", borderRadius: "12px", padding: "16px",
            marginBottom: "16px", boxShadow: "0 2px 8px rgba(0,0,0,0.06)"
          }}>
            <div style={{ fontWeight: 700, fontSize: "15px", color: "#333", marginBottom: "12px" }}>
              {problem.title} — 최종 연결
            </div>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}>
              <thead>
                <tr style={{ background: "#f0f0f0" }}>
                  <th style={{ padding: "10px", borderBottom: "2px solid #ddd", textAlign: "left" }}>FF</th>
                  <th style={{ padding: "10px", borderBottom: "2px solid #ddd", textAlign: "center" }}>CP (클럭)</th>
                  <th style={{ padding: "10px", borderBottom: "2px solid #ddd", textAlign: "center" }}>J</th>
                  <th style={{ padding: "10px", borderBottom: "2px solid #ddd", textAlign: "center" }}>K</th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(problem.summary).map(([ff, s], i) => {
                  const names = ["FF0 (Q1)", "FF1 (Q2)", "FF2 (Q4)", "FF3 (Q8)"];
                  const colors = ["#1565C0", "#2E7D32", "#6A1B9A", "#C62828"];
                  const isModified = s.j !== "1" || !s.cp.includes(["Count", "Q1↓", "Q2↓", "Q4↓"][i]);
                  return (
                    <tr key={ff} style={{
                      borderBottom: "1px solid #eee",
                      background: isModified ? "#FFF8E1" : "#fff"
                    }}>
                      <td style={{ padding: "10px", fontWeight: 700, color: colors[i] }}>{names[i]}</td>
                      <td style={{ padding: "10px", textAlign: "center", fontFamily: "monospace", fontWeight: 600 }}>{s.cp}</td>
                      <td style={{ padding: "10px", textAlign: "center", fontFamily: "monospace", fontWeight: 700,
                        color: s.j !== "1" ? "#C62828" : "#333", fontSize: s.j !== "1" ? "15px" : "14px"
                      }}>{s.j}</td>
                      <td style={{ padding: "10px", textAlign: "center", fontFamily: "monospace" }}>{s.k}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
            <div style={{ marginTop: "10px", fontSize: "12px", color: "#888" }}>
              <span style={{ color: "#FFB300" }}>노란 행</span> = MOD-16에서 변형된 FF
            </div>
          </div>
        )}

        <div style={{
          padding: "14px", background: "#161b22", borderRadius: "10px",
          border: "1px solid #30363d", fontSize: "12px", color: "#8b949e", lineHeight: "1.8"
        }}>
          <strong style={{ color: "#FFB300" }}>설계 사고법 (모든 MOD-N에 적용)</strong><br />
          ① MOD-16 파형을 그린다<br />
          ② N-1 → N 전이에서 "변하면 안 되는 FF"를 찾는다<br />
          ③ 해당 FF의 J를 조건부(0)로 만든다 → 어떤 조건일 때 차단?<br />
          ④ MSB(Q8)의 CP가 적절한 엣지를 받는지 확인, 필요시 변경<br />
          ⑤ MSB의 J를 "셋이 필요한 순간에만 1"이 되도록 AND 조건 설계
        </div>

        <div style={{ textAlign: "center", padding: "20px", color: "#484f58", fontSize: "12px" }}>
          비동기 MOD-N 카운터 설계 · 컴퓨터시스템기사 실기 · 2026
        </div>
      </div>
    </div>
  );
}
