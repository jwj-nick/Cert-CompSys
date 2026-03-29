import { useState } from "react";

const C = { bg:"#111",card:"#1a1a1a",acc:"#7ecfff",dim:"#777",t1:"#f0ede6",t2:"#b8b4ac",g:"#4caf50",r:"#ef5350",bd:"#2a2a2a" };

const concepts = [
  { title:"진수 변환", items:[
    ["10→2 (정수)","2로 반복 나눗셈, 나머지를 아래→위로\n27÷2=13...1, 13÷2=6...1, 6÷2=3...0, 3÷2=1...1, 1÷2=0...1 → 11011"],
    ["10→2 (소수)","2를 반복 곱셈, 정수부를 위→아래로\n0.6875×2=1.375→1, ×2=0.75→0, ×2=1.5→1, ×2=1.0→1 → .1011"],
    ["2→8","소수점 기준 3자리씩 묶기\n110.1011 → (110).(101)(100) → 6.54₈"],
    ["2→16","소수점 기준 4자리씩 묶기\n110.1011 → (0110).(1011) → 6.B₁₆"],
    ["8↔16","직접 변환 불가, 반드시 2진수 경유"],
    ["무한소수 주의","0.3₁₀ → 2진 무한소수\n0.3×2=0.6, 0.6×2=1.2, 0.2×2=0.4... 반복"],
  ]},
  { title:"이진트리 순회", items:[
    ["전위 (Preorder)","Root → Left → Right\n루트를 '먼저' 방문\n전위 = 복사에 유용"],
    ["중위 (Inorder)","Left → Root → Right\n루트를 '중간에' 방문\nBST에서 오름차순 출력"],
    ["후위 (Postorder)","Left → Right → Root\n루트를 '마지막에' 방문\n수식의 후위표기(RPN), 삭제에 유용"],
    ["수식 트리","연산자 = 내부노드, 피연산자 = 리프\n중위=일반식, 후위=RPN, 전위=Prefix"],
    ["트리 복원","전위+중위 → 유일 복원 가능\n후위+중위 → 유일 복원 가능\n전위+후위만 → 불가능!"],
    ["외우기 팁","Pre=먼저Root / In=중간Root / Post=나중Root\n영어 접두어가 Root 위치를 알려줌"],
  ]},
];

const quizzes = [
  { q:"27.6875₁₀ → 2진수?", o:["11011.1011","11011.1101","11100.1011","11011.1010"], a:0, e:"27=11011\n0.6875: ×2→1,0,1,1 → .1011" },
  { q:"110.1011₂ → 10진수?", o:["6.6875","6.75","6.5625","6.875"], a:0, e:"110=6\n.1011=0.5+0.125+0.0625=0.6875" },
  { q:"110.1011₂ → 8진수?", o:["6.54","6.53","6.55","6.64"], a:0, e:"110→6, 101→5, 100→4\n→ 6.54₈" },
  { q:"110.1011₂ → 16진수?", o:["6.B","6.A","6.C","6.D"], a:0, e:"0110→6, 1011→B\n→ 6.B₁₆" },
  { q:"1A.C8₁₆ → 10진수?", o:["26.78125","26.875","26.8","27.78125"], a:0, e:"1A=26\nC/16+8/256=0.75+0.03125=0.78125" },
  { q:"15.34₈ → 2진수?", o:["001101.011100","001101.010100","001110.011100","001011.011100"], a:0, e:"1→001, 5→101, 3→011, 4→100" },
  { q:"0.3₁₀이 2진 무한소수인 이유?", o:["곱셈이 무한 반복","자릿수 부족","음수라서","8진 경유 필요"], a:0, e:"0.3×2=0.6→0, 0.6×2=1.2→1, 0.2×2=0.4→0... 순환 반복" },
  { q:"FF₁₆ → 10진수?", o:["255","256","254","265"], a:0, e:"15×16+15=255" },
  { q:"77₈ → 10진수?", o:["63","64","56","77"], a:0, e:"7×8+7=63" },
  { q:"트리 A(root)-B(left)-C(right), B-D(left)-E(right)\n전위 순회?", o:["A-B-D-E-C","D-B-E-A-C","D-E-B-C-A","A-B-C-D-E"], a:0, e:"전위=Root→Left→Right\nA→B→D→E→C" },
  { q:"같은 트리 중위 순회?", o:["D-B-E-A-C","A-B-D-E-C","D-E-B-C-A","B-D-E-A-C"], a:0, e:"중위=Left→Root→Right\nD→B→E→A→C" },
  { q:"같은 트리 후위 순회?", o:["D-E-B-C-A","D-B-E-A-C","A-B-D-E-C","C-E-D-B-A"], a:0, e:"후위=Left→Right→Root\nD→E→B→C→A" },
  { q:"(A+B)*C → 후위표기(RPN)?", o:["AB+C*","A+BC*","*+ABC","ABC*+"], a:0, e:"수식트리 후위순회\nA,B,+,C,* → AB+C*" },
  { q:"전위: +*AB/CD → 중위?", o:["(A*B)+(C/D)","A*(B+C)/D","(A+B)*(C/D)","A*B+C/D"], a:0, e:"+가 root\n*→A,B (좌), /→C,D (우)\n→ (A*B)+(C/D)" },
  { q:"트리 유일 복원이 가능한 조합?", o:["전위+중위","전위+후위","중위만","후위만"], a:0, e:"전위+중위 or 후위+중위\n전위+후위만으로는 불가" },
  { q:"후위표기 ABC*+D- 의 중위식?", o:["(A+(B*C))-D","A+B*C-D","(A+B)*C-D","A+(B*(C-D))"], a:0, e:"스택: B*C→T1, A+T1→T2, T2-D\n→ (A+(B*C))-D" },
  { q:"중위 순회가 오름차순이 되는 트리?", o:["이진탐색트리(BST)","AVL트리만","힙","완전이진트리"], a:0, e:"BST의 중위순회 = 항상 오름차순\nAVL도 BST이지만 BST가 포괄적 답" },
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

  const setupQ=(list,i)=>{const q=list[i];const m=q.o.map((t,j)=>({t,c:j===q.a}));const s=shuffle(m);setSOpts(s.map(x=>x.t));setCAns(s.findIndex(x=>x.c));};
  const startQuiz=()=>{const s=shuffle(quizzes);setQs(s);setQi(0);setSel(null);setShow(false);setScore(0);setWrongs([]);setupQ(s,0);setView("quiz");};
  const pick=(i)=>{if(show)return;setSel(i);setShow(true);if(i===cAns)setScore(s=>s+1);else setWrongs(w=>[...w,{q:qs[qi].q,my:sOpts[i],ans:qs[qi].o[qs[qi].a],e:qs[qi].e}]);};
  const next=()=>{if(qi+1>=qs.length){setView("result");return;}const ni=qi+1;setQi(ni);setSel(null);setShow(false);setupQ(qs,ni);};

  const s={
    wrap:{fontFamily:"'Pretendard',sans-serif",background:C.bg,color:C.t1,minHeight:"100vh",padding:16,maxWidth:600,margin:"0 auto"},
    btn:(a)=>({padding:"12px 16px",border:`1px solid ${a?C.acc:C.bd}`,borderRadius:8,background:a?C.acc+"18":C.card,color:a?C.acc:C.t2,cursor:"pointer",fontSize:14,fontWeight:600,width:"100%"}),
    back:{background:"none",border:"none",color:C.dim,cursor:"pointer",fontSize:13,padding:0,marginBottom:12},
  };

  if(view==="home") return(
    <div style={s.wrap}>
      <div style={{fontSize:22,fontWeight:800,color:C.acc,textAlign:"center",margin:"16px 0 4px"}}>⇌ 진수변환 & 트리순회</div>
      <div style={{fontSize:12,color:C.dim,textAlign:"center",marginBottom:24}}>진수 변환 · 이진트리 전위/중위/후위</div>
      <div style={{fontSize:12,color:C.acc,fontWeight:700,marginBottom:8,letterSpacing:2}}>개념 정리</div>
      <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:24}}>
        {concepts.map((c,i)=><button key={i} style={s.btn(false)} onClick={()=>{setCIdx(i);setView("concept")}}>{c.title}</button>)}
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
        <div style={{fontSize:15,fontWeight:700,marginBottom:16,lineHeight:1.6,whiteSpace:"pre-line"}}>{q.q}</div>
        <div style={{display:"flex",flexDirection:"column",gap:6}}>
          {sOpts.map((o,i)=>{
            let bg=C.card,bc=C.bd,cl=C.t2;
            if(show){if(i===cAns){bg=C.g+"20";bc=C.g;cl=C.g;}else if(i===sel){bg=C.r+"20";bc=C.r;cl=C.r;}}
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
              <div style={{fontSize:13,fontWeight:600,marginBottom:4,whiteSpace:"pre-line"}}>{w.q}</div>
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
