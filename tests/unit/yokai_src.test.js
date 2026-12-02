// v22.7 요괴 출처 정리: 책에서 지은 이름일 수 있는 13종은 게임 고유 이름으로 · 모든 요괴에 출처 한 줄 · 크레딧은 「공개 자료 + 참고 문헌」
const fails=[];const ok=(c,m)=>{if(!c)fails.push(m);};
{
const OLD=['식인견','삼목구','이어인','금혈어','식인충','골생충','사두충','백두야차','해중조','마명조','거대하','백두산괴','팔척귀','둔갑쥐'];
const NEW={sikingyeon:'승냥이',sammokgu:'세눈박이',ieoin:'갯도깨비',geumhyeol:'금비늘',sikinchung:'어미 황충',golsaeng:'독침벌레',sadu:'네머리 지네',baekduyacha:'설산야차',haejungjo:'검은 물수리',mamyeongjo:'밤울음새',geodaeha:'새우 대왕',baekdusan:'설산 괴수',palcheok:'키다리귀',dungap:'둔갑한 쥐'};
// 아이디는 그대로(옛 저장의 도감 기록 유지), 이름만 바뀜
for(const id in NEW)ok(EN[id]&&EN[id].n===NEW[id],id+' 이름 「'+NEW[id]+'」 (지금 '+(EN[id]&&EN[id].n)+')');
const all=Object.keys(EN).map(id=>EN[id].n+' '+EN[id].d+' '+(EN[id].src||'')).join('\n');
const left=OLD.filter(n=>all.includes(n));ok(left.length===0,'옛 이름이 요괴 표에 남음: '+left.join(' · '));
// 모든 도감 요괴에 출처(설명 안의 「출처:」 또는 src)
const no=DOGAM_IDS.filter(id=>!(EN[id].src||/출처: |『산해경』/.test(EN[id].d)));ok(no.length===0,'출처 없는 요괴 '+no.length+'종: '+no.slice(0,8).join(','));
// 게임에서 지은 요괴는 그렇게 밝힘
for(const id of ['sikingyeon','sammokgu','ieoin','geumhyeol','sikinchung','golsaeng','sadu','baekduyacha','haejungjo','mamyeongjo','geodaeha','baekdusan','palcheok','dokchief'])ok(EN[id]&&/게임에서 지은 요괴/.test(EN[id].src||''),id+' 「게임에서 지은 요괴」 표시');
// 출처에 책 이름을 쓰지 않음
ok(!Object.keys(EN).some(id=>/한국 요괴 도감/.test(EN[id].src||'')),'개별 출처에 책 이름 없음');
// 백과사전과 어긋나던 설명
ok(!/불에 타지 않는다/.test(EN.bulgasari.d)&&/불/.test(EN.bulgasari.d),'불가사리: 불에 약함 (지금 「'+EN.bulgasari.d+'」)');
// 도감 화면: 만난 요괴는 출처 줄이 보이고, 안내 글은 공개 자료 + 참고 문헌
for(const id of DOGAM_IDS)meta.seen[id]={s:1,k:1};
let err='',h='';try{openCodex('title');codexTab='dogam';renderCodex();h=$('#codexBody').innerHTML;}catch(e){err=e.message;}
ok(!err,'도감 화면 오류 없음 '+err);
ok(h.includes('승냥이')&&h.includes(EN.dokkaebi.src),'도감 화면에 새 이름·출처 줄');
ok(/참고 문헌/.test(h)&&!/수록 요괴를 따랐고/.test(h),'도감 안내 글: 공개 자료를 따르고 책은 참고 문헌');
ok(!OLD.some(n=>h.includes(n)),'도감 화면에 옛 이름 없음');
// 옛 저장: 옛 아이디로 만난 기록이 새 이름으로 보임
ok(meta.seen.sikingyeon&&h.includes(EN.sikingyeon.n),'옛 저장의 기록 유지');
// 도움말
let hh='';try{helpTab='foe';openHelp&&openHelp('title');helpTab='foe';renderHelp();hh=$('#helpBody').innerHTML;}catch(e){err=e.message;}
ok(hh&&!/『한국 요괴 도감』\(위즈덤하우스, 2019\)을 따랐다/.test(hh),'도움말 문구 바뀜 '+(hh?'':'(도움말을 읽지 못함 '+err+')'));
}
console.log(fails.length?'FAIL yokai_src\n  '+fails.join('\n  '):'PASS yokai_src');
if(fails.length)process.exitCode=1;
