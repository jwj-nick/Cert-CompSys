import { useState, useCallback } from 'react';

const CONDITIONS = [
  { name: '상호배제 (Mutual Exclusion)', desc: '자원은 한 번에 하나의 프로세스만 사용 가능', prevention: '자원 공유 허용 (실질적으로 어려움)' },
  { name: '점유와 대기 (Hold & Wait)', desc: '자원을 점유한 채 다른 자원을 기다림', prevention: '필요한 자원을 한꺼번에 요청' },
  { name: '비선점 (No Preemption)', desc: '점유한 자원을 강제로 빼앗을 수 없음', prevention: '자원 선점 허용' },
  { name: '환형 대기 (Circular Wait)', desc: 'P1→P2→P3→P1 순환 대기 형성', prevention: '자원에 번호 부여, 오름차순만 요청' },
];

const CONDITION_QUIZ = [
  { q: '프로세스가 자원을 가진 채로 다른 자원을 요청하며 기다린다', answer: 1 },
  { q: '한 자원을 동시에 두 프로세스가 사용할 수 없다', answer: 0 },
  { q: '운영체제가 프로세스의 자원을 강제 회수할 수 없다', answer: 2 },
  { q: 'P1이 P2의 자원을, P2가 P3의 자원을, P3이 P1의 자원을 기다린다', answer: 3 },
  { q: '자원에 순서를 매기고 오름차순으로만 요청하면 예방된다', answer: 3 },
  { q: '필요 자원을 한꺼번에 요청하면 예방 가능한 조건', answer: 1 },
];

// Banker's algorithm problems
const BANKER_PROBLEMS = [
  {
    name: '문제 1',
    processes: ['P0', 'P1', 'P2', 'P3'],
    resources: ['A', 'B', 'C'],
    max: [[7,5,3],[3,2,2],[9,0,2],[2,2,2]],
    alloc: [[0,1,0],[2,0,0],[3,0,2],[2,1,1]],
    avail: [3,3,2],
    safeSeq: 'P1, P3, P0, P2',
  },
  {
    name: '문제 2',
    processes: ['P0', 'P1', 'P2'],
    resources: ['A', 'B'],
    max: [[6,4],[4,2],[3,3]],
    alloc: [[1,0],[2,1],[1,1]],
    avail: [2,1],
    safeSeq: 'P1, P0, P2',
  },
];

export default function DeadlockQuiz() {
  const [tab, setTab] = useState('conditions');
  const [cqIdx, setCqIdx] = useState(0);
  const [cqSelected, setCqSelected] = useState(null);
  const [cqScore, setCqScore] = useState({ correct: 0, total: 0 });
  const [bpIdx, setBpIdx] = useState(0);
  const [showBanker, setShowBanker] = useState(false);

  const cq = CONDITION_QUIZ[cqIdx];
  const bp = BANKER_PROBLEMS[bpIdx];

  const need = bp.max.map((m, i) => m.map((v, j) => v - bp.alloc[i][j]));

  const checkCondition = useCallback((ans) => {
    setCqSelected(ans);
    setCqScore(s => ({ correct: s.correct + (ans === cq.answer ? 1 : 0), total: s.total + 1 }));
  }, [cq]);

  const nextCq = useCallback(() => {
    setCqIdx((cqIdx + 1) % CONDITION_QUIZ.length);
    setCqSelected(null);
  }, [cqIdx]);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['conditions', '4조건 학습'], ['quiz', '조건 매칭 퀴즈'], ['banker', '은행원 알고리즘']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ padding: '8px 20px', borderRadius: 8, border: tab === id ? '2px solid #2563eb' : '1px solid #ddd', background: tab === id ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: tab === id ? 700 : 400 }}>
            {label}
          </button>
        ))}
        {tab === 'quiz' && (
          <div style={{ flex: 1, textAlign: 'right', fontSize: 14, color: '#64748b', alignSelf: 'center' }}>
            {cqScore.correct}/{cqScore.total}
          </div>
        )}
      </div>

      {tab === 'conditions' && (
        <div style={{ display: 'grid', gap: 12 }}>
          {CONDITIONS.map((c, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#2563eb', marginBottom: 6 }}>{i + 1}. {c.name}</div>
              <div style={{ fontSize: 14, color: '#334155', marginBottom: 6 }}>{c.desc}</div>
              <div style={{ fontSize: 13, color: '#16a34a' }}>예방: {c.prevention}</div>
            </div>
          ))}
          <div style={{ background: '#fffbeb', borderRadius: 10, padding: 12, fontSize: 13, color: '#92400e', border: '1px solid #fde68a' }}>
            <strong>교착상태 해결 전략:</strong> 예방(Prevention) → 4조건 중 하나 제거 | 회피(Avoidance) → 은행원 알고리즘 | 탐지(Detection) → 자원할당 그래프 | 복구(Recovery) → 프로세스 종료/자원 선점
          </div>
        </div>
      )}

      {tab === 'quiz' && (
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 8 }}>문제 {cqIdx + 1} / {CONDITION_QUIZ.length}</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 16 }}>다음 설명에 해당하는 교착상태 조건은?</div>
          <div style={{ fontSize: 15, marginBottom: 16, padding: 12, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0' }}>
            "{cq.q}"
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {CONDITIONS.map((c, i) => {
              const isSelected = cqSelected === i;
              const isCorrect = i === cq.answer;
              let bg = '#fff', border = '1px solid #ddd', color = '#334155';
              if (cqSelected !== null) {
                if (isCorrect) { bg = '#f0fdf4'; border = '2px solid #16a34a'; color = '#16a34a'; }
                else if (isSelected && !isCorrect) { bg = '#fef2f2'; border = '2px solid #dc2626'; color = '#dc2626'; }
              }
              return (
                <button key={i} onClick={() => cqSelected === null && checkCondition(i)} disabled={cqSelected !== null}
                  style={{ padding: '10px 16px', borderRadius: 8, border, background: bg, color, cursor: cqSelected ? 'default' : 'pointer', fontSize: 14, fontWeight: 600, textAlign: 'left' }}>
                  {c.name}
                </button>
              );
            })}
          </div>
          {cqSelected !== null && (
            <button onClick={nextCq} style={{ marginTop: 16, padding: '8px 20px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14 }}>
              다음 문제 →
            </button>
          )}
        </div>
      )}

      {tab === 'banker' && (
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            {BANKER_PROBLEMS.map((p, i) => (
              <button key={i} onClick={() => { setBpIdx(i); setShowBanker(false); }}
                style={{ padding: '6px 14px', borderRadius: 8, border: bpIdx === i ? '2px solid #7c3aed' : '1px solid #ddd', background: bpIdx === i ? '#faf5ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
                {p.name}
              </button>
            ))}
          </div>

          <div style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e5e7eb', marginBottom: 12 }}>
            <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 12 }}>Available: [{bp.avail.join(', ')}]</div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
              <thead>
                <tr style={{ background: '#f1f5f9' }}>
                  <th style={thS}>프로세스</th>
                  {bp.resources.map(r => <th key={`max-${r}`} style={thS}>Max({r})</th>)}
                  {bp.resources.map(r => <th key={`alloc-${r}`} style={thS}>Alloc({r})</th>)}
                  {bp.resources.map(r => <th key={`need-${r}`} style={thS}>Need({r})</th>)}
                </tr>
              </thead>
              <tbody>
                {bp.processes.map((p, i) => (
                  <tr key={p}>
                    <td style={tdS}>{p}</td>
                    {bp.max[i].map((v, j) => <td key={`m${j}`} style={tdS}>{v}</td>)}
                    {bp.alloc[i].map((v, j) => <td key={`a${j}`} style={tdS}>{v}</td>)}
                    {need[i].map((v, j) => <td key={`n${j}`} style={{ ...tdS, fontWeight: 700, color: '#2563eb' }}>{v}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            <button onClick={() => setShowBanker(!showBanker)}
              style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: showBanker ? '#16a34a' : '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
              {showBanker ? '정답 숨기기' : '안전 순서열 보기'}
            </button>
          </div>

          {showBanker && (
            <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 16, border: '1px solid #bbf7d0' }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: '#16a34a', marginBottom: 8 }}>
                안전 순서열: {bp.safeSeq}
              </div>
              <div style={{ fontSize: 13, color: '#166534' }}>
                Need ≤ Available인 프로세스부터 실행 → 완료 후 Alloc 반환 → 반복<br />
                모든 프로세스 완료 가능 → 안전 상태 (Safe State)
              </div>
            </div>
          )}

          <div style={{ marginTop: 12, background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
            <strong>은행원 알고리즘:</strong> Need = Max - Allocation | Need ≤ Available → 실행 가능 → 자원 반환 후 Available 갱신<br />
            <strong>핵심:</strong> 안전 상태에서만 자원 할당 → 교착상태 회피
          </div>
        </div>
      )}
    </div>
  );
}

const thS = { padding: '8px 6px', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontSize: 12 };
const tdS = { padding: '8px 6px', textAlign: 'center', borderBottom: '1px solid #f1f5f9' };
