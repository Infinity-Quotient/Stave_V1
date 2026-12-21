'use strict';
// Turn-based fights built from the story: any number of enemies of different kinds, terrain, goals, allies,
// ambushes and reinforcements. The player's moves come in three groups (basic, specialty, spells); the narrator
// adds and upgrades abilities as the character gains them, and the player can improvise one-off moves mid-fight.
// Enemies repeat a pattern of moves, so reading it is the core skill. Nothing is random once the fight starts.
window.Fight=(()=>{
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}};
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),N=(v,d)=>v!==null&&v!==''&&v!==undefined&&Number.isFinite(+v)?+v:d;
const arr=(a,n,l)=>(Array.isArray(a)?a:[]).slice(0,n).map(x=>String(x).slice(0,l));
let auto=!!LS.get('fight-auto');

// ---------- enemy moves
const MV={
 heavy:{n:'Heavy blow',d:'Slow and hard. Dodge it.'},
 quick:{n:'Quick strike',d:'Fast and light. Guard it. Cuts big single-target attacks short.'},
 feint:{n:'Feint',d:'Not a real attack. Hit it while it’s open; guarding wastes a breath, dodging leaves you exposed.'},
 brace:{n:'Brace',d:'It digs in. Only breaking or piercing moves get through. A good time to rest.'},
 charge:{n:'Gathering',d:'Winding up something big for next turn. Hit it hard, stun it, or break it.'},
 unleash:{n:'Unleash',d:'The big one. Dodge it.'},
 sweep:{n:'Sweep',d:'Hits everyone on your side. Guarding or dodging only halves it.'},
 venom:{n:'Venom',d:'A light hit that leaves poison. Only a guard keeps the poison out.'},
 mend:{n:'Mend',d:'Heals itself or a hurt ally. Stun it, or use the free turn to hit hard.'}};
const ED={heavy:20,quick:9,sweep:12,venom:5,unleash:44};
const KIND={
 beast:{p:['heavy','quick','sweep','feint'],hp:1},
 brute:{p:['heavy','heavy','brace','feint','charge'],hp:1.15},
 skirmisher:{p:['quick','quick','feint','heavy','quick'],hp:.85,flees:1},
 caster:{p:['charge','venom','feint','mend','quick'],hp:.85},
 tank:{p:['brace','brace','heavy','quick','mend'],hp:1.35},
 swarm:{p:['quick','sweep','quick','feint'],hp:.55},
 healer:{p:['mend','quick','feint','brace'],hp:.8,flees:1},
 venomous:{p:['venom','quick','feint','heavy'],hp:.9}};
const KN={beast:'Beast',brute:'Brute',skirmisher:'Skirmisher',caster:'Caster',tank:'Tank',swarm:'Swarm',healer:'Healer',venomous:'Venomous'};
// ---------- terrain
const TERR={dark:'Their moves are hidden until you’ve seen them.',cramped:'Dodging only halves big hits. Area attacks hit harder.',open:'Room to move: dodging also slips sweeps.',burning:'Everyone takes 3 damage a turn.',slick:'Moves that cost 3 or more stamina cost 1 more.',cover:'Guarding stops more.',high_ground:'Your hits land 15% harder.',mana_rich:'You gain 1 extra mana a turn.',mana_dead:'Spells cost 2 more mana.',toxic:'Poisons and burns last 2 turns longer.',cold:'You recover stamina only every other turn.'};
// ---------- abilities
const FX=['stun','break','guard','dodge','heal','restore','weaken','expose','reveal','cleanse','pierce','drain','quick'];
const FXD={stun:'stuns',break:'breaks braces and wind-ups',guard:'guards',dodge:'dodges',heal:'heals you',restore:'restores stamina',weaken:'weakens for 2 turns',expose:'exposes for 2 turns',reveal:'reveals every pattern',cleanse:'clears your poison and burns',pierce:'pierces braces',drain:'drains health',quick:'too fast to cut short'};
function ab(a){if(!a||typeof a!=='object'||!a.name)return null;const c=a.cost&&typeof a.cost==='object'?a.cost:{};
 let cat=String(a.cat||'').toLowerCase();cat=cat.startsWith('spec')?'special':['basic','spell'].includes(cat)?cat:(N(c.mp,0)>0?'spell':'special');
 const fx=[...new Set(arr(a.fx,6,12).map(x=>x.toLowerCase()).filter(x=>FX.includes(x)))];
 const dot=a.dot&&typeof a.dot==='object'?{per:clamp(Math.round(N(a.dot.per,1)),1,3),turns:clamp(Math.round(N(a.dot.turns,3)),1,5),kind:String(a.dot.kind||'bleed').toLowerCase().slice(0,16)}:null;
 const power=clamp(N(a.power,0),0,4),tg=['one','all','self'].includes(a.target)?a.target:(power||dot||fx.some(x=>['stun','weaken','expose'].includes(x)))?'one':'self';
 return{name:String(a.name).slice(0,40),cat,desc:String(a.desc||'').slice(0,140),tag:String(a.tag||'').toLowerCase().slice(0,16),power,target:tg,dot,fx,
  amt:clamp(Math.round(N(a.amt,fx.includes('heal')||fx.includes('restore')?2:0)),0,4),
  cost:{st:clamp(Math.round(N(c.st,cat==='spell'?0:1)),0,6),mp:clamp(Math.round(N(c.mp,cat==='spell'?2:0)),0,8),hp:clamp(Math.round(N(c.hp,0)),0,30)},
  cd:clamp(Math.round(N(a.cd,0)),0,6),mom:clamp(Math.round(N(a.mom,0)),0,3),once:!!a.once,lvl:String(a.lvl||'').slice(0,16)}}
const BASIC=[
 {name:'Strike',cat:'basic',power:1,target:'one',cost:{st:1},desc:'A solid hit.'},
 {name:'Power attack',cat:'basic',power:2,fx:['break'],target:'one',cost:{st:3},desc:'Twice the damage. Breaks a brace or wind-up. A quick strike cuts it short.'},
 {name:'Guard',cat:'basic',fx:['guard'],target:'self',cost:{st:1},desc:'Stops quick strikes and venom, halves heavy blows. A feint wastes it.'},
 {name:'Dodge',cat:'basic',fx:['dodge'],target:'self',cost:{st:1},desc:'Slips heavy blows and the big one, and leaves that enemy open.'},
 {name:'Catch your breath',cat:'basic',fx:['restore'],amt:2,target:'self',cost:{st:0},desc:'2 stamina and 1 mana back. You take whatever comes.'}].map(ab);
const FIN=ab({name:'Finishing blow',cat:'special',power:3.2,fx:['pierce','quick'],target:'one',mom:3,cost:{st:0},desc:'Spends 3 momentum. Huge damage that nothing stops.'});

// ---------- validate the narrator's fight object
function en(e,f){if(!e||typeof e!=='object'||!(e.name||e.enemy))return[];const n=clamp(Math.round(N(e.count,1)),1,4),kind=KIND[String(e.kind||'').toLowerCase()]?String(e.kind).toLowerCase():'beast';
 const moves=(Array.isArray(e.moves)?e.moves:[]).slice(0,6).map(m=>m&&MV[String(m.type||'').toLowerCase()]&&{name:String(m.name||'').slice(0,30),type:String(m.type).toLowerCase()}).filter(Boolean);
 const b={name:String(e.name||e.enemy).slice(0,40),power:clamp(N(e.power,N(f.power,0)),-3,4),kind,matchup:['advantage','even','disadvantage'].includes(e.matchup)?e.matchup:['advantage','even','disadvantage'].includes(f.matchup)?f.matchup:'even',boss:!!(e.boss||f.boss&&!f.enemies),weak:arr(e.weak,4,16).map(x=>x.toLowerCase()),resist:arr(e.resist,4,16).map(x=>x.toLowerCase()),moves};
 return Array.from({length:n},(_,i)=>({...b,name:n>1?`${b.name} ${i+1}`:b.name}))}
function valid(f){if(!f||typeof f!=='object')return null;const list=(Array.isArray(f.enemies)?f.enemies:[f]).slice(0,5).flatMap(e=>en(e,f)).slice(0,6);if(!list.length)return null;
 const g=f.goal&&typeof f.goal==='object'?f.goal:{type:f.goal};const gt=['defeat','survive','protect'].includes(g.type)?g.type:'defeat';
 const r=f.reinforce&&typeof f.reinforce==='object'?{turn:clamp(Math.round(N(f.reinforce.turn,3)),2,9),enemies:(Array.isArray(f.reinforce.enemies)?f.reinforce.enemies:[]).slice(0,3).flatMap(e=>en(e,f)).slice(0,3)}:null;
 return{title:String(f.title||list.map(e=>e.name).join(', ')).slice(0,60),why:String(f.why||'').slice(0,200),enemies:list,
  terrain:(Array.isArray(f.terrain)?f.terrain:[]).slice(0,3).map(t=>t&&TERR[t.effect]&&{name:String(t.name||t.effect).slice(0,40),effect:t.effect}).filter(Boolean),
  goal:{type:gt,turns:clamp(Math.round(N(g.turns,6)),3,12),ward:String(g.ward||'them').slice(0,30)},
  allies:(Array.isArray(f.allies)?f.allies:[]).slice(0,2).filter(a=>a&&a.name).map(a=>({name:String(a.name).slice(0,30),power:clamp(N(a.power,0),-3,4)})),
  surprise:['you','them'].includes(f.surprise)?f.surprise:'',reinforce:r&&r.enemies.length?r:null,
  you:{hp:clamp(N(f.you?.hp,100),5,100),mana:clamp(N(f.you?.mana,100),0,100)},
  helps:arr(f.helps,5,60),hurts:arr(f.hurts,5,60)}}

// ---------- fight state
const BASE=14,GS=[1,1,.62,.48,.4,.36,.33];
function mkEnemy(e,s,R){const K=KIND[e.kind],pw=e.power,boss=e.boss;
 const pool=e.moves.length?e.moves.map(m=>m.type):K.p.slice();if(boss&&!e.moves.length)pool.push('charge','sweep');
 const names={};for(const m of e.moves)if(m.name)names[m.type]=m.name;
 const mk=len=>{const p=[];const bag=pool.slice();let guard=0;while(p.length<len&&guard++<60){const t=bag.length?bag.splice(Math.floor(R()*bag.length),1)[0]:pool[Math.floor(R()*pool.length)];if(t==='unleash')continue;if(t==='charge'){if(p.length>len-2)continue;p.push('charge','unleash');continue}p.push(t)}
  while(p.length<len)p.push('heavy');if(!p.some(t=>ED[t])){const j=p.findIndex(t=>t!=='unleash'&&t!=='charge');if(j<0)p.push('heavy');else p[j]=pool.find(t=>ED[t])||'heavy'}return p};
 const len=boss?6:pw>=2?5:4,mu={advantage:1.2,even:1,disadvantage:.82}[e.matchup];
 return{name:e.name,kind:e.kind,pw,boss,mu,weak:e.weak,resist:e.resist,names,pool,hp:0,max:0,hpK:K.hp*(boss?1.45:1),flees:K.flees&&!boss,
  pat:mk(len),pat2:boss?mk(len):null,phase:1,i:0,learned:new Set(),cycled:false,known:false,dots:[],wk:0,exp:0,open:false,broke:false,gone:'',stun:0}}
function sizeUp(s){const n=s.en.filter(e=>!e.gone).length;for(const e of s.en){if(e.max)continue;e.max=e.hp=Math.round((70+e.pw*22)*e.hpK*GS[Math.min(6,Math.max(n,1))]);e.gs=GS[Math.min(6,Math.max(n,1))]}}
function setup(f,kit){f=valid(f)||f;const helps=f.helps||[],hurts=f.hurts||[],txt=a=>a.join(' ').toLowerCase();
 let seed=[...f.enemies.map(e=>e.name).join('|')].reduce((a,c)=>(a*31+c.charCodeAt(0))%2147483647,7)||7;const R=()=>(seed=seed*16807%2147483647)/2147483647;
 const terr={};for(const t of f.terrain||[])terr[t.effect]=t.name;
 const seen=/tell|read|watch|studi|scout|pattern|know/.test(txt(helps)),blind=/dark|blind|fog|smoke|confus|dizz|night/.test(txt(hurts))||terr.dark;
 const ks=(kit||[]).map(ab).filter(Boolean),spells=ks.filter(k=>k.cat==='spell');
 const moves=[...BASIC,...ks.filter(k=>k.cat==='basic'),FIN,...ks.filter(k=>k.cat==='special'),...spells];
 const mmax=spells.length?6:0,hp=clamp(Math.round((f.you?.hp??100)-hurts.length*8),25,100);
 const s={f,R,terr,clarity:blind?0:seen?2:1,moves,cd:{},used:{},improv:[],
  p:{hp,hmax:100,st:clamp(4+(helps.length>2?1:0),3,6),smax:clamp(5-Math.max(0,hurts.length-1),3,6),mp:Math.round(mmax*(f.you?.mana??100)/100),mmax,mom:Math.min(2,helps.length),dots:[],exp:false},
  en:f.enemies.map(e=>mkEnemy(e,null,R)),allies:(f.allies||[]).map(a=>({...a,hp:60,max:60})),ward:f.goal?.type==='protect'?{name:f.goal.ward,hp:60,max:60}:null,
  turn:1,log:[],done:null,broke:0,taken:0,dealt:0,ti:0};
 sizeUp(s);s.par=Math.ceil(s.en.reduce((a,e)=>a+e.max,0)/18)+2;
 if(f.surprise==='you'){s.en.forEach(e=>e.stun=1);s.log.push('You catch them off guard. They lose their first move.')}
 if(f.surprise==='them'){const d=Math.round(s.en.reduce((a,e)=>a+9*(1+e.pw*.16)*e.gs/e.mu,0));s.p.hp-=d;s.log.push(`They catch you off guard: ${d} damage before you can move.`)}
 return s}
const live=s=>s.en.filter(e=>!e.gone);
const curOf=e=>{const p=e.phase===2?e.pat2:e.pat;return p[e.i%p.length]};
const nameOf=(e,t)=>e.names[t]||MV[t].n;
const knows=(s,e)=>s.clarity===2||e.known||e.cycled;
function shown(s,e){if(e.stun)return{t:[],note:'Stunned. It loses this move.'};const t=curOf(e);if(knows(s,e))return{t:[t]};if(s.clarity===0)return{t:[],note:'You can’t read it yet.'};
 const o=e.pool.concat(['heavy','feint','quick']).find((x,j)=>x!==t&&x!=='unleash'&&(j+e.i)%2===0)||(t==='feint'?'heavy':'feint');return{t:[t,o].sort(),note:'One of these.'}}
function cost(s,m){return{st:m.cost.st+(s.terr.slick!=null&&m.cost.st>=3?1:0),mp:m.cost.mp+(s.terr.mana_dead!=null&&m.cat==='spell'?2:0),hp:m.cost.hp,mom:m.mom}}
function usable(s,m){if(s.cd[m.name])return false;const c=cost(s,m);return s.p.st>=c.st&&s.p.mp>=c.mp&&s.p.mom>=c.mom&&(c.hp===0||s.p.hp>c.hp)}
const tagK=(e,t)=>!t?1:e.weak.includes(t)?1.5:e.resist.includes(t)?.5:1;
function addDot(list,d,k,toxic){const x={kind:d.kind,dmg:Math.max(1,Math.round(4*d.per*k)),turns:d.turns+(toxic?2:0)};const o=list.find(y=>y.kind===x.kind);if(o){o.dmg=Math.max(o.dmg,x.dmg);o.turns=Math.max(o.turns,x.turns)}else list.push(x)}

// ---------- one turn
function play(s,name,ti){if(s.done)return;const m=s.moves.find(x=>x.name===name);if(!m||!usable(s,m))return;
 const P=s.p,L=[],T0=s.en[ti]&&!s.en[ti].gone?s.en[ti]:live(s)[0],fx=k=>m.fx.includes(k),c=cost(s,m);
 P.st-=c.st;P.mp-=c.mp;P.hp-=c.hp;P.mom-=c.mom;if(m.cd)s.cd[m.name]=m.cd+1;if(m.once)s.moves=s.moves.filter(x=>x!==m);s.used[m.name]=(s.used[m.name]||0)+1;
 const stance=fx('guard')?'guard':fx('dodge')?'dodge':null,act=new Map(live(s).map(e=>[e,e.stun?null:curOf(e)]));
 const targets=m.target==='all'?live(s):m.target==='one'&&T0?[T0]:[];let dealt=0;
 for(const e of targets){const it=act.get(e);let v=BASE*m.power*e.mu*(e.open?1.5:1)*(e.exp?1.3:1)*tagK(e,m.tag)*(s.terr.high_ground!=null?1.15:1)*(m.target==='all'?(s.terr.cramped!=null?.8:.65):1);
  if(it==='brace'&&!fx('pierce'))v*=fx('break')?.8:.3;
  if(it==='quick'&&m.power>=2&&m.target==='one'&&!fx('quick')){v*=.5;e.cut=1;L.push(`${e.name}’s ${nameOf(e,'quick').toLowerCase()} cuts your ${m.name.toLowerCase()} short.`)}
  v=Math.round(v);if(v>0){e.hp-=v;dealt+=v}if(m.power>0)e.open=false;
  if(it==='brace'&&m.power>0&&(fx('break')||fx('pierce'))){P.mom++;L.push(`You break through ${e.name}’s brace.`)}
  if(it==='feint'&&m.power>0){P.mom++;L.push(`You read ${e.name}’s feint and punish it.`)}
  if(it==='charge'&&e.hp>0&&(v>=e.max*.12||fx('break')||fx('stun'))){e.broke=true;P.mom++;s.broke++;L.push(`${e.name}’s wind-up falls apart.`)}
  if(fx('stun')&&e.hp>0){act.set(e,null);L.push(`${e.name} is stunned and loses its move.`)}
  if(fx('weaken'))e.wk=2;if(fx('expose'))e.exp=2;
  if(m.dot&&e.hp>0){addDot(e.dots,m.dot,tagK(e,m.tag),s.terr.toxic!=null);}
  if(v>0&&fx('drain'))P.hp=Math.min(P.hmax,P.hp+Math.round(v*.4))}
 if(fx('heal'))P.hp=Math.min(P.hmax,P.hp+12*Math.max(1,m.amt));
 if(fx('restore')){P.st=Math.min(P.smax,P.st+Math.max(1,m.amt));if(P.mmax)P.mp=Math.min(P.mmax,P.mp+1)}
 if(fx('cleanse')&&P.dots.length){P.dots=[];L.push('You shake off what was eating at you.')}
 if(fx('reveal')){s.en.forEach(e=>e.known=true);L.push('You see how every one of them fights.')}
 const head=`${m.name}${targets.length>1?' on all of them':targets.length?' on '+targets[0].name:''}: ${dealt?dealt+' damage':m.power?'no damage':'done'}`;
 s.dealt+=dealt;
 // allies
 for(const a of s.allies){if(a.hp<=0)continue;const t=T0&&T0.hp>0?T0:live(s).find(e=>e.hp>0);if(!t)break;const v=Math.round(8*(1+a.power*.2));t.hp-=v;s.dealt+=v;L.push(`${a.name} hits ${t.name} for ${v}.`)}
 // enemies act
 let taken=0;const hurt=(v,why)=>{v=Math.round(v*(P.exp?1.5:1));if(v>0&&P.exp){P.exp=false}taken+=v;return v};
 for(const e of live(s)){if(e.hp<=0)continue;let it=act.get(e);const k=(1+e.pw*.16)/e.mu*e.gs*(e.wk?.6:1);
  if(it==='unleash'&&e.broke){it=null;L.push(`${e.name} has nothing left to unleash.`)}
  if(it){const nm=nameOf(e,it);
   if(it==='heavy'){if(stance==='dodge'){const r=s.terr.cramped!=null?.5:0;if(!r){e.open=true;P.mom++;L.push(`You slip ${e.name}’s ${nm.toLowerCase()}. It’s open.`)}hurt(ED.heavy*k*r)}else hurt(ED.heavy*k*(stance==='guard'?(s.terr.cover!=null?.25:.5):1))}
   if(it==='quick'){if(stance==='guard'){P.mom++;L.push(`You catch ${e.name}’s ${nm.toLowerCase()} on your guard.`)}else hurt(ED.quick*k)}
   if(it==='feint'){if(stance==='guard'){P.st=Math.max(0,P.st-1);L.push(`${e.name} was feinting. Your guard costs you a breath.`)}if(stance==='dodge'){P.exp=true;L.push(`You dodge ${e.name}’s feint. It saw you flinch.`)}}
   if(it==='charge')L.push(`${e.name} is gathering itself.`);
   if(it==='unleash'){if(stance==='dodge'){const r=s.terr.cramped!=null?.5:0;if(!r){e.open=true;P.mom+=2;L.push(`You slip ${e.name}’s ${nm.toLowerCase()}. It’s wide open.`)}hurt(ED.unleash*k*r)}else hurt(ED.unleash*k*(stance==='guard'?(s.terr.cover!=null?.4:.6):1));
    if(s.ward&&stance!=='guard'){const v=Math.round(ED.unleash*k*.5);s.ward.hp-=v;L.push(`It hits ${s.ward.name} too: ${v}.`)}}
   if(it==='sweep'){const r=stance==='guard'?(s.terr.cover!=null?.3:.5):stance==='dodge'?(s.terr.open!=null?0:.5):1;hurt(ED.sweep*k*r);
    for(const a of s.allies)if(a.hp>0)a.hp-=Math.round(ED.sweep*k);if(s.ward&&stance!=='guard'){const v=Math.round(ED.sweep*k);s.ward.hp-=v;L.push(`The ${nm.toLowerCase()} catches ${s.ward.name}: ${v}.`)}}
   if(it==='venom'){if(stance==='guard')L.push(`Your guard keeps ${e.name}’s ${nm.toLowerCase()} off you.`);else{if(stance!=='dodge')hurt(ED.venom*k);addDot(P.dots,{kind:'poison',per:1,turns:3},Math.max(.6,k*1.2),s.terr.toxic!=null);L.push(`${e.name}’s ${nm.toLowerCase()} gets into you.`)}}
   if(it==='mend'){const t=e.kind==='healer'?live(s).filter(x=>x.hp>0).sort((a,b)=>a.hp/a.max-b.hp/b.max)[0]:e,v=Math.round(t.max*.15);t.hp=Math.min(t.max,t.hp+v);L.push(`${e.name} mends ${t===e?'itself':t.name}: +${v}.`)}}
  // advance its pattern
  const p=e.phase===2?e.pat2:e.pat;e.learned.add(e.i%p.length);if(e.learned.size>=p.length)e.cycled=true;e.i++;  if(curOf(e)!=='unleash'&&e.broke&&it!=='charge')e.broke=false;e.stun=0}
 P.hp-=taken;s.taken+=taken;
 // end of round: burns, poison, terrain, regen
 const tick=[];for(const e of live(s)){for(const d of e.dots){e.hp-=d.dmg;s.dealt+=d.dmg;d.turns--;tick.push(`${e.name} ${d.kind} ${d.dmg}`)}e.dots=e.dots.filter(d=>d.turns>0);if(s.terr.burning!=null)e.hp-=3}
 for(const d of P.dots){P.hp-=d.dmg;s.taken+=d.dmg;d.turns--;tick.push(`your ${d.kind} ${d.dmg}`)}P.dots=P.dots.filter(d=>d.turns>0);if(s.terr.burning!=null){P.hp-=3;s.taken+=3}
 if(!fx('restore')&&m.name!==FIN.name&&!(s.terr.cold!=null&&s.turn%2))P.st=Math.min(P.smax,P.st+1);
 if(P.mmax){if(s.turn%2===0)P.mp=Math.min(P.mmax,P.mp+1);if(s.terr.mana_rich!=null)P.mp=Math.min(P.mmax,P.mp+1)}
 for(const k in s.cd)if(!--s.cd[k])delete s.cd[k];
 for(const e of s.en){if(e.wk)e.wk--;if(e.exp)e.exp--}
 L.unshift(`${head}${taken?`. You take ${taken}`:''}.`);if(tick.length)L.push('Over time: '+tick.join(', ')+'.');
 // deaths, morale, phases, reinforcements
 for(const e of s.en){if(e.gone)continue;if(e.hp<=0){e.hp=0;e.gone='down';L.push(`${e.name} goes down.`)}}
 for(const e of live(s))if(e.flees&&e.hp<e.max*.2&&live(s).length>1){e.gone='fled';L.push(`${e.name} breaks and runs.`)}
 for(const e of live(s))if(e.boss&&e.phase===1&&e.hp<=e.max/2){e.phase=2;e.i=0;e.learned=new Set();e.cycled=false;e.known=false;e.broke=false;L.push(`${e.name} changes how it fights. Its old pattern is gone.`)}
 if(s.f.reinforce&&s.turn+1===s.f.reinforce.turn){const R=s.R;for(const x of s.f.reinforce.enemies){const e=mkEnemy(x,s,R);e.max=e.hp=Math.round((70+e.pw*22)*e.hpK*.62);e.gs=.62;s.en.push(e)}L.push(`More arrive: ${s.f.reinforce.enemies.map(x=>x.name).join(', ')}.`)}
 s.turn++;s.log=L.concat(s.log).slice(0,8);
 if(s.ward&&s.ward.hp<=0){s.ward.hp=0;s.done='loss';s.lost=`${s.ward.name} fell`}
 else if(P.hp<=0){P.hp=0;s.done='loss'}
 else if(!live(s).length)s.done='win';
 else if(s.f.goal.type==='survive'&&s.turn>s.f.goal.turns)s.done='win';
 if(!s.done&&!live(s).some(e=>e===s.en[s.ti]))s.ti=s.en.indexOf(live(s)[0])}

function grade(s){if(s.done==='fled')return'D';if(s.done==='loss')return'F';const h=s.p.hp/s.p.hmax*(s.ward?(.5+.5*s.ward.hp/s.ward.max):1);return h>=.8&&s.turn-1<=s.par?'S':h>=.6?'A':h>=.4?'B':h>=.15?'C':'D'}
const OUT={S:'a clean, decisive win for the player',A:'the player wins clearly',B:'the player wins but is hurt',C:'the player barely wins and is badly hurt',D:'the player survives but loses ground: either fled or won at a terrible cost',F:'the player loses the fight'};
const diff=s=>{const e=s.en,top=Math.max(...e.map(x=>x.pw))+Math.log2(e.length)*.8,mu=e.reduce((a,x)=>a+x.mu,0)/e.length;return top*1.3+(mu<1?1.6:mu>1?-1.6:0)-(s.f.helps||[]).length*.8+(s.f.hurts||[]).length*.8+(e.some(x=>x.boss)?1:0)+(s.f.surprise==='you'?-1:s.f.surprise==='them'?1:0)};
const WORD=s=>{const d=diff(s);return d<=-2?'Easy':d<=0?'Fair':d<=2?'Even':d<=4?'Hard':'Brutal'};

// ---------- improvising a move mid-fight (one small request to Claude)
async function improvise(s,idea){let sample;try{sample=await window.claude.use('sample')}catch{}if(!sample)throw new Error('none');
 const foes=live(s).map(e=>`${e.name} (${KN[e.kind]}, ${e.hp}/${e.max} health, about to: ${knows(s,e)?nameOf(e,curOf(e)):'unknown'}${e.weak.length?', weak to '+e.weak.join('/'):''})`).join('; ');
 const q=`Turn a player's improvised move in a turn-based LitRPG fight into one game action. Reply with JSON only.
Fight: ${s.f.title}. ${s.f.why} Enemies: ${foes}. Terrain: ${(s.f.terrain||[]).map(t=>t.name).join(', ')||'nothing special'}. Player: ${s.p.hp}/100 health, ${s.p.st} stamina, ${s.p.mp} mana. Their moves: ${s.moves.map(m=>m.name).join(', ')}.
Idea: ${JSON.stringify(idea.slice(0,200))}
Shape: {"ok":true,"name":"2-4 words","cat":"special" or "spell","desc":"one plain sentence, second person, of what happens","tag":"element or kind if any","power":0-2.5 (1 = a plain strike),"target":"one"|"all"|"self","dot":null or {"per":1-2,"turns":1-4,"kind":"burn"},"fx":[up to 2 of stun, break, guard, dodge, heal, restore, weaken, expose, reveal, cleanse, pierce, drain],"amt":1-3,"cost":{"st":0-5,"mp":0-6}}
Be fair. Clever use of the terrain, an item they'd plausibly carry, or an enemy's state earns a real effect. Plain ideas are a weak strike. Strong effects cost stamina. If it can't work here (no such item, physically impossible), reply {"ok":false,"why":"one plain sentence"}.`;
 const r=await sample(q,{cache:false,maxTokens:300});const t=(r.text||'').replace(/^```(json)?/m,'').replace(/```\s*$/m,''),a=t.indexOf('{'),b=t.lastIndexOf('}');const j=JSON.parse(t.slice(a,b+1));
 if(!j.ok)return{no:String(j.why||'That can’t work here.').slice(0,160)};j.power=Math.min(2.5,N(j.power,1));j.fx=arr(j.fx,2,12);j.once=true;const m=ab(j);if(!m)throw new Error('bad');if(m.cat==='basic')m.cat='special';return{m}}

// ---------- screen
let st=null,cb=null,busyI=false;
function ui(){if($('fx'))return;const d=document.createElement('div');d.id='fx';d.hidden=true;d.innerHTML=`<div class="fx-in"><header><b id="fxT"></b><span id="fxS"></span></header><div id="fxB"></div></div>`;document.body.append(d);
 addEventListener('keydown',e=>{if($('fx').hidden||!st||st.done||busyI||/INPUT|TEXTAREA/.test(document.activeElement?.tagName))return;
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const l=live(st);if(l.length>1){const i=l.indexOf(st.en[st.ti]);st.ti=st.en.indexOf(l[(i+(e.key==='ArrowRight'?1:l.length-1))%l.length]);draw()}return}
  const n=+e.key;if(n>=1&&n<=9){const b=$('fxB').querySelectorAll('.fx-a button[data-k]')[n-1];b&&!b.disabled&&b.click()}})}
function open(f,kit,done){if(typeof kit==='function'){done=kit;kit=[]}ui();cb=done;const v=valid(f);if(!v){done('Fight','FIGHT RESULT: the fight could not start. Carry on the story.');return}st=setup(v,kit);
 $('fx').hidden=false;$('fxT').textContent=v.title;$('fxS').textContent=[WORD(st),goalTxt(st),st.en.some(e=>e.boss)?'boss':''].filter(Boolean).join(' · ');
 const li=(t,a)=>a&&a.length?`<p><b>${t}</b> ${a.map(esc).join(', ')}.</p>`:'';
 const eff=[st.clarity===2?'You can see their moves from the start.':'',st.clarity===0?'You can’t read their moves until you’ve seen them.':'',st.p.mom?`You start with ${st.p.mom} momentum.`:'',st.p.hp<100?`You start at ${st.p.hp} health.`:'',st.p.smax<5?`Your stamina tops out at ${st.p.smax}.`:''].filter(Boolean);
 $('fxB').innerHTML=`<div class="fx-pre">${v.why?`<p>${esc(v.why)}</p>`:''}
 <ul class="fx-foes">${st.en.map(e=>`<li><b>${esc(e.name)}</b> <span class="fx-dim">${KN[e.kind]}${e.boss?', boss':''}${e.weak.length?`, weak to ${esc(e.weak.join(', '))}`:''}${e.resist.length?`, resists ${esc(e.resist.join(', '))}`:''}</span></li>`).join('')}</ul>
 ${v.terrain.length?`<p><b>Ground:</b> ${v.terrain.map(t=>`${esc(t.name)} <span class="fx-dim">(${TERR[t.effect]})</span>`).join('; ')}</p>`:''}
 ${v.allies.length?`<p><b>With you:</b> ${v.allies.map(a=>esc(a.name)).join(', ')}. <span class="fx-dim">They hit whoever you target.</span></p>`:''}
 ${v.reinforce?'<p class="fx-dim">You hear more of them somewhere close.</p>':''}
 ${li('Helping you:',v.helps)}${li('Against you:',v.hurts)}${eff.length?`<p class="fx-dim">${eff.join(' ')}</p>`:''}
 <details class="fx-how"><summary>How fights work</summary><p>Each enemy repeats its moves in a set order. You see what each is about to do (or a guess, until you’ve seen its whole loop). Pick a move and a target; your guard or dodge covers you against all of them at once, so the trick is reading which threat matters most.${st.en.some(e=>e.boss)?' Bosses change their pattern at half health.':''}</p><table>${Object.values(MV).map(m=>`<tr><td>${m.n}</td><td>${m.d}</td></tr>`).join('')}</table><p>Most moves cost stamina, and you get 1 back each turn. Spells cost mana, which comes back slowly. Countering well (guarding a quick strike, dodging a heavy blow, breaking a brace or wind-up, punishing a feint) builds momentum. Three buys a finishing blow. Burns, bleeds, and poison tick at the end of each turn. Improvise lets you describe something only you would think of.</p><p class="fx-dim">Keys: 1–9 pick a move, left and right arrows change target.</p></details>
 <div class="fx-acts"><button type="button" id="fxAuto">Let the story decide</button><button type="button" class="go" id="fxGo">Fight</button></div></div>`;
 $('fxAuto').onclick=()=>finish(true);$('fxGo').onclick=draw;if(auto)finish(true);else $('fxGo').focus()}
const goalTxt=s=>({defeat:'',survive:`hold out ${s.f.goal.turns} turns`,protect:`keep ${s.f.goal.ward} alive`})[s.f.goal.type];
const pips=(n,m,c)=>Array.from({length:m},(_,i)=>`<i class="${i<n?c:''}"></i>`).join('');
const bar=(n,m,c='')=>`<span class="fx-bar ${c}"><u style="width:${clamp(n/m*100,0,100)}%"></u></span>`;
const dotTxt=d=>d.map(x=>`${x.kind} ${x.dmg}×${x.turns}`).join(', ');
function mvLine(s,m){const c=cost(s,m),bits=[];if(m.target==='all')bits.push('all enemies');if(m.dot)bits.push(`${m.dot.kind} ${m.dot.turns} turns`);
 for(const k of m.fx)if(!['guard','dodge','restore'].includes(k)||m.cat!=='basic')bits.push(FXD[k]);if(m.tag)bits.push(m.tag);if(m.cd)bits.push(`${m.cd} turn cooldown`);if(m.once)bits.push('one time');
 const pay=[c.mom?c.mom+' momentum':'',c.st?c.st+' stamina':'',c.mp?c.mp+' mana':'',c.hp?c.hp+' health':''].filter(Boolean).join(', ')||'free';
 return{pay,bits:bits.join(' · ')}}
function draw(){const s=st,P=s.p,L=live(s),T=s.en[s.ti];let k=0;
 const foe=e=>{const sh=shown(s,e),p=e.phase===2?e.pat2:e.pat,pos=e.i%p.length,on=e===T&&!e.gone;
  return`<button type="button" class="fx-foe${on?' on':''}${e.gone?' gone':''}" data-t="${s.en.indexOf(e)}" ${e.gone?'disabled':''}><span class="fx-nm"><b>${esc(e.name)}</b> <span class="fx-dim">${KN[e.kind]}${e.boss?' · boss':''}</span></span>
  ${e.gone?`<span class="fx-dim">${e.gone==='fled'?'Ran off':'Down'}</span>`:`<span class="fx-dim">Health ${Math.max(0,e.hp)} / ${e.max}</span>${bar(e.hp,e.max,'foe')}
  <span class="fx-intent"><span class="fx-dim">Next</span> <b>${sh.t.length?sh.t.map(t=>esc(nameOf(e,t))).join(' or '):'?'}</b><small>${sh.t.length===1?MV[sh.t[0]].d:sh.note}</small></span>
  <span class="fx-track">${p.map((t,j)=>`<span class="${j===pos?'now':''}">${knows(s,e)||e.learned.has(j)?esc(nameOf(e,t)):'?'}</span>`).join('')}</span>
  ${[e.dots.length?dotTxt(e.dots):'',e.wk?'weakened':'',e.exp?'exposed':'',e.open?'open':'',e.weak.length?'weak to '+e.weak.join(', '):'',e.resist.length?'resists '+e.resist.join(', '):''].filter(Boolean).map(x=>`<em>${esc(x)}</em>`).join('')}`}</button>`};
 const grp=(t,ms,extra='')=>ms.length||extra?`<h4>${t}</h4><div class="fx-a">${ms.map(m=>{k++;const l=mvLine(s,m),ok=usable(s,m);return`<button type="button" data-k="${esc(m.name)}" ${ok?'':'disabled'}><b>${k<=9?k+'. ':''}${esc(m.name)}</b> <span class="fx-cost">${s.cd[m.name]?'ready in '+s.cd[m.name]:l.pay}</span><small>${esc(m.desc)}${l.bits?`<i>${esc(l.bits)}</i>`:''}</small></button>`}).join('')}${extra}</div>`:'';
 const sp=s.moves.filter(m=>m.cat==='special'),bs=s.moves.filter(m=>m.cat==='basic'),sl=s.moves.filter(m=>m.cat==='spell');
 $('fxB').innerHTML=`${s.f.terrain.length||s.f.goal.type!=='defeat'?`<p class="fx-ctx">${[...s.f.terrain.map(t=>`<span title="${esc(TERR[t.effect])}">${esc(t.name)}</span>`),s.f.goal.type==='survive'?`<span>Turn ${Math.min(s.turn,s.f.goal.turns)} of ${s.f.goal.turns}</span>`:'',s.ward?`<span>${esc(s.ward.name)} ${Math.max(0,s.ward.hp)} / ${s.ward.max}</span>`:''].filter(Boolean).join('')}</p>`:''}
 <div class="fx-foes-row">${s.en.map(foe).join('')}</div>
 <section class="fx-you"><div><b>You</b> <span class="fx-dim">Health ${Math.max(0,P.hp)} / ${P.hmax}</span>${bar(P.hp,P.hmax)}</div>
  <div><span class="fx-dim">Stamina</span><span class="pips">${pips(P.st,P.smax,'on')}</span></div>${P.mmax?`<div><span class="fx-dim">Mana</span><span class="pips">${pips(P.mp,P.mmax,'mp')}</span></div>`:''}<div><span class="fx-dim">Momentum</span><span class="pips">${pips(P.mom,3,'mo')}</span></div>
  ${P.dots.length||P.exp?`<p class="fx-bad">${[P.dots.length?dotTxt(P.dots):'',P.exp?'exposed: your next hit taken is half again as hard':''].filter(Boolean).join(' · ')}</p>`:''}
  ${s.allies.length?`<p class="fx-dim">${s.allies.map(a=>`${esc(a.name)} ${a.hp>0?a.hp+' / '+a.max:'down'}`).join(' · ')}</p>`:''}</section>
 ${s.done?'':`<div class="fx-moves">${grp('Basic',bs)}${grp('Specialty',sp,`<button type="button" id="fxImp" class="fx-imp"><b>Improvise</b> <span class="fx-cost">your idea</span><small>Describe something only you would try. The System judges what it does.</small></button>`)}${grp('Spells',sl)}</div>
  <p class="fx-run">${L.length>1?'<span class="fx-dim">Tap an enemy to target it. </span>':''}<button type="button" id="fxRun">Run</button></p>`}
 <div class="fx-log">${s.log.map((l,j)=>`<p${j?' class="fx-dim"':''}>${esc(l)}</p>`).join('')}</div>${s.done?`<div class="fx-acts"><button type="button" class="go" id="fxEnd">${s.done==='win'?'It’s over':'…'}</button></div>`:''}`;
 $('fxB').querySelectorAll('.fx-foe[data-t]').forEach(b=>b.onclick=()=>{st.ti=+b.dataset.t;draw()});
 $('fxB').querySelectorAll('.fx-a button[data-k]').forEach(b=>b.onclick=()=>{play(st,b.dataset.k,st.ti);draw()});
 if($('fxImp'))$('fxImp').onclick=imp;if($('fxRun'))$('fxRun').onclick=()=>{st.done='fled';finish()};if($('fxEnd'))$('fxEnd').onclick=()=>finish()}
function imp(){const box=document.createElement('form');box.className='fx-impf';box.innerHTML=`<label for="fxI">What do you try?</label><input id="fxI" maxlength="200" autocomplete="off" placeholder="Kick the lantern into the oil"><button type="submit" class="go">Try it</button><button type="button" id="fxIx">Never mind</button><p class="fx-dim" id="fxIm"></p>`;
 $('fxImp').replaceWith(box);$('fxI').focus();$('fxIx').onclick=draw;
 box.onsubmit=async e=>{e.preventDefault();const v=$('fxI').value.trim();if(!v||busyI)return;busyI=true;$('fxIm').textContent='The System considers it…';box.querySelectorAll('button,input').forEach(x=>x.disabled=true);
  try{const r=await improvise(st,v);busyI=false;if(r.no){$('fxIm').textContent=r.no;box.querySelectorAll('button,input').forEach(x=>x.disabled=false);return}
   const m=r.m;if(st.moves.some(x=>x.name===m.name))m.name+=' (again)';st.moves.push(m);st.improv.push({idea:v,...m});
   if(!usable(st,m)){st.moves=st.moves.filter(x=>x!==m);$('fxIm').textContent=`${m.name}: ${m.desc} You don’t have the ${m.cost.mp>st.p.mp?'mana':'stamina'} for it right now.`;box.querySelectorAll('button,input').forEach(x=>x.disabled=false);return}
   play(st,m.name,st.ti);draw()}catch{busyI=false;$('fxIm').textContent='That didn’t come through. Try again, or pick a move.';box.querySelectorAll('button,input').forEach(x=>x.disabled=false)}}}
function finish(isAuto){const s=st;let r;const foes=s.en.map(e=>`${e.name}: ${e.gone==='down'?'defeated':e.gone==='fled'?'ran off':'still standing'}`).join('; ');
 if(isAuto){const g={Easy:'A',Fair:'B',Even:'B',Hard:'C',Brutal:'D'}[WORD(s)];r={grade:g,auto:1,hp:{A:70,B:50,C:25,D:10}[g]}}
 else r={grade:grade(s),hp:Math.max(0,Math.round(s.p.hp/s.p.hmax*100)),turns:s.turn-1,done:s.done};
 const used=Object.entries(s.used).map(([k,v])=>`${k} ×${v}`).join(', '),imps=s.improv.map(m=>`"${m.idea}" became ${m.name} (${mvLine(s,m).bits||'plain'}, power ${m.power})`).join('; ');
 $('fxB').innerHTML=`<div class="fx-pre"><p class="fx-grade">${r.grade}</p><p>${r.auto?'Settled without playing it out.':r.done==='win'?`You won in ${r.turns} turns with ${r.hp}% of your health left.`:r.done==='fled'?`You got away with ${r.hp}% of your health.`:s.lost?`${esc(s.lost)}.`:'You went down.'}</p><div class="fx-acts"><button type="button" class="go" id="fxOk">See what happens</button></div></div>`;$('fxOk').focus();
 $('fxOk').onclick=()=>{$('fx').hidden=true;const f=s.f;st=null;
  cb(`Fight, grade ${r.grade}: ${r.auto?'settled by the story':r.done==='win'?`won in ${r.turns} turns, ${r.hp}% health left`:r.done==='fled'?`ran, ${r.hp}% health left`:'lost'}.`,
  `FIGHT RESULT (${f.title}): grade ${r.grade}, meaning ${OUT[r.grade]}. ${r.auto?'Resolved automatically at the player’s request.':`${r.done==='win'?(f.goal.type==='survive'&&live(s).length?`The player held out ${f.goal.turns} turns.`:'The player won.'):r.done==='fled'?'The player ran.':s.lost?s.lost+'.':'The player was beaten.'} ${r.turns} turns, ${r.hp}% of fight health left${s.p.mmax?`, ${s.p.mp} of ${s.p.mmax} mana`:''}${s.p.dots.length?`, still suffering ${dotTxt(s.p.dots)}`:''}${s.broke?`, broke a big attack ${s.broke} time${s.broke>1?'s':''}`:''}. Enemies: ${foes}.${s.allies.length?' Allies: '+s.allies.map(a=>`${a.name} ${a.hp>0?'standing':'down'}`).join(', ')+'.':''}${s.ward?` ${s.ward.name}: ${Math.max(0,s.ward.hp)} of ${s.ward.max}.`:''} Moves used: ${used||'none'}.${imps?' Improvised: '+imps+'.':''}`}
 Narrate the outcome faithfully, apply real damage in proportion to what they lost, award XP and loot only for what was defeated, and follow the death rule on a loss. Level the abilities they leaned on. If an improvised move was clever, you may offer it as a new skill through "kit". If the fight goes on, set up the next clash with a new "fight".`)}}
return{open,valid,ab,setup,play,cur:curOf,live,usable,BASIC,MV,KIND,TERR,FXD,_st:()=>st,get auto(){return auto},set auto(v){auto=!!v;LS.set('fight-auto',auto)},parts:a=>{const m=ab(a);if(!m)return null;return{...mvLine({terr:{}},m),desc:m.desc}},line:a=>{const m=ab(a);if(!m)return'';const l=mvLine({terr:{}},m);return`${m.name}${m.lvl?' ('+m.lvl+')':''}: ${m.desc}${l.bits?' ['+l.bits+']':''} Costs ${l.pay}.`}}
})();
