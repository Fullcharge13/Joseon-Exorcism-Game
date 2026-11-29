// v22.3 막 보스 열다섯은 저마다 다른 모양 틀(TPL)을 쓴다 — 어둑시니·그슨대(둘 다 shadow), 강철이·불가사리(둘 다 beast)가 똑같아 보이던 것 고침
const fails=[];const ok=(c,m)=>{if(!c)fails.push(m);};
{
const ts=STAGES.map(s=>[s.boss,EN[s.boss].t]);
const seen={};for(const [id,t] of ts)(seen[t]=seen[t]||[]).push(id);
const dup=Object.entries(seen).filter(([t,l])=>l.length>1);
ok(dup.length===0,'막 보스끼리 같은 모양 틀 '+dup.map(([t,l])=>t+':'+l.join('/')).join(' · '));
for(const id of ['eoduk','geuseunde','gangcheol','bulgasari']){
  const T=TPL[EN[id].t];
  ok(T&&T.length>=10,id+' 틀 있음');
  if(T)ok(T.every(r=>r.length===T[0].length),id+' 틀 줄 길이 같음');
  ok(ESPR[id]&&ESPR[id].n,id+' 그림 만들어짐');
}
}
console.log(fails.length?'FAIL | '+fails.join(' | '):'PASS boss_looks');
if(fails.length)process.exitCode=1;
