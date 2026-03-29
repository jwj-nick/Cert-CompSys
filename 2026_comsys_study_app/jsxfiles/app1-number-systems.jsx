import { useState } from "react";

const C = { bg:"#111",card:"#1a1a1a",acc:"#e8c547",dim:"#777",t1:"#f0ede6",t2:"#b8b4ac",g:"#4caf50",r:"#ef5350",bd:"#2a2a2a" };

const concepts = [
  { title:"보수 & 뺄셈", items:[
    ["n-1의 보수","각 자릿수를 (n-1)에서 뺌\n2진→비트반전, 10진→9에서 뺌"],
    ["n의 보수","(n-1의 보수)+1\n뺄셈을 덧셈으로 처리할 때 사용"],
    ["2의 보수 뺄셈","A-B = A+(B의 2의 보수)\n캐리 발생→버림(양수), 무캐리→결과의 2의보수 취해 음수"],
    ["10의 보수 뺄셈","A-B = A+(B의 10의 보수)\n캐리 처리 동일"],
    ["오버플로우","C_in ⊕ C_out = 1이면 오버플로우\n같은 부호끼리 더해 다른 부호 나올 때"],
    ["가감산기 회로","XOR + Full Adder\nSUB=0→A+B, SUB=1→A+(B⊕1)+1 = A-B"],
  ]},
  { title:"고정소수점", items:[
    ["부호+절대값","MSB=부호(0=+,1=-), 나머지=절대값\n-5(8bit) = 10000101"],
    ["1의 보수","양수 비트 전부 반전\n-5 = 11111010, 0이 두 개(+0,-0)"],
    ["2의 보수","1의 보수 + 1\n-5 = 11111011, 0 하나, 현대 표준"],
    ["표현범위(2의 보수)","n비트: -2^(n-1) ~ 2^(n-1)-1\n8비트: -128 ~ +127"],
    ["소수부 고정소수점","정수/소수 비트 수 고정\nQ8.8 = 부호1 + 정수7 + 소수8 = 16bit"],
  ]},
  { title:"IEEE 754 부동소수점", items:[
    ["단정밀도(32bit)","부호1 + 지수8 + 가수23\nBias = 127"],
    ["배정밀도(64bit)","부호1 + 지수11 + 가수52\nBias = 1023"],
    ["정규화","1.xxxxx × 2^e 형태\n앞의 1 = hidden bit (저장 안 함)"],
    ["지수부 저장","실제지수 + Bias(127)\n지수=3 → 저장값=130 = 10000010₂"],
    ["특수값","지수 전1+가수0 = ±∞\n지수 전1+가수≠0 = NaN\n전0+전0 = ±0"],
    ["최소 정규화 양수","지수=00000001 → 2^(-126) ≈ 1.175×10⁻³⁸"],
  ]},
  { title:"부동소수점 연산", items:[
    ["덧셈/뺄셈 절차","①지수 정렬(작은쪽 시프트) → ②가수 연산 → ③정규화 → ④반올림"],
    ["지수 정렬","작은 지수의 가수를 오른쪽 시프트\n큰 지수에 맞춤"],
    ["곱셈","가수×가수, 지수+지수, 부호 XOR"],
    ["나눗셈","가수÷가수, 지수-지수, 부호 XOR"],
    ["정규화(연산 후)","1.xxx 아니면 시프트\n왼쪽→지수감소, 오른쪽→지수증가"],
  ]},
];

const quizzes = [
  { q:"7264의 9의 보수?", o:["2735","2736","7263","2734"], a:0, e:"9-7=2, 9-2=7, 9-6=3, 9-4=5 → 2735" },
  { q:"7264의 10의 보수?", o:["2736","2735","2834","7264"], a:0, e:"9의보수(2735)+1 = 2736" },
  { q:"8bit 2의보수: 01010011-00111001?", o:["00011010","00011011","11100101","00011001"], a:0, e:"B의 2의보수=11000111\n01010011+11000111 = 1|00011010\n캐리 버림 → 26₁₀" },
  { q:"8bit: 00100101-01101000 결과?", o:["-67","-68","67","-65"], a:0, e:"합=10111101, 무캐리\n2의보수=01000011=67 → -67" },
  { q:"4자리 10진: 3250-1728 (10의 보수)?", o:["1522","1523","8478","1521"], a:0, e:"1728→10의보수8272\n3250+8272=11522, 캐리버림→1522" },
  { q:"01110000+00110000 오버플로우?", o:["발생","미발생"], a:0, e:"112+48=160 → 8bit초과\n양+양=음(10100000) → 오버플로우" },
  { q:"가감산기 SUB=1일 때 B는?", o:["XOR 거침","AND 거침","OR 거침","그대로"], a:0, e:"B⊕1=반전, C_in=1 → 2의 보수 완성" },
  { q:"1450-3275 (10의 보수)?", o:["-1825","8175","-1826","1825"], a:0, e:"10의보수6725\n1450+6725=8175, 무캐리→-1825" },
  { q:"8bit 부호+절대값 -53?", o:["10110101","11001011","11010101","10110100"], a:0, e:"53=0110101₂ → 1+0110101 = 10110101" },
  { q:"8bit 1의 보수 -53?", o:["11001010","10110101","11010100","11001011"], a:0, e:"00110101 반전 → 11001010" },
  { q:"8bit 2의 보수 -53?", o:["11001011","11001010","10110101","11010101"], a:0, e:"1의보수(11001010)+1 = 11001011" },
  { q:"8bit 2의 보수 표현 범위?", o:["-128~127","-127~128","-128~128","-127~127"], a:0, e:"-2⁷ ~ 2⁷-1 = -128 ~ 127" },
  { q:"-6.75 IEEE754 단정밀도 부호비트?", o:["1","0"], a:0, e:"음수 → 부호비트 = 1" },
  { q:"-6.75 단정밀도 지수부(8bit)?", o:["10000001","10000010","01111111","10000000"], a:0, e:"6.75=110.11=1.1011×2²\n지수2+127=129=10000001" },
  { q:"-6.75 가수부 앞 4비트?", o:["1011","1101","0110","1100"], a:0, e:"1.1011에서 hidden bit 제외 → 1011..." },
  { q:"0 10000010 10110...0 의 10진값?", o:["13.5","11.5","12.5","10.5"], a:0, e:"지수=130-127=3\n1.1011×2³=1101.1=13.5" },
  { q:"단정밀도 최소 양의 정규화수 지수부?", o:["00000001","00000000","01111111","00000010"], a:0, e:"최소정규화: 지수=1, 실제=-126\n≈1.175×10⁻³⁸" },
  { q:"지수 전부1 + 가수 전부0 =?", o:["±∞","NaN","0","최대값"], a:0, e:"±∞. 가수≠0이면 NaN" },
  { q:"1.101×2³ + 1.011×2¹ 첫 단계?", o:["1.011을 우시프트","1.101을 우시프트","1.011을 좌시프트","둘 다"], a:0, e:"작은 지수(1)를 큰 지수(3)에 맞춤\n1.011→0.01011" },
  { q:"위 문제 가수 덧셈 결과?", o:["1.11111×2³","10.00011×2³","1.10111×2³","1.11011×2³"], a:0, e:"1.10100+0.01011=1.11111 (×2³)" },
  { q:"1.010×2⁴ - 1.001×2⁴ 정규화?", o:["1.000×2¹","0.001×2⁴","1.000×2²","1.000×2⁰"], a:0, e:"0.001→1.000, 지수 4-3=1" },
  { q:"부동소수점 곱셈 시 지수 처리?", o:["지수끼리 덧셈","지수끼리 뺄셈","지수끼리 곱셈","큰 지수 선택"], a:0, e:"곱셈: 가수×가수, 지수+지수, 부호XOR" },
];

function shuffle(a){const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;}

export default function App(){
  const [view,setView]=useState("home");
  const [cIdx,setCIdx]=useState(0);
  const [qs,setQs]=useState([]);
  const [qi,setQi]=useState(0);
  const [sel,setSel]=useState(null);
  const [show,setShow]=useState(false);
  const [score,setScore]=useState(0);
  const [wrongs,setWrongs]=useState([]);
  const [sOpts,setSOpts]=useState([]);
  const [cAns,setCAns]=useState(0);

  const setupQ=(list,i)=>{
    const q=list[i];
    const m=q.o.map((t,j)=>({t,c:j===q.a}));
    const s=shuffle(m);
    setSOpts(s.map(x=>x.t));
    setCAns(s.findIndex(x=>x.c));
  };

  const startQuiz=()=>{
    const s=shuffle(quizzes);
    setQs(s);setQi(0);setSel(null);setShow(false);setScore(0);setWrongs([]);
    setupQ(s,0);setView("quiz");
  };

  const pick=(i)=>{
    if(show)return;
    setSel(i);setShow(true);
    if(i===cAns)setScore(s=>s+1);
    else setWrongs(w=>[...w,{q:qs[qi].q,my:sOpts[i],ans:qs[qi].o[qs[qi].a],e:qs[qi].e}]);
  };

  const next=()=>{
    if(qi+1>=qs.length){setView("result");return;}
    const ni=qi+1;setQi(ni);setSel(null);setShow(false);setupQ(qs,ni);
  };

  const s={
    wrap:{fontFamily:"'Pretendard',sans-serif",background:C.bg,color:C.t1,minHeight:"100vh",padding:16,maxWidth:600,margin:"0 auto"},
    hdr:{fontSize:22,fontWeight:800,color:C.acc,textAlign:"center",margin:"16px 0 4px"},
    sub:{fontSize:12,color:C.dim,textAlign:"center",marginBottom:24},
    btn:(a)=>({padding:"12px 16px",border:`1px solid ${a?C.acc:C.bd}`,borderRadius:8,background:a?C.acc+"18":C.card,color:a?C.acc:C.t2,cursor:"pointer",fontSize:14,fontWeight:600,width:"100%"}),
    back:{background:"none",border:"none",color:C.dim,cursor:"pointer",fontSize:13,padding:0,marginBottom:12},
  };

  if(view==="home") return(
    <div style={s.wrap}>
      <div style={s.hdr}>± 수 체계 & 연산</div>
      <div style={s.sub}>보수 · 고정소수점 · IEEE754 · 부동소수점연산</div>
      <div style={{fontSize:12,color:C.acc,fontWeight:700,marginBottom:8,letterSpacing:2}}>개념 정리</div>
      <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:24}}>
        {concepts.map((c,i)=>(
          <button key={i} style={s.btn(false)} onClick={()=>{setCIdx(i);setView("concept")}}>{c.title}</button>
        ))}
      </div>
      <button style={s.btn(true)} onClick={startQuiz}>문제 풀기 ({quizzes.length}문제 랜덤)</button>
    </div>
  );

  if(view==="concept"){
    const c=concepts[cIdx];
    return(
      <div style={s.wrap}>
        <button style={s.back} onClick={()=>setView("home")}>← 돌아가기</button>
        <div style={{fontSize:18,fontWeight:800,color:C.acc,marginBottom:16}}>{c.title}</div>
        {c.items.map(([t,d],i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:10,padding:"12px 14px",marginBottom:8}}>
            <div style={{fontSize:14,fontWeight:700,color:C.acc,marginBottom:4}}>{t}</div>
            <div style={{fontSize:13,color:C.t2,whiteSpace:"pre-line",lineHeight:1.7}}>{d}</div>
          </div>
        ))}
        <button style={{...s.btn(true),marginTop:12}} onClick={startQuiz}>문제 풀기 →</button>
      </div>
    );
  }

  if(view==="quiz"){
    const q=qs[qi];
    return(
      <div style={s.wrap}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
          <button style={s.back} onClick={()=>setView("home")}>← 홈</button>
          <span style={{fontSize:12,color:C.dim}}>{qi+1}/{qs.length}</span>
        </div>
        <div style={{height:3,background:C.bd,borderRadius:2,marginBottom:16}}>
          <div style={{height:"100%",background:C.acc,borderRadius:2,width:`${((qi+1)/qs.length)*100}%`,transition:"width .3s"}}/>
        </div>
        <div style={{fontSize:15,fontWeight:700,marginBottom:16,lineHeight:1.6}}>{q.q}</div>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {sOpts.map((o,i)=>{
            let bg=C.card,bc=C.bd,cl=C.t2;
            if(show){
              if(i===cAns){bg=C.g+"20";bc=C.g;cl=C.g;}
              else if(i===sel){bg=C.r+"20";bc=C.r;cl=C.r;}
            }
            return <button key={i} onClick={()=>pick(i)} style={{padding:"11px 14px",border:`1px solid ${bc}`,borderRadius:8,background:bg,color:cl,cursor:show?"default":"pointer",fontSize:14,textAlign:"left",fontFamily:"monospace",wordBreak:"break-all"}}>{o}</button>;
          })}
        </div>
        {show&&<div style={{marginTop:14,background:C.card,border:`1px solid ${C.bd}`,borderRadius:10,padding:"12px 14px"}}>
          <div style={{fontSize:14,fontWeight:700,color:sel===cAns?C.g:C.r,marginBottom:4}}>{sel===cAns?"✓ 정답":"✗ 오답"}</div>
          <div style={{fontSize:13,color:C.t2,whiteSpace:"pre-line",lineHeight:1.7}}>{q.e}</div>
        </div>}
        {show&&<button onClick={next} style={{...s.btn(true),marginTop:12}}>{qi+1>=qs.length?"결과 보기":"다음 →"}</button>}
      </div>
    );
  }

  if(view==="result"){
    const pct=Math.round(score/qs.length*100);
    return(
      <div style={s.wrap}>
        <div style={{textAlign:"center",margin:"20px 0"}}>
          <div style={{fontSize:48,fontWeight:800,color:pct>=80?C.g:pct>=60?C.acc:C.r}}>{pct}%</div>
          <div style={{fontSize:14,color:C.t2}}>{qs.length}문제 중 {score}문제 정답</div>
        </div>
        {wrongs.length>0&&<>
          <div style={{fontSize:12,color:C.r,fontWeight:700,marginBottom:8}}>틀린 문제 복습</div>
          {wrongs.map((w,i)=>(
            <div key={i} style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:10,padding:"12px 14px",marginBottom:8}}>
              <div style={{fontSize:13,fontWeight:600,marginBottom:4}}>{w.q}</div>
              <div style={{fontSize:12,color:C.r}}>내 답: {w.my}</div>
              <div style={{fontSize:12,color:C.g}}>정답: {w.ans}</div>
              <div style={{fontSize:12,color:C.dim,whiteSpace:"pre-line",marginTop:4}}>{w.e}</div>
            </div>
          ))}
        </>}
        <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginTop:16}}>
          <button style={s.btn(false)} onClick={()=>setView("home")}>홈으로</button>
          <button style={s.btn(true)} onClick={startQuiz}>다시 풀기</button>
        </div>
      </div>
    );
  }
}
