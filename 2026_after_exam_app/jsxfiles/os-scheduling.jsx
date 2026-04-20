import { useState, useMemo } from 'react';

const COLORS = ['#2563eb','#dc2626','#16a34a','#d97706','#7c3aed','#0891b2','#be185d','#65a30d'];

const PRESETS = [
  { name: '예제 1', processes: [{id:'P1',at:0,bt:8},{id:'P2',at:1,bt:4},{id:'P3',at:2,bt:9},{id:'P4',at:3,bt:5}] },
  { name: '예제 2', processes: [{id:'P1',at:0,bt:6},{id:'P2',at:2,bt:8},{id:'P3',at:4,bt:7},{id:'P4',at:6,bt:3}] },
  { name: '예제 3', processes: [{id:'P1',at:0,bt:10},{id:'P2',at:1,bt:1},{id:'P3',at:2,bt:2},{id:'P4',at:3,bt:1},{id:'P5',at:4,bt:5}] },
];

function fcfs(procs) {
  const sorted = [...procs].sort((a, b) => a.at - b.at);
  const gantt = []; let time = 0;
  sorted.forEach(p => {
    if (time < p.at) { gantt.push({ id: 'idle', start: time, end: p.at }); time = p.at; }
    gantt.push({ id: p.id, start: time, end: time + p.bt });
    time += p.bt;
  });
  return gantt;
}

function sjf(procs) {
  const remaining = procs.map(p => ({ ...p }));
  const gantt = []; let time = 0; const done = new Set();
  while (done.size < procs.length) {
    const avail = remaining.filter(p => p.at <= time && !done.has(p.id));
    if (avail.length === 0) { const next = remaining.filter(p => !done.has(p.id)).sort((a, b) => a.at - b.at)[0]; gantt.push({ id: 'idle', start: time, end: next.at }); time = next.at; continue; }
    avail.sort((a, b) => a.bt - b.bt || a.at - b.at);
    const p = avail[0];
    gantt.push({ id: p.id, start: time, end: time + p.bt });
    time += p.bt;
    done.add(p.id);
  }
  return gantt;
}

function srt(procs) {
  const rem = {}; procs.forEach(p => rem[p.id] = p.bt);
  const gantt = []; let time = 0; const done = new Set(); const totalTime = procs.reduce((s, p) => s + p.bt, 0) + Math.max(...procs.map(p => p.at));
  let prev = null;
  while (done.size < procs.length && time < totalTime + 10) {
    const avail = procs.filter(p => p.at <= time && !done.has(p.id));
    if (avail.length === 0) {
      if (prev && prev.id === 'idle') prev.end = time + 1;
      else { prev = { id: 'idle', start: time, end: time + 1 }; gantt.push(prev); }
      time++; continue;
    }
    avail.sort((a, b) => rem[a.id] - rem[b.id] || a.at - b.at);
    const p = avail[0];
    if (prev && prev.id === p.id) { prev.end = time + 1; }
    else { prev = { id: p.id, start: time, end: time + 1 }; gantt.push(prev); }
    rem[p.id]--;
    if (rem[p.id] === 0) done.add(p.id);
    time++;
  }
  return gantt;
}

function rr(procs, quantum = 4) {
  const rem = {}; procs.forEach(p => rem[p.id] = p.bt);
  const queue = []; const gantt = []; let time = 0; const done = new Set();
  const arrived = new Set(); let prev = null;
  const sorted = [...procs].sort((a, b) => a.at - b.at);
  // Add initial arrivals
  sorted.forEach(p => { if (p.at <= 0) { queue.push(p.id); arrived.add(p.id); } });
  while (done.size < procs.length) {
    if (queue.length === 0) {
      const next = sorted.find(p => !done.has(p.id) && !arrived.has(p.id));
      if (!next) break;
      gantt.push({ id: 'idle', start: time, end: next.at });
      time = next.at;
      sorted.forEach(p => { if (p.at <= time && !arrived.has(p.id)) { queue.push(p.id); arrived.add(p.id); } });
      continue;
    }
    const pid = queue.shift();
    const exec = Math.min(quantum, rem[pid]);
    gantt.push({ id: pid, start: time, end: time + exec });
    time += exec;
    rem[pid] -= exec;
    // Check new arrivals during this burst
    sorted.forEach(p => { if (p.at > time - exec && p.at <= time && !arrived.has(p.id)) { queue.push(p.id); arrived.add(p.id); } });
    if (rem[pid] > 0) queue.push(pid);
    else done.add(pid);
  }
  return gantt;
}

function hrn(procs) {
  const gantt = []; let time = 0; const done = new Set();
  while (done.size < procs.length) {
    const avail = procs.filter(p => p.at <= time && !done.has(p.id));
    if (avail.length === 0) {
      const next = procs.filter(p => !done.has(p.id)).sort((a, b) => a.at - b.at)[0];
      gantt.push({ id: 'idle', start: time, end: next.at }); time = next.at; continue;
    }
    avail.forEach(p => p.ratio = (time - p.at + p.bt) / p.bt);
    avail.sort((a, b) => b.ratio - a.ratio);
    const p = avail[0];
    gantt.push({ id: p.id, start: time, end: time + p.bt });
    time += p.bt; done.add(p.id);
  }
  return gantt;
}

const ALGOS = [
  { id: 'fcfs', name: 'FCFS', desc: '먼저 온 순서대로 (비선점)', fn: (p) => fcfs(p) },
  { id: 'sjf', name: 'SJF', desc: '실행시간 짧은 것 먼저 (비선점)', fn: (p) => sjf(p) },
  { id: 'srt', name: 'SRT', desc: '남은 시간 짧은 것 먼저 (선점)', fn: (p) => srt(p) },
  { id: 'rr', name: 'RR(q=4)', desc: '시간할당량 4 순환 (선점)', fn: (p) => rr(p, 4) },
  { id: 'hrn', name: 'HRN', desc: '응답비율 높은 것 먼저 (비선점)', fn: (p) => hrn(p) },
];

function calcMetrics(procs, gantt) {
  const ct = {}; // completion time
  gantt.forEach(g => { if (g.id !== 'idle') ct[g.id] = g.end; });
  return procs.map(p => {
    const tat = ct[p.id] - p.at;
    const wt = tat - p.bt;
    return { id: p.id, at: p.at, bt: p.bt, ct: ct[p.id], tat, wt };
  });
}

export default function OsScheduling() {
  const [preset, setPreset] = useState(PRESETS[0]);
  const [algo, setAlgo] = useState(ALGOS[0]);

  const gantt = useMemo(() => algo.fn(preset.processes), [algo, preset]);
  const metrics = useMemo(() => calcMetrics(preset.processes, gantt), [preset, gantt]);
  const totalTime = gantt.length > 0 ? gantt[gantt.length - 1].end : 0;
  const avgWt = (metrics.reduce((s, m) => s + m.wt, 0) / metrics.length).toFixed(2);
  const avgTat = (metrics.reduce((s, m) => s + m.tat, 0) / metrics.length).toFixed(2);

  const colorMap = {};
  preset.processes.forEach((p, i) => colorMap[p.id] = COLORS[i % COLORS.length]);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {PRESETS.map((p, i) => (
          <button key={i} onClick={() => setPreset(p)}
            style={{ padding: '6px 14px', borderRadius: 8, border: preset === p ? '2px solid #2563eb' : '1px solid #ddd', background: preset === p ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
            {p.name}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        {ALGOS.map(a => (
          <button key={a.id} onClick={() => setAlgo(a)}
            style={{ padding: '8px 16px', borderRadius: 8, border: algo.id === a.id ? '2px solid #16a34a' : '1px solid #ddd', background: algo.id === a.id ? '#f0fdf4' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: algo.id === a.id ? 700 : 400 }}>
            {a.name}
          </button>
        ))}
      </div>

      {/* Process table */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 16, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>프로세스 정보</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>프로세스</th><th style={th}>도착시간(AT)</th><th style={th}>실행시간(BT)</th>
            </tr>
          </thead>
          <tbody>
            {preset.processes.map((p, i) => (
              <tr key={p.id}>
                <td style={{ ...td, fontWeight: 700, color: colorMap[p.id] }}>{p.id}</td>
                <td style={td}>{p.at}</td><td style={td}>{p.bt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Gantt chart */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 16, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>간트 차트 — {algo.name} ({algo.desc})</div>
        <div style={{ display: 'flex', height: 50, borderRadius: 8, overflow: 'hidden', border: '1px solid #e2e8f0' }}>
          {gantt.map((g, i) => {
            const w = ((g.end - g.start) / totalTime) * 100;
            const bg = g.id === 'idle' ? '#f1f5f9' : colorMap[g.id];
            return (
              <div key={i} style={{ width: `${w}%`, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: g.id === 'idle' ? '#94a3b8' : '#fff', fontWeight: 700, fontSize: w > 5 ? 14 : 10, borderRight: '1px solid rgba(255,255,255,0.3)', minWidth: 1 }}>
                {w > 4 ? g.id : ''}
              </div>
            );
          })}
        </div>
        <div style={{ display: 'flex', fontSize: 10, color: '#64748b', marginTop: 2 }}>
          {gantt.map((g, i) => {
            const w = ((g.end - g.start) / totalTime) * 100;
            return <div key={i} style={{ width: `${w}%`, minWidth: 1 }}>{w > 3 ? g.start : ''}</div>;
          })}
          <div style={{ fontSize: 10, color: '#64748b' }}>{totalTime}</div>
        </div>
      </div>

      {/* Metrics */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 16, border: '1px solid #e5e7eb' }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>성능 지표</div>
        <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 14 }}>
          <thead>
            <tr style={{ background: '#f8fafc' }}>
              <th style={th}>프로세스</th><th style={th}>AT</th><th style={th}>BT</th><th style={th}>CT</th><th style={th}>TAT</th><th style={th}>WT</th>
            </tr>
          </thead>
          <tbody>
            {metrics.map(m => (
              <tr key={m.id}>
                <td style={{ ...td, fontWeight: 700, color: colorMap[m.id] }}>{m.id}</td>
                <td style={td}>{m.at}</td><td style={td}>{m.bt}</td>
                <td style={td}>{m.ct}</td><td style={td}>{m.tat}</td>
                <td style={{ ...td, fontWeight: 700 }}>{m.wt}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ marginTop: 12, display: 'flex', gap: 24, fontSize: 14 }}>
          <div>평균 대기시간(WT): <strong>{avgWt}</strong></div>
          <div>평균 반환시간(TAT): <strong>{avgTat}</strong></div>
        </div>
        <div style={{ marginTop: 8, fontSize: 12, color: '#64748b' }}>
          CT = 완료시간, TAT = CT - AT (반환시간), WT = TAT - BT (대기시간)
        </div>
      </div>
    </div>
  );
}

const th = { padding: '8px 12px', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontSize: 13 };
const td = { padding: '8px 12px', textAlign: 'center', borderBottom: '1px solid #f1f5f9' };
