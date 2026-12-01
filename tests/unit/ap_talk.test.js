// v22.5 견습 말풍선: 상황 대사(막 시작·보스 등장·처치·기절·깨어남·숨음·떡·퇴마사 체력 낮음) + 잡담(35~50초) · 직업별 호칭 · 설정으로 끄기
const fails=[];const ok=(c,m)=>{if(!c)fails.push(m);};
// @include tests/lib/tale_helpers.js
{
ok(typeof apSay==='function'&&typeof apHon==='function'&&typeof AP_TALK==='object','apSay·apHon·AP_TALK 있음');
if(typeof apSay==='function'){
  // 호칭
  const want={seonbi:['나리','나리'],mudang:['만신님','만신님'],jangsu:['장군님','장군님'],uiwon:['의원님','의원님'],sangin:['행수님','행수님'],gisaeng:['누님','언니'],baekjeong:['형님','오라버니']};
  for(const cid in CHARS){const w=want[cid];ok(w&&apHon(cid,'boy')===w[0]&&apHon(cid,'girl')===w[1],cid+' 호칭 (지금 '+apHon(cid,'boy')+'/'+apHon(cid,'girl')+')');}
  // 대사 표
  const kinds={st10:2,st11:2,st12:2,st13:2,st14:2,boss:3,bossKill:3,down:2,wake:3,hide:1,tteok:3,low:2,idle:6};
  let long=[];
  for(const kid of ['boy','girl'])for(const k in kinds){const L=AP_TALK[kid][k];ok(L&&L.length>=kinds[k],kid+' '+k+' 대사 '+kinds[k]+'개 이상 ('+(L?L.length:0)+')');
    (L||[]).forEach(t=>{const s=t.replace(/\{h\}/g,'오라버니');if([...s].length>17)long.push(kid+':'+s);});}
  ok(long.length===0,'대사는 17자 이내(가장 긴 호칭으로): '+long.join(' / '));
  // 움직임
  const run=(sec,f)=>{for(let i=0;i<sec*60;i++){update(STEP);G.enemies.length=0;G.ebul&&(G.ebul.length=0);G.ezones&&(G.ezones.length=0);G.warns&&(G.warns.length=0);G.spawnT=1e9;if(f)f();if(modal)show(null);}};
  const say=()=>G.ap&&G.ap.say?G.ap.say.text:'';
  const fromPool=(kid,k,txt,hon)=>AP_TALK[kid][k].some(t=>t.replace(/\{h\}/g,hon)===txt);
  newGame('seonbi','gilil',0,'normal','normal');show(null);meta.set.apTalk=true;G.north=true;G.stage=10;apStart('boy');apStage();
  ok(fromPool('boy','st10',say(),'나리')&&G.ap.say.t>0,'막 시작에 그 막 대사 (지금 「'+say()+'」)');
  run(3);spawnBoss(curStg().boss,false);ok(fromPool('boy','boss',say(),'나리'),'보스 등장 대사 (지금 「'+say()+'」)');
  run(2);G.boss.hp=1;G.bossT=0;hurt(G.boss,1e9,0,0,0,true);ok(fromPool('boy','bossKill',say(),'나리'),'보스 처치 대사 (지금 「'+say()+'」)');
  G.ap.say=null;G.ap.talkT=999;run(2);apHit(1e9);ok(fromPool('boy','down',say(),'나리'),'기절 대사 (지금 「'+say()+'」)');
  G.P.x=G.ap.x;G.P.y=G.ap.y;run(5.6,()=>{G.P.x=G.ap.x;G.P.y=G.ap.y;});ok(!G.ap.down&&fromPool('boy','wake',say(),'나리'),'깨어나면 고맙다는 대사 (지금 「'+say()+'」, down '+G.ap.down+')');
  run(2);G.ap.downs=2;G.ap.iT=0;apHit(1e9);ok(G.ap.hidden&&fromPool('boy','hide',say(),'나리'),'숨을 때 대사 (지금 「'+say()+'」)');
  run(4);ok(!say(),'숨은 뒤엔 조용');run(120);ok(!say(),'숨어 있는 동안 잡담 없음');
  // 떡·체력 낮음
  newGame('mudang','gilil',0,'normal','normal');show(null);G.north=true;G.stage=10;apStart('girl');apStage();run(5);
  G.ap.hp=G.ap.maxHp*0.3;const P=G.P;P.hp=P.maxHp*0.5;dropItem('tteok',P.x,P.y);const it=G.items[G.items.length-1];it.x=P.x;it.y=P.y;run(0.1);
  ok(fromPool('girl','tteok',say(),'만신님'),'떡 나눔 대사 (지금 「'+say()+'」)');
  run(5);P.hp=P.maxHp*0.2;run(0.2,()=>{P.hp=P.maxHp*0.2;});ok(fromPool('girl','low',say(),'만신님'),'퇴마사 체력 낮음 대사 (지금 「'+say()+'」)');
  run(5,()=>{P.hp=P.maxHp*0.2;});ok(!fromPool('girl','low',say(),'만신님')||G.ap.say.t<2.7,'체력 낮음 대사는 되풀이하지 않음');
  P.hp=P.maxHp;
  // 잡담 간격
  newGame('jangsu','gilil',0,'normal','normal');show(null);G.north=true;G.stage=11;apStart('boy');apStage();
  let n=0,first=-1,prev='';const times=[];let t=0;
  for(let i=0;i<300*60;i++){update(STEP);G.enemies.length=0;G.spawnT=1e9;G.P.hp=G.P.maxHp;if(modal)show(null);t+=STEP;
    const s=G.ap.say;if(s&&s.kind==='idle'&&s.text!==prev&&s.t>2.5){n++;times.push(t);prev=s.text;}}
  const gaps=times.slice(1).map((x,i)=>x-times[i]);
  ok(n>=5&&n<=9,'300초에 잡담 5~9번 (지금 '+n+')');ok(gaps.every(g=>g>=34),'잡담 간격 35초 이상 (가장 짧은 '+Math.min(...gaps).toFixed(1)+')');
  // 끄기
  newGame('seonbi','gilil',0,'normal','normal');show(null);meta.set.apTalk=false;G.north=true;G.stage=10;apStart('girl');apStage();
  ok(!say(),'설정을 끄면 막 시작에도 조용');apSay('boss');ok(!say(),'설정을 끄면 상황 대사 없음');meta.set.apTalk=true;
  // 같은 대사 연달아 안 나옴
  apSay('boss');const a1=say();G.ap.lastT=-99;apSay('boss');ok(say()!==a1,'같은 대사 연달아 안 나옴');
  // 그리기·설정 화면
  let err=null;try{drawAp();G.ap.hidden=true;drawAp();}catch(e){err=e.message;}ok(!err,'말풍선 그리기 오류 없음 '+(err||''));
  openSettings('title');ok(typeof $('#setApTalk').onchange==='function','설정에 견습 말풍선 켜고 끄기');
  const sel=$('#setApTalk');sel.checked=false;sel.onchange({target:sel});ok(meta.set.apTalk===false,'끄면 저장');sel.checked=true;sel.onchange({target:sel});
  meta.set.apTalk=undefined;normSet();ok(meta.set.apTalk===true,'옛 저장은 켬');
}
}
console.log(fails.length?'FAIL | '+fails.join(' | '):'PASS ap_talk');
if(fails.length)process.exitCode=1;
