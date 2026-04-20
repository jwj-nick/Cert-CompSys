import { useState, useCallback } from 'react';

const QUESTIONS = [
  {
    category: '포인터 기초',
    code: `int a = 10, b = 20;
int *p = &a;
*p = 30;
p = &b;
*p = 40;
printf("%d %d", a, b);`,
    answer: '30 40',
    hint: 'p가 a를 가리킬 때 *p=30 → a=30, p가 b를 가리킬 때 *p=40 → b=40',
    trace: ['a=10, b=20', 'p→a', '*p=30 → a=30', 'p→b', '*p=40 → b=40', '출력: 30 40'],
  },
  {
    category: '포인터 기초',
    code: `int arr[5] = {10, 20, 30, 40, 50};
int *p = arr;
printf("%d ", *(p+2));
p += 3;
printf("%d", *p);`,
    answer: '30 40',
    hint: 'p+2는 arr[2]=30, p+=3 후 p는 arr[3]=40',
    trace: ['p=&arr[0]', '*(p+2) = arr[2] = 30', 'p+=3 → p=&arr[3]', '*p = arr[3] = 40'],
  },
  {
    category: '포인터 기초',
    code: `int x = 5;
int *p = &x;
int **pp = &p;
**pp = 10;
printf("%d", x);`,
    answer: '10',
    hint: 'pp→p→x, **pp는 x를 의미',
    trace: ['x=5, p→x, pp→p', '**pp = *(*pp) = *(p) = x', '**pp=10 → x=10'],
  },
  {
    category: '비트연산',
    code: `int a = 12, b = 10;
printf("%d ", a & b);
printf("%d ", a | b);
printf("%d ", a ^ b);
printf("%d", ~a & 0xFF);`,
    answer: '8 14 6 243',
    hint: '12=1100, 10=1010 → AND=1000(8), OR=1110(14), XOR=0110(6), ~12의 하위8비트=11110011(243)',
    trace: ['12=1100₂, 10=1010₂', '1100 & 1010 = 1000 = 8', '1100 | 1010 = 1110 = 14', '1100 ^ 1010 = 0110 = 6', '~1100 & 0xFF = 11110011 = 243'],
  },
  {
    category: '비트연산',
    code: `int x = 5;
printf("%d ", x << 2);
printf("%d", x >> 1);`,
    answer: '20 2',
    hint: '5=101₂, <<2 = 10100₂=20, >>1 = 10₂=2',
    trace: ['x=5=101₂', '101 << 2 = 10100 = 20', '101 >> 1 = 10 = 2'],
  },
  {
    category: '재귀',
    code: `int f(int n) {
  if (n <= 1) return 1;
  return n * f(n - 1);
}
printf("%d", f(5));`,
    answer: '120',
    hint: '5! = 5×4×3×2×1 = 120',
    trace: ['f(5)=5*f(4)', 'f(4)=4*f(3)', 'f(3)=3*f(2)', 'f(2)=2*f(1)', 'f(1)=1', '역순: 2*1=2, 3*2=6, 4*6=24, 5*24=120'],
  },
  {
    category: '재귀',
    code: `int f(int n) {
  if (n <= 0) return 0;
  return n + f(n - 2);
}
printf("%d", f(7));`,
    answer: '16',
    hint: 'f(7)=7+f(5)=7+5+f(3)=7+5+3+f(1)=7+5+3+1+f(-1)=7+5+3+1+0=16',
    trace: ['f(7)=7+f(5)', 'f(5)=5+f(3)', 'f(3)=3+f(1)', 'f(1)=1+f(-1)', 'f(-1)=0', '합: 7+5+3+1+0=16'],
  },
  {
    category: '배열/문자열',
    code: `char s[] = "HELLO";
int i, count = 0;
for (i = 0; s[i] != '\\0'; i++)
  count++;
printf("%d", count);`,
    answer: '5',
    hint: 'H,E,L,L,O → 5글자',
    trace: ['s="HELLO\\0"', 'i=0: H, i=1: E, i=2: L, i=3: L, i=4: O', 'i=5: \\0 → 종료', 'count=5'],
  },
  {
    category: '배열/문자열',
    code: `int a[3][3] = {{1,2,3},{4,5,6},{7,8,9}};
int sum = 0;
for (int i = 0; i < 3; i++)
  sum += a[i][i];
printf("%d", sum);`,
    answer: '15',
    hint: '대각선 합: a[0][0]+a[1][1]+a[2][2] = 1+5+9',
    trace: ['a[0][0]=1', 'a[1][1]=5', 'a[2][2]=9', 'sum=1+5+9=15'],
  },
  {
    category: 'struct',
    code: `struct Point { int x; int y; };
struct Point p = {3, 7};
struct Point *ptr = &p;
ptr->x = 10;
printf("%d %d", p.x, p.y);`,
    answer: '10 7',
    hint: 'ptr->x는 p.x와 동일, x만 변경',
    trace: ['p={3,7}', 'ptr→p', 'ptr->x=10 → p.x=10', '출력: 10 7'],
  },
  {
    category: '포인터 기초',
    code: `void swap(int *a, int *b) {
  int t = *a; *a = *b; *b = t;
}
int x = 3, y = 7;
swap(&x, &y);
printf("%d %d", x, y);`,
    answer: '7 3',
    hint: '포인터로 전달하여 원본 값 교환',
    trace: ['x=3, y=7', 'a→x, b→y', 't=3, *a=7(x=7), *b=3(y=3)', '출력: 7 3'],
  },
  {
    category: '재귀',
    code: `void f(int n) {
  if (n <= 0) return;
  printf("%d ", n);
  f(n - 1);
  printf("%d ", n);
}
f(3);`,
    answer: '3 2 1 1 2 3',
    hint: '재귀 호출 전후 모두 출력 — 들어갈 때 3,2,1 나올 때 1,2,3',
    trace: ['f(3): 출력 3, f(2) 호출', 'f(2): 출력 2, f(1) 호출', 'f(1): 출력 1, f(0) 호출', 'f(0): return', 'f(1) 복귀: 출력 1', 'f(2) 복귀: 출력 2', 'f(3) 복귀: 출력 3'],
  },
];

export default function PointerTracing() {
  const [qIdx, setQIdx] = useState(0);
  const [userInput, setUserInput] = useState('');
  const [result, setResult] = useState(null);
  const [showHint, setShowHint] = useState(false);
  const [showTrace, setShowTrace] = useState(false);
  const [score, setScore] = useState({ correct: 0, total: 0 });
  const [filter, setFilter] = useState('전체');

  const categories = ['전체', ...new Set(QUESTIONS.map(q => q.category))];
  const filtered = filter === '전체' ? QUESTIONS : QUESTIONS.filter(q => q.category === filter);
  const q = filtered[qIdx % filtered.length];

  const check = useCallback(() => {
    const correct = userInput.trim() === q.answer;
    setResult(correct ? '정답!' : `오답. 정답: ${q.answer}`);
    setScore(s => ({ correct: s.correct + (correct ? 1 : 0), total: s.total + 1 }));
  }, [userInput, q]);

  const next = useCallback(() => {
    setQIdx((qIdx + 1) % filtered.length);
    setUserInput('');
    setResult(null);
    setShowHint(false);
    setShowTrace(false);
  }, [qIdx, filtered.length]);

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', fontFamily: 'system-ui' }}>
      <div style={{ display: 'flex', gap: 8, marginBottom: 12, flexWrap: 'wrap', alignItems: 'center' }}>
        {categories.map(c => (
          <button key={c} onClick={() => { setFilter(c); setQIdx(0); setResult(null); setUserInput(''); setShowHint(false); setShowTrace(false); }}
            style={{ padding: '6px 14px', borderRadius: 8, border: filter === c ? '2px solid #2563eb' : '1px solid #ddd', background: filter === c ? '#eff6ff' : '#fff', cursor: 'pointer', fontSize: 13, fontWeight: filter === c ? 700 : 400 }}>
            {c}
          </button>
        ))}
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 14, color: '#64748b' }}>{score.correct}/{score.total} 정답</div>
      </div>

      <div style={{ background: '#fff', borderRadius: 12, padding: 24, border: '1px solid #e5e7eb', marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
          <span style={{ fontSize: 13, color: '#64748b' }}>문제 {(qIdx % filtered.length) + 1} / {filtered.length}</span>
          <span style={{ fontSize: 12, padding: '2px 10px', borderRadius: 12, background: '#f1f5f9', color: '#64748b' }}>{q.category}</span>
        </div>

        <div style={{ fontSize: 15, fontWeight: 600, marginBottom: 12 }}>다음 코드의 출력 결과는?</div>

        <pre style={{ background: '#1e293b', color: '#e2e8f0', padding: 16, borderRadius: 8, fontSize: 14, lineHeight: 1.6, overflow: 'auto', margin: '0 0 16px 0' }}>
          {q.code}
        </pre>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', marginBottom: 12 }}>
          <input value={userInput} onChange={e => setUserInput(e.target.value)} disabled={result !== null}
            placeholder="출력 결과 입력" style={{ flex: 1, padding: '10px 16px', borderRadius: 8, border: '1px solid #ddd', fontSize: 16, fontFamily: 'monospace' }}
            onKeyDown={e => e.key === 'Enter' && !result && userInput.trim() && check()} />
          <button onClick={check} disabled={result !== null || !userInput.trim()}
            style={{ padding: '10px 20px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 14, fontWeight: 600 }}>
            확인
          </button>
        </div>

        {result && (
          <div style={{ fontSize: 16, fontWeight: 700, color: result === '정답!' ? '#16a34a' : '#dc2626', marginBottom: 8 }}>
            {result}
          </div>
        )}
      </div>

      {/* Controls */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        <button onClick={() => setShowHint(!showHint)}
          style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: 13 }}>
          {showHint ? '힌트 숨기기' : '힌트 보기'}
        </button>
        <button onClick={() => setShowTrace(!showTrace)}
          style={{ padding: '8px 16px', borderRadius: 8, border: '1px solid #ddd', background: '#fff', cursor: 'pointer', fontSize: 13 }}>
          {showTrace ? '트레이스 숨기기' : '실행 트레이스'}
        </button>
        <button onClick={next}
          style={{ padding: '8px 16px', borderRadius: 8, border: 'none', background: '#2563eb', color: '#fff', cursor: 'pointer', fontSize: 13, fontWeight: 600 }}>
          다음 문제 →
        </button>
      </div>

      {showHint && (
        <div style={{ background: '#fffbeb', borderRadius: 10, padding: 12, fontSize: 14, color: '#92400e', border: '1px solid #fde68a', marginBottom: 8 }}>
          {q.hint}
        </div>
      )}

      {showTrace && (
        <div style={{ background: '#f0fdf4', borderRadius: 10, padding: 12, border: '1px solid #bbf7d0', marginBottom: 8 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: '#166534', marginBottom: 6 }}>실행 트레이스:</div>
          {q.trace.map((t, i) => (
            <div key={i} style={{ fontSize: 13, color: '#166534', padding: '2px 0', fontFamily: 'monospace' }}>
              {i + 1}. {t}
            </div>
          ))}
        </div>
      )}

      <div style={{ background: '#f8fafc', borderRadius: 10, padding: 12, border: '1px solid #e2e8f0', fontSize: 12, color: '#64748b' }}>
        <strong>C 포인터 핵심:</strong> &x=주소, *p=역참조 | p+1은 sizeof(타입)만큼 이동 | **pp는 이중 포인터 역참조<br />
        <strong>비트연산:</strong> &(AND) |(OR) ^(XOR) ~(NOT) &lt;&lt;(좌시프트) &gt;&gt;(우시프트)
      </div>
    </div>
  );
}
