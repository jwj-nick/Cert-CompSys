import { useState, useCallback } from 'react';

const PRESETS = [
  {
    name: '예제 1 (6노드)',
    nodes: [0, 1, 2, 3, 4, 5],
    edges: [[0,1],[0,2],[1,3],[1,4],[2,4],[3,5],[4,5]],
    positions: { 0:[200,30], 1:[100,120], 2:[300,120], 3:[50,220], 4:[200,220], 5:[130,320] },
  },
  {
    name: '예제 2 (7노드)',
    nodes: [0, 1, 2, 3, 4, 5, 6],
    edges: [[0,1],[0,2],[1,3],[1,4],[2,5],[2,6],[3,4],[5,6]],
    positions: { 0:[200,30], 1:[100,120], 2:[300,120], 3:[50,220], 4:[150,220], 5:[250,220], 6:[350,220] },
  },
];

function buildAdj(nodes, edges) {
  const adj = {};
  nodes.forEach(n => adj[n] = []);
  edges.forEach(([u, v]) => { adj[u].push(v); adj[v].push(u); });
  nodes.forEach(n => adj[n].sort((a, b) => a - b));
  return adj;
}

function dfsSteps(adj, start) {
  const visited = new Set();
  const stack = [start];
  const steps = [{ visited: new Set(), stack: [...stack], current: null, order: [], msg: `시작: 스택에 ${start} push` }];
  const order = [];
  while (stack.length > 0) {
    const node = stack.pop();
    if (visited.has(node)) {
      steps.push({ visited: new Set(visited), stack: [...stack], current: node, order: [...order], msg: `${node}은 이미 방문 → skip` });
      continue;
    }
    visited.add(node);
    order.push(node);
    steps.push({ visited: new Set(visited), stack: [...stack], current: node, order: [...order], msg: `pop ${node} → 방문! 순서: [${order.join(',')}]` });
    const neighbors = [...adj[node]].reverse();
    neighbors.forEach(n => {
      if (!visited.has(n)) stack.push(n);
    });
    steps.push({ visited: new Set(visited), stack: [...stack], current: node, order: [...order], msg: `${node}의 이웃 ${adj[node].filter(n => !visited.has(n)).join(',')} push → 스택: [${[...stack].join(',')}]` });
  }
  steps.push({ visited: new Set(visited), stack: [], current: null, order: [...order], msg: `DFS 완료! 방문 순서: [${order.join(' → ')}]` });
  return steps;
}

function bfsSteps(adj, start) {
  const visited = new Set([start]);
  const queue = [start];
  const steps = [{ visited: new Set(visited), queue: [...queue], current: null, order: [], msg: `시작: 큐에 ${start} enqueue` }];
  const order = [];
  while (queue.length > 0) {
    const node = queue.shift();
    order.push(node);
    steps.push({ visited: new Set(visited), queue: [...queue], current: node, order: [...order], msg: `dequeue ${node} → 방문! 순서: [${order.join(',')}]` });
    const neighbors = adj[node].filter(n => !visited.has(n));
    neighbors.forEach(n => { visited.add(n); queue.push(n); });
    if (neighbors.length > 0) {
      steps.push({ visited: new Set(visited), queue: [...queue], current: node, order: [...order], msg: `${node}의 이웃 ${neighbors.join(',')} enqueue → 큐: [${queue.join(',')}]` });
    }
  }
  steps.push({ visited: new Set(visited), queue: [], current: null, order: [...order], msg: `BFS 완료! 방문 순서: [${order.join(' → ')}]` });
  return steps;
}

export default function GraphTraversal() {
  const [preset, setPreset] = useState(PRESETS[0]);
  const [mode, setMode] = useState('DFS');
  const [startNode, setStartNode] = useState(0);
  const [steps, setSteps] = useState(() => {
    const adj = buildAdj(PRESETS[0].nodes, PRESETS[0].edges);
    return dfsSteps(adj, 0);
  });
  const [stepIdx, setStepIdx] = useState(0);

  const run = useCallback((p, m, s) => {
    const adj = buildAdj(p.nodes, p.edges);
    const st = m === 'DFS' ? dfsSteps(adj, s) : bfsSteps(adj, s);
    setSteps(st);
    setStepIdx(0);
  }, []);

  const step = steps[stepIdx];
  const R = 22;

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        {PRESETS.map((p, i) => (
          <button key={i} onClick={() => { setPreset(p); setStartNode(p.nodes[0]); run(p, mode, p.nodes[0]); }}
            style={{ padding: '6px 14px', borderRadius: 8, border: preset === p ? '2px solid #2563eb' : '1px solid #ddd', background: preset === p ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
            {p.name}
          </button>
        ))}
        <div style={{ borderLeft: '1px solid #ddd', height: 24, margin: '0 4px' }} />
        {['DFS', 'BFS'].map(m => (
          <button key={m} onClick={() => { setMode(m); run(preset, m, startNode); }}
            style={{ padding: '6px 14px', borderRadius: 8, border: mode === m ? '2px solid #16a34a' : '1px solid #ddd', background: mode === m ? '#f0fdf4' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: mode === m ? 700 : 400 }}>
            {m}
          </button>
        ))}
        <div style={{ borderLeft: '1px solid #ddd', height: 24, margin: '0 4px' }} />
        <span style={{ fontSize: 13, color: '#64748b' }}>시작:</span>
        <select value={startNode} onChange={e => { const s = Number(e.target.value); setStartNode(s); run(preset, mode, s); }}
          style={{ padding: '4px 8px', borderRadius: 6, border: '1px solid #ddd', fontSize: 13 }}>
          {preset.nodes.map(n => <option key={n} value={n}>{n}</option>)}
        </select>
      </div>

      <div style={{ display: 'flex', gap: 16 }}>
        <div style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', flex: 1 }}>
          <svg width="100%" viewBox="0 0 400 360" style={{ display: 'block' }}>
            {preset.edges.map(([u, v], i) => {
              const [x1, y1] = preset.positions[u];
              const [x2, y2] = preset.positions[v];
              return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#cbd5e1" strokeWidth={2} />;
            })}
            {preset.nodes.map(n => {
              const [x, y] = preset.positions[n];
              const isCurrent = step.current === n;
              const isVisited = step.visited.has(n);
              const fill = isCurrent ? '#f59e0b' : isVisited ? '#22c55e' : '#e2e8f0';
              const stroke = isCurrent ? '#d97706' : isVisited ? '#16a34a' : '#94a3b8';
              return (
                <g key={n}>
                  <circle cx={x} cy={y} r={R} fill={fill} stroke={stroke} strokeWidth={2.5} />
                  <text x={x} y={y + 5} textAnchor="middle" fontSize={14} fontWeight={700} fill={isVisited ? '#fff' : '#334155'}>{n}</text>
                </g>
              );
            })}
          </svg>
        </div>

        <div style={{ width: 200, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ background: '#fff', borderRadius: 10, padding: 12, border: '1px solid #e5e7eb' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 6 }}>{mode === 'DFS' ? '스택 (Stack)' : '큐 (Queue)'}</div>
            <div style={{ display: 'flex', flexDirection: mode === 'DFS' ? 'column-reverse' : 'column', gap: 4, minHeight: 60 }}>
              {(mode === 'DFS' ? step.stack : step.queue).map((n, i) => (
                <div key={i} style={{ padding: '4px 8px', background: '#eff6ff', borderRadius: 6, fontSize: 14, fontWeight: 600, textAlign: 'center', border: '1px solid #bfdbfe' }}>{n}</div>
              ))}
              {(mode === 'DFS' ? step.stack : step.queue).length === 0 && <div style={{ color: '#94a3b8', fontSize: 13, textAlign: 'center' }}>비어있음</div>}
            </div>
          </div>
          <div style={{ background: '#fff', borderRadius: 10, padding: 12, border: '1px solid #e5e7eb' }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 6 }}>방문 순서</div>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#16a34a', wordBreak: 'break-all' }}>
              {step.order.length > 0 ? step.order.join(' → ') : '-'}
            </div>
          </div>
        </div>
      </div>

      <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, marginTop: 12, fontSize: 14, color: '#166534', border: '1px solid #bbf7d0', minHeight: 24 }}>
        {step.msg}
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12 }}>
        <button onClick={() => setStepIdx(0)} disabled={stepIdx === 0} style={btnS}>⏮</button>
        <button onClick={() => setStepIdx(Math.max(0, stepIdx - 1))} disabled={stepIdx === 0} style={btnS}>◀</button>
        <span style={{ fontSize: 13, color: '#64748b', minWidth: 80, textAlign: 'center' }}>{stepIdx + 1} / {steps.length}</span>
        <button onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))} disabled={stepIdx === steps.length - 1} style={btnS}>▶</button>
        <button onClick={() => setStepIdx(steps.length - 1)} disabled={stepIdx === steps.length - 1} style={btnS}>⏭</button>
      </div>

      <div style={{ marginTop: 12, fontSize: 12, color: '#64748b', display: 'flex', gap: 16 }}>
        <span>DFS: 스택(LIFO) 사용, 깊이 우선</span>
        <span>BFS: 큐(FIFO) 사용, 너비 우선</span>
      </div>
    </div>
  );
}

const btnS = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 16 };
