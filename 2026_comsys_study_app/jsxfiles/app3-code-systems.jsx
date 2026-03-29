import { useState } from "react";

const C = { bg:"#111",card:"#1a1a1a",acc:"#a8e6a3",dim:"#777",t1:"#f0ede6",t2:"#b8b4ac",g:"#4caf50",r:"#ef5350",bd:"#2a2a2a" };

const concepts = [
  { title:"BCD & 3초과 코드", items:[
    ["BCD (8421)","10진 각 자릿수를 4비트로 표현\n0~9만 유효 (0000~1001)\n1010~1111은 무효 코드 (6개)"],
    ["BCD 예시","83₁₀ = 1000 0011 (BCD)\n25₁₀ = 0010 0101 (BCD)\n순수2진수와 다름! 83₁₀=01010011₂"],
    ["3초과 (Excess-3)","BCD값 + 3\n0→0011, 5→1000, 9→1100"],
    ["3초과 핵심: 자기보수","비트 반전 = 9의 보수!\n5(1000) 반전→0111=4(Excess-3)\n5+4=9 ✓ → 보수 연산에 유리"],
    ["BCD vs 3초과","BCD: 가중치 코드(8421), 변환 직관적\n3초과: 비가중치, 자기보수 성질"],
  ]},
  { title:"그레이 코드", items:[
    ["핵심 특성","인접한 두 코드 값 사이 1비트만 차이\n전환 시 오류(글리치) 최소화"],
    ["용도","위치 인코더, A/D 변환기, 카르노맵 축 배열"],
    ["2진→그레이 변환","MSB: 그대로 복사\n이후: 인접 2비트를 XOR\n1011 → 1(1⊕0)(0⊕1)(1⊕1) = 1110"],
    ["그레이→2진 변환","MSB: 그대로 복사\n이후: 직전 '2진 결과'와 그레이 비트 XOR\n1110 → 1(1⊕1)(0⊕1)(1⊕0) = 1011"],
    ["4비트 그레이 코드표","0→0000, 1→0001, 2→0011, 3→0010\n4→0110, 5→0111, 6→0101, 7→0100\n8→1100, 9→1101, 10→1111, 11→1110"],
  ]},
  { title:"패리티 비트 & 해밍코드", items:[
    ["짝수 패리티(Even)","전체 1의 개수를 짝수로 맞춤\n데이터 1011 → 1의 3개 → 패리티=1 → 11011"],
    ["홀수 패리티(Odd)","전체 1의 개수를 홀수로 맞춤\n데이터 1011 → 1의 3개 → 패리티=0 → 01011"],
    ["패리티 한계","1비트 오류 검출만 가능\n오류 수정 불가, 2비트 오류 검출 불가"],
    ["해밍코드 핵심","1비트 오류 검출 + 수정 가능\n패리티 비트 위치 = 2^k (1,2,4,8,16...)"],
    ["해밍 패리티 비트 수","2^p ≥ m + p + 1\n데이터 4비트 → 2³=8 ≥ 4+3+1=8 → p=3\n데이터 8비트 → 2⁴=16 ≥ 8+4+1=13 → p=4"],
    ["해밍코드 검사 원리","각 패리티가 특정 비트들 검사\nP1(1,3,5,7..), P2(2,3,6,7..), P4(4,5,6,7..)\n오류 위치 = 오류 패리티 번호의 합"],
  ]},
];

const quizzes = [
  { q:"10진수 73의 BCD(8421)?", o:["0111 0011","0100 1001","1001 0011","0111 0100"], a:0, e:"7→0111, 3→0011" },
  { q:"10진수 5의 3초과(Excess-3)?", o:["1000","0101","0011","1010"], a:0, e:"5+3=8=1000₂" },
  { q:"10진수 9의 3초과 코드?", o:["1100","1001","1111","1011"], a:0, e:"9+3=12=1100₂" },
  { q:"3초과 코드의 핵심 장점?", o:["9의보수=비트반전","연산 빠름","저장 절약","오류 수정"], a:0, e:"자기보수(self-complement)\n비트 반전→9의 보수" },
  { q:"3초과 코드 1000의 비트 반전은\n어떤 10진수의 3초과 코드?", o:["4","5","3","6"], a:0, e:"1000 반전=0111\n0111=7(2진)→7-3=4(Excess-3)\n원래 5, 보수 4, 합=9 ✓" },
  { q:"BCD에서 유효하지 않은 코드?", o:["1010","1001","0110","0000"], a:0, e:"1010=10, BCD는 0~9(0000~1001)만" },
  { q:"2진수 1011 → 그레이 코드?", o:["1110","1101","1010","1001"], a:0, e:"MSB:1, 1⊕0=1, 0⊕1=1, 1⊕1=0\n→ 1110" },
  { q:"2진수 1100 → 그레이 코드?", o:["1010","1100","1110","1001"], a:0, e:"MSB:1, 1⊕1=0, 1⊕0=1, 0⊕0=0\n→ 1010" },
  { q:"그레이 코드 1110 → 2진수?", o:["1011","1101","1010","1110"], a:0, e:"MSB:1, 1⊕1=0, 0⊕1=1, 1⊕0=1\n→ 1011" },
  { q:"그레이 코드 0110 → 2진수?", o:["0100","0110","0101","0111"], a:0, e:"MSB:0, 0⊕1=1, 1⊕1=0, 0⊕0=0\n→ 0100" },
  { q:"그레이 코드의 핵심 특성?", o:["인접코드 1비트만 변화","자기보수","오류 수정","가중치 코드"], a:0, e:"인접 값 전환 시 1비트만 변화\n→ 글리치/오류 최소화" },
  { q:"짝수 패리티: 데이터 1011의 패리티?", o:["1","0"], a:0, e:"1이 3개(홀수)→짝수로 만들려면 1 추가" },
  { q:"홀수 패리티: 데이터 1100의 패리티?", o:["1","0"], a:0, e:"1이 2개(짝수)→홀수로 만들려면 1 추가" },
  { q:"짝수 패리티: 데이터 1010의 패리티?", o:["0","1"], a:0, e:"1이 2개(짝수)→이미 짝수→패리티=0" },
  { q:"패리티 비트로 가능한 것?", o:["1비트 오류 검출","1비트 오류 수정","2비트 오류 검출","오류 위치 특정"], a:0, e:"패리티=검출만. 수정/위치 특정은 해밍코드" },
  { q:"해밍코드 패리티 비트 위치?", o:["2^k (1,2,4,8...)","홀수 위치","마지막","처음 연속"], a:0, e:"1번,2번,4번,8번,16번... = 2의 거듭제곱" },
  { q:"4비트 데이터의 해밍코드\n최소 패리티 비트 수?", o:["3","2","4","5"], a:0, e:"2³=8 ≥ 4+3+1=8 ✓\np=3 (위치 1,2,4)" },
  { q:"8비트 데이터의 해밍코드\n최소 패리티 비트 수?", o:["4","3","5","6"], a:0, e:"2⁴=16 ≥ 8+4+1=13 ✓\np=4 (위치 1,2,4,8)" },
  { q:"해밍코드가 패리티와 다른 핵심?", o:["오류 수정 가능","오류 검출 가능","속도 빠름","구현 간단"], a:0, e:"해밍=1비트 오류 검출+수정\n패리티=검출만" },
  { q:"해밍코드에서 P1,P2가 오류이면\n오류 위치는?", o:["3번 비트","2번 비트","1번 비트","4번 비트"], a:0, e:"P1(=1)+P2(=2)=3\n3번 비트에 오류" },
  { q:"해밍코드에서 P1,P4가 오류이면\n오류 위치는?", o:["5번 비트","4번 비트","1번 비트","6번 비트"], a:0, e:"P1(=1)+P4(=4)=5\n5번 비트에 오류" },
  { q:"10진수 45의 BCD?", o:["0100 0101","0100 0110","0011 0101","0101 0100"], a:0, e:"4→0100, 5→0101" },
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

  const setupQ=(list,i)=>{const q=list[i];const m=q.o.map((t,j)=>({t,c:j===q.a}));const ss=shuffle(m);setSOpts(ss.map(x=>x.t));setCAns(ss.findIndex(x=>x.c));};
  const startQuiz=()=>{const ss=shuffle(quizzes);setQs(ss);setQi(0);setSel(null);setShow(false);setScore(0);setWrongs([]);setupQ(ss,0);setView("quiz");};
  const pick=(i)=>{if(show)return;setSel(i);setShow(true);if(i===cAns)setScore(sc=>sc+1);else setWrongs(w=>[...w,{q:qs[qi].q,my:sOpts[i],ans:qs[qi].o[qs[qi].a],e:qs[qi].e}]);};
  const next=()=>{if(qi+1>=qs.length){setView("result");return;}const ni=qi+1;setQi(ni);setSel(null);setShow(false);setupQ(qs,ni);};

  const st={
    wrap:{fontFamily:"'Pretendard',sans-serif",background:C.bg,color:C.t1,minHeight:"100vh",padding:16,maxWidth:600,margin:"0 auto"},
    btn:(a)=>({padding:"12px 16px",border:`1px solid ${a?C.acc:C.bd}`,borderRadius:8,background:a?C.acc+"18":C.card,color:a?C.acc:C.t2,cursor:"pointer",fontSize:14,fontWeight:600,width:"100%"}),
    back:{background:"none",border:"none",color:C.dim,cursor:"pointer",fontSize:13,padding:0,marginBottom:12},
  };

  if(view==="home") return(
    <div style={st.wrap}>
      <div style={{fontSize:22,fontWeight:800,color:C.acc,textAlign:"center",margin:"16px 0 4px"}}>⬡ 코드 체계</div>
      <div style={{fontSize:12,color:C.dim,textAlign:"center",marginBottom:24}}>BCD · 3초과 · 그레이 · 패리티 · 해밍</div>
      <div style={{fontSize:12,color:C.acc,fontWeight:700,marginBottom:8,letterSpacing:2}}>개념 정리</div>
      <div style={{display:"flex",flexDirection:"column",gap:6,marginBottom:24}}>
        {concepts.map((c,i)=><button key={i} style={st.btn(false)} onClick={()=>{setCIdx(i);setView("concept")}}>{c.title}</button>)}
      </div>
      <button style={st.btn(true)} onClick={startQuiz}>문제 풀기 ({quizzes.length}문제 랜덤)</button>
    </div>
  );

  if(view==="concept"){
    const cc=concepts[cIdx];
    return(
      <div style={st.wrap}>
        <button style={st.back} onClick={()=>setView("home")}>← 돌아가기</button>
        <div style={{fontSize:18,fontWeight:800,color:C.acc,marginBottom:16}}>{cc.title}</div>
        {cc.items.map(([t,d],i)=>(
          <div key={i} style={{background:C.card,border:`1px solid ${C.bd}`,borderRadius:10,padding:"12px 14px",marginBottom:8}}>
            <div style={{fontSize:14,fontWeight:700,color:C.acc,marginBottom:4}}>{t}</div>
            <div style={{fontSize:13,color:C.t2,whiteSpace:"pre-line",lineHeight:1.7}}>{d}</div>
          </div>
        ))}
        <button style={{...st.btn(true),marginTop:12}} onClick={startQuiz}>문제 풀기 →</button>
      </div>
    );
  }

  if(view==="quiz"){
    const q=qs[qi];
    return(
      <div style={st.wrap}>
        <div style={{display:"flex",justifyContent:"space-between",marginBottom:12}}>
          <button style={st.back} onClick={()=>setView("home")}>← 홈</button>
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
        {show&&<button onClick={next} style={{...st.btn(true),marginTop:12}}>{qi+1>=qs.length?"결과 보기":"다음 →"}</button>}
      </div>
    );
  }

  if(view==="result"){
    const pct=Math.round(score/qs.length*100);
    return(
      <div style={st.wrap}>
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
          <button style={st.btn(false)} onClick={()=>setView("home")}>홈으로</button>
          <button style={st.btn(true)} onClick={startQuiz}>다시 풀기</button>
        </div>
      </div>
    );
  }
}
