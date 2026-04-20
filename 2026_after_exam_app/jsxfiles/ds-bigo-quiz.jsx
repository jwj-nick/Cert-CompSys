import { useState, useCallback } from 'react';

const BIGO_QUESTIONS = [
  { code: `x = arr[5];`, answer: 'O(1)', hint: '배열 인덱스 접근 = 상수 시간' },
  { code: `for (i = 0; i < n; i++)\n  sum += arr[i];`, answer: 'O(n)', hint: '단일 for문 → n번 반복' },
  { code: `for (i = 0; i < n; i++)\n  for (j = 0; j < n; j++)\n    matrix[i][j] = 0;`, answer: 'O(n²)', hint: '이중 for문 → n × n' },
  { code: `i = n;\nwhile (i > 0) {\n  i = i / 2;\n}`, answer: 'O(log n)', hint: '반씩 줄어듦 → log₂n번' },
  { code: `for (i = 0; i < n; i++) {\n  j = n;\n  while (j > 0)\n    j = j / 2;\n}`, answer: 'O(n log n)', hint: '외부 n번 × 내부 log n번' },
  { code: `for (i = 1; i <= n; i = i * 2)\n  print(i);`, answer: 'O(log n)', hint: 'i가 2배씩 증가 → log₂n번' },
  { code: `for (i = 0; i < n; i++)\n  for (j = i; j < n; j++)\n    sum++;`, answer: 'O(n²)', hint: 'n+(n-1)+...+1 = n(n+1)/2 = O(n²)' },
  { code: `for (i = 0; i < n; i++)\n  for (j = 0; j < n; j++)\n    for (k = 0; k < n; k++)\n      a++;`, answer: 'O(n³)', hint: '삼중 for문 → n × n × n' },
  { code: `int fib(int n) {\n  if (n <= 1) return n;\n  return fib(n-1) + fib(n-2);\n}`, answer: 'O(2ⁿ)', hint: '재귀 2갈래 → 지수적 증가' },
  { code: `// 퀵 정렬 (평균)`, answer: 'O(n log n)', hint: '분할 log n번 × 각 분할 n번 비교' },
  { code: `// 퀵 정렬 (최악)`, answer: 'O(n²)', hint: '이미 정렬된 데이터 + 편향 피벗' },
  { code: `// 병합 정렬 (항상)`, answer: 'O(n log n)', hint: '분할 log n번 × 병합 n번 — 최악도 동일' },
  { code: `// 이진 탐색`, answer: 'O(log n)', hint: '반씩 줄이며 탐색, 정렬 필수' },
  { code: `// 해시 탐색 (평균)`, answer: 'O(1)', hint: '해시 함수로 직접 접근' },
];

const MCCABE_QUESTIONS = [
  { e: 8, n: 6, answer: 4, hint: 'V = E - N + 2 = 8 - 6 + 2 = 4' },
  { e: 12, n: 9, answer: 5, hint: 'V = 12 - 9 + 2 = 5' },
  { e: 15, n: 12, answer: 5, hint: 'V = 15 - 12 + 2 = 5' },
  { e: 10, n: 8, answer: 4, hint: 'V = 10 - 8 + 2 = 4' },
  { desc: 'if문 3개, while문 2개, &&연산 1개', answer: 7, hint: 'V = 조건문 개수 + 1 = (3+2+1) + 1 = 7' },
  { desc: 'if문 2개, for문 1개', answer: 4, hint: 'V = (2+1) + 1 = 4' },
  { desc: 'switch문 case 5개, if문 1개', answer: 7, hint: 'V = (5+1) + 1 = 7' },
];

const CHOICES = ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n²)', 'O(n³)', 'O(2ⁿ)', 'O(n!)'];

export default function BigOQuiz() {
  const [tab, setTab] = useState('bigo');
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });

  const questions = tab === 'bigo' ? BIGO_QUESTIONS : MCCABE_QUESTIONS;
  const q = questions[qIdx];

  const check = useCallback((ans) => {
    setSelected(ans);
    const correct = tab === 'bigo' ? ans === q.answer : Number(ans) === q.answer;
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
  }, [q, tab]);

  const next = useCallback(() => {
    setQIdx((qIdx + 1) % questions.length);
    setSelected(null);
    setShowHint(false);
  }, [qIdx, questions.length]);

  const [mccabeInput, setMccabeInput] = useState('');

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['bigo', '빅오 판단'], ['mccabe', 'McCabe 복잡도']].map(([id, label]) => (
          <button key={id} onClick={() => { setTab(id); setQIdx(0); setSelected(null); setShowHint(false); setMccabeInput(''); }}
            style={{ padding: '8px 20px', borderRadius: 8, border: tab === id ? '2px solid #2563eb' : '1px solid #ddd', background: tab === id ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: tab === id ? 700 : 400 }}>
            {label}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 14, color: '#64748b', alignSelf: 'center' }}>
          {score.correct}/{score.total} 정답
        </div>
      </div>

      <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <div style={{ fontSize: 13, color: '#64748b', marginBottom: 8 }}>문제 {qIdx + 1} / {questions.length}</div>

        {tab === 'bigo' ? (
          <>
            <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>다음 코드의 시간 복잡도는?</div>
            <pre style={{ background: '#1e293b', color: '#e2e8f0', padding: 16, borderRadius: 8, fontSize: 14, lineHeight: 1.6, overflow: 'auto' }}>
              {q.code}
            </pre>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 16 }}>
              {CHOICES.map(c => {
                const isSelected = selected === c;
                const isCorrect = c === q.answer;
                let bg = '#fff', border = '1px solid #ddd', color = '#334155';
                if (selected !== null) {
                  if (isCorrect) { bg = '#f0fdf4'; border = '2px solid #16a34a'; color = '#16a34a'; }
                  else if (isSelected && !isCorrect) { bg = '#fef2f2'; border = '2px solid #dc2626'; color = '#dc2626'; }
                }
                return (
                  <button key={c} onClick={() => !selected && check(c)} disabled={selected !== null}
                    style={{ padding: '10px 18px', borderRadius: 8, border, background: bg, color, cursor: selected ? 'default' : 'pointer', fontSize: 15, fontWeight: 600 }}>
                    {c}
                  </button>
                );
              })}
            </div>
          </>
        ) : (
          <>
            {q.desc ? (
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
                프로그램에 {q.desc}가 있다. McCabe 순환 복잡도 V(G)는?
              </div>
            ) : (
              <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>
                간선(E) = {q.e}, 노드(N) = {q.n}인 제어 흐름 그래프의 순환 복잡도 V(G)는?
              </div>
            )}
            <div style={{ fontSize: 13, color: '#64748b', marginBottom: 12 }}>공식: V = E - N + 2 또는 V = 조건문 + 1</div>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
              <input type="number" value={mccabeInput} onChange={e => setMccabeInput(e.target.value)} disabled={selected !== null}
                placeholder="답 입력" style={{ padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd', fontSize: 16, width: 120 }} />
              <button onClick={() => { check(mccabeInput); }} disabled={selected !== null || !mccabeInput}
                style={{ padding: '10px 20px', borderRadius: 8, border: '1px solid #2563eb', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14 }}>
                확인
              </button>
            </div>
            {selected !== null && (
              <div style={{ marginTop: 12, fontSize: 15, fontWeight: 700, color: Number(selected) === q.answer ? '#16a34a' : '#dc2626' }}>
                {Number(selected) === q.answer ? '정답!' : `오답. 정답: ${q.answer}`}
              </div>
            )}
          </>
        )}
      </div>

      {/* Hint & Next */}
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => setShowHint(true)} style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: 13 }}>
          힌트 보기
        </button>
        <button onClick={next} style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #2563eb', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 13 }}>
          다음 문제 →
        </button>
      </div>

      {showHint && (
        <div style={{ marginTop: 12, background: '#fffbeb', borderRadius: 10, padding: 12, fontSize: 14, color: '#92400e', border: '1px solid #fde68a' }}>
          {q.hint}
        </div>
      )}

      {/* Quick reference */}
      <div style={{ marginTop: 16, background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
        <strong>빅오 순서:</strong> O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(n³) &lt; O(2ⁿ) &lt; O(n!)
      </div>
    </div>
  );
}
