import { useState } from "react";

const problems = [
  {
    id: 1,
    category: "하드디스크",
    q: "디스크 접근 시간(Access Time)을 구성하는 3가지 요소를 순서대로 쓰시오.",
    a: ["탐색시간,회전지연,전송시간", "탐색시간,회전지연시간,전송시간", "seek time,rotational latency,transfer time", "탐색시간,회전대기시간,전송시간", "탐색시간,회전지연,데이터전송시간"],
    answer_display: "탐색시간(Seek Time), 회전지연(Rotational Latency), 전송시간(Transfer Time)",
    exp: "디스크 접근 시간 = 탐색시간 + 회전지연 + 전송시간\n\n① 탐색시간(Seek Time): 헤드가 목표 실린더(트랙)로 이동하는 시간 → 가장 큼\n② 회전지연(Rotational Latency): 목표 섹터가 헤드 아래로 올 때까지 대기\n   평균 회전지연 = 1회전 시간 / 2\n③ 전송시간(Transfer Time): 실제 데이터를 읽고 쓰는 시간\n\n디스크 스케줄링이 줄이려는 것 = 탐색시간"
  },
  {
    id: 2,
    category: "하드디스크",
    q: "디스크 회전속도가 6000RPM일 때, 평균 회전지연시간은 몇 ms인가?\n(소수점 첫째자리까지)",
    a: ["5.0", "5"],
    answer_display: "5.0 ms",
    exp: "6000RPM = 분당 6000회전 = 초당 100회전\n1회전 시간 = 1/100초 = 10ms\n평균 회전지연 = 10/2 = 5.0ms\n\n공식: 평균 회전지연 = (60/RPM)/2 × 1000 ms\n= (60/6000)/2 × 1000 = 5.0ms"
  },
  {
    id: 3,
    category: "하드디스크",
    q: "플래터 4장(양면 사용), 트랙 당 섹터 수 64개, 트랙 수 512개, 섹터 크기 512바이트일 때\n디스크 총 용량은 몇 MB인가?",
    a: ["128"],
    answer_display: "128 MB",
    exp: "면 수 = 4장 × 2면 = 8면\n총 섹터 수 = 8면 × 512트랙 × 64섹터 = 262,144개\n총 용량 = 262,144 × 512B = 134,217,728B\n= 134,217,728 / 1024 / 1024 = 128MB\n\n공식: 용량 = 면 수 × 트랙 수 × 섹터 수 × 섹터 크기"
  },
  {
    id: 4,
    category: "하드디스크",
    q: "SCAN과 LOOK 알고리즘의 핵심 차이를 한 문장으로 서술하시오.",
    a: ["scan은 끝까지 look은 마지막요청까지", "scan은 디스크끝까지이동 look은 요청이있는곳까지만이동", "scan은끝까지가고look은마지막요청까지만간다", "look은 요청이 있는 곳까지만 이동"],
    answer_display: "SCAN은 디스크 끝(0 또는 최대)까지 이동하지만, LOOK은 요청이 있는 마지막 위치까지만 이동한다.",
    freeForm: true,
    exp: "SCAN: 진행 방향의 디스크 물리적 끝까지 이동 후 반전\nLOOK: 진행 방향의 마지막 요청 위치까지만 이동 후 반전\n\nC-SCAN vs C-LOOK도 같은 차이:\nC-SCAN: 끝까지 간 후 반대쪽 끝으로 점프\nC-LOOK: 마지막 요청까지만 간 후 반대쪽 첫 요청으로 점프\n\n시험 핵심: \"끝까지 가느냐 vs 요청까지만 가느냐\""
  },
  {
    id: 5,
    category: "하드디스크",
    q: "헤드 위치 50, 요청 큐 [82, 170, 43, 140, 24, 16, 190]\nFCFS 방식의 총 헤드 이동거리는?",
    a: ["642"],
    answer_display: "642",
    exp: "FCFS: 요청 순서대로 처리\n50→82: |50-82| = 32\n82→170: 88\n170→43: 127\n43→140: 97\n140→24: 116\n24→16: 8\n16→190: 174\n\n총 = 32+88+127+97+116+8+174 = 642"
  },
  {
    id: 6,
    category: "카운터",
    q: "10개 상태를 가지는 존슨 카운터에 필요한 플립플롭 수는?",
    a: ["5"],
    answer_display: "5개",
    exp: "존슨 카운터: n개 FF → 2n개 상태\n2n = 10 → n = 5\n\n비교:\n링 카운터였다면: 10개 FF 필요\n리플/동기 카운터였다면: ⌈log₂10⌉ = 4개 FF (16상태 중 10개 사용)"
  },
  {
    id: 7,
    category: "카운터",
    q: "MOD-24 카운터에 필요한 최소 플립플롭 수는?",
    a: ["5"],
    answer_display: "5개",
    exp: "⌈log₂24⌉ = ?\n2⁴ = 16 < 24 ✗\n2⁵ = 32 ≥ 24 ✓\n→ 5개 FF 필요\n\n주의: MOD-N에서 N이 2의 거듭제곱이 아니면\n리셋 로직(디코딩 게이트)이 추가로 필요"
  },
  {
    id: 8,
    category: "카운터",
    q: "3비트 존슨 카운터의 전체 상태를 초기값 000부터 순서대로 나열하시오.\n(쉼표 구분)",
    a: ["000,100,110,111,011,001"],
    answer_display: "000, 100, 110, 111, 011, 001",
    exp: "3비트 존슨 → 2×3 = 6개 상태\n\nCLK  Q2 Q1 Q0\n 0:  0  0  0  ← 초기\n 1:  1  0  0  ← Q̄0(=1)이 Q2로\n 2:  1  1  0\n 3:  1  1  1  ← 모두 1\n 4:  0  1  1  ← Q̄0(=0)이 Q2로\n 5:  0  0  1\n → 다시 000으로 복귀\n\n패턴: 왼쪽부터 1 채움 → 왼쪽부터 0 채움"
  },
  {
    id: 9,
    category: "카운터",
    q: "6비트 링 카운터의 상태 수와, 같은 6비트 존슨 카운터의 상태 수를 각각 쓰시오.\n(쉼표 구분)",
    a: ["6,12"],
    answer_display: "6, 12",
    exp: "링 카운터: n개 FF → n개 상태 → 6개\n존슨 카운터: n개 FF → 2n개 상태 → 12개\n\n같은 FF 수로 존슨이 링의 정확히 2배!\n\n이유:\n링: Q → D (비반전) → 1개의 1이 순환\n존슨: Q̄ → D (반전) → 1 채움 + 0 채움 = 2배 경로"
  },
  {
    id: 10,
    category: "카운터",
    q: "비동기(리플) 카운터의 최대 단점을 한 단어(또는 짧은 구)로 쓰시오.",
    a: ["전파지연", "전파지연누적", "propagation delay", "ripple delay", "전파지연 누적"],
    answer_display: "전파지연 누적 (Propagation Delay / Ripple Delay)",
    freeForm: true,
    exp: "비동기 카운터: 각 FF의 출력이 다음 FF의 클럭\n→ FF 수만큼 전파지연(propagation delay)이 누적\n→ 고속 동작 부적합, 글리치(glitch) 발생 가능\n\n반면 동기 카운터:\n→ 모든 FF에 동일 클럭 → 동시 전환 → 전파지연 없음\n\n시험에서 \"비동기 카운터의 단점\" = 전파지연 누적"
  }
];

function Problem({ p }) {
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [showExp, setShowExp] = useState(false);

  const normalize = (s) => s.replace(/\s+/g, "").toLowerCase()
    .replace(/，/g, ",").replace(/개/g, "").replace(/ms/g, "").replace(/mb/g, "");

  const check = () => {
    if (!input.trim()) return;
    const userNorm = normalize(input);
    
    let isCorrect = false;
    if (p.freeForm) {
      isCorrect = p.a.some(ans => {
        const anorm = normalize(ans);
        return userNorm.includes(anorm) || anorm.includes(userNorm);
      });
    } else {
      isCorrect = p.a.some(ans => normalize(ans) === userNorm);
    }
    
    setCorrect(isCorrect);
    setChecked(true);
    if (!isCorrect) setShowExp(true);
  };

  const reset = () => {
    setInput("");
    setChecked(false);
    setCorrect(null);
    setShowExp(false);
  };

  const catColor = p.category === "하드디스크" ? "#1565C0" : "#6A1B9A";

  return (
    <div style={{
      background: "#fff",
      borderRadius: "12px",
      marginBottom: "14px",
      overflow: "hidden",
      border: checked
        ? `2px solid ${correct ? "#2E7D32" : "#C62828"}`
        : "1px solid #e0e0e0",
      boxShadow: "0 2px 6px rgba(0,0,0,0.05)"
    }}>
      <div style={{
        padding: "10px 14px",
        background: `${catColor}08`,
        borderBottom: `1px solid ${catColor}15`,
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}>
        <span style={{
          background: catColor,
          color: "#fff",
          padding: "3px 10px",
          borderRadius: "12px",
          fontSize: "11px",
          fontWeight: 700
        }}>{p.id}</span>
        <span style={{
          fontSize: "11px",
          color: catColor,
          fontWeight: 600,
          background: `${catColor}12`,
          padding: "2px 8px",
          borderRadius: "4px"
        }}>{p.category}</span>
      </div>

      <div style={{ padding: "14px" }}>
        <pre style={{
          background: "#f8f9fa",
          padding: "14px",
          borderRadius: "8px",
          fontSize: "13px",
          lineHeight: "1.8",
          whiteSpace: "pre-wrap",
          color: "#222",
          border: "1px solid #e9ecef",
          margin: "0 0 14px",
          fontFamily: "'Noto Sans KR', sans-serif"
        }}>{p.q}</pre>

        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "10px" }}>
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === "Enter" && check()}
            placeholder="답 입력"
            disabled={checked && correct}
            style={{
              flex: 1,
              minWidth: "180px",
              padding: "10px 14px",
              borderRadius: "8px",
              border: correct === true ? "2px solid #2E7D32"
                : correct === false ? "2px solid #C62828"
                : "1px solid #ccc",
              fontSize: "14px",
              fontFamily: "monospace",
              background: correct === true ? "#E8F5E9"
                : correct === false ? "#FFEBEE" : "#fff",
              outline: "none"
            }}
          />
          {!checked ? (
            <button onClick={check} style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: catColor,
              color: "#fff",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: "13px"
            }}>채점</button>
          ) : (
            <button onClick={reset} style={{
              padding: "10px 16px",
              borderRadius: "8px",
              border: "1px solid #ddd",
              background: "#fafafa",
              cursor: "pointer",
              fontSize: "13px",
              color: "#555"
            }}>↻ 다시</button>
          )}
        </div>

        {checked && (
          <div style={{
            padding: "10px 14px",
            borderRadius: "8px",
            background: correct ? "#E8F5E9" : "#FFEBEE",
            marginBottom: "10px",
            fontSize: "13px",
            lineHeight: "1.6"
          }}>
            <span style={{ fontWeight: 700, color: correct ? "#1B5E20" : "#B71C1C" }}>
              {correct ? "✓ 정답!" : "✗ 오답"}
            </span>
            {!correct && (
              <div style={{ marginTop: "4px", color: "#C62828", fontWeight: 600 }}>
                정답: {p.answer_display}
              </div>
            )}
          </div>
        )}

        <button
          onClick={() => setShowExp(!showExp)}
          style={{
            padding: "7px 14px",
            borderRadius: "6px",
            border: "1px solid #ddd",
            background: showExp ? "#E3F2FD" : "#fafafa",
            cursor: "pointer",
            fontSize: "12px",
            color: "#555"
          }}
        >📝 풀이 {showExp ? "닫기" : "보기"}</button>

        {showExp && (
          <pre style={{
            marginTop: "10px",
            padding: "14px",
            background: "#f5f5f5",
            borderRadius: "8px",
            fontSize: "12px",
            color: "#333",
            lineHeight: "1.8",
            whiteSpace: "pre-wrap",
            borderLeft: `4px solid ${catColor}`,
            fontFamily: "'Noto Sans KR', monospace"
          }}>{p.exp}</pre>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("all");

  const filtered = filter === "all"
    ? problems
    : problems.filter(p => p.category === filter);

  const hdCount = problems.filter(p => p.category === "하드디스크").length;
  const ctCount = problems.filter(p => p.category === "카운터").length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1117 0%, #161b22 100%)",
      padding: "20px 16px"
    }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <div style={{
          textAlign: "center",
          marginBottom: "24px",
          padding: "24px 16px",
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
          borderRadius: "16px",
          border: "1px solid #30363d"
        }}>
          <h1 style={{ color: "#e6edf3", fontSize: "20px", fontWeight: 700, margin: 0 }}>
            하드디스크 + 카운터 단답형 10제
          </h1>
          <p style={{ color: "#8b949e", fontSize: "13px", margin: "8px 0 0" }}>
            컴퓨터시스템기사 실기 · 주관식 서술형 대비
          </p>
        </div>

        <div style={{
          display: "flex",
          gap: "6px",
          marginBottom: "18px",
          padding: "10px 12px",
          background: "#161b22",
          borderRadius: "10px",
          border: "1px solid #30363d"
        }}>
          {[
            { id: "all", label: `전체 (${problems.length})`, color: "#58a6ff" },
            { id: "하드디스크", label: `하드디스크 (${hdCount})`, color: "#1565C0" },
            { id: "카운터", label: `카운터 (${ctCount})`, color: "#6A1B9A" }
          ].map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              style={{
                flex: 1,
                padding: "8px",
                borderRadius: "8px",
                border: filter === f.id ? `2px solid ${f.color}` : "1px solid #30363d",
                background: filter === f.id ? `${f.color}15` : "transparent",
                color: filter === f.id ? f.color : "#8b949e",
                cursor: "pointer",
                fontSize: "12px",
                fontWeight: filter === f.id ? 700 : 400
              }}
            >{f.label}</button>
          ))}
        </div>

        <div style={{
          padding: "10px 14px",
          background: "#161b22",
          borderRadius: "8px",
          marginBottom: "16px",
          border: "1px solid #30363d",
          fontSize: "12px",
          color: "#8b949e",
          lineHeight: "1.6"
        }}>
          📌 실기 시험처럼 답을 직접 써보세요. 서술형 문제는 핵심 키워드가 포함되면 정답 처리됩니다.
        </div>

        {filtered.map(p => (
          <Problem key={p.id} p={p} />
        ))}

        <div style={{
          textAlign: "center",
          padding: "20px",
          color: "#484f58",
          fontSize: "12px"
        }}>
          하드디스크 + 카운터 단답형 · 컴퓨터시스템기사 실기 · 2026
        </div>
      </div>
    </div>
  );
}
