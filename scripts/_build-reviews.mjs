// Builds content/pinda-reviews.mjs from harvested Coupang review pages (2026-11-03) + verbatim quote picks.
import fs from 'node:fs';
const T='C:/Users/sgk76/.aside/u/1/sessions/2026-12-11_QnnYK1mVP7TBb54e/tmp/rev/';
const raw=JSON.parse(fs.readFileSync(process.env.TEMP+'/revraw.json','utf8'));
const picks={};for(let g=0;g<4;g++){const f=T+`pick${g}.json`;if(fs.existsSync(f))Object.assign(picks,JSON.parse(fs.readFileSync(f,'utf8')));}
const more={};for(const f of ['more01','more23']){const p=T+f+'.json';if(fs.existsSync(p))Object.assign(more,JSON.parse(fs.readFileSync(p,'utf8')));}
const norm=(s)=>s.replace(/\s+/g,' ').trim();
// 검수에서 뺀 인용(맥락이 부족하거나 문장이 끊긴 것)
const DROP=['사용하다 보면 공기청정기 필터 바깥쪽 흡입부에','내열 강화유리 재질이라 물이 가득 차면 무게감이 약간 묵직하지만'];
// 보상(쿠팡캐시·리뷰 이벤트) 후기, 끝맺지 않은 구절, 전해 들은 말은 인용하지 않는다
const INCENT=/쿠팡캐시|리뷰\s?이벤트|이벤트\s?참여|적립금 지급|포인트 지급|체험단|제공받/;
const HALF=/(지만|는데|한데|은데|면서|하고|되고|고|며|,)$/;
const out={};let ok=0,bad=[];
for(const [slug,o] of Object.entries(raw)){
  const pk=picks[slug]||{pos:[],neg:null};
  const chk=(q)=>{if(!q||DROP.some((d)=>q.q.startsWith(d)))return null;const r=o.revs[q.review];const hay=r?norm(r.title+' '+r.text):'';const qq=norm(q.q);if(r&&INCENT.test(r.title+' '+r.text))return null;if(HALF.test(qq.replace(/[.!~ ]+$/,''))||/라고 하/.test(qq))return null;if(!r||!hay.includes(qq)){bad.push(slug+': '+q.q);return null;}ok++;return {q:qq,date:r.date,opt:r.opt};};
  const mk=more[slug]||{pos:[],neg:null};const seen=new Set();const uniq=(a)=>a.filter((q)=>q&&!seen.has(q.q)&&seen.add(q.q));
  out[slug]={stars:o.stars,surv:o.surv.map(s=>({q:s.q,a:s.a,pct:s.pct})),pos:uniq([...(pk.pos||[]),...(mk.pos||[])].map(chk)),neg:chk(pk.neg),neg2:chk(mk.neg)};
}
const src=`// 쿠팡 구매후기 원문 인용과 후기 설문 비율 (가전핀다 수집 2026-11-03, 체험단·제공 후기 제외). 인용문은 원문 그대로이며 줄바꿈만 공백으로 바꿨다.\n// 생성: scripts/_build-reviews.mjs\nexport const PINDA_REVIEWS = ${JSON.stringify(out,null,1)};\n`;
fs.writeFileSync('content/pinda-reviews.mjs',src);
console.log('verified quotes',ok,'rejected',bad.length);bad.slice(0,20).forEach(b=>console.log(' x',b));
