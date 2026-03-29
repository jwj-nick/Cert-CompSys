import { useState, useCallback, useMemo } from "react";

const algorithms = [
  {
    id: "fcfs",
    name: "FCFS",
    fullName: "First Come First Served",
    desc: "요청 순서대로 처리. 가장 단순하지만 비효율적",
    formula: "이동거리 = |현재 - 다음| 을 순서대로 누적",
    color: "#E65100"
  },
  {
    id: "sstf",
    name: "SSTF",
    fullName: "Shortest Seek Time First",
    desc: "현재 헤드에서 가장 가까운 요청부터 처리",
    formula: "매번 현재 위치에서 가장 가까운 트랙 선택",
    color: "#1565C0"
  },
  {
    id: "scan",
    name: "SCAN",
    fullName: "SCAN (엘리베이터)",
    desc: "한 방향으로 끝까지 이동 후 반대 방향. 끝(0 또는 최대)까지 감",
    formula: "진행방향 끝까지 → 반대방향으로 나머지 처리",
    color: "#2E7D32"
  },
  {
    id: "cscan",
    name: "C-SCAN",
    fullName: "Circular SCAN",
    desc: "한 방향으로만 서비스. 끝에 도달하면 반대쪽 끝으로 즉시 이동",
    formula: "한 방향 끝 → 반대쪽 끝으로 점프 → 같은 방향 계속",
    color: "#6A1B9A"
  },
  {
    id: "look",
    name: "LOOK",
    fullName: "LOOK",
    desc: "SCAN과 유사하나 요청이 있는 곳까지만 이동 (끝까지 안 감)",
    formula: "진행방향 마지막 요청까지 → 반대방향 마지막 요청까지",
    color: "#00695C"
  },
  {
    id: "clook",
    name: "C-LOOK",
    fullName: "Circular LOOK",
    desc: "C-SCAN과 유사하나 요청이 있는 곳까지만 이동",
    formula: "한 방향 마지막 요청 → 반대쪽 첫 요청으로 점프 → 같은 방향",
    color: "#AD1457"
  }
];

function solveFCFS(queue, head) {
  let current = head;
  let total = 0;
  const order = [];
  const distances = [];
  for (const req of queue) {
    const d = Math.abs(current - req);
    total += d;
    order.push(req);
    distances.push(d);
    current = req;
  }
  return { total, order, distances };
}

function solveSSTF(queue, head) {
  let current = head;
  let total = 0;
  const remaining = [...queue];
  const order = [];
  const distances = [];
  while (remaining.length > 0) {
    let minDist = Infinity;
    let minIdx = 0;
    for (let i = 0; i < remaining.length; i++) {
      const d = Math.abs(current - remaining[i]);
      if (d < minDist) {
        minDist = d;
        minIdx = i;
      }
    }
    total += minDist;
    order.push(remaining[minIdx]);
    distances.push(minDist);
    current = remaining[minIdx];
    remaining.splice(minIdx, 1);
  }
  return { total, order, distances };
}

function solveSCAN(queue, head, direction, maxTrack) {
  let current = head;
  let total = 0;
  const sorted = [...queue].sort((a, b) => a - b);
  const order = [];
  const distances = [];

  if (direction === "up") {
    const upper = sorted.filter(x => x >= head);
    const lower = sorted.filter(x => x < head).reverse();
    const seq = [...upper, maxTrack, ...lower];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  } else {
    const lower = sorted.filter(x => x <= head).reverse();
    const upper = sorted.filter(x => x > head);
    const seq = [...lower, 0, ...upper];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  }
  return { total, order, distances };
}

function solveCSCAN(queue, head, direction, maxTrack) {
  let current = head;
  let total = 0;
  const sorted = [...queue].sort((a, b) => a - b);
  const order = [];
  const distances = [];

  if (direction === "up") {
    const upper = sorted.filter(x => x >= head);
    const lower = sorted.filter(x => x < head);
    const seq = [...upper, maxTrack, 0, ...lower];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  } else {
    const lower = sorted.filter(x => x <= head).reverse();
    const upper = sorted.filter(x => x > head).reverse();
    const seq = [...lower, 0, maxTrack, ...upper];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  }
  return { total, order, distances };
}

function solveLOOK(queue, head, direction) {
  let current = head;
  let total = 0;
  const sorted = [...queue].sort((a, b) => a - b);
  const order = [];
  const distances = [];

  if (direction === "up") {
    const upper = sorted.filter(x => x >= head);
    const lower = sorted.filter(x => x < head).reverse();
    const seq = [...upper, ...lower];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  } else {
    const lower = sorted.filter(x => x <= head).reverse();
    const upper = sorted.filter(x => x > head);
    const seq = [...lower, ...upper];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  }
  return { total, order, distances };
}

function solveCLOOK(queue, head, direction) {
  let current = head;
  let total = 0;
  const sorted = [...queue].sort((a, b) => a - b);
  const order = [];
  const distances = [];

  if (direction === "up") {
    const upper = sorted.filter(x => x >= head);
    const lower = sorted.filter(x => x < head);
    const seq = [...upper, ...lower];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  } else {
    const lower = sorted.filter(x => x <= head).reverse();
    const upper = sorted.filter(x => x > head).reverse();
    const seq = [...lower, ...upper];
    for (const req of seq) {
      const d = Math.abs(current - req);
      total += d;
      order.push(req);
      distances.push(d);
      current = req;
    }
  }
  return { total, order, distances };
}

const examProblems = [
  {
    id: 1,
    title: "기본 FCFS vs SSTF 비교",
    difficulty: "★★",
    question: "헤드 위치: 50, 요청 큐: 82, 170, 43, 140, 24, 16, 190\n트랙 범위: 0~199\n\nFCFS와 SSTF의 총 이동거리를 각각 구하시오.",
    queue: [82, 170, 43, 140, 24, 16, 190],
    head: 50,
    maxTrack: 199,
    algorithms: ["fcfs", "sstf"],
    direction: "up"
  },
  {
    id: 2,
    title: "SCAN 알고리즘 (바깥쪽 이동)",
    difficulty: "★★★",
    question: "헤드 위치: 53, 요청 큐: 98, 183, 37, 122, 14, 124, 65, 67\n트랙 범위: 0~199, 헤드 이동방향: 바깥쪽(증가)\n\nSCAN의 서비스 순서와 총 이동거리를 구하시오.",
    queue: [98, 183, 37, 122, 14, 124, 65, 67],
    head: 53,
    maxTrack: 199,
    algorithms: ["scan"],
    direction: "up"
  },
  {
    id: 3,
    title: "C-SCAN vs LOOK 비교",
    difficulty: "★★★",
    question: "헤드 위치: 100, 요청 큐: 55, 58, 39, 18, 90, 160, 150, 38, 184\n트랙 범위: 0~199, 헤드 이동방향: 바깥쪽(증가)\n\nC-SCAN과 LOOK의 총 이동거리를 각각 구하시오.",
    queue: [55, 58, 39, 18, 90, 160, 150, 38, 184],
    head: 100,
    maxTrack: 199,
    algorithms: ["cscan", "look"],
    direction: "up"
  },
  {
    id: 4,
    title: "SCAN (안쪽 이동)",
    difficulty: "★★★",
    question: "헤드 위치: 50, 요청 큐: 82, 170, 43, 140, 24, 16, 190\n트랙 범위: 0~199, 헤드 이동방향: 안쪽(감소)\n\nSCAN의 서비스 순서와 총 이동거리를 구하시오.",
    queue: [82, 170, 43, 140, 24, 16, 190],
    head: 50,
    maxTrack: 199,
    algorithms: ["scan"],
    direction: "down"
  },
  {
    id: 5,
    title: "종합 비교 (6개 알고리즘)",
    difficulty: "★★★★",
    question: "헤드 위치: 50, 요청 큐: 98, 183, 37, 122, 14, 124, 65, 67\n트랙 범위: 0~199, 헤드 이동방향: 바깥쪽(증가)\n\n6개 알고리즘의 총 이동거리를 모두 구하시오.\n(FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK)",
    queue: [98, 183, 37, 122, 14, 124, 65, 67],
    head: 50,
    maxTrack: 199,
    algorithms: ["fcfs", "sstf", "scan", "cscan", "look", "clook"],
    direction: "up"
  }
];

function solve(algo, queue, head, direction, maxTrack) {
  switch (algo) {
    case "fcfs": return solveFCFS(queue, head);
    case "sstf": return solveSSTF(queue, head);
    case "scan": return solveSCAN(queue, head, direction, maxTrack);
    case "cscan": return solveCSCAN(queue, head, direction, maxTrack);
    case "look": return solveLOOK(queue, head, direction);
    case "clook": return solveCLOOK(queue, head, direction);
    default: return { total: 0, order: [], distances: [] };
  }
}

function TrackVisualizer({ queue, head, order, maxTrack, color }) {
  const width = 100;
  const toX = (track) => (track / maxTrack) * width;

  return (
    <div style={{ margin: "10px 0", overflow: "hidden" }}>
      <div style={{
        position: "relative",
        height: "40px",
        background: "#f0f0f0",
        borderRadius: "4px",
        border: "1px solid #ddd"
      }}>
        <div style={{
          position: "absolute",
          left: `${toX(head)}%`,
          top: "2px",
          width: "2px",
          height: "36px",
          background: "#C62828",
          zIndex: 2
        }} />
        <div style={{
          position: "absolute",
          left: `calc(${toX(head)}% - 10px)`,
          top: "-16px",
          fontSize: "10px",
          color: "#C62828",
          fontWeight: 700,
          width: "24px",
          textAlign: "center"
        }}>H:{head}</div>

        {queue.map((track, i) => (
          <div key={i} style={{
            position: "absolute",
            left: `calc(${toX(track)}% - 3px)`,
            top: "12px",
            width: "6px",
            height: "16px",
            background: color || "#1565C0",
            borderRadius: "2px",
            opacity: 0.7
          }} />
        ))}
      </div>

      {order && order.length > 0 && (
        <svg width="100%" height="50" viewBox={`0 0 ${maxTrack} 50`} style={{ marginTop: "4px" }}>
          {(() => {
            const points = [head, ...order];
            const lines = [];
            for (let i = 0; i < points.length - 1; i++) {
              const y = 5 + (i / (points.length - 1)) * 40;
              const yNext = 5 + ((i + 1) / (points.length - 1)) * 40;
              lines.push(
                <line
                  key={i}
                  x1={points[i]}
                  y1={y}
                  x2={points[i + 1]}
                  y2={yNext}
                  stroke={color || "#1565C0"}
                  strokeWidth="1.5"
                  opacity="0.6"
                />
              );
            }
            return lines;
          })()}
        </svg>
      )}
    </div>
  );
}

function ProblemSection({ problem }) {
  const [answers, setAnswers] = useState({});
  const [showSolution, setShowSolution] = useState(false);

  const solutions = useMemo(() => {
    const result = {};
    for (const algo of problem.algorithms) {
      result[algo] = solve(algo, problem.queue, problem.head, problem.direction, problem.maxTrack);
    }
    return result;
  }, [problem]);

  const checkAnswer = (algo) => {
    const userVal = parseInt(answers[algo]);
    const correct = solutions[algo].total;
    return userVal === correct;
  };

  const algoInfo = (id) => algorithms.find(a => a.id === id);

  return (
    <div style={{
      background: "#fff",
      borderRadius: "12px",
      marginBottom: "20px",
      overflow: "hidden",
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      border: "1px solid #e0e0e0"
    }}>
      <div style={{
        background: "linear-gradient(135deg, #1a1a2e, #16213e)",
        padding: "14px 16px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        flexWrap: "wrap"
      }}>
        <span style={{
          background: "#FFB300",
          color: "#1a1a2e",
          padding: "3px 10px",
          borderRadius: "20px",
          fontSize: "12px",
          fontWeight: 700
        }}>문제 {problem.id}</span>
        <span style={{ color: "#e6edf3", fontSize: "14px", fontWeight: 600 }}>{problem.title}</span>
        <span style={{ color: "#FFB300", fontSize: "12px" }}>{problem.difficulty}</span>
      </div>

      <div style={{ padding: "16px" }}>
        <pre style={{
          background: "#f8f9fa",
          padding: "14px",
          borderRadius: "8px",
          fontSize: "13px",
          lineHeight: "1.7",
          whiteSpace: "pre-wrap",
          color: "#333",
          border: "1px solid #e9ecef",
          fontFamily: "'Noto Sans KR', sans-serif"
        }}>{problem.question}</pre>

        <div style={{ marginTop: "14px" }}>
          {problem.algorithms.map(algo => {
            const info = algoInfo(algo);
            const userVal = answers[algo] || "";
            const hasAnswer = userVal.trim() !== "";
            const isCorrect = hasAnswer ? checkAnswer(algo) : null;

            return (
              <div key={algo} style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                marginBottom: "8px",
                flexWrap: "wrap"
              }}>
                <span style={{
                  background: info.color,
                  color: "#fff",
                  padding: "3px 10px",
                  borderRadius: "4px",
                  fontSize: "12px",
                  fontWeight: 600,
                  minWidth: "64px",
                  textAlign: "center"
                }}>{info.name}</span>
                <input
                  type="number"
                  value={userVal}
                  onChange={e => setAnswers(prev => ({ ...prev, [algo]: e.target.value }))}
                  placeholder="총 이동거리"
                  style={{
                    width: "120px",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    border: isCorrect === true ? "2px solid #2E7D32" : isCorrect === false ? "2px solid #C62828" : "1px solid #ccc",
                    fontSize: "14px",
                    fontFamily: "monospace",
                    background: isCorrect === true ? "#E8F5E9" : isCorrect === false ? "#FFEBEE" : "#fff",
                    outline: "none"
                  }}
                />
                {isCorrect === true && <span style={{ color: "#2E7D32", fontWeight: 700, fontSize: "14px" }}>✓</span>}
                {isCorrect === false && <span style={{ color: "#C62828", fontSize: "12px" }}>✗ 정답: {solutions[algo].total}</span>}
              </div>
            );
          })}
        </div>

        <div style={{ display: "flex", gap: "8px", marginTop: "14px", flexWrap: "wrap" }}>
          <button
            onClick={() => {
              const newAnswers = {};
              problem.algorithms.forEach(a => { newAnswers[a] = answers[a] || ""; });
              setAnswers(newAnswers);
            }}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "none",
              background: "#1565C0",
              color: "#fff",
              fontWeight: 600,
              cursor: "pointer",
              fontSize: "13px"
            }}
          >채점</button>
          <button
            onClick={() => setShowSolution(!showSolution)}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              background: showSolution ? "#E3F2FD" : "#fafafa",
              cursor: "pointer",
              fontSize: "13px",
              color: "#555"
            }}
          >📝 풀이과정 {showSolution ? "닫기" : "보기"}</button>
          <button
            onClick={() => { setAnswers({}); setShowSolution(false); }}
            style={{
              padding: "8px 16px",
              borderRadius: "6px",
              border: "1px solid #ddd",
              background: "#fafafa",
              cursor: "pointer",
              fontSize: "13px",
              color: "#555"
            }}
          >↻ 초기화</button>
        </div>

        {showSolution && (
          <div style={{ marginTop: "16px" }}>
            {problem.algorithms.map(algo => {
              const info = algoInfo(algo);
              const sol = solutions[algo];
              return (
                <div key={algo} style={{
                  marginBottom: "16px",
                  padding: "14px",
                  background: "#f8f9fa",
                  borderRadius: "8px",
                  borderLeft: `4px solid ${info.color}`
                }}>
                  <div style={{ fontWeight: 700, color: info.color, marginBottom: "8px", fontSize: "14px" }}>
                    {info.name} ({info.fullName})
                  </div>
                  <div style={{ fontSize: "12px", color: "#666", marginBottom: "8px" }}>
                    {info.desc}
                  </div>

                  <TrackVisualizer
                    queue={problem.queue}
                    head={problem.head}
                    order={sol.order}
                    maxTrack={problem.maxTrack}
                    color={info.color}
                  />

                  <div style={{ fontSize: "13px", color: "#333", lineHeight: "1.8" }}>
                    <div><strong>서비스 순서:</strong> {problem.head} → {sol.order.join(" → ")}</div>
                    <div style={{ marginTop: "4px" }}>
                      <strong>이동거리:</strong>{" "}
                      {sol.distances.map((d, i) => (
                        <span key={i}>
                          {i > 0 && " + "}{d}
                        </span>
                      ))}
                    </div>
                    <div style={{
                      marginTop: "6px",
                      padding: "6px 12px",
                      background: `${info.color}15`,
                      borderRadius: "4px",
                      fontWeight: 700,
                      color: info.color
                    }}>
                      총 이동거리 = {sol.total}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("ref");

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
          <h1 style={{
            color: "#e6edf3",
            fontSize: "22px",
            fontWeight: 700,
            margin: 0
          }}>
            디스크 스케줄링 연습
          </h1>
          <p style={{
            color: "#8b949e",
            fontSize: "13px",
            margin: "8px 0 0"
          }}>
            컴퓨터시스템기사 실기 대비 · 6개 알고리즘 · 계산형 문제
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
            { id: "ref", label: "📖 알고리즘 정리" },
            { id: "practice", label: "✏️ 연습문제" }
          ].map(t => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              style={{
                flex: 1,
                padding: "12px",
                border: "none",
                background: tab === t.id ? "#1565C0" : "transparent",
                color: tab === t.id ? "#fff" : "#8b949e",
                fontWeight: tab === t.id ? 700 : 400,
                cursor: "pointer",
                fontSize: "13px",
                transition: "all 0.15s"
              }}
            >{t.label}</button>
          ))}
        </div>

        {tab === "ref" && (
          <div>
            <div style={{
              padding: "14px",
              background: "#161b22",
              borderRadius: "10px",
              border: "1px solid #30363d",
              marginBottom: "16px",
              fontSize: "12px",
              color: "#8b949e",
              lineHeight: "1.8"
            }}>
              <strong style={{ color: "#FFB300" }}>📌 시험 핵심 포인트</strong><br />
              • SCAN vs LOOK: 끝까지 가느냐(SCAN) vs 마지막 요청까지만 가느냐(LOOK)<br />
              • C-SCAN vs C-LOOK: 원형으로 한 방향만 서비스. C-는 Circular의 약자<br />
              • "이동방향" 조건을 반드시 확인 (안쪽/바깥쪽, 증가/감소)<br />
              • SCAN/C-SCAN은 디스크 끝(0 또는 max)까지 이동거리에 포함
            </div>

            {algorithms.map(algo => (
              <div key={algo.id} style={{
                background: "#fff",
                borderRadius: "10px",
                marginBottom: "12px",
                padding: "14px",
                borderLeft: `4px solid ${algo.color}`,
                boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <span style={{
                    background: algo.color,
                    color: "#fff",
                    padding: "2px 10px",
                    borderRadius: "4px",
                    fontSize: "13px",
                    fontWeight: 700
                  }}>{algo.name}</span>
                  <span style={{ fontSize: "12px", color: "#888" }}>{algo.fullName}</span>
                </div>
                <div style={{ fontSize: "13px", color: "#444", marginBottom: "4px" }}>{algo.desc}</div>
                <div style={{
                  fontSize: "12px",
                  color: "#666",
                  background: "#f5f5f5",
                  padding: "6px 10px",
                  borderRadius: "4px",
                  fontFamily: "monospace"
                }}>
                  {algo.formula}
                </div>
              </div>
            ))}

            <div style={{
              background: "#fff",
              borderRadius: "10px",
              padding: "14px",
              marginBottom: "12px",
              boxShadow: "0 1px 4px rgba(0,0,0,0.05)"
            }}>
              <div style={{ fontWeight: 700, fontSize: "14px", color: "#333", marginBottom: "10px" }}>
                🔑 알고리즘 구분 요약
              </div>
              <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "12px" }}>
                <thead>
                  <tr style={{ background: "#f0f0f0" }}>
                    <th style={{ padding: "8px", textAlign: "left", borderBottom: "2px solid #ddd" }}>알고리즘</th>
                    <th style={{ padding: "8px", textAlign: "center", borderBottom: "2px solid #ddd" }}>끝까지?</th>
                    <th style={{ padding: "8px", textAlign: "center", borderBottom: "2px solid #ddd" }}>양방향?</th>
                    <th style={{ padding: "8px", textAlign: "center", borderBottom: "2px solid #ddd" }}>기아현상</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    ["FCFS", "-", "순서대로", "없음"],
                    ["SSTF", "-", "가까운것", "있음"],
                    ["SCAN", "O (끝까지)", "양방향", "없음"],
                    ["C-SCAN", "O (끝까지)", "단방향", "없음"],
                    ["LOOK", "X (요청까지)", "양방향", "없음"],
                    ["C-LOOK", "X (요청까지)", "단방향", "없음"],
                  ].map(([name, end, dir, starve], i) => (
                    <tr key={i} style={{ borderBottom: "1px solid #eee" }}>
                      <td style={{ padding: "6px 8px", fontWeight: 600 }}>{name}</td>
                      <td style={{ padding: "6px 8px", textAlign: "center" }}>{end}</td>
                      <td style={{ padding: "6px 8px", textAlign: "center" }}>{dir}</td>
                      <td style={{ padding: "6px 8px", textAlign: "center" }}>{starve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {tab === "practice" && (
          <div>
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
              📌 총 이동거리(트랙 수)를 숫자로 입력 후 채점하세요. 풀이과정에서 서비스 순서와 시각화도 확인 가능합니다.
            </div>

            {examProblems.map(p => (
              <ProblemSection key={p.id} problem={p} />
            ))}
          </div>
        )}

        <div style={{
          textAlign: "center",
          padding: "20px",
          color: "#484f58",
          fontSize: "12px"
        }}>
          디스크 스케줄링 · 컴퓨터시스템기사 실기 대비 · 2026
        </div>
      </div>
    </div>
  );
}
