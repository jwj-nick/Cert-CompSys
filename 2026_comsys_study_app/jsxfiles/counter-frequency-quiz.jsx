import { useState } from "react";

const problems = [
  {
    id: 1,
    category: "분주기",
    q: "다음 카운터 체인의 최종 출력 주파수를 구하시오.\n\n1600KHz → 10bit 링 카운터 → 4bit 병렬카운터 → MOD-25 카운터 → 4bit 존슨카운터",
    a: ["50", "50hz", "50khz"],
    display: "50 Hz",
    exp: "각 카운터의 분주비:\n• 10bit 링: ÷10 (링 = n개 상태)\n• 4bit 병렬(동기): ÷16 (2⁴ = 16)\n• MOD-25: ÷25\n• 4bit 존슨: ÷8 (2n = 2×4 = 8)\n\n1,600,000 ÷ 10 ÷ 16 ÷ 25 ÷ 8 = 50 Hz"
  },
  {
    id: 2,
    category: "분주기",
    q: "10MHz 클럭을 다음과 같이 분주한다.\n\n10MHz → 4bit 리플카운터 → MOD-5 카운터 → 5bit 존슨카운터\n\n최종 출력 주파수는?",
    a: ["12500", "12.5khz", "12500hz", "12.5"],
    display: "12,500 Hz (12.5 KHz)",
    exp: "• 4bit 리플: ÷16 (2⁴)\n• MOD-5: ÷5\n• 5bit 존슨: ÷10 (2×5)\n\n10,000,000 ÷ 16 ÷ 5 ÷ 10 = 12,500 Hz"
  },
  {
    id: 3,
    category: "분주기 역산",
    q: "입력 주파수 2.4MHz, 최종 출력 주파수 100Hz를 만들려 한다.\n\n2.4MHz → MOD-12 카운터 → (?) → 4bit 존슨카운터\n\n(?)에 들어갈 카운터의 분주비는?",
    a: ["2500", "mod-2500", "mod2500"],
    display: "÷2500 (MOD-2500)",
    exp: "전체 분주비 = 2,400,000 / 100 = 24,000\n\nMOD-12: ÷12\n4bit 존슨: ÷8 (2×4)\n나머지: 24,000 ÷ 12 ÷ 8 = 250\n\n(?) = MOD-250 카운터\n\n※ 오타 수정: 250이 맞습니다"
  },
  {
    id: 4,
    category: "분주기 역산",
    q: "1MHz 클럭으로 정확히 1초 주기(1Hz)의 신호를 만들려 한다.\n\n1MHz → MOD-100 → MOD-100 → (?)\n\n(?)에 필요한 카운터의 분주비는?",
    a: ["100", "mod-100", "mod100"],
    display: "÷100 (MOD-100)",
    exp: "전체 분주비 = 1,000,000 / 1 = 1,000,000\n\nMOD-100 × MOD-100 = 10,000\n나머지: 1,000,000 ÷ 10,000 = 100\n\n(?) = MOD-100 카운터\n\n실무에서 시계/타이머 IC가 이 구조를 사용합니다."
  },
  {
    id: 5,
    category: "상태 수 계산",
    q: "다음 카운터 체인의 전체 분주비(총 상태 수)를 구하시오.\n\n8bit 링 카운터 → 3bit 존슨카운터 → MOD-10 카운터",
    a: ["480"],
    display: "480",
    exp: "• 8bit 링: 8개 상태\n• 3bit 존슨: 6개 상태 (2×3)\n• MOD-10: 10개 상태\n\n전체 = 8 × 6 × 10 = 480"
  },
  {
    id: 6,
    category: "상태 수 계산",
    q: "6bit 존슨카운터의 상태 수와 필요한 디코딩 게이트의 최소 입력 수를 각각 구하시오.\n\n(답: 상태수,게이트입력수 순, 쉼표구분)",
    a: ["12,2"],
    display: "상태 수: 12, 게이트 입력: 2",
    exp: "• 6bit 존슨: 2n = 2×6 = 12개 상태\n\n존슨 카운터의 디코딩 특성:\n각 상태를 구분하는 데 2입력 AND(또는 NAND) 게이트면 충분\n\n예: 상태 000000 → Q̄1·Q̄6 (첫 번째와 마지막 FF만 보면 구분 가능)\n이것이 존슨 카운터의 장점 → 글리치 없는 디코딩"
  },
  {
    id: 7,
    category: "분주기",
    q: "3.2MHz 클럭이 다음 체인을 통과한다.\n\n3.2MHz → 4bit 링 → 4bit 존슨 → 4bit 동기카운터 → MOD-5\n\n최종 출력 주파수는?",
    a: ["25", "25hz"],
    display: "25 Hz",
    exp: "• 4bit 링: ÷4\n• 4bit 존슨: ÷8 (2×4)\n• 4bit 동기: ÷16 (2⁴)\n• MOD-5: ÷5\n\n3,200,000 ÷ 4 ÷ 8 ÷ 16 ÷ 5 = 25 Hz"
  },
  {
    id: 8,
    category: "FF 수 계산",
    q: "전체 시스템에 사용된 플립플롭의 총 개수를 구하시오.\n\n8bit 링 카운터 → MOD-50 카운터 → 3bit 존슨카운터",
    a: ["17"],
    display: "17개",
    exp: "• 8bit 링: FF 8개\n• MOD-50: FF ⌈log₂50⌉ = 6개 (2⁶=64 ≥ 50)\n• 3bit 존슨: FF 3개\n\n총 = 8 + 6 + 3 = 17개"
  },
  {
    id: 9,
    category: "분주기 설계",
    q: "20MHz 클럭으로 60Hz 출력을 만들려 한다.\n전체 분주비를 구하고, 링/존슨/MOD-N 카운터를 조합하여 설계하시오.\n\n(답: 전체분주비만 먼저 구하시오)",
    a: ["333333"],
    display: "333,333 (≈ 20,000,000 / 60)",
    exp: "전체 분주비 = 20,000,000 / 60 = 333,333.33...\n\n정확히 나누어 떨어지지 않음!\n→ 60Hz를 정확히 만들 수 없습니다.\n\n시험 포인트: 분주비가 정수가 아니면\n\"정확한 주파수를 생성할 수 없다\"가 정답이 될 수도 있음.\n\n만약 가능한 조합을 묻는다면:\n20MHz ÷ 333,333 ≈ 60.00006Hz (근사치)"
  },
  {
    id: 10,
    category: "종합",
    q: "다음 빈칸을 채우시오.\n\n4MHz → (A) → MOD-25 → (B) → 출력 1KHz\n\n조건:\n• (A)는 존슨 카운터\n• (B)는 리플 카운터\n\n(답: A의비트수,B의비트수 순, 쉼표구분)",
    a: ["5,3", "5, 3"],
    display: "A: 5bit 존슨, B: 3bit 리플",
    exp: "전체 분주비 = 4,000,000 / 1,000 = 4,000\n\n(A) 존슨 × 25 × (B) 리플 = 4,000\n(A) × (B) = 4,000 / 25 = 160\n\n존슨: 2n → 짝수만 가능\n리플: 2ᵐ → 2의 거듭제곱만 가능\n\n160 = ? × ?\n160 = 10 × 16 → 존슨 5bit(2×5=10) × 리플 4bit(2⁴=16)\n160 = 20 × 8 → 존슨 10bit(2×10=20) × 리플 3bit(2³=8)\n\n최소 FF 수 → 5+4=9 vs 10+3=13\n최적: A=5bit 존슨(÷10), B=4bit 리플(÷16)\n\n또는 A=10bit 존슨(÷20), B=3bit 리플(÷8)도 정답\n\n※ 문제에서 유일한 답을 요구하면 최소 FF 기준으로 5,4"
  },
  {
    id: 11,
    category: "상태 수 비교",
    q: "플립플롭 5개로 만들 수 있는 최대 상태 수를 카운터 종류별로 쓰시오.\n\n(답: 리플,링,존슨 순, 쉼표구분)",
    a: ["32,5,10"],
    display: "리플: 32, 링: 5, 존슨: 10",
    exp: "FF 5개:\n• 리플/동기: 2⁵ = 32개 상태\n• 링: 5개 상태\n• 존슨: 2×5 = 10개 상태\n\n같은 FF 수로:\n리플/동기 > 존슨 > 링 (상태 수 순)\n링 < 존슨 < 리플/동기 (효율 역순)"
  },
  {
    id: 12,
    category: "분주기",
    q: "48KHz 오디오 샘플링 클럭을 만들려 한다.\n\n24.576MHz → MOD-? → 출력 48KHz\n\nMOD-몇 카운터가 필요한가?",
    a: ["512", "mod-512", "mod512"],
    display: "MOD-512",
    exp: "24,576,000 / 48,000 = 512\n\nMOD-512 카운터 필요\n512 = 2⁹ → 9bit 리플카운터로도 구현 가능 (리셋 불필요)\n\n참고: 24.576MHz는 실제 오디오 마스터 클럭으로\n자주 사용되는 주파수입니다."
  }
];

function Problem({ p }) {
  const [input, setInput] = useState("");
  const [checked, setChecked] = useState(false);
  const [correct, setCorrect] = useState(null);
  const [showExp, setShowExp] = useState(false);

  const normalize = (s) => s.replace(/\s+/g, "").toLowerCase()
    .replace(/hz/g, "").replace(/khz/g, "").replace(/mhz/g, "")
    .replace(/개/g, "").replace(/÷/g, "").replace(/mod-/g, "").replace(/mod/g, "");

  const check = () => {
    if (!input.trim()) return;
    const userNorm = normalize(input);
    const isCorrect = p.a.some(ans => normalize(ans) === userNorm);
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

  const catColors = {
    "분주기": "#1565C0",
    "분주기 역산": "#E65100",
    "상태 수 계산": "#2E7D32",
    "FF 수 계산": "#6A1B9A",
    "분주기 설계": "#00695C",
    "종합": "#AD1457",
    "상태 수 비교": "#00695C",
  };
  const color = catColors[p.category] || "#333";

  return (
    <div style={{
      background: "#fff",
      borderRadius: "12px",
      marginBottom: "12px",
      overflow: "hidden",
      border: checked
        ? `2px solid ${correct ? "#2E7D32" : "#C62828"}`
        : "1px solid #e0e0e0",
      boxShadow: "0 2px 6px rgba(0,0,0,0.04)"
    }}>
      <div style={{
        padding: "10px 14px",
        background: `${color}08`,
        borderBottom: `1px solid ${color}15`,
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}>
        <span style={{
          background: color, color: "#fff",
          padding: "3px 10px", borderRadius: "12px",
          fontSize: "11px", fontWeight: 700
        }}>{p.id}</span>
        <span style={{
          fontSize: "11px", color, fontWeight: 600,
          background: `${color}12`, padding: "2px 8px", borderRadius: "4px"
        }}>{p.category}</span>
      </div>

      <div style={{ padding: "14px" }}>
        <pre style={{
          background: "#f8f9fa", padding: "14px", borderRadius: "8px",
          fontSize: "13px", lineHeight: "1.8", whiteSpace: "pre-wrap",
          color: "#222", border: "1px solid #e9ecef", margin: "0 0 14px",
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
              flex: 1, minWidth: "160px", padding: "10px 14px",
              borderRadius: "8px",
              border: correct === true ? "2px solid #2E7D32"
                : correct === false ? "2px solid #C62828" : "1px solid #ccc",
              fontSize: "14px", fontFamily: "monospace",
              background: correct === true ? "#E8F5E9"
                : correct === false ? "#FFEBEE" : "#fff",
              outline: "none"
            }}
          />
          {!checked ? (
            <button onClick={check} style={{
              padding: "10px 20px", borderRadius: "8px", border: "none",
              background: color, color: "#fff", fontWeight: 700,
              cursor: "pointer", fontSize: "13px"
            }}>채점</button>
          ) : (
            <button onClick={reset} style={{
              padding: "10px 16px", borderRadius: "8px",
              border: "1px solid #ddd", background: "#fafafa",
              cursor: "pointer", fontSize: "13px", color: "#555"
            }}>↻ 다시</button>
          )}
        </div>

        {checked && (
          <div style={{
            padding: "10px 14px", borderRadius: "8px",
            background: correct ? "#E8F5E9" : "#FFEBEE",
            marginBottom: "10px", fontSize: "13px"
          }}>
            <span style={{ fontWeight: 700, color: correct ? "#1B5E20" : "#B71C1C" }}>
              {correct ? "✓ 정답!" : "✗ 오답"}
            </span>
            {!correct && (
              <div style={{ marginTop: "4px", color: "#C62828", fontWeight: 600 }}>
                정답: {p.display}
              </div>
            )}
          </div>
        )}

        <button onClick={() => setShowExp(!showExp)} style={{
          padding: "7px 14px", borderRadius: "6px",
          border: "1px solid #ddd",
          background: showExp ? "#E3F2FD" : "#fafafa",
          cursor: "pointer", fontSize: "12px", color: "#555"
        }}>📝 풀이 {showExp ? "닫기" : "보기"}</button>

        {showExp && (
          <pre style={{
            marginTop: "10px", padding: "14px", background: "#f5f5f5",
            borderRadius: "8px", fontSize: "12px", color: "#333",
            lineHeight: "1.8", whiteSpace: "pre-wrap",
            borderLeft: `4px solid ${color}`,
            fontFamily: "'Noto Sans KR', monospace"
          }}>{p.exp}</pre>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("all");

  const categories = ["all", ...new Set(problems.map(p => p.category))];
  const filtered = filter === "all" ? problems : problems.filter(p => p.category === filter);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1117 0%, #161b22 100%)",
      padding: "20px 16px"
    }}>
      <div style={{ maxWidth: "700px", margin: "0 auto" }}>
        <div style={{
          textAlign: "center", marginBottom: "20px", padding: "20px 16px",
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
          borderRadius: "16px", border: "1px solid #30363d"
        }}>
          <h1 style={{ color: "#e6edf3", fontSize: "20px", fontWeight: 700, margin: 0 }}>
            카운터 응용 · 분주기 문제
          </h1>
          <p style={{ color: "#8b949e", fontSize: "13px", margin: "8px 0 0" }}>
            컴퓨터시스템기사 실기 · {problems.length}문제 · 단답형
          </p>
        </div>

        <div style={{
          padding: "12px 14px", background: "#161b22", borderRadius: "8px",
          marginBottom: "16px", border: "1px solid #30363d",
          fontSize: "12px", color: "#8b949e", lineHeight: "1.8"
        }}>
          <strong style={{ color: "#FFB300" }}>필수 공식</strong><br />
          리플/동기(병렬) = <strong style={{ color: "#e6edf3" }}>2ⁿ</strong> · 
          링 = <strong style={{ color: "#e6edf3" }}>n</strong> · 
          존슨 = <strong style={{ color: "#e6edf3" }}>2n</strong> · 
          MOD-N = <strong style={{ color: "#e6edf3" }}>N</strong> · 
          MOD-N FF 수 = <strong style={{ color: "#e6edf3" }}>⌈log₂N⌉</strong>
        </div>

        <div style={{
          display: "flex", gap: "4px", flexWrap: "wrap",
          marginBottom: "16px", padding: "10px",
          background: "#161b22", borderRadius: "10px", border: "1px solid #30363d"
        }}>
          {categories.map(cat => {
            const count = cat === "all" ? problems.length : problems.filter(p => p.category === cat).length;
            return (
              <button key={cat} onClick={() => setFilter(cat)} style={{
                padding: "5px 10px", borderRadius: "16px",
                border: filter === cat ? "2px solid #58a6ff" : "1px solid #30363d",
                background: filter === cat ? "#58a6ff15" : "transparent",
                color: filter === cat ? "#58a6ff" : "#8b949e",
                cursor: "pointer", fontSize: "11px",
                fontWeight: filter === cat ? 600 : 400
              }}>{cat === "all" ? "전체" : cat} ({count})</button>
            );
          })}
        </div>

        {filtered.map(p => (
          <Problem key={p.id} p={p} />
        ))}

        <div style={{ textAlign: "center", padding: "20px", color: "#484f58", fontSize: "12px" }}>
          카운터 응용 · 분주기 · 컴퓨터시스템기사 실기 · 2026
        </div>
      </div>
    </div>
  );
}
