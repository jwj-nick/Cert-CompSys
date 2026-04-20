import { useState, useMemo } from 'react';

function simulate(events) {
  const data = []; let cwnd = 1; let ssthresh = 64; let time = 0;
  data.push({ time, cwnd, ssthresh, phase: 'Slow Start', event: '시작' });
  events.forEach(ev => {
    const targetTime = ev.time;
    while (time < targetTime) {
      time++;
      if (cwnd < ssthresh) {
        cwnd *= 2; // slow start: exponential
        if (cwnd > ssthresh) cwnd = ssthresh;
        data.push({ time, cwnd, ssthresh, phase: 'Slow Start', event: `cwnd 2배 → ${cwnd}` });
      } else {
        cwnd += 1; // congestion avoidance: linear
        data.push({ time, cwnd, ssthresh, phase: 'Congestion Avoidance', event: `cwnd +1 → ${cwnd}` });
      }
    }
    if (ev.type === 'timeout') {
      ssthresh = Math.max(Math.floor(cwnd / 2), 1);
      cwnd = 1;
      data.push({ time, cwnd, ssthresh, phase: 'Timeout!', event: `타임아웃! ssthresh=${ssthresh}, cwnd=1` });
    } else if (ev.type === '3dup') {
      ssthresh = Math.max(Math.floor(cwnd / 2), 1);
      cwnd = ssthresh;
      data.push({ time, cwnd, ssthresh, phase: 'Fast Recovery', event: `3 dup ACK! ssthresh=${ssthresh}, cwnd=${cwnd}` });
    }
  });
  // Continue a few more steps
  for (let i = 0; i < 5; i++) {
    time++;
    if (cwnd < ssthresh) {
      cwnd *= 2; if (cwnd > ssthresh) cwnd = ssthresh;
      data.push({ time, cwnd, ssthresh, phase: 'Slow Start', event: `cwnd → ${cwnd}` });
    } else {
      cwnd += 1;
      data.push({ time, cwnd, ssthresh, phase: 'Congestion Avoidance', event: `cwnd → ${cwnd}` });
    }
  }
  return data;
}

const SCENARIOS = [
  { name: '시나리오 1: 타임아웃', events: [{ time: 8, type: 'timeout' }], desc: 'cwnd가 충분히 커진 후 타임아웃 발생' },
  { name: '시나리오 2: 3 dup ACK', events: [{ time: 8, type: '3dup' }], desc: 'cwnd가 커진 후 3중복 ACK (빠른 회복)' },
  { name: '시나리오 3: 혼합', events: [{ time: 6, type: '3dup' }, { time: 12, type: 'timeout' }], desc: '먼저 3dup → 이후 타임아웃' },
];

export default function CongestionControl() {
  const [scenario, setScenario] = useState(SCENARIOS[0]);
  const [stepIdx, setStepIdx] = useState(-1);

  const data = useMemo(() => simulate(scenario.events), [scenario]);
  const si = stepIdx === -1 ? data.length - 1 : Math.min(stepIdx, data.length - 1);
  const step = data[si];

  const maxCwnd = Math.max(...data.map(d => d.cwnd));
  const maxTime = Math.max(...data.map(d => d.time));
  const chartW = 600, chartH = 250, padL = 50, padB = 30, padT = 20, padR = 20;
  const plotW = chartW - padL - padR, plotH = chartH - padT - padB;

  const toX = t => padL + (t / maxTime) * plotW;
  const toY = c => chartH - padB - (c / (maxCwnd + 2)) * plotH;

  const pathD = data.slice(0, si + 1).map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(d.time)},${toY(d.cwnd)}`).join(' ');
  const ssPathD = data.slice(0, si + 1).map((d, i) => `${i === 0 ? 'M' : 'L'}${toX(d.time)},${toY(d.ssthresh)}`).join(' ');

  const phaseColor = { 'Slow Start': '#2563eb', 'Congestion Avoidance': '#16a34a', 'Timeout!': '#dc2626', 'Fast Recovery': '#d97706' };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {SCENARIOS.map((s, i) => (
          <button key={i} onClick={() => { setScenario(s); setStepIdx(-1); }}
            style={{ padding: '8px 16px', borderRadius: 8, border: scenario === s ? '2px solid #2563eb' : '1px solid #ddd', background: scenario === s ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: scenario === s ? 700 : 400 }}>
            {s.name}
          </button>
        ))}
      </div>

      {/* Chart */}
      <div style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <svg width={chartW} height={chartH} style={{ display: 'block', margin: '0 auto' }}>
          {/* Grid */}
          {Array.from({ length: 6 }, (_, i) => {
            const y = toY(((maxCwnd + 2) / 5) * i);
            return <line key={i} x1={padL} y1={y} x2={chartW - padR} y2={y} stroke="#f1f5f9" strokeWidth={1} />;
          })}
          {/* Axes */}
          <line x1={padL} y1={chartH - padB} x2={chartW - padR} y2={chartH - padB} stroke="#94a3b8" strokeWidth={1} />
          <line x1={padL} y1={padT} x2={padL} y2={chartH - padB} stroke="#94a3b8" strokeWidth={1} />
          <text x={chartW / 2} y={chartH - 4} textAnchor="middle" fontSize={11} fill="#64748b">시간 (RTT)</text>
          <text x={14} y={chartH / 2} textAnchor="middle" fontSize={11} fill="#64748b" transform={`rotate(-90,14,${chartH / 2})`}>cwnd</text>
          {/* ssthresh line */}
          <path d={ssPathD} fill="none" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="6,3" />
          {/* cwnd line */}
          <path d={pathD} fill="none" stroke="#2563eb" strokeWidth={2.5} />
          {/* Current point */}
          <circle cx={toX(step.time)} cy={toY(step.cwnd)} r={5} fill={phaseColor[step.phase] || '#2563eb'} stroke="#fff" strokeWidth={2} />
          {/* Event markers */}
          {data.filter((d, i) => i <= si && (d.phase === 'Timeout!' || d.phase === 'Fast Recovery')).map((d, i) => (
            <g key={i}>
              <line x1={toX(d.time)} y1={padT} x2={toX(d.time)} y2={chartH - padB} stroke={phaseColor[d.phase]} strokeWidth={1} strokeDasharray="4,2" />
              <text x={toX(d.time)} y={padT - 4} textAnchor="middle" fontSize={10} fill={phaseColor[d.phase]}>{d.phase}</text>
            </g>
          ))}
          {/* Y axis labels */}
          {Array.from({ length: 6 }, (_, i) => {
            const val = Math.round(((maxCwnd + 2) / 5) * i);
            return <text key={i} x={padL - 5} y={toY(val) + 4} textAnchor="end" fontSize={10} fill="#94a3b8">{val}</text>;
          })}
        </svg>
      </div>

      {/* Current state */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 16 }}>
        {[['cwnd', step.cwnd, '#2563eb'], ['ssthresh', step.ssthresh, '#f59e0b'], ['phase', step.phase, phaseColor[step.phase]]].map(([label, val, color]) => (
          <div key={label} style={{ flex: 1, background: '#fff', borderRadius: 10, padding: 12, border: '1px solid #e5e7eb', textAlign: 'center' }}>
            <div style={{ fontSize: 12, color: '#64748b' }}>{label}</div>
            <div style={{ fontSize: 20, fontWeight: 700, color }}>{val}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, fontSize: 14, color: '#166534', border: '1px solid #bbf7d0', marginBottom: 12 }}>
        t={step.time}: {step.event}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
        <button onClick={() => setStepIdx(0)} disabled={si === 0} style={btnS}>⏮</button>
        <button onClick={() => setStepIdx(Math.max(0, si - 1))} disabled={si === 0} style={btnS}>◀</button>
        <span style={{ fontSize: 13, color: '#64748b', minWidth: 80, textAlign: 'center' }}>{si + 1} / {data.length}</span>
        <button onClick={() => setStepIdx(si + 1 >= data.length ? -1 : si + 1)} style={btnS}>▶</button>
        <button onClick={() => setStepIdx(-1)} style={btnS}>⏭</button>
      </div>

      {/* Reference */}
      <div style={{ background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
        <strong>혼잡제어 4기법:</strong> ① 느린시작(cwnd 2배) → ssthresh까지 ② 혼잡회피(cwnd +1) → 선형 ③ 빠른재전송(3 dup ACK → 즉시 재전송) ④ 빠른회복(cwnd=ssthresh/2, 느린시작 건너뜀)<br />
        <strong>타임아웃:</strong> ssthresh=cwnd/2, cwnd=1 (심각) | <strong>3 dup ACK:</strong> ssthresh=cwnd/2, cwnd=ssthresh (경미)
      </div>
    </div>
  );
}

const btnS = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 16 };
