// v22.6 주막 「대장장이」(무기 바꾸기)·「보패상」(보패 바꾸기): 내려놓을 것 → 들어올 셋 중 하나 → 엽전. 레벨 −1(진화 무기는 Lv5로 쳐서 4), 시작 무기·직업 기술 제외
const fails=[];const ok=(c,m)=>{if(!c)fails.push(m);};
// @include tests/lib/tale_helpers.js
{
const S=TAVERN.find(t=>t.id==='smith'),M=TAVERN.find(t=>t.id==='pmerch');
ok(S&&M,'주막에 대장장이·보패상');
ok(typeof swapOutW==='function'&&typeof swapInW==='function'&&typeof doSwapW==='function'&&typeof swapOutP==='function'&&typeof swapInP==='function'&&typeof doSwapP==='function'&&typeof openSwap==='function','바꾸기 함수들');
if(S&&M&&typeof openSwap==='function'){
  newGame('seonbi','gilil',0,'normal','normal');show(null);
  G.stage=8;G.tavBuy={};ok(tavPrice(S)===Math.round(30*(1+8*0.3))&&tavPrice(M)===Math.round(25*(1+8*0.3)),'값: 기본 30·25 × (1+0.3×막) (지금 '+tavPrice(S)+'·'+tavPrice(M)+')');
  // 무기 만들기: 시작 무기(먹탄) + 일반 무기 둘 + 진화 무기(인장)
  const start=CHARS.seonbi.start;
  const others=Object.keys(WD).filter(id=>WD[id].type==='w'&&!WD[id].fuse&&jobOk(WD[id])&&wUnlocked(id)&&id!==start);
  ok(others.length>=6,'일반 무기 넉넉함');
  addWeapon(others[0]);addWeapon(others[1]);addWeapon(others[2]);
  const wA=G.weapons.find(w=>w.id===others[0]);wA.lv=3;
  const wE=G.weapons.find(w=>w.id===others[2]);wE.lv=5;wE.evo=true;wE.seals=['x','y'];wE.lb=2;
  const sk=Object.keys(WD).find(id=>WD[id].type==='c'&&jobOk(WD[id]));if(sk)addWeapon(sk);
  const out=swapOutW();
  ok(!out.some(w=>w.id===start),'시작 무기는 바꿀 수 없음');
  ok(!out.some(w=>WD[w.id].type==='c'),'직업 기술은 바꿀 수 없음');
  ok(out.length===3,'바꿀 수 있는 무기 셋 (지금 '+out.length+')');
  G.banned.add(others[3]);
  let bad=[];for(let t=0;t<40;t++){const ins=swapInW(wA);if(ins.length!==3)bad.push('셋 아님 '+ins.length);for(const id of ins){const d=WD[id];if(G.weapons.some(w=>w.id===id))bad.push('이미 가짐 '+id);if(G.banned.has(id))bad.push('봉인 '+id);if(d.type!=='w'||d.fuse)bad.push('일반 무기 아님 '+id);}if(new Set(ins).size!==ins.length)bad.push('겹침');}
  ok(bad.length===0,'들어올 셋: '+[...new Set(bad)].slice(0,4).join(' · '));
  const n0=G.weapons.length,newId=swapInW(wA)[0];doSwapW(wA,newId);
  const nw=G.weapons.find(w=>w.id===newId);
  ok(G.weapons.length===n0&&!G.weapons.some(w=>w.id===others[0])&&nw&&nw.lv===2,'바꾸면 칸 수 그대로·Lv 3 → 2 (지금 '+(nw&&nw.lv)+')');
  const nid2=swapInW(wE)[0];doSwapW(wE,nid2);const nw2=G.weapons.find(w=>w.id===nid2);
  ok(nw2&&nw2.lv===4&&!nw2.evo&&!(nw2.seals||[]).length&&!nw2.lb,'진화 무기는 Lv4 일반 무기로, 인장·한계 돌파는 사라짐');
  ok(/진화/.test(swapLoss({lv:5,evo:true,seals:['a','b'],lb:1}))&&/인장 2/.test(swapLoss({lv:5,evo:true,seals:['a','b'],lb:1})),'사라지는 것 미리 보여 줌');
  const w1=G.weapons.find(w=>w.id===newId);w1.lv=1;const nid3=swapInW(w1)[0];doSwapW(w1,nid3);ok(G.weapons.find(w=>w.id===nid3).lv===1,'Lv1은 Lv1 그대로');
  // 보패
  const pids=Object.keys(PD).filter(id=>jobOk(PD[id]));G.passives={};G.passives[pids[0]]=4;G.passives[pids[1]]=1;recompute();
  ok(swapOutP().length===2,'바꿀 수 있는 보패 둘');
  const pin=swapInP(pids[0]);ok(pin.length===3&&!pin.some(id=>G.passives[id]),'들어올 보패 셋, 가진 것 없음');
  doSwapP(pids[0],pin[0]);ok(!G.passives[pids[0]]&&G.passives[pin[0]]===3&&Object.keys(G.passives).length===2,'보패 Lv 4 → 3, 칸 수 그대로');
  // 주막 흐름: 고르면 값을 내고 주막으로 · 그만두면 엽전 그대로
  // 고르는 창의 글(이름·설명·제목)이 비지 않음 — 휴대폰에서 「undefined」가 보였던 것(검사 먼저)
  {let cards=[],tl=[];const _op=openPick;openPick=(e,t,l,c)=>{cards.push(...c);tl.push(t,l);return _op(e,t,l,c);};
   G.coins=1000;show('tavern');openSwap(S,()=>show('tavern'));pickFns[0]();pickFns[pickFns.length-1]();
   G.passives={};G.passives[pids[1]]=2;G.passives[pids[2]]=1;recompute();openSwap(M,()=>show('tavern'));pickFns[0]();pickFns[pickFns.length-1]();
   openPick=_op;const badTxt=[...cards.flatMap(c=>[c.name,c.desc,c.ic]),...tl].filter(x=>!x||/undefined/.test(x));
   ok(badTxt.length===0,'고르는 창 글이 비거나 undefined '+badTxt.length+'곳');}
  G.coins=1000;G.tavBuy={};show('tavern');
  openSwap(S,()=>show('tavern'));ok(modal==='pick','대장장이: 내려놓을 무기 고르기 창');
  const nOut=pickFns.length;pickFns[0]();ok(modal==='pick'&&pickFns.length===4,'들어올 셋 + 그만두기 (지금 '+pickFns.length+')');
  const c0=G.coins,p0=tavPrice(S);pickFns[0]();ok(p0===102&&G.coins===c0-p0,'값을 냄 102닢 (지금 '+(c0-G.coins)+')');
  ok(G.tavBuy.smith===1&&modal==='tavern','주막으로 돌아옴·두 번째는 1.5배');
  const c1=G.coins;openSwap(S,()=>show('tavern'));pickFns[0]();pickFns[pickFns.length-1]();ok(G.coins===c1&&modal==='tavern'&&G.tavBuy.smith===1,'그만두면 엽전 그대로');
  openSwap(S,()=>show('tavern'));pickFns[pickFns.length-1]();ok(G.coins===c1&&modal==='tavern','첫 창에서도 그만두기');
  // 살 수 없을 때
  G.coins=0;ok(!tavBuy(S),'엽전이 모자라면 못 삼');
  G.weapons=G.weapons.filter(w=>w.id===start||WD[w.id].type==='c');ok(!!tavWhy(S),'바꿀 무기가 없으면 까닭 표시 (「'+tavWhy(S)+'」)');
  G.passives={};ok(!!tavWhy(M),'바꿀 보패가 없으면 까닭 표시');
  // 주막 그림(아이콘)
  ok(ICON[TAV_ICON.smith]&&ICON[TAV_ICON.pmerch],'주막 아이콘 있음');
}
}
console.log(fails.length?'FAIL | '+fails.join(' | '):'PASS tav_swap');
if(fails.length)process.exitCode=1;
