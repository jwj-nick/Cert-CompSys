import { useState, useCallback } from 'react';

const TABLE_SIZE = 13;

function linearProbe(keys, m) {
  const table = Array(m).fill(null);
  const steps = [];
  keys.forEach(key => {
    const hash = key % m;
    let i = 0, pos = hash;
    const probes = [pos];
    while (table[pos] !== null && i < m) {
      i++; pos = (hash + i) % m; probes.push(pos);
    }
    if (table[pos] === null) {
      table[pos] = key;
      steps.push({ table: [...table], key, hash, pos, probes, msg: i === 0 ? `h(${key}) = ${key} mod ${m} = ${hash} → 슬롯 ${pos} (충돌 없음)` : `h(${key}) = ${hash} → 충돌 ${i}회! 선형탐사 → 슬롯 ${pos}` });
    }
  });
  return steps;
}

function quadraticProbe(keys, m) {
  const table = Array(m).fill(null);
  const steps = [];
  keys.forEach(key => {
    const hash = key % m;
    let i = 0, pos = hash;
    const probes = [pos];
    while (table[pos] !== null && i < m) {
      i++; pos = (hash + i * i) % m; probes.push(pos);
    }
    if (table[pos] === null) {
      table[pos] = key;
      steps.push({ table: [...table], key, hash, pos, probes, msg: i === 0 ? `h(${key}) = ${hash} → 슬롯 ${pos}` : `h(${key}) = ${hash} → 이차탐사(+${i}²=${i*i}) → 슬롯 ${pos}` });
    }
  });
  return steps;
}

function chaining(keys, m) {
  const table = Array.from({ length: m }, () => []);
  const steps = [];
  keys.forEach(key => {
    const hash = key % m;
    const existed = table[hash].length;
    table[hash].push(key);
    steps.push({ table: table.map(b => [...b]), key, hash, pos: hash, probes: [hash], msg: existed === 0 ? `h(${key}) = ${hash} → 체인에 추가` : `h(${key}) = ${hash} → 충돌! 체인 끝에 연결 (길이: ${table[hash].length})` });
  });
  return steps;
}

const METHODS = [
  { id: 'linear', name: '선형 탐사', fn: linearProbe },
  { id: 'quadratic', name: '이차 탐사', fn: quadraticProbe },
  { id: 'chaining', name: '체이닝', fn: chaining },
];

const PRESETS = [
  { name: '예제 1', keys: [10, 23, 36, 49, 62, 75, 88] },
  { name: '예제 2', keys: [18, 41, 22, 44, 59, 32, 31, 73] },
  { name: '시험 패턴', keys: [23, 33, 43, 13, 53, 63] },
];

export default function HashCollision() {
  const [method, setMethod] = useState(METHODS[0]);
  const [preset, setPreset] = useState(PRESETS[0]);
  const [stepIdx, setStepIdx] = useState(-1);

  const steps = method.fn(preset.keys, TABLE_SIZE);
  const si = stepIdx === -1 ? steps.length - 1 : Math.min(stepIdx, steps.length - 1);
  const step = steps[si];
  const isChaining = method.id === 'chaining';
  const loadFactor = (preset.keys.length / TABLE_SIZE).toFixed(2);

  return (
    <div style={{ maxWidth: 850, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap' }}>
        {METHODS.map(m => (
          <button key={m.id} onClick={() => { setMethod(m); setStepIdx(-1); }}
            style={{ padding: '8px 16px', borderRadius: 8, border: method.id === m.id ? '2px solid #2563eb' : '1px solid #ddd', background: method.id === m.id ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: method.id === m.id ? 700 : 400 }}>
            {m.name}
          </button>
        ))}
        <div style={{ borderLeft: '1px solid #ddd', height: 24, margin: '0 4px', alignSelf: 'center' }} />
        {PRESETS.map((p, i) => (
          <button key={i} onClick={() => { setPreset(p); setStepIdx(-1); }}
            style={{ padding: '6px 14px', borderRadius: 8, border: preset === p ? '2px solid #7c3aed' : '1px solid #ddd', background: preset === p ? '#faf5ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
            {p.name}
          </button>
        ))}
      </div>

      <div style={{ fontSize: 13, color: '#64748b', marginBottom: 12 }}>
        테이블 크기 m = {TABLE_SIZE} (소수) | 해시함수: h(k) = k mod {TABLE_SIZE} | 적재율 α = {preset.keys.length}/{TABLE_SIZE} = {loadFactor}
      </div>

      {/* Hash table */}
      <div style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <div style={{ fontWeight: 700, marginBottom: 12 }}>{method.name} — 해시 테이블</div>
        <div style={{ display: 'flex', gap: 4 }}>
          {step.table.map((cell, idx) => {
            const isTarget = step.probes.includes(idx);
            const isFinal = idx === step.pos;
            return (
              <div key={idx} style={{ flex: 1, minWidth: 50 }}>
                <div style={{ fontSize: 10, textAlign: 'center', color: '#94a3b8', marginBottom: 2 }}>{idx}</div>
                {isChaining ? (
                  <div style={{ border: `2px solid ${isFinal ? '#2563eb' : isTarget ? '#f59e0b' : '#e2e8f0'}`, borderRadius: 8, minHeight: 40, padding: 4 }}>
                    {cell.length > 0 ? cell.map((v, vi) => (
                      <div key={vi} style={{ padding: '4px', background: v === step.key && isFinal ? '#eff6ff' : '#f8fafc', borderRadius: 4, textAlign: 'center', fontSize: 13, fontWeight: v === step.key ? 700 : 400, marginBottom: 2, border: '1px solid #e2e8f0' }}>{v}</div>
                    )) : <div style={{ textAlign: 'center', fontSize: 12, color: '#d1d5db', paddingTop: 8 }}>-</div>}
                  </div>
                ) : (
                  <div style={{ height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', border: `2px solid ${isFinal ? '#2563eb' : isTarget ? '#f59e0b' : '#e2e8f0'}`, borderRadius: 8, background: cell !== null ? (cell === step.key && isFinal ? '#eff6ff' : '#f8fafc') : '#fff', fontWeight: cell === step.key ? 700 : 400, fontSize: 14 }}>
                    {cell !== null ? cell : '-'}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Step message */}
      <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, fontSize: 14, color: '#166534', border: '1px solid #bbf7d0', marginBottom: 12 }}>
        {step.msg}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
        <button onClick={() => setStepIdx(0)} disabled={si === 0} style={btnS}>⏮</button>
        <button onClick={() => setStepIdx(Math.max(0, si - 1))} disabled={si === 0} style={btnS}>◀</button>
        <span style={{ fontSize: 13, color: '#64748b', minWidth: 80, textAlign: 'center' }}>{si + 1} / {steps.length}</span>
        <button onClick={() => setStepIdx(si + 1 >= steps.length ? -1 : si + 1)} disabled={si === steps.length - 1 && stepIdx === -1} style={btnS}>▶</button>
        <button onClick={() => setStepIdx(-1)} style={btnS}>⏭ 전체</button>
      </div>

      {/* Legend */}
      <div style={{ background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 13 }}>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <span>선형: h(k,i) = (h(k)+i) mod m</span>
          <span>이차: h(k,i) = (h(k)+i²) mod m</span>
          <span>체이닝: 연결리스트로 연결</span>
        </div>
      </div>
    </div>
  );
}

const btnS = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 16 };
