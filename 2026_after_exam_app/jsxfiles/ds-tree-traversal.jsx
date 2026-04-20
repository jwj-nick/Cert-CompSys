import { useState, useCallback } from 'react';

const TREES = [
  {
    name: '이진트리 1',
    nodes: [
      { id: 'A', left: 'B', right: 'C', x: 200, y: 40 },
      { id: 'B', left: 'D', right: 'E', x: 120, y: 110 },
      { id: 'C', left: 'F', right: 'G', x: 280, y: 110 },
      { id: 'D', left: null, right: null, x: 80, y: 180 },
      { id: 'E', left: null, right: null, x: 160, y: 180 },
      { id: 'F', left: null, right: null, x: 240, y: 180 },
      { id: 'G', left: null, right: null, x: 320, y: 180 },
    ],
    preorder: 'A B D E C F G',
    inorder: 'D B E A F C G',
    postorder: 'D E B F G C A',
  },
  {
    name: '이진트리 2',
    nodes: [
      { id: 'A', left: 'B', right: 'C', x: 200, y: 40 },
      { id: 'B', left: 'D', right: null, x: 120, y: 110 },
      { id: 'C', left: 'E', right: 'F', x: 280, y: 110 },
      { id: 'D', left: null, right: 'H', x: 80, y: 180 },
      { id: 'E', left: null, right: null, x: 240, y: 180 },
      { id: 'F', left: null, right: null, x: 320, y: 180 },
      { id: 'H', left: null, right: null, x: 120, y: 250 },
    ],
    preorder: 'A B D H C E F',
    inorder: 'D H B A E C F',
    postorder: 'H D B E F C A',
  },
  {
    name: '이진트리 3 (편향)',
    nodes: [
      { id: '1', left: '2', right: '3', x: 200, y: 40 },
      { id: '2', left: '4', right: '5', x: 120, y: 110 },
      { id: '3', left: null, right: '6', x: 280, y: 110 },
      { id: '4', left: '7', right: null, x: 60, y: 180 },
      { id: '5', left: null, right: null, x: 160, y: 180 },
      { id: '6', left: null, right: null, x: 320, y: 180 },
      { id: '7', left: null, right: null, x: 30, y: 250 },
    ],
    preorder: '1 2 4 7 5 3 6',
    inorder: '7 4 2 5 1 3 6',
    postorder: '7 4 5 2 6 3 1',
  },
];

function getTraversalSteps(tree, order) {
  const nodeMap = {};
  tree.nodes.forEach(n => { nodeMap[n.id] = n; });
  const steps = [];
  const visited = [];

  function pre(id) {
    if (!id) return;
    visited.push(id);
    steps.push({ visited: [...visited], current: id, msg: `방문: ${id}`, action: 'visit' });
    pre(nodeMap[id].left);
    pre(nodeMap[id].right);
  }
  function ino(id) {
    if (!id) return;
    ino(nodeMap[id].left);
    visited.push(id);
    steps.push({ visited: [...visited], current: id, msg: `방문: ${id}`, action: 'visit' });
    ino(nodeMap[id].right);
  }
  function post(id) {
    if (!id) return;
    post(nodeMap[id].left);
    post(nodeMap[id].right);
    visited.push(id);
    steps.push({ visited: [...visited], current: id, msg: `방문: ${id}`, action: 'visit' });
  }

  const root = tree.nodes[0].id;
  if (order === 'pre') pre(root);
  else if (order === 'in') ino(root);
  else post(root);

  return steps;
}

export default function TreeTraversal() {
  const [treeIdx, setTreeIdx] = useState(0);
  const [order, setOrder] = useState('pre');
  const [stepIdx, setStepIdx] = useState(-1);
  const [quizMode, setQuizMode] = useState(false);
  const [quizInput, setQuizInput] = useState('');
  const [quizResult, setQuizResult] = useState(null);

  const tree = TREES[treeIdx];
  const steps = getTraversalSteps(tree, order);
  const si = stepIdx === -1 ? steps.length - 1 : Math.min(stepIdx, steps.length - 1);
  const step = steps[si];

  const orderLabel = { pre: '전위 (Pre)', in: '중위 (In)', post: '후위 (Post)' };
  const orderDesc = { pre: '루트 → 왼쪽 → 오른쪽', in: '왼쪽 → 루트 → 오른쪽', post: '왼쪽 → 오른쪽 → 루트' };
  const answerKey = { pre: tree.preorder, in: tree.inorder, post: tree.postorder };

  const checkQuiz = useCallback(() => {
    const correct = answerKey[order];
    const userAns = quizInput.trim().replace(/,/g, ' ').replace(/\s+/g, ' ');
    setQuizResult(userAns === correct ? '정답!' : `오답. 정답: ${correct}`);
  }, [quizInput, order, tree]);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      {/* Tree selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {TREES.map((t, i) => (
          <button key={i} onClick={() => { setTreeIdx(i); setStepIdx(-1); setQuizResult(null); setQuizInput(''); }}
            style={{ padding: '6px 14px', borderRadius: 8, border: treeIdx === i ? '2px solid #7c3aed' : '1px solid #ddd', background: treeIdx === i ? '#faf5ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
            {t.name}
          </button>
        ))}
        <div style={{ borderLeft: '1px solid #ddd', height: 24, margin: '0 4px', alignSelf: 'center' }} />
        <button onClick={() => { setQuizMode(!quizMode); setQuizResult(null); setQuizInput(''); }}
          style={{ padding: '6px 14px', borderRadius: 8, border: quizMode ? '2px solid #dc2626' : '1px solid #ddd', background: quizMode ? '#fef2f2' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: quizMode ? 700 : 400 }}>
          {quizMode ? '퀴즈 모드 ON' : '퀴즈 모드'}
        </button>
      </div>

      {/* Order selector */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {['pre', 'in', 'post'].map(o => (
          <button key={o} onClick={() => { setOrder(o); setStepIdx(-1); setQuizResult(null); setQuizInput(''); }}
            style={{ padding: '8px 20px', borderRadius: 8, border: order === o ? '2px solid #2563eb' : '1px solid #ddd', background: order === o ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: order === o ? 700 : 400 }}>
            {orderLabel[o]}
          </button>
        ))}
        <div style={{ flex: 1, fontSize: 13, color: '#64748b', alignSelf: 'center', textAlign: 'right' }}>
          순서: {orderDesc[order]}
        </div>
      </div>

      {/* SVG Tree */}
      <div style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <svg width="100%" viewBox="0 0 400 280" style={{ display: 'block', maxWidth: 500, margin: '0 auto' }}>
          {/* Edges */}
          {tree.nodes.map(n => {
            const children = [n.left, n.right].filter(Boolean);
            return children.map(cid => {
              const child = tree.nodes.find(nd => nd.id === cid);
              return (
                <line key={`${n.id}-${cid}`} x1={n.x} y1={n.y} x2={child.x} y2={child.y}
                  stroke="#cbd5e1" strokeWidth={2} />
              );
            });
          })}
          {/* Nodes */}
          {tree.nodes.map(n => {
            const visited = step.visited.includes(n.id);
            const isCurrent = !quizMode && step.current === n.id && stepIdx !== -1;
            let fill = '#f1f5f9';
            if (visited && !quizMode) fill = '#dbeafe';
            if (isCurrent) fill = '#fbbf24';
            return (
              <g key={n.id}>
                <circle cx={n.x} cy={n.y} r={22} fill={fill}
                  stroke={isCurrent ? '#d97706' : visited && !quizMode ? '#2563eb' : '#94a3b8'}
                  strokeWidth={isCurrent ? 3 : 2} />
                <text x={n.x} y={n.y + 1} textAnchor="middle" dominantBaseline="middle"
                  fontSize={16} fontWeight={700} fill={visited && !quizMode ? '#1e40af' : '#334155'}>
                  {n.id}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {quizMode ? (
        /* Quiz mode */
        <div style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e5e7eb', marginBottom: 16 }}>
          <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
            {orderLabel[order]} 순회 결과를 입력하세요 (공백으로 구분)
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <input value={quizInput} onChange={e => setQuizInput(e.target.value)}
              placeholder="예: A B D E C F G" disabled={quizResult !== null}
              style={{ flex: 1, padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd', fontSize: 16 }}
              onKeyDown={e => e.key === 'Enter' && !quizResult && checkQuiz()} />
            <button onClick={checkQuiz} disabled={quizResult !== null || !quizInput.trim()}
              style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
              확인
            </button>
          </div>
          {quizResult && (
            <div style={{ marginTop: 12, fontSize: 16, fontWeight: 700, color: quizResult === '정답!' ? '#16a34a' : '#dc2626' }}>
              {quizResult}
            </div>
          )}
        </div>
      ) : (
        <>
          {/* Visit order */}
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 12 }}>
            {step.visited.map((v, i) => (
              <div key={i} style={{ padding: '6px 14px', background: v === step.current && stepIdx !== -1 ? '#fef3c7' : '#eff6ff', borderRadius: 8, fontWeight: 700, fontSize: 16, border: `1px solid ${v === step.current && stepIdx !== -1 ? '#fbbf24' : '#bfdbfe'}` }}>
                {v}
              </div>
            ))}
          </div>

          <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, fontSize: 14, color: '#166534', border: '1px solid #bbf7d0', marginBottom: 12 }}>
            {stepIdx === -1 ? `${orderLabel[order]} 순회 결과: ${answerKey[order]}` : step.msg}
          </div>

          {/* Controls */}
          <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
            <button onClick={() => setStepIdx(0)} disabled={si === 0} style={btnS}>⏮</button>
            <button onClick={() => setStepIdx(Math.max(0, si - 1))} disabled={si === 0} style={btnS}>◀</button>
            <span style={{ fontSize: 13, color: '#64748b', minWidth: 80, textAlign: 'center' }}>{si + 1} / {steps.length}</span>
            <button onClick={() => setStepIdx(si + 1 >= steps.length ? -1 : si + 1)} style={btnS}>▶</button>
            <button onClick={() => setStepIdx(-1)} style={btnS}>⏭</button>
          </div>
        </>
      )}

      {/* Reference */}
      <div style={{ background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 13, color: '#64748b' }}>
        <strong>순회 규칙:</strong><br />
        전위(Pre): <strong>루트</strong> → 왼쪽 → 오른쪽 | 중위(In): 왼쪽 → <strong>루트</strong> → 오른쪽 | 후위(Post): 왼쪽 → 오른쪽 → <strong>루트</strong><br />
        <strong>시험 팁:</strong> 중위+후위 → 트리 복원, 중위+전위 → 트리 복원 (중위는 반드시 필요)
      </div>
    </div>
  );
}

const btnS = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 16 };
