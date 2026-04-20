import { useState, useMemo } from 'react';

const PRESETS = [
  { name: '예제 1', frames: 3, refs: [7,0,1,2,0,3,0,4,2,3,0,3,2,1,2,0,1,7,0,1] },
  { name: '예제 2', frames: 3, refs: [1,2,3,4,1,2,5,1,2,3,4,5] },
  { name: '예제 3', frames: 4, refs: [1,2,3,4,5,1,2,3,4,5,1,2,3,4,5] },
];

function fifo(refs, nFrames) {
  const frames = []; const steps = []; let faults = 0; const queue = [];
  refs.forEach((page, i) => {
    const hit = frames.includes(page);
    if (hit) {
      steps.push({ frames: [...frames], page, fault: false, replaced: null, msg: `${page} → Hit!` });
    } else {
      faults++;
      let replaced = null;
      if (frames.length < nFrames) {
        frames.push(page); queue.push(page);
      } else {
        replaced = queue.shift();
        const idx = frames.indexOf(replaced);
        frames[idx] = page; queue.push(page);
      }
      steps.push({ frames: [...frames], page, fault: true, replaced, msg: replaced !== null ? `${page} → Fault! (${replaced} 교체)` : `${page} → Fault! (빈 프레임에 적재)` });
    }
  });
  return { steps, faults };
}

function lru(refs, nFrames) {
  const frames = []; const steps = []; let faults = 0; const recent = [];
  refs.forEach((page, i) => {
    const hit = frames.includes(page);
    if (hit) {
      recent.splice(recent.indexOf(page), 1); recent.push(page);
      steps.push({ frames: [...frames], page, fault: false, replaced: null, msg: `${page} → Hit! (최근 사용 갱신)` });
    } else {
      faults++;
      let replaced = null;
      if (frames.length < nFrames) {
        frames.push(page); recent.push(page);
      } else {
        replaced = recent.shift();
        const idx = frames.indexOf(replaced);
        frames[idx] = page; recent.push(page);
      }
      steps.push({ frames: [...frames], page, fault: true, replaced, msg: replaced !== null ? `${page} → Fault! (LRU: ${replaced} 교체)` : `${page} → Fault! (빈 프레임에 적재)` });
    }
  });
  return { steps, faults };
}

function opt(refs, nFrames) {
  const frames = []; const steps = []; let faults = 0;
  refs.forEach((page, i) => {
    const hit = frames.includes(page);
    if (hit) {
      steps.push({ frames: [...frames], page, fault: false, replaced: null, msg: `${page} → Hit!` });
    } else {
      faults++;
      let replaced = null;
      if (frames.length < nFrames) {
        frames.push(page);
      } else {
        // Find page that won't be used for longest time
        let farthest = -1, victim = 0;
        frames.forEach((f, fi) => {
          const nextUse = refs.slice(i + 1).indexOf(f);
          if (nextUse === -1) { victim = fi; farthest = Infinity; return; }
          if (nextUse > farthest) { farthest = nextUse; victim = fi; }
        });
        replaced = frames[victim];
        frames[victim] = page;
      }
      steps.push({ frames: [...frames], page, fault: true, replaced, msg: replaced !== null ? `${page} → Fault! (OPT: ${replaced} 교체 — 가장 나중에 사용)` : `${page} → Fault! (빈 프레임에 적재)` });
    }
  });
  return { steps, faults };
}

const ALGOS = [
  { id: 'fifo', name: 'FIFO', fn: fifo },
  { id: 'lru', name: 'LRU', fn: lru },
  { id: 'opt', name: 'OPT (최적)', fn: opt },
];

export default function PageReplacement() {
  const [preset, setPreset] = useState(PRESETS[0]);
  const [algo, setAlgo] = useState(ALGOS[0]);
  const [stepIdx, setStepIdx] = useState(-1);

  const result = useMemo(() => algo.fn(preset.refs, preset.frames), [algo, preset]);
  const displayIdx = stepIdx === -1 ? result.steps.length - 1 : stepIdx;
  const showAll = stepIdx === -1;

  const allResults = useMemo(() => ALGOS.map(a => ({ name: a.name, faults: a.fn(preset.refs, preset.frames).faults })), [preset]);

  return (
    <div style={{ maxWidth: 950, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {PRESETS.map((p, i) => (
          <button key={i} onClick={() => { setPreset(p); setStepIdx(-1); }}
            style={{ padding: '6px 14px', borderRadius: 8, border: preset === p ? '2px solid #2563eb' : '1px solid #ddd', background: preset === p ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
            {p.name} (프레임:{p.frames})
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {ALGOS.map(a => (
          <button key={a.id} onClick={() => { setAlgo(a); setStepIdx(-1); }}
            style={{ padding: '8px 16px', borderRadius: 8, border: algo.id === a.id ? '2px solid #16a34a' : '1px solid #ddd', background: algo.id === a.id ? '#f0fdf4' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: algo.id === a.id ? 700 : 400 }}>
            {a.name}
          </button>
        ))}
      </div>

      {/* Table view */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 16, border: '1px solid #e5e7eb', marginBottom: 16, overflowX: 'auto' }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>{algo.name} — 프레임 {preset.frames}개</div>
        <table style={{ borderCollapse: 'collapse', fontSize: 13, width: '100%' }}>
          <thead>
            <tr>
              <th style={{ ...thS, width: 60 }}>참조</th>
              {preset.refs.map((r, i) => (
                <th key={i} style={{ ...thS, background: i <= displayIdx ? (result.steps[i].fault ? '#fef2f2' : '#f0fdf4') : '#f8fafc', color: i <= displayIdx ? (result.steps[i].fault ? '#dc2626' : '#16a34a') : '#94a3b8', minWidth: 32 }}>
                  {r}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: preset.frames }, (_, fi) => (
              <tr key={fi}>
                <td style={{ ...tdS, fontWeight: 600, color: '#64748b' }}>F{fi}</td>
                {preset.refs.map((_, i) => {
                  if (i > displayIdx) return <td key={i} style={tdS}>-</td>;
                  const frame = result.steps[i].frames[fi];
                  const isNew = result.steps[i].fault && frame === result.steps[i].page;
                  return (
                    <td key={i} style={{ ...tdS, fontWeight: isNew ? 700 : 400, color: isNew ? '#2563eb' : '#334155', background: isNew ? '#eff6ff' : 'transparent' }}>
                      {frame !== undefined ? frame : '-'}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr>
              <td style={{ ...tdS, fontWeight: 700 }}>상태</td>
              {preset.refs.map((_, i) => {
                if (i > displayIdx) return <td key={i} style={tdS}>-</td>;
                return (
                  <td key={i} style={{ ...tdS, fontWeight: 700, color: result.steps[i].fault ? '#dc2626' : '#16a34a' }}>
                    {result.steps[i].fault ? 'F' : 'H'}
                  </td>
                );
              })}
            </tr>
          </tbody>
        </table>
      </div>

      {/* Step controls */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
        <button onClick={() => setStepIdx(0)} style={btnS}>⏮</button>
        <button onClick={() => setStepIdx(Math.max(0, (stepIdx === -1 ? result.steps.length - 1 : stepIdx) - 1))} style={btnS}>◀</button>
        <span style={{ fontSize: 13, color: '#64748b', minWidth: 80, textAlign: 'center' }}>{displayIdx + 1} / {result.steps.length}</span>
        <button onClick={() => { const next = (stepIdx === -1 ? result.steps.length - 1 : stepIdx) + 1; setStepIdx(next >= result.steps.length - 1 ? -1 : next); }} style={btnS}>▶</button>
        <button onClick={() => setStepIdx(-1)} style={btnS}>⏭ 전체</button>
      </div>

      <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, fontSize: 14, color: '#166534', border: '1px solid #bbf7d0', marginBottom: 16 }}>
        {result.steps[displayIdx].msg}
      </div>

      {/* Comparison */}
      <div style={{ background: '#fff', borderRadius: 10, padding: 16, border: '1px solid #e5e7eb' }}>
        <div style={{ fontWeight: 700, marginBottom: 8 }}>알고리즘 비교</div>
        <div style={{ display: 'flex', gap: 16 }}>
          {allResults.map(r => (
            <div key={r.name} style={{ flex: 1, textAlign: 'center', padding: 12, borderRadius: 8, background: r.name === algo.name ? '#f0fdf4' : '#f8fafc', border: r.name === algo.name ? '2px solid #16a34a' : '1px solid #e2e8f0' }}>
              <div style={{ fontSize: 13, color: '#64748b' }}>{r.name}</div>
              <div style={{ fontSize: 24, fontWeight: 700, color: '#334155' }}>{r.faults}</div>
              <div style={{ fontSize: 12, color: '#94a3b8' }}>page faults</div>
              <div style={{ fontSize: 12, color: '#64748b', marginTop: 4 }}>적중률: {((1 - r.faults / preset.refs.length) * 100).toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const thS = { padding: '6px 4px', textAlign: 'center', borderBottom: '2px solid #e2e8f0', fontSize: 13 };
const tdS = { padding: '6px 4px', textAlign: 'center', borderBottom: '1px solid #f1f5f9', fontSize: 13 };
const btnS = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 14 };
