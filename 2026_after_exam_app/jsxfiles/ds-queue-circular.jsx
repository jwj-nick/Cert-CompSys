import { useState, useCallback } from 'react';

const SIZE = 8;

export default function QueueCircular() {
  const [queue, setQueue] = useState(Array(SIZE).fill(null));
  const [front, setFront] = useState(0);
  const [rear, setRear] = useState(0);
  const [count, setCount] = useState(0);
  const [input, setInput] = useState('');
  const [msg, setMsg] = useState('빈 큐. front=rear=0');
  const [log, setLog] = useState([]);

  const isFull = count === SIZE - 1;
  const isEmpty = count === 0;

  const enqueue = useCallback(() => {
    if (isFull) { setMsg('포화 상태! (rear+1)%SIZE == front'); return; }
    const val = input || String.fromCharCode(65 + count);
    const newRear = (rear + 1) % SIZE;
    const q = [...queue]; q[newRear] = val;
    setQueue(q); setRear(newRear); setCount(c => c + 1); setInput('');
    setMsg(`enqueue('${val}'): rear = (${rear}+1)%${SIZE} = ${newRear}`);
    setLog(l => [...l, `enqueue(${val}) → rear=${newRear}`]);
  }, [queue, front, rear, count, input, isFull]);

  const dequeue = useCallback(() => {
    if (isEmpty) { setMsg('공백 상태! front == rear'); return; }
    const newFront = (front + 1) % SIZE;
    const val = queue[newFront];
    const q = [...queue]; q[newFront] = null;
    setQueue(q); setFront(newFront); setCount(c => c - 1);
    setMsg(`dequeue(): '${val}' 반환. front = (${front}+1)%${SIZE} = ${newFront}`);
    setLog(l => [...l, `dequeue() → '${val}', front=${newFront}`]);
  }, [queue, front, rear, count, isEmpty]);

  const reset = useCallback(() => {
    setQueue(Array(SIZE).fill(null)); setFront(0); setRear(0); setCount(0);
    setMsg('리셋. front=rear=0'); setLog([]);
  }, []);

  return (
    <div style={{ maxWidth: 700, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ fontSize: 14, color: '#64748b', marginBottom: 16 }}>
        원형 큐 (크기={SIZE}, 최대 저장={SIZE - 1}개) | 공백: front==rear | 포화: (rear+1)%SIZE==front
      </div>

      {/* Circular visualization */}
      <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <svg width="100%" viewBox="0 0 300 300" style={{ display: 'block', maxWidth: 300, margin: '0 auto' }}>
          {Array.from({ length: SIZE }, (_, i) => {
            const angle = (i / SIZE) * Math.PI * 2 - Math.PI / 2;
            const x = 150 + 100 * Math.cos(angle);
            const y = 150 + 100 * Math.sin(angle);
            const isFrontSlot = i === front;
            const isRearSlot = i === rear;
            const hasData = queue[i] !== null;
            let fill = '#f1f5f9';
            if (hasData) fill = '#dbeafe';
            if (isFrontSlot && isRearSlot) fill = isEmpty ? '#fef3c7' : '#dbeafe';
            return (
              <g key={i}>
                <circle cx={x} cy={y} r={24} fill={fill}
                  stroke={isFrontSlot ? '#dc2626' : isRearSlot ? '#2563eb' : '#cbd5e1'} strokeWidth={isFrontSlot || isRearSlot ? 3 : 1.5} />
                <text x={x} y={y + 1} textAnchor="middle" fontSize={hasData ? 14 : 11} fontWeight={hasData ? 700 : 400} fill={hasData ? '#1e40af' : '#94a3b8'} dominantBaseline="middle">
                  {hasData ? queue[i] : i}
                </text>
                {isFrontSlot && <text x={x} y={y - 30} textAnchor="middle" fontSize={10} fill="#dc2626" fontWeight={700}>F</text>}
                {isRearSlot && <text x={x} y={y + 34} textAnchor="middle" fontSize={10} fill="#2563eb" fontWeight={700}>R</text>}
              </g>
            );
          })}
          <text x={150} y={150} textAnchor="middle" fontSize={12} fill="#64748b" dominantBaseline="middle">
            {count}/{SIZE - 1}
          </text>
        </svg>
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' }}>
        <input value={input} onChange={e => setInput(e.target.value)} placeholder="값 (빈칸=자동)"
          style={{ padding: '8px 12px', borderRadius: 8, border: '1px solid #ddd', fontSize: 14, width: 130 }}
          onKeyDown={e => e.key === 'Enter' && enqueue()} />
        <button onClick={enqueue} disabled={isFull}
          style={{ ...btn, background: isFull ? '#e2e8f0' : '#2563eb', color: '#fff', border: 'none' }}>Enqueue</button>
        <button onClick={dequeue} disabled={isEmpty}
          style={{ ...btn, background: isEmpty ? '#e2e8f0' : '#dc2626', color: '#fff', border: 'none' }}>Dequeue</button>
        <button onClick={reset} style={btn}>리셋</button>
      </div>

      {/* Status */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 12 }}>
        {[['front', front, '#dc2626'], ['rear', rear, '#2563eb'], ['저장', `${count}/${SIZE - 1}`, '#16a34a'], ['상태', isEmpty ? '공백' : isFull ? '포화' : '정상', isEmpty ? '#f59e0b' : isFull ? '#dc2626' : '#16a34a']].map(([l, v, c]) => (
          <div key={l} style={{ flex: 1, background: '#fff', borderRadius: 8, padding: '8px 12px', border: '1px solid #e5e7eb', textAlign: 'center' }}>
            <div style={{ fontSize: 11, color: '#94a3b8' }}>{l}</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: c }}>{v}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, fontSize: 14, color: '#166534', border: '1px solid #bbf7d0', marginBottom: 12 }}>{msg}</div>

      {log.length > 0 && (
        <div style={{ background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b', maxHeight: 120, overflow: 'auto' }}>
          {log.map((l, i) => <div key={i}>{i + 1}. {l}</div>)}
        </div>
      )}
    </div>
  );
}

const btn = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 };
