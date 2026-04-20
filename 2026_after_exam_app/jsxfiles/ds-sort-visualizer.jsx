import { useState, useCallback } from 'react';

const COLORS = { default: '#94a3b8', comparing: '#f59e0b', swapping: '#ef4444', sorted: '#22c55e', pivot: '#8b5cf6' };

function generateArray(n = 10) {
  const arr = [];
  const used = new Set();
  while (arr.length < n) {
    const v = Math.floor(Math.random() * 50) + 5;
    if (!used.has(v)) { used.add(v); arr.push(v); }
  }
  return arr;
}

function bubbleSortSteps(arr) {
  const a = [...arr]; const steps = [{ arr: [...a], msg: '초기 배열', colors: {} }];
  for (let i = 0; i < a.length - 1; i++) {
    for (let j = 0; j < a.length - 1 - i; j++) {
      steps.push({ arr: [...a], msg: `비교: arr[${j}]=${a[j]} vs arr[${j + 1}]=${a[j + 1]}`, colors: { [j]: 'comparing', [j + 1]: 'comparing' } });
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        steps.push({ arr: [...a], msg: `교환! ${a[j + 1]} ↔ ${a[j]}`, colors: { [j]: 'swapping', [j + 1]: 'swapping' } });
      }
    }
    const sorted = {};
    for (let k = a.length - 1 - i; k < a.length; k++) sorted[k] = 'sorted';
    steps.push({ arr: [...a], msg: `Pass ${i + 1} 완료 — arr[${a.length - 1 - i}]=${a[a.length - 1 - i]} 확정`, colors: sorted });
  }
  const all = {}; a.forEach((_, i) => all[i] = 'sorted');
  steps.push({ arr: [...a], msg: '정렬 완료!', colors: all });
  return steps;
}

function selectionSortSteps(arr) {
  const a = [...arr]; const steps = [{ arr: [...a], msg: '초기 배열', colors: {} }];
  for (let i = 0; i < a.length - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < a.length; j++) {
      steps.push({ arr: [...a], msg: `최소값 탐색: arr[${j}]=${a[j]} vs 현재 최소 arr[${minIdx}]=${a[minIdx]}`, colors: { [j]: 'comparing', [minIdx]: 'pivot' } });
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      steps.push({ arr: [...a], msg: `교환: arr[${i}]=${a[i]} ↔ arr[${minIdx}]=${a[minIdx]}`, colors: { [i]: 'swapping', [minIdx]: 'swapping' } });
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
    }
    const sorted = {};
    for (let k = 0; k <= i; k++) sorted[k] = 'sorted';
    steps.push({ arr: [...a], msg: `Pass ${i + 1} 완료 — arr[${i}]=${a[i]} 확정`, colors: sorted });
  }
  const all = {}; a.forEach((_, i) => all[i] = 'sorted');
  steps.push({ arr: [...a], msg: '정렬 완료!', colors: all });
  return steps;
}

function insertionSortSteps(arr) {
  const a = [...arr]; const steps = [{ arr: [...a], msg: '초기 배열', colors: { 0: 'sorted' } }];
  for (let i = 1; i < a.length; i++) {
    const key = a[i];
    steps.push({ arr: [...a], msg: `key = arr[${i}] = ${key} 삽입 위치 찾기`, colors: { [i]: 'pivot' } });
    let j = i - 1;
    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      steps.push({ arr: [...a], msg: `arr[${j}]=${a[j]} → 오른쪽 이동`, colors: { [j]: 'comparing', [j + 1]: 'swapping' } });
      j--;
    }
    a[j + 1] = key;
    const sorted = {};
    for (let k = 0; k <= i; k++) sorted[k] = 'sorted';
    steps.push({ arr: [...a], msg: `${key} 삽입 완료 → arr[${j + 1}]`, colors: sorted });
  }
  const all = {}; a.forEach((_, i) => all[i] = 'sorted');
  steps.push({ arr: [...a], msg: '정렬 완료!', colors: all });
  return steps;
}

function quickSortSteps(arr) {
  const a = [...arr]; const steps = [{ arr: [...a], msg: '초기 배열', colors: {} }];
  function qs(lo, hi) {
    if (lo >= hi) return;
    const pivot = a[hi];
    steps.push({ arr: [...a], msg: `피벗 = arr[${hi}] = ${pivot}`, colors: { [hi]: 'pivot' } });
    let i = lo;
    for (let j = lo; j < hi; j++) {
      steps.push({ arr: [...a], msg: `비교: arr[${j}]=${a[j]} vs 피벗 ${pivot}`, colors: { [j]: 'comparing', [hi]: 'pivot' } });
      if (a[j] <= pivot) {
        if (i !== j) {
          [a[i], a[j]] = [a[j], a[i]];
          steps.push({ arr: [...a], msg: `교환: arr[${i}] ↔ arr[${j}]`, colors: { [i]: 'swapping', [j]: 'swapping', [hi]: 'pivot' } });
        }
        i++;
      }
    }
    [a[i], a[hi]] = [a[hi], a[i]];
    steps.push({ arr: [...a], msg: `피벗 ${pivot} → arr[${i}] 확정`, colors: { [i]: 'sorted' } });
    qs(lo, i - 1);
    qs(i + 1, hi);
  }
  qs(0, a.length - 1);
  const all = {}; a.forEach((_, i) => all[i] = 'sorted');
  steps.push({ arr: [...a], msg: '정렬 완료!', colors: all });
  return steps;
}

function mergeSortSteps(arr) {
  const a = [...arr]; const steps = [{ arr: [...a], msg: '초기 배열', colors: {} }];
  function ms(lo, hi) {
    if (lo >= hi) return;
    const mid = Math.floor((lo + hi) / 2);
    steps.push({ arr: [...a], msg: `분할: [${lo}..${mid}] | [${mid + 1}..${hi}]`, colors: Object.fromEntries([...Array(mid - lo + 1)].map((_, i) => [lo + i, 'comparing']).concat([...Array(hi - mid)].map((_, i) => [mid + 1 + i, 'pivot']))) });
    ms(lo, mid);
    ms(mid + 1, hi);
    const left = a.slice(lo, mid + 1);
    const right = a.slice(mid + 1, hi + 1);
    let i = 0, j = 0, k = lo;
    while (i < left.length && j < right.length) {
      if (left[i] <= right[j]) { a[k++] = left[i++]; } else { a[k++] = right[j++]; }
    }
    while (i < left.length) a[k++] = left[i++];
    while (j < right.length) a[k++] = right[j++];
    const cols = {};
    for (let x = lo; x <= hi; x++) cols[x] = 'swapping';
    steps.push({ arr: [...a], msg: `병합 완료: [${lo}..${hi}] → [${a.slice(lo, hi + 1).join(', ')}]`, colors: cols });
  }
  ms(0, a.length - 1);
  const all = {}; a.forEach((_, i) => all[i] = 'sorted');
  steps.push({ arr: [...a], msg: '정렬 완료!', colors: all });
  return steps;
}

const ALGORITHMS = [
  { id: 'bubble', name: '버블 정렬', avg: 'O(n²)', worst: 'O(n²)', stable: '안정', fn: bubbleSortSteps },
  { id: 'selection', name: '선택 정렬', avg: 'O(n²)', worst: 'O(n²)', stable: '불안정', fn: selectionSortSteps },
  { id: 'insertion', name: '삽입 정렬', avg: 'O(n²)', worst: 'O(n²)', stable: '안정', fn: insertionSortSteps },
  { id: 'quick', name: '퀵 정렬', avg: 'O(n log n)', worst: 'O(n²)', stable: '불안정', fn: quickSortSteps },
  { id: 'merge', name: '병합 정렬', avg: 'O(n log n)', worst: 'O(n log n)', stable: '안정', fn: mergeSortSteps },
];

export default function SortVisualizer() {
  const [algo, setAlgo] = useState(ALGORITHMS[0]);
  const [original, setOriginal] = useState(() => generateArray(10));
  const [steps, setSteps] = useState(() => ALGORITHMS[0].fn(generateArray(10)));
  const [stepIdx, setStepIdx] = useState(0);

  const reset = useCallback(() => {
    const arr = generateArray(10);
    setOriginal(arr);
    const s = algo.fn(arr);
    setSteps(s);
    setStepIdx(0);
  }, [algo]);

  const changeAlgo = useCallback((a) => {
    setAlgo(a);
    const s = a.fn(original);
    setSteps(s);
    setStepIdx(0);
  }, [original]);

  const step = steps[stepIdx] || steps[0];
  const maxVal = Math.max(...step.arr);

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 16 }}>
        {ALGORITHMS.map((a) => (
          <button key={a.id} onClick={() => changeAlgo(a)}
            style={{ padding: '8px 16px', borderRadius: 8, border: algo.id === a.id ? '2px solid #2563eb' : '1px solid #ddd', background: algo.id === a.id ? '#eff6ff' : '#fff', cursor: 'pointer', fontWeight: algo.id === a.id ? 700 : 400, fontSize: 14 }}>
            {a.name}
          </button>
        ))}
      </div>

      <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: 4, height: 200, marginBottom: 16 }}>
          {step.arr.map((val, i) => (
            <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 4, color: COLORS[step.colors[i]] || '#64748b' }}>{val}</div>
              <div style={{ width: '100%', height: `${(val / maxVal) * 160}px`, background: COLORS[step.colors[i]] || COLORS.default, borderRadius: '4px 4px 0 0', transition: 'all 0.2s' }} />
              <div style={{ fontSize: 10, color: '#94a3b8', marginTop: 2 }}>{i}</div>
            </div>
          ))}
        </div>
        <div style={{ textAlign: 'center', fontSize: 14, fontWeight: 500, color: '#334155', minHeight: 24 }}>{step.msg}</div>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 16 }}>
        <button onClick={() => setStepIdx(0)} disabled={stepIdx === 0} style={btnStyle}>⏮</button>
        <button onClick={() => setStepIdx(Math.max(0, stepIdx - 1))} disabled={stepIdx === 0} style={btnStyle}>◀</button>
        <span style={{ fontSize: 13, color: '#64748b', minWidth: 80, textAlign: 'center' }}>{stepIdx + 1} / {steps.length}</span>
        <button onClick={() => setStepIdx(Math.min(steps.length - 1, stepIdx + 1))} disabled={stepIdx === steps.length - 1} style={btnStyle}>▶</button>
        <button onClick={() => setStepIdx(steps.length - 1)} disabled={stepIdx === steps.length - 1} style={btnStyle}>⏭</button>
        <div style={{ flex: 1 }} />
        <button onClick={reset} style={{ ...btnStyle, background: '#2563eb', color: '#fff' }}>새 배열</button>
      </div>

      <div style={{ background: '#f8fafc', borderRadius: 10, padding: 16, border: '1px solid #e2e8f0' }}>
        <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 8 }}>{algo.name} 정보</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, fontSize: 14 }}>
          <div><span style={{ color: '#64748b' }}>평균: </span><strong>{algo.avg}</strong></div>
          <div><span style={{ color: '#64748b' }}>최악: </span><strong>{algo.worst}</strong></div>
          <div><span style={{ color: '#64748b' }}>안정성: </span><strong>{algo.stable}</strong></div>
        </div>
      </div>

      <div style={{ marginTop: 16, display: 'flex', gap: 12, fontSize: 12 }}>
        {[['비교 중', COLORS.comparing], ['교환', COLORS.swapping], ['확정', COLORS.sorted], ['피벗', COLORS.pivot]].map(([label, color]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <div style={{ width: 12, height: 12, borderRadius: 3, background: color }} />{label}
          </div>
        ))}
      </div>
    </div>
  );
}

const btnStyle = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 16 };
