import { useState, useMemo } from 'react';

const PRECEDENCE = { '+': 1, '-': 1, '*': 2, '/': 2 };
const isOp = c => '+-*/'.includes(c);

function infixToPostfixSteps(expr) {
  const tokens = expr.match(/[A-Z0-9]+|[+\-*/()]/g) || [];
  const steps = []; const stack = []; const output = [];
  tokens.forEach(t => {
    if (t === '(') {
      stack.push(t);
      steps.push({ output: [...output], stack: [...stack], msg: `'(' → 스택에 push`, token: t });
    } else if (t === ')') {
      while (stack.length && stack[stack.length - 1] !== '(') {
        output.push(stack.pop());
      }
      stack.pop(); // remove '('
      steps.push({ output: [...output], stack: [...stack], msg: `')' → '(' 만날 때까지 pop → 출력: ${output.join(' ')}`, token: t });
    } else if (isOp(t)) {
      while (stack.length && stack[stack.length - 1] !== '(' && (PRECEDENCE[stack[stack.length - 1]] || 0) >= PRECEDENCE[t]) {
        output.push(stack.pop());
      }
      stack.push(t);
      steps.push({ output: [...output], stack: [...stack], msg: `'${t}' → 우선순위 ≥ 인 것 pop 후 push`, token: t });
    } else {
      output.push(t);
      steps.push({ output: [...output], stack: [...stack], msg: `피연산자 '${t}' → 바로 출력`, token: t });
    }
  });
  while (stack.length) output.push(stack.pop());
  steps.push({ output: [...output], stack: [], msg: `끝 → 스택 비우기. 후위식: ${output.join(' ')}`, token: '' });
  return steps;
}

function evalPostfixSteps(expr) {
  const tokens = expr.trim().split(/\s+/);
  const steps = []; const stack = [];
  tokens.forEach(t => {
    if (isOp(t)) {
      const b = stack.pop(), a = stack.pop();
      let result;
      switch (t) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/': result = Math.floor(a / b); break;
      }
      stack.push(result);
      steps.push({ stack: [...stack], msg: `pop ${a}, ${b} → ${a} ${t} ${b} = ${result} → push`, token: t });
    } else {
      stack.push(Number(t));
      steps.push({ stack: [...stack], msg: `${t} → push`, token: t });
    }
  });
  steps.push({ stack: [...stack], msg: `결과: ${stack[0]}`, token: '' });
  return steps;
}

const CONVERT_EXAMPLES = [
  { name: 'A + B * C', expr: 'A+B*C' },
  { name: 'A * (B + C) - D', expr: 'A*(B+C)-D' },
  { name: '(A + B) * (C - D)', expr: '(A+B)*(C-D)' },
  { name: 'A + B * C - D / E', expr: 'A+B*C-D/E' },
];

const EVAL_EXAMPLES = [
  { name: '5 3 2 * + 4 -', expr: '5 3 2 * + 4 -' },
  { name: '6 2 3 + - 3 *', expr: '6 2 3 + - 3 *' },
  { name: '3 4 + 2 * 7 /', expr: '3 4 + 2 * 7 /' },
];

export default function StackPostfix() {
  const [tab, setTab] = useState('convert');
  const [convExpr, setConvExpr] = useState(CONVERT_EXAMPLES[0].expr);
  const [evalExpr, setEvalExpr] = useState(EVAL_EXAMPLES[0].expr);
  const [stepIdx, setStepIdx] = useState(0);

  const convSteps = useMemo(() => infixToPostfixSteps(convExpr), [convExpr]);
  const evalSteps = useMemo(() => evalPostfixSteps(evalExpr), [evalExpr]);
  const steps = tab === 'convert' ? convSteps : evalSteps;
  const si = Math.min(stepIdx, steps.length - 1);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 16 }}>
        {[['convert', '중위→후위 변환'], ['eval', '후위식 계산']].map(([id, label]) => (
          <button key={id} onClick={() => { setTab(id); setStepIdx(0); }}
            style={{ padding: '8px 20px', borderRadius: 8, border: tab === id ? '2px solid #2563eb' : '1px solid #ddd', background: tab === id ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 14, fontWeight: tab === id ? 700 : 400 }}>
            {label}
          </button>
        ))}
      </div>

      {tab === 'convert' ? (
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {CONVERT_EXAMPLES.map(e => (
            <button key={e.expr} onClick={() => { setConvExpr(e.expr); setStepIdx(0); }}
              style={{ padding: '6px 14px', borderRadius: 8, border: convExpr === e.expr ? '2px solid #7c3aed' : '1px solid #ddd', background: convExpr === e.expr ? '#faf5ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
              {e.name}
            </button>
          ))}
        </div>
      ) : (
        <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
          {EVAL_EXAMPLES.map(e => (
            <button key={e.expr} onClick={() => { setEvalExpr(e.expr); setStepIdx(0); }}
              style={{ padding: '6px 14px', borderRadius: 8, border: evalExpr === e.expr ? '2px solid #7c3aed' : '1px solid #ddd', background: evalExpr === e.expr ? '#faf5ff' : '#fff', cursor: 'pointer', fontSize: 13 }}>
              {e.name}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', gap: 16 }}>
        {/* Stack visualization */}
        <div style={{ width: 120, background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb' }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 8, textAlign: 'center' }}>스택</div>
          <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: 4, minHeight: 200 }}>
            {(tab === 'convert' ? steps[si].stack : steps[si].stack).map((item, i) => (
              <div key={i} style={{ padding: '8px', background: '#eff6ff', borderRadius: 6, textAlign: 'center', fontWeight: 700, fontSize: 18, border: '1px solid #bfdbfe' }}>
                {item}
              </div>
            ))}
          </div>
          <div style={{ textAlign: 'center', fontSize: 10, color: '#94a3b8', marginTop: 4 }}>← top</div>
        </div>

        {/* Output / Info */}
        <div style={{ flex: 1 }}>
          {tab === 'convert' && (
            <div style={{ background: '#fff', borderRadius: 12, padding: 16, border: '1px solid #e5e7eb', marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 700, color: '#64748b', marginBottom: 8 }}>출력 (후위식)</div>
              <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', minHeight: 40 }}>
                {steps[si].output.map((item, i) => (
                  <div key={i} style={{ padding: '6px 12px', background: isOp(item) ? '#fef3c7' : '#f0fdf4', borderRadius: 6, fontWeight: 700, fontSize: 16, border: `1px solid ${isOp(item) ? '#fbbf24' : '#86efac'}` }}>
                    {item}
                  </div>
                ))}
              </div>
            </div>
          )}

          <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, fontSize: 14, color: '#166534', border: '1px solid #bbf7d0', marginBottom: 12 }}>
            {steps[si].msg}
          </div>

          <div style={{ background: '#fff', borderRadius: 10, padding: 12, border: '1px solid #e5e7eb', fontSize: 13, color: '#64748b' }}>
            {tab === 'convert' ? (
              <>
                <div><strong>규칙:</strong></div>
                <div>1. 피연산자 → 바로 출력</div>
                <div>2. '(' → 스택 push</div>
                <div>3. ')' → '(' 만날 때까지 pop하여 출력</div>
                <div>4. 연산자 → 스택 top의 우선순위 ≥ 이면 pop 후 push</div>
                <div>5. 끝나면 스택 모두 pop</div>
                <div style={{ marginTop: 4 }}>우선순위: * / (2) &gt; + - (1)</div>
              </>
            ) : (
              <>
                <div><strong>규칙:</strong></div>
                <div>1. 피연산자 → push</div>
                <div>2. 연산자 → pop 2개, 계산, 결과 push</div>
                <div>   (먼저 pop한 것이 오른쪽 피연산자)</div>
              </>
            )}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginTop: 12 }}>
        <button onClick={() => setStepIdx(0)} disabled={si === 0} style={btnS}>⏮</button>
        <button onClick={() => setStepIdx(Math.max(0, si - 1))} disabled={si === 0} style={btnS}>◀</button>
        <span style={{ fontSize: 13, color: '#64748b', minWidth: 80, textAlign: 'center' }}>{si + 1} / {steps.length}</span>
        <button onClick={() => setStepIdx(Math.min(steps.length - 1, si + 1))} disabled={si === steps.length - 1} style={btnS}>▶</button>
        <button onClick={() => setStepIdx(steps.length - 1)} disabled={si === steps.length - 1} style={btnS}>⏭</button>
      </div>
    </div>
  );
}

const btnS = { padding: '8px 16px', borderRadius: 8, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer', fontSize: 16 };
