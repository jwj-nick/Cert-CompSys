import { useState } from "react";

const counters = [
  {
    id: "ripple",
    name: "리플 카운터",
    alias: "비동기 카운터 (Asynchronous/Ripple)",
    formula: "n개 FF → 2ⁿ 상태",
    desc: "각 FF 출력이 다음 FF 클럭으로 연결. 전파지연 누적이 단점.",
    states4: "0000→0001→0010→...→1111 (16상태)",
    keyPoints: [
      "비동기 = FF마다 클럭이 다름",
      "전파지연(ripple delay) 누적 → 고속 부적합",
      "회로 단순, 저비용"
    ],
    diagram: "CLK → FF0 → FF1.CLK → FF2.CLK → FF3.CLK",
    color: "#E65100"
  },
  {
    id: "sync",
    name: "동기 카운터",
    alias: "병렬 카운터 (Synchronous)",
    formula: "n개 FF → 2ⁿ 상태",
    desc: "모든 FF가 동일 클럭 사용. AND 게이트로 조건부 토글.",
    states4: "리플과 동일 순서, 모든 FF 동시 전환",
    keyPoints: [
      "동기 = 모든 FF에 같은 클럭",
      "리플보다 빠름 (전파지연 없음)",
      "AND 게이트 추가 → 회로 복잡"
    ],
    diagram: "공통 CLK → 모든 FF 동시\nAND 게이트로 캐리 전파",
    color: "#1565C0"
  },
  {
    id: "ring",
    name: "링 카운터",
    alias: "순환 카운터 (Ring Counter)",
    formula: "n개 FF → n개 상태",
    desc: "시프트 레지스터 + 비반전 피드백. 1개의 1이 순환.",
    states4: "1000→0100→0010→0001→1000 (4상태)",
    keyPoints: [
      "n개 FF로 n개 상태만 → 비효율적",
      "디코더 불필요 (One-hot 인코딩)",
      "마지막 Q → 첫 D (비반전)"
    ],
    diagram: "Q3 → D0 (비반전 피드백)\nD1←Q0, D2←Q1, D3←Q2",
    color: "#2E7D32"
  },
  {
    id: "johnson",
    name: "존슨 카운터 ★",
    alias: "뫼비우스 카운터, 스위치테일 카운터 (Johnson/Twisted Ring)",
    formula: "n개 FF → 2n개 상태",
    desc: "시프트 레지스터 + 반전 피드백. 링 카운터의 2배 상태.",
    states4: "0000→1000→1100→1110→1111→0111→0011→0001→0000 (8상태)",
    keyPoints: [
      "n개 FF로 2n개 상태 (링의 2배!)",
      "마지막 Q̄(보수) → 첫 D (반전 피드백이 핵심)",
      "글리치 없는 디코딩 가능"
    ],
    diagram: "Q̄3 → D0 (반전 피드백!)\nD1←Q0, D2←Q1, D3←Q2",
    color: "#6A1B9A"
  },
  {
    id: "mod",
    name: "MOD-N 카운터",
    alias: "모듈러 카운터, BCD 카운터(MOD-10)",
    formula: "필요 FF = ⌈log₂N⌉",
    desc: "N개 상태만 사용 후 리셋. MOD-10 = BCD 카운터.",
    states4: "MOD-6: 000→001→010→011→100→101→(리셋)000",
    keyPoints: [
      "2ⁿ ≥ N 만족하는 최소 n개 FF",
      "디코딩 게이트 + 리셋으로 구현",
      "MOD-10(BCD) = FF 4개, 0~9까지"
    ],
    diagram: "카운터 + 디코딩 게이트 → CLR(리셋)\nN 도달 시 강제 리셋",
    color: "#00695C"
  },
  {
    id: "updown",
    name: "업/다운 카운터",
    alias: "가역 카운터, 양방향 카운터 (Up/Down, Reversible)",
    formula: "n개 FF → 2ⁿ 상태 (양방향)",
    desc: "Up/Down 제어 신호로 증가/감소 전환.",
    states4: "Up: 0000→0001→... Down: 1111→1110→...",
    keyPoints: [
      "가역 카운터 = 업/다운 카운터 (용어 매칭!)",
      "캐리(Carry)/보로우(Borrow) 출력 있음",
      "MUX로 카운트 방향 선택"
    ],
    diagram: "Up/Down 제어 입력\n→ MUX로 캐리/보로우 경로 선택",
    color: "#AD1457"
  }
];

const quizzes = [
  {
    id: 1,
    category: "존슨",
    q: "8개의 상태를 가지는 존슨 카운터에 필요한 플립플롭 수는?",
    opts: ["3개", "4개", "8개", "16개"],
    ans: 1,
    exp: "존슨 카운터: 2n개 상태 → n = 2n/2 = 8/2 = 4개 FF"
  },
  {
    id: 2,
    category: "존슨",
    q: "5비트 존슨 카운터의 상태 수는?",
    opts: ["5", "10", "25", "32"],
    ans: 1,
    exp: "존슨: 2n = 2×5 = 10개 상태"
  },
  {
    id: 3,
    category: "존슨",
    q: "4비트 존슨 카운터의 초기상태가 0000일 때, 3번째 클럭 후 상태는?",
    opts: ["1100", "1110", "1000", "0110"],
    ans: 1,
    exp: "0000 →(1) 1000 →(2) 1100 →(3) 1110\n왼쪽부터 1이 채워지는 패턴 (Q̄ 피드백)"
  },
  {
    id: 4,
    category: "존슨",
    q: "존슨 카운터의 다른 이름이 아닌 것은?",
    opts: ["뫼비우스 카운터", "스위치테일 카운터", "순환 카운터", "트위스트 링 카운터"],
    ans: 2,
    exp: "순환 카운터 = 링 카운터의 별칭\n존슨 = 뫼비우스 = 스위치테일 = 트위스트 링"
  },
  {
    id: 5,
    category: "존슨",
    q: "3비트 존슨 카운터의 전체 상태 순서로 올바른 것은?",
    opts: [
      "000→100→110→111→011→001",
      "000→001→010→011→100→101",
      "000→100→010→001→000",
      "000→111→110→100→000"
    ],
    ans: 0,
    exp: "3비트 존슨 (2×3=6상태):\n000→100→110→111→011→001→(반복)\n매 클럭마다 왼쪽부터 1 채움 → 왼쪽부터 0 채움"
  },
  {
    id: 6,
    category: "존슨",
    q: "존슨 카운터와 링 카운터의 핵심 차이는?",
    opts: ["클럭 방식", "피드백의 반전 여부", "FF 종류", "상태 수 공식이 같다"],
    ans: 1,
    exp: "링: 비반전 피드백 (Q→D) → n개 상태\n존슨: 반전 피드백 (Q̄→D) → 2n개 상태\n유일한 차이는 피드백의 반전 여부!"
  },
  {
    id: 7,
    category: "링",
    q: "4비트 링 카운터의 상태 수는?",
    opts: ["4", "8", "16", "2"],
    ans: 0,
    exp: "링 카운터: n개 FF → n개 상태. 4비트 → 4개 상태"
  },
  {
    id: 8,
    category: "링",
    q: "링 카운터의 초기값이 1000일 때 2번째 클럭 후 상태는?",
    opts: ["0010", "0100", "0001", "1100"],
    ans: 0,
    exp: "1000 →(1) 0100 →(2) 0010\n1이 오른쪽으로 시프트"
  },
  {
    id: 9,
    category: "링",
    q: "링 카운터의 장점으로 옳은 것은?",
    opts: ["상태 수가 많다", "디코더가 불필요하다", "FF 수가 적다", "전파지연이 없다"],
    ans: 1,
    exp: "링 카운터는 One-hot 인코딩 → 별도 디코더 불필요\n단점: n개 FF로 n개 상태만 → 비효율적"
  },
  {
    id: 10,
    category: "MOD-N",
    q: "MOD-12 카운터에 필요한 최소 플립플롭 수는?",
    opts: ["3개", "4개", "5개", "12개"],
    ans: 1,
    exp: "⌈log₂12⌉ = 4 (2³=8 < 12, 2⁴=16 ≥ 12)\n4개 FF 필요"
  },
  {
    id: 11,
    category: "MOD-N",
    q: "MOD-60 카운터에 필요한 최소 플립플롭 수는?",
    opts: ["5개", "6개", "7개", "60개"],
    ans: 1,
    exp: "2⁵=32 < 60, 2⁶=64 ≥ 60 → 6개"
  },
  {
    id: 12,
    category: "MOD-N",
    q: "10진 카운터(BCD 카운터)는 MOD-몇 카운터인가?",
    opts: ["MOD-2", "MOD-8", "MOD-10", "MOD-16"],
    ans: 2,
    exp: "BCD = 0~9까지 10개 상태 → MOD-10\nFF 4개 필요 (⌈log₂10⌉ = 4)"
  },
  {
    id: 13,
    category: "MOD-N",
    q: "MOD-100 카운터에 필요한 최소 FF 수는?",
    opts: ["6개", "7개", "8개", "10개"],
    ans: 1,
    exp: "2⁶=64 < 100, 2⁷=128 ≥ 100 → 7개"
  },
  {
    id: 14,
    category: "리플/동기",
    q: "비동기 카운터의 단점으로 옳은 것은?",
    opts: ["회로가 복잡하다", "전파지연이 누적된다", "상태 수가 적다", "클럭이 필요없다"],
    ans: 1,
    exp: "비동기(리플): 각 FF 출력→다음 FF 클럭\n→ 전파지연(propagation delay) 누적\n→ 고속 동작 부적합, 글리치 발생 가능"
  },
  {
    id: 15,
    category: "리플/동기",
    q: "동기 카운터와 비동기 카운터의 핵심 차이는?",
    opts: ["FF 종류", "상태 수", "클럭 공급 방식", "카운트 방향"],
    ans: 2,
    exp: "동기: 모든 FF에 동일 클럭 → 동시 전환, 빠름\n비동기: FF마다 다른 클럭(직렬) → 순차 전환, 느림"
  },
  {
    id: 16,
    category: "리플/동기",
    q: "4비트 비동기 카운터의 최대 카운트 값(10진수)은?",
    opts: ["4", "8", "15", "16"],
    ans: 2,
    exp: "4비트 → 2⁴=16개 상태 (0~15)\n최대 카운트 값 = 15 (1111₂)"
  },
  {
    id: 17,
    category: "업/다운",
    q: "가역 카운터(Reversible Counter)란?",
    opts: ["링 카운터", "업/다운 카운터", "존슨 카운터", "BCD 카운터"],
    ans: 1,
    exp: "가역 카운터 = 업/다운 카운터 = 양방향 카운터\n시험에서 용어 매칭으로 자주 출제"
  },
  {
    id: 18,
    category: "종합비교",
    q: "n개 FF로 2ⁿ개 상태를 만드는 카운터는? (복수)",
    opts: ["리플 카운터", "링 카운터", "존슨 카운터", "동기 카운터"],
    ans: 3,
    multiAnswer: [0, 3],
    exp: "리플(비동기)과 동기 카운터: 2ⁿ 상태\n링: n개, 존슨: 2n개\n\n이 문제는 \"리플과 동기\" 둘 다 정답.\n객관식에서는 보기에 따라 판단."
  },
  {
    id: 19,
    category: "종합비교",
    q: "시프트 레지스터 기반 카운터를 모두 고르면?",
    opts: ["리플 카운터", "링 카운터", "존슨 카운터", "MOD-N 카운터"],
    ans: 1,
    multiAnswer: [1, 2],
    exp: "링 카운터와 존슨 카운터 모두 시프트 레지스터 + 피드백 구조\n차이: 링=비반전, 존슨=반전 피드백"
  },
  {
    id: 20,
    category: "종합비교",
    q: "다음 중 카운터-상태 수 매칭이 틀린 것은?",
    opts: [
      "4비트 리플 → 16상태",
      "4비트 링 → 4상태",
      "4비트 존슨 → 16상태",
      "MOD-10 → 10상태"
    ],
    ans: 2,
    exp: "4비트 존슨 → 2×4 = 8상태 (16이 아님!)\n이것이 가장 빈출되는 함정 문제"
  },
  {
    id: 21,
    category: "존슨",
    q: "12개 상태가 필요한 존슨 카운터의 FF 수는?",
    opts: ["4개", "6개", "8개", "12개"],
    ans: 1,
    exp: "존슨: 2n = 12 → n = 6개 FF"
  },
  {
    id: 22,
    category: "종합비교",
    q: "다음 카운터 중 기아현상(starvation)이 발생할 수 없는 것은?",
    opts: ["SSTF 디스크 스케줄링", "리플 카운터", "우선순위 스케줄링", "SJF 스케줄링"],
    ans: 1,
    exp: "카운터는 정해진 순서로 동작하므로 기아현상 없음.\n이 문제는 카운터와 OS 개념의 혼합 출제 유형."
  },
  {
    id: 23,
    category: "MOD-N",
    q: "MOD-16 카운터를 만들 때 특별한 리셋 로직이 필요한가?",
    opts: ["필요하다", "필요없다", "FF 수에 따라 다르다", "클럭에 따라 다르다"],
    ans: 1,
    exp: "MOD-16 = 2⁴ → 4비트 카운터의 전체 상태 사용\n리셋 로직 불필요 (자연스럽게 16상태 순환)\nMOD-N이 2의 거듭제곱이면 리셋 불필요!"
  },
  {
    id: 24,
    category: "존슨",
    q: "4비트 존슨 카운터에서 5번째 클럭 후 상태는? (초기: 0000)",
    opts: ["0111", "1111", "1110", "0011"],
    ans: 0,
    exp: "0000→(1)1000→(2)1100→(3)1110→(4)1111→(5)0111\n4번째에서 1111 도달 후, Q̄3=0이 D0으로 → 0111"
  }
];

function CounterRef({ counter, isOpen, onToggle }) {
  return (
    <div style={{
      background: "#fff",
      borderRadius: "10px",
      marginBottom: "8px",
      overflow: "hidden",
      border: `1px solid ${counter.color}22`,
      boxShadow: "0 1px 3px rgba(0,0,0,0.04)"
    }}>
      <div
        onClick={onToggle}
        style={{
          padding: "12px 14px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: isOpen ? `${counter.color}06` : "#fff",
          transition: "background 0.15s"
        }}
      >
        <span style={{
          background: counter.color,
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "4px",
          fontSize: "11px",
          fontWeight: 700,
          whiteSpace: "nowrap"
        }}>{counter.id === "johnson" ? "★빈출" : counter.name.slice(0,2)}</span>
        <span style={{ fontSize: "14px", color: "#333", fontWeight: 600, flex: 1 }}>{counter.name}</span>
        <span style={{
          fontSize: "13px",
          fontFamily: "monospace",
          color: counter.color,
          fontWeight: 700
        }}>{counter.formula}</span>
        <span style={{
          fontSize: "14px",
          color: "#aaa",
          transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
          transition: "transform 0.2s"
        }}>▾</span>
      </div>

      {isOpen && (
        <div style={{ padding: "0 14px 14px", borderTop: `1px solid ${counter.color}10` }}>
          <div style={{ fontSize: "12px", color: "#999", margin: "10px 0 6px" }}>
            {counter.alias}
          </div>
          <div style={{ fontSize: "13px", color: "#444", marginBottom: "10px", lineHeight: "1.6" }}>
            {counter.desc}
          </div>

          <div style={{
            background: "#f8f9fa",
            padding: "10px 12px",
            borderRadius: "6px",
            marginBottom: "8px",
            fontSize: "12px",
            fontFamily: "monospace",
            color: "#333",
            lineHeight: "1.5"
          }}>
            <strong>4비트 예시:</strong> {counter.states4}
          </div>

          <div style={{
            background: `${counter.color}08`,
            padding: "10px 12px",
            borderRadius: "6px",
            marginBottom: "10px",
            fontSize: "12px",
            borderLeft: `3px solid ${counter.color}`,
            lineHeight: "1.6"
          }}>
            <strong>구조:</strong>
            <pre style={{ margin: "4px 0 0", whiteSpace: "pre-wrap", fontFamily: "monospace" }}>{counter.diagram}</pre>
          </div>

          <div style={{ marginBottom: "6px" }}>
            {counter.keyPoints.map((point, i) => (
              <div key={i} style={{
                fontSize: "12px",
                color: "#333",
                padding: "3px 0",
                paddingLeft: "12px",
                position: "relative",
                lineHeight: "1.5"
              }}>
                <span style={{ position: "absolute", left: 0, color: counter.color }}>•</span>
                {point}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function Quiz({ quiz, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (selected === null) return;
    setSubmitted(true);
    onAnswer(selected === quiz.ans);
  };

  const isCorrect = selected === quiz.ans;

  return (
    <div style={{
      background: "#fff",
      borderRadius: "10px",
      marginBottom: "12px",
      overflow: "hidden",
      boxShadow: "0 1px 4px rgba(0,0,0,0.04)",
      border: submitted
        ? `2px solid ${isCorrect ? "#2E7D32" : "#C62828"}`
        : "1px solid #e0e0e0"
    }}>
      <div style={{
        padding: "10px 14px",
        background: "#f8f9fa",
        borderBottom: "1px solid #eee",
        display: "flex",
        alignItems: "center",
        gap: "8px"
      }}>
        <span style={{
          background: "#6A1B9A",
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "10px",
          fontSize: "11px",
          fontWeight: 600
        }}>Q{quiz.id}</span>
        <span style={{
          fontSize: "11px",
          color: "#888",
          background: "#f0f0f0",
          padding: "2px 6px",
          borderRadius: "3px"
        }}>{quiz.category}</span>
      </div>

      <div style={{ padding: "14px" }}>
        <div style={{
          fontSize: "14px",
          color: "#222",
          fontWeight: 500,
          marginBottom: "12px",
          lineHeight: "1.6"
        }}>{quiz.q}</div>

        <div style={{ display: "flex", flexDirection: "column", gap: "6px", marginBottom: "12px" }}>
          {quiz.opts.map((opt, i) => {
            let bg = "#f8f9fa";
            let border = "1px solid #e0e0e0";
            let color = "#333";

            if (submitted) {
              if (i === quiz.ans) {
                bg = "#E8F5E9";
                border = "2px solid #2E7D32";
                color = "#1B5E20";
              } else if (i === selected && !isCorrect) {
                bg = "#FFEBEE";
                border = "2px solid #C62828";
                color = "#B71C1C";
              }
            } else if (i === selected) {
              bg = "#E3F2FD";
              border = "2px solid #1565C0";
              color = "#0D47A1";
            }

            return (
              <div
                key={i}
                onClick={() => !submitted && setSelected(i)}
                style={{
                  padding: "10px 14px",
                  borderRadius: "8px",
                  background: bg,
                  border,
                  color,
                  cursor: submitted ? "default" : "pointer",
                  fontSize: "13px",
                  transition: "all 0.15s",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px"
                }}
              >
                <span style={{
                  width: "22px",
                  height: "22px",
                  borderRadius: "50%",
                  border: `2px solid ${i === selected ? "#1565C0" : "#ccc"}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "11px",
                  fontWeight: 700,
                  flexShrink: 0,
                  background: i === selected && !submitted ? "#1565C0" : "transparent",
                  color: i === selected && !submitted ? "#fff" : "#888"
                }}>{String.fromCharCode(65 + i)}</span>
                {opt}
              </div>
            );
          })}
        </div>

        {!submitted ? (
          <button
            onClick={handleSubmit}
            disabled={selected === null}
            style={{
              padding: "9px 20px",
              borderRadius: "6px",
              border: "none",
              background: selected !== null ? "#6A1B9A" : "#ccc",
              color: "#fff",
              fontWeight: 600,
              cursor: selected !== null ? "pointer" : "not-allowed",
              fontSize: "13px"
            }}
          >확인</button>
        ) : (
          <div style={{
            padding: "10px 14px",
            borderRadius: "8px",
            background: isCorrect ? "#E8F5E9" : "#FFF3E0",
            border: `1px solid ${isCorrect ? "#A5D6A7" : "#FFE0B2"}`,
            fontSize: "13px",
            lineHeight: "1.7"
          }}>
            <div style={{
              fontWeight: 700,
              color: isCorrect ? "#2E7D32" : "#E65100",
              marginBottom: "4px"
            }}>
              {isCorrect ? "✓ 정답!" : "✗ 오답"}
            </div>
            <pre style={{
              margin: 0,
              whiteSpace: "pre-wrap",
              fontFamily: "'Noto Sans KR', monospace",
              fontSize: "12px",
              color: "#444"
            }}>{quiz.exp}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("ref");
  const [openCounters, setOpenCounters] = useState({ johnson: true });
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(0);
  const [filter, setFilter] = useState("all");

  const toggleCounter = (id) => {
    setOpenCounters(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAnswer = (correct) => {
    setAnswered(a => a + 1);
    if (correct) setScore(s => s + 1);
  };

  const categories = ["all", "존슨", "링", "MOD-N", "리플/동기", "업/다운", "종합비교"];
  const filteredQuizzes = filter === "all" ? quizzes : quizzes.filter(q => q.category === filter);

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(135deg, #0d1117 0%, #161b22 100%)",
      padding: "20px 16px"
    }}>
      <div style={{ maxWidth: "720px", margin: "0 auto" }}>
        <div style={{
          textAlign: "center",
          marginBottom: "24px",
          padding: "24px 16px",
          background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)",
          borderRadius: "16px",
          border: "1px solid #30363d"
        }}>
          <h1 style={{ color: "#e6edf3", fontSize: "21px", fontWeight: 700, margin: 0 }}>
            카운터 유형 정리 + 퀴즈
          </h1>
          <p style={{ color: "#8b949e", fontSize: "13px", margin: "8px 0 0" }}>
            컴퓨터시스템기사 실기 · 6개 카운터 · {quizzes.length}문제
          </p>
        </div>

        <div style={{
          display: "flex",
          gap: "0",
          marginBottom: "20px",
          background: "#161b22",
          borderRadius: "10px",
          border: "1px solid #30363d",
          overflow: "hidden"
        }}>
          {[
            { id: "ref", label: "📖 카운터 정리" },
            { id: "formula", label: "⚡ 공식표" },
            { id: "quiz", label: `✏️ 퀴즈 (${quizzes.length})` }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1,
                padding: "12px 8px",
                border: "none",
                background: tab === t.id ? "#6A1B9A" : "transparent",
                color: tab === t.id ? "#fff" : "#8b949e",
                fontWeight: tab === t.id ? 700 : 400,
                cursor: "pointer",
                fontSize: "12px",
                transition: "all 0.15s"
              }}
            >{t.label}</button>
          ))}
        </div>

        {tab === "ref" && (
          <div>
            <div style={{
              padding: "12px 14px",
              background: "#161b22",
              borderRadius: "8px",
              marginBottom: "14px",
              border: "1px solid #30363d",
              fontSize: "12px",
              color: "#8b949e",
              lineHeight: "1.7"
            }}>
              <strong style={{ color: "#FFB300" }}>핵심 암기</strong>: 리플/동기=2ⁿ, 링=n, 존슨=2n, MOD-N=⌈log₂N⌉개 FF
              <br />카드를 눌러 상세 내용을 확인하세요. 존슨 카운터가 가장 빈출!
            </div>
            {counters.map(c => (
              <CounterRef
                key={c.id}
                counter={c}
                isOpen={!!openCounters[c.id]}
                onToggle={() => toggleCounter(c.id)}
              />
            ))}
          </div>
        )}

        {tab === "formula" && (
          <div>
            <div style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "16px",
              border: "2px solid #FFB300"
            }}>
              <div style={{ fontWeight: 700, fontSize: "15px", color: "#E65100", marginBottom: "14px" }}>
                ⚡ 카운터 공식 비교표
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                <thead>
                  <tr style={{ background: "#FFF8E1" }}>
                    <th style={{ padding: "10px", textAlign: "left", borderBottom: "2px solid #FFB300", fontSize: "12px" }}>카운터</th>
                    <th style={{ padding: "10px", textAlign: "center", borderBottom: "2px solid #FFB300", fontSize: "12px" }}>상태 수</th>
                    <th style={{ padding: "10px", textAlign: "center", borderBottom: "2px solid #FFB300", fontSize: "12px" }}>피드백</th>
                    <th style={{ padding: "10px", textAlign: "center", borderBottom: "2px solid #FFB300", fontSize: "12px" }}>4비트 예</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["리플/동기", "2ⁿ", "없음", "16상태", "#E65100"],
                    ["링", "n", "Q→D", "4상태", "#2E7D32"],
                    ["존슨 ★", "2n", "Q̄→D", "8상태", "#6A1B9A"],
                    ["MOD-N", "N", "리셋", "N상태", "#00695C"],
                    ["업/다운", "2ⁿ", "MUX", "16상태", "#AD1457"],
                  ].map(([name, states, fb, ex, color], i) => (
                    <tr key={i} style={{
                      borderBottom: "1px solid #eee",
                      background: name.includes("★") ? "#F3E5F5" : i % 2 === 0 ? "#fff" : "#fafafa"
                    }}>
                      <td style={{ padding: "10px", fontWeight: 600, color }}>{name}</td>
                      <td style={{ padding: "10px", textAlign: "center", fontFamily: "monospace", fontWeight: 700, fontSize: "15px", color: "#C62828" }}>{states}</td>
                      <td style={{ padding: "10px", textAlign: "center", fontSize: "12px" }}>{fb}</td>
                      <td style={{ padding: "10px", textAlign: "center", fontSize: "12px" }}>{ex}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "16px",
              marginBottom: "16px"
            }}>
              <div style={{ fontWeight: 700, fontSize: "14px", color: "#333", marginBottom: "12px" }}>
                🔑 MOD-N 필요 FF 수 조견표
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
                <thead>
                  <tr style={{ background: "#f0f0f0" }}>
                    <th style={{ padding: "8px", borderBottom: "2px solid #ddd" }}>MOD-N</th>
                    <th style={{ padding: "8px", borderBottom: "2px solid #ddd" }}>FF 수</th>
                    <th style={{ padding: "8px", borderBottom: "2px solid #ddd" }}>리셋?</th>
                    <th style={{ padding: "8px", borderBottom: "2px solid #ddd" }}>비고</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["MOD-6", "3", "필요", ""],
                    ["MOD-8", "3", "불필요", "2³=8"],
                    ["MOD-10", "4", "필요", "BCD"],
                    ["MOD-12", "4", "필요", ""],
                    ["MOD-16", "4", "불필요", "2⁴=16"],
                    ["MOD-60", "6", "필요", ""],
                    ["MOD-100", "7", "필요", ""],
                    ["MOD-256", "8", "불필요", "2⁸=256"],
                  ].map(([mod, ff, reset, note], i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "7px 10px", fontWeight: 600 }}>{mod}</td>
                      <td style={{ padding: "7px 10px", textAlign: "center", fontWeight: 700, color: "#C62828" }}>{ff}</td>
                      <td style={{ padding: "7px 10px", textAlign: "center", fontSize: "12px", color: reset === "불필요" ? "#2E7D32" : "#E65100" }}>{reset}</td>
                      <td style={{ padding: "7px 10px", textAlign: "center", fontSize: "11px", color: "#888" }}>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ marginTop: "10px", fontSize: "12px", color: "#666", lineHeight: "1.6" }}>
                💡 N이 2의 거듭제곱이면 리셋 로직 불필요!
              </div>
            </div>

            <div style={{
              background: "#fff",
              borderRadius: "12px",
              padding: "16px"
            }}>
              <div style={{ fontWeight: 700, fontSize: "14px", color: "#333", marginBottom: "12px" }}>
                📋 존슨 카운터 상태표 (시험 직접 출제)
              </div>
              <div style={{ overflowX: "auto" }}>
                <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px", minWidth: "300px" }}>
                  <thead>
                    <tr style={{ background: "#F3E5F5" }}>
                      <th style={{ padding: "8px", borderBottom: "2px solid #6A1B9A" }}>CLK</th>
                      <th style={{ padding: "8px", borderBottom: "2px solid #6A1B9A" }}>Q3</th>
                      <th style={{ padding: "8px", borderBottom: "2px solid #6A1B9A" }}>Q2</th>
                      <th style={{ padding: "8px", borderBottom: "2px solid #6A1B9A" }}>Q1</th>
                      <th style={{ padding: "8px", borderBottom: "2px solid #6A1B9A" }}>Q0</th>
                      <th style={{ padding: "8px", borderBottom: "2px solid #6A1B9A" }}>설명</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      [0, "0", "0", "0", "0", "초기"],
                      [1, "1", "0", "0", "0", "1 채우기 시작"],
                      [2, "1", "1", "0", "0", ""],
                      [3, "1", "1", "1", "0", ""],
                      [4, "1", "1", "1", "1", "모두 1"],
                      [5, "0", "1", "1", "1", "0 채우기 시작"],
                      [6, "0", "0", "1", "1", ""],
                      [7, "0", "0", "0", "1", ""],
                    ].map(([clk, q3, q2, q1, q0, desc], i) => (
                      <tr key={i} style={{
                        borderBottom: "1px solid #eee",
                        background: i === 0 ? "#fafafa" : i === 4 ? "#FFF8E1" : "#fff"
                      }}>
                        <td style={{ padding: "6px 10px", textAlign: "center", fontWeight: 600 }}>{clk}</td>
                        <td style={{ padding: "6px 10px", textAlign: "center", fontFamily: "monospace", fontWeight: 700, color: q3 === "1" ? "#6A1B9A" : "#ccc" }}>{q3}</td>
                        <td style={{ padding: "6px 10px", textAlign: "center", fontFamily: "monospace", fontWeight: 700, color: q2 === "1" ? "#6A1B9A" : "#ccc" }}>{q2}</td>
                        <td style={{ padding: "6px 10px", textAlign: "center", fontFamily: "monospace", fontWeight: 700, color: q1 === "1" ? "#6A1B9A" : "#ccc" }}>{q1}</td>
                        <td style={{ padding: "6px 10px", textAlign: "center", fontFamily: "monospace", fontWeight: 700, color: q0 === "1" ? "#6A1B9A" : "#ccc" }}>{q0}</td>
                        <td style={{ padding: "6px 10px", fontSize: "11px", color: "#888" }}>{desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div style={{ marginTop: "8px", fontSize: "12px", color: "#6A1B9A", fontWeight: 600 }}>
                패턴: 왼쪽부터 1 채움(CLK 1~4) → 왼쪽부터 0 채움(CLK 5~7) → 반복
              </div>
            </div>
          </div>
        )}

        {tab === "quiz" && (
          <div>
            {answered > 0 && (
              <div style={{
                padding: "10px 14px",
                background: score / answered >= 0.7 ? "#1B5E20" : "#B71C1C",
                borderRadius: "8px",
                marginBottom: "14px",
                color: "#fff",
                fontSize: "14px",
                fontWeight: 600,
                textAlign: "center"
              }}>
                {score}/{answered} 정답 ({Math.round(score / answered * 100)}%)
              </div>
            )}

            <div style={{
              display: "flex",
              gap: "4px",
              flexWrap: "wrap",
              marginBottom: "14px",
              padding: "10px",
              background: "#161b22",
              borderRadius: "8px",
              border: "1px solid #30363d"
            }}>
              {categories.map(cat => {
                const count = cat === "all" ? quizzes.length : quizzes.filter(q => q.category === cat).length;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    style={{
                      padding: "4px 10px",
                      borderRadius: "16px",
                      border: filter === cat ? "2px solid #6A1B9A" : "1px solid #30363d",
                      background: filter === cat ? "#6A1B9A18" : "transparent",
                      color: filter === cat ? "#CE93D8" : "#8b949e",
                      cursor: "pointer",
                      fontSize: "11px",
                      fontWeight: filter === cat ? 600 : 400
                    }}
                  >{cat === "all" ? "전체" : cat} ({count})</button>
                );
              })}
            </div>

            {filteredQuizzes.map(quiz => (
              <Quiz key={quiz.id} quiz={quiz} onAnswer={handleAnswer} />
            ))}
          </div>
        )}

        <div style={{
          textAlign: "center",
          padding: "20px",
          color: "#484f58",
          fontSize: "12px"
        }}>
          카운터 유형 · 컴퓨터시스템기사 실기 대비 · 2026
        </div>
      </div>
    </div>
  );
}
