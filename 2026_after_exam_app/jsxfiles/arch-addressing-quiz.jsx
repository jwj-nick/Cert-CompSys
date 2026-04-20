import { useState, useCallback } from 'react';

const ADDR_MODES = [
  { name: '즉치 (Immediate)', formula: 'EA = 없음 (오퍼랜드 자체가 데이터)', example: 'MOV R1, #5 → R1=5', desc: '오퍼랜드 필드에 실제 데이터가 들어있음' },
  { name: '직접 (Direct)', formula: 'EA = 오퍼랜드', example: 'LOAD R1, 200 → R1=M[200]', desc: '오퍼랜드가 메모리 주소, 한번 접근' },
  { name: '간접 (Indirect)', formula: 'EA = M[오퍼랜드]', example: 'LOAD R1, (200) → R1=M[M[200]]', desc: '오퍼랜드가 가리키는 주소에 실제 주소가 있음, 두번 접근' },
  { name: '레지스터 (Register)', formula: 'EA = 없음 (레지스터에 데이터)', example: 'ADD R1, R2 → R1=R1+R2', desc: '레지스터에 데이터가 들어있음' },
  { name: '레지스터 간접 (Register Indirect)', formula: 'EA = R[오퍼랜드]', example: 'LOAD R1, (R2) → R1=M[R2]', desc: '레지스터가 가리키는 메모리 주소 참조' },
  { name: '변위 (Displacement)', formula: 'EA = R[base] + offset', example: 'LOAD R1, 100(R2) → R1=M[R2+100]', desc: '베이스 레지스터 + 변위값' },
  { name: '인덱스 (Indexed)', formula: 'EA = 기준주소 + R[index]', example: 'LOAD R1, 300(R3) → R1=M[300+R3]', desc: '배열 접근에 사용, 인덱스 레지스터 활용' },
  { name: '상대 (Relative)', formula: 'EA = PC + offset', example: 'BEQ +4 → PC=PC+4', desc: 'PC 기준 상대적 위치, 분기 명령에 사용' },
  { name: '묵시적 (Implied)', formula: 'EA = 없음', example: 'PUSH, POP, HLT', desc: '주소 지정 불필요, 명령어에 내포' },
];

const EA_PROBLEMS = [
  { desc: '명령어: LOAD R1, 500\n오퍼랜드=500, M[500]=1234', mode: '직접', answer: '500', data: '1234' },
  { desc: '명령어: LOAD R1, (500)\n오퍼랜드=500, M[500]=800, M[800]=5678', mode: '간접', answer: '800 (=M[500])', data: '5678' },
  { desc: '명령어: LOAD R1, #42\n오퍼랜드=42', mode: '즉치', answer: '없음', data: '42 (오퍼랜드 자체)' },
  { desc: '명령어: LOAD R1, 100(R2)\nR2=400, M[500]=9999', mode: '변위', answer: '500 (=R2+100=400+100)', data: '9999' },
  { desc: '명령어: LOAD R1, (R3)\nR3=600, M[600]=7777', mode: '레지스터 간접', answer: '600 (=R3)', data: '7777' },
  { desc: '명령어: BEQ +8\nPC=1000', mode: '상대', answer: '1008 (=PC+8)', data: '분기 대상' },
  { desc: '명령어: LOAD R1, 200(R4)\n기준=200, R4=3, M[203]=4444', mode: '인덱스', answer: '203 (=200+R4)', data: '4444' },
];

const MODE_QUIZ = ADDR_MODES.map(m => ({
  question: m.desc,
  answer: m.name.split(' (')[0],
  fullName: m.name,
}));

export default function AddressingQuiz() {
  const [tab, setTab] = useState('reference');
  const [qIdx, setQIdx] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [eaIdx, setEaIdx] = useState(0);
  const [showEa, setShowEa] = useState(false);

  const mq = MODE_QUIZ[qIdx];

  const check = useCallback((ans) => {
    setSelected(ans);
    setScore(s => ({ correct: s.correct + (ans === mq.answer ? 1 : 0), total: s.total + 1 }));
  }, [mq]);

  const next = useCallback(() => {
    setQIdx((qIdx + 1) % MODE_QUIZ.length);
    setSelected(null);
  }, [qIdx]);

  const choices = ADDR_MODES.map(m => m.name.split(' (')[0]);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['reference', '주소지정방식 참조'], ['quiz', '방식 매칭 퀴즈'], ['ea', 'EA 계산 연습']].map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)}
            style={{ padding: '8px 20px', borderRadius: 8, border: tab === id ? '2px solid #2563eb' : '1px solid #ddd', background: tab === id ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: tab === id ? 700 : 400 }}>
            {label}
          </button>
        ))}
        {tab === 'quiz' && (
          <div style={{ flex: 1, textAlign: 'right', fontSize: 14, color: '#64748b', alignSelf: 'center' }}>
            {score.correct}/{score.total}
          </div>
        )}
      </div>

      {tab === 'reference' && (
        <div style={{ display: 'grid', gap: 8 }}>
          {ADDR_MODES.map((m, i) => (
            <div key={i} style={{ background: '#fff', borderRadius: 10, padding: 14, border: '1px solid #e5e7eb', display: 'grid', gridTemplateColumns: '200px 1fr', gap: 12 }}>
              <div>
                <div style={{ fontSize: 14, fontWeight: 700, color: '#2563eb', marginBottom: 4 }}>{m.name}</div>
                <div style={{ fontSize: 12, color: '#64748b', fontFamily: 'monospace' }}>{m.formula}</div>
              </div>
              <div>
                <div style={{ fontSize: 13, color: '#334155', marginBottom: 2 }}>{m.desc}</div>
                <div style={{ fontSize: 12, color: '#16a34a', fontFamily: 'monospace' }}>{m.example}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'quiz' && (
        <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: 13, color: '#64748b', marginBottom: 8 }}>문제 {qIdx + 1} / {MODE_QUIZ.length}</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>다음 설명에 해당하는 주소지정방식은?</div>
          <div style={{ fontSize: 15, marginBottom: 16, padding: 12, background: '#f8fafc', borderRadius: 8, border: '1px solid #e2e8f0' }}>
            "{mq.question}"
          </div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {choices.map(c => {
              const isSelected = selected === c;
              const isCorrect = c === mq.answer;
              let bg = '#fff', border = '1px solid #ddd', color = '#334155';
              if (selected !== null) {
                if (isCorrect) { bg = '#f0fdf4'; border = '2px solid #16a34a'; color = '#16a34a'; }
                else if (isSelected && !isCorrect) { bg = '#fef2f2'; border = '2px solid #dc2626'; color = '#dc2626'; }
              }
              return (
                <button key={c} onClick={() => !selected && check(c)} disabled={selected !== null}
                  style={{ padding: '8px 14px', borderRadius: 8, border, background: bg, color, cursor: selected ? 'default' : 'pointer', fontSize: 13, fontWeight: 600 }}>
                  {c}
                </button>
              );
            })}
          </div>
          {selected !== null && (
            <div style={{ marginTop: 16 }}>
              <div style={{ fontSize: 16, fontWeight: 700, color: selected === mq.answer ? '#16a34a' : '#dc2626', marginBottom: 8 }}>
                {selected === mq.answer ? '정답!' : `오답. 정답: ${mq.fullName}`}
              </div>
              <button onClick={next} style={{ padding: '8px 20px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14 }}>
                다음 문제 →
              </button>
            </div>
          )}
        </div>
      )}

      {tab === 'ea' && (
        <div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
            {EA_PROBLEMS.map((_, i) => (
              <button key={i} onClick={() => { setEaIdx(i); setShowEa(false); }}
                style={{ padding: '6px 14px', borderRadius: 8, border: eaIdx === i ? '2px solid #7c3aed' : '1px solid #ddd', background: eaIdx === i ? '#faf5ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
                #{i + 1}
              </button>
            ))}
          </div>

          <div style={{ background: '#fff', borderRadius: 12, padding: 20, border: '1px solid #e5e7eb', marginBottom: 12 }}>
            <pre style={{ background: '#1e293b', color: '#e2e8f0', padding: 16, borderRadius: 8, fontSize: 14, lineHeight: 1.8, whiteSpace: 'pre-wrap', margin: 0 }}>
              {EA_PROBLEMS[eaIdx].desc}
            </pre>
            <div style={{ marginTop: 12, fontSize: 15, fontWeight: 600 }}>유효주소(EA)와 결과 데이터를 구하시오.</div>
          </div>

          <button onClick={() => setShowEa(!showEa)}
            style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: showEa ? '#16a34a' : '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600, marginBottom: 12 }}>
            {showEa ? '정답 숨기기' : '정답 보기'}
          </button>

          {showEa && (
            <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 16, border: '1px solid #bbf7d0' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                <div><strong>방식:</strong> {EA_PROBLEMS[eaIdx].mode}</div>
                <div><strong>EA:</strong> {EA_PROBLEMS[eaIdx].answer}</div>
                <div><strong>데이터:</strong> {EA_PROBLEMS[eaIdx].data}</div>
              </div>
            </div>
          )}
        </div>
      )}

      <div style={{ marginTop: 16, background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
        <strong>속도 순서:</strong> 묵시 &gt; 즉치 &gt; 레지스터 &gt; 직접 &gt; 레지스터간접 &gt; 간접<br />
        <strong>시험 핵심:</strong> 직접=1회접근, 간접=2회접근, 변위=base+offset, 상대=PC+offset
      </div>
    </div>
  );
}
