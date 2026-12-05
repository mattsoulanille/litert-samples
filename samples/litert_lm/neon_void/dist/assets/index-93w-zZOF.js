var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=0;try{l=Number(localStorage.getItem(`neonvoid_high`))||0}catch{l=0}function u(e,t){return{x:e/2,y:t/2,vx:0,vy:0,r:12,angle:0,hp:3,maxHp:3,invuln:2,fireCd:0,triple:0,rapid:0,shield:!1,shieldTimer:0,missiles:0,missileCd:0,missileRegenT:0,alive:!0,thrusting:!1}}var d={state:`menu`,W:0,H:0,time:0,score:0,high:l,newBest:!1,gameOverAt:0,wave:0,spawnQueue:[],spawnTimer:0,wavePhase:`break`,breakTimer:1,shake:0,redFlash:0,reticleKick:0,combo:0,comboTimer:0,multiplier:1,enemies:[],bullets:[],eBullets:[],particles:[],powerups:[],floaters:[],missiles:[],waveBanner:null,owned:{},upgradeIdx:0,choices:[],cardRects:[],upgradeSel:-1,turretAngle:0,turretFire:[],turretAim:[],orbAngle:0,turretBullets:[],novas:[],lightningFx:[],chainCd:0,novaTimer:0,pdTimer:0,regenTimer:0,overdrive:0,dashCd:0,secondWindUsed:!1,laserActive:!1,laserTick:0,bestiaryIndex:0,modelChosen:!1,modelSel:-1,modelRects:[],debugReturn:`playing`,pendingUnlocks:0,stats:{waveDamage:0,waveKills:0,waveStart:0,lastRoundDps:0,lastRoundKills:0},llmPhase:`idle`,llmLoaded:0,llmTotal:0,llmMessage:``,keys:{},mouse:{x:window.innerWidth/2,y:window.innerHeight/2,down:!1},player:u(window.innerWidth,window.innerHeight)},f=e=>d.owned[e]||0,p=Math.PI*2,m=(e,t)=>e+Math.random()*(t-e),h=(e,t)=>Math.floor(m(e,t+1)),g=(e,t,n)=>e<t?t:e>n?n:e,_=(e,t,n,r)=>{let i=e-n,a=t-r;return i*i+a*a};function v(e,t){let n=parseInt(e.slice(1),16);return`rgba(${n>>16&255},${n>>8&255},${n&255},${t})`}function y(e,t,n,r,i,a){let o=n-e,s=r-t,c=o*o+s*s;if(c===0)return Math.hypot(i-e,a-t);let l=((i-e)*o+(a-t)*s)/c;return l=g(l,0,1),Math.hypot(i-(e+l*o),a-(t+l*s))}var b=document.getElementById(`game`),x=b.getContext(`2d`),S=[],C=null;function ee(){S=[];let e=Math.floor(d.W*d.H/9e3);for(let t=0;t<e;t++){let e=h(0,2);S.push({x:m(0,d.W),y:m(0,d.H),r:([.8,1.3,2][e]??1)*m(.7,1.3),speed:[6,14,26][e]??14,a:([.35,.55,.8][e]??.5)*m(.6,1.2),tw:m(0,p),tws:m(1,3)})}}function w(e){for(let t of S)t.x-=t.speed*e,t.y+=t.speed*.35*e,t.x<-3&&(t.x=d.W+3),t.y>d.H+3&&(t.y=-3)}function T(){x.fillStyle=`#cfe8ff`;for(let e of S)x.globalAlpha=e.a*(.7+.3*Math.sin(d.time*e.tws+e.tw)),x.fillRect(e.x,e.y,e.r,e.r);x.globalAlpha=1}function E(){C=document.createElement(`canvas`),C.width=d.W,C.height=d.H;let e=C.getContext(`2d`);e.fillStyle=`#04060f`,e.fillRect(0,0,d.W,d.H),e.strokeStyle=`rgba(90,140,255,0.055)`,e.lineWidth=1,e.beginPath();for(let t=d.W%56/2;t<d.W;t+=56)e.moveTo(t,0),e.lineTo(t,d.H);for(let t=d.H%56/2;t<d.H;t+=56)e.moveTo(0,t),e.lineTo(d.W,t);e.stroke();let t=e.createRadialGradient(d.W/2,d.H/2,Math.min(d.W,d.H)*.35,d.W/2,d.H/2,Math.max(d.W,d.H)*.72);t.addColorStop(0,`rgba(0,0,0,0)`),t.addColorStop(1,`rgba(0,0,0,0.55)`),e.fillStyle=t,e.fillRect(0,0,d.W,d.H)}function te(){let e=document.getElementById(`llm-panel`)?.classList.contains(`open`)??!1;d.W=b.width=window.innerWidth-(e?360:0),d.H=b.height=window.innerHeight,ee(),E()}function D(){C&&x.drawImage(C,0,0),T()}window.addEventListener(`resize`,te),te();function O(e,t,n,r,i,a,o,s=4){for(let c=0;c<r;c++){let r=m(0,p),c=m(i*.2,i),l=m(o*.4,o);d.particles.push({x:e,y:t,vx:Math.cos(r)*c,vy:Math.sin(r)*c,life:l,maxLife:l,color:n,s:Math.max(.6,m(a*.4,a)),drag:s})}d.particles.length>700&&d.particles.splice(0,d.particles.length-700)}function k(e,t,n){d.particles.push({x:e,y:t,vx:0,vy:0,life:.12,maxLife:.12,color:`#ffffff`,s:n,drag:0})}function A(e,t,n,r,i=16,a=.9){d.floaters.push({x:e,y:t,txt:n,color:r,size:i,life:a,maxLife:a})}var j=null,M=null,N=null;function P(){if(j)j.state===`suspended`&&j.resume();else try{let e=window.AudioContext||window.webkitAudioContext;if(!e)return;j=new e,M=j.createGain(),M.gain.value=.22,M.connect(j.destination)}catch{j=null}}function F(e,t,n,r,i,a=0){if(!j||!M)return;let o=j.currentTime+a,s=j.createOscillator(),c=j.createGain();s.type=e,s.frequency.setValueAtTime(Math.max(1,t),o),s.frequency.exponentialRampToValueAtTime(Math.max(1,n),o+r),c.gain.setValueAtTime(i,o),c.gain.exponentialRampToValueAtTime(1e-4,o+r),s.connect(c),c.connect(M),s.start(o),s.stop(o+r+.05)}function ne(e,t,n,r){if(!j||!M)return;if(!N){N=j.createBuffer(1,j.sampleRate*.6|0,j.sampleRate);let e=N.getChannelData(0);for(let t=0;t<e.length;t++)e[t]=Math.random()*2-1}let i=j.currentTime,a=j.createBufferSource();a.buffer=N;let o=j.createBiquadFilter();o.type=`lowpass`,o.frequency.setValueAtTime(t,i),o.frequency.exponentialRampToValueAtTime(Math.max(40,n),i+e);let s=j.createGain();s.gain.setValueAtTime(r,i),s.gain.exponentialRampToValueAtTime(1e-4,i+e),a.connect(o),o.connect(s),s.connect(M),a.start(i),a.stop(i+e+.05)}var I={shoot(){F(`square`,640,160,.09,.16)},enemyShoot(){F(`sawtooth`,260,110,.14,.1)},boom(e){ne(e?.5:.3,e?1200:900,80,e?.55:.4),F(`sine`,e?110:150,40,e?.4:.25,.35)},missileLaunch(){ne(.35,2e3,250,.22),F(`sawtooth`,500,120,.3,.12)},missileBoom(){ne(.55,1500,60,.6),F(`sine`,130,35,.5,.4)},turret(){F(`square`,300,180,.09,.1)},pdef(){F(`sawtooth`,1400,500,.06,.08)},nova(){F(`sine`,190,40,.45,.4),ne(.4,700,100,.3)},dash(){ne(.28,3200,400,.35),F(`triangle`,950,220,.2,.18),F(`sine`,180,60,.25,.22)},chain(){F(`sawtooth`,1100,200,.1,.1)},upgradeOpen(){F(`sine`,520,520,.1,.2),F(`sine`,660,660,.1,.2,.1),F(`sine`,880,880,.16,.2,.2)},upgradePick(){F(`sine`,660,660,.09,.25),F(`sine`,990,990,.14,.25,.08),ne(.25,4e3,900,.12)},hurt(){ne(.25,2e3,200,.5),F(`sawtooth`,180,50,.3,.4)},shieldBreak(){F(`triangle`,700,120,.3,.35),ne(.2,3e3,400,.25)},power(){F(`sine`,520,520,.09,.25),F(`sine`,780,780,.12,.25,.09)},wave(){F(`square`,440,440,.08,.15),F(`square`,660,660,.08,.15,.09),F(`square`,880,880,.14,.15,.18)},over(){F(`sawtooth`,320,45,.9,.4),ne(.7,800,60,.5)}},L=.2,re=.5,ie=.4,ae=.14,oe={a:0,b:1,x:2,y:3,lb:4,rb:5,lt:6,rt:7,back:8,start:9,up:12,down:13,left:14,right:15},se=Object.keys(oe),ce={up:[1,-1],down:[1,1],left:[0,-1],right:[0,1]};function R(e){let t={};for(let n of se)t[n]=e;return t}var le=!1,ue=R(!1),de=R(!1),fe=R(0),pe={x:0,y:0},me={x:0,y:0,active:!1},he=!1;function ge(){if(typeof navigator.getGamepads!=`function`)return null;for(let e of navigator.getGamepads())if(e&&e.connected)return e;return null}function _e(e,t,n){let r=e.axes[t]??0,i=e.axes[n]??0,a=Math.hypot(r,i);if(a<L)return{x:0,y:0,mag:0};let o=Math.min(1,(a-L)/.8);return{x:r/a,y:i/a,mag:o}}function ve(e){let t=ge();if(le=t!==null,!t){for(let e of se)ue[e]=!1,de[e]=!1,fe[e]=0;pe.x=0,pe.y=0,me.active=!1,he=!1;return}let n=_e(t,0,1);pe.x=n.x*n.mag,pe.y=n.y*n.mag;let r=_e(t,2,3);r.mag>0?(me.x=r.x,me.y=r.y,me.active=!0,he=!0):me.active=!1;for(let n of se){let r=t.buttons[oe[n]]?.pressed??!1,i=ce[n];i&&(r||=(t.axes[i[0]]??0)*i[1]>re),r&&!ue[n]?(de[n]=!0,fe[n]=0):r?(de[n]=!1,fe[n]+=e,i&&fe[n]>=ie&&(de[n]=!0,fe[n]-=ae)):(de[n]=!1,fe[n]=0),ue[n]=r}}function ye(){return le}function be(){return pe}function xe(){return me}function Se(){return he}function Ce(){he=!1}function z(e){return de[e]}function we(e){return ue[e]}function Te(){return d.mouse.down||d.keys.Space===!0||me.active}var Ee={fire:{name:`OVERCLOCK`,glyph:`⚡`,max:3,color:`#ff6b6b`,desc:e=>`All weapons cycle 20% faster per rank (rank ${e}).`},spread:{name:`SPLITTER ARRAY`,glyph:`≡`,max:3,color:`#ffd24d`,desc:e=>`Streams 1 -> 3 -> 4 -> 6: a three-way split, a second center stream, then the half-angles between. Rank ${e}: ${[1,3,4,6][e]??1} streams.`},missiles:{name:`SWARM POD`,glyph:`🚀`,max:3,color:`#ff9d2d`,desc:()=>`Homing missiles with self-reloading racks. +ammo & faster reload per rank.`,apply:()=>{d.player.missiles=Math.max(d.player.missiles,je())}},laser:{name:`LASER LANCE`,glyph:`▬`,max:3,color:`#ff3b3b`,desc:e=>e===1?`Sustained red cutting beam, 6 ship lengths long. Melts everything in line.`:e===2?`Purple beam: 8 ship lengths, wider, +50% burn ticks.`:`Pink beam: 10 ship lengths, wider still, burns twice as fast.`},pdefense:{name:`POINT DEFENSE`,glyph:`⊙`,max:2,color:`#8ef7ff`,desc:e=>e===1?`Auto-zaps incoming enemy fire near your hull.`:`Intercepts 2 shots at once, longer reach.`},sentry:{name:`SENTRY DRONE`,glyph:`⬡`,max:3,color:`#ffc94d`,desc:e=>`Autonomous drone orbits you and fires heavy amber bolts. Rank ${e}: ${e} drone${e>1?`s`:``}.`},orbs:{name:`PLASMA ORBS`,glyph:`◍`,max:4,color:`#4dffdb`,desc:e=>`Plasma orbs orbit your ship; each charges up, then hunts down a foe for a 3-damage strike. Rank ${e}: ${e} orb${e>1?`s`:``}.`},chain:{name:`TESLA ROUNDS`,glyph:`↯`,max:2,color:`#aaddff`,desc:e=>e===1?`Your hits arc lightning to the nearest foe.`:`Every hit arcs to 2 nearby foes.`},shrapnel:{name:`SHRAPNEL CORE`,glyph:`✳`,max:2,color:`#dbe6f5`,desc:e=>`Slain foes burst into ${e>=2?8:5} ricocheting fragments.`},nova:{name:`NOVA PULSE`,glyph:`◎`,max:2,color:`#9ff7ff`,desc:e=>`Shockwave every ${e>=2?4.5:6}s — damages, knocks back and erases bullets.`},hull:{name:`HULL PLATING`,glyph:`✚`,max:3,color:`#5cff8f`,desc:()=>`+1 max hull, patched immediately.`,apply:()=>{d.player.maxHp=Math.min(6,d.player.maxHp+1),d.player.hp=Math.min(d.player.maxHp,d.player.hp+1)}},regen:{name:`NANOREPAIR`,glyph:`♻`,max:2,color:`#5cff8f`,desc:e=>`Nanobots patch 1 hull every ${e>=2?11:18}s.`},aegis:{name:`AEGIS FIELD`,glyph:`◈`,max:2,color:`#4dc4ff`,desc:e=>`Energy shield reforms ${e>=2?5:8}s after breaking.`,apply:()=>{d.player.shieldTimer=Me()*.4}},magnet:{name:`TRACTOR BEAM`,glyph:`⊛`,max:2,color:`#ffd24d`,desc:e=>`Pickups fly to you from ${e>=2?`very`:`much`} further away.`},dash:{name:`PHASE DASH`,glyph:`»`,max:2,color:`#19e6ff`,desc:e=>e===1?`Press SHIFT to phase-dash with brief invulnerability.`:`Your dash leaves a scorching wake: everything along its path takes damage.`},secondwind:{name:`PHOENIX CORE`,glyph:`✵`,max:1,color:`#ff9d2d`,desc:()=>`Cheat death once per run — revive in a firestorm.`},overdrive:{name:`KILL DRIVE`,glyph:`▲`,max:1,color:`#ff2d6f`,desc:()=>`At combo x3+, weapons enter a frantic overdrive surge.`}};function De(e){return Math.round(1e3*(e+1)*(e+4)/2*1.1**e)}function Oe(){return De(d.upgradeIdx)}function ke(){return d.upgradeIdx>0?De(d.upgradeIdx-1):0}function Ae(){return Object.keys(Ee).reduce((e,t)=>e+Math.max(0,Ee[t].max-f(t)),0)}function je(){return 5+5*f(`missiles`)}function Me(){return f(`aegis`)>=2?5:8}var Ne=`#ff3b3b`,Pe=`#a64dff`,Fe=`#ff5cc8`;function Ie(){return([0,6,8,10][f(`laser`)]??6)*30}function Le(){let e=f(`laser`);return e>=3?Fe:e>=2?Pe:Ne}function Re(){let e=Object.keys(Ee).filter(e=>f(e)<Ee[e].max);if(!e.length)d.score+=1e3,A(d.W/2,d.H*.4,`FULLY UPGRADED  +1000`,`#ffd24d`,22,1.8);else{for(let t=e.length-1;t>0;t--){let n=h(0,t);[e[t],e[n]]=[e[n],e[t]]}d.choices=e.slice(0,3),d.upgradeSel=ye()?0:-1,d.state=`upgrade`,I.upgradeOpen()}}function ze(e){let t=d.choices[e];if(!t)return;let n=(d.owned[t]||0)+1;d.owned[t]=n;let r=Ee[t];r.apply&&r.apply(n),I.upgradePick(),A(d.player.x,d.player.y-46,r.name+`!`,r.color,18,1.5),O(d.player.x,d.player.y,r.color,24,300,3.5,.6),d.choices=[],d.cardRects=[],d.upgradeSel=-1,d.state=`playing`,d.player.invuln=Math.max(d.player.invuln,1.2),d.pendingUnlocks>0&&Ae()>0&&(d.pendingUnlocks--,Re())}var Be={TRIPLE:{c:`#ffd24d`,label:`T`,name:`TRIPLE SHOT`},RAPID:{c:`#ff6b6b`,label:`R`,name:`RAPID FIRE`},SHIELD:{c:`#4dc4ff`,label:`S`,name:`SHIELD`},MISSILE:{c:`#ff9d2d`,label:`M`,name:`MISSILE AMMO`},HEALTH:{c:`#5cff8f`,label:`H`,name:`+1 HULL`}};function Ve(e,t){if(Math.random()>.13)return;let n=Math.random(),r=n<.24?`TRIPLE`:n<.48?`RAPID`:n<.66?`SHIELD`:n<.88?`MISSILE`:`HEALTH`;r===`HEALTH`&&d.player.hp>=d.player.maxHp&&(r=`MISSILE`),d.powerups.push({x:e,y:t,type:r,life:11,phase:m(0,p),dead:!1})}function He(e){let t=d.player;e===`TRIPLE`?t.triple=10:e===`RAPID`?t.rapid=10:e===`SHIELD`?(t.shield=!0,t.shieldTimer=0):e===`MISSILE`?t.missiles=Math.min(je(),t.missiles+5):e===`HEALTH`&&(t.hp=Math.min(t.maxHp,t.hp+1))}var Ue=new Map;function We(e){return Math.max(0,Math.floor((e-1)/10))}function Ge(e){return{from:e*10+1,to:(e+1)*10}}function Ke(e){let t=We(e),n=t+1;return e>=Ge(n).from-3?n:t}function qe(e){return Ue.get(e)??null}function Je(e){Ue.set(e.set,e)}function Ye(e){let t=We(e)+1;return e<Ge(t).from-3||Ue.has(t)?null:t}function Xe(){return[...Ue.values()].sort((e,t)=>e.set-t.set)}function Ze(e){let t=Ue.get(e);if(!t)return``;let n=Ge(e);return[`THEME for waves ${n.from}-${n.to}: ${t.title}. ${t.description}`,`Look: ${t.look}. Play: ${t.play}.`,`Every design in this set must fit the theme in name, description, silhouette and behavior.`].join(`
`)}function B(e,t,n,r,i,a=`left`,o=0){x.font=`bold `+r+`px Consolas, "Courier New", monospace`,x.textAlign=a,x.textBaseline=`alphabetic`,o&&(x.shadowColor=i,x.shadowBlur=o),x.fillStyle=i,x.fillText(e,t,n),x.shadowBlur=0}function Qe(e,t){let n=e.split(` `),r=[],i=``;for(let e of n){let n=i?i+` `+e:e;x.measureText(n).width>t&&i?(r.push(i),i=e):i=n}return i&&r.push(i),r}function $e(){let e=Object.keys(Ee).filter(e=>d.owned[e]);if(!e.length)return;let t=20,n=d.H-58;B(`ARSENAL`,t,n-6,10,`rgba(160,200,255,0.55)`);for(let r of e){let e=Ee[r],i=d.owned[r]??0;x.font=`bold 14px Consolas, "Courier New", monospace`,x.textAlign=`left`,x.textBaseline=`alphabetic`,x.shadowColor=e.color,x.shadowBlur=6,x.fillStyle=e.color,x.fillText(e.glyph,t,n+8),x.shadowBlur=0;let a=x.measureText(e.glyph).width;if(i>1&&(x.fillStyle=`rgba(234,246,255,0.75)`,x.font=`bold 9px Consolas, "Courier New", monospace`,x.fillText(`x`+i,t+a+1,n+8),a+=x.measureText(`x`+i).width),t+=a+12,t>d.W-120)break}}function et(){B(`SCORE`,20,32,14,`rgba(160,200,255,0.75)`),B(d.score.toLocaleString(),20,62,28,`#eaf6ff`,`left`,8),B(`BEST `+d.high.toLocaleString(),20,84,13,`rgba(160,200,255,0.55)`),B(`WAVE `+Math.max(1,d.wave),d.W/2,34,18,`rgba(234,246,255,0.9)`,`center`,8);let e=qe(We(Math.max(1,d.wave)));if(e&&B(e.title.toUpperCase(),d.W/2,52,11,`rgba(160,200,255,0.7)`,`center`),Ae()>0){let e=ke(),t=Oe(),n=g((d.score-e)/(t-e),0,1),r=d.W/2-100;x.fillStyle=`rgba(140,240,255,0.15)`,x.fillRect(r,42,200,4);let i=n>.8;x.fillStyle=i?Math.sin(d.time*10)>0?`#ffd24d`:`#19e6ff`:`rgba(140,240,255,0.8)`,x.fillRect(r,42,200*n,4),i?B(`UPGRADE IMMINENT`,d.W/2,60,10,`#ffd24d`,`center`,6):B(`NEXT UPGRADE `+Math.floor(n*100)+`%`,d.W/2,60,10,`rgba(160,200,255,0.6)`,`center`),d.pendingUnlocks>0&&B(`UNLOCKS QUEUED: `+d.pendingUnlocks+` — CHOOSE AT NEXT WAVE`,d.W/2,74,10,`#ffd24d`,`center`,6)}else B(`ALL UPGRADES MAXED`,d.W/2,60,10,`rgba(160,200,255,0.45)`,`center`);if(d.multiplier>1){B(`x`+d.multiplier,d.W-20,44,30,`#ffd24d`,`right`,12);let e=g(d.comboTimer/2.5,0,1);x.fillStyle=`rgba(255,210,77,0.25)`,x.fillRect(d.W-20-90,52,90,4),x.fillStyle=`#ffd24d`,x.fillRect(d.W-20-90*e,52,90*e,4)}let t=d.H-26;B(`HULL`,20,t-16,12,`rgba(160,200,255,0.7)`);for(let e=0;e<d.player.maxHp;e++){let n=20+e*32;e<d.player.hp?(x.fillStyle=`#19e6ff`,x.shadowColor=`#19e6ff`,x.shadowBlur=8,x.fillRect(n,t-8,26,10),x.shadowBlur=0):(x.strokeStyle=`rgba(25,230,255,0.35)`,x.lineWidth=1.5,x.strokeRect(n,t-8,26,10))}let n=[];d.player.triple>0&&n.push([`T`,d.player.triple.toFixed(1)+`s`,Be.TRIPLE.c]),d.player.rapid>0&&n.push([`R`,d.player.rapid.toFixed(1)+`s`,Be.RAPID.c]),d.player.shield&&n.push([`S`,`ON`,Be.SHIELD.c]),d.player.missiles>0&&n.push([`M`,`x`+d.player.missiles,Be.MISSILE.c]),f(`dash`)&&n.push([`»`,d.dashCd<=0?`RDY`:d.dashCd.toFixed(1),`#19e6ff`]),n.forEach((e,n)=>{B(e[0]+`  `+e[1],d.W-20,t-16-n*22,16,e[2],`right`,8)}),$e()}function tt(){let e=d.waveBanner;e&&(x.globalAlpha=g(Math.min((e.maxLife-e.life)*4,e.life*2),0,1),B(e.text,d.W/2,d.H*.32,46,`#eaf6ff`,`center`,22),x.globalAlpha=1)}function nt(){let e=Se();if(document.body.classList.contains(`pad-aim`)!==e&&document.body.classList.toggle(`pad-aim`,e),!e)return;x.save(),x.strokeStyle=`rgba(140,240,255,0.9)`,x.shadowColor=`#8ef7ff`,x.shadowBlur=8,x.lineWidth=1.5;let t=9+d.reticleKick;x.beginPath(),x.arc(d.mouse.x,d.mouse.y,t,0,p),x.stroke(),x.beginPath();for(let e of[[1,0],[-1,0],[0,1],[0,-1]])x.moveTo(d.mouse.x+e[0]*(t+2),d.mouse.y+e[1]*(t+2)),x.lineTo(d.mouse.x+e[0]*(t+7),d.mouse.y+e[1]*(t+7));x.stroke(),x.restore()}var rt=0,it=0,at=0,ot=0,st=[],ct=[],lt=60,ut=12;function V(e,t,n=!1){st.push({t:d.time,ok:e,msg:t}),st.length>lt&&st.shift(),at=0;for(let r of ft)r({ok:e,msg:t,quiet:n})}function dt(e,t,n,r,i){ct.push({t:d.time,name:e,description:t,code:n,outcome:r,ok:i}),ct.length>ut&&ct.shift(),ot=0;for(let n of mt)n({name:e,description:t})}var ft=new Set;function pt(e){return ft.add(e),()=>void ft.delete(e)}var mt=new Set;function ht(e){return mt.add(e),()=>void mt.delete(e)}var gt=new Set;function _t(e){return gt.add(e),()=>void gt.delete(e)}function vt(e,t,n=0){for(let r of gt)r(e,t,n)}var yt=new Set;function bt(e){return yt.add(e),()=>void yt.delete(e)}function xt(e){for(let t of yt)t(e)}function St(){d.state===`debug`?d.state=d.debugReturn:(d.state===`playing`||d.state===`paused`)&&(d.debugReturn=d.state,d.state=`debug`)}function Ct(){d.state===`debug`&&(d.state=d.debugReturn)}var wt=0;function Tt(){return Object.keys(Ee).map(e=>({id:e,def:Ee[e]}))}function Et(e){let t=Tt()[it];if(!t)return;let n=f(t.id);if(e>0&&n<t.def.max){let e=n+1;d.owned[t.id]=e,t.def.apply?.(e),t.id===`secondwind`&&(d.secondWindUsed=!1)}else e<0&&n>0&&(d.owned[t.id]=n-1,t.id===`hull`?(d.player.maxHp=Math.max(1,d.player.maxHp-1),d.player.hp=Math.min(d.player.hp,d.player.maxHp)):t.id===`missiles`&&(d.player.missiles=Math.min(d.player.missiles,je())))}function Dt(){return Math.max(1,Math.floor((d.H-130)/30))}var Ot=`bold 12px Consolas, "Courier New", monospace`;function kt(e,t){return x.font=Ot,Qe(e,t)}function At(e,t){if(x.font=Ot,x.measureText(e).width<=t)return e;let n=e;for(;n.length>1&&x.measureText(n+`…`).width>t;)n=n.slice(0,-1);return n+`…`}var jt=`rgba(210,230,255,0.85)`;function Mt(){let e=[];st.length||e.push({txt:`(no llm events yet — press G during a run)`,color:`rgba(160,200,255,0.5)`});for(let t=st.length-1;t>=0;t--){let n=st[t],r=n.ok===null?`·`:n.ok?`OK `:`ERR`,i=n.ok===null?jt:n.ok?`#5cff8f`:`#ff5cf4`;for(let t of kt(`[${n.t.toFixed(0).padStart(4,` `)}s] ${r}  ${n.msg}`,d.W-60))e.push({txt:t,color:i})}return e}function Nt(){let e=[];ct.length||e.push({txt:`(nothing written yet — press G during a run)`,color:`rgba(160,200,255,0.5)`});for(let t=ct.length-1;t>=0;t--){let n=ct[t];e.push({txt:`── ${n.name} · ${n.ok?`accepted`:`REJECTED`} · ${n.outcome} · t=${n.t.toFixed(0)}s`,color:n.ok?`#19e6ff`:`#ff5cf4`}),n.description&&e.push({txt:At(`   "`+n.description+`"`,d.W-60),color:`rgba(255,210,77,0.85)`});for(let t of n.code.split(`
`))e.push({txt:At(`   `+t,d.W-60),color:jt});e.push({txt:``,color:jt})}return e}function Pt(){return rt===1?Mt():Nt()}function Ft(e){let t=Math.max(0,Pt().length-It());rt===1?at=g(at+e,0,t):ot=g(ot+e,0,t)}function It(){return Math.max(1,Math.floor((d.H-130)/16))}function Lt(e){let t=e.code;if(t===`Backquote`||t===`Escape`){Ct();return}if(t===`Digit1`){rt=0;return}if(t===`Digit2`){rt=1;return}if(t===`Digit3`){rt=2;return}if(t===`Tab`){rt=(rt+1)%3;return}let n=t===`ArrowUp`||t===`KeyW`,r=t===`ArrowDown`||t===`KeyS`;if(rt===0){let e=Tt().length;n?it=g(it-1,0,e-1):r?it=g(it+1,0,e-1):t===`ArrowLeft`||t===`Minus`?Et(-1):(t===`ArrowRight`||t===`Equal`)&&Et(1)}else n?Ft(-1):r?Ft(1):t===`PageUp`?Ft(-It()):t===`PageDown`&&Ft(It())}function Rt(e){let t=e>0?2:-2;if(rt===0){let e=Math.max(0,Tt().length-Dt());wt=g(wt+t,0,e)}else Ft(t)}function zt(){x.fillStyle=`rgba(2,4,12,0.82)`,x.fillRect(0,0,d.W,d.H),B(`DEBUG`,20,36,22,`#eaf6ff`,`left`,10);let e=[[`1 UNLOCKS`,rt===0],[`2 EVENTS (${st.length})`,rt===1],[`3 LLM CODE (${ct.length})`,rt===2]],t=130;for(let[n,r]of e)B(n,t,33,14,r?`#19e6ff`:`rgba(160,200,255,0.45)`,`left`,r?8:0),t+=170;let n=It();if(rt===0){let e=Tt(),t=Dt();wt=g(wt,0,Math.max(0,e.length-t)),it<wt&&(wt=it),it>=wt+t&&(wt=it-t+1);for(let n=wt;n<e.length&&n<wt+t;n++){let t=e[n],r=98+(n-wt)*30,i=f(t.id),a=n===it,o=i>=t.def.max;a&&(x.fillStyle=`rgba(25,230,255,0.08)`,x.fillRect(20,r-20,d.W-40,30)),B(t.def.glyph,40,r,14,t.def.color,`left`,a?6:0),B(t.def.name,76,r,14,a?`#eaf6ff`:t.def.color,`left`),B(o?i+` / `+t.def.max+`  MAXED`:i+` / `+t.def.max,390,r,14,o?`rgba(160,200,255,0.45)`:`#eaf6ff`,`left`),a&&B(`< >`,560,r,14,`rgba(160,200,255,0.7)`,`left`)}}else{let e=Pt(),t=Math.max(0,e.length-n),r=g(rt===1?at:ot,0,t);rt===1?at=r:ot=r;for(let t=0;t<n&&r+t<e.length;t++){let n=e[r+t];B(n.txt,24,90+t*16,12,n.color)}r>0&&B(`▲ more`,d.W-90,78,10,`rgba(160,200,255,0.6)`),r<t&&B(`▼ more`,d.W-90,d.H-50,10,`rgba(160,200,255,0.6)`)}B(rt===0?`↑/↓ SELECT · ←/→ RANK · 1/2/3 OR TAB SECTION · ~ CLOSE`:`↑/↓ SCROLL · PGUP/PGDN JUMP · 1/2/3 OR TAB SECTION · ~ CLOSE`,d.W/2,d.H-22,11,`rgba(160,200,255,0.6)`,`center`)}var Bt=.7,Vt=12,Ht=[];try{localStorage.removeItem(`neonvoid_llm_enemies_v2`)}catch{}function H(){return Ht}function Ut(e){let t=e.def.enemyClass;return t===`boss`?1:t===`large`?2:3}function Wt(e){return e.samples>=Ut(e)}function Gt(e,t){let n=Ht.find(t=>t.def.name===e);n&&(n.fingerprint=t)}function Kt(e){let t=Ht.findIndex(t=>t.def.name===e.name);if(t>=0){let e=Ht[t];e.spawnCount+=1,e.lastSpawnAt=d.time,e.success=!0}else Ht.push({def:e,success:!0,ageSeconds:0,reason:``,fireTimeTotal:0,spawnCount:1,lastSpawnAt:d.time,createdAt:d.time,fingerprint:null,aliveTotal:0,evasiveTotal:0,samples:0,benched:!1})}function qt(e,t){let n=Ht.findIndex(t=>t.def.name===e);if(n<0)return;let r=Ht[n];r.success=t.success,r.ageSeconds=t.ageSeconds,r.reason=t.reason,r.fireTimeTotal+=t.fireTime,r.aliveTotal+=t.ageSeconds,r.evasiveTotal+=t.evasiveTime,r.samples+=1,!r.benched&&r.aliveTotal>=Vt&&r.evasiveTotal/r.aliveTotal>=Bt&&(r.benched=!0,V(!1,`${r.def.name}: benched — ${Math.round(100*r.evasiveTotal/r.aliveTotal)}% of its time was spent on the walls or fleeing; it will not spawn on its own again (still a valid part)`,!0))}var Jt=`
'use strict';
let updateFn = null;
// Brain code runs in this same global, so it could call postMessage and
// hand the page a forged sim result. The real replies go through this
// reference captured before any brain loads, and carry a nonce the page
// sent before any brain loaded and keeps checking.
const post = self.postMessage.bind(self);
let nonce = null;

// The api object handed to update(): every verb records a command; the
// main thread applies them (with cooldowns and budgets) after the tick.
function makeApi(cmds, state) {
  // angle from this body (or a point) to the player; lead > 0 aims ahead
  // using the player's velocity and a bullet speed of lead px/s
  function aimAtPlayer(lead, fromX, fromY) {
    const fx = Number.isFinite(fromX) ? +fromX : state.x;
    const fy = Number.isFinite(fromY) ? +fromY : state.y;
    let tx = state.player.x, ty = state.player.y;
    if (Number.isFinite(lead) && lead > 0) {
      for (let i = 0; i < 2; i++) {
        const t = Math.hypot(tx - fx, ty - fy) / Math.max(60, +lead);
        tx = state.player.x + state.player.vx * t;
        ty = state.player.y + state.player.vy * t;
      }
    }
    return Math.atan2(ty - fy, tx - fx);
  }
  return {
    aimAtPlayer: aimAtPlayer,
    shootAtPlayer: function (offset, speed) {
      cmds.push({ c: 'shoot', angle: aimAtPlayer(0) + (Number.isFinite(offset) ? +offset : 0), speed: speed == null ? undefined : +speed });
    },
    acc: function (ax, ay) {
      if (Number.isFinite(ax) && Number.isFinite(ay)) cmds.push({ c: 'acc', ax: +ax, ay: +ay });
    },
    vel: function (vx, vy) {
      if (Number.isFinite(vx) && Number.isFinite(vy)) cmds.push({ c: 'vel', vx: +vx, vy: +vy });
    },
    shoot: function (angle, speed) {
      if (Number.isFinite(angle)) cmds.push({ c: 'shoot', angle: +angle, speed: speed == null ? undefined : +speed });
    },
    shootFrom: function (idx, angle, speed) {
      if (Number.isFinite(idx) && Number.isFinite(angle)) cmds.push({ c: 'shootFrom', idx: +idx, angle: +angle, speed: speed == null ? undefined : +speed });
    },
    dash: function (angle, power) {
      if (Number.isFinite(angle)) cmds.push({ c: 'dash', angle: +angle, power: Number.isFinite(power) ? +power : 1 });
    },
    blink: function (x, y) {
      if (Number.isFinite(x) && Number.isFinite(y)) cmds.push({ c: 'blink', x: +x, y: +y });
    },
    shield: function (seconds) {
      cmds.push({ c: 'shield', seconds: Number.isFinite(seconds) ? +seconds : 1 });
    },
    spawn: function (name) {
      cmds.push({ c: 'spawn', name: typeof name === 'string' ? name : '' });
    },
    shootHeavy: function (angle, speed) {
      if (Number.isFinite(angle)) cmds.push({ c: 'shootHeavy', angle: +angle, speed: speed == null ? undefined : +speed });
    },
    burst: function (angle, count, speed) {
      if (Number.isFinite(angle)) cmds.push({ c: 'burst', angle: +angle, count: Number.isFinite(count) ? +count : 4, speed: speed == null ? undefined : +speed });
    },
    charge: function (seconds) {
      cmds.push({ c: 'charge', seconds: Number.isFinite(seconds) ? +seconds : 1 });
    },
    setFireRate: function (seconds) {
      if (Number.isFinite(seconds)) cmds.push({ c: 'fireRate', seconds: +seconds });
    }
  };
}

let fstRunner = null;

function loadFst(fstUrl, spec) {
  if (!fstRunner) {
    self.__enemyBrain = undefined;
    importScripts(fstUrl);
    const b = self.__enemyBrain;
    if (!b || typeof b.runFst !== 'function') throw new Error('fst runtime did not export runFst');
    fstRunner = b.runFst;
  }
  return fstRunner(spec);
}

function loadBundled(url) {
  // bundled roster brains arrive as a build-time IIFE blob that assigns
  // __enemyBrain on the worker global (esbuild globalName); cleared first
  // so a bundle that fails to assign cannot inherit the previous sim's brain
  self.__enemyBrain = undefined;
  importScripts(url);
  const b = self.__enemyBrain;
  const fn = b && typeof b.update === 'function' ? b.update : null;
  if (!fn) throw new Error('bundled brain did not export an update function');
  return fn;
}

self.onmessage = function (e) {
  const msg = e.data;
  try {
    if (msg.type === 'nonce') {
      if (nonce === null) nonce = msg.nonce;
      return;
    }
    if (msg.type === 'init-fst') {
      updateFn = loadFst(msg.fstUrl, msg.spec);
      self.postMessage({ type: 'ready' });
      return;
    }
    if (msg.type === 'init-bundled') {
      updateFn = loadBundled(msg.url);
      self.postMessage({ type: 'ready' });
      return;
    }
    if (msg.type === 'tick') {
      if (!updateFn) return;
      const cmds = [];
      updateFn(msg.state, makeApi(cmds, msg.state));
      self.postMessage({ type: 'ok', cmds: cmds });
      return;
    }
    if (msg.type === 'sim-fst' || msg.type === 'sim-bundled') {
      const fn = msg.type === 'sim-fst' ? loadFst(msg.fstUrl, msg.spec) : loadBundled(msg.url);
      const res = runSimulation(fn, msg.speed || 120, msg.steps || 30, msg.parts || []);
      res.type = 'simResult';
      res.nonce = nonce;
      post(res);
      return;
    }
  } catch (err) {
    post({ type: 'fatal', nonce: nonce, error: String((err && err.stack) || err) });
  }
};

// Dry run: the brain chases a scripted target for ~6 s in a synthetic arena
// with bullets flying past and two allies nearby, so dodge/escort logic is
// exercised too. Returns a movement fingerprint (see fingerprint fields).
function runSimulation(simFn, speed, steps, parts) {
  const arena = { w: 1280, h: 800 };
  // the body starts near the left edge, like a real spawn: a design that
  // heads for the middle first (center, lurk) must actually travel
  let sx = arena.w * 0.08, sy = arena.h * 0.55;
  let svx = 0, svy = 0, dvx = 0, dvy = 0;
  const startX = sx, startY = sy;
  let pathLen = 0, shots = 0, t = 0;
  const abilities = { dash: 0, blink: 0, shield: 0, spawn: 0 };
  const dt = 1 / 15;
  let distSum = 0, turnSum = 0, lastHeading = null, spread = 0, aimSum = 0, aimN = 0;
  const used = { shoot: false, shootFrom: {}, dash: false, blink: false, shield: false, spawn: false };
  let canDash = true, canBlink = true, canShield = true, canSpawn = true;
  // api.charge in the dry run: progress runs to 1, and any fire or ability spends it
  let chargeStart = -1, chargeSecs = 1, charged = false;
  function chargeNow() {
    if (chargeStart < 0) return 0;
    if (charged) return 1;
    return Math.min(1, (t - chargeStart) / chargeSecs);
  }
  function spendCharge() { chargeStart = -1; charged = false; }
  for (let i = 0; i < steps; i++) {
    t += dt;
    // the target wanders at ~80 px/s — slower than any enemy, so range-
    // holding, orbiting and strafing styles actually show up in the path
    let tx = arena.w * 0.5 + Math.cos(t * 0.35) * 220;
    let ty = arena.h * 0.5 + Math.sin(t * 0.6) * 150;
    const pvx = -Math.sin(t * 0.35) * 77, pvy = Math.cos(t * 0.6) * 90;
    // in the middle third the target swings out to the body's spawn point,
    // so an ambusher that waits for dist<N gets its moment
    if (i >= steps / 3 && i < (2 * steps) / 3) {
      const k = Math.sin(((i - steps / 3) / (steps / 3)) * Math.PI);
      tx += (startX + 140 - tx) * k;
      ty += (startY - ty) * k;
    }
    // three bullets streaming from the target toward the brain
    const threats = [];
    for (let k = 0; k < 3; k++) {
      const f = ((t * 2 + k / 3) % 1);
      threats.push({
        x: tx + (sx - tx) * f, y: ty + (sy - ty) * f,
        vx: (sx - tx) * 2, vy: (sy - ty) * 2
      });
    }
    const allies = [
      { x: sx + 60, y: sy - 40, vx: svx, vy: svy, name: 'CHASER', r: 13 },
      { x: sx - 70, y: sy + 30, vx: svx, vy: svy, name: 'SHOOTER', r: 15 }
    ];
    const state = {
      x: sx, y: sy, vx: svx, vy: svy, hp: 3, maxHp: 3,
      age: t, time: t, wave: 5, canShoot: i % 2 === 0,
      player: { x: tx, y: ty, vx: pvx, vy: pvy, hp: 4, maxHp: 5, alive: true },
      // the player's facing runs through three phases so watch-dependent
      // brains (freeze when watched, attack from behind) get both cases:
      // first third looking straight at the brain, second third looking
      // away from it, last third along its own heading
      playerAngle: i < steps / 3
        ? Math.atan2(sy - ty, sx - tx)
        : i < (2 * steps) / 3
          ? Math.atan2(ty - sy, tx - sx)
          : Math.atan2(pvy, pvx),
      arena: arena,
      threats: threats,
      name: 'SELF',
      allies: allies,
      nearby: allies.length,
      kin: 0,
      // a synthetic hit now and then (from tick 20 on, every ~25 ticks) so
      // hit-driven logic runs — never on the first tick
      hitsTaken: i >= 20 && (i - 20) % 25 === 0 ? 1 : 0,
      canDash: canDash, canBlink: canBlink, canShield: canShield, canSpawn: canSpawn,
      charge: chargeNow(),
      parts: parts,
      stats: { dps: 6, kills: 10 }, avgSpawnHp: 2, upgradeCount: 3
    };
    const cmds = [];
    const api = makeApi(cmds, state);
    simFn(state, api);
    for (let c = 0; c < cmds.length; c++) {
      const cmd = cmds[c];
      if (cmd.c === 'acc') {
        svx += Math.max(-1, Math.min(1, cmd.ax)) * 900 * dt;
        svy += Math.max(-1, Math.min(1, cmd.ay)) * 900 * dt;
      } else if (cmd.c === 'vel') {
        const m = Math.min(1, speed / (Math.hypot(cmd.vx, cmd.vy) || 1));
        svx = cmd.vx * m;
        svy = cmd.vy * m;
      } else if (cmd.c === 'shoot' || cmd.c === 'shootFrom' || cmd.c === 'shootHeavy' || cmd.c === 'burst') {
        if (cmd.c === 'shootFrom') {
          const pv = parts[cmd.idx];
          used.shootFrom[pv ? pv.ref : ''] = true;
        } else used.shoot = true;
        if (state.canShoot) {
          shots += cmd.c === 'burst' ? Math.max(1, Math.min(8, Math.round(cmd.count))) : 1;
          // how well the shot points at the target (1 = dead on, -1 = away)
          aimSum += Math.cos(cmd.angle - Math.atan2(ty - sy, tx - sx));
          aimN++;
          spendCharge();
        }
      } else if (cmd.c === 'charge') {
        if (chargeStart < 0) { chargeStart = t; chargeSecs = Math.max(0.4, Math.min(3, cmd.seconds)); }
      } else if (cmd.c === 'dash') {
        used.dash = true;
        if (canDash) {
          spendCharge();
          canDash = false;
          abilities.dash++;
          const pw = Math.max(0.2, Math.min(1, cmd.power));
          dvx += Math.cos(cmd.angle) * 520 * pw;
          dvy += Math.sin(cmd.angle) * 520 * pw;
        }
      } else if (cmd.c === 'blink') {
        used.blink = true;
        if (canBlink) {
          spendCharge();
          canBlink = false;
          abilities.blink++;
          const bx = Math.max(16, Math.min(arena.w - 16, cmd.x));
          const by = Math.max(16, Math.min(arena.h - 16, cmd.y));
          pathLen += Math.hypot(bx - sx, by - sy);
          sx = bx; sy = by;
        }
      } else if (cmd.c === 'shield') {
        used.shield = true;
        if (canShield) { canShield = false; abilities.shield++; spendCharge(); }
      } else if (cmd.c === 'spawn') {
        used.spawn = true;
        if (canSpawn) { canSpawn = false; abilities.spawn++; spendCharge(); }
      }
    }
    if (chargeStart >= 0 && !charged && t - chargeStart >= chargeSecs) charged = true;
    // cooldowns come back once so a design can show it uses them twice
    if (i === 20) { canDash = true; canBlink = true; canShield = true; canSpawn = true; }
    const damp = Math.exp(-0.6 * dt);
    svx *= damp; svy *= damp;
    const sp = Math.hypot(svx, svy);
    if (sp > speed) { svx *= speed / sp; svy *= speed / sp; }
    const dd = Math.exp(-3.5 * dt);
    dvx *= dd; dvy *= dd;
    const ox = sx, oy = sy;
    sx += (svx + dvx) * dt; sy += (svy + dvy) * dt;
    if ((sx < 16 && svx < 0) || (sx > arena.w - 16 && svx > 0)) svx *= -0.6;
    if ((sy < 16 && svy < 0) || (sy > arena.h - 16 && svy > 0)) svy *= -0.6;
    sx = Math.max(16, Math.min(arena.w - 16, sx));
    sy = Math.max(16, Math.min(arena.h - 16, sy));
    const step = Math.hypot(sx - ox, sy - oy);
    pathLen += step;
    spread = Math.max(spread, Math.hypot(sx - startX, sy - startY));
    distSum += Math.hypot(tx - sx, ty - sy);
    if (step > 0.5) {
      const heading = Math.atan2(sy - oy, sx - ox);
      if (lastHeading !== null) {
        const dh = Math.abs(heading - lastHeading) % (Math.PI * 2);
        turnSum += dh > Math.PI ? Math.PI * 2 - dh : dh;
      }
      lastHeading = heading;
    }
  }
  return {
    type: 'simResult',
    moved: Math.hypot(sx - startX, sy - startY),
    pathLen: pathLen,
    spread: spread,
    shots: shots,
    aimAlign: aimN ? aimSum / aimN : 0,
    // program brains expose which states they sat in (see /lib/fst.js)
    stateTrace: simFn.trace ? { time: simFn.trace.time, path: simFn.trace.path, moves: simFn.moves || {} } : null,
    used: { shoot: used.shoot, shootFrom: Object.keys(used.shootFrom), dash: used.dash, blink: used.blink, shield: used.shield, spawn: used.spawn },
    abilities: abilities,
    // fingerprint: how the design moves, independent of where it started
    fingerprint: {
      straightness: pathLen > 0 ? Math.hypot(sx - startX, sy - startY) / pathLen : 0,
      meanDist: distSum / steps,
      turning: turnSum / steps,
      shots: shots,
      abilities: abilities.dash + abilities.blink + abilities.shield + abilities.spawn
    }
  };
}
`,Yt=`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/lib/fst.js
  var fst_exports = {};
  __export(fst_exports, {
    FST_ACTIONS: () => FST_ACTIONS,
    FST_FIRES: () => FST_FIRES,
    FST_MOVES: () => FST_MOVES,
    FST_WHEN: () => FST_WHEN,
    runFst: () => runFst
  });

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function flee(s, tx, ty) {
    const v = seek(s, tx, ty);
    return { x: -v.x, y: -v.y };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function orbit(s, radius, dir = 1, gain = 1.5) {
    const v = toPlayer(s);
    const d = dist(s);
    const radial = (d - radius) / Math.max(40, radius) * gain;
    return { x: v.x * radial - v.y * dir, y: v.y * radial + v.x * dir };
  }
  function holdBand(s, min, max) {
    const d = dist(s);
    const v = toPlayer(s);
    const k = d > max ? 1 : d < min ? -1 : 0;
    return { x: v.x * k, y: v.y * k };
  }
  function strafe(s, dir = 1) {
    const v = toPlayer(s);
    return { x: -v.y * dir, y: v.x * dir };
  }
  function dodge(s, radius = 90, weight = 1.5) {
    let x = 0, y = 0;
    for (let i = 0; i < s.threats.length; i++) {
      const t = s.threats[i];
      const ox = s.x - t.x, oy = s.y - t.y;
      const d = Math.hypot(ox, oy) || 1;
      if (d < radius) {
        const w = (1 - d / radius) * weight;
        x += ox / d * w;
        y += oy / d * w;
      }
    }
    return { x, y };
  }
  function wander(s, seed = 0, rate = 0.7) {
    const a = seed + Math.sin(s.time * rate + seed) * 2.5 + s.time * 0.3;
    return { x: Math.cos(a), y: Math.sin(a) };
  }
  function stayInArena(s, margin = 60) {
    let x = 0, y = 0;
    if (s.x < margin) x += 1 - s.x / margin;
    if (s.x > s.arena.w - margin) x -= 1 - (s.arena.w - s.x) / margin;
    if (s.y < margin) y += 1 - s.y / margin;
    if (s.y > s.arena.h - margin) y -= 1 - (s.arena.h - s.y) / margin;
    return { x, y };
  }
  function toCenter(s) {
    return seek(s, s.arena.w / 2, s.arena.h / 2);
  }
  function nearCenter(s) {
    return Math.hypot(s.x - s.arena.w / 2, s.y - s.arena.h / 2) < 0.28 * Math.min(s.arena.w, s.arena.h);
  }
  function intercept(s, speed) {
    const d = dist(s);
    const t = Math.min(1.5, d / Math.max(40, speed));
    return seek(s, s.player.x + s.player.vx * t, s.player.y + s.player.vy * t);
  }
  function flock(s, spacing = 48, allies = s.allies) {
    let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0, n = 0;
    for (let i = 0; i < allies.length; i++) {
      const a = allies[i];
      const ox = s.x - a.x, oy = s.y - a.y;
      const d = Math.hypot(ox, oy) || 1;
      n++;
      if (d < spacing) {
        const w = 1 - d / spacing;
        sx += ox / d * w;
        sy += oy / d * w;
      }
      const sp = Math.hypot(a.vx, a.vy);
      if (sp > 1) {
        ax += a.vx / sp;
        ay += a.vy / sp;
      }
      cx += a.x;
      cy += a.y;
    }
    if (!n) return { x: 0, y: 0 };
    const wall = stayInArena(s, 90);
    const x = sx * 1.6 + ax / n * 1 + seek(s, cx / n, cy / n).x * 0.8 + wall.x * 1.5;
    const y = sy * 1.6 + ay / n * 1 + seek(s, cx / n, cy / n).y * 0.8 + wall.y * 1.5;
    const m = Math.hypot(x, y);
    return m > 1 ? { x: x / m, y: y / m } : { x, y };
  }
  function kin(s) {
    return s.allies.filter((a) => a.name === s.name);
  }
  function escort(s, side = 1, gap = 46) {
    const a = s.allies[0];
    if (!a) return { x: 0, y: 0 };
    const sp = Math.hypot(a.vx, a.vy);
    const hx = sp > 1 ? a.vx / sp : 1, hy = sp > 1 ? a.vy / sp : 0;
    return seek(s, a.x - hy * gap * side, a.y + hx * gap * side);
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/lib/patterns.js
  var TAU = Math.PI * 2;
  function cone(base, count, spread = 0.7) {
    const out = [];
    for (let i = 0; i < count; i++) {
      const t = count === 1 ? 0 : i / (count - 1) - 0.5;
      out.push(base + t * spread);
    }
    return out;
  }
  function ring(count, base = 0) {
    const out = [];
    for (let i = 0; i < count; i++) out.push(base + i * TAU / count);
    return out;
  }

  // src/ai/lib/aim.js
  function spiral(s, rate = 4, offset = 0) {
    return s.time * rate + offset;
  }
  function fireFrom(api, i, angles, speed) {
    for (let k = 0; k < angles.length; k++) api.shootFrom(i, angles[k], speed);
  }
  function turrets(s) {
    const out = [];
    for (let i = 0; i < s.parts.length; i++) {
      const p = s.parts[i];
      if (p.sides === 4 && p.fires !== false) out.push(p.i);
    }
    return out;
  }

  // src/ai/lib/fst.js
  var TAU2 = Math.PI * 2;
  function parseWhen(when) {
    const w = String(when).trim();
    let m;
    if (w.includes("||") || w.includes("&&")) {
      const any = w.includes("||");
      const tests = w.split(any ? /\\s*\\|\\|\\s*/ : /\\s*&&\\s*/).map((p) => parseWhen(p));
      if (tests.some((t) => !t)) return null;
      return any ? (s, ctx) => tests.some((t) => t(s, ctx)) : (s, ctx) => tests.every((t) => t(s, ctx));
    }
    if (m = /^(?:!|not\\s+)\\s*(.+)$/i.exec(w)) {
      const inner = parseWhen(m[1].trim());
      return inner ? (s, ctx) => !inner(s, ctx) : null;
    }
    if (m = /^(dist|hp|playerHp|allies|kin|wave)\\s*(<=|>=|<|>|==|=)\\s*(\\d+(?:\\.\\d+)?)$/i.exec(w)) {
      const key = m[1].toLowerCase();
      const op = m[2];
      const n = +m[3];
      const read = SENSES[key];
      const cmp = op === "<" ? (v) => v < n : op === ">" ? (v) => v > n : op === "<=" ? (v) => v <= n : op === ">=" ? (v) => v >= n : (v) => v === n;
      return (s) => cmp(read(s, n));
    }
    if (m = /^after\\s*:\\s*(\\d+(?:\\.\\d+)?)$/.exec(w)) {
      const t = +m[1];
      return (s, ctx) => s.time - ctx.enteredAt >= t;
    }
    if (m = /^chance\\s*:\\s*(\\d+(?:\\.\\d+)?)$/.exec(w)) {
      const p = +m[1];
      return () => Math.random() < p;
    }
    switch (w) {
      case "watched":
        return (s) => watched(s);
      case "unwatched":
        return (s) => !watched(s);
      case "hit":
        return (s) => s.hitsTaken > 0;
      case "threatened":
        return (s) => threatened(s);
      case "charged":
        return (s) => s.charge >= 1;
      case "nearCenter":
        return (s) => nearCenter(s);
      case "farFromCenter":
        return (s) => !nearCenter(s);
      case "canDash":
        return (s) => s.canDash;
      case "canBlink":
        return (s) => s.canBlink;
      case "canShield":
        return (s) => s.canShield;
      case "canSpawn":
        return (s) => s.canSpawn;
      case "always":
        return () => true;
      default:
        return null;
    }
  }
  function nearby(s) {
    return typeof s.nearby === "number" ? s.nearby : s.allies.length;
  }
  var SENSES = {
    dist: (s) => dist(s),
    hp: (s, n) => n > 1 ? s.hp : s.hp / s.maxHp,
    playerhp: (s, n) => n > 1 ? s.player.hp : s.player.hp / s.player.maxHp,
    allies: (s) => nearby(s),
    kin: (s) => s.kin || 0,
    wave: (s) => s.wave
  };
  function threatened(s) {
    for (let i = 0; i < s.threats.length; i++) {
      const t = s.threats[i];
      if (Math.hypot(t.x - s.x, t.y - s.y) < 120) return true;
    }
    return false;
  }
  function watched(s) {
    const toMe = Math.atan2(s.y - s.player.y, s.x - s.player.x);
    let d = (s.playerAngle - toMe) % TAU2;
    if (d > Math.PI) d -= TAU2;
    if (d < -Math.PI) d += TAU2;
    return Math.abs(d) < 0.6;
  }
  function moveVector(s, mv, ctx) {
    const dir = mv.dir === -1 ? -1 : 1;
    let v;
    switch (mv.kind) {
      case "seek":
        v = toPlayer(s);
        break;
      case "flee":
        v = flee(s, s.player.x, s.player.y);
        break;
      case "intercept":
        v = intercept(s, mv.speed || 150);
        break;
      case "orbit":
        v = orbit(s, mv.radius || 220, dir);
        break;
      case "band":
        v = blend([holdBand(s, mv.min || 240, mv.max || 320), 1], [strafe(s, dir), 0.8]);
        break;
      case "strafe":
        v = strafe(s, dir);
        break;
      case "wander":
        v = wander(s, ctx.seed);
        break;
      case "center":
        v = nearCenter(s) ? { x: 0, y: 0 } : toCenter(s);
        break;
      case "escort":
        v = s.allies.length ? escort(s, dir) : toPlayer(s);
        break;
      case "boids": {
        const f = flock(s, mv.spacing || 48, mv.kin ? kin(s) : s.allies);
        v = f.x || f.y ? f : wander(s, ctx.seed);
        break;
      }
      case "bounce": {
        if (s.x < 30 && Math.cos(ctx.heading) < 0) ctx.heading = Math.PI - ctx.heading;
        if (s.x > s.arena.w - 30 && Math.cos(ctx.heading) > 0) ctx.heading = Math.PI - ctx.heading;
        if (s.y < 30 && Math.sin(ctx.heading) < 0) ctx.heading = -ctx.heading;
        if (s.y > s.arena.h - 30 && Math.sin(ctx.heading) > 0) ctx.heading = -ctx.heading;
        v = { x: Math.cos(ctx.heading), y: Math.sin(ctx.heading) };
        break;
      }
      case "hold":
      default:
        v = { x: 0, y: 0 };
    }
    if (mv.weave) {
      const w = Math.sin(s.time * 3 + ctx.seed) * Math.min(1, mv.weave);
      v = { x: v.x - v.y * w, y: v.y + v.x * w };
    }
    if (mv.dodge) v = blend([v, 1], [dodge(s, 90, 1.5), 1.2]);
    return v;
  }
  function fireVolley(s, api, fr) {
    if (!fr || fr.kind === "none" || !s.canShoot || !s.player.alive) return;
    if (fr.range && dist(s) > fr.range) return;
    const at = api.aimAtPlayer(fr.kind === "lead" ? fr.lead || 300 : 0);
    switch (fr.kind) {
      case "aimed":
      case "lead":
        api.shoot(at);
        break;
      case "ring":
        for (const a of ring(fr.count || 6)) api.shoot(a);
        break;
      case "fan":
        for (const a of cone(at, fr.count || 3, fr.spread || 0.5)) api.shoot(a);
        break;
      case "spiral":
        api.shoot(spiral(s, fr.rate || 4));
        break;
      case "backshot":
        api.shoot(at + Math.PI);
        break;
      case "burst":
        api.burst(at, fr.count || 4);
        break;
      case "heavy":
        api.shootHeavy(at);
        break;
      case "turrets": {
        const guns = turrets(s).filter((i) => i !== 0);
        for (const i of guns) {
          const p = s.parts[i];
          fireFrom(api, i, [api.aimAtPlayer(0, s.x + p.dx, s.y + p.dy)]);
        }
        break;
      }
      default:
        break;
    }
  }
  function runEnter(s, api, actions) {
    for (const a of actions || []) {
      switch (a.action) {
        case "dash": {
          const at = api.aimAtPlayer();
          const angle = a.toward === "away" ? at + Math.PI : a.toward === "center" ? Math.atan2(s.arena.h / 2 - s.y, s.arena.w / 2 - s.x) : at;
          api.dash(angle, a.power || 1);
          break;
        }
        case "blink": {
          let x, y;
          if (a.to === "center") {
            x = s.arena.w / 2;
            y = s.arena.h / 2;
          } else if (a.to === "away") {
            const at = api.aimAtPlayer() + Math.PI;
            x = s.x + Math.cos(at) * 320;
            y = s.y + Math.sin(at) * 320;
          } else {
            const ang = Math.random() * TAU2;
            x = s.player.x + Math.cos(ang) * (a.distance || 160);
            y = s.player.y + Math.sin(ang) * (a.distance || 160);
          }
          api.blink(x, y);
          break;
        }
        case "shield":
          api.shield(a.seconds || 1);
          break;
        case "charge":
          api.charge(a.seconds || 1);
          break;
        case "spawn":
          api.spawn(a.name || "");
          break;
        case "fireRate":
          api.setFireRate(a.seconds || 1);
          break;
        default:
          break;
      }
    }
  }
  function runFst(spec) {
    const states = /* @__PURE__ */ new Map();
    for (const st of spec.states || []) states.set(st.name, st);
    const compiled = /* @__PURE__ */ new Map();
    for (const st of states.values()) {
      compiled.set(st.name, (st.next || []).map((t) => ({ test: parseWhen(t.when) || (() => false), goto: t.goto, when: String(t.when).trim() })));
    }
    const ctx = { current: spec.start, enteredAt: null, seed: Math.random() * TAU2, heading: Math.random() * TAU2, fresh: true };
    const trace = { time: {}, path: [], last: null };
    const update = function update2(s, api) {
      let st = states.get(ctx.current) || states.values().next().value;
      if (!st) return;
      if (trace.last !== null) trace.time[ctx.current] = (trace.time[ctx.current] || 0) + (s.time - trace.last);
      trace.last = s.time;
      if (!trace.path.length || trace.path[trace.path.length - 1] !== ctx.current) trace.path.push(ctx.current);
      if (ctx.fresh) {
        ctx.fresh = false;
        ctx.enteredAt = s.time;
        if (st.fire && st.fire.every) api.setFireRate(st.fire.every);
        runEnter(s, api, st.enter);
      }
      const locked = s.charge > 0 && charges(st);
      for (const t of compiled.get(st.name) || []) {
        if (locked && t.when !== "charged") continue;
        if (t.test(s, ctx) && states.has(t.goto)) {
          ctx.current = t.goto;
          ctx.enteredAt = s.time;
          st = states.get(t.goto);
          if (st.fire && st.fire.every) api.setFireRate(st.fire.every);
          runEnter(s, api, st.enter);
          break;
        }
      }
      const mvs = movesOf(st);
      let v;
      let power = 0;
      if (mvs.length === 1) {
        v = moveVector(s, mvs[0], ctx);
        power = mvs[0].power || 1;
      } else {
        v = blend(...mvs.map((m) => [moveVector(s, m, ctx), 1]));
        for (const m of mvs) power += (m.power || 1) / mvs.length;
      }
      drive(api, v, power);
      fireVolley(s, api, st.fire);
    };
    update.trace = trace;
    update.moves = Object.fromEntries([...states.values()].map((st) => [st.name, movesOf(st).map((m) => m.kind).join("+")]));
    return update;
  }
  function charges(st) {
    return (st.enter || []).some((a) => a.action === "charge");
  }
  function movesOf(st) {
    if (Array.isArray(st.moves) && st.moves.length) return st.moves;
    return [st.move || { kind: "hold" }];
  }
  var FST_MOVES = ["seek", "flee", "intercept", "orbit", "band", "strafe", "wander", "center", "hold", "bounce", "escort", "boids"];
  var FST_FIRES = ["none", "aimed", "lead", "ring", "fan", "spiral", "backshot", "turrets", "burst", "heavy"];
  var FST_ACTIONS = ["dash", "blink", "shield", "spawn", "fireRate", "charge"];
  var FST_WHEN = ["dist<N", "dist>N", "hp<F", "hp>F", "playerHp<F", "playerHp>F", "allies<N", "allies>N", "kin<N", "kin>N", "wave<N", "wave>N", "after:S", "chance:P", "watched", "unwatched", "hit", "threatened", "charged", "nearCenter", "farFromCenter", "canDash", "canBlink", "canShield", "canSpawn", "always"];
  return __toCommonJS(fst_exports);
})();
`;function Xt(e){d.stats.waveDamage+=e}function Zt(){d.stats.waveKills+=1}function Qt(){let e=Math.max(1,d.time-d.stats.waveStart);return d.stats.waveDamage/e}function $t(){d.stats.waveDamage=0,d.stats.waveKills=0,d.stats.waveStart=d.time}function en(){d.stats.lastRoundDps=Qt(),d.stats.lastRoundKills=d.stats.waveKills}function tn(){d.stats.waveDamage=0,d.stats.waveKills=0,d.stats.waveStart=d.time,d.stats.lastRoundDps=0,d.stats.lastRoundKills=0}var nn=200,rn=[];function an(e){rn.push(e),rn.length>nn&&rn.shift()}function on(){return rn.length?rn.reduce((e,t)=>e+t,0)/rn.length:0}var sn=50,cn=[];function ln(e){cn.push(e),cn.length>sn&&cn.shift()}function un(){return cn.length?cn.reduce((e,t)=>e+t,0)/cn.length:0}var dn=[{name:`CHASER`,builtinType:`chaser`,enemyClass:`small`,description:`Relentless hunter. Wobbles as it closes in and detonates on contact.`,sides:3,color:`#e8e8ee`,radius:13,maxHp:1,speed:120,points:100,attackCooldown:0,bulletSpeed:200,irregularity:0,aspect:1.6,aspectSymmetry:1,facing:`heading`,brief:{movement:`chase`,attack:`none`,gimmick:`none`},code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// CHASER — Relentless hunter. Wobbles as it closes in and detonates on contact.
// hp 1, sides 3, radius 13, speed 120, pts 100
// TECHNIQUE: the raw api. Per-instance randomness lives in module-level
// state (each spawned copy gets its own phase), and the wobble is a
// perpendicular sine added to the pursuit vector. Its silhouette is a
// one-armed teardrop (aspect 1.6, aspectSymmetry 1) flown nose-first
// (facing "heading"), so the dart points where it is going.
const phase = Math.random() * 6.28;
export function update(s, api) {
  const dx = s.player.x - s.x, dy = s.player.y - s.y;
  const d = Math.hypot(dx, dy) || 1;
  const nx = dx / d, ny = dy / d;
  const wob = Math.sin(s.time * 3 + phase) * 0.5;
  api.acc(nx - ny * wob, ny + nx * wob);
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/chaser.js
  var chaser_exports = {};
  __export(chaser_exports, {
    update: () => update
  });
  var phase = Math.random() * 6.28;
  function update(s, api) {
    const dx = s.player.x - s.x, dy = s.player.y - s.y;
    const d = Math.hypot(dx, dy) || 1;
    const nx = dx / d, ny = dy / d;
    const wob = Math.sin(s.time * 3 + phase) * 0.5;
    api.acc(nx - ny * wob, ny + nx * wob);
  }
  return __toCommonJS(chaser_exports);
})();
`},{name:`SPLITTER`,builtinType:`splitter`,enemyClass:`medium`,description:`Slow pentagon tank carrying a MINI on every edge. Shatters into all five.`,sides:5,color:`#6f6f7c`,radius:16,maxHp:3,speed:75,points:250,attackCooldown:0,bulletSpeed:200,irregularity:0,parts:[{ref:`MINI`,mount:`all`}],brief:{movement:`chase`,attack:`none`,gimmick:`enrage`},code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// SPLITTER — Slow pentagon tank carrying a MINI on every edge. Shatters into all five.
// hp 3, sides 5, radius 16, speed 75, pts 250
// TECHNIQUE: hp-threshold behavior change + a composite body as the split.
// Above half health it drifts in with a lazy sway; once hurt it drops the
// sway and beelines. Its five shards are real parts (parts: [{ref: "MINI",
// mount: "all"}]) — they are drawn on its edges and break off alive when
// it dies. Nothing to code: a body that should split carries its pieces.
import { toPlayer, intercept, blend, drive } from '/lib/steer.js';
const phase = Math.random() * 6.28;
export function update(s, api) {
  const hurt = s.hp <= s.maxHp * 0.5;
  if (hurt) {
    drive(api, intercept(s, 75));
    return;
  }
  const v = toPlayer(s);
  const wob = Math.sin(s.time * 2 + phase) * 0.3;
  drive(api, blend([{ x: v.x - v.y * wob, y: v.y + v.x * wob }, 1]));
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/splitter.js
  var splitter_exports = {};
  __export(splitter_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function intercept(s, speed) {
    const d = dist(s);
    const t = Math.min(1.5, d / Math.max(40, speed));
    return seek(s, s.player.x + s.player.vx * t, s.player.y + s.player.vy * t);
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/enemies/splitter.js
  var phase = Math.random() * 6.28;
  function update(s, api) {
    const hurt = s.hp <= s.maxHp * 0.5;
    if (hurt) {
      drive(api, intercept(s, 75));
      return;
    }
    const v = toPlayer(s);
    const wob = Math.sin(s.time * 2 + phase) * 0.3;
    drive(api, blend([{ x: v.x - v.y * wob, y: v.y + v.x * wob }, 1]));
  }
  return __toCommonJS(splitter_exports);
})();
`},{name:`MINI`,builtinType:`mini`,enemyClass:`tiny`,description:`A fast, fragile shard — the piece a SPLITTER is built from.`,sides:3,color:`#c7c7d1`,radius:8,maxHp:1,speed:175,points:50,attackCooldown:0,bulletSpeed:200,irregularity:0,brief:{movement:`swarm`,attack:`none`,gimmick:`none`},code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// MINI — A fast, fragile shard — the piece a SPLITTER is built from.
// hp 1, sides 3, radius 8, speed 175, pts 50
// TECHNIQUE: flocking with the steering library. Pursuit is blended with
// separation from allies (s.allies) so a burst of minis fans out into a
// swarm instead of stacking into one dot.
import { toPlayer, separate, blend, drive } from '/lib/steer.js';
const phase = Math.random() * 6.28;
export function update(s, api) {
  const chase = toPlayer(s);
  const wob = Math.sin(s.time * 5 + phase) * 0.35;
  const weave = { x: chase.x - chase.y * wob, y: chase.y + chase.x * wob };
  drive(api, blend([weave, 1], [separate(s, 36), 1.4]));
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/mini.js
  var mini_exports = {};
  __export(mini_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function separate(s, spacing = 40) {
    let x = 0, y = 0;
    for (let i = 0; i < s.allies.length; i++) {
      const a = s.allies[i];
      const ox = s.x - a.x, oy = s.y - a.y;
      const d = Math.hypot(ox, oy) || 1;
      if (d < spacing) {
        x += ox / d * (1 - d / spacing);
        y += oy / d * (1 - d / spacing);
      }
    }
    return { x, y };
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/enemies/mini.js
  var phase = Math.random() * 6.28;
  function update(s, api) {
    const chase = toPlayer(s);
    const wob = Math.sin(s.time * 5 + phase) * 0.35;
    const weave = { x: chase.x - chase.y * wob, y: chase.y + chase.x * wob };
    drive(api, blend([weave, 1], [separate(s, 36), 1.4]));
  }
  return __toCommonJS(mini_exports);
})();
`},{name:`SWARM`,builtinType:`swarm`,enemyClass:`tiny`,description:`A shard that gathers with its own kind in the middle, then the whole pack attacks as one wave.`,sides:3,color:`#d6d6de`,radius:7,maxHp:1,speed:160,points:40,attackCooldown:0,bulletSpeed:200,irregularity:0,aspect:1.5,aspectSymmetry:1,facing:`heading`,brief:{movement:`swarm`,attack:`none`,gimmick:`none`},code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// SWARM — A shard that gathers with its own kind, then attacks as one wave.
// hp 1, sides 3, radius 7, speed 160, pts 40
// TECHNIQUE: boids with kin. flock(s, spacing, kin(s)) keeps the pack
// spaced, aligned and together; s.kin (how many of its own design are
// within 400 px) decides the mode. Alone or in a small group it drifts to
// the middle to find the others; once the pack is big enough every member
// sees the same count and they all turn on the player together. A pack
// that never fills out attacks anyway after 5 s, so a few leftovers cannot
// idle in the middle and stall the wave.
import { flock, kin, toCenter, toPlayer, wander, blend, drive } from '/lib/steer.js';
const seed = Math.random() * 6.28;
let attacking = false;
export function update(s, api) {
  if (!attacking && (s.kin > 4 || s.age > 5)) attacking = true;
  const pack = kin(s);
  const together = flock(s, 40, pack);
  const goal = attacking ? toPlayer(s) : pack.length ? toCenter(s) : wander(s, seed);
  drive(api, blend([together, 1], [goal, attacking ? 1 : 0.5]), attacking ? 1 : 0.6);
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/swarm.js
  var swarm_exports = {};
  __export(swarm_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function wander(s, seed2 = 0, rate = 0.7) {
    const a = seed2 + Math.sin(s.time * rate + seed2) * 2.5 + s.time * 0.3;
    return { x: Math.cos(a), y: Math.sin(a) };
  }
  function stayInArena(s, margin = 60) {
    let x = 0, y = 0;
    if (s.x < margin) x += 1 - s.x / margin;
    if (s.x > s.arena.w - margin) x -= 1 - (s.arena.w - s.x) / margin;
    if (s.y < margin) y += 1 - s.y / margin;
    if (s.y > s.arena.h - margin) y -= 1 - (s.arena.h - s.y) / margin;
    return { x, y };
  }
  function toCenter(s) {
    return seek(s, s.arena.w / 2, s.arena.h / 2);
  }
  function flock(s, spacing = 48, allies = s.allies) {
    let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0, n = 0;
    for (let i = 0; i < allies.length; i++) {
      const a = allies[i];
      const ox = s.x - a.x, oy = s.y - a.y;
      const d = Math.hypot(ox, oy) || 1;
      n++;
      if (d < spacing) {
        const w = 1 - d / spacing;
        sx += ox / d * w;
        sy += oy / d * w;
      }
      const sp = Math.hypot(a.vx, a.vy);
      if (sp > 1) {
        ax += a.vx / sp;
        ay += a.vy / sp;
      }
      cx += a.x;
      cy += a.y;
    }
    if (!n) return { x: 0, y: 0 };
    const wall = stayInArena(s, 90);
    const x = sx * 1.6 + ax / n * 1 + seek(s, cx / n, cy / n).x * 0.8 + wall.x * 1.5;
    const y = sy * 1.6 + ay / n * 1 + seek(s, cx / n, cy / n).y * 0.8 + wall.y * 1.5;
    const m = Math.hypot(x, y);
    return m > 1 ? { x: x / m, y: y / m } : { x, y };
  }
  function kin(s) {
    return s.allies.filter((a) => a.name === s.name);
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/enemies/swarm.js
  var seed = Math.random() * 6.28;
  var attacking = false;
  function update(s, api) {
    if (!attacking && (s.kin > 4 || s.age > 5)) attacking = true;
    const pack = kin(s);
    const together = flock(s, 40, pack);
    const goal = attacking ? toPlayer(s) : pack.length ? toCenter(s) : wander(s, seed);
    drive(api, blend([together, 1], [goal, attacking ? 1 : 0.5]), attacking ? 1 : 0.6);
  }
  return __toCommonJS(swarm_exports);
})();
`},{name:`SHOOTER`,builtinType:`shooter`,enemyClass:`medium`,features:[`fire`],description:`Keeps its distance and snipes magenta bolts.`,sides:4,color:`#a3a3b0`,radius:15,maxHp:2,speed:105,points:200,attackCooldown:1.8,bulletSpeed:300,irregularity:0,aspect:1.5,aspectSymmetry:2,facing:`player`,brief:{movement:`strafe-band`,attack:`aimed`,gimmick:`none`},code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// SHOOTER — Keeps its distance and snipes magenta bolts.
// hp 2, sides 4, radius 15, speed 105, pts 200
// TECHNIQUE: band-holding + engine-side aim. holdBand keeps it 250-340px
// out, strafe slides it along the band (flipping direction now and then),
// and api.aimAtPlayer() returns the angle to the player — no atan2 to get
// backwards. It aims at where the player IS, not where they will be: an
// early enemy the player can dodge by moving. (Pass your bulletSpeed as
// the lead argument for predictive aim on a later, meaner design.) It
// faces the player (facing "player") and is drawn as a stubby barrel
// (aspect 1.5, two arms), nose toward the target.
import { holdBand, strafe, blend, drive, dist } from '/lib/steer.js';
let dir = Math.random() < 0.5 ? 1 : -1;
let lastFlip = 0;
export function update(s, api) {
  if (s.time - lastFlip > 2 && Math.random() < 0.02) {
    dir *= -1;
    lastFlip = s.time;
  }
  drive(api, blend([holdBand(s, 250, 340), 1], [strafe(s, dir), 0.8]));
  if (s.canShoot && s.player.alive && dist(s) < 560) {
    const bs = Math.min(430, 290 + s.wave * 8);
    api.shoot(api.aimAtPlayer(), bs);
  }
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/shooter.js
  var shooter_exports = {};
  __export(shooter_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function holdBand(s, min, max) {
    const d = dist(s);
    const v = toPlayer(s);
    const k = d > max ? 1 : d < min ? -1 : 0;
    return { x: v.x * k, y: v.y * k };
  }
  function strafe(s, dir2 = 1) {
    const v = toPlayer(s);
    return { x: -v.y * dir2, y: v.x * dir2 };
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/enemies/shooter.js
  var dir = Math.random() < 0.5 ? 1 : -1;
  var lastFlip = 0;
  function update(s, api) {
    if (s.time - lastFlip > 2 && Math.random() < 0.02) {
      dir *= -1;
      lastFlip = s.time;
    }
    drive(api, blend([holdBand(s, 250, 340), 1], [strafe(s, dir), 0.8]));
    if (s.canShoot && s.player.alive && dist(s) < 560) {
      const bs = Math.min(430, 290 + s.wave * 8);
      api.shoot(api.aimAtPlayer(), bs);
    }
  }
  return __toCommonJS(shooter_exports);
})();
`},{name:`WEAVER`,builtinType:`weaver`,enemyClass:`medium`,features:[`fire`],description:`A regular diamond flown point-first; weaves toward you while sidestepping fire.`,sides:4,color:`#8b8b98`,radius:13,maxHp:3,speed:170,points:250,attackCooldown:1.5,bulletSpeed:280,irregularity:0,brief:{movement:`chase`,attack:`aimed`,gimmick:`dodge`},facing:`heading`,code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// WEAVER — A regular diamond flown point-first; weaves toward you while sidestepping fire.
// hp 3, sides 4, radius 13, speed 170, pts 250
// TECHNIQUE: threat dodging. dodge() reads s.threats (nearest player
// bullets) and pushes away from each; blended over a sine weave it makes
// a target that slips between shots instead of eating them.
import { toPlayer, dodge, blend, drive, dist } from '/lib/steer.js';
import { atPlayer } from '/lib/aim.js';
export function update(s, api) {
  const v = toPlayer(s);
  const sway = Math.sin(s.time * 4) * 0.8;
  const weave = { x: v.x - v.y * sway, y: v.y + v.x * sway };
  drive(api, blend([weave, 1], [dodge(s, 90, 1.5), 1]));
  if (s.canShoot && dist(s) < 380) api.shoot(atPlayer(s));
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/weaver.js
  var weaver_exports = {};
  __export(weaver_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function dodge(s, radius = 90, weight = 1.5) {
    let x = 0, y = 0;
    for (let i = 0; i < s.threats.length; i++) {
      const t = s.threats[i];
      const ox = s.x - t.x, oy = s.y - t.y;
      const d = Math.hypot(ox, oy) || 1;
      if (d < radius) {
        const w = (1 - d / radius) * weight;
        x += ox / d * w;
        y += oy / d * w;
      }
    }
    return { x, y };
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/lib/aim.js
  function atPlayer(s, fromX = s.x, fromY = s.y) {
    return Math.atan2(s.player.y - fromY, s.player.x - fromX);
  }

  // src/ai/enemies/weaver.js
  function update(s, api) {
    const v = toPlayer(s);
    const sway = Math.sin(s.time * 4) * 0.8;
    const weave = { x: v.x - v.y * sway, y: v.y + v.x * sway };
    drive(api, blend([weave, 1], [dodge(s, 90, 1.5), 1]));
    if (s.canShoot && dist(s) < 380) api.shoot(atPlayer(s));
  }
  return __toCommonJS(weaver_exports);
})();
`},{name:`PHASER`,enemyClass:`medium`,features:[`fire`,`blink`],description:`A restless diamond that blinks to your flank and fires a tight burst.`,sides:4,color:`#b5b5c2`,radius:12,maxHp:2,speed:130,points:220,attackCooldown:1.4,bulletSpeed:300,irregularity:0,aspect:1.4,aspectSymmetry:2,facing:`player`,brief:{movement:`blink`,attack:`burst`,gimmick:`none`},code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// PHASER — A restless diamond that blinks to your flank and fires a tight burst.
// hp 2, sides 4, radius 12, speed 130, pts 220
// TECHNIQUE: blink + burst + fire-rate control, as a sequence. It hangs
// back for a moment, api.blink()s to a point beside the player (the engine
// plays the wind-up and the jump), fires three quick volleys at a fast
// fire rate, then slows its fire rate back down and drifts away. Facing
// "player" keeps its nose on the target between jumps.
import { run, loop, doFor, blinkBesidePlayer, burst, wait, once } from '/lib/behave.js';
import { holdBand, strafe, flee, blend, drive } from '/lib/steer.js';
const brain = run(
  loop(
    doFor(1.6, (s, api) => drive(api, blend([holdBand(s, 300, 380), 1], [strafe(s, 1), 0.5]))),
    blinkBesidePlayer(150),
    once((s, api) => api.setFireRate(0.25)),
    burst(3, 0.35, 3),
    once((s, api) => api.setFireRate(1.4)),
    doFor(1.0, (s, api) => drive(api, flee(s, s.player.x, s.player.y), 0.8)),
    wait(0.4),
  ),
);
export function update(s, api) {
  brain.update(s, api);
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/phaser.js
  var phaser_exports = {};
  __export(phaser_exports, {
    update: () => update
  });

  // src/ai/lib/behave.js
  function run(step) {
    let started = false;
    return {
      update(s, api) {
        const ctx = { time: s.time };
        if (!started) {
          started = true;
          if (step.start) step.start(s, api, ctx);
        }
        if (step.update(s, api, ctx)) {
          started = false;
        }
      }
    };
  }
  function sequence(...steps) {
    let i = 0;
    let entered = false;
    return {
      start() {
        i = 0;
        entered = false;
      },
      update(s, api, ctx) {
        while (i < steps.length) {
          const step = steps[i];
          if (!entered) {
            entered = true;
            if (step.start) step.start(s, api, ctx);
          }
          if (!step.update(s, api, ctx)) return false;
          entered = false;
          i++;
        }
        i = 0;
        return true;
      }
    };
  }
  function loop(...steps) {
    const seq = sequence(...steps);
    return {
      start(s, api, ctx) {
        seq.start(s, api, ctx);
      },
      update(s, api, ctx) {
        if (seq.update(s, api, ctx)) seq.start(s, api, ctx);
        return false;
      }
    };
  }
  function wait(seconds) {
    let endAt = null;
    return {
      start(s) {
        endAt = s.time + seconds;
      },
      update(s) {
        if (endAt === null) endAt = s.time + seconds;
        return s.time >= endAt;
      }
    };
  }
  function doFor(seconds, fn) {
    const w = wait(seconds);
    return {
      start(s) {
        w.start(s);
      },
      update(s, api, ctx) {
        fn(s, api, ctx);
        return w.update(s);
      }
    };
  }
  function once(fn) {
    return {
      update(s, api, ctx) {
        fn(s, api, ctx);
        return true;
      }
    };
  }
  function burst(count, spread = 0, shotsPerVolley = 1) {
    let fired = 0;
    return {
      start() {
        fired = 0;
      },
      update(s, api) {
        if (!s.canShoot) return false;
        const base = api.aimAtPlayer();
        for (let k = 0; k < shotsPerVolley; k++) {
          const t = shotsPerVolley === 1 ? 0 : k / (shotsPerVolley - 1) - 0.5;
          api.shoot(base + t * spread);
        }
        fired++;
        return fired >= count;
      }
    };
  }
  function blinkBesidePlayer(distance = 160) {
    return {
      update(s, api) {
        if (!s.canBlink) return false;
        const a = Math.random() * Math.PI * 2;
        api.blink(s.player.x + Math.cos(a) * distance, s.player.y + Math.sin(a) * distance);
        return true;
      }
    };
  }

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function flee(s, tx, ty) {
    const v = seek(s, tx, ty);
    return { x: -v.x, y: -v.y };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function holdBand(s, min, max) {
    const d = dist(s);
    const v = toPlayer(s);
    const k = d > max ? 1 : d < min ? -1 : 0;
    return { x: v.x * k, y: v.y * k };
  }
  function strafe(s, dir = 1) {
    const v = toPlayer(s);
    return { x: -v.y * dir, y: v.x * dir };
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/enemies/phaser.js
  var brain = run(
    loop(
      doFor(1.6, (s, api) => drive(api, blend([holdBand(s, 300, 380), 1], [strafe(s, 1), 0.5]))),
      blinkBesidePlayer(150),
      once((s, api) => api.setFireRate(0.25)),
      burst(3, 0.35, 3),
      once((s, api) => api.setFireRate(1.4)),
      doFor(1, (s, api) => drive(api, flee(s, s.player.x, s.player.y), 0.8)),
      wait(0.4)
    )
  );
  function update(s, api) {
    brain.update(s, api);
  }
  return __toCommonJS(phaser_exports);
})();
`},{name:`WYRM`,enemyClass:`large`,description:`A serpent: a wedge head towing a chain of MINIs and CHASERs in sweeping curves. Cut a segment and the tail scatters alive.`,sides:3,color:`#9a9aa6`,radius:18,maxHp:8,speed:130,points:400,attackCooldown:0,bulletSpeed:200,irregularity:0,aspect:1.6,aspectSymmetry:1,facing:`heading`,snake:{pattern:[`MINI`,`MINI`,`CHASER`],length:18},brief:{movement:`spiral`,attack:`none`,gimmick:`none`},code:`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// WYRM — The head of a snake: sweeps toward the player in wide S-curves so the
// body it tows (snake: MINI, MINI, CHASER x 18) whips across the arena.
// hp 8, sides 3, radius 18, speed 130, pts 400
// TECHNIQUE: a snake head never stops or reverses sharply — the segments
// follow the path it draws, so a smooth sway makes the whole body a
// moving wall. Wall avoidance keeps the curve from pinning the tail.
import { toPlayer, stayInArena, blend, drive } from '/lib/steer.js';
const seed = Math.random() * 6.28;
export function update(s, api) {
  const v = toPlayer(s);
  const w = Math.sin(s.time * 1.6 + seed) * 0.9;
  const sway = { x: v.x - v.y * w, y: v.y + v.x * w };
  drive(api, blend([sway, 1], [stayInArena(s, 90), 1.5]), 0.8);
}
`,bundle:`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/wyrm.js
  var wyrm_exports = {};
  __export(wyrm_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function stayInArena(s, margin = 60) {
    let x = 0, y = 0;
    if (s.x < margin) x += 1 - s.x / margin;
    if (s.x > s.arena.w - margin) x -= 1 - (s.arena.w - s.x) / margin;
    if (s.y < margin) y += 1 - s.y / margin;
    if (s.y > s.arena.h - margin) y -= 1 - (s.arena.h - s.y) / margin;
    return { x, y };
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/enemies/wyrm.js
  var seed = Math.random() * 6.28;
  function update(s, api) {
    const v = toPlayer(s);
    const w = Math.sin(s.time * 1.6 + seed) * 0.9;
    const sway = { x: v.x - v.y * w, y: v.y + v.x * w };
    drive(api, blend([sway, 1], [stayInArena(s, 90), 1.5]), 0.8);
  }
  return __toCommonJS(wyrm_exports);
})();
`}],fn=dn.find(e=>e.name===`WYRM`);function pn(e){let t=dn.find(t=>t.builtinType===e);if(!t)throw Error(`no builtin brain for type ${e}`);return t}var mn=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// BASTION — A composite fortress: elongated pentagon hull with a SHARD turret on each arm tip.
// hp 10, sides 5, radius 18, speed 55, pts 500
// TECHNIQUE: composite bodies + enrage. The hull has two arms (aspect 1.7,
// aspectSymmetry 2) and its SHARD parts are mounted on the arm tips
// ("tip0", "tip1"). s.parts lists every mounted section; turrets() finds
// the squares and fireFrom fires from each, so the brain works for any
// layout the engine builds. api.setFireRate shortens the volley gap as
// hp drops — an enraging fortress. It faces the player ("player").
import { toPlayer, blend, drive, dist } from '/lib/steer.js';
import { fireFrom, turrets } from '/lib/aim.js';
export function update(s, api) {
  const v = toPlayer(s);
  const sway = Math.sin(s.time * 1.2) * 0.35;
  drive(api, blend([{ x: v.x - v.y * sway, y: v.y + v.x * sway }, 1]), 0.5);
  api.setFireRate(0.5 + 1.1 * (s.hp / s.maxHp));
  if (s.canShoot && s.player.alive && dist(s) < 520) {
    const guns = turrets(s);
    for (let k = 0; k < guns.length; k++) {
      const p = s.parts[guns[k]];
      fireFrom(api, guns[k], [api.aimAtPlayer(0, s.x + p.dx, s.y + p.dy) + (k % 2 ? -0.05 : 0.05)]);
    }
  }
}
`,hn=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// SHARD — A live square turret torn free of a composite body.
// hp 1, sides 4, radius 9, speed 150, pts 80
// TECHNIQUE: a behavior sequence from /lib/behave.js. It circles the
// player while firing for three seconds, lunges with a dash, and rests —
// forever. Each step finishes on its own clock; the brain is one line.
import { run, loop, doFor, dashAtPlayer, wait } from '/lib/behave.js';
import { orbit, drive, dist } from '/lib/steer.js';
const band = 200 + Math.random() * 60;
const dir = Math.random() < 0.5 ? 1 : -1;
const brain = run(
  loop(
    doFor(3, (s, api) => {
      drive(api, orbit(s, band, dir));
      if (s.canShoot && s.player.alive && dist(s) < 460) api.shootAtPlayer();
    }),
    dashAtPlayer(1),
    wait(0.8),
  ),
);
export function update(s, api) {
  brain.update(s, api);
}
`,gn=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// OVERSEER — Colossal war-platform. Twin BASTION flanks detach when the hull fails.
// hp 60, sides 6, radius 30, speed 45, pts 1500
// TECHNIQUE: boss phases from hp, reactive shielding, and a retreat blink.
// Above half hp it holds 300px and every turret snipes with a predictive
// angle. Below half it closes in, turrets sweep spirals, it raises
// api.shield whenever it has just been hit (s.hitsTaken), and when the
// player gets too close it blinks away to open the range again.
import { holdBand, toPlayer, strafe, blend, drive, dist } from '/lib/steer.js';
import { spiral, fireFrom, turrets } from '/lib/aim.js';
import { every } from '/lib/timers.js';
const volley = every(0.9);
export function update(s, api) {
  const enraged = s.hp < s.maxHp * 0.5;
  const sway = Math.sin(s.time * 0.7);
  if (enraged) {
    drive(api, blend([toPlayer(s), 0.7], [strafe(s, sway > 0 ? 1 : -1), 0.6]));
    if (s.hitsTaken > 0 && s.canShield) api.shield(1.2);
    if (dist(s) < 120 && s.canBlink) {
      const away = api.aimAtPlayer() + Math.PI;
      api.blink(s.x + Math.cos(away) * 320, s.y + Math.sin(away) * 320);
    }
  } else {
    drive(api, blend([holdBand(s, 280, 340), 1], [strafe(s, 1), 0.6 * sway]));
  }
  if (s.canShoot && s.player.alive && volley(s)) {
    const guns = turrets(s);
    for (let k = 0; k < guns.length; k++) {
      const p = s.parts[guns[k]];
      const a = enraged
        ? spiral(s, 3, (k * Math.PI * 2) / Math.max(1, guns.length))
        : api.aimAtPlayer(300, s.x + p.dx, s.y + p.dy);
      fireFrom(api, guns[k], [a]);
    }
  }
}
`,_n=`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/bastion.js
  var bastion_exports = {};
  __export(bastion_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/lib/aim.js
  function fireFrom(api, i, angles, speed) {
    for (let k = 0; k < angles.length; k++) api.shootFrom(i, angles[k], speed);
  }
  function turrets(s) {
    const out = [];
    for (let i = 0; i < s.parts.length; i++) {
      const p = s.parts[i];
      if (p.sides === 4 && p.fires !== false) out.push(p.i);
    }
    return out;
  }

  // src/ai/enemies/bastion.js
  function update(s, api) {
    const v = toPlayer(s);
    const sway = Math.sin(s.time * 1.2) * 0.35;
    drive(api, blend([{ x: v.x - v.y * sway, y: v.y + v.x * sway }, 1]), 0.5);
    api.setFireRate(0.5 + 1.1 * (s.hp / s.maxHp));
    if (s.canShoot && s.player.alive && dist(s) < 520) {
      const guns = turrets(s);
      for (let k = 0; k < guns.length; k++) {
        const p = s.parts[guns[k]];
        fireFrom(api, guns[k], [api.aimAtPlayer(0, s.x + p.dx, s.y + p.dy) + (k % 2 ? -0.05 : 0.05)]);
      }
    }
  }
  return __toCommonJS(bastion_exports);
})();
`,vn=`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/shard.js
  var shard_exports = {};
  __export(shard_exports, {
    update: () => update
  });

  // src/ai/lib/behave.js
  function run(step) {
    let started = false;
    return {
      update(s, api) {
        const ctx = { time: s.time };
        if (!started) {
          started = true;
          if (step.start) step.start(s, api, ctx);
        }
        if (step.update(s, api, ctx)) {
          started = false;
        }
      }
    };
  }
  function sequence(...steps) {
    let i = 0;
    let entered = false;
    return {
      start() {
        i = 0;
        entered = false;
      },
      update(s, api, ctx) {
        while (i < steps.length) {
          const step = steps[i];
          if (!entered) {
            entered = true;
            if (step.start) step.start(s, api, ctx);
          }
          if (!step.update(s, api, ctx)) return false;
          entered = false;
          i++;
        }
        i = 0;
        return true;
      }
    };
  }
  function loop(...steps) {
    const seq = sequence(...steps);
    return {
      start(s, api, ctx) {
        seq.start(s, api, ctx);
      },
      update(s, api, ctx) {
        if (seq.update(s, api, ctx)) seq.start(s, api, ctx);
        return false;
      }
    };
  }
  function wait(seconds) {
    let endAt = null;
    return {
      start(s) {
        endAt = s.time + seconds;
      },
      update(s) {
        if (endAt === null) endAt = s.time + seconds;
        return s.time >= endAt;
      }
    };
  }
  function doFor(seconds, fn) {
    const w = wait(seconds);
    return {
      start(s) {
        w.start(s);
      },
      update(s, api, ctx) {
        fn(s, api, ctx);
        return w.update(s);
      }
    };
  }
  function dashAtPlayer(power = 1) {
    return {
      update(s, api) {
        if (!s.canDash) return false;
        api.dash(api.aimAtPlayer(), power);
        return true;
      }
    };
  }

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function orbit(s, radius, dir2 = 1, gain = 1.5) {
    const v = toPlayer(s);
    const d = dist(s);
    const radial = (d - radius) / Math.max(40, radius) * gain;
    return { x: v.x * radial - v.y * dir2, y: v.y * radial + v.x * dir2 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/enemies/shard.js
  var band = 200 + Math.random() * 60;
  var dir = Math.random() < 0.5 ? 1 : -1;
  var brain = run(
    loop(
      doFor(3, (s, api) => {
        drive(api, orbit(s, band, dir));
        if (s.canShoot && s.player.alive && dist(s) < 460) api.shootAtPlayer();
      }),
      dashAtPlayer(1),
      wait(0.8)
    )
  );
  function update(s, api) {
    brain.update(s, api);
  }
  return __toCommonJS(shard_exports);
})();
`,yn=`"use strict";
var __enemyBrain = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/ai/enemies/overseer.js
  var overseer_exports = {};
  __export(overseer_exports, {
    update: () => update
  });

  // src/ai/lib/steer.js
  function dist(s) {
    return Math.hypot(s.player.x - s.x, s.player.y - s.y);
  }
  function seek(s, tx, ty) {
    const dx = tx - s.x, dy = ty - s.y;
    const d = Math.hypot(dx, dy) || 1;
    return { x: dx / d, y: dy / d };
  }
  function toPlayer(s) {
    return seek(s, s.player.x, s.player.y);
  }
  function holdBand(s, min, max) {
    const d = dist(s);
    const v = toPlayer(s);
    const k = d > max ? 1 : d < min ? -1 : 0;
    return { x: v.x * k, y: v.y * k };
  }
  function strafe(s, dir = 1) {
    const v = toPlayer(s);
    return { x: -v.y * dir, y: v.x * dir };
  }
  function blend(...pairs) {
    let x = 0, y = 0;
    for (let i = 0; i < pairs.length; i++) {
      const p = pairs[i];
      if (!p) continue;
      const v = Array.isArray(p) ? p[0] : p;
      const w = Array.isArray(p) && p[1] !== void 0 ? p[1] : 1;
      if (!v || typeof v.x !== "number" || typeof v.y !== "number") continue;
      x += v.x * w;
      y += v.y * w;
    }
    const m = Math.hypot(x, y);
    return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
  }
  function drive(api, v, power = 1) {
    api.acc(v.x * power, v.y * power);
  }

  // src/ai/lib/aim.js
  function spiral(s, rate = 4, offset = 0) {
    return s.time * rate + offset;
  }
  function fireFrom(api, i, angles, speed) {
    for (let k = 0; k < angles.length; k++) api.shootFrom(i, angles[k], speed);
  }
  function turrets(s) {
    const out = [];
    for (let i = 0; i < s.parts.length; i++) {
      const p = s.parts[i];
      if (p.sides === 4 && p.fires !== false) out.push(p.i);
    }
    return out;
  }

  // src/ai/lib/timers.js
  function every(seconds, offset = 0) {
    let next = null;
    return (s) => {
      if (next === null) next = s.time + offset;
      if (s.time >= next) {
        next += seconds;
        if (next < s.time) next = s.time + seconds;
        return true;
      }
      return false;
    };
  }

  // src/ai/enemies/overseer.js
  var volley = every(0.9);
  function update(s, api) {
    const enraged = s.hp < s.maxHp * 0.5;
    const sway = Math.sin(s.time * 0.7);
    if (enraged) {
      drive(api, blend([toPlayer(s), 0.7], [strafe(s, sway > 0 ? 1 : -1), 0.6]));
      if (s.hitsTaken > 0 && s.canShield) api.shield(1.2);
      if (dist(s) < 120 && s.canBlink) {
        const away = api.aimAtPlayer() + Math.PI;
        api.blink(s.x + Math.cos(away) * 320, s.y + Math.sin(away) * 320);
      }
    } else {
      drive(api, blend([holdBand(s, 280, 340), 1], [strafe(s, 1), 0.6 * sway]));
    }
    if (s.canShoot && s.player.alive && volley(s)) {
      const guns = turrets(s);
      for (let k = 0; k < guns.length; k++) {
        const p = s.parts[guns[k]];
        const a = enraged ? spiral(s, 3, k * Math.PI * 2 / Math.max(1, guns.length)) : api.aimAtPlayer(300, s.x + p.dx, s.y + p.dy);
        fireFrom(api, guns[k], [a]);
      }
    }
  }
  return __toCommonJS(overseer_exports);
})();
`,bn={name:`BASTION`,enemyClass:`large`,description:`A composite fortress: elongated pentagon hull with a SHARD turret on each arm tip.`,sides:5,color:`#9a9aa6`,radius:18,maxHp:10,speed:55,points:500,attackCooldown:1.6,bulletSpeed:240,irregularity:0,aspect:1.7,aspectSymmetry:2,facing:`player`,parts:[{ref:`SHARD`,mount:`tip0`},{ref:`SHARD`,mount:`tip1`}],brief:{movement:`chase`,attack:`aimed`,gimmick:`enrage`},code:mn,bundle:_n},xn={name:`SHARD`,enemyClass:`medium`,features:[`fire`,`dash`],description:`A live square turret torn free of a composite body.`,sides:4,color:`#bdbdc8`,radius:9,maxHp:1,speed:150,points:80,attackCooldown:1.2,bulletSpeed:260,irregularity:0,brief:{movement:`orbit`,attack:`aimed`,gimmick:`lurk-dash`},code:hn,bundle:vn},Sn={name:`OVERSEER`,enemyClass:`boss`,features:[`shield`,`blink`],description:`Colossal war-platform. Twin BASTION flanks detach when the hull fails.`,sides:6,color:`#d0d0da`,radius:30,maxHp:60,speed:45,points:1500,attackCooldown:.9,bulletSpeed:300,irregularity:0,partScale:1.15,parts:[{ref:`BASTION`,mount:0},{ref:`BASTION`,mount:3},{ref:`SHARD`,mount:1},{ref:`SHARD`,mount:4}],facing:`player`,brief:{movement:`strafe-band`,attack:`lead`,gimmick:`phase`},code:gn,bundle:yn};function Cn(){return[...dn,xn,bn,Sn]}function wn(e){return H().some(t=>t.def.name===e.name)}function Tn(e){let t=e.trim().toUpperCase().replace(/_/g,` `);if(!t)return null;let n=H();for(let e=n.length-1;e>=0;e--)if(n[e].def.name===t)return n[e].def;return Cn().find(e=>e.name===t)??null}function En(e){let t=e.length;if(!t)return null;let n=[],r=0;for(let e=2;e<t;e++)r+=.6**(e-2);for(let e=0;e<t;e++)n.push(e===0?.4:e===1?.2:.4*.6**(e-2)/r);let i=Math.random()*n.reduce((e,t)=>e+t,0);for(let r=0;r<t;r++)if(i-=n[r],i<=0)return e[r];return e[0]}function Dn(e){if(!e.length)return null;let t=We(d.wave),n=e.filter(e=>(e.themeSet??0)===t),r=e.filter(e=>(e.themeSet??0)===t-1);return n.length&&(!r.length||Math.random()<.9)?En(n):r.length?En(r):En(e)}function On(e){return H().filter(t=>t.success&&!t.benched&&t.def.enemyClass===e).sort((e,t)=>t.createdAt-e.createdAt).map(e=>e.def)}function kn(){return Dn(On(`tiny`))??Dn(On(`small`).filter(e=>e.maxHp<=3&&!e.parts))??dn.find(e=>e.name===`MINI`)}function An(){return Dn(On(`large`))??(Math.random()<.35?fn:bn)}function jn(){return On(`boss`)[0]??Sn}function Mn(){let e=new Set,t=[],n=n=>{n.enemyClass===`boss`||n.snake||e.has(n.name)||(e.add(n.name),t.push(n))};for(let e of H())e.success&&n(e.def);for(let e of Cn())n(e);return t}var Nn=.2,Pn=.85,Fn=120,In=class{xs=[];ys=[];ds=[];seed(e,t,n,r){this.xs=[],this.ys=[],this.ds=[];let i=Math.max(2,Math.ceil(r/8));for(let a=0;a<=i;a++){let o=1-a/i;this.push(e-Math.cos(n)*r*o,t-Math.sin(n)*r*o)}}push(e,t){let n=this.xs.length;if(n){let r=Math.hypot(e-this.xs[n-1],t-this.ys[n-1]);if(r<.5)return;this.ds.push(this.ds[n-1]+r)}else this.ds.push(0);this.xs.push(e),this.ys.push(t)}sample(e){let t=this.xs.length;if(t===0)return{x:0,y:0,angle:0};if(t===1)return{x:this.xs[0],y:this.ys[0],angle:0};let n=this.ds[t-1]-e,r=t-1;for(;r>0&&this.ds[r]>n;)r--;let i=Math.min(t-1,r+1),a=this.xs[r],o=this.ys[r],s=this.xs[i],c=this.ys[i],l=this.ds[i]-this.ds[r]||1,u=Math.max(-e/l,Math.min(1,(n-this.ds[r])/l));return{x:a+(s-a)*u,y:o+(c-o)*u,angle:Math.atan2(c-o,s-a)}}translate(e,t){for(let n=0;n<this.xs.length;n++)this.xs[n]+=e,this.ys[n]+=t}trim(e){let t=this.xs.length;if(t<2)return;let n=this.ds[t-1]-e,r=0;for(;r<t-2&&this.ds[r+1]<n;)r++;r>0&&(this.xs.splice(0,r),this.ys.splice(0,r),this.ds.splice(0,r))}get length(){return this.xs.length?this.ds[this.xs.length-1]-this.ds[0]:0}};function Ln(e){return(e.snake?.pattern??[]).map(e=>Tn(e)).filter(t=>!!t&&t.name!==e.name&&!t.snake&&t.enemyClass!==`boss`)}function Rn(e){let t=e.llm,n=t?.def.snake;if(!t||!n)return;let r=Ln(t.def);if(!r.length)return;let i=t.def.custom?2:12,a=t.def.custom?120:40,o=Math.max(i,Math.min(a,Math.round(n.length||30))),s=Math.atan2(e.y-d.H/2,e.x-d.W/2)+m(-.4,.4)+Math.PI,c=[],l=e.r,u=0;for(let e=0;e<o;e++){let t=r[e%r.length];u+=(l+t.radius)*Pn,c.push(u),l=t.radius}let f=new In;f.seed(e.x,e.y,s,u+40);let p=[];for(let t=0;t<o;t++){let n=r[t%r.length],i=f.sample(c[t]),a=ma(n,{x:i.x,y:i.y});ha(a),a.rot=i.angle,a.llm&&(a.llm.link={head:e,index:t},a.llm.recorded=!0),p.push(a)}t.chain={segments:p,back:c,trail:f},e.rot=s}function zn(e,t){let n=e.llm?.chain;if(n){for(let e=t;e<n.segments.length;e++){let t=n.segments[e];if(!t.llm?.link)continue;t.llm.link=void 0,t.llm.bornAt=d.time;let r=t.rot;t.vx=Math.cos(r)*Fn,t.vy=Math.sin(r)*Fn}n.segments.length=Math.max(0,t),n.back.length=n.segments.length}}function Bn(e,t,n){let r=e.llm?.chain;if(r){r.trail.translate(t,n);for(let e of r.segments)e.x+=t,e.y+=n}}function Vn(e){zn(e,0)}function Hn(e,t){let n=e.llm?.chain;if(!n)return;let r=n.segments.findIndex(e=>e.dead||!e.llm?.link);if(r>=0){zn(e,r+1),n.segments.splice(r,1),n.back.splice(r,1);let t=r>0?n.segments[r-1].r:e.r,i=r>0?n.back[r-1]:0;for(let e=r;e<n.segments.length;e++)i+=(t+n.segments[e].r)*Pn,n.back[e]=i,t=n.segments[e].r}n.trail.push(e.x,e.y);for(let e=0;e<n.segments.length;e++){let r=n.segments[e],i=n.trail.sample(n.back[e]);r.vx=t>0?(i.x-r.x)/t:0,r.vy=t>0?(i.y-r.y)/t:0,r.x=i.x,r.y=i.y,r.rot=i.angle}let i=n.back[n.back.length-1]??0;n.trail.trim(i+60)}function Un(e){let t=e.llm?.chain;if(t)return t.segments;let n=e.llm?.link;if(!n)return[];let r=n.head.llm?.chain?.segments;if(!r)return[];let i=r.indexOf(e);return i<0?[]:r.slice(i+1)}function Wn(e){let t=e.llm?.link;if(!t)return null;let n=t.head.llm?.chain;if(!n)return null;let r=n.segments.indexOf(e);return r>0?n.segments[r-1]:t.head}var Gn=[`fire`,`dash`,`blink`,`shield`,`summon`],U={fire:2,summon:2,dash:1,blink:1,shield:1,parts:2,death:1},Kn={tiny:0,small:1,medium:3,large:5,boss:7},qn={tiny:0,small:1,medium:2,large:4,boss:8},Jn=[`large`,`boss`],Yn={tiny:0,small:1,medium:2,large:3,boss:4};function W(e){return e.enemyClass??`medium`}function Xn(e){let t=[];e.snake?t.push({item:e.parts?.length?`snake body + head parts`:`snake body`,cost:U.parts}):e.parts?.length&&t.push({item:`carry parts`,cost:U.parts});for(let n of e.features??[])t.push({item:n,cost:U[n]});return e.deathEffect&&e.deathEffect!==`none`&&t.push({item:`deathEffect ${e.deathEffect}`,cost:U.death}),t}function Zn(){return[`FEATURE BUDGET: every design declares features — the api verbs its`,`brain will call: "fire" (api.shoot / shootAtPlayer / shootFrom on the`,`core or on a part that does not itself shoot), "summon" (api.spawn),`,`"dash", "blink", "shield". Costs: fire 2, summon 2, dash 1, blink 1,`,`shield 1; carrying parts costs 2; a deathEffect costs 1. Budgets:`,`TINY ${Kn.tiny} (pure movement — fodder), SMALL ${Kn.small}, MEDIUM ${Kn.medium}, LARGE ${Kn.large} (must carry parts), BOSS ${Kn.boss} (must carry parts).`,`FIRE RATE CAPS (bullets/s per body, turrets and bursts included): MEDIUM ${qn.medium}, LARGE ${qn.large}, BOSS ${qn.boss}.`,`The cap is a refilling budget holding one second of shots: a 3-shot`,`fan every 1.5 s fits a MEDIUM; a 6-shot ring does not (3 are dropped).`,`Charging (api.charge / enter charge) banks one second of the cap per`,`second charged (up to 3 s), so a MEDIUM that charges 2 s can release a`,`6-shot burst; a heavy shot costs 3 of the cap.`,`Parts that shoot fire for FREE through api.shootFrom(i): a hull with`,`SHOOTER turrets needs no "fire". api.setFireRate is free. Verbs you do`,`not declare are ignored at runtime, and the dry run rejects a brain`,`that calls one. Carrying: a body carries only LOWER classes (medium`,`carries tiny/small; large carries up to medium; boss up to large),`,`and a node’s hub must be at least medium. api.spawn likewise summons`,`only lower classes, though a BOSS may summon a LARGE snake.`].join(`
`)}function Qn(e,t){let n=Kn[t],r=Xn(e),i=r.reduce((e,t)=>e+t.cost,0);if(Jn.includes(t)&&!e.parts?.length&&!e.snake)return`${t.toUpperCase()} designs must carry parts (cost 2 of their ${n}) or be a snake (snake: PATTERN x LENGTH); pass parts or snake in the spawn call`;if(i>n){let e=r.map(e=>`${e.item} ${e.cost}`).join(`, `),a=i-n,o=r.filter(e=>e.item!==`carry parts`&&!e.item.startsWith(`snake body`)||!Jn.includes(t)).sort((e,t)=>e.cost-t.cost),s=[],c=0;for(let e of o){if(c>=a)break;s.push(e.item),c+=e.cost}return`feature budget exceeded: ${e} = ${i}, but a ${t.toUpperCase()} has ${n} — over by ${a}. Drop at least ${a} point${a>1?`s`:``}: for example ${s.join(` and `)} (or swap fire for turrets: parts that shoot fire for free via api.shootFrom).`}return null}function $n(e,t,n){for(let r of e??[]){let e=Tn(r.ref);if(!e)continue;let i=W(e);if(Yn[i]>=Yn[t]){let r=Mn().filter(e=>Yn[W(e)]<Yn[t]).map(e=>`${e.name} (${W(e)})`).slice(-14);return`${n} (${t.toUpperCase()}) cannot carry ${e.name} (${i.toUpperCase()}): a body carries only lower classes (${t===`boss`?`up to large`:t===`large`?`tiny, small or medium`:t===`medium`?`tiny or small`:`nothing`}). `+(r.length?`Parts ${n} may carry: ${r.join(`, `)}.`:``)}if(r.parts?.length){if(i===`small`||i===`tiny`)return`${e.name} is ${i.toUpperCase()} and cannot be a node hub carrying children — use a medium or large design as the hub`;let t=$n(r.parts,i,e.name);if(t)return t}}return null}function er(e,t,n){if(!e)return!1;let r=!1;for(let i=e.length-1;i>=0;i--){let a=e[i],o=Tn(a.ref);if(!o)continue;let s=!!a.parts?.length,c=Yn[W(o)]>=Yn[t],l=s&&Yn[W(o)]<Yn.medium;if(c||l){let u=Mn().filter(e=>Yn[W(e)]<Yn[t]&&(!s||Yn[W(e)]>=Yn.medium)),d=u.reduce((e,t)=>Math.max(e,Yn[W(t)]),-1),f=u.filter(e=>Yn[W(e)]===d),p=f[Math.floor(Math.random()*f.length)];if(p)n.push(`part ${o.name} (${W(o)}) -> ${p.name} (${W(p)}): a ${t.toUpperCase()} carries only lower classes${s?` and a hub is at least medium`:``}`),a.ref=p.name,o=p;else if(l&&!c)n.push(`part ${o.name} loses its children: a ${t.toUpperCase()} cannot carry a medium hub`),delete a.parts,r=!0;else{n.push(`part ${o.name} (${W(o)}) dropped: a ${t.toUpperCase()} carries only lower classes and nothing lower exists`),e.splice(i,1),r=!0;continue}}a.parts?.length&&er(a.parts,W(o),n)&&(r=!0)}return r}function tr(e,t){let n=e.snake;if(!n||t!==`boss`&&t!==`large`)return null;let r=Math.round(n.length),i=e=>!!Tn(e)?.parts?.length,a=t===`boss`?Math.floor(Nn*r):0,o=0;for(let e=0;e<r;e++)i(n.pattern[e%n.pattern.length])&&o++;if(o<=a)return null;let s=n.pattern.find(e=>Tn(e)&&!i(e))??`MINI`,c=[],l=0,u=[...n.pattern];for(let e=0;e<r;e++){let t=e%u.length;i(u[t])&&(l++,l>a&&(c.push(u[t]),u[t]=s))}return n.pattern=u,`snake: ${o} of ${r} segments were composite designs (at most ${a} may be) — ${c.length} pattern entr${c.length>1?`ies`:`y`} (${[...new Set(c)].join(`, `)}) now use ${s}`}function nr(e,t){let n=e.snake;if(!n)return null;if(t!==`large`&&t!==`boss`)return`only LARGE and BOSS designs can be snakes; a ${t.toUpperCase()} is a single body`;if(!n.pattern.length||n.pattern.length>40)return`snake: the pattern is 1-40 design names that REPEAT down the body, e.g. "MINI, MINI, SHOOTER x 24"`;let r=Math.round(n.length);if(r<12||r>40)return`snake: "x ${n.length}" — the number after x is the TOTAL number of segments (the pattern repeats to fill it), 12-40, about 30 typical: write "x 30"`;let i=0;for(let a=0;a<r;a++){let r=n.pattern[a%n.pattern.length],o=Tn(r);if(!o)return`snake: unknown design "${r}" — the pattern names existing designs (see PARTS AVAILABLE)`;if(o.name===e.name)return`snake: the head cannot be one of its own segments`;if(o.enemyClass===`boss`||o.snake)return`snake: ${o.name} cannot be a segment (bosses and snakes are not segments)`;if(Yn[W(o)]>=Yn[t])return`snake: ${o.name} (${W(o).toUpperCase()}) is too big a segment for a ${t.toUpperCase()} snake — segments are lower classes (${t===`boss`?`up to large`:`tiny, small or medium`})`;if(o.parts?.length){if(t===`large`)return`snake: ${o.name} is a composite (multi-shape) design — a LARGE snake's segments are single shapes; only a BOSS snake may carry composite segments (at most ${Math.round(Nn*100)}% of its length)`;i++}}return i>.2*r?`snake: ${i} of ${r} segments are composite designs — at most ${Math.round(Nn*100)}% (${Math.floor(Nn*r)}) may be; use single-shape designs for the rest of the pattern`:null}function rr(e){let t=Tn(e);return!t||t.attackCooldown<=0?!1:!t.features||t.features.includes(`fire`)}function ir(e,t){let n=new Set(e.features??[]),r=[];return(t.shoot||t.shootFrom.some(e=>e===``||!rr(e)))&&!n.has(`fire`)&&r.push(`fire`),t.dash&&!n.has(`dash`)&&r.push(`dash`),t.blink&&!n.has(`blink`)&&r.push(`blink`),t.shield&&!n.has(`shield`)&&r.push(`shield`),t.spawn&&!n.has(`summon`)&&r.push(`summon`),r.length?`the brain calls ${r.map(e=>e===`summon`?`api.spawn`:e===`fire`?`api.shoot`:`api.`+e).join(`, `)} but features does not declare ${r.map(e=>`"${e}"`).join(`, `)} — declare it (if the budget allows) or remove the call`:null}var ar={tiny:.15,small:.35,medium:.8,large:2.5,boss:0},G={tiny:3,small:12,medium:40,large:120,boss:1/0},K=6;function or(){return Math.max(K,d.stats.lastRoundDps,Qt())}function sr(e){let t=W(e);if(t===`boss`)return e.maxHp;let n=or()*ar[t]*(e.toughness??1);return Math.max(1,Math.min(G[t],Math.round(n)))}function cr(e){let t=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(e);if(!t)return null;let n=parseInt(t[1],16)/255,r=parseInt(t[2],16)/255,i=parseInt(t[3],16)/255,a=Math.max(n,r,i),o=Math.min(n,r,i),s=a-o,c=(a+o)/2,l=s===0?0:s/(1-Math.abs(2*c-1)),u=0;return s>0&&(u=a===n?(r-i)/s%6:a===r?(i-n)/s+2:(n-r)/s+4,u=(u*60+360)%360),{h:u,s:l,l:c}}function q(e){let t=cr(e);return!t||t.s<.25}function lr(e,t){let n=cr(e);if(!n||n.s<.25)return mr();let r=(n.h+28*(t+1))%360,i=Math.min(.72,n.l+.05*(t%2+1));return ur(r,Math.max(.75,n.s),i)}function J(e){let t=cr(e);return t&&t.s>=.08?t.h:null}function ur(e,t,n){let r=(1-Math.abs(2*n-1))*t,i=r*(1-Math.abs(e/60%2-1)),a=n-r/2,o=0,s=0,c=0;e<60?[o,s,c]=[r,i,0]:e<120?[o,s,c]=[i,r,0]:e<180?[o,s,c]=[0,r,i]:e<240?[o,s,c]=[0,i,r]:e<300?[o,s,c]=[i,0,r]:[o,s,c]=[r,0,i];let l=e=>Math.round((e+a)*255).toString(16).padStart(2,`0`);return`#${l(o)}${l(s)}${l(c)}`}function dr(e,t){let n=Math.abs(e-t)%360;return n>180?360-n:n}var Y={red:`#ff3b3b`,crimson:`#e0203c`,scarlet:`#ff2e2e`,orange:`#ff9d2d`,amber:`#ffb830`,gold:`#ffd24d`,yellow:`#ffe14d`,lime:`#9dff3b`,green:`#5cff8f`,emerald:`#2ee06a`,teal:`#4dffdb`,cyan:`#19e6ff`,blue:`#4a7dff`,cobalt:`#3358ff`,indigo:`#6a4dff`,violet:`#9b5cff`,purple:`#b56bff`,magenta:`#ff5cf4`,pink:`#ff7ad9`,rose:`#ff5c8a`};function fr(e,t){let n=e.trim().toLowerCase(),r=null;if(r=/^#[0-9a-f]{6}$/.test(n)?n:/^#[0-9a-f]{3}$/.test(n)?`#`+n[1]+n[1]+n[2]+n[2]+n[3]+n[3]:Y[n]??Y[n.replace(/\s+/g,``)]??null,!r||q(r))return null;let i=J(r);return i===null||t&&pr().some(e=>dr(e,i)<25)?null:r}function pr(){let e=[];for(let t of H()){let n=J(t.def.color);n!==null&&e.push(n)}return e}function mr(e=!1){let t=pr(),n=Math.random()*360;if(t.length){let e=-1,r=Math.random()*10;for(let i=0;i<36;i++){let a=(r+i*10)%360,o=Math.min(...t.map(e=>dr(a,e)));o>e&&(e=o,n=a)}}return e?ur(n,.95,.5):ur(n,.9,.62)}function X(e,t){return(e.offset??0)+t*p/Math.max(3,Math.round(e.sides))}function hr(e){return e.nose===`edge`?-Math.PI/Math.max(3,Math.round(e.sides)):0}function gr(e,t,n){if(t<=1)return 1;let r=Math.max(0,Math.cos(Math.max(1,Math.round(n))*e));return 1+(t-1)*r**6}function Z(e){return e.aspect>1?Math.max(1,Math.round(e.aspectSymmetry)):0}function _r(e,t){let n=Z(e);return{angle:n?t%n*p/n:0,radius:e.r*e.aspect}}function vr(e,t){let n=Math.max(3,Math.round(e.sides)),r=(t%n+n)%n,i=t=>{let r=(t%n+n)%n,i=X(e,r),a=e.vertexScales?e.vertexScales[r%e.vertexScales.length]??1:1;return e.r*a*gr(i,e.aspect,e.aspectSymmetry)},a=X(e,r)+Math.PI/n,o=(i(r)+i(r+1))/2;return{angle:a,radius:e.spikes>0?o*(1+e.spikes*1.6):br(e,a)}}function yr(e,t=!1){let n=Math.max(3,Math.round(e.sides)),r=[];for(let t=0;t<n;t++){let n=X(e,t),i=e.vertexScales?e.vertexScales[t%e.vertexScales.length]??1:1;r.push({angle:n,radius:e.r*i*gr(n,e.aspect,e.aspectSymmetry)})}let i=Z(e);for(let t=0;t<i;t++){let n=_r(e,t);r.some(e=>Math.abs((e.angle-n.angle+Math.PI)%p-Math.PI)<.001)||r.push(n)}if(t&&e.spikes>0)for(let t=0;t<n;t++){let n=vr(e,t),i=r.find(e=>Math.abs((e.angle-n.angle+Math.PI)%p-Math.PI)<.001);i?i.radius=Math.max(i.radius,n.radius):r.push(n)}for(let e of r)e.angle=(e.angle%p+p)%p;return r.sort((e,t)=>e.angle-t.angle),r}function br(e,t){let n=yr(e),r=n.length,i=n[0].angle,a=i+((t-i)%p+p)%p,o=Math.cos(a),s=Math.sin(a);for(let e=0;e<r;e++){let t=n[e],i=n[(e+1)%r],c=e+1<r?i.angle:i.angle+p;if(a<t.angle||a>=c)continue;let l=Math.cos(t.angle)*t.radius,u=Math.sin(t.angle)*t.radius,d=Math.cos(c)*i.radius,f=Math.sin(c)*i.radius,m=(d-l)*s-(f-u)*o;if(Math.abs(m)<1e-9)return(t.radius+i.radius)/2;let h=-(l*s-u*o)/m;return(l+h*(d-l))*o+(u+h*(f-u))*s}return e.r}function xr(e){return e.r*Math.max(1,e.aspect)}function Sr(e){if(typeof e==`number`)return Number.isFinite(e)?{kind:`edge`,k:Math.round(e)}:null;let t=e.trim().toLowerCase();if(t===`all`||t===`edges`)return{kind:`all-edges`};if(t===`corners`||t===`vertices`)return{kind:`all-corners`};if(t===`tips`||t===`arms`)return{kind:`all-tips`};if(t===`spikes`)return{kind:`all-spikes`};if(t===`tipk`)return{kind:`all-tips`};if(t===`cornerk`||t===`vertexk`)return{kind:`all-corners`};if(t===`spikek`)return{kind:`all-spikes`};let n=/^tip\s*(\d+)$/.exec(t);if(n)return{kind:`tip`,k:Number(n[1])};let r=/^spike\s*(\d+)$/.exec(t);if(r)return{kind:`spike`,k:Number(r[1])};let i=/^(?:corner|vertex)\s*(\d+)$/.exec(t);if(i)return{kind:`corner`,k:Number(i[1])};let a=/^(?:edge\s*)?(\d+)$/.exec(t);return a?{kind:`edge`,k:Number(a[1])}:null}function Cr(e){switch(e.kind){case`edge`:return String(e.k);case`corner`:return`corner${e.k}`;case`tip`:return`tip${e.k}`;case`spike`:return`spike${e.k}`;case`all-edges`:return`all`;case`all-corners`:return`corners`;case`all-tips`:return`tips`;case`all-spikes`:return`spikes`}}function wr(e,t,n,r){let i=Math.max(3,Math.round(e.sides)),a={sides:i,r:n,aspect:e.aspect??1,aspectSymmetry:e.aspectSymmetry??2,spikes:e.spikes??0,vertexScales:r,offset:hr(e)},o=e=>{let t=(e%i+i)%i,o=X(a,t);return n*(r?r[t%r.length]??1:1)*gr(o,a.aspect,a.aspectSymmetry)},s=e=>{let t=(e%i+i)%i;return{angle:X(a,t),radius:o(t)}},c=e=>{let t=(e%i+i)%i,n=X(a,t)+Math.PI/i;return{angle:n,radius:br(a,n)}},l=e=>vr(a,e),u=Sr(t);if(!u)return[];let d=Z(a);if(u.kind===`all-edges`)return Array.from({length:i},(e,t)=>c(t));if(u.kind===`all-corners`)return Array.from({length:i},(e,t)=>s(t));if(u.kind===`all-spikes`)return Array.from({length:i},(e,t)=>l(t));if(u.kind===`all-tips`)return Array.from({length:d},(e,t)=>_r(a,t));let f=Math.max(1,Math.round(e.symmetry??1)),p=u.kind===`tip`?d:i;if(!p)return[];let m=a.offset!==0,h=(u.kind===`edge`||u.kind===`spike`)!==m,g=e=>(u.kind===`tip`?p-e:h?p-1-e:p-e)%p,_=new Set;for(let t=0;t<f;t++){let n=((u.k+Math.round(t*p/f))%p+p)%p;_.add(n),e.mirror&&_.add((g(n)%p+p)%p)}return[..._].sort((e,t)=>e-t).map(e=>u.kind===`tip`?_r(a,e):u.kind===`corner`?s(e):u.kind===`spike`?l(e):c(e))}function Tr(e,t=e.partScale??1,n=0,r,i=e.custom?8:6){if(!e.parts||!e.parts.length)return null;let a=Math.max(3,Math.round(e.sides)),o=e.radius*t,s=[{dx:0,dy:0,rot:0,sides:a,r:o,color:e.color,spikes:e.spikes??0,aspect:e.aspect??1,aspectSymmetry:e.aspectSymmetry??2,vertexScales:e.vertexScales,offset:hr(e),ref:``,depth:0}],c=new Map,l=new Map;e.parts.forEach((e,t)=>{let n=String(e.mount).toLowerCase();c.set(n,[...c.get(n)??[],t]);let r=Sr(e.mount);r&&`k`in r&&l.set(r.kind,new Set([...l.get(r.kind)??[],r.k]))});let u=e=>{let t=Sr(e);return t?.kind===`all-edges`?`edge`:t?.kind===`all-corners`?`corner`:t?.kind===`all-tips`?`tip`:t?.kind===`all-spikes`?`spike`:null};return e.parts.forEach((a,d)=>{let f=Tn(a.ref);if(!f||f.enemyClass===`boss`||f.name===e.name)return;let p=a.parts?.length?{...f,parts:a.parts}:f;!q(e.color)&&q(f.color)&&(p={...p,color:lr(e.color,d)});let m=c.get(String(a.mount).toLowerCase())??[d],h=m.indexOf(d),g=u(a.mount),_=g?l.get(g):void 0;wr(e,a.mount,o,r).forEach((e,r)=>{if(_?.has(r)||m.length>1&&r%m.length!==h)return;let a=e.angle,o=p.radius*t,c=e.radius+o*.65,l=Math.cos(a)*c,u=Math.sin(a)*c;if(s.push({dx:l,dy:u,rot:a,sides:p.sides,r:o,color:p.color,spikes:p.spikes??0,aspect:p.aspect??1,aspectSymmetry:p.aspectSymmetry??2,vertexScales:p.vertexScales,offset:hr(p),ref:p.name,detach:p,depth:1}),n+1<i){let e=Tr(p,t,n+1,void 0,i);if(e){let t=Math.cos(a),n=Math.sin(a);for(let r of e.slice(1))s.push({...r,dx:l+r.dx*t-r.dy*n,dy:u+r.dx*n+r.dy*t,rot:a+r.rot,detach:void 0,depth:r.depth+1})}}})}),s.length>1?s:null}function Er(e){let t=0;for(let n of e)t=Math.max(t,Math.hypot(n.dx,n.dy)+xr(n));return t}function Dr(e,t){let n=Math.cos(e.rot),r=Math.sin(e.rot);return{x:e.x+t.dx*n-t.dy*r,y:e.y+t.dx*r+t.dy*n}}function Or(e){return(e??[]).map((e,t)=>({i:t,dx:e.dx,dy:e.dy,sides:e.sides,r:e.r,ref:e.ref,fires:e.depth>0&&rr(e.ref)}))}function kr(e){let t=yr(e,!0),n=new Float64Array(t.length*2),r=0;return t.forEach((e,t)=>{n[t*2]=Math.cos(e.angle)*e.radius,n[t*2+1]=Math.sin(e.angle)*e.radius,r=Math.max(r,e.radius)}),{verts:n,boundR:r}}function Ar(e,t,n){if(!t){let{verts:t,boundR:r}=kr({sides:e.sides,r:e.radius,aspect:e.aspect??1,aspectSymmetry:e.aspectSymmetry??2,spikes:e.spikes??0,vertexScales:n,offset:hr(e)});return[{dx:0,dy:0,rot:0,verts:t,boundR:r}]}return t.map(e=>{let{verts:t,boundR:r}=kr({...e,vertexScales:e.depth===0?n:e.vertexScales});return{dx:e.dx,dy:e.dy,rot:e.rot,verts:t,boundR:r}})}function jr(e){let t=0;for(let n of e)t=Math.max(t,Math.hypot(n.dx,n.dy)+n.boundR);return t}function Mr(e,t,n,r){let i=e.length/2,a=!1,o=r*r;for(let r=0,s=i-1;r<i;s=r++){let i=e[r*2],c=e[r*2+1],l=e[s*2],u=e[s*2+1];c>n!=u>n&&t<(l-i)*(n-c)/(u-c)+i&&(a=!a);let d=l-i,f=u-c,p=d*d+f*f||1,m=Math.max(0,Math.min(1,((t-i)*d+(n-c)*f)/p)),h=i+d*m-t,g=c+f*m-n;if(h*h+g*g<o)return!0}return a}function Nr(e,t,n,r){let i=Math.cos(-e.rot),a=Math.sin(-e.rot),o=n-e.x,s=r-e.y,c=o*i-s*a,l=o*a+s*i,u=c-t.dx,d=l-t.dy,f=Math.cos(-t.rot),p=Math.sin(-t.rot);return{lx:u*f-d*p,ly:u*p+d*f}}var Pr=[];function Fr(e){let t=e.llm;return t?{list:t.colliders,extent:t.extent}:{list:Pr,extent:e.r}}function Ir(e,t,n,r){let{list:i,extent:a}=Fr(e);if(!i.length){let i=e.r+r;return(t-e.x)*(t-e.x)+(n-e.y)*(n-e.y)<i*i}let o=a+r;if((t-e.x)*(t-e.x)+(n-e.y)*(n-e.y)>o*o)return!1;for(let a of i){let{lx:i,ly:o}=Nr(e,a,t,n),s=a.boundR+r;if(!(i*i+o*o>s*s)&&Mr(a.verts,i,o,r))return!0}return!1}function Lr(e,t,n){let{list:r}=Fr(e),i={d2:1/0,x:e.x,y:e.y,nx:0,ny:0};if(!r.length){let r=Math.hypot(t-e.x,n-e.y)||1,i=(t-e.x)/r,a=(n-e.y)/r;return{x:e.x+i*e.r,y:e.y+a*e.r,nx:i,ny:a}}for(let a of r){let{lx:r,ly:o}=Nr(e,a,t,n),s=a.verts,c=s.length/2;for(let t=0,n=c-1;t<c;n=t++){let c=s[t*2],l=s[t*2+1],u=s[n*2],d=s[n*2+1],f=u-c,p=d-l,m=f*f+p*p||1,h=Math.max(0,Math.min(1,((r-c)*f+(o-l)*p)/m)),g=c+f*h,_=l+p*h,v=(g-r)*(g-r)+(_-o)*(_-o);if(v<i.d2){let t=Math.sqrt(m),n=p/t,r=-f/t;n*g+r*_<0&&(n=-n,r=-r);let o=e.rot+a.rot,s=Math.cos(o),c=Math.sin(o),l=Math.cos(e.rot),u=Math.sin(e.rot);i={d2:v,x:e.x+(a.dx*l-a.dy*u)+(g*s-_*c),y:e.y+(a.dx*u+a.dy*l)+(g*c+_*s),nx:n*s-r*c,ny:n*c+r*s}}}}return{x:i.x,y:i.y,nx:i.nx,ny:i.ny}}var Rr=66,zr=900,Br=3e3,Vr=900,Hr=16,Ur=1.6,Wr=520,Gr=3.5,Kr=3.5,qr=1,Jr=40,Yr=.25,Xr=3,Q=70,Zr=5,Qr=2,$r=4,ei={large:$r,medium:$r/2,small:$r/4,tiny:$r/8,boss:$r},ti=8,ni=$r,ri={tiny:0,small:0,medium:3,large:6,boss:10},ii=60,ai=.1,oi=.4,si=3,ci=3,li=4,ui=1.5,di=Gr*.5,fi=.7,pi=.5,mi=2,hi=3,gi=.08,_i=8,vi=3,yi=3,bi=2.2,xi=.75,Si=12,Ci=2,wi=45,Ti=.28,Ei=null,Di=null,Oi=new Map;function ki(){return Di||=URL.createObjectURL(new Blob([Yt],{type:`text/javascript`})),Di}function Ai(e){if(e.bundleUrl)return e.bundleUrl;if(!e.bundle)return null;let t=Oi.get(e.bundle);return t||(t=URL.createObjectURL(new Blob([e.bundle],{type:`text/javascript`})),Oi.set(e.bundle,t)),t}function ji(){return Ei||=URL.createObjectURL(new Blob([Jt],{type:`text/javascript`})),Ei}function Mi(){let e=30,t=30;for(let n=0;n<8;n++){let n=h(0,3);if(n===0?(e=m(30,d.W-30),t=30):n===1?(e=m(30,d.W-30),t=d.H-30):n===2?(e=30,t=m(30,d.H-30)):(e=d.W-30,t=m(30,d.H-30)),_(e,t,d.player.x,d.player.y)>9e4)break}return{x:e,y:t}}var Ni={shoot:!1,shootFrom:[],dash:!1,blink:!1,shield:!1,spawn:!1},Pi=90,Fi=2500,Ii=150,Li=40,Ri=null,zi=null,Bi=Promise.resolve(),Vi=``;function Hi(){Ri&&=(Ri.terminate(),null)}function Ui(e){return{ok:!1,reason:e,moved:0,pathLen:0,shots:0,fingerprint:null,aimAlign:0,used:Ni,stateTrace:null}}function Wi(e){return new Promise(t=>{if(!Ri){Ri=new Worker(ji());let e=`${Math.random().toString(36).slice(2)}${Math.random().toString(36).slice(2)}`;Vi=e,Ri.postMessage({type:`nonce`,nonce:e}),Ri.onmessage=e=>{let t=e.data;if(t.type!==`fatal`&&t.type!==`simResult`||t.nonce!==Vi)return;let n=zi;if(zi=null,!n)return;if(t.type===`fatal`){Hi(),n(Ui(String(t.error??`crashed`).slice(0,140)));return}let r=t.moved??0,i=t.pathLen??0,a=t.spread??0;n(i<Ii||a<Li?{ok:!1,reason:`barely moved (path `+Math.round(i)+`px, never further than `+Math.round(a)+`px from spawn in 6s)`,moved:r,pathLen:i,shots:t.shots??0,fingerprint:t.fingerprint??null,aimAlign:t.aimAlign??0,used:t.used??Ni,stateTrace:t.stateTrace??null}:{ok:!0,reason:``,moved:r,pathLen:i,shots:t.shots??0,fingerprint:t.fingerprint??null,aimAlign:t.aimAlign??0,used:t.used??Ni,stateTrace:t.stateTrace??null})},Ri.onerror=()=>{Hi();let e=zi;zi=null,e?.(Ui(`worker script error`))}}let n=setTimeout(()=>{Hi();let e=zi;zi=null,e?.(Ui(`sim timed out (infinite loop?)`))},Fi);zi=e=>{clearTimeout(n),t(e)};let r=Or(Tr(e));if(e.program)Ri.postMessage({type:`sim-fst`,fstUrl:ki(),spec:e.program,speed:e.speed,steps:Pi,parts:r});else{let i=Ai(e);if(!i){clearTimeout(n),zi=null,t(Ui(`missing brain bundle or FST program`));return}Ri.postMessage({type:`sim-bundled`,url:i,speed:e.speed,steps:Pi,parts:r})}})}function Gi(e){let t=Bi.then(()=>Wi(e));return Bi=t.then(()=>void 0,()=>void 0),t}var Ki=new Map,qi=null;function Ji(){return qi||=(async()=>{for(let e of Cn()){if(e.enemyClass===`boss`)continue;let t=await Gi(e);t.fingerprint?Ki.set(e.name,t.fingerprint):V(!1,`${e.name}: roster fingerprint failed (${t.reason})`)}})().catch(e=>{qi=null,V(!1,`roster fingerprints failed: `+String(e).slice(0,100))}),qi}function Yi(e,t){let n=[],r=e=>!t||W(e)===t;for(let t of Cn()){let i=Ki.get(t.name);i&&t.name!==e&&r(t)&&n.push({name:t.name,fingerprint:i})}for(let t of H())t.success&&t.fingerprint&&t.def.name!==e&&r(t.def)&&n.push({name:t.def.name,fingerprint:t.fingerprint});return n}function Xi(e){let t=Math.max(1,Math.round(e.symmetry??1)),n=Math.max(1,Math.round(e.sides/t)),r=e.irregularity??.25,i=Array.from({length:n},()=>{let e=Math.random()*2-1;return e<0?1+e*.65*r:1+e*r});if(e.mirror)for(let e=1;e<n;e++){let t=n-e;if(t>e){let n=(i[e]+i[t])/2;i[e]=n,i[t]=n}}return Array.from({length:e.sides},(e,t)=>i[t%n])}function Zi(e,t){let n=e.vertexScales??Xi(e),r=Tr(e,void 0,0,n),i=Ar(e,r,n),a={type:e.builtinType??`llm`,x:t.x,y:t.y,vx:0,vy:0,r:e.radius,hp:e.maxHp,maxHp:e.maxHp,speed:e.speed,points:e.points,color:e.color,sides:e.sides,rot:0,dead:!1,orbCd:0},o={worker:new Worker(ji()),def:e,cmds:[],vertexScales:n,sections:r,extent:jr(i),colliders:i,fireTime:0,evasiveTime:0,kbx:0,kby:0,ready:!1,lastAck:performance.now(),lastTickSent:0,bornPerf:performance.now(),bornAt:d.time,shootTimer:1.2,recorded:!1,dvx:0,dvy:0,dashDecay:Gr,dashTrail:0,dashCd:0,blinkCd:0,shieldCd:0,shieldUntil:0,spawnBank:ni,summoner:null,hitsSinceTick:0,blinkAt:0,blinkWindup:qr,blinkTo:null,chargeStart:0,chargeUntil:0,charged:!1,chargedAt:0,fireBank:0,burst:null,fireCooldown:null,blockedVerbs:new Set,fireTokens:qn[W(e)],idleTime:0,driftLogged:!1};if(a.llm=o,o.worker.onmessage=e=>{if(a.llm!==o)return;let t=e.data;if(t.type===`ready`)o.ready=!0,o.lastAck=performance.now();else if(t.type===`fatal`)ba(a,String(t.error??`unknown`).slice(0,140));else if(t.type===`ok`){o.lastAck=performance.now();let e=[],n=0;for(let r of Qi(t.cmds))if($i(o,r)&&(!o.link||r.c!==`acc`&&r.c!==`vel`&&r.c!==`dash`&&r.c!==`blink`)){if(r.c===`shoot`)o.shootTimer<=0&&n<6&&o.fireTokens>=1&&va(a,r.angle,r.speed)&&(--o.fireTokens,n++);else if(r.c===`shootHeavy`)o.shootTimer<=0&&n<6&&o.fireTokens>=vi&&va(a,r.angle,r.speed,void 0,!0)&&(o.fireTokens-=vi,n++);else if(r.c===`burst`){if(o.shootTimer<=0&&!o.burst&&n===0&&o.fireTokens>=1&&va(a,r.angle,r.speed)){--o.fireTokens,n++;let e=g(Math.round(r.count),1,_i)-1;e>0&&(o.burst={angle:r.angle,left:e,next:d.time+gi,speed:r.speed})}}else if(r.c===`charge`)o.chargeUntil||(o.chargeStart=d.time,o.chargeUntil=d.time+g(r.seconds,oi,si),o.charged=!1);else if(r.c===`shootFrom`){if(o.shootTimer<=0&&n<6&&o.fireTokens>=1){let e=o.sections?.[r.idx];e&&va(a,r.angle,r.speed,Dr(a,e))&&(--o.fireTokens,n++)}}else if(r.c===`dash`){if(o.dashCd<=0){o.dashCd=Ur;let e=sa(o),t=g(r.power,.2,1)*(e?ui:1);o.dvx+=Math.cos(r.angle)*Wr*t,o.dvy+=Math.sin(r.angle)*Wr*t,o.dashDecay=e?di:Gr,o.dashTrail=e?fi:0,O(a.x,a.y,a.color,e?16:8,e?260:160,2,.35)}}else if(r.c===`blink`)o.blinkCd<=0&&!o.blinkTo&&ta(a,r.x,r.y,sa(o)?pi:qr);else if(r.c===`fireRate`)o.fireCooldown=g(r.seconds,Yr,Xr);else if(r.c===`shield`){if(o.shieldCd<=0){o.shieldCd=Zr;let e=Qr*(sa(o)?mi:1);o.shieldUntil=d.time+g(r.seconds,.3,e),k(a.x,a.y,a.r*1.2)}}else if(r.c===`spawn`){let e=sa(o)?hi:0;for(let t=0;t<12&&fa(a);t++){let t=da(r.name,a);if(e<=0&&o.spawnBank<t)break;let n=la(r.name,a,a);if(!n)break;e>0?e--:o.spawnBank-=ei[W(n.llm.def)]}}else e.push(r)}n>0&&(o.shootTimer=Math.max(Yr,o.fireCooldown??o.def.attackCooldown)+(o.burst?o.burst.left*gi:0),I.enemyShoot(),sa(o)),o.cmds=e}},o.worker.onerror=()=>ba(a,`worker script error`),e.program)o.worker.postMessage({type:`init-fst`,fstUrl:ki(),spec:e.program});else{let t=Ai(e);t?o.worker.postMessage({type:`init-bundled`,url:t}):ba(a,`missing brain bundle or FST program`)}return a}function Qi(e){if(!Array.isArray(e))return[];let t=[],n=e=>typeof e==`number`&&Number.isFinite(e);for(let r of e.slice(0,64)){if(!r||typeof r!=`object`)continue;let e=r;switch(e.c){case`acc`:n(e.ax)&&n(e.ay)&&t.push({c:`acc`,ax:e.ax,ay:e.ay});break;case`vel`:n(e.vx)&&n(e.vy)&&t.push({c:`vel`,vx:e.vx,vy:e.vy});break;case`shoot`:n(e.angle)&&t.push({c:`shoot`,angle:e.angle,...n(e.speed)?{speed:e.speed}:{}});break;case`shootFrom`:n(e.idx)&&n(e.angle)&&t.push({c:`shootFrom`,idx:Math.round(e.idx),angle:e.angle,...n(e.speed)?{speed:e.speed}:{}});break;case`shootHeavy`:n(e.angle)&&t.push({c:`shootHeavy`,angle:e.angle,...n(e.speed)?{speed:e.speed}:{}});break;case`burst`:n(e.angle)&&t.push({c:`burst`,angle:e.angle,count:n(e.count)?e.count:4,...n(e.speed)?{speed:e.speed}:{}});break;case`charge`:t.push({c:`charge`,seconds:n(e.seconds)?e.seconds:1});break;case`dash`:n(e.angle)&&t.push({c:`dash`,angle:e.angle,power:n(e.power)?e.power:1});break;case`blink`:n(e.x)&&n(e.y)&&t.push({c:`blink`,x:e.x,y:e.y});break;case`shield`:t.push({c:`shield`,seconds:n(e.seconds)?e.seconds:1});break;case`spawn`:t.push({c:`spawn`,name:typeof e.name==`string`?e.name.slice(0,40):``});break;case`fireRate`:n(e.seconds)&&t.push({c:`fireRate`,seconds:e.seconds})}}return t}function $i(e,t){let n=e.def.features??[],r=null;if(t.c===`shoot`||t.c===`shootHeavy`||t.c===`burst`)r=`fire`;else if(t.c===`shootFrom`){let n=e.sections?.[t.idx];r=n&&n.depth>0&&rr(n.ref)?null:`fire`}else t.c===`dash`||t.c===`blink`||t.c===`shield`?r=t.c:t.c===`spawn`&&(r=`summon`);return!r||n.includes(r)?!0:(e.blockedVerbs.has(r)||(e.blockedVerbs.add(r),V(!1,`${e.def.name}: ignored ${r} — not in its declared features`)),!1)}function ea(e,t,n){let r=(t-e)%p;return r>Math.PI&&(r-=p),r<-Math.PI&&(r+=p),e+g(r,-n,n)}function ta(e,t,n,r){let i=e.llm,a=g(t,e.r,d.W-e.r),o=g(n,e.r,d.H-e.r),s=d.player,c=Math.hypot(a-s.x,o-s.y);if(c<Q){let t=c>.5?Math.atan2(o-s.y,a-s.x):m(0,p);a=g(s.x+Math.cos(t)*Q,e.r,d.W-e.r),o=g(s.y+Math.sin(t)*Q,e.r,d.H-e.r)}Math.hypot(a-s.x,o-s.y)>Math.hypot(e.x-s.x,e.y-s.y)+Jr&&(r*=.5),i.blinkCd=Kr,i.blinkTo={x:a,y:o},i.blinkWindup=r,i.blinkAt=d.time+r,k(e.x,e.y,e.r*.8)}function na(e){let t=e.llm,n=t.blinkTo;if(!n)return;t.blinkTo=null;let r={x:e.x,y:e.y};O(r.x,r.y,e.color,14,240,2.4,.4),d.lightningFx.push({x1:r.x,y1:r.y,x2:n.x,y2:n.y,life:.16,maxLife:.16}),e.x=n.x,e.y=n.y,t.chain&&Bn(e,n.x-r.x,n.y-r.y),e.vx=0,e.vy=0,t.dvx=0,t.dvy=0,t.kbx=0,t.kby=0,d.novas.push({x:e.x,y:e.y,R:e.r*2.6,life:.35,maxLife:.35,color:e.color}),k(e.x,e.y,e.r*1.4),I.dash()}function ra(e){return e.llm?.blinkTo??null}function ia(e){let t=e.llm;return t?.blinkTo?g(1-(t.blinkAt-d.time)/t.blinkWindup,0,1):0}function aa(e){let t=e.llm;return!t||!t.chargeUntil?0:t.charged?1:g((d.time-t.chargeStart)/(t.chargeUntil-t.chargeStart),0,.999)}function oa(e){let t=e.llm;return t?.charged?g(1-(d.time-t.chargedAt)/li,0,1):1}function sa(e){let t=e.charged;return e.charged=!1,e.chargeStart=0,e.chargeUntil=0,e.fireBank=0,t}function ca(e,t){let n=Tn(e),r={tiny:0,small:1,medium:2,large:3,boss:4},i=t.llm?r[W(t.llm.def)]:4,a=!!n?.snake&&n.enemyClass===`large`&&i===4;return(!n||n.enemyClass===`boss`||n.enemyClass===`large`&&!a||n.parts&&!a||r[W(n)]>=i)&&(n=kn()),n}function la(e,t,n=null){let r=ca(e,t),i=m(0,p),a=t.r+r.radius+6,o={x:g(t.x+Math.cos(i)*a,r.radius,d.W-r.radius),y:g(t.y+Math.sin(i)*a,r.radius,d.H-r.radius)},s=ma(r,o,{x:Math.cos(i)*160,y:Math.sin(i)*160});return s.llm&&(s.llm.summoner=n),ha(s),wn(r)&&Kt(r),k(o.x,o.y,r.radius),s}function ua(e){let t=0;for(let n of d.enemies)!n.dead&&n.llm?.summoner===e&&t++;return t}function da(e,t){return ei[W(ca(e,t))]}function fa(e){return!!e.llm&&ua(e)<ri[W(e.llm.def)]&&d.enemies.length<ii}function pa(e){let t=e.llm;if(!t)return!1;if(t.shieldUntil>d.time)return!0;let n=t.link?.head;return!!n&&!n.dead&&!!n.llm&&n.llm.shieldUntil>d.time}function ma(e,t,n){let r=Zi(e,t??Mi());return n&&(r.vx=n.x,r.vy=n.y),e.toughness!==void 0&&e.enemyClass!==`boss`&&(r.maxHp=sr(e),r.hp=r.maxHp),d.enemies.push(r),an(r.maxHp),e.snake&&Rn(r),r}function ha(e){if(e.llm?.def.toughness!==void 0||e.llm?.def.custom)return;let t=1+Math.min(d.wave,20)*.06;e.maxHp=Math.max(1,Math.round(e.maxHp*t)),e.hp=e.maxHp}function ga(e){let t=Zi(e,Mi());return ha(t),d.enemies.push(t),e.snake&&Rn(t),Kt(e),A(t.x,t.y-30,e.name,e.color,16,2),I.wave(),t}function _a(e){let t=e.llm,n=d.player,r=[];for(let t of d.bullets){if(t.dead)continue;let n=_(t.x,t.y,e.x,e.y);n<67600&&r.push({x:t.x,y:t.y,vx:t.vx,vy:t.vy,d2:n})}r.sort((e,t)=>e.d2-t.d2);let i=[],a=t.def.name,o=0;for(let t of d.enemies){if(t===e||t.dead)continue;let n=_(t.x,t.y,e.x,e.y);if(n<16e4){let e=t.llm?.def.name??t.type.toUpperCase();e===a&&o++,i.push({x:t.x,y:t.y,vx:t.vx,vy:t.vy,name:e,r:t.r,d2:n})}}i.sort((e,t)=>e.d2-t.d2);let s=t.hitsSinceTick;return t.hitsSinceTick=0,{x:e.x,y:e.y,vx:e.vx,vy:e.vy,hp:e.hp,maxHp:e.maxHp,age:d.time-t.bornAt,time:d.time,wave:d.wave,canShoot:t.shootTimer<=0&&t.fireTokens>=1&&!t.burst,player:{x:n.x,y:n.y,vx:n.vx,vy:n.vy,hp:n.hp,maxHp:n.maxHp,alive:n.alive},arena:{w:d.W,h:d.H},threats:r.slice(0,8).map(({x:e,y:t,vx:n,vy:r})=>({x:e,y:t,vx:n,vy:r})),name:a,allies:i.slice(0,6).map(({x:e,y:t,vx:n,vy:r,name:i,r:a})=>({x:e,y:t,vx:n,vy:r,name:i,r:a})),nearby:i.length,kin:o,hitsTaken:s,canDash:t.dashCd<=0,canBlink:t.blinkCd<=0,canShield:t.shieldCd<=0,canSpawn:t.spawnBank>=ei.tiny&&fa(e),charge:aa(e),playerAngle:n.angle,parts:Or(t.sections),stats:{dps:Qt(),kills:d.stats.waveKills},avgSpawnHp:on(),upgradeCount:Object.keys(Ee).reduce((e,t)=>e+(d.owned[t]||0),0)}}function va(e,t,n,r,i=!1){let a=e.llm,o=0;for(let t of d.eBullets)!t.dead&&t.owner===e&&o++;if(o>=Hr)return!1;let s=g(n??a.def.bulletSpeed,80,480)*(i?xi:1),c=g(a.def.bulletSize??5,2,10)*(i?bi:1),l=t+m(-.03,.03),u=r?.x??e.x,f=r?.y??e.y;return d.eBullets.push({x:u,y:f,vx:Math.cos(l)*s,vy:Math.sin(l)*s,life:5,r:c,owner:e,...i?{heavy:!0,hp:yi}:{},dead:!1}),k(u,f,i?16:8),!0}function ya(e,t){let n=e.llm;if(!n)return;if(n.link){let e=n.link.head;(e.dead||!e.llm?.chain)&&(n.link=void 0,n.bornAt=d.time)}let r=!!n.link,i=r?ai:1,a=performance.now();if(!n.ready&&a-n.bornPerf>Br){ba(e,`init timeout`);return}if(n.ready&&a-n.lastAck>zr&&a-n.lastTickSent<=zr){ba(e,`tick timeout (possible infinite loop)`);return}n.ready&&a-n.lastTickSent>=Rr&&(n.lastAck>=n.lastTickSent&&(n.lastAck=a),n.lastTickSent=a,n.worker.postMessage({type:`tick`,state:_a(e)})),Te()&&(n.fireTime+=t);{let r=e.r+12,i=e.x<=r||e.x>=d.W-r||e.y<=r||e.y>=d.H-r,a=d.player.x-e.x,o=d.player.y-e.y,s=Math.hypot(a,o)||1,c=Math.hypot(e.vx,e.vy),l=s>300&&c>20&&(e.vx*a+e.vy*o)/(s*c)<-.5;(i||l)&&(n.evasiveTime+=t)}n.shootTimer=Math.max(0,n.shootTimer-t*i),n.dashCd=Math.max(0,n.dashCd-t),n.blinkCd=Math.max(0,n.blinkCd-t);let o=qn[W(n.def)];if(n.chargeUntil&&(n.fireBank=Math.min(o*ci,o*(Math.min(d.time,n.chargeUntil)-n.chargeStart)),!n.charged&&d.time>=n.chargeUntil?(n.charged=!0,n.chargedAt=d.time,k(e.x,e.y,n.extent*1.4)):n.charged&&d.time-n.chargedAt>=li&&(sa(n),O(e.x,e.y,e.color,10,90,1.5,.4)),Math.random()<t*30)){let t=m(0,p),r=n.extent*2.4,i=.3;d.particles.push({x:e.x+Math.cos(t)*r,y:e.y+Math.sin(t)*r,vx:-Math.cos(t)*r/i,vy:-Math.sin(t)*r/i,life:i,maxLife:i,color:e.color,s:1.6,drag:0})}let s=o+n.fireBank;for(n.fireTokens=Math.min(Math.max(s,n.fireTokens),n.fireTokens+o*t*i);n.burst&&d.time>=n.burst.next;)n.fireTokens>=1&&va(e,n.burst.angle,n.burst.speed)?(--n.fireTokens,n.burst.left--,n.burst.next+=gi,n.burst.left<=0&&(n.burst=null)):n.burst=null;if(n.blinkTo){let r=Math.exp(-12*t);e.vx*=r,e.vy*=r,n.dvx*=r,n.dvy*=r,n.kbx*=r,n.kby*=r,n.cmds=n.cmds.filter(e=>e.c!==`acc`&&e.c!==`vel`),d.time>=n.blinkAt&&na(e)}if(n.shieldCd=Math.max(0,n.shieldCd-t*i),n.spawnBank=Math.min(ti,n.spawnBank+t*i),r)return;for(let r of n.cmds)if(r.c===`acc`)e.vx+=g(r.ax,-1,1)*Vr*t,e.vy+=g(r.ay,-1,1)*Vr*t;else if(r.c===`vel`){let t=Math.min(1,e.speed/(Math.hypot(r.vx,r.vy)||1));e.vx=r.vx*t,e.vy=r.vy*t}if(d.time-n.bornAt>=.4){let n=Math.exp(-.6*t);e.vx*=n,e.vy*=n;let r=Math.hypot(e.vx,e.vy);r>e.speed&&(e.vx*=e.speed/r,e.vy*=e.speed/r)}e.x+=n.kbx*t,e.y+=n.kby*t;let c=Math.exp(-8*t);n.kbx*=c,n.kby*=c,e.x+=n.dvx*t,e.y+=n.dvy*t;let l=Math.exp(-n.dashDecay*t);if(n.dvx*=l,n.dvy*=l,n.dashTrail>0){n.dashTrail-=t;let r=Math.atan2(-n.dvy,-n.dvx);for(let t=0;t<2;t++){let t=r+m(-.4,.4),n=m(30,120),i=m(.2,.4);d.particles.push({x:e.x+m(-3,3),y:e.y+m(-3,3),vx:Math.cos(t)*n,vy:Math.sin(t)*n,life:i,maxLife:i,color:e.color,s:m(1.5,3),drag:3})}}if(e.x+=e.vx*t,e.y+=e.vy*t,d.time-n.bornAt>=.5&&!n.blinkTo&&(n.idleTime=Math.hypot(e.vx,e.vy)+Math.hypot(n.dvx,n.dvy)>Si?0:n.idleTime+t,n.idleTime>=Ci)){let r=d.W/2,i=d.H/2,a=r-e.x,o=i-e.y,s=Math.hypot(a,o)||1;s>Ti*Math.min(d.W,d.H)&&(e.x+=a/s*wi*t,e.y+=o/s*wi*t,n.driftLogged||(n.driftLogged=!0,V(null,`${n.def.name}: idle at the arena edge — drifting toward the center`,!0)))}(e.x<e.r&&e.vx<0||e.x>d.W-e.r&&e.vx>0)&&(e.vx*=-.6),(e.y<e.r&&e.vy<0||e.y>d.H-e.r&&e.vy>0)&&(e.vy*=-.6),n.chain&&Hn(e,t),e.x=g(e.x,e.r,d.W-e.r),e.y=g(e.y,e.r,d.H-e.r);let u=n.def.facing??`spin`;u===`player`?e.rot=ea(e.rot,Math.atan2(d.player.y-e.y,d.player.x-e.x),8*t):u===`heading`?Math.hypot(e.vx,e.vy)>12&&(e.rot=ea(e.rot,Math.atan2(e.vy,e.vx),10*t)):e.rot+=t*2}function ba(e,t){if(!e.llm)return;let n=e.llm.def.name;e.llm.chain&&Vn(e),xa(e,{failed:!0,reason:t}),e.dead=!0,V(!1,`${n} malfunctioned in the arena: ${t}`),O(e.x,e.y,`#ff5cf4`,20,300,3.5,.6),k(e.x,e.y,24),A(e.x,e.y-e.r-12,`MALFUNCTION`,`#ff5cf4`,14,1.2),I.boom(!1)}function xa(e,t={}){let n=e.llm;if(n){if(e.llm=void 0,!n.recorded){n.recorded=!0;let e=d.time-n.bornAt,r=!t.failed;n.def.builtinType&&ln(n.fireTime),qt(n.def.name,{success:r,ageSeconds:e,reason:t.failed?t.reason??`unknown failure`:``,fireTime:n.fireTime,evasiveTime:n.evasiveTime})}n.worker.terminate()}}function Sa(){for(let e of d.enemies)e.llm&&xa(e,{reason:`run ended`})}var Ca=.75,wa=.2;function Ta(e,t,n=!1){if(pa(e))return O(e.x,e.y,`#9ff7ff`,3,160,1.8,.2),!1;let r=t,i=n?[]:Un(e).filter(e=>!e.dead);if(i.length){let e=Math.min(wa*t,Ca*t/i.length);for(let t of i)r-=e,Ta(t,e,!0),t.hp<=0&&!t.dead&&ka(t,!0)}return Xt(Math.min(r,e.hp)),e.hp-=r,e.llm&&(e.llm.hitsSinceTick+=r),!0}function Ea(e,t,n){let r=pn(e),i=ma(r,{x:t,y:n}),a=r.maxHp;return d.wave>=6&&e!==`splitter`&&e!==`mini`&&e!==`swarm`&&a++,d.wave>=9&&e===`splitter`&&a++,i.hp=a,i.maxHp=a,i.speed=r.speed+Math.min(d.wave,15)*5,i}var Da=Mi;function Oa(e,t,n){let r=null,i=n===void 0?1/0:n*n;for(let n of d.enemies){if(n.dead)continue;let a=_(e,t,n.x,n.y);a<i&&(i=a,r=n)}return r}function ka(e,t,n){Zt();let r=e.llm?.def,i=e.llm?.sections??null;if(e.llm?.chain&&Vn(e),e.llm&&xa(e,{reason:`killed in combat`}),e.dead=!0,O(e.x,e.y,e.color,14+Math.floor(e.r),e.r*12,e.r*.45,.7),O(e.x,e.y,`#ffffff`,6,e.r*10,2.5,.3),k(e.x,e.y,e.r*1.7),d.shake=Math.min(26,d.shake+(e.r>20?9:4)),I.boom(e.r>20),t){d.combo++,d.comboTimer=2.5,d.multiplier=Math.min(1+Math.floor(d.combo/4),9);let t=e.points*d.multiplier;d.score+=t,A(e.x,e.y-e.r,`+`+t,e.color,15),Ve(e.x,e.y)}let a=f(`shrapnel`);if(a&&!n){let t=a>=2?8:5;for(let n=0;n<t;n++){let t=m(0,p),n=m(300,440);d.bullets.push({x:e.x,y:e.y,vx:Math.cos(t)*n,vy:Math.sin(t)*n,life:.32,r:2.5,frag:!0,front:29,dead:!1})}}if(r&&i){let t=[];for(let n of i){if(n.depth!==1||!n.detach)continue;let r=Dr(e,n),i=Math.atan2(r.y-e.y,r.x-e.x)||m(0,p),a=ma(n.detach,r,{x:Math.cos(i)*160,y:Math.sin(i)*160});ha(a),wn(n.detach)&&Kt(n.detach),t.push(a)}let n=Math.round(e.maxHp*.5),r=t.reduce((e,t)=>e+t.maxHp,0)||1;for(let e of t){let t=Math.round(n*e.maxHp/r);e.maxHp+=t,e.hp+=t}}if(r?.deathEffect===`ring`){let t=r.enemyClass??`medium`,n=t===`small`||t===`tiny`?3:8,i=Math.max(120,Math.min(r.bulletSpeed,300));for(let t=0;t<n;t++){let a=t/n*p+m(-.05,.05);d.eBullets.push({x:e.x,y:e.y,vx:Math.cos(a)*i,vy:Math.sin(a)*i,life:4,r:g(r.bulletSize??5,2,10),dead:!1})}k(e.x,e.y,e.r*2)}}var Aa=.6;function ja(e){if(!Se())return Oa(d.mouse.x,d.mouse.y);let t=null,n=1/0;for(let r of d.enemies){if(r.dead)continue;let i=_(e.x,e.y,r.x,r.y);if(i>=n)continue;let a=(Math.atan2(r.y-e.y,r.x-e.x)-e.angle)%p;a>Math.PI&&(a-=p),a<-Math.PI&&(a+=p),Math.abs(a)<=Aa&&(n=i,t=r)}return t??Oa(e.x,e.y)}function Ma(e){let t={x:e.x+Math.cos(e.angle)*14,y:e.y+Math.sin(e.angle)*14,angle:e.angle+m(-.3,.3),speed:280,vx:0,vy:0,target:ja(e),life:3,r:5,dead:!1};t.vx=Math.cos(t.angle)*t.speed,t.vy=Math.sin(t.angle)*t.speed,d.missiles.push(t),I.missileLaunch(),k(t.x,t.y,9)}function Na(e,t){if(e.dead)return;e.dead=!0;let n=f(`missiles`),r=n>=3?110:90,i=n>=3?4:3;k(e.x,e.y,36),O(e.x,e.y,`#ff9d2d`,30,400,4.5,.6),O(e.x,e.y,`#ffd24d`,16,320,3,.4),O(e.x,e.y,`#ffffff`,10,300,3,.3),d.shake=Math.min(26,d.shake+6);let a=f(`shrapnel`);if(a){let t=a>=2?8:5;for(let n=0;n<t;n++){let r=e.angle+(n/(t-1)-.5)+m(-.04,.04),i=m(300,440);d.bullets.push({x:e.x,y:e.y,vx:Math.cos(r)*i,vy:Math.sin(r)*i,life:.32,r:2.5,frag:!0,front:29,dead:!1})}}I.missileBoom();for(let n of d.enemies.slice()){if(n.dead)continue;let a=_(n.x,n.y,e.x,e.y);if(a<(r+n.r)*(r+n.r)){Ta(n,i);let r=Math.sqrt(a)||1;n.vx+=(n.x-e.x)/r*260,n.vy+=(n.y-e.y)/r*260,n.hp<=0&&ka(n,t)}}}function Pa(e,t){for(let n of d.missiles)if(!n.dead){if((!n.target||n.target.dead)&&(n.target=Oa(n.x,n.y)),n.target){let t=Math.atan2(n.target.y-n.y,n.target.x-n.x)-n.angle;for(;t>Math.PI;)t-=p;for(;t<-Math.PI;)t+=p;let r=7*e;n.angle+=g(t,-r,r)}if(n.speed=Math.min(760,n.speed+950*e),n.vx=Math.cos(n.angle)*n.speed,n.vy=Math.sin(n.angle)*n.speed,n.x+=n.vx*e,n.y+=n.vy*e,n.life-=e,d.particles.length<800){let e=n.x-Math.cos(n.angle)*8,t=n.y-Math.sin(n.angle)*8;d.particles.push({x:e,y:t,vx:m(-25,25)-n.vx*.04,vy:m(-25,25)-n.vy*.04,life:m(.2,.45),maxLife:.45,color:Math.random()<.55?`#8f9aab`:`#c7ced9`,s:m(1.5,3),drag:2}),Math.random()<.5&&d.particles.push({x:e,y:t,vx:m(-40,40),vy:m(-40,40),life:m(.08,.18),maxLife:.18,color:Math.random()<.5?`#ff9d2d`:`#ffd24d`,s:m(1,2.4),drag:3})}for(let e of d.enemies){if(e.dead)continue;let r=e.r+6;if(_(n.x,n.y,e.x,e.y)<r*r){Na(n,t);break}}!n.dead&&n.life<=0&&(n.x<-60||n.x>d.W+60||n.y<-60||n.y>d.H+60?n.dead=!0:Na(n,t))}d.missiles=d.missiles.filter(e=>!e.dead)}var Fa=[0,.14,-.14,.07,-.07,.21,-.21],Ia=[[1,0,0,0,0,0,0],[1,1,1,0,0,0,0],[2,1,1,0,0,0,0],[2,1,1,1,1,0,0]],La=7;function Ra(e,t){let n=[...Ia[Math.max(0,Math.min(3,e))]??Ia[0]];if(t){let e=Math.max(...Fa.filter((e,t)=>n[t]>0).map(Math.abs)),t=Fa.map((e,t)=>[Math.abs(e),t]).filter(([t,r])=>t>e+1e-9&&n[r]===0).sort((e,t)=>e[0]-t[0]);if(t.length>=2){let e=t[0][0];for(let[r,i]of t)Math.abs(r-e)<1e-9&&(n[i]+=1)}else for(let e=0;e<2;e++){let e=Math.min(...n.filter(e=>e>0)),t=n.findIndex(t=>t===e);n[t]+=1}}let r=[];return n.forEach((e,t)=>{for(let n=0;n<e;n++)r.push({off:Fa[t],lateral:(n-(e-1)/2)*La})}),r}function za(e){let t=Ia[Math.max(0,Math.min(3,e))]??Ia[0];return Fa.filter((e,n)=>t[n]>0)}function Ba(e){let t=f(`sentry`);for(d.turretAngle+=e*.7;d.turretFire.length<t;)d.turretFire.push(m(0,.9));for(;d.turretAim.length<t;)d.turretAim.push(0);for(let n=0;n<t;n++){let r=(d.turretFire[n]??0)-e;d.turretFire[n]=r;let i=d.turretAngle+n*p/t,a=d.player.x+Math.cos(i)*46,o=d.player.y+Math.sin(i)*46,s=d.player.alive?Oa(a,o,840):null,c=s?Math.atan2(s.y-o,s.x-a):i;if(d.turretAim[n]=c,r<=0){if(s){d.turretFire[n]=1.15*(1-.2*f(`fire`));let e=a+Math.cos(c)*13,t=o+Math.sin(c)*13;for(let n of za(f(`spread`))){let r=c+n;d.turretBullets.push({x:e,y:t,vx:Math.cos(r)*400,vy:Math.sin(r)*400,life:3.4,r:4,front:44,pierce:!0,dead:!1})}k(e,t,6),I.turret()}else d.turretFire[n]=.3}}}function Va(e){let t=f(`pdefense`);if(!t||!d.player.alive||(d.pdTimer-=e,d.pdTimer>0||!d.eBullets.length))return;let n=t>=2?240:170,r=t>=2?2:1;d.pdTimer=.22,d.eBullets.sort((e,t)=>_(e.x,e.y,d.player.x,d.player.y)-_(t.x,t.y,d.player.x,d.player.y));for(let e of d.eBullets){if(r<=0)break;e.dead||_(e.x,e.y,d.player.x,d.player.y)<n*n&&(e.hp=(e.hp??1)-1,e.hp<=0&&(e.dead=!0),r--,d.lightningFx.push({x1:d.player.x,y1:d.player.y,x2:e.x,y2:e.y,life:.12,maxLife:.12}),O(e.x,e.y,`#8ef7ff`,6,160,2,.3),k(e.x,e.y,6),I.pdef())}}function Ha(e){let t=f(`laser`);if(d.laserActive=!!(t&&d.player.alive&&Te()),!d.laserActive||(d.laserTick-=e,d.laserTick>0))return;d.laserTick=[0,.09,.06,.045][t]??.09;let n=d.player.angle,r=Ie(),i=[0,5,9,12][t]??5,a=d.player.x+Math.cos(n)*r,o=d.player.y+Math.sin(n)*r;for(let e of d.enemies.slice())e.dead||y(d.player.x,d.player.y,a,o,e.x,e.y)<e.r+i&&(Ta(e,1),e.vx+=Math.cos(n)*14,e.vy+=Math.sin(n)*14,O(e.x,e.y,Le(),2,140,1.8,.2),e.hp<=0&&ka(e,!0),Xa(e.x,e.y));for(let e of d.eBullets)!e.dead&&y(d.player.x,d.player.y,a,o,e.x,e.y)<e.r+i+2&&(e.hp=(e.hp??1)-1,e.hp<=0&&(e.dead=!0),O(e.x,e.y,Le(),3,120,1.5,.2))}var Ua=3,Wa=.55*Ua,Ga=[],$={anchorR:80,seekRange:200,seekAccel:12e3,through:40,springWhileSeeking:.35,springK:90,damp:3,maxSpeed:1600,leash:230,parentCoupling:10};function Ka(){Ga=[]}function qa(e,t){let n=d.orbAngle+e*p/t;return{x:d.player.x+Math.cos(n)*$.anchorR,y:d.player.y+Math.sin(n)*$.anchorR}}function Ja(){let e=f(`orbs`),t=[];for(let n=0;n<e;n++){let r=Ga[n];t.push(r?{x:r.x,y:r.y,charge:r.charge}:{...qa(n,e),charge:0})}return t}function Ya(e){let t=f(`orbs`);if(t&&d.player.alive){Ga.length>t&&(Ga.length=t),d.orbAngle+=e*1.7;for(let n=0;n<t;n++){let r=d.player,i=qa(n,t),a=Ga[n];a||(a={x:i.x,y:i.y,vx:0,vy:0,charge:0},Ga[n]=a),a.charge=Math.min(1,a.charge+e/(Wa*(1-.2*f(`fire`))));let o=a.charge>=1;a.vx+=(r.vx-a.vx)*$.parentCoupling*e,a.vy+=(r.vy-a.vy)*$.parentCoupling*e;let s=o?Oa(a.x,a.y,$.seekRange):null;if(s){let t=s.x-a.x,n=s.y-a.y,r=Math.hypot(t,n)||1,i=t+t/r*$.through,o=n+n/r*$.through,c=Math.hypot(i,o)||1;a.vx+=i/c*$.seekAccel*e,a.vy+=o/c*$.seekAccel*e}let c=$.springK*(s?$.springWhileSeeking:1);a.vx+=(i.x-a.x)*c*e,a.vy+=(i.y-a.y)*c*e;let l=Math.exp(-$.damp*e);a.vx*=l,a.vy*=l;let u=Math.hypot(a.vx,a.vy);u>$.maxSpeed&&(a.vx*=$.maxSpeed/u,a.vy*=$.maxSpeed/u),a.x+=a.vx*e,a.y+=a.vy*e;let p=a.x-i.x,h=a.y-i.y,g=Math.hypot(p,h);if(g>$.leash){a.x=i.x+p/g*$.leash,a.y=i.y+h/g*$.leash;let e=p/g,t=h/g,n=a.vx*e+a.vy*t;n>0&&(a.vx-=n*e,a.vy-=n*t)}if(Math.random()<e*(6+14*a.charge)&&d.particles.push({x:a.x,y:a.y,vx:m(-20,20),vy:m(-20,20),life:.3,maxLife:.3,color:`#4dffdb`,s:m(1,2)*(.5+.5*a.charge),drag:3}),o){for(let e of d.enemies.slice())if(!(e.dead||e.orbCd>0)&&_(e.x,e.y,a.x,a.y)<(e.r+11)*(e.r+11)){e.orbCd=.15,a.charge=0,Ta(e,Ua);let t=Math.hypot(e.x-a.x,e.y-a.y)||1;e.vx+=(e.x-a.x)/t*260,e.vy+=(e.y-a.y)/t*260,O(e.x,e.y,`#4dffdb`,12,260,2.6,.35),k(e.x,e.y,12),e.hp<=0&&ka(e,!0),Xa(e.x,e.y);break}}}}}function Xa(e,t){let n=f(`chain`);if(!n||d.chainCd>0)return;let r=[];for(let n of d.enemies){if(n.dead)continue;let i=_(n.x,n.y,e,t);i<57600&&r.push([i,n])}if(!r.length)return;r.sort((e,t)=>e[0]-t[0]),d.chainCd=.15;let i=Math.min(r.length,n);for(let[,n]of r.slice(0,i))d.lightningFx.push({x1:e,y1:t,x2:n.x,y2:n.y,life:.14,maxLife:.14}),Ta(n,1),O(n.x,n.y,`#aaddff`,4,180,2,.25),n.hp<=0&&ka(n,!0);I.chain()}function Za(e,t,n,r,i){d.novas.push({x:e,y:t,R:n,life:.45,maxLife:.45,color:`#9ff7ff`});for(let a of d.enemies.slice()){if(a.dead)continue;let o=_(a.x,a.y,e,t);if(o<(n+a.r)*(n+a.r)){Ta(a,r);let n=Math.sqrt(o)||1;a.vx+=(a.x-e)/n*380,a.vy+=(a.y-t)/n*380,O(a.x,a.y,`#9ff7ff`,4,200,2,.3),a.hp<=0&&ka(a,i)}}for(let r of d.eBullets)!r.dead&&_(r.x,r.y,e,t)<n*n&&(r.dead=!0,O(r.x,r.y,`#ff5cf4`,4,140,2,.25));d.shake=Math.min(26,d.shake+4),I.nova()}function Qa(e){let t=f(`nova`);t&&d.player.alive&&(d.novaTimer-=e,d.novaTimer<=0&&(d.novaTimer=t>=2?4.5:6,Za(d.player.x,d.player.y,200,2,!0)))}var $a=0,eo=!1,to=1400,no=.22,ro=26,io=.45,ao=2,oo=[],so=new Set,co=0,lo=0;function uo(){return oo}function fo(){oo=[],so.clear()}function po(e){let t={x1:co,y1:lo,x2:e.x,y2:e.y,life:io,maxLife:io};oo.push(t);for(let n of d.enemies.slice())if(!(n.dead||so.has(n)||pa(n))&&y(t.x1,t.y1,t.x2,t.y2,n.x,n.y)<ro+n.r){so.add(n),Ta(n,ao);let t=Math.hypot(n.x-e.x,n.y-e.y)||1;n.vx+=(n.x-e.x)/t*260,n.vy+=(n.y-e.y)/t*260,O(n.x,n.y,`#19e6ff`,8,220,2.5,.35),n.hp<=0&&ka(n,!0)}}var mo=140;function ho(e){let t=d.player,n=0,r=0;if((d.keys.KeyW||d.keys.ArrowUp)&&--r,(d.keys.KeyS||d.keys.ArrowDown)&&(r+=1),(d.keys.KeyA||d.keys.ArrowLeft)&&--n,(d.keys.KeyD||d.keys.ArrowRight)&&(n+=1),n||r){let e=Math.hypot(n,r);n/=e,r/=e}else{let e=be();n=e.x,r=e.y}t.thrusting=!!(n||r),t.vx+=n*2600*e,t.vy+=r*2600*e;let i=Math.exp(-3.4*e);t.vx*=i,t.vy*=i;let a=Math.hypot(t.vx,t.vy),o=$a>0?to:520;if(a>o&&(t.vx*=o/a,t.vy*=o/a),t.x+=t.vx*e,t.y+=t.vy*e,t.x<t.r&&(t.x=t.r,t.vx=Math.abs(t.vx)*.4),t.x>d.W-t.r&&(t.x=d.W-t.r,t.vx=-Math.abs(t.vx)*.4),t.y<t.r&&(t.y=t.r,t.vy=Math.abs(t.vy)*.4),t.y>d.H-t.r&&(t.y=d.H-t.r,t.vy=-Math.abs(t.vy)*.4),Se()){let e=xe();d.mouse.x=t.x+e.x*mo,d.mouse.y=t.y+e.y*mo}t.angle=Math.atan2(d.mouse.y-t.y,d.mouse.x-t.x),t.invuln=Math.max(0,t.invuln-e),t.fireCd-=e,t.missileCd-=e,t.triple=Math.max(0,t.triple-e),t.rapid=Math.max(0,t.rapid-e),d.dashCd=Math.max(0,d.dashCd-e),$a=Math.max(0,$a-e);for(let t of oo)t.life-=e;oo.length&&oo[0].life<=0&&(oo=oo.filter(e=>e.life>0)),f(`overdrive`)&&d.combo>=8?(d.overdrive<=0&&(A(t.x,t.y-30,`OVERDRIVE`,`#ff2d6f`,16,1),I.power()),d.overdrive=3):d.overdrive=Math.max(0,d.overdrive-e);let s=f(`regen`);s&&t.hp<t.maxHp?(d.regenTimer+=e,d.regenTimer>=(s>=2?11:18)&&(d.regenTimer=0,t.hp++,A(t.x,t.y-24,`+1 HULL`,`#5cff8f`,14,1))):d.regenTimer=0,f(`aegis`)&&!t.shield&&(t.shieldTimer+=e,t.shieldTimer>=Me()&&(t.shieldTimer=0,t.shield=!0,O(t.x,t.y,`#4dc4ff`,14,200,2.5,.4),I.power()));let c=f(`missiles`);if(c&&t.missiles<je()&&(t.missileRegenT+=e,t.missileRegenT>=([0,6,5,4][c]??6)&&(t.missileRegenT=0,t.missiles++)),(d.keys.ShiftLeft||d.keys.ShiftRight||we(`lb`)||we(`lt`))&&f(`dash`)&&d.dashCd<=0&&t.alive){d.dashCd=2.2;let e=n,i=r;!e&&!i&&(e=Math.cos(t.angle),i=Math.sin(t.angle)),t.vx=e*to,t.vy=i*to,t.invuln=Math.max(t.invuln,.35),so.clear(),co=t.x,lo=t.y;for(let n=0;n<10;n++)d.particles.push({x:t.x+m(-6,6),y:t.y+m(-6,6),vx:-e*m(60,200),vy:-i*m(60,200),life:m(.15,.35),maxLife:.35,color:`#19e6ff`,s:m(1.5,3),drag:4});I.dash(),$a=no,eo=f(`nova`)>0}if(eo&&$a<=0&&(eo=!1,Za(t.x,t.y,120,1,!0)),$a>0&&f(`dash`)>=2&&t.alive&&po(t),co=t.x,lo=t.y,$a>0&&Math.hypot(t.vx,t.vy)>1){let e=Math.atan2(t.vy,t.vx)+Math.PI,n=2+(Math.random()*2|0);for(let r=0;r<n;r++){let n=e+m(-.45,.45),r=m(40,160);d.particles.push({x:t.x+m(-4,4),y:t.y+m(-4,4),vx:Math.cos(n)*r,vy:Math.sin(n)*r,life:m(.25,.5),maxLife:.5,color:[`#19e6ff`,`#aef9ff`,`#ffffff`][h(0,2)]??`#19e6ff`,s:m(1.5,3.5),drag:m(2,4)})}}if(t.thrusting)for(let e=0;e<2;e++){let e=t.angle+Math.PI+m(-.35,.35);d.particles.push({x:t.x+Math.cos(e)*13,y:t.y+Math.sin(e)*13,vx:Math.cos(e)*m(60,150)+t.vx*.3,vy:Math.sin(e)*m(60,150)+t.vy*.3,life:m(.12,.28),maxLife:.28,color:[`#19e6ff`,`#aef9ff`,`#ffffff`][h(0,2)]??`#19e6ff`,s:m(1.5,3.5),drag:5})}if(Te()&&t.fireCd<=0){let e=(t.rapid>0?.075:.15)*(1-.2*f(`fire`));d.overdrive>0&&(e*=.62),t.fireCd=Math.max(.045,e);let n=-Math.sin(t.angle),r=Math.cos(t.angle);for(let e of Ra(f(`spread`),t.triple>0)){let i=t.angle+e.off+m(-.015,.015);d.bullets.push({x:t.x+Math.cos(t.angle)*18+n*e.lateral,y:t.y+Math.sin(t.angle)*18+r*e.lateral,vx:Math.cos(i)*950,vy:Math.sin(i)*950,life:1,r:3.5,front:44,dead:!1})}t.vx-=Math.cos(t.angle)*16,t.vy-=Math.sin(t.angle)*16,d.reticleKick=4,k(t.x+Math.cos(t.angle)*19,t.y+Math.sin(t.angle)*19,7),I.shoot(),t.missiles>0&&t.missileCd<=0&&(t.missileCd=.5,t.missiles--,Ma(t))}}function go(e,t){let n=d.player;if(!n.alive||n.invuln>0)return;if(n.shield){n.shield=!1,n.invuln=1,n.shieldTimer=0,O(n.x,n.y,`#4dc4ff`,26,320,4,.5),k(n.x,n.y,30),d.shake=Math.min(26,d.shake+8),I.shieldBreak(),f(`nova`)&&Za(n.x,n.y,180,2,!0);return}if(n.hp--,n.hp<=0&&f(`secondwind`)&&!d.secondWindUsed){d.secondWindUsed=!0,n.hp=1+f(`hull`),n.invuln=2.5,Za(n.x,n.y,240,3,!0),O(n.x,n.y,`#ff9d2d`,40,420,4,.8),A(n.x,n.y-40,`PHOENIX CORE!`,`#ff9d2d`,22,1.6);return}n.invuln=1.6,d.redFlash=.45,d.shake=Math.min(30,d.shake+13);let r=n.x-e,i=n.y-t,a=Math.hypot(r,i)||1;n.vx+=r/a*380,n.vy+=i/a*380,O(n.x,n.y,`#ff2d6f`,18,300,4,.5),I.hurt(),n.hp<=0&&_o()}function _o(){let e=d.player;if(e.alive=!1,O(e.x,e.y,`#19e6ff`,60,520,5,1.1),O(e.x,e.y,`#ffffff`,30,380,3.5,.6),k(e.x,e.y,46),d.shake=30,I.over(),Sa(),d.newBest=d.score>d.high,d.newBest){d.high=d.score;try{localStorage.setItem(`neonvoid_high`,String(d.high))}catch{}}d.gameOverAt=d.time,d.state=`gameover`}function vo(e){for(let t of d.bullets)t.x+=t.vx*e,t.y+=t.vy*e,t.life-=e,(t.life<=0||t.x<-40||t.x>d.W+40||t.y<-40||t.y>d.H+40)&&(t.dead=!0);for(let t of d.eBullets)t.x+=t.vx*e,t.y+=t.vy*e,t.life-=e,(t.life<=0||t.x<-40||t.x>d.W+40||t.y<-40||t.y>d.H+40)&&(t.dead=!0);for(let t of d.turretBullets)t.x+=t.vx*e,t.y+=t.vy*e,t.life-=e,(t.life<=0||t.x<-40||t.x>d.W+40||t.y<-40||t.y>d.H+40)&&(t.dead=!0)}function yo(e){let t=d.player;for(let n of d.enemies)if(n.orbCd=Math.max(0,n.orbCd-e),ya(n,e),!n.dead&&t.alive&&t.invuln<=0&&Ir(n,t.x,t.y,t.r)){go(n.x,n.y);let e=n.llm?.def.enemyClass;if(e===`large`||e===`boss`){let e=Math.sqrt(_(n.x,n.y,t.x,t.y))||1;n.llm&&(n.llm.kbx+=(n.x-t.x)/e*140,n.llm.kby+=(n.y-t.y)/e*140),Ta(n,1),n.hp<=0&&ka(n,!1)}else ka(n,!1)}for(let t=0;t<d.enemies.length;t++)for(let n=t+1;n<d.enemies.length;n++){let r=d.enemies[t],i=d.enemies[n];if(!r||!i||r.dead||i.dead||r.llm?.link||i.llm?.link)continue;let a=i.x-r.x,o=i.y-r.y,s=r.r+i.r,c=a*a+o*o;if(c>.01&&c<s*s){let t=Math.sqrt(c),n=(s-t)/s*160*e*8,l=a/t,u=o/t;r.vx-=l*n,r.vy-=u*n,i.vx+=l*n,i.vy+=u*n}}}function bo(){let e=(e,t)=>{let n=Math.hypot(e.vx,e.vy)||1,r=e.x+e.vx/n*(e.front??0),i=e.y+e.vy/n*(e.front??0);for(let n of d.enemies)if(!n.dead&&!(e.pierce&&e.hit?.includes(n))&&Ir(n,r,i,e.r)){if(pa(n)){let t=Lr(n,r,i),a=t.nx,o=t.ny,s=e.vx*a+e.vy*o;s<0&&(e.vx-=2*s*a,e.vy-=2*s*o);let c=8+e.r+2,l=t.x+a*c,u=t.y+o*c,d=Math.hypot(e.vx,e.vy)||1;e.x=l-e.vx/d*(e.front??0),e.y=u-e.vy/d*(e.front??0),O(l,u,`#9ff7ff`,4,200,2,.25),k(l,u,6);return}if(e.pierce?(e.hit??=[]).push(n):e.dead=!0,Ta(n,1),n.vx+=e.vx*t,n.vy+=e.vy*t,O(r,i,n.color,5,220,2.5,.3),n.hp<=0&&ka(n,!0,e.frag),Xa(r,i),!e.pierce)return}};for(let t of d.bullets)t.dead||e(t,.04);for(let t of d.turretBullets)t.dead||e(t,.05);let t=d.player;for(let e of d.eBullets){if(e.dead||!t.alive)continue;let n=e.r+t.r;_(e.x,e.y,t.x,t.y)<n*n&&(e.dead=!0,go(e.x,e.y))}}function xo(e){let t=d.player,n=[110,200,320][f(`magnet`)]??110;for(let r of d.powerups){if(r.life-=e,r.phase+=e*2.4,r.life<=0){r.dead=!0;continue}let i=_(r.x,r.y,t.x,t.y);if(i<n*n){let n=Math.sqrt(i)||1;r.x+=(t.x-r.x)/n*240*e,r.y+=(t.y-r.y)/n*240*e}i<(t.r+15)*(t.r+15)&&(r.dead=!0,He(r.type),A(r.x,r.y-18,Be[r.type].name,Be[r.type].c,15,1.1),I.power())}}function So(e){for(let t of d.particles){if(t.life-=e,t.life<=0){t.dead=!0;continue}let n=Math.exp(-(t.drag||0)*e);t.vx*=n,t.vy*=n,t.x+=t.vx*e,t.y+=t.vy*e}d.particles=d.particles.filter(e=>!e.dead)}function Co(e){for(let t of d.floaters)t.y-=42*e,t.life-=e;d.floaters=d.floaters.filter(e=>e.life>0)}function wo(e){for(let t of d.novas)t.life-=e;d.novas=d.novas.filter(e=>e.life>0);for(let t of d.lightningFx)t.life-=e;d.lightningFx=d.lightningFx.filter(e=>e.life>0)}var To=.16;function Eo(e){return[e.straightness,Math.min(1.5,e.meanDist/250),Math.min(1.5,e.turning*2.5),Math.min(1,e.shots/30),Math.min(1,e.abilities/2)]}var Do=[1.2,1,1,.8,.9];function Oo(e,t){let n=Eo(e),r=Eo(t),i=0;for(let e=0;e<n.length;e++){let t=(n[e]-r[e])*Do[e];i+=t*t}return Math.sqrt(i)/Math.sqrt(Do.reduce((e,t)=>e+t*t,0))}function ko(e,t){let n=null;for(let r of t){let t=Oo(e,r.fingerprint);(!n||t<n.distance)&&(n={name:r.name,distance:t})}return n&&n.distance<To?n:null}function Ao(e){return`${e.straightness>.7?`beelines`:e.straightness>.35?`weaves in`:`circles/hovers`} at ${e.meanDist<150?`close range`:e.meanDist<300?`mid range`:`long range`}, ${e.shots===0?`no fire`:e.shots<15?`light fire`:`heavy fire`}${e.abilities?`, uses abilities`:``}`}var jo=(e,t)=>e+Math.floor(Math.random()*(t-e+1));function Mo(){return{children:[]}}function No(e,t){return{children:Array.from({length:e},t)}}function Po(e){if(e===`large`){let e=jo(1,4),t=Math.random()<.45?jo(0,e-1):-1;return{children:Array.from({length:e},(e,n)=>n===t?No(jo(2,3),Mo):Mo())}}let t=jo(2,4),n=jo(0,t-1),r=Math.random()<.35?(n+1)%t:-1;return{children:Array.from({length:t},(e,t)=>t===n?No(jo(2,3),Mo):t===r?No(2,()=>Math.random()<.5?No(2,Mo):Mo()):Mo())}}function Fo(e){return`(`+e.children.map(Fo).sort().join(``)+`)`}function Io(e){return{children:(e??[]).map(e=>Io(e.parts))}}function Lo(e,t,n){let r=[`TINY`,`SMALL`,`MEDIUM`,`LARGE`,`BOSS`],i=(e===`boss`?4:3)-t;if(n){let e=Math.max(2,i);return e===2?`MEDIUM`:`${r[e]} or MEDIUM`}return i<=0?`TINY`:`TINY..${r[i]}`}function Ro(e,t,n,r,i){let a=[];return e.children.forEach((o,s)=>{let c=s===e.children.length-1,l=c?`└─ `:`├─ `,u=o.children.length>0,d=o.children.some(e=>e.children.length>0)?`LARGE`:Lo(i,r+1,u),f=u?`node with ${o.children.length} children (a ${d} design as hub + its own parts)`:`leaf (a ${d} design)`;a.push(t+l+n(r,s)+`: `+f),a.push(...Ro(o,t+(c?`   `:`│  `),n,r+1,i))}),a}function zo(e,t){if(t){let t=e=>e.children.length?`?@?(${e.children.map(t).join(`, `)})`:`?@?`;return e.children.map(t).join(`, `)}let n=e=>e.children.length?`{"ref": "?", "mount": "?", "parts": [${e.children.map(n).join(`, `)}]}`:`{"ref": "?", "mount": "?"}`;return`[${e.children.map(n).join(`, `)}]`}function Bo(e,t,n=!1){return[`BODY PLAN (required — the parts tree must match this shape exactly):`,`root: your core polygon (sides/radius from the spawn call)`,...Ro(e,``,(e,t)=>`${`ABCD`[e]??`X`}${t+1}`,0,t),`Fill this skeleton, replacing every "?" (mount: an edge index, cornerK, spikeK, tipK, or a group all / corners / spikes / tips; distinct within a node):`,n?`parts: ${zo(e,!0)}   (text form: REF@MOUNT, children in parentheses)`:`parts: ${zo(e,!1)}`,`A leaf is any existing design. A node is an existing design used as the hub with the listed children glued onto ITS edges; when the body shatters the node breaks off as that design carrying its children, and they shatter again later.`].join(`
`)}function Vo(e,t,n=!1){let r=Io(e);return Fo(r)===Fo(t)?Ho(e??[])||null:`the parts tree does not match the BODY PLAN. Required: ${Uo(t)}. You sent: ${Uo(r)}. `+(n?`Fill exactly this: ${zo(t,!0)} (children in parentheses make a node).`:`A node is a part with its own "parts" array; match the tree exactly.`)}function Ho(e){let t=new Set,n={all:`edge`,corners:`corner`,tips:`tip`,spikes:`spike`},r=e=>n[e]?n[e]:e.startsWith(`corner`)?`corner`:e.startsWith(`tip`)?`tip`:e.startsWith(`spike`)?`spike`:`edge`,i=new Set;for(let a of e){let e=String(a.mount).toLowerCase();if(t.has(e)&&!n[e])return`two parts share mount ${e} — give each part in a node a distinct position`;if(t.add(e),i.add(r(e)),a.parts){let e=Ho(a.parts);if(e)return e}}return null}function Uo(e){let t=e=>e.children.length?`node(${e.children.map(t).join(`,`)})`:`leaf`;return`${e.children.length} parts: ${e.children.map(t).join(`, `)}`}function Wo(){return 1}function Go(){return 1}var Ko=[],qo=null;function Jo(e){Ko.push(e)}function Yo(e){qo=e}function Xo(){return Ko.shift()??null}function Zo(){let e=qo;return qo=null,e}function Qo(){return Ko.length}function $o(){return qo!==null}function es(){return Ko.map(e=>e.def)}var ts=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// Bullet-pattern library — import into any brain module.
//
// Every helper returns an ARRAY OF ANGLES in radians. Fire them yourself:
//   import { cone, ring, aimed } from '/lib/patterns.js';
//   const base = Math.atan2(s.player.y - s.y, s.player.x - s.x);
//   for (const a of cone(base, 5, 0.7)) api.shoot(a);
//
// The engine fires at most 6 bullets per tick (a "volley") — keep counts
// <= 6 for a single volley or spread them across ticks with s.canShoot.

const TAU = Math.PI * 2;

/**
 * \`count\` angles evenly spread across \`spread\` radians, centered on \`base\`.
 * cone(aimAtPlayer, 5, 0.7) -> a 0.7-rad fan of 5 shots.
 */
export function cone(base, count, spread = 0.7) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : i / (count - 1) - 0.5;
    out.push(base + t * spread);
  }
  return out;
}

/**
 * \`count\` angles evenly spaced around the full circle.
 * ring(8) -> 8 shots, one every 45 degrees.
 */
export function ring(count, base = 0) {
  const out = [];
  for (let i = 0; i < count; i++) out.push(base + (i * TAU) / count);
  return out;
}

/** Alias of ring — a star of \`count\` points. */
export function star(count, base = 0) {
  return ring(count, base);
}

/** Angle from (x, y) toward the player. */
export function aimed(x, y, s) {
  return Math.atan2(s.player.y - y, s.player.x - x);
}

/** \`count\` angles fanned around the direction to the player. */
export function fanAt(s, count, spread = 0.5) {
  const base = Math.atan2(s.player.y - s.y, s.player.x - s.x);
  return cone(base, count, spread);
}
`,ns=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// Steering library — composable movement primitives for enemy brains.
//
// Every primitive returns a steering vector {x, y} (roughly unit length).
// Blend several with weights, then drive:
//   import { toPlayer, orbit, dodge, blend, drive } from '/lib/steer.js';
//   drive(api, blend([orbit(s, 220), 1], [dodge(s), 2]));
//
// Primitives never call the api themselves, so they can be mixed freely.

/** Distance from this enemy to the player. */
export function dist(s) {
  return Math.hypot(s.player.x - s.x, s.player.y - s.y);
}

/** Angle (radians) from this enemy toward a point. */
export function angleTo(s, tx, ty) {
  return Math.atan2(ty - s.y, tx - s.x);
}

/** Unit vector from this enemy toward a point. */
export function seek(s, tx, ty) {
  const dx = tx - s.x, dy = ty - s.y;
  const d = Math.hypot(dx, dy) || 1;
  return { x: dx / d, y: dy / d };
}

/** Unit vector away from a point. */
export function flee(s, tx, ty) {
  const v = seek(s, tx, ty);
  return { x: -v.x, y: -v.y };
}

/** Straight at the player. */
export function toPlayer(s) {
  return seek(s, s.player.x, s.player.y);
}

/**
 * Circle the player at \`radius\`. dir = 1 (clockwise) or -1. \`gain\` sets how
 * hard it corrects toward the ring; the tangent component is always 1.
 */
export function orbit(s, radius, dir = 1, gain = 1.5) {
  const v = toPlayer(s);
  const d = dist(s);
  const radial = ((d - radius) / Math.max(40, radius)) * gain; // + = too far, pull in
  return { x: v.x * radial - v.y * dir, y: v.y * radial + v.x * dir };
}

/** Radial push to stay between \`min\` and \`max\` px from the player (0 inside the band). */
export function holdBand(s, min, max) {
  const d = dist(s);
  const v = toPlayer(s);
  const k = d > max ? 1 : d < min ? -1 : 0;
  return { x: v.x * k, y: v.y * k };
}

/** Sideways relative to the player: dir = 1 or -1. */
export function strafe(s, dir = 1) {
  const v = toPlayer(s);
  return { x: -v.y * dir, y: v.x * dir };
}

/**
 * Away from nearby player bullets (s.threats), weighted by closeness.
 * Returns {0,0} when nothing is inside \`radius\`.
 */
export function dodge(s, radius = 90, weight = 1.5) {
  let x = 0, y = 0;
  for (let i = 0; i < s.threats.length; i++) {
    const t = s.threats[i];
    const ox = s.x - t.x, oy = s.y - t.y;
    const d = Math.hypot(ox, oy) || 1;
    if (d < radius) {
      const w = (1 - d / radius) * weight;
      x += (ox / d) * w;
      y += (oy / d) * w;
    }
  }
  return { x, y };
}

/** A slowly rotating heading — pass a per-instance \`seed\` so each drifts differently. */
export function wander(s, seed = 0, rate = 0.7) {
  const a = seed + Math.sin(s.time * rate + seed) * 2.5 + s.time * 0.3;
  return { x: Math.cos(a), y: Math.sin(a) };
}

/** Push back from the arena walls inside \`margin\` px. */
export function stayInArena(s, margin = 60) {
  let x = 0, y = 0;
  if (s.x < margin) x += 1 - s.x / margin;
  if (s.x > s.arena.w - margin) x -= 1 - (s.arena.w - s.x) / margin;
  if (s.y < margin) y += 1 - s.y / margin;
  if (s.y > s.arena.h - margin) y -= 1 - (s.arena.h - s.y) / margin;
  return { x, y };
}

/** Toward the middle of the arena — where a waiting design should wait. */
export function toCenter(s) {
  return seek(s, s.arena.w / 2, s.arena.h / 2);
}

/** True once inside the central zone (28% of the shorter arena side from the middle). */
export function nearCenter(s) {
  return Math.hypot(s.x - s.arena.w / 2, s.y - s.arena.h / 2) < 0.28 * Math.min(s.arena.w, s.arena.h);
}

/** Toward where the player will be, given this enemy's \`speed\` stat. */
export function intercept(s, speed) {
  const d = dist(s);
  const t = Math.min(1.5, d / Math.max(40, speed));
  return seek(s, s.player.x + s.player.vx * t, s.player.y + s.player.vy * t);
}

/** Keep a gap from allies: away from any ally closer than \`spacing\`. */
export function separate(s, spacing = 40) {
  let x = 0, y = 0;
  for (let i = 0; i < s.allies.length; i++) {
    const a = s.allies[i];
    const ox = s.x - a.x, oy = s.y - a.y;
    const d = Math.hypot(ox, oy) || 1;
    if (d < spacing) {
      x += (ox / d) * (1 - d / spacing);
      y += (oy / d) * (1 - d / spacing);
    }
  }
  return { x, y };
}

/**
 * Boids: fly as a flock with the nearby allies (s.allies, or a filtered
 * list such as kin(s)) — keep \`spacing\` apart, match their heading, drift
 * toward their center, and turn away from the arena walls. {0,0} with no allies, so blend it with
 * something (a seek, a wander) to give the flock a purpose:
 * blend([flock(s, 48, kin(s)), 1], [toPlayer(s), 0.6]).
 */
export function flock(s, spacing = 48, allies = s.allies) {
  let sx = 0, sy = 0, ax = 0, ay = 0, cx = 0, cy = 0, n = 0;
  for (let i = 0; i < allies.length; i++) {
    const a = allies[i];
    const ox = s.x - a.x, oy = s.y - a.y;
    const d = Math.hypot(ox, oy) || 1;
    n++;
    if (d < spacing) {
      const w = 1 - d / spacing;
      sx += (ox / d) * w;
      sy += (oy / d) * w;
    }
    const sp = Math.hypot(a.vx, a.vy);
    if (sp > 1) {
      ax += a.vx / sp;
      ay += a.vy / sp;
    }
    cx += a.x;
    cy += a.y;
  }
  if (!n) return { x: 0, y: 0 };
  // clamped, not normalized: a settled flock (everything spaced, drifting
  // together) should steer gently, so blending it with a seek still moves.
  // A flock turns away from the arena walls on its own, so cohesion never
  // piles it up along an edge
  const wall = stayInArena(s, 90);
  const x = sx * 1.6 + (ax / n) * 1 + seek(s, cx / n, cy / n).x * 0.8 + wall.x * 1.5;
  const y = sy * 1.6 + (ay / n) * 1 + seek(s, cx / n, cy / n).y * 0.8 + wall.y * 1.5;
  const m = Math.hypot(x, y);
  return m > 1 ? { x: x / m, y: y / m } : { x, y };
}

/** The allies of this body's own design (same name). */
export function kin(s) {
  return s.allies.filter((a) => a.name === s.name);
}

/** Toward a slot beside the nearest ally (formation flying); {0,0} with no allies. */
export function escort(s, side = 1, gap = 46) {
  const a = s.allies[0];
  if (!a) return { x: 0, y: 0 };
  const sp = Math.hypot(a.vx, a.vy);
  const hx = sp > 1 ? a.vx / sp : 1, hy = sp > 1 ? a.vy / sp : 0;
  return seek(s, a.x - hy * gap * side, a.y + hx * gap * side);
}

/** Weighted sum of [vector, weight] pairs (a bare vector counts as weight 1), normalized to unit length. */
export function blend(...pairs) {
  let x = 0, y = 0;
  for (let i = 0; i < pairs.length; i++) {
    const p = pairs[i];
    if (!p) continue;
    const v = Array.isArray(p) ? p[0] : p;
    const w = Array.isArray(p) && p[1] !== undefined ? p[1] : 1;
    if (!v || typeof v.x !== 'number' || typeof v.y !== 'number') continue;
    x += v.x * w;
    y += v.y * w;
  }
  const m = Math.hypot(x, y);
  return m > 1e-6 ? { x: x / m, y: y / m } : { x: 0, y: 0 };
}

/** Feed a steering vector to api.acc, scaled by \`power\` (0-1). */
export function drive(api, v, power = 1) {
  api.acc(v.x * power, v.y * power);
}
`,rs=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// Tiny state machine for phased behavior — lurk, then lunge, then retreat.
//
//   import { machine } from '/lib/fsm.js';
//   const brain = machine({
//     lurk:   { update(s, api, m) { ...; if (m.elapsed(s) > 2) return 'lunge'; } },
//     lunge:  { enter(s, m) { api-free setup }, update(s, api, m) { ...; return 'lurk'; } },
//   }, 'lurk');
//   export function update(s, api) { brain.update(s, api); }
//
// A state's update returns the name of the next state (or nothing to stay).
// m.elapsed(s) is seconds in the current state; m.state is its name.

export function machine(states, initial) {
  const m = {
    state: initial,
    enteredAt: null,
    elapsed(s) {
      return m.enteredAt === null ? 0 : s.time - m.enteredAt;
    },
    go(name, s) {
      if (!states[name]) return;
      m.state = name;
      m.enteredAt = s.time;
      if (states[name].enter) states[name].enter(s, m);
    },
    update(s, api) {
      if (m.enteredAt === null) m.go(initial, s);
      const cur = states[m.state];
      const next = cur && cur.update ? cur.update(s, api, m) : undefined;
      if (typeof next === 'string' && next !== m.state) m.go(next, s);
    },
  };
  return m;
}

/** Alternate between two states on a fixed period: phase(s, 4) -> true for 2s, false for 2s. */
export function phase(s, period, duty = 0.5) {
  return (s.time % period) / period < duty;
}
`,is=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// Aiming helpers — angles and firing, built on /lib/patterns.js.
//
//   import { lead, fire } from '/lib/aim.js';
//   import { cone } from '/lib/patterns.js';
//   if (s.canShoot) fire(api, cone(lead(s, 300), 3, 0.5));

/** Angle straight at the player from (fromX, fromY) — defaults to this enemy. */
export function atPlayer(s, fromX = s.x, fromY = s.y) {
  return Math.atan2(s.player.y - fromY, s.player.x - fromX);
}

/**
 * Predictive angle: where the player will be when a bullet of
 * \`bulletSpeed\` arrives. Two refinement passes are plenty.
 */
export function lead(s, bulletSpeed, fromX = s.x, fromY = s.y) {
  let tx = s.player.x, ty = s.player.y;
  for (let i = 0; i < 2; i++) {
    const t = Math.hypot(tx - fromX, ty - fromY) / Math.max(60, bulletSpeed);
    tx = s.player.x + s.player.vx * t;
    ty = s.player.y + s.player.vy * t;
  }
  return Math.atan2(ty - fromY, tx - fromX);
}

/** A sweeping angle that advances with time: spiral(s, 4) turns 4 rad/s. */
export function spiral(s, rate = 4, offset = 0) {
  return s.time * rate + offset;
}

/** Angle away from the player (for backshots while retreating). */
export function awayFromPlayer(s) {
  return atPlayer(s) + Math.PI;
}

/** Fire every angle in \`angles\` from the body center. */
export function fire(api, angles, speed) {
  for (let i = 0; i < angles.length; i++) api.shoot(angles[i], speed);
}

/** Fire every angle in \`angles\` from composite part \`i\`. */
export function fireFrom(api, i, angles, speed) {
  for (let k = 0; k < angles.length; k++) api.shootFrom(i, angles[k], speed);
}

/** Indices of composite parts that are turrets: squares whose own design fires (shootFrom on them is free). */
export function turrets(s) {
  const out = [];
  for (let i = 0; i < s.parts.length; i++) {
    const p = s.parts[i];
    if (p.sides === 4 && p.fires !== false) out.push(p.i);
  }
  return out;
}
`,as=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// Timing helpers built on s.time / s.age (no setTimeout in a brain).
//
//   import { every, cooldown, pulse } from '/lib/timers.js';
//   const volley = every(1.5);          // module level: one per instance
//   export function update(s, api) {
//     if (volley(s)) { ...fires once every 1.5s... }
//     if (pulse(s, 4)) { ...true for the first half of every 4s... }
//   }

/** Returns a function that is true once every \`seconds\` (first at \`offset\`). */
export function every(seconds, offset = 0) {
  let next = null;
  return (s) => {
    if (next === null) next = s.time + offset;
    if (s.time >= next) {
      next += seconds;
      if (next < s.time) next = s.time + seconds; // skipped ticks: resync
      return true;
    }
    return false;
  };
}

/** True once this instance is older than \`seconds\`. */
export function after(seconds) {
  return (s) => s.age >= seconds;
}

/** Square wave on game time: true for the first \`duty\` fraction of each \`period\`. */
export function pulse(s, period, duty = 0.5) {
  return (s.time % period) / period < duty;
}

/** Manual cooldown: cd.ready(s) to test, cd.use(s) to start it. */
export function cooldown(seconds) {
  let readyAt = -Infinity;
  return {
    ready: (s) => s.time >= readyAt,
    use: (s) => {
      readyAt = s.time + seconds;
    },
    remaining: (s) => Math.max(0, readyAt - s.time),
  };
}
`,os=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// Behavior sequences — a small behavior-tree grammar for phased brains.
//
// A STEP is { update(s, api, ctx) -> true when finished }. Compose steps
// with sequence/loop/parallel/select, drive one with run():
//
//   import { run, loop, sequence, wait, dashAtPlayer, burst, doFor, until, select } from '/lib/behave.js';
//   import { orbit, drive } from '/lib/steer.js';
//   const brain = run(loop(
//     doFor(2.5, (s, api) => drive(api, orbit(s, 220))),   // circle for 2.5 s
//     dashAtPlayer(1),                                     // then lunge
//     burst(3, 0.25),                                      // three quick shots
//     wait(0.8),                                           // breathe
//   ));
//   export function update(s, api) { brain.update(s, api); }
//
// "Fire faster when hurt": api.setFireRate(0.25 + 1.2 * (s.hp / s.maxHp)).
// "Change modes": select([(s) => s.hp < s.maxHp / 2, ragePhase], [() => true, calmPhase]).
// Steps keep their own timers via ctx.time (game seconds) and s.age.

/** Drive a step (usually a loop) from update(); restarts it if it finishes. */
export function run(step) {
  let started = false;
  return {
    update(s, api) {
      const ctx = { time: s.time };
      if (!started) {
        started = true;
        if (step.start) step.start(s, api, ctx);
      }
      if (step.update(s, api, ctx)) {
        started = false;
      }
    },
  };
}

/** Run steps one after another; finished when the last one finishes. */
export function sequence(...steps) {
  let i = 0;
  let entered = false;
  return {
    start() {
      i = 0;
      entered = false;
    },
    update(s, api, ctx) {
      while (i < steps.length) {
        const step = steps[i];
        if (!entered) {
          entered = true;
          if (step.start) step.start(s, api, ctx);
        }
        if (!step.update(s, api, ctx)) return false;
        entered = false;
        i++;
      }
      i = 0;
      return true;
    },
  };
}

/** A sequence that restarts forever. */
export function loop(...steps) {
  const seq = sequence(...steps);
  return {
    start(s, api, ctx) {
      seq.start(s, api, ctx);
    },
    update(s, api, ctx) {
      if (seq.update(s, api, ctx)) seq.start(s, api, ctx);
      return false;
    },
  };
}

/** Run every step each tick; finished when all have finished. */
export function parallel(...steps) {
  let done = [];
  return {
    start(s, api, ctx) {
      done = steps.map(() => false);
      for (const st of steps) if (st.start) st.start(s, api, ctx);
    },
    update(s, api, ctx) {
      if (!done.length) done = steps.map(() => false);
      let all = true;
      for (let k = 0; k < steps.length; k++) {
        if (!done[k]) done[k] = !!steps[k].update(s, api, ctx);
        all = all && done[k];
      }
      return all;
    },
  };
}

/** Pick the first branch whose predicate holds when entered: select([pred, step], ...). */
export function select(...branches) {
  let active = null;
  const node = {
    start(s, api, ctx) {
      active = null;
      for (const [pred, step] of branches) {
        if (pred(s)) {
          active = step;
          if (step.start) step.start(s, api, ctx);
          break;
        }
      }
    },
    update(s, api, ctx) {
      if (!active) {
        node.start(s, api, ctx);
        if (!active) return true;
      }
      return !!active.update(s, api, ctx);
    },
  };
  return node;
}

/** Do nothing for \`seconds\`. */
export function wait(seconds) {
  let endAt = null;
  return {
    start(s) {
      endAt = s.time + seconds;
    },
    update(s) {
      if (endAt === null) endAt = s.time + seconds;
      return s.time >= endAt;
    },
  };
}

/** Run fn(s, api) every tick for \`seconds\`. */
export function doFor(seconds, fn) {
  const w = wait(seconds);
  return {
    start(s) {
      w.start(s);
    },
    update(s, api, ctx) {
      fn(s, api, ctx);
      return w.update(s);
    },
  };
}

/** Run fn(s, api) every tick until pred(s) holds. */
export function until(pred, fn) {
  return {
    update(s, api, ctx) {
      if (pred(s)) return true;
      if (fn) fn(s, api, ctx);
      return false;
    },
  };
}

/** Run fn(s, api) exactly once, then finish. */
export function once(fn) {
  return {
    update(s, api, ctx) {
      fn(s, api, ctx);
      return true;
    },
  };
}

/** Dash straight at the player (waits for the dash cooldown first). */
export function dashAtPlayer(power = 1) {
  return {
    update(s, api) {
      if (!s.canDash) return false;
      api.dash(api.aimAtPlayer(), power);
      return true;
    },
  };
}

/** Dash away from the player (retreat). */
export function dashAway(power = 1) {
  return {
    update(s, api) {
      if (!s.canDash) return false;
      api.dash(api.aimAtPlayer() + Math.PI, power);
      return true;
    },
  };
}

/**
 * Fire \`count\` volleys at the player, one per firing opportunity, \`spread\`
 * radians wide (0 = single shots). Finishes after the last volley.
 */
export function burst(count, spread = 0, shotsPerVolley = 1) {
  let fired = 0;
  return {
    start() {
      fired = 0;
    },
    update(s, api) {
      if (!s.canShoot) return false;
      const base = api.aimAtPlayer();
      for (let k = 0; k < shotsPerVolley; k++) {
        const t = shotsPerVolley === 1 ? 0 : k / (shotsPerVolley - 1) - 0.5;
        api.shoot(base + t * spread);
      }
      fired++;
      return fired >= count;
    },
  };
}

/** Blink to a point beside the player (waits for the blink cooldown). */
export function blinkBesidePlayer(distance = 160) {
  return {
    update(s, api) {
      if (!s.canBlink) return false;
      const a = Math.random() * Math.PI * 2;
      api.blink(s.player.x + Math.cos(a) * distance, s.player.y + Math.sin(a) * distance);
      return true;
    },
  };
}

/** Raise a shield for \`seconds\` (waits for the shield cooldown). */
export function shieldFor(seconds = 1) {
  return {
    update(s, api) {
      if (!s.canShield) return false;
      api.shield(seconds);
      return true;
    },
  };
}
`,ss=`// Copyright 2026 The Google AI Edge Authors. All Rights Reserved.
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
// ==============================================================================

// FST interpreter — runs a declarative behavior program (a chain of states
// with movement, fire, entry actions and transitions) as an enemy brain.
// The director's "FST" style has the model describe an enemy in this small
// language instead of writing JavaScript; the engine turns the spec into
// \`import { runFst } from '/lib/fst.js'; export const update = runFst(SPEC)\`.
//
// SPEC = { start: "name", states: [ { name, move, fire?, enter?, next } ] }
//   move:  { kind, ...args }  kinds: seek | flee | intercept | orbit | band |
//          strafe | wander | center | hold | bounce | escort | boids
//          args: radius (orbit), min/max (band), dir (1|-1, orbit/band/strafe),
//          weave (0-1 sine sway), dodge (true: sidestep bullets), power (0.2-1),
//          spacing and kin true (boids: flock only with its own design)
//   moves: [ move, move ]  optional: several moves averaged (boids + seek =
//          a flock that drifts toward the player)
//   fire:  { kind, ...args }  kinds: none | aimed | lead | ring | fan | spiral |
//          backshot | turrets | burst | heavy
//          args: count (ring/fan/burst), spread (fan, radians),
//          rate (spiral, rad/s), range (only fire within this distance),
//          every (seconds between volleys via api.setFireRate)
//          burst: \`count\` shots down one line in quick succession (api.burst);
//          heavy: one big slow shot that point defense must zap three times
//          (api.shootHeavy, costs 3 fire tokens — charge first)
//   enter: [ { action, ...args } ]  once, on entering the state:
//          dash {toward: player|away|center, power} | blink {to: beside|away|center}
//          (a blink away from the player lands in half the wind-up)
//          | shield {seconds} | spawn {name} | fireRate {seconds}
//          | charge {seconds}: a visible wind-up that banks fire (the next
//          volley may exceed the class cap) and boosts the next ability
//   next:  [ { when, goto } ]  evaluated in order every tick (goto the same
//          state re-enters it: enter actions run again, the timer resets —
//          how a state repeats a spawn or dash every N seconds); \`when\` is one of
//          dist<N  dist>N  hp<F  hp>F  playerHp<F  playerHp>F  allies<N
//          allies>N (enemies within 400 px)  kin<N  kin>N (same design within
//          400 px — a swarm that attacks once enough of it has gathered)
//          wave<N  wave>N  after:S  watched  unwatched  hit
//          threatened (a player bullet within 120 px)  charged (the charge is
//          full)  nearCenter  farFromCenter  canDash  canBlink  canShield
//          canSpawn  chance:P (per-tick probability)  always
//          A state that charges (enter charge) leaves only through its
//          \`charged\` transition while the charge is in progress or waiting:
//          the only way out of a charging state is to finish charging.
import {
  toPlayer, flee, intercept, orbit, holdBand, strafe, wander, toCenter, nearCenter,
  dodge, blend, drive, dist, escort, flock, kin,
} from '/lib/steer.js';
import { cone, ring } from '/lib/patterns.js';
import { spiral, turrets, fireFrom } from '/lib/aim.js';

const TAU = Math.PI * 2;

function parseWhen(when) {
  const w = String(when).trim();
  let m;
  // numeric senses compared with < > <= >= = ; hp and playerHp read a
  // fraction of max when the number is 1 or less, hit points above that
  // "dist<200 && !threatened" / "hit || watched": all of / any of several
  if (w.includes('||') || w.includes('&&')) {
    const any = w.includes('||');
    const tests = w.split(any ? /\\s*\\|\\|\\s*/ : /\\s*&&\\s*/).map((p) => parseWhen(p));
    if (tests.some((t) => !t)) return null;
    return any ? (s, ctx) => tests.some((t) => t(s, ctx)) : (s, ctx) => tests.every((t) => t(s, ctx));
  }
  // "!threatened" / "not hit": the negation of any condition
  if ((m = /^(?:!|not\\s+)\\s*(.+)$/i.exec(w))) {
    const inner = parseWhen(m[1].trim());
    return inner ? (s, ctx) => !inner(s, ctx) : null;
  }
  if ((m = /^(dist|hp|playerHp|allies|kin|wave)\\s*(<=|>=|<|>|==|=)\\s*(\\d+(?:\\.\\d+)?)$/i.exec(w))) {
    const key = m[1].toLowerCase();
    const op = m[2];
    const n = +m[3];
    const read = SENSES[key];
    const cmp = op === '<' ? (v) => v < n : op === '>' ? (v) => v > n : op === '<=' ? (v) => v <= n : op === '>=' ? (v) => v >= n : (v) => v === n;
    return (s) => cmp(read(s, n));
  }
  if ((m = /^after\\s*:\\s*(\\d+(?:\\.\\d+)?)$/.exec(w))) { const t = +m[1]; return (s, ctx) => s.time - ctx.enteredAt >= t; }
  if ((m = /^chance\\s*:\\s*(\\d+(?:\\.\\d+)?)$/.exec(w))) { const p = +m[1]; return () => Math.random() < p; }
  switch (w) {
    case 'watched': return (s) => watched(s);
    case 'unwatched': return (s) => !watched(s);
    case 'hit': return (s) => s.hitsTaken > 0;
    case 'threatened': return (s) => threatened(s);
    case 'charged': return (s) => s.charge >= 1;
    case 'nearCenter': return (s) => nearCenter(s);
    case 'farFromCenter': return (s) => !nearCenter(s);
    case 'canDash': return (s) => s.canDash;
    case 'canBlink': return (s) => s.canBlink;
    case 'canShield': return (s) => s.canShield;
    case 'canSpawn': return (s) => s.canSpawn;
    case 'always': return () => true;
    default: return null;
  }
}

/** Enemies within 400 px: the uncapped count when the engine sends one, else the ally list. */
function nearby(s) {
  return typeof s.nearby === 'number' ? s.nearby : s.allies.length;
}

/** What each numeric condition reads (n is the number it is compared with, for the hp fraction rule). */
const SENSES = {
  dist: (s) => dist(s),
  hp: (s, n) => (n > 1 ? s.hp : s.hp / s.maxHp),
  playerhp: (s, n) => (n > 1 ? s.player.hp : s.player.hp / s.player.maxHp),
  allies: (s) => nearby(s),
  kin: (s) => s.kin || 0,
  wave: (s) => s.wave,
};

/** Is a player bullet within 120 px? */
function threatened(s) {
  for (let i = 0; i < s.threats.length; i++) {
    const t = s.threats[i];
    if (Math.hypot(t.x - s.x, t.y - s.y) < 120) return true;
  }
  return false;
}

/** Is the player's nose within ~35 degrees of pointing at this body? */
function watched(s) {
  const toMe = Math.atan2(s.y - s.player.y, s.x - s.player.x);
  let d = (s.playerAngle - toMe) % TAU;
  if (d > Math.PI) d -= TAU;
  if (d < -Math.PI) d += TAU;
  return Math.abs(d) < 0.6;
}

function moveVector(s, mv, ctx) {
  const dir = mv.dir === -1 ? -1 : 1;
  let v;
  switch (mv.kind) {
    case 'seek': v = toPlayer(s); break;
    case 'flee': v = flee(s, s.player.x, s.player.y); break;
    case 'intercept': v = intercept(s, mv.speed || 150); break;
    case 'orbit': v = orbit(s, mv.radius || 220, dir); break;
    case 'band': v = blend([holdBand(s, mv.min || 240, mv.max || 320), 1], [strafe(s, dir), 0.8]); break;
    case 'strafe': v = strafe(s, dir); break;
    case 'wander': v = wander(s, ctx.seed); break;
    case 'center': v = nearCenter(s) ? { x: 0, y: 0 } : toCenter(s); break;
    case 'escort': v = s.allies.length ? escort(s, dir) : toPlayer(s); break;
    case 'boids': {
      // flock with the allies in range; alone, it wanders (a lone boid
      // sitting still would be a dud at the arena edge)
      const f = flock(s, mv.spacing || 48, mv.kin ? kin(s) : s.allies);
      v = f.x || f.y ? f : wander(s, ctx.seed);
      break;
    }
    case 'bounce': {
      // straight line, reflecting off the arena walls like a billiard ball
      if (s.x < 30 && Math.cos(ctx.heading) < 0) ctx.heading = Math.PI - ctx.heading;
      if (s.x > s.arena.w - 30 && Math.cos(ctx.heading) > 0) ctx.heading = Math.PI - ctx.heading;
      if (s.y < 30 && Math.sin(ctx.heading) < 0) ctx.heading = -ctx.heading;
      if (s.y > s.arena.h - 30 && Math.sin(ctx.heading) > 0) ctx.heading = -ctx.heading;
      v = { x: Math.cos(ctx.heading), y: Math.sin(ctx.heading) };
      break;
    }
    case 'hold':
    default:
      v = { x: 0, y: 0 };
  }
  if (mv.weave) {
    const w = Math.sin(s.time * 3 + ctx.seed) * Math.min(1, mv.weave);
    v = { x: v.x - v.y * w, y: v.y + v.x * w };
  }
  if (mv.dodge) v = blend([v, 1], [dodge(s, 90, 1.5), 1.2]);
  return v;
}

function fireVolley(s, api, fr) {
  if (!fr || fr.kind === 'none' || !s.canShoot || !s.player.alive) return;
  if (fr.range && dist(s) > fr.range) return;
  const at = api.aimAtPlayer(fr.kind === 'lead' ? fr.lead || 300 : 0);
  switch (fr.kind) {
    case 'aimed':
    case 'lead': api.shoot(at); break;
    case 'ring': for (const a of ring(fr.count || 6)) api.shoot(a); break;
    case 'fan': for (const a of cone(at, fr.count || 3, fr.spread || 0.5)) api.shoot(a); break;
    case 'spiral': api.shoot(spiral(s, fr.rate || 4)); break;
    case 'backshot': api.shoot(at + Math.PI); break;
    case 'burst': api.burst(at, fr.count || 4); break;
    case 'heavy': api.shootHeavy(at); break;
    case 'turrets': {
      const guns = turrets(s).filter((i) => i !== 0);
      for (const i of guns) {
        const p = s.parts[i];
        fireFrom(api, i, [api.aimAtPlayer(0, s.x + p.dx, s.y + p.dy)]);
      }
      break;
    }
    default: break;
  }
}

function runEnter(s, api, actions) {
  for (const a of actions || []) {
    switch (a.action) {
      case 'dash': {
        const at = api.aimAtPlayer();
        const angle = a.toward === 'away' ? at + Math.PI : a.toward === 'center' ? Math.atan2(s.arena.h / 2 - s.y, s.arena.w / 2 - s.x) : at;
        api.dash(angle, a.power || 1);
        break;
      }
      case 'blink': {
        let x, y;
        if (a.to === 'center') { x = s.arena.w / 2; y = s.arena.h / 2; }
        else if (a.to === 'away') { const at = api.aimAtPlayer() + Math.PI; x = s.x + Math.cos(at) * 320; y = s.y + Math.sin(at) * 320; }
        else { const ang = Math.random() * TAU; x = s.player.x + Math.cos(ang) * (a.distance || 160); y = s.player.y + Math.sin(ang) * (a.distance || 160); }
        api.blink(x, y);
        break;
      }
      case 'shield': api.shield(a.seconds || 1); break;
      case 'charge': api.charge(a.seconds || 1); break;
      case 'spawn': api.spawn(a.name || ''); break;
      case 'fireRate': api.setFireRate(a.seconds || 1); break;
      default: break;
    }
  }
}

/** Build a brain update(s, api) from a spec. Per-instance state lives in the closure. */
export function runFst(spec) {
  const states = new Map();
  for (const st of spec.states || []) states.set(st.name, st);
  const compiled = new Map();
  for (const st of states.values()) {
    compiled.set(st.name, (st.next || []).map((t) => ({ test: parseWhen(t.when) || (() => false), goto: t.goto, when: String(t.when).trim() })));
  }
  const ctx = { current: spec.start, enteredAt: null, seed: Math.random() * TAU, heading: Math.random() * TAU, fresh: true };
  // trace: seconds spent per state and the order of transitions, read by
  // the dry run so a failure can say which state the body was stuck in
  const trace = { time: {}, path: [], last: null };
  const update = function update(s, api) {
    let st = states.get(ctx.current) || states.values().next().value;
    if (!st) return;
    if (trace.last !== null) trace.time[ctx.current] = (trace.time[ctx.current] || 0) + (s.time - trace.last);
    trace.last = s.time;
    if (!trace.path.length || trace.path[trace.path.length - 1] !== ctx.current) trace.path.push(ctx.current);
    if (ctx.fresh) {
      ctx.fresh = false;
      ctx.enteredAt = s.time;
      if (st.fire && st.fire.every) api.setFireRate(st.fire.every);
      runEnter(s, api, st.enter);
    }
    // transitions first, so a state can hand off before acting. A state
    // that started a charge leaves only through \`charged\` until the charge
    // is spent (finishing it is the only way out)
    const locked = s.charge > 0 && charges(st);
    for (const t of compiled.get(st.name) || []) {
      if (locked && t.when !== 'charged') continue;
      if (t.test(s, ctx) && states.has(t.goto)) {
        // a transition to the state itself re-enters it: the timer resets
        // and the enter actions run again ("next after:2 -> nest" in nest
        // spawns every two seconds)
        ctx.current = t.goto;
        ctx.enteredAt = s.time;
        st = states.get(t.goto);
        if (st.fire && st.fire.every) api.setFireRate(st.fire.every);
        runEnter(s, api, st.enter);
        break;
      }
    }
    const mvs = movesOf(st);
    let v;
    let power = 0;
    if (mvs.length === 1) {
      v = moveVector(s, mvs[0], ctx);
      power = mvs[0].power || 1;
    } else {
      // several moves: the average of their steering, at their mean power
      v = blend(...mvs.map((m) => [moveVector(s, m, ctx), 1]));
      for (const m of mvs) power += (m.power || 1) / mvs.length;
    }
    drive(api, v, power);
    fireVolley(s, api, st.fire);
  };
  update.trace = trace;
  update.moves = Object.fromEntries([...states.values()].map((st) => [st.name, movesOf(st).map((m) => m.kind).join('+')]));
  return update;
}

/** Does this state start a charge on entry? */
function charges(st) {
  return (st.enter || []).some((a) => a.action === 'charge');
}

/** The move list of a state: \`moves\` when given, else the single \`move\`. */
function movesOf(st) {
  if (Array.isArray(st.moves) && st.moves.length) return st.moves;
  return [st.move || { kind: 'hold' }];
}

/** Kinds and condition words the validator accepts (kept next to the interpreter). */
export const FST_MOVES = ['seek', 'flee', 'intercept', 'orbit', 'band', 'strafe', 'wander', 'center', 'hold', 'bounce', 'escort', 'boids'];
export const FST_FIRES = ['none', 'aimed', 'lead', 'ring', 'fan', 'spiral', 'backshot', 'turrets', 'burst', 'heavy'];
export const FST_ACTIONS = ['dash', 'blink', 'shield', 'spawn', 'fireRate', 'charge'];
export const FST_WHEN = ['dist<N', 'dist>N', 'hp<F', 'hp>F', 'playerHp<F', 'playerHp>F', 'allies<N', 'allies>N', 'kin<N', 'kin>N', 'wave<N', 'wave>N', 'after:S', 'chance:P', 'watched', 'unwatched', 'hit', 'threatened', 'charged', 'nearCenter', 'farFromCenter', 'canDash', 'canBlink', 'canShield', 'canSpawn', 'always'];
`,cs=new Map;function ls(e,t){cs.set(e,t)}function us(e){return cs.get(e)??null}function ds(){return[...cs.entries()].sort((e,t)=>e[0].localeCompare(t[0])).map(([e,t])=>({path:e,bytes:t.length}))}var fs=[...dn,bn,xn];for(let e of fs)ls(`/enemies/${e.name.toLowerCase()}.js`,e.code);var ps={"/lib/steer.js":ns,"/lib/fsm.js":rs,"/lib/aim.js":is,"/lib/timers.js":as,"/lib/behave.js":os,"/lib/fst.js":ss,"/lib/patterns.js":ts};for(let[e,t]of Object.entries(ps))ls(e,t);var ms=`neonvoid_local_model`,hs={e4b:{id:`e4b`,label:`Gemma 4 E4B`,url:`https://huggingface.co/litert-community/gemma-4-E4B-it-litert-lm/resolve/main/gemma-4-E4B-it-web.litertlm`,bytes:0xb0f84000,thinking:!0,constrainedDecoding:!1},"26b":{id:`26b`,label:`Gemma 4 26B A4B`,url:`https://huggingface.co/litert-community/gemma-4-26B-A4B-it-litert-lm/resolve/main/gemma-4-26B-A4B-it-gpu.litertlm`,bytes:0x3acf34000,thinking:!1,constrainedDecoding:!1,headChunkedAttentionMib:32,kvCacheType:`int8`}},gs=(()=>{try{return localStorage.getItem(ms)===`26b`?`26b`:`e4b`}catch{return`e4b`}})();function _s(){return hs[gs]}var vs=new Set;function ys(e){return vs.add(e),()=>void vs.delete(e)}function bs(e){gs=e;try{localStorage.setItem(ms,e)}catch{}for(let e of vs)e()}function xs(){return d.modelChosen&&(d.llmPhase===`ready`||d.llmPhase===`error`||d.llmPhase===`idle`)}var Ss=[`auto`,`on`,`off`],Cs=`neonvoid_think_local`,ws=(()=>{try{let e=localStorage.getItem(Cs);return e===`on`||e===`auto`?e:`off`}catch{return`off`}})(),Ts=new Set;function Es(e){return Ts.add(e),()=>void Ts.delete(e)}function Ds(){ws=Ss[(Ss.indexOf(ws)+1)%Ss.length];try{localStorage.setItem(Cs,ws)}catch{}for(let e of Ts)e()}function Os(){return ws===`auto`?_s().thinking:ws===`on`}function ks(){return ws===`auto`?`AUTO (${_s().thinking?`ON`:`OFF`})`:ws.toUpperCase()}var As=[{id:`e4b`,title:`GEMMA 4 E4B`,blurb:`on-device · 3 GB · quick to load`},{id:`26b`,title:`GEMMA 4 26B A4B`,blurb:`on-device · 16 GB · much smarter, same decode speed`}];function js(){return As}function Ms(){return gs}var Ns={dist:`dist`,playerdist:`dist`,distance:`dist`,range:`dist`,hp:`hp`,health:`hp`,playerhp:`playerHp`,allies:`allies`,kin:`kin`,wave:`wave`},Ps={watched:`watched`,unwatched:`unwatched`,hit:`hit`,threatened:`threatened`,charged:`charged`,nearcenter:`nearCenter`,farfromcenter:`farFromCenter`,candash:`canDash`,canblink:`canBlink`,canshield:`canShield`,canspawn:`canSpawn`,always:`always`},Fs=class extends SyntaxError{constructor(e,t,n,r){super(e),this.expected=t,this.found=n,this.location=r,this.name=`SyntaxError`}format(e){let t=`Error: `+this.message;if(this.location){let n=null,r=e.find(e=>e.source===this.location.source);r&&(n=r.text.split(/\r\n|\n|\r/g));let i=this.location.start,a=this.location.source&&typeof this.location.source.offset==`function`?this.location.source.offset(i):i,o=this.location.source+`:`+a.line+`:`+a.column;if(n){let e=this.location.end,r=``.padEnd(a.line.toString().length,` `),s=n[i.line-1],c=(i.line===e.line?e.column:s.length+1)-i.column||1;t+=`
 --> `+o+`
`+r+` |
`+a.line+` | `+s+`
`+r+` | `+``.padEnd(i.column-1,` `)+``.padEnd(c,`^`)}else t+=`
 at `+o}return t}static buildMessage(e,t){function n(e){return e.codePointAt(0).toString(16).toUpperCase()}let r=Object.prototype.hasOwnProperty.call(RegExp.prototype,`unicode`)?RegExp(`[\\p{C}\\p{Mn}\\p{Mc}]`,`gu`):null;function i(e){return r?e.replace(r,e=>`\\u{`+n(e)+`}`):e}function a(e,t){return i(e.replace(t,`\\$&`).replace(/\0/g,`\\0`).replace(/\t/g,`\\t`).replace(/\n/g,`\\n`).replace(/\r/g,`\\r`).replace(/[\x00-\x0F]/g,e=>`\\x0`+n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g,e=>`\\x`+n(e)))}function o(e){return a(e,/[\\"]/g)}function s(e){return a(e,/[\\\]^-]/g)}let c={literal(e){return`"`+o(e.text)+`"`},class(e){let t=e.parts.map(e=>Array.isArray(e)?s(e[0])+`-`+s(e[1]):s(e));return`[`+(e.inverted?`^`:``)+t.join(``)+`]`+(e.unicode?`u`:``)},any(){return`any character`},end(){return`end of input`},other(e){return e.description}};function l(e){return c[e.type](e)}function u(e){let t=e.map(l);if(t.sort(),t.length>0){let e=1;for(let n=1;n<t.length;n++)t[n-1]!==t[n]&&(t[e]=t[n],e++);t.length=e}switch(t.length){case 1:return t[0];case 2:return t[0]+` or `+t[1];default:return t.slice(0,-1).join(`, `)+`, or `+t[t.length-1]}}function d(e){return e?`"`+o(e)+`"`:`end of input`}return`Expected `+u(e)+` but `+d(t)+` found.`}};function Is(e,t){t=t===void 0?{}:t;let n={},r=t.grammarSource,i={Program:vr},a=vr,o=`start`,s=`charge`,c=`dash`,l=`move`,u=`fire`,d=`api.`,f=`enter`,p=`next`,m=`goto`,h=`player`,g=`facing`,_=X(`a comment (# ...)`),v=Y(`#`,!1),y=fr([`\r`,`
`],!0,!1,!1),b=X(`a start line (start NAME)`),x=Y(`start`,!0),S=Y(`:`,!1),C=Y(`;`,!1),ee=X(`a state line (NAME: move KIND ... | fire KIND ... | enter ACTION ... | next COND -> NAME)`),w=X(`a continuation line (a clause, optionally after |)`),T=Y(`|`,!1),E=X(`a clause starting with move, fire, enter or next`),te=Y(`seek`,!0),D=Y(`flee`,!0),O=Y(`intercept`,!0),k=Y(`orbit`,!0),A=Y(`band`,!0),j=Y(`strafe`,!0),M=Y(`wander`,!0),N=Y(`center`,!0),P=Y(`hold`,!0),F=Y(`bounce`,!0),ne=Y(`escort`,!0),I=Y(`boids`,!0),L=Y(`chase`,!0),re=Y(`hunt`,!0),ie=Y(`approach`,!0),ae=Y(`pursue`,!0),oe=Y(`retreat`,!0),se=Y(`circle`,!0),ce=Y(`drift`,!0),R=Y(`roam`,!0),le=Y(`patrol`,!0),ue=Y(`zigzag`,!0),de=Y(`zig`,!0),fe=Y(`weave`,!0),pe=Y(`dodge`,!0),me=Y(`cross`,!0),he=Y(`charge`,!0),ge=Y(`lunge`,!0),_e=Y(`swarm`,!0),ve=Y(`flock`,!0),ye=Y(`idle`,!0),be=Y(`wait`,!0),xe=Y(`stop`,!0),Se=Y(`calm`,!0),Ce=Y(`aggressive`,!0),z=Y(`attack`,!0),we=Y(`evade`,!0),Te=Y(`guard`,!0),Ee=Y(`kite`,!0),De=Y(`dash`,!0),Oe=Y(`aimed`,!0),ke=Y(`lead`,!0),Ae=Y(`ring`,!0),je=Y(`fan`,!0),Me=Y(`spiral`,!0),Ne=Y(`backshot`,!0),Pe=Y(`turrets`,!0),Fe=Y(`burst`,!0),Ie=Y(`heavy`,!0),Le=Y(`blink`,!0),Re=Y(`shield`,!0),ze=Y(`spawn`,!0),Be=Y(`fireRate`,!0),Ve=fr([[`A`,`Z`],[`a`,`z`],[`0`,`9`],`_`,`-`],!1,!1,!1),He=Y(`move`,!0),Ue=Y(`fire`,!0),We=Y(`api.`,!0),Ge=Y(`enter`,!0),Ke=Y(`next`,!0),qe=Y(`goto`,!0),Je=Y(`to`,!0),Ye=Y(`when`,!0),Xe=Y(`if`,!0),Ze=Y(`on`,!0),B=Y(`transition`,!0),Qe=X(`an arrow (->) or goto`),$e=Y(`->`,!1),et=Y(`=>`,!1),tt=X(`a condition: dist<N, dist>N, hp<F, hp>F, playerHp<F, playerHp>F, allies<N, allies>N, kin<N, kin>N, wave<N, wave>N, after:S, chance:P, watched, unwatched, hit, threatened, charged, nearCenter, farFromCenter, canDash, canBlink, canShield, canSpawn, always (or !COND / not COND, A && B, A || B)`),nt=Y(`&&`,!1),rt=Y(`and`,!0),it=Y(`||`,!1),at=Y(`or`,!0),ot=Y(`&`,!1),st=Y(`!`,!1),ct=Y(`not`,!0),lt=Y(`player`,!0),ut=Y(`playerDist`,!0),V=Y(`distance`,!0),dt=Y(`dist`,!0),ft=Y(`range`,!0),pt=Y(`playerHp`,!0),mt=Y(`health`,!0),ht=Y(`hp`,!0),gt=Y(`allies`,!0),_t=Y(`kin`,!0),vt=Y(`wave`,!0),yt=Y(`<=`,!1),bt=Y(`>=`,!1),xt=Y(`==`,!1),St=fr([[`<`,`>`]],!1,!1,!1),Ct=Y(`%`,!1),wt=Y(`after`,!0),Tt=Y(`chance`,!0),Et=Y(`.`,!1),Dt=Y(`facing`,!0),Ot=Y(`faces`,!0),kt=Y(`angle`,!0),At=Y(`looking`,!0),jt=Y(`looks`,!0),Mt=Y(`aiming`,!0),Nt=Y(`aims`,!0),Pt=Y(`=`,!1),Ft=fr([[`A`,`Z`],[`a`,`z`],`_`],!1,!1,!1),It=Y(`playerFacingAway`,!0),Lt=Y(`unfacing`,!0),Rt=Y(`notFacing`,!0),zt=Y(`unseen`,!0),Bt=Y(`unobserved`,!0),Vt=Y(`notWatched`,!0),Ht=Y(`hidden`,!0),H=Y(`playerFacing`,!0),Ut=Y(`playerWatched`,!0),Wt=Y(`playerWatching`,!0),Gt=Y(`faced`,!0),Kt=Y(`seen`,!0),qt=Y(`targeted`,!0),Jt=Y(`observed`,!0),Yt=Y(`aimedAt`,!0),Xt=Y(`watched`,!0),Zt=Y(`unwatched`,!0),Qt=Y(`hit`,!0),$t=Y(`threatened`,!0),en=Y(`charged`,!0),tn=Y(`nearCenter`,!0),nn=Y(`farFromCenter`,!0),rn=Y(`canDash`,!0),an=Y(`canBlink`,!0),on=Y(`canShield`,!0),sn=Y(`canSpawn`,!0),cn=Y(`always`,!0),ln=X(`a value (number or word)`),un=X(`a number`),dn=Y(`-`,!1),fn=fr([[`0`,`9`]],!1,!1,!1),pn=Y(`/`,!1),mn=X(`a word`),hn=fr([[`A`,`Z`],[`a`,`z`],[`0`,`9`],`_`,`.`,`-`],!1,!1,!1),gn=X(`a name`),_n=X(`a line break`),vn=Y(`\r
`,!1),yn=fr([`
`,`\r`],!1,!1,!1),bn=fr([` `,`	`],!1,!1,!1),xn=pr();function Sn(e){return e}function Cn(e,t){return t?[...e,t]:e}function wn(){return null}function Tn(e){return{type:`start`,name:e,line:ur().start.line}}function En(e){return{type:`start`,name:e,line:ur().start.line}}function Dn(e,t){return{type:`state`,name:e,clauses:t??[],line:ur().start.line}}function On(e,t){return t}function kn(e,t){return[e,...t].join(`_`)}function An(e){return{type:`cont`,clauses:e,line:ur().start.line}}function jn(e,t){return t}function Mn(e,t){return[e,...t].filter(e=>e!==null)}function Nn(e,t){return{type:`move`,kind:e,tokens:t}}function Pn(e,t){return{type:`fire`,kind:e,tokens:t}}function Fn(e){return e.toLowerCase()}function In(e){return e.toLowerCase()}function Ln(e,t){return{type:`enter`,action:e,tokens:t}}function Rn(e){return e.toLowerCase()===`firerate`?`fireRate`:e.toLowerCase()}function zn(e,t){return{type:`move`,kind:e,tokens:t}}function Bn(e,t){return{type:`fire`,kind:e,tokens:t}}function Vn(e,t){return{type:`enter`,action:e,tokens:t}}function Hn(e,t,n){return{type:`next-action`,when:e,action:t,tokens:n}}function Un(e,t,n){return{type:`next-move`,when:e,kind:t,tokens:n}}function Wn(e,t,n){return{type:`next-fire`,when:e,kind:t,tokens:n}}function Gn(e,t,n){return{type:`next-fire`,when:e,kind:t,tokens:n}}function U(e,t,n){return n}function Kn(e,t,n){return n?{type:`next`,when:e,goto:t,inline:n}:{type:`next`,when:e,goto:t}}function qn(){return null}function Jn(e,t){return{type:`enter`,action:e,tokens:t}}function Yn(e,t,n){return[t,n]}function W(e,t){return t.reduce((e,[t,n])=>`${e} ${t===`&&`||t===`&`||t.toLowerCase()===`and`?`&&`:`||`} ${n}`,e)}function Xn(e){return e.startsWith(`!`)?e.slice(1):`!${e}`}function Zn(e){return e}function Qn(e,t,n,r){return`${Ns[e.toLowerCase()]}${t===`==`?`=`:t}${r?n/100:n}`}function $n(e,t){return`${e.toLowerCase()}:${t}`}function er(e){return e&&/^(away|off|elsewhere|not|un|other)/i.test(e)?`unwatched`:`watched`}function tr(){return`unwatched`}function nr(){return`watched`}function rr(e){return Ps[e.toLowerCase()]}function ir(e){return e}function ar(e){return Number(e)}let G=t.peg$currPos|0,K=G,or=[{line:1,column:1}],sr=G,cr=t.peg$maxFailExpected||[],q=t.peg$silentFails|0,lr,J;if(t.startRule){if(!(t.startRule in i))throw Error(`Can't start parsing from rule "`+t.startRule+`".`);a=i[t.startRule]}function ur(){return gr(K,G)}function dr(t=G){let n=e.codePointAt(t);return n===void 0?``:String.fromCodePoint(n)}function Y(e,t){return{type:`literal`,text:e,ignoreCase:t}}function fr(e,t,n,r){return{type:`class`,parts:e,inverted:t,ignoreCase:n,unicode:r}}function pr(){return{type:`any`}}function mr(){return{type:`end`}}function X(e){return{type:`other`,description:e}}function hr(t){let n=or[t],r;if(n)return n;if(t>=or.length)r=or.length-1;else for(r=t;!or[--r];);for(n=or[r],n={line:n.line,column:n.column};r<t;)e.charCodeAt(r)===10?(n.line++,n.column=1):n.column++,r++;return or[t]=n,n}function gr(e,t,n){let i=hr(e),a=hr(t),o={source:r,start:{offset:e,line:i.line,column:i.column},end:{offset:t,line:a.line,column:a.column}};return n&&r&&typeof r.offset==`function`&&(o.start=r.offset(o.start),o.end=r.offset(o.end)),o}function Z(e){G<sr||(G>sr&&(sr=G,cr=[]),cr.push(e))}function _r(e,t,n){return new Fs(Fs.buildMessage(e,t),e,t,n)}function vr(){let e,t,r,i,a,o,s;for(e=G,t=[];r=Yr(),r!==n;)t.push(r);for(r=[];;){if(i=G,a=yr(),a!==n){for(o=[];s=Yr(),s!==n;)o.push(s);o.length<1&&(o=n),o===n?(G=i,i=n):(K=i,i=Sn(a))}else G=i,i=n;if(i===n)break;r.push(i)}for(i=yr(),i===n&&(i=null),a=[];o=Yr(),o!==n;)a.push(o);return o=Zr(),o===n?(G=e,e=n):(K=e,e=Cn(r,i)),e}function yr(){let e;return e=br(),e===n&&(e=xr(),e===n&&(e=Sr(),e===n&&(e=wr()))),e}function br(){let t,r,i,a;if(q++,t=G,e.charCodeAt(G)===35?(r=`#`,G++):(r=n,q===0&&Z(v)),r!==n){for(i=[];a=e.charAt(G),a!==``&&(J=a.charCodeAt(0),J!==13&&J!==10)?G++:(a=n,q===0&&Z(y)),a!==n;)i.push(a);K=t,t=wn()}else G=t,t=n;return q--,t===n&&(r=n,q===0&&Z(_)),t}function xr(){let t,r,i,a,s,c,l,u,d;if(q++,t=G,r=e.substr(G,5),r.toLowerCase()===o?G+=5:(r=n,q===0&&Z(x)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);i.length<1&&(i=n),i===n?(G=t,t=n):(a=Jr(),a===n?(G=t,t=n):(K=t,t=Tn(a)))}else G=t,t=n;if(t===n){if(t=G,r=e.substr(G,5),r.toLowerCase()===o?G+=5:(r=n,q===0&&Z(x)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);if(e.charCodeAt(G)===58?(a=`:`,G++):(a=n,q===0&&Z(S)),a!==n){for(s=[];c=Q(),c!==n;)s.push(c);if(c=Jr(),c!==n){for(l=[];u=Q(),u!==n;)l.push(u);u=G,q++,d=Xr(),d===n&&(e.charCodeAt(G)===59?(d=`;`,G++):(d=n,q===0&&Z(C)),d===n&&(d=Zr())),q--,d===n?u=n:(G=u,u=void 0),u===n?(G=t,t=n):(K=t,t=En(c))}else G=t,t=n}else G=t,t=n}else G=t,t=n}return q--,t===n&&(r=n,q===0&&Z(b)),t}function Sr(){let t,r,i,a,o,s;if(q++,t=G,r=Cr(),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);if(e.charCodeAt(G)===58?(a=`:`,G++):(a=n,q===0&&Z(S)),a!==n){for(o=[];s=Q(),s!==n;)o.push(s);s=Tr(),s===n&&(s=null),K=t,t=Dn(r,s)}else G=t,t=n}else G=t,t=n;return q--,t===n&&(r=n,q===0&&Z(ee)),t}function Cr(){let e,t,r,i,a,o;if(e=G,t=Jr(),t!==n){for(r=[];;){for(i=G,a=[];o=Q(),o!==n;)a.push(o);if(a.length<1&&(a=n),a===n?(G=i,i=n):(o=Jr(),o===n?(G=i,i=n):(K=i,i=On(t,o))),i===n)break;r.push(i)}K=e,e=kn(t,r)}else G=e,e=n;return e}function wr(){let t,r,i,a,o;if(q++,t=G,r=G,e.charCodeAt(G)===124?(i=`|`,G++):(i=n,q===0&&Z(T)),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);i=[i,a],r=i}else G=r,r=n;return r===n&&(r=null),i=Tr(),i===n?(G=t,t=n):(K=t,t=An(i)),q--,t===n&&(r=n,q===0&&Z(w)),t}function Tr(){let e,t,r,i,a,o,s,c;if(e=G,t=Dr(),t!==n){for(r=[];;){for(i=G,a=[];o=Q(),o!==n;)a.push(o);if(o=Er(),o!==n){for(s=[];c=Q(),c!==n;)s.push(c);c=Dr(),c===n?(G=i,i=n):(K=i,i=jn(t,c))}else G=i,i=n;if(i===n)break;r.push(i)}for(i=G,a=[];o=Q(),o!==n;)a.push(o);o=Er(),o===n?(G=i,i=n):(a=[a,o],i=a),i===n&&(i=null),K=e,e=Mn(t,r)}else G=e,e=n;return e}function Er(){let t,r,i,a,o,s,c,l;if(e.charCodeAt(G)===124?(t=`|`,G++):(t=n,q===0&&Z(T)),t===n){if(t=G,e.charCodeAt(G)===59?(r=`;`,G++):(r=n,q===0&&Z(C)),r!==n){for(i=G,q++,a=G,o=[];s=Q(),s!==n;)o.push(s);if(s=Jr(),s!==n){for(c=[];l=Q(),l!==n;)c.push(l);e.charCodeAt(G)===58?(l=`:`,G++):(l=n,q===0&&Z(S)),l===n?(G=a,a=n):(o=[o,s,c,l],a=o)}else G=a,a=n;q--,a===n?i=void 0:(G=i,i=n),i===n?(G=t,t=n):(r=[r,i],t=r)}else G=t,t=n}return t}function Dr(){let e;return q++,e=Fr(),e===n&&(e=Ir(),e===n&&(e=Lr(),e===n&&(e=Rr(),e===n&&(e=Mr(),e===n&&(e=Or(),e===n&&(e=kr())))))),q--,e===n&&q===0&&Z(E),e}function Or(){let e,t,r;return e=G,t=Ar(),t===n?(G=e,e=n):(r=Wr(),K=e,e=Nn(t,r)),e}function kr(){let e,t,r;return e=G,t=jr(),t===n?(G=e,e=n):(r=Wr(),K=e,e=Pn(t,r)),e}function Ar(){let t,r,i,a;return t=G,r=e.substr(G,4),r.toLowerCase()===`seek`?G+=4:(r=n,q===0&&Z(te)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`flee`?G+=4:(r=n,q===0&&Z(D)),r===n&&(r=e.substr(G,9),r.toLowerCase()===`intercept`?G+=9:(r=n,q===0&&Z(O)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`orbit`?G+=5:(r=n,q===0&&Z(k)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`band`?G+=4:(r=n,q===0&&Z(A)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`strafe`?G+=6:(r=n,q===0&&Z(j)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`wander`?G+=6:(r=n,q===0&&Z(M)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`center`?G+=6:(r=n,q===0&&Z(N)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`hold`?G+=4:(r=n,q===0&&Z(P)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`bounce`?G+=6:(r=n,q===0&&Z(F)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`escort`?G+=6:(r=n,q===0&&Z(ne)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`boids`?G+=5:(r=n,q===0&&Z(I)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`chase`?G+=5:(r=n,q===0&&Z(L)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`hunt`?G+=4:(r=n,q===0&&Z(re)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`approach`?G+=8:(r=n,q===0&&Z(ie)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`pursue`?G+=6:(r=n,q===0&&Z(ae)),r===n&&(r=e.substr(G,7),r.toLowerCase()===`retreat`?G+=7:(r=n,q===0&&Z(oe)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`circle`?G+=6:(r=n,q===0&&Z(se)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`drift`?G+=5:(r=n,q===0&&Z(ce)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`roam`?G+=4:(r=n,q===0&&Z(R)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`patrol`?G+=6:(r=n,q===0&&Z(le)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`zigzag`?G+=6:(r=n,q===0&&Z(ue)),r===n&&(r=e.substr(G,3),r.toLowerCase()===`zig`?G+=3:(r=n,q===0&&Z(de)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`weave`?G+=5:(r=n,q===0&&Z(fe)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`dodge`?G+=5:(r=n,q===0&&Z(pe)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`cross`?G+=5:(r=n,q===0&&Z(me)),r===n&&(r=e.substr(G,6),r.toLowerCase()===s?G+=6:(r=n,q===0&&Z(he)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`lunge`?G+=5:(r=n,q===0&&Z(ge)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`swarm`?G+=5:(r=n,q===0&&Z(_e)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`flock`?G+=5:(r=n,q===0&&Z(ve)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`idle`?G+=4:(r=n,q===0&&Z(ye)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`wait`?G+=4:(r=n,q===0&&Z(be)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`stop`?G+=4:(r=n,q===0&&Z(xe)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`calm`?G+=4:(r=n,q===0&&Z(Se)),r===n&&(r=e.substr(G,10),r.toLowerCase()===`aggressive`?G+=10:(r=n,q===0&&Z(Ce)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`attack`?G+=6:(r=n,q===0&&Z(z)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`evade`?G+=5:(r=n,q===0&&Z(we)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`guard`?G+=5:(r=n,q===0&&Z(Te)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`kite`?G+=4:(r=n,q===0&&Z(Ee)),r===n&&(r=e.substr(G,4),r.toLowerCase()===c?G+=4:(r=n,q===0&&Z(De))))))))))))))))))))))))))))))))))))))))),r===n?(G=t,t=n):(i=G,q++,a=Pr(),q--,a===n?i=void 0:(G=i,i=n),i===n?(G=t,t=n):(K=t,t=Fn(r))),t}function jr(){let t,r,i,a;return t=G,r=e.substr(G,5),r.toLowerCase()===`aimed`?G+=5:(r=n,q===0&&Z(Oe)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`lead`?G+=4:(r=n,q===0&&Z(ke)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`ring`?G+=4:(r=n,q===0&&Z(Ae)),r===n&&(r=e.substr(G,3),r.toLowerCase()===`fan`?G+=3:(r=n,q===0&&Z(je)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`spiral`?G+=6:(r=n,q===0&&Z(Me)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`backshot`?G+=8:(r=n,q===0&&Z(Ne)),r===n&&(r=e.substr(G,7),r.toLowerCase()===`turrets`?G+=7:(r=n,q===0&&Z(Pe)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`burst`?G+=5:(r=n,q===0&&Z(Fe)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`heavy`?G+=5:(r=n,q===0&&Z(Ie)))))))))),r===n?(G=t,t=n):(i=G,q++,a=Pr(),q--,a===n?i=void 0:(G=i,i=n),i===n?(G=t,t=n):(K=t,t=In(r))),t}function Mr(){let e,t,r;return e=G,t=Nr(),t===n?(G=e,e=n):(r=Wr(),K=e,e=Ln(t,r)),e}function Nr(){let t,r,i,a;return t=G,r=e.substr(G,4),r.toLowerCase()===c?G+=4:(r=n,q===0&&Z(De)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`blink`?G+=5:(r=n,q===0&&Z(Le)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`shield`?G+=6:(r=n,q===0&&Z(Re)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`spawn`?G+=5:(r=n,q===0&&Z(ze)),r===n&&(r=e.substr(G,6),r.toLowerCase()===s?G+=6:(r=n,q===0&&Z(he)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`firerate`?G+=8:(r=n,q===0&&Z(Be))))))),r===n?(G=t,t=n):(i=G,q++,a=Pr(),q--,a===n?i=void 0:(G=i,i=n),i===n?(G=t,t=n):(K=t,t=Rn(r))),t}function Pr(){let t;return t=e.charAt(G),J=t.charCodeAt(0),J>=65&&J<=90||J>=97&&J<=122||J>=48&&J<=57||J===95||J===45?G++:(t=n,q===0&&Z(Ve)),t}function Fr(){let t,r,i,a,o;if(t=G,r=e.substr(G,4),r.toLowerCase()===l?G+=4:(r=n,q===0&&Z(He)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);i.length<1&&(i=n),i===n?(G=t,t=n):(a=Jr(),a===n?(G=t,t=n):(o=Wr(),K=t,t=zn(a,o)))}else G=t,t=n;return t}function Ir(){let t,r,i,a,o,s;if(t=G,r=e.substr(G,4),r.toLowerCase()===u?G+=4:(r=n,q===0&&Z(Ue)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);i.length<1&&(i=n),i===n?(G=t,t=n):(a=e.substr(G,4),a.toLowerCase()===d?G+=4:(a=n,q===0&&Z(We)),a===n&&(a=null),o=Jr(),o===n?(G=t,t=n):(s=Wr(),K=t,t=Bn(o,s)))}else G=t,t=n;return t}function Lr(){let t,r,i,a,o,s,c,l;if(t=G,r=e.substr(G,5),r.toLowerCase()===f?G+=5:(r=n,q===0&&Z(Ge)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);if(i.length<1&&(i=n),i!==n){if(a=G,q++,o=G,s=Vr(),s!==n){for(c=[];l=Q(),l!==n;)c.push(l);l=Br(),l===n&&(l=Er(),l===n&&(l=Xr(),l===n&&(l=Zr()))),l===n?(G=o,o=n):(s=[s,c,l],o=s)}else G=o,o=n;q--,o===n?a=void 0:(G=a,a=n),a===n?(G=t,t=n):(o=Jr(),o===n?(G=t,t=n):(s=Wr(),K=t,t=Vn(o,s)))}else G=t,t=n}else G=t,t=n;return t}function Rr(){let t,r,i,a,o,s,c,h,g,_,v,y,b,x;if(t=G,r=zr(),r!==n){if(i=Vr(),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);if(o=Br(),o!==n){for(s=[];c=Q(),c!==n;)s.push(c);if(c=G,h=e.substr(G,5),h.toLowerCase()===f?G+=5:(h=n,q===0&&Z(Ge)),h!==n){for(g=[];_=Q(),_!==n;)g.push(_);g.length<1&&(g=n),g===n?(G=c,c=n):(h=[h,g],c=h)}else G=c,c=n;c===n&&(c=null),h=Nr(),h===n?(G=t,t=n):(g=Wr(),K=t,t=Hn(i,h,g))}else G=t,t=n}else G=t,t=n}else G=t,t=n;if(t===n){if(t=G,r=zr(),r!==n){if(i=Vr(),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);if(o=Br(),o!==n){for(s=[];c=Q(),c!==n;)s.push(c);if(c=G,h=e.substr(G,4),h.toLowerCase()===l?G+=4:(h=n,q===0&&Z(He)),h!==n){for(g=[];_=Q(),_!==n;)g.push(_);g.length<1&&(g=n),g===n?(G=c,c=n):(h=[h,g],c=h)}else G=c,c=n;c===n&&(c=null),h=Ar(),h===n?(G=t,t=n):(g=Wr(),K=t,t=Un(i,h,g))}else G=t,t=n}else G=t,t=n}else G=t,t=n;if(t===n){if(t=G,r=zr(),r!==n){if(i=Vr(),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);if(o=Br(),o!==n){for(s=[];c=Q(),c!==n;)s.push(c);if(c=e.substr(G,4),c.toLowerCase()===u?G+=4:(c=n,q===0&&Z(Ue)),c!==n){for(h=[];g=Q(),g!==n;)h.push(g);h.length<1&&(h=n),h===n?(G=t,t=n):(g=e.substr(G,4),g.toLowerCase()===d?G+=4:(g=n,q===0&&Z(We)),g===n&&(g=null),_=Jr(),_===n?(G=t,t=n):(v=Wr(),K=t,t=Wn(i,_,v)))}else G=t,t=n}else G=t,t=n}else G=t,t=n}else G=t,t=n;if(t===n){if(t=G,r=zr(),r!==n){if(i=Vr(),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);if(o=Br(),o!==n){for(s=[];c=Q(),c!==n;)s.push(c);c=jr(),c===n?(G=t,t=n):(h=Wr(),K=t,t=Gn(i,c,h))}else G=t,t=n}else G=t,t=n}else G=t,t=n;if(t===n){if(t=G,r=zr(),r!==n){if(i=Vr(),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);if(o=Br(),o!==n){for(s=[];c=Q(),c!==n;)s.push(c);for(c=e.substr(G,4),c.toLowerCase()===p?G+=4:(c=n,q===0&&Z(Ke)),c===n&&(c=e.substr(G,4),c.toLowerCase()===m?G+=4:(c=n,q===0&&Z(qe)),c===n&&(c=e.substr(G,2),c.toLowerCase()===`to`?G+=2:(c=n,q===0&&Z(Je)))),c===n&&(c=null),h=[];g=Q(),g!==n;)h.push(g);if(g=Jr(),g!==n){for(_=G,v=[];y=Q(),y!==n;)v.push(y);if(e.charCodeAt(G)===58?(y=`:`,G++):(y=n,q===0&&Z(S)),y!==n){for(b=[];x=Q(),x!==n;)b.push(x);x=Tr(),x===n?(G=_,_=n):(K=_,_=U(i,g,x))}else G=_,_=n;_===n&&(_=null),K=t,t=Kn(i,g,_)}else G=t,t=n}else G=t,t=n}else G=t,t=n}else G=t,t=n;if(t===n){if(t=G,r=e.substr(G,5),r.toLowerCase()===f?G+=5:(r=n,q===0&&Z(Ge)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);i.length<1&&(i=n),i===n?(G=t,t=n):(a=Vr(),a===n?(G=t,t=n):(K=t,t=qn()))}else G=t,t=n;if(t===n){if(t=G,r=e.substr(G,4),r.toLowerCase()===p?G+=4:(r=n,q===0&&Z(Ke)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);i.length<1&&(i=n),i===n?(G=t,t=n):(a=Nr(),a===n?(G=t,t=n):(o=Wr(),K=t,t=Jn(a,o)))}else G=t,t=n}}}}}}return t}function zr(){let t,r,i,a;if(t=G,r=e.substr(G,4),r.toLowerCase()===p?G+=4:(r=n,q===0&&Z(Ke)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`when`?G+=4:(r=n,q===0&&Z(Ye)),r===n&&(r=e.substr(G,2),r.toLowerCase()===`if`?G+=2:(r=n,q===0&&Z(Xe)),r===n&&(r=e.substr(G,2),r.toLowerCase()===`on`?G+=2:(r=n,q===0&&Z(Ze)),r===n&&(r=e.substr(G,5),r.toLowerCase()===f?G+=5:(r=n,q===0&&Z(Ge)),r===n&&(r=e.substr(G,10),r.toLowerCase()===`transition`?G+=10:(r=n,q===0&&Z(B)),r===n&&(r=e.substr(G,4),r.toLowerCase()===m?G+=4:(r=n,q===0&&Z(qe)))))))),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);i.length<1&&(i=n),i===n?(G=t,t=n):(r=[r,i],t=r)}else G=t,t=n;return t===n&&(t=``),t}function Br(){let t;return q++,e.substr(G,2)===`->`?(t=`->`,G+=2):(t=n,q===0&&Z($e)),t===n&&(e.substr(G,2)===`=>`?(t=`=>`,G+=2):(t=n,q===0&&Z(et)),t===n&&(t=e.substr(G,4),t.toLowerCase()===m?G+=4:(t=n,q===0&&Z(qe)))),q--,t===n&&q===0&&Z(Qe),t}function Vr(){let t,r,i,a,o,s,c,l;if(q++,t=G,r=Hr(),r!==n){for(i=[];;){for(a=G,o=[];s=Q(),s!==n;)o.push(s);if(e.substr(G,2)===`&&`?(s=`&&`,G+=2):(s=n,q===0&&Z(nt)),s===n&&(s=e.substr(G,3),s.toLowerCase()===`and`?G+=3:(s=n,q===0&&Z(rt)),s===n&&(e.substr(G,2)===`||`?(s=`||`,G+=2):(s=n,q===0&&Z(it)),s===n&&(s=e.substr(G,2),s.toLowerCase()===`or`?G+=2:(s=n,q===0&&Z(at)),s===n&&(e.charCodeAt(G)===38?(s=`&`,G++):(s=n,q===0&&Z(ot)))))),s!==n){for(c=[];l=Q(),l!==n;)c.push(l);c.length<1&&(c=n),c===n?(G=a,a=n):(l=Hr(),l===n?(G=a,a=n):(K=a,a=Yn(r,s,l)))}else G=a,a=n;if(a===n)break;i.push(a)}K=t,t=W(r,i)}else G=t,t=n;return q--,t===n&&(r=n,q===0&&Z(tt)),t}function Hr(){let t,r,i,a,o;if(t=G,e.charCodeAt(G)===33?(r=`!`,G++):(r=n,q===0&&Z(st)),r===n){if(r=G,i=e.substr(G,3),i.toLowerCase()===`not`?G+=3:(i=n,q===0&&Z(ct)),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);a.length<1&&(a=n),a===n?(G=r,r=n):(i=[i,a],r=i)}else G=r,r=n}if(r!==n){for(i=[];a=Q(),a!==n;)i.push(a);a=Hr(),a===n?(G=t,t=n):(K=t,t=Xn(a))}else G=t,t=n;if(t===n&&(t=Ur(),t===n)){if(t=G,r=e.substr(G,6),r.toLowerCase()===h?G+=6:(r=n,q===0&&Z(lt)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);i.length<1&&(i=n),i===n?(G=t,t=n):(a=Hr(),a===n?(G=t,t=n):(K=t,t=Zn(a)))}else G=t,t=n}return t}function Ur(){let t,r,i,a,o,s,c,l,u,d,f,p;if(t=G,r=e.substr(G,10),r.toLowerCase()===`playerdist`?G+=10:(r=n,q===0&&Z(ut)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`distance`?G+=8:(r=n,q===0&&Z(V)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`dist`?G+=4:(r=n,q===0&&Z(dt)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`range`?G+=5:(r=n,q===0&&Z(ft)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`playerhp`?G+=8:(r=n,q===0&&Z(pt)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`health`?G+=6:(r=n,q===0&&Z(mt)),r===n&&(r=e.substr(G,2),r.toLowerCase()===`hp`?G+=2:(r=n,q===0&&Z(ht)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`allies`?G+=6:(r=n,q===0&&Z(gt)),r===n&&(r=e.substr(G,3),r.toLowerCase()===`kin`?G+=3:(r=n,q===0&&Z(_t)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`wave`?G+=4:(r=n,q===0&&Z(vt))))))))))),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);if(e.substr(G,2)===`<=`?(a=`<=`,G+=2):(a=n,q===0&&Z(yt)),a===n&&(e.substr(G,2)===`>=`?(a=`>=`,G+=2):(a=n,q===0&&Z(bt)),a===n&&(e.substr(G,2)===`==`?(a=`==`,G+=2):(a=n,q===0&&Z(xt)),a===n&&(a=e.charAt(G),J=a.charCodeAt(0),J>=60&&J<=62?G++:(a=n,q===0&&Z(St))))),a!==n){for(o=[];s=Q(),s!==n;)o.push(s);s=Kr(),s===n?(G=t,t=n):(e.charCodeAt(G)===37?(c=`%`,G++):(c=n,q===0&&Z(Ct)),c===n&&(c=null),K=t,t=Qn(r,a,s,c))}else G=t,t=n}else G=t,t=n;if(t===n){if(t=G,r=e.substr(G,5),r.toLowerCase()===`after`?G+=5:(r=n,q===0&&Z(wt)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`chance`?G+=6:(r=n,q===0&&Z(Tt))),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);if(e.charCodeAt(G)===58?(a=`:`,G++):(a=n,q===0&&Z(S)),a!==n){for(o=[];s=Q(),s!==n;)o.push(s);s=Kr(),s===n?(G=t,t=n):(K=t,t=$n(r,s))}else G=t,t=n}else G=t,t=n;if(t===n){if(t=G,r=e.substr(G,6),r.toLowerCase()===h?G+=6:(r=n,q===0&&Z(lt)),r!==n){for(i=[];a=Q(),a!==n;)i.push(a);for(e.charCodeAt(G)===46?(a=`.`,G++):(a=n,q===0&&Z(Et)),a===n&&(a=null),o=[];s=Q(),s!==n;)o.push(s);if(s=e.substr(G,6),s.toLowerCase()===g?G+=6:(s=n,q===0&&Z(Dt)),s===n&&(s=e.substr(G,5),s.toLowerCase()===`faces`?G+=5:(s=n,q===0&&Z(Ot)),s===n&&(s=e.substr(G,5),s.toLowerCase()===`angle`?G+=5:(s=n,q===0&&Z(kt)),s===n&&(s=e.substr(G,7),s.toLowerCase()===`looking`?G+=7:(s=n,q===0&&Z(At)),s===n&&(s=e.substr(G,5),s.toLowerCase()===`looks`?G+=5:(s=n,q===0&&Z(jt)),s===n&&(s=e.substr(G,6),s.toLowerCase()===`aiming`?G+=6:(s=n,q===0&&Z(Mt)),s===n&&(s=e.substr(G,4),s.toLowerCase()===`aims`?G+=4:(s=n,q===0&&Z(Nt)))))))),s!==n){for(c=[];l=Q(),l!==n;)c.push(l);for(e.substr(G,2)===`==`?(l=`==`,G+=2):(l=n,q===0&&Z(xt)),l===n&&(e.charCodeAt(G)===61?(l=`=`,G++):(l=n,q===0&&Z(Pt))),l===n&&(l=null),u=[];d=Q(),d!==n;)u.push(d);for(d=G,f=[];p=e.charAt(G),J=p.charCodeAt(0),J>=65&&J<=90||J>=97&&J<=122||J===95?G++:(p=n,q===0&&Z(Ft)),p!==n;)f.push(p);f.length<1&&(f=n),f===n&&(f=null),d=e.substring(d,G),K=t,t=er(d)}else G=t,t=n}else G=t,t=n;t===n&&(t=G,r=e.substr(G,16),r.toLowerCase()===`playerfacingaway`?G+=16:(r=n,q===0&&Z(It)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`unfacing`?G+=8:(r=n,q===0&&Z(Lt)),r===n&&(r=e.substr(G,9),r.toLowerCase()===`notfacing`?G+=9:(r=n,q===0&&Z(Rt)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`unseen`?G+=6:(r=n,q===0&&Z(zt)),r===n&&(r=e.substr(G,10),r.toLowerCase()===`unobserved`?G+=10:(r=n,q===0&&Z(Bt)),r===n&&(r=e.substr(G,10),r.toLowerCase()===`notwatched`?G+=10:(r=n,q===0&&Z(Vt)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`hidden`?G+=6:(r=n,q===0&&Z(Ht)))))))),r===n?(G=t,t=n):(i=G,q++,a=Pr(),q--,a===n?i=void 0:(G=i,i=n),i===n?(G=t,t=n):(K=t,t=tr())),t===n&&(t=G,r=e.substr(G,12),r.toLowerCase()===`playerfacing`?G+=12:(r=n,q===0&&Z(H)),r===n&&(r=e.substr(G,13),r.toLowerCase()===`playerwatched`?G+=13:(r=n,q===0&&Z(Ut)),r===n&&(r=e.substr(G,14),r.toLowerCase()===`playerwatching`?G+=14:(r=n,q===0&&Z(Wt)),r===n&&(r=e.substr(G,6),r.toLowerCase()===g?G+=6:(r=n,q===0&&Z(Dt)),r===n&&(r=e.substr(G,5),r.toLowerCase()===`faced`?G+=5:(r=n,q===0&&Z(Gt)),r===n&&(r=e.substr(G,4),r.toLowerCase()===`seen`?G+=4:(r=n,q===0&&Z(Kt)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`targeted`?G+=8:(r=n,q===0&&Z(qt)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`observed`?G+=8:(r=n,q===0&&Z(Jt)),r===n&&(r=e.substr(G,7),r.toLowerCase()===`aimedat`?G+=7:(r=n,q===0&&Z(Yt)))))))))),r===n?(G=t,t=n):(i=G,q++,a=Pr(),q--,a===n?i=void 0:(G=i,i=n),i===n?(G=t,t=n):(K=t,t=nr())),t===n&&(t=G,r=e.substr(G,7),r.toLowerCase()===`watched`?G+=7:(r=n,q===0&&Z(Xt)),r===n&&(r=e.substr(G,9),r.toLowerCase()===`unwatched`?G+=9:(r=n,q===0&&Z(Zt)),r===n&&(r=e.substr(G,3),r.toLowerCase()===`hit`?G+=3:(r=n,q===0&&Z(Qt)),r===n&&(r=e.substr(G,10),r.toLowerCase()===`threatened`?G+=10:(r=n,q===0&&Z($t)),r===n&&(r=e.substr(G,7),r.toLowerCase()===`charged`?G+=7:(r=n,q===0&&Z(en)),r===n&&(r=e.substr(G,10),r.toLowerCase()===`nearcenter`?G+=10:(r=n,q===0&&Z(tn)),r===n&&(r=e.substr(G,13),r.toLowerCase()===`farfromcenter`?G+=13:(r=n,q===0&&Z(nn)),r===n&&(r=e.substr(G,7),r.toLowerCase()===`candash`?G+=7:(r=n,q===0&&Z(rn)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`canblink`?G+=8:(r=n,q===0&&Z(an)),r===n&&(r=e.substr(G,9),r.toLowerCase()===`canshield`?G+=9:(r=n,q===0&&Z(on)),r===n&&(r=e.substr(G,8),r.toLowerCase()===`canspawn`?G+=8:(r=n,q===0&&Z(sn)),r===n&&(r=e.substr(G,6),r.toLowerCase()===`always`?G+=6:(r=n,q===0&&Z(cn))))))))))))),r!==n&&(K=t,r=rr(r)),t=r)))}}return t}function Wr(){let e,t,r,i;for(e=[];;){for(t=G,r=[];i=Q(),i!==n;)r.push(i);if(r.length<1&&(r=n),r===n?(G=t,t=n):(i=Gr(),i===n?(G=t,t=n):(K=t,t=ir(i))),t===n)break;e.push(t)}return e}function Gr(){let e;return q++,e=Kr(),e===n&&(e=qr()),q--,e===n&&q===0&&Z(ln),e}function Kr(){let t,r,i,a,o,s,c,l,u,d;for(q++,t=G,r=G,i=G,e.charCodeAt(G)===45?(a=`-`,G++):(a=n,q===0&&Z(dn)),a===n&&(a=null),o=[];s=e.charAt(G),J=s.charCodeAt(0),J>=48&&J<=57?G++:(s=n,q===0&&Z(fn)),s!==n;)o.push(s);if(o.length<1&&(o=n),o!==n){if(s=G,e.charCodeAt(G)===46?(c=`.`,G++):(c=n,q===0&&Z(Et)),c!==n){for(l=[];u=e.charAt(G),J=u.charCodeAt(0),J>=48&&J<=57?G++:(u=n,q===0&&Z(fn)),u!==n;)l.push(u);l.length<1&&(l=n),l===n?(G=s,s=n):(c=[c,l],s=c)}else G=s,s=n;s===n&&(s=null),a=[a,o,s],i=a}else G=i,i=n;if(r=i===n?i:e.substring(r,G),r!==n){if(i=G,e.charCodeAt(G)===47?(a=`/`,G++):(a=n,q===0&&Z(pn)),a!==n){for(e.charCodeAt(G)===45?(o=`-`,G++):(o=n,q===0&&Z(dn)),o===n&&(o=null),s=[];c=e.charAt(G),J=c.charCodeAt(0),J>=48&&J<=57?G++:(c=n,q===0&&Z(fn)),c!==n;)s.push(c);if(s.length<1&&(s=n),s!==n){if(c=G,e.charCodeAt(G)===46?(l=`.`,G++):(l=n,q===0&&Z(Et)),l!==n){for(u=[];d=e.charAt(G),J=d.charCodeAt(0),J>=48&&J<=57?G++:(d=n,q===0&&Z(fn)),d!==n;)u.push(d);u.length<1&&(u=n),u===n?(G=c,c=n):(l=[l,u],c=l)}else G=c,c=n;c===n&&(c=null),a=[a,o,s,c],i=a}else G=i,i=n}else G=i,i=n;i===n&&(i=null),K=t,t=ar(r)}else G=t,t=n;return q--,t===n&&(r=n,q===0&&Z(un)),t}function qr(){let t,r,i,a,o;if(q++,t=G,r=G,i=e.charAt(G),J=i.charCodeAt(0),J>=65&&J<=90||J>=97&&J<=122||J===95?G++:(i=n,q===0&&Z(Ft)),i!==n){for(a=[];o=e.charAt(G),J=o.charCodeAt(0),J>=65&&J<=90||J>=97&&J<=122||J>=48&&J<=57||J===95||J===46||J===45?G++:(o=n,q===0&&Z(hn)),o!==n;)a.push(o);i=[i,a],r=i}else G=r,r=n;return t=r===n?r:e.substring(t,G),q--,t===n&&(r=n,q===0&&Z(mn)),t}function Jr(){let t,r,i,a,o;if(q++,t=G,r=G,i=e.charAt(G),J=i.charCodeAt(0),J>=65&&J<=90||J>=97&&J<=122||J===95?G++:(i=n,q===0&&Z(Ft)),i!==n){for(a=[];o=e.charAt(G),J=o.charCodeAt(0),J>=65&&J<=90||J>=97&&J<=122||J>=48&&J<=57||J===95||J===45?G++:(o=n,q===0&&Z(Ve)),o!==n;)a.push(o);i=[i,a],r=i}else G=r,r=n;return t=r===n?r:e.substring(t,G),q--,t===n&&(r=n,q===0&&Z(gn)),t}function Yr(){let t,r,i,a,o,s;for(q++,t=G,r=[];i=Q(),i!==n;)r.push(i);if(i=Xr(),i!==n){for(a=[];o=Q(),o!==n;)a.push(o);r=[r,i,a],t=r}else G=t,t=n;if(t===n){for(t=G,r=[];i=Q(),i!==n;)r.push(i);if(e.charCodeAt(G)===59?(i=`;`,G++):(i=n,q===0&&Z(C)),i!==n){for(e.charCodeAt(G)===59?(a=`;`,G++):(a=n,q===0&&Z(C)),a===n&&(a=null),o=[];s=Q(),s!==n;)o.push(s);r=[r,i,a,o],t=r}else G=t,t=n}return q--,t===n&&(r=n,q===0&&Z(_n)),t}function Xr(){let t;return e.substr(G,2)===`\r
`?(t=`\r
`,G+=2):(t=n,q===0&&Z(vn)),t===n&&(t=e.charAt(G),J=t.charCodeAt(0),J===10||J===13?G++:(t=n,q===0&&Z(yn))),t}function Q(){let t;return t=e.charAt(G),J=t.charCodeAt(0),J===32||J===9?G++:(t=n,q===0&&Z(bn)),t}function Zr(){let t,r;return t=G,q++,e.length>G?(r=e.charAt(G),G++):(r=n,q===0&&Z(xn)),q--,r===n?t=void 0:(G=t,t=n),t}lr=a();let Qr=lr!==n&&G===e.length;function $r(){throw lr!==n&&G<e.length&&Z(mr()),_r(cr,sr<e.length?dr(sr):null,sr<e.length?gr(sr,sr+1):gr(sr,sr))}if(t.peg$library)return{peg$result:lr,peg$currPos:G,peg$FAILED:n,peg$maxFailExpected:cr,peg$maxFailPos:sr,peg$success:Qr,peg$throw:Qr?void 0:$r};if(Qr)return lr;$r()}var Ls=class extends SyntaxError{constructor(e,t,n,r){super(e),this.expected=t,this.found=n,this.location=r,this.name=`SyntaxError`}format(e){let t=`Error: `+this.message;if(this.location){let n=null,r=e.find(e=>e.source===this.location.source);r&&(n=r.text.split(/\r\n|\n|\r/g));let i=this.location.start,a=this.location.source&&typeof this.location.source.offset==`function`?this.location.source.offset(i):i,o=this.location.source+`:`+a.line+`:`+a.column;if(n){let e=this.location.end,r=``.padEnd(a.line.toString().length,` `),s=n[i.line-1],c=(i.line===e.line?e.column:s.length+1)-i.column||1;t+=`
 --> `+o+`
`+r+` |
`+a.line+` | `+s+`
`+r+` | `+``.padEnd(i.column-1,` `)+``.padEnd(c,`^`)}else t+=`
 at `+o}return t}static buildMessage(e,t){function n(e){return e.codePointAt(0).toString(16).toUpperCase()}let r=Object.prototype.hasOwnProperty.call(RegExp.prototype,`unicode`)?RegExp(`[\\p{C}\\p{Mn}\\p{Mc}]`,`gu`):null;function i(e){return r?e.replace(r,e=>`\\u{`+n(e)+`}`):e}function a(e,t){return i(e.replace(t,`\\$&`).replace(/\0/g,`\\0`).replace(/\t/g,`\\t`).replace(/\n/g,`\\n`).replace(/\r/g,`\\r`).replace(/[\x00-\x0F]/g,e=>`\\x0`+n(e)).replace(/[\x10-\x1F\x7F-\x9F]/g,e=>`\\x`+n(e)))}function o(e){return a(e,/[\\"]/g)}function s(e){return a(e,/[\\\]^-]/g)}let c={literal(e){return`"`+o(e.text)+`"`},class(e){let t=e.parts.map(e=>Array.isArray(e)?s(e[0])+`-`+s(e[1]):s(e));return`[`+(e.inverted?`^`:``)+t.join(``)+`]`+(e.unicode?`u`:``)},any(){return`any character`},end(){return`end of input`},other(e){return e.description}};function l(e){return c[e.type](e)}function u(e){let t=e.map(l);if(t.sort(),t.length>0){let e=1;for(let n=1;n<t.length;n++)t[n-1]!==t[n]&&(t[e]=t[n],e++);t.length=e}switch(t.length){case 1:return t[0];case 2:return t[0]+` or `+t[1];default:return t.slice(0,-1).join(`, `)+`, or `+t[t.length-1]}}function d(e){return e?`"`+o(e)+`"`:`end of input`}return`Expected `+u(e)+` but `+d(t)+` found.`}};function Rs(e,t){t=t===void 0?{}:t;let n={},r=t.grammarSource,i={Parts:ie},a=ie,o=j(`,`,!1),s=F(`a part (REF@MOUNT, optionally followed by (children))`),c=j(`@`,!1),l=j(`(`,!1),u=j(`)`,!1),d=F(`a design name`),f=M([[`A`,`Z`],[`a`,`z`],[`0`,`9`],`_`,`-`],!1,!1,!1),p=M([` `],!1,!1,!1),m=F(`a mount (an edge index, cornerK, spikeK, tipK, all, corners, spikes or tips)`),h=M([[`A`,`Z`],[`a`,`z`],[`0`,`9`]],!1,!1,!1),g=M([` `,`	`,`\r`,`
`],!1,!1,!1),_=N();function v(e){return e}function y(e,t){return t}function b(e,t){return[e,...t]}function x(e){return``}function S(e,t,n,r){return r}function C(e,t,n,r){return[n,...r]}function ee(e,t,n){let r={ref:e.trim().toUpperCase(),mount:t};return n&&(r.parts=n.flat()),r}let w=t.peg$currPos|0,T=[{line:1,column:1}],E=w,te=t.peg$maxFailExpected||[],D=t.peg$silentFails|0,O,k;if(t.startRule){if(!(t.startRule in i))throw Error(`Can't start parsing from rule "`+t.startRule+`".`);a=i[t.startRule]}function A(t=w){let n=e.codePointAt(t);return n===void 0?``:String.fromCodePoint(n)}function j(e,t){return{type:`literal`,text:e,ignoreCase:t}}function M(e,t,n,r){return{type:`class`,parts:e,inverted:t,ignoreCase:n,unicode:r}}function N(){return{type:`any`}}function P(){return{type:`end`}}function F(e){return{type:`other`,description:e}}function ne(t){let n=T[t],r;if(n)return n;if(t>=T.length)r=T.length-1;else for(r=t;!T[--r];);for(n=T[r],n={line:n.line,column:n.column};r<t;)e.charCodeAt(r)===10?(n.line++,n.column=1):n.column++,r++;return T[t]=n,n}function I(e,t,n){let i=ne(e),a=ne(t),o={source:r,start:{offset:e,line:i.line,column:i.column},end:{offset:t,line:a.line,column:a.column}};return n&&r&&typeof r.offset==`function`&&(o.start=r.offset(o.start),o.end=r.offset(o.end)),o}function L(e){w<E||(w>E&&(E=w,te=[]),te.push(e))}function re(e,t,n){return new Ls(Ls.buildMessage(e,t),e,t,n)}function ie(){let e,t,r;return e=w,R(),t=ae(),t===n?(w=e,e=n):(R(),r=le(),r===n?(w=e,e=n):e=v(t)),e}function ae(){let t,r,i,a,s,c;if(t=w,r=oe(),r!==n){for(i=[];a=w,R(),e.charCodeAt(w)===44?(s=`,`,w++):(s=n,D===0&&L(o)),s===n?(w=a,a=n):(R(),c=oe(),c===n?(w=a,a=n):a=y(r,c)),a!==n;)i.push(a);t=b(r,i)}else w=t,t=n;return t}function oe(){let t,r,i,a,o,d,f,p,m,h,g,_,v,y,b;if(D++,t=w,r=se(),r!==n){if(R(),e.charCodeAt(w)===64?(i=`@`,w++):(i=n,D===0&&L(c)),i!==n){if(R(),a=ce(),a===n&&(a=w,o=``,o=x(r),a=o),a!==n){if(o=w,R(),e.charCodeAt(w)===40?(d=`(`,w++):(d=n,D===0&&L(l)),d!==n){if(R(),f=ae(),f!==n){if(R(),e.charCodeAt(w)===41?(p=`)`,w++):(p=n,D===0&&L(u)),p!==n){for(m=[];h=w,R(),e.charCodeAt(w)===64?(g=`@`,w++):(g=n,D===0&&L(c)),g===n?(w=h,h=n):(R(),_=ce(),_===n?(w=h,h=n):(R(),e.charCodeAt(w)===40?(v=`(`,w++):(v=n,D===0&&L(l)),v===n?(w=h,h=n):(R(),y=ae(),y===n?(w=h,h=n):(R(),e.charCodeAt(w)===41?(b=`)`,w++):(b=n,D===0&&L(u)),b===n?(w=h,h=n):h=S(r,a,f,y))))),h!==n;)m.push(h);o=C(r,a,f,m)}else w=o,o=n}else w=o,o=n}else w=o,o=n;o===n&&(o=null),t=ee(r,a,o)}else w=t,t=n}else w=t,t=n}else w=t,t=n;return D--,t===n&&(r=n,D===0&&L(s)),t}function se(){let t,r,i,a,o,s,c,l;for(D++,t=w,r=w,i=[];a=e.charAt(w),k=a.charCodeAt(0),k>=65&&k<=90||k>=97&&k<=122||k>=48&&k<=57||k===95||k===45?w++:(a=n,D===0&&L(f)),a!==n;)i.push(a);if(i.length<1&&(i=n),i!==n){for(a=[];;){for(o=w,s=[];c=e.charAt(w),k=c.charCodeAt(0),k===32?w++:(c=n,D===0&&L(p)),c!==n;)s.push(c);if(s.length<1&&(s=n),s!==n){for(c=[];l=e.charAt(w),k=l.charCodeAt(0),k>=65&&k<=90||k>=97&&k<=122||k>=48&&k<=57||k===95||k===45?w++:(l=n,D===0&&L(f)),l!==n;)c.push(l);c.length<1&&(c=n),c===n?(w=o,o=n):(s=[s,c],o=s)}else w=o,o=n;if(o===n)break;a.push(o)}i=[i,a],r=i}else w=r,r=n;return t=r===n?r:e.substring(t,w),D--,t===n&&(r=n,D===0&&L(d)),t}function ce(){let t,r,i;for(D++,t=w,r=[];i=e.charAt(w),k=i.charCodeAt(0),k>=65&&k<=90||k>=97&&k<=122||k>=48&&k<=57?w++:(i=n,D===0&&L(h)),i!==n;)r.push(i);return r.length<1&&(r=n),t=r===n?r:e.substring(t,w),D--,t===n&&(r=n,D===0&&L(m)),t}function R(){let t,r;for(t=[];r=e.charAt(w),k=r.charCodeAt(0),k===32||k===9||k===13||k===10?w++:(r=n,D===0&&L(g)),r!==n;)t.push(r);return t}function le(){let t,r;return t=w,D++,e.length>w?(r=e.charAt(w),w++):(r=n,D===0&&L(_)),D--,r===n?t=void 0:(w=t,t=n),t}O=a();let ue=O!==n&&w===e.length;function de(){throw O!==n&&w<e.length&&L(P()),re(te,E<e.length?A(E):null,E<e.length?I(E,E+1):I(E,E))}if(t.peg$library)return{peg$result:O,peg$currPos:w,peg$FAILED:n,peg$maxFailExpected:te,peg$maxFailPos:E,peg$success:ue,peg$throw:ue?void 0:de};if(ue)return O;de()}var zs=[`seek`,`flee`,`intercept`,`orbit`,`band`,`strafe`,`wander`,`center`,`hold`,`bounce`,`escort`,`boids`],Bs=3,Vs=12,Hs=[`none`,`aimed`,`lead`,`ring`,`fan`,`spiral`,`backshot`,`turrets`,`burst`,`heavy`],Us=[`dash`,`blink`,`shield`,`spawn`,`fireRate`,`charge`],Ws=`dist<N, dist>N, hp<F, hp>F, playerHp<F, playerHp>F, allies<N, allies>N, kin<N, kin>N, wave<N, wave>N, after:S, chance:P, watched, unwatched, hit, threatened, charged, nearCenter, farFromCenter, canDash, canBlink, canShield, canSpawn, always`,Gs=/^(!\s*|not\s+)?((dist|hp|playerHp)\s*(<=|>=|<|>|=)\s*\d+(\.\d+)?|(allies|kin|wave)\s*(<=|>=|<|>|=)\s*\d+|after\s*:\s*\d+(\.\d+)?|chance\s*:\s*\d+(\.\d+)?|watched|unwatched|hit|threatened|charged|nearCenter|farFromCenter|canDash|canBlink|canShield|canSpawn|always)$/,Ks=e=>!!e&&typeof e==`object`&&!Array.isArray(e),qs=(e,t)=>{let n=typeof e==`number`?e:typeof e==`string`&&e.trim()!==``?Number(e):NaN;return Number.isFinite(n)?n:t},Js=e=>e===!0||e===`true`,Ys={orbit:`radius`,intercept:`speed`,boids:`spacing`,band:`min`,strafe:`dir`,seek:`power`,flee:`power`,wander:`power`,bounce:`power`,weave:`weave`,zigzag:`weave`,zig:`weave`,circle:`radius`,drift:`power`,charge:`power`,lunge:`power`,dash:`power`,chase:`power`,hunt:`power`,retreat:`power`},Xs={ring:`count`,fan:`count`,burst:`count`,spiral:`rate`,lead:`lead`,aimed:`range`,heavy:`range`},Zs={test(e){return(e.includes(`||`)?e.split(/\s*\|\|\s*/):e.split(/\s*&&\s*/)).every(e=>Gs.test(e.trim()))}},Qs=new Set([`radius`,`min`,`max`,`dir`,`speed`,`weave`,`power`,`spacing`,`count`,`spread`,`rate`,`range`,`every`,`lead`,`seconds`,`distance`]);function $s(e,t,n){let r=e;if(!r.location)return`${n}: ${String(r.message??e)}`;let{line:i,column:a}=r.location.start,o=t.split(/\r?\n/)[i-1]??``;return`${n} line ${i}, column ${a}: ${String(r.message??``).replace(/\s+/g,` `)}\n  ${o}\n  ${` `.repeat(Math.max(0,a-1))}^`}function ec(e,t){let n=e;if(!n.location)return``;let r=t.split(/\r?\n/)[n.location.start.line-1]??``,i=r.slice(n.location.start.column-1),a=r.replace(/^[^:]*:\s*/,``);for(let e of a.split(`|`)){let t=/^\s*next\s+(.+?)\s*(?:->|=>|\bgoto\b)/i.exec(e);if(!t)continue;let n=(t[1]??``).replace(/%$/,``);if(!Zs.test(n.replace(/\s+/g,``)))return`\n"${t[1]}" is not a condition. Conditions: ${Ws}; !COND negates one. There is no facing, angle or speed sense: use watched/unwatched for where the player looks.`}if(i.startsWith(`,`)||!/\|/.test(a)&&a.split(/\s+/).length>3)return`
A state body is CLAUSES separated by |, not a sentence: move KIND args | fire KIND args | enter ACTION args | next COND -> STATE. For example "orbit: move orbit radius 220 dir 1 | next after:3 -> reverse". Move kinds: ${zs.join(`, `)}; conditions: dist<N, hp<F, after:S, watched, allies>N, kin>N...`;let o=/^([A-Za-z_][A-Za-z0-9_-]*)/.exec(i);return o?`\n"${o[1]}" is not a clause. A clause starts with move, fire, enter or next; move kinds: ${zs.join(`, `)}; fire kinds: ${Hs.join(`, `)}; actions: ${Us.join(`, `)}.`:``}var tc=new Set([`name`,`count`,`seconds`,`toward`,`to`]);function nc(e,t){if(e!==`spawn`)return t;let n=0;for(;n<t.length&&typeof t[n]==`string`&&!tc.has(String(t[n]).toLowerCase());)n++;return n>1?[t.slice(0,n).join(` `),...t.slice(n)]:t}function rc(e){let t=[...e],n=t.length%2==1?t.shift():void 0,r={};for(let e=0;e+1<t.length;e+=2){let n=String(t[e]),i=t[e+1];r[n]=i===`true`?!0:i===`false`?!1:typeof i==`number`||!Qs.has(n)?i:Number(i)}return{positional:n,kv:r}}function ic(e){/^\s*#\s*[A-Za-z_][\w-]*\s*:\s*(move|fire|enter|next|start)\b/m.test(e)&&!/^\s*[A-Za-z_][\w-]*\s*:/m.test(e)&&(e=e.replace(/^(\s*)#\s*/gm,`$1`));let t;try{t=Is(e,{grammarSource:`program`}).filter(e=>e!==null);let n=new Set;t=t.filter(e=>{let t=JSON.stringify({...e,line:0});return!n.has(t)&&(n.add(t),!0)})}catch(t){return $s(t,e,`behavior program`)+ec(t,e)}let n=[],r=new Map,i=new Map,a=[],o,s=null,c=new Set(t.flatMap(e=>e.type===`state`?[e.name]:[]));for(let e of t)e.type!==`start`&&(e.clauses=e.clauses.map(e=>{if(e.type!==`next`||e.inline||c.has(e.goto))return e;let t=e=>e.toLowerCase().replace(/[^a-z0-9]/g,``);if([...c].some(n=>t(n)===t(e.goto)))return e;for(let t of e.goto.toLowerCase().split(/[^a-z]+/)){if([`dash`,`blink`,`shield`,`spawn`,`charge`].includes(t))return{type:`next-action`,when:e.when,action:t,tokens:[]};if(zs.includes(t)||pc[t])return{type:`next-move`,when:e.when,kind:t,tokens:[]};if([`fire`,`shoot`,`shot`].includes(t))return{type:`next-fire`,when:e.when,kind:`aimed`,tokens:[]}}return e}));for(let e=0;e<t.length;e++){let n=t[e];if(n.type!==`start`)for(let r of n.clauses)r.type===`next`&&r.inline&&(t.splice(++e,0,{type:`state`,name:r.goto,clauses:r.inline,line:n.line}),delete r.inline)}for(let e of t){if(e.type===`start`){o=e.name;continue}if(e.type===`state`){let t=n.find(t=>t.name===e.name);t?s=t:(s={name:e.name},n.push(s),r.set(e.name,[]),i.set(e.name,[]))}else if(!s)return`behavior program line ${e.line}: a clause before any state — start with "NAME: move ..."`;let t=s,c=t.name;for(let n of e.clauses)if(n.type===`next-move`){let{positional:e,kv:t}=rc(n.tokens),r=Ys[n.kind];typeof e==`number`&&r&&(t[r]=e);let o={when:n.when,goto:``};i.get(c).push(o),a.push({from:c,when:n.when,action:{move:{kind:n.kind,...t}},bare:n.tokens.length===0,slot:o})}else if(n.type===`next-fire`){let{positional:e,kv:t}=rc(n.tokens),r=Xs[n.kind]??`count`;typeof e==`number`&&(t[r]=e);let o={when:n.when,goto:``};i.get(c).push(o),a.push({from:c,when:n.when,action:{fire:{kind:n.kind,...t}},bare:!1,slot:o})}else if(n.type===`next-action`){let{positional:e,kv:t}=rc(nc(n.action,n.tokens)),r={};e!==void 0&&(n.action===`dash`?r.toward=String(e):n.action===`blink`?r.to=String(e):n.action===`spawn`?r.name=String(e):r.seconds=Number(e));let o={when:n.when,goto:``};i.get(c).push(o),a.push({from:c,when:n.when,action:{action:n.action,...r,...t},bare:n.tokens.length===0,slot:o})}else if(n.type===`move`||n.type===`fire`){let{positional:e,kv:r}=rc(n.tokens);if(e!==void 0){let t=(n.type===`move`?Ys:Xs)[n.kind]??(n.type===`move`?`power`:`count`);typeof e==`number`&&(r[t]=e)}n.type===`move`&&t.move?t.moves=[...t.moves??[t.move],{kind:n.kind,...r}]:t[n.type]={kind:n.kind,...r}}else if(n.type===`enter`){let{positional:e,kv:t}=rc(nc(n.action,n.tokens)),i={};e!==void 0&&(n.action===`dash`?i.toward=String(e):n.action===`blink`?i.to=String(e):n.action===`spawn`?i.name=String(e):i.seconds=Number(e)),r.get(c).push({action:n.action,...i,...t})}else n.type===`next`&&i.get(c).push({when:n.when,goto:n.goto})}for(let e of a){let t=n.find(t=>t.name===e.from);if(e.action.move){let a=e.action.move,o=String(a.kind);if(e.bare&&n.some(e=>e.name===o)){e.slot.goto=o;continue}let s=`${e.from}_${o}`;for(let t=2;n.some(e=>e.name===s);t++)s=`${e.from}_${o}${t}`;e.slot.goto=s;let c={name:s,move:a};t.fire&&(c.fire=t.fire),n.push(c),r.set(s,[]),i.set(s,[{when:`after:1.5`,goto:e.from}]);continue}if(e.action.fire){let a=`${e.from}_fire`;for(let t=2;n.some(e=>e.name===a);t++)a=`${e.from}_fire${t}`;e.slot.goto=a,n.push({name:a,move:t.move??{kind:`hold`},fire:e.action.fire}),r.set(a,[]),i.set(a,[{when:`after:1.5`,goto:e.from}]);continue}let a=String(e.action.action);if(e.bare&&n.some(e=>e.name===a)){e.slot.goto=a;continue}let o=`${e.from}_${a}`;for(let t=2;n.some(e=>e.name===o);t++)o=`${e.from}_${a}${t}`;e.slot.goto=o;let s=a===`charge`?`charged`:`after:0.5`,c={name:o,move:t.move??{kind:`hold`}};t.moves&&(c.moves=t.moves),t.fire&&(c.fire=t.fire),n.push(c),r.set(o,[e.action]),i.set(o,[{when:s,goto:e.from}])}for(let e of n){e.move||={kind:`hold`};let t=r.get(e.name),n=i.get(e.name);t.length&&(e.enter=t),n.length&&(e.next=n)}return n.length?{start:o??n[0].name,states:n}:`the program has no states — one "NAME: move KIND ..." line per state`}var ac={CHASER:{plan:`Fodder that just chases with a wobble.`,comment:`one state: chase`},MINI:{plan:`Tiny swarm piece; chase with a tighter wobble.`,comment:`one state: swarm`},SWARM:{plan:`Boids that gather in the middle, then attack as one wave once enough kin are near (or after 5 s, so leftovers never stall).`,comment:`gather (boids+center) -> wave at kin>4 or after 5s; wave commits`},SPLITTER:{plan:`Slow tank; drifts in, then beelines once hurt.`,comment:`drift -> beeline at half hp`},SHOOTER:{plan:`Holds a band and snipes.`,comment:`one state: band + aimed`},WEAVER:{plan:`Weaves in while dodging, fires up close.`,comment:`one state: weave + dodge`},PHASER:{plan:`Hangs back, blinks beside the player, bursts, retreats.`,comment:`hang -> jump -> burst -> retreat`},SHARD:{plan:`Circles and fires, then lunges.`,comment:`circle -> lunge, loop`},BASTION:{plan:`Slow hull; its turrets do the shooting.`,comment:`one state: advance, turrets fire`},WYRM:{plan:`Snake head: sweeps at the player in wide curves so the towed body whips across the arena; never stops.`,comment:`hunt (weave) <-> circle, always moving`}};function oc(e,t){let n=(e,t)=>Object.entries(e).filter(([e,n])=>!t.includes(e)&&n!==void 0).map(([e,t])=>`${e} ${String(t)}`).join(` `),r=[...t?[`# ${t}`]:[],`start ${e.start}`];for(let t of e.states){let e=[];for(let r of t.moves??[t.move])e.push(`move ${r.kind} ${n(r,[`kind`])}`.trim());t.fire&&e.push(`fire ${t.fire.kind} ${n(t.fire,[`kind`])}`.trim());for(let r of t.enter??[])e.push(`enter ${r.action} ${n(r,[`action`])}`.trim());for(let n of t.next??[])e.push(`next ${n.when} -> ${n.goto}`);r.push(`${t.name}: ${e.join(` | `)}`)}return r.join(`
`)}function sc(e){try{return Rs(e,{grammarSource:`parts`})}catch(t){return $s(t,e,`parts`)}}function cc(e){return e.map(e=>`${e.ref}@${e.mount}`+(Array.isArray(e.parts)&&e.parts.length?`(${cc(e.parts)})`:``)).join(`, `)}function lc(e){let t=e.trim();if(!t)return`snake: empty — write the pattern and the length, e.g. "MINI, MINI, SHOOTER x 24"`;let n=/^(.*?)(?:\s*[x×*]\s*(\d+))?\s*$/i.exec(t),r=(n?.[1]??t).trim(),i=n?.[2]?Number(n[2]):30,a=r.split(/[,|]/).map(e=>e.trim().toUpperCase()).filter(Boolean);return a.length?a.some(e=>!/^[A-Z0-9 _-]+$/.test(e))?`snake: "${r}" — the pattern is design names separated by commas, then "x LENGTH"`:{pattern:a,length:i}:`snake: no pattern — name the designs the body repeats, e.g. "MINI, MINI, SHOOTER x 24"`}function uc(e){return`${e.pattern.join(`, `)} x ${e.length}`}function dc(e){if(typeof e==`string`){let t=e.trim();if(t.startsWith(`{`))try{e=JSON.parse(t)}catch{return`behavior looks like JSON but does not parse — use the line form instead (start NAME / NAME: move ... | next ... -> ...)`}else{let n=ic(t);if(typeof n==`string`)return n;e=n}}if(!Ks(e))return`behavior must be an object {start, states: [...]}`;let t=e.states;if(!Array.isArray(t)||t.length<1)return`behavior.states must be an array of 1-8 states`;if(t.length>Vs)return`behavior has ${t.length} states (transition targets written as moves, fires or actions count too) — at most ${Vs}; merge some`;let n=[],r=new Set;for(let e of t){if(!Ks(e)||typeof e.name!=`string`||!e.name.trim())return`every state needs a string name`;let t=e.name.trim();if(r.has(t))return`duplicate state name "${t}"`;r.add(t);let i=Array.isArray(e.moves)?e.moves:Array.isArray(e.move)?e.move:[e.move];if(i.length>Bs)return`state "${t}": at most ${Bs} move clauses per state`;let a=[];for(let e of i){let n=mc(e,t);if(typeof n==`string`)return n;a.push(n)}let o={name:t,move:a[0]??{kind:`hold`}};if(a.length>1&&(o.moves=a),Ks(e.fire)){let n=e.fire,r=typeof n.kind==`string`?n.kind.toLowerCase():`none`;if(r=fc[r]??r,!Hs.includes(r))return`state "${t}": unknown fire kind "${r}" — use one of ${Hs.join(`, `)}`;let i={kind:r},a=qs(n.count,void 0);a!==void 0&&(i.count=Math.max(1,Math.min(8,Math.round(a))));let s=qs(n.spread,void 0);s!==void 0&&(i.spread=Math.max(0,Math.min(Math.PI,s)));let c=qs(n.rate,void 0);c!==void 0&&(i.rate=c);let l=qs(n.range,void 0);l!==void 0&&(i.range=l);let u=qs(n.every,void 0);u!==void 0&&(i.every=Math.max(.25,Math.min(3,u)));let d=qs(n.lead,void 0);d!==void 0&&(i.lead=d),o.fire=i}if(e.enter!==void 0){if(!Array.isArray(e.enter))return`state "${t}": enter must be an array of actions`;let n=[];for(let r of e.enter){if(!Ks(r)||typeof r.action!=`string`)return`state "${t}": every enter entry needs an action`;let e=r.action;if(!Us.includes(e))return`state "${t}": unknown action "${e}" — use one of ${Us.join(`, `)}`;let i={action:e};typeof r.toward==`string`&&(i.toward=r.toward),typeof r.to==`string`&&(i.to=r.to);let a=qs(r.power,void 0);a!==void 0&&(i.power=a);let o=qs(r.seconds,void 0);o!==void 0&&(i.seconds=o),typeof r.name==`string`&&(i.name=r.name.toUpperCase());let s=qs(r.distance,void 0);s!==void 0&&(i.distance=s),n.push(i)}o.enter=n}if(e.next!==void 0){if(!Array.isArray(e.next))return`state "${t}": next must be an array of {when, goto}`;let n=[];for(let r of e.next){if(!Ks(r)||typeof r.when!=`string`||typeof r.goto!=`string`)return`state "${t}": every next entry is {when: "<condition>", goto: "<state>"}`;let e=r.when.trim();if(!Zs.test(e))return`state "${t}": bad condition "${e}" — use dist<N, dist>N, hp<F, hp>F, playerHp<F, playerHp>F, allies<N, allies>N, kin<N, kin>N, wave<N, wave>N, after:S, chance:P, watched, unwatched, hit, threatened, charged, nearCenter, farFromCenter, canDash, canBlink, canShield, canSpawn, always`;n.push({when:e,goto:r.goto.trim()})}o.next=n}n.push(o)}for(let e of n)for(let t of e.next??[]){if(r.has(t.goto))continue;let n=hc(t.goto,r);if(n)t.goto=n;else return`state "${e.name}": goto "${t.goto}" is not a state (states: ${[...r].join(`, `)})`}let i=typeof e.start==`string`&&r.has(e.start.trim())?e.start.trim():n[0].name;for(let e of n){if((e.enter??[]).some(e=>e.action===`charge`)&&!(e.next??[]).some(t=>t.when===`charged`&&t.goto!==e.name)){let t=n.indexOf(e),r=(e.next??[]).find(t=>t.goto!==e.name)?.goto??n[t+1]?.name??n.find(t=>t!==e)?.name;if(r){e.next=[{when:`charged`,goto:r},...e.next??[]];continue}return`state "${e.name}" charges but has no "next charged -> STATE" — finishing the charge is the only way out of a charging state, so give it that transition`}let t=(e.next??[]).some(t=>t.goto!==e.name);if((e.moves??[e.move]).every(e=>e.kind===`hold`)&&!t){let t=i===e.name?n.find(t=>t!==e)?.name:i;if(t){e.next=[...e.next??[],{when:`after:2`,goto:t}];continue}return`state "${e.name}" holds still and never leaves — a body cannot stop for good or "die" by program (the program runs while it is alive; death effects are stats). Give it a move or a transition out`}}let a=[],o=()=>{let e=new Set([i]),t=[i];for(;t.length;){let r=n.find(e=>e.name===t.pop());for(let n of r?.next??[])e.has(n.goto)||(e.add(n.goto),t.push(n.goto))}return e};for(let e=0;e<n.length;e++){let e=o(),t=n.find(t=>!e.has(t.name));if(!t)break;let r=n.find(e=>e.name===i);r.next=[...r.next??[],{when:`after:2.5`,goto:t.name}],a.push(`note: no transition led to state "${t.name}", so the start state "${i}" now also goes there after 2.5 s. The design is accepted as it is — do not resend it. In future designs, give every state a way in.`)}return a.length?{start:i,states:n,notes:a}:{start:i,states:n}}var fc={mine:`aimed`,mines:`aimed`,shoot:`aimed`,shootatplayer:`aimed`,shootfrom:`turrets`,shot:`aimed`,shots:`aimed`,bullet:`aimed`,bullets:`aimed`,single:`aimed`,direct:`aimed`,snipe:`lead`,laser:`lead`,beam:`lead`,volley:`burst`,salvo:`burst`,rapid:`burst`,scatter:`fan`,spray:`fan`,spread:`fan`,shotgun:`fan`,cone:`fan`,nova:`ring`,circle:`ring`,radial:`ring`,omni:`ring`,cannon:`heavy`,big:`heavy`,slug:`heavy`,rear:`backshot`,back:`backshot`,behind:`backshot`,turret:`turrets`,off:`none`,no:`none`,hold:`none`},pc={chase:[`seek`,{}],hunt:[`seek`,{}],approach:[`seek`,{}],pursue:[`seek`,{}],charge:[`seek`,{power:1}],lunge:[`seek`,{power:1}],retreat:[`flee`,{}],circle:[`orbit`,{}],drift:[`wander`,{power:.5}],roam:[`wander`,{}],patrol:[`wander`,{}],zigzag:[`seek`,{weave:1}],zig:[`seek`,{weave:1}],weave:[`seek`,{weave:.6}],dodge:[`seek`,{dodge:!0}],cross:[`bounce`,{}],swarm:[`boids`,{}],flock:[`boids`,{}],idle:[`hold`,{}],wait:[`hold`,{}],stop:[`hold`,{}],freeze:[`hold`,{}],pause:[`hold`,{}],still:[`hold`,{}],calm:[`wander`,{power:.5}],aggressive:[`seek`,{power:1}],dash:[`seek`,{power:1}],attack:[`seek`,{}],evade:[`flee`,{dodge:!0}],guard:[`band`,{}],kite:[`band`,{}]};function mc(e,t){let n=Ks(e)?e:{kind:`hold`},r=typeof n.kind==`string`?n.kind.toLowerCase():`hold`,i=pc[r];if(i&&!zs.includes(r)&&(r=i[0],n={...i[1],...n,kind:r}),!zs.includes(r))return`state "${t}": unknown move kind "${r}" — use one of ${zs.join(`, `)}`;let a={kind:r},o=qs(n.radius,void 0);o!==void 0&&(a.radius=Math.max(60,Math.min(500,o)));let s=qs(n.min,void 0);s!==void 0&&(a.min=Math.max(40,Math.min(600,s)));let c=qs(n.max,void 0);c!==void 0&&(a.max=Math.max(60,Math.min(700,c)));let l=qs(n.dir,void 0);(l===-1||l===1)&&(a.dir=l);let u=qs(n.speed,void 0);u!==void 0&&(a.speed=u);let d=qs(n.weave,void 0);d!==void 0&&(a.weave=Math.max(0,Math.min(1,d))),Js(n.dodge)&&(a.dodge=!0);let f=qs(n.power,void 0);f!==void 0&&(a.power=Math.max(.2,Math.min(1,f)));let p=qs(n.spacing,void 0);return p!==void 0&&(a.spacing=Math.max(20,Math.min(160,p))),Js(n.kin)&&(a.kin=!0),a}function hc(e,t){let n=e=>e.toLowerCase().replace(/[^a-z0-9]/g,``),r=n(e);if(!r)return null;let i=[...t],a=i.filter(e=>n(e)===r);if(a.length===1)return a[0];let o=i.filter(e=>n(e).startsWith(r)||r.startsWith(n(e)));if(o.length===1)return o[0];let s=i.filter(e=>n(e).includes(r)||r.includes(n(e)));return s.length===1?s[0]:null}function gc(e,t,n){let r={dash:1,blink:1,shield:1,fire:2,summon:2},i=[],a=()=>n+_c(e).reduce((e,t)=>e+r[t],0);for(;a()>t;){let t=_c(e).sort((e,t)=>r[e]-r[t])[0];if(!t)break;for(let n of e.states)t===`fire`?delete n.fire:n.enter&&=n.enter.filter(e=>e.action!==(t===`summon`?`spawn`:t));i.push(t)}return i}function _c(e){let t=new Set;for(let n of e.states){n.fire&&n.fire.kind!==`none`&&n.fire.kind!==`turrets`&&t.add(`fire`);for(let e of n.enter??[])e.action===`dash`?t.add(`dash`):e.action===`blink`?t.add(`blink`):e.action===`shield`?t.add(`shield`):e.action===`spawn`&&t.add(`summon`)}return[...t]}function vc(e,t,n){let r=e=>e.replace(/[\r\n\u2028\u2029]+/g,` `);return`// ${r(t)} — ${r(n)}\n// Behavior program interpreted by /lib/fst.js (the FST director style).
import { runFst } from '/lib/fst.js';
const SPEC = ${JSON.stringify(e,null,2)};\nexport const update = runFst(SPEC);
`}var yc=`BEHAVIOR LANGUAGE: a design is a chain of STATES. Each tick the current
state's transitions are checked in order (the first true one switches
state, running its enter actions once), then its move steers and its fire
pattern fires when the cooldown allows. Write the program as TEXT, one
state per line, clauses separated by "|", no quotes, braces or brackets,
and pass it as the \`behavior\` string of design_enemy:
  start approach
  approach: move seek weave 0.4 | fire aimed range 400 | next dist<180 -> lunge
  lunge: move seek power 1 | enter dash player | next after:0.8 -> approach
move KIND: seek (at the player) | flee | intercept (lead the player) |
  orbit radius N dir 1/-1 | band min N max N dir 1/-1 (hold a distance
  band and strafe) | strafe dir 1/-1 | wander | center (go to the middle,
  then idle) | hold | bounce (straight line, reflect off walls) | escort |
  boids (flock with nearby allies: spacing N, kin true = only its own
  design; alone it wanders).
  Any move takes weave 0-1, dodge true, power 0.2-1. Two move clauses in
  one state are averaged: "move boids | move seek power 0.6" is a flock
  that drifts at the player.
fire KIND: none | aimed | lead lead BULLETSPEED | ring count N | fan
  count N spread R | spiral rate R | backshot | turrets (fire from every
  square part — free) | burst count N (N shots down one line in quick
  succession) | heavy (one big slow shot that takes 3 point-defense zaps;
  costs 3 shots of the cap, so charge first). Add range N (fire only
  within) and every S.
enter ACTION (runs once on entering the state): dash player|away|center
  [power P] | blink beside|away|center (away = an escape: it lands in
  half the time) | shield SECONDS | spawn NAME |
  fireRate SECONDS | charge SECONDS (a visible wind-up, 0.4-3 s: banks
  one second of the fire cap per second charged, so the next burst or
  heavy can exceed the cap; and the next dash becomes a lunge, blink
  lands sooner, shield lasts twice as long, spawn brings three —
  whichever comes first spends it). A dash carries ~150 px, a charged
  dash ~450 px: charge within that range of the player, or the lunge
  falls short. A full charge nothing spends within 4 s dissipates, so
  the state after "charged" must fire or use an ability, not wait.
  Several enter clauses are fine.
next COND -> STATE: dist<N, dist>N, hp<F (fraction, or points if > 1),
  hp>F, playerHp<F, playerHp>F (the player hull, same rule), allies<N,
  allies>N (other enemies within 400 px), kin<N, kin>N (of those, the
  same design as this body), wave<N, wave>N (all of these also take
  <=, >= and =), after:S, chance:P,
  watched, unwatched, hit (took damage in the last tick — NOT death; the
  program runs only while the body is alive), threatened (a player
  bullet within 120 px), charged (the charge is full), nearCenter,
  farFromCenter, canDash, canBlink,
  canShield, canSpawn, always; !COND or "not COND" negates one
  (next !threatened -> hunt). There are no other senses (no facing,
  angle or speed): use watched/unwatched for where the player looks.
  Several next clauses, checked in order. Every state must be reached
  from the start state through transitions, or it never runs.
  A next back to the SAME state re-enters it: its enter actions run
  again and its timer resets — "nest: move hold | enter spawn MINI |
  next after:2 -> nest" spawns a MINI every two seconds.
A state that charges leaves ONLY through its "next charged -> STATE"
transition (its other transitions wait): finishing the charge is the
only way out. Charge then release, as states:
  wind: move band min 260 max 340 dir 1 | enter charge 1.5 | next charged -> release
  release: move strafe dir 1 | fire burst count 6 | next after:0.7 -> wind
parts (large/boss) are text too: SHOOTER@0, SHARD@tip1, BASTION@3(SHARD@1, MINI@all)
  — REF@MOUNT, children in parentheses.
snake (large/boss): snake: MINI, MINI, SHOOTER x 24 — this design is the head,
  the named designs repeat behind it; ~30 segments typical.
Features are read off the program: any fire but none/turrets costs
"fire", dash/blink/shield/spawn actions cost theirs. 1-8 states.
A swarm that gathers, then attacks as one wave once enough of it is near
(with a timeout, so leftovers that never fill a pack still attack):
  gather: move boids kin true | move center power 0.4 | next kin>4 -> wave | next after:5 -> wave
  wave: move boids kin true | move seek power 1
Lines starting with # are comments — use them to note the idea behind a state.
GRAMMAR (EBNF):
  program  = { line } ;   line = "start" NAME | NAME ":" clauses | clauses ;
  clauses  = clause { "|" clause } ;
  clause   = "move" KIND {key value} | "fire" KIND {key value}
           | "enter" ACTION [value] {key value} | "next" cond "->" NAME ;
  cond     = ("dist"|"hp"|"playerHp"|"allies"|"kin"|"wave") ("<"|">") NUMBER
           | ("after"|"chance") ":" NUMBER
           | "watched" | "unwatched" | "hit" | "threatened" | "charged"
           | "nearCenter" | "farFromCenter"
           | "canDash" | "canBlink" | "canShield" | "canSpawn" | "always" ;
  parts    = part { "," part } ;   part = NAME "@" MOUNT [ "(" parts ")" ] ;`,bc={CHASER:{start:`hunt`,states:[{name:`hunt`,move:{kind:`seek`,weave:.5}}]},MINI:{start:`swarm`,states:[{name:`swarm`,move:{kind:`seek`,weave:.35}}]},SWARM:{start:`gather`,states:[{name:`gather`,move:{kind:`boids`,spacing:40,kin:!0},moves:[{kind:`boids`,spacing:40,kin:!0},{kind:`center`,power:.5}],next:[{when:`kin>4`,goto:`wave`},{when:`after:5`,goto:`wave`}]},{name:`wave`,move:{kind:`boids`,spacing:40,kin:!0},moves:[{kind:`boids`,spacing:40,kin:!0},{kind:`seek`,power:1}]}]},SPLITTER:{start:`drift`,states:[{name:`drift`,move:{kind:`seek`,weave:.3,power:.9},next:[{when:`hp<0.5`,goto:`beeline`}]},{name:`beeline`,move:{kind:`intercept`,speed:75}}]},SHOOTER:{start:`snipe`,states:[{name:`snipe`,move:{kind:`band`,min:250,max:340,dir:1},fire:{kind:`aimed`,range:560}}]},WEAVER:{start:`weave`,states:[{name:`weave`,move:{kind:`seek`,weave:.8,dodge:!0},fire:{kind:`aimed`,range:380}}]},PHASER:{start:`hang`,states:[{name:`hang`,move:{kind:`band`,min:300,max:380,dir:1},next:[{when:`after:1.6`,goto:`jump`}]},{name:`jump`,move:{kind:`hold`},enter:[{action:`blink`,to:`beside`},{action:`fireRate`,seconds:.25}],next:[{when:`always`,goto:`burst`}]},{name:`burst`,move:{kind:`strafe`,dir:1},fire:{kind:`fan`,count:3,spread:.35},next:[{when:`after:0.8`,goto:`retreat`}]},{name:`retreat`,move:{kind:`flee`,power:.8},enter:[{action:`fireRate`,seconds:1.4}],next:[{when:`after:1.4`,goto:`hang`}]}]},SHARD:{start:`circle`,states:[{name:`circle`,move:{kind:`orbit`,radius:230,dir:1},fire:{kind:`aimed`,range:460},next:[{when:`after:3`,goto:`lunge`}]},{name:`lunge`,move:{kind:`seek`,power:.6},enter:[{action:`dash`,toward:`player`}],next:[{when:`after:0.8`,goto:`circle`}]}]},BASTION:{start:`advance`,states:[{name:`advance`,move:{kind:`seek`,weave:.35,power:.5},fire:{kind:`turrets`,range:520}}]},WYRM:{start:`hunt`,states:[{name:`hunt`,move:{kind:`seek`,weave:.9,power:.8},next:[{when:`after:4`,goto:`circle`}]},{name:`circle`,move:{kind:`orbit`,radius:260,dir:1},next:[{when:`after:4`,goto:`hunt`}]}]}};function xc(e){let t=bc[e];return t?JSON.parse(JSON.stringify(t)):null}var Sc={movement:[{id:`orbit`,brief:`ORBIT: circle the player at a fixed radius, reversing direction every few seconds`},{id:`lurk-dash`,brief:`LURK-DASH: hang back near the arena edge, then api.dash straight at the player and retreat`,cost:U.dash},{id:`strafe-band`,brief:`STRAFE BAND: hold a distance band from the player and strafe sideways along it`},{id:`ambush`,brief:`AMBUSH: sit almost still until the player is within 260px, then charge at full speed`},{id:`spiral`,brief:`SPIRAL: approach on a tightening spiral (tangent + a small inward pull)`},{id:`retreat-hurt`,brief:`RETREAT WHEN HURT: approach while hp is high; below 50% hp flee to the far side of the arena`},{id:`escort`,brief:`ESCORT: fly in formation beside the nearest ally from s.allies; charge only when no ally is near`},{id:`zigzag`,brief:`ZIGZAG: advance in hard 90-degree switchbacks, changing direction on a timer`},{id:`bounce`,brief:`BOUNCE: fly in a straight line and reflect off arena walls like a billiard ball, never steering toward the player`},{id:`blink`,brief:`BLINK: every few seconds api.blink to a point beside the player, then drift away`,cost:U.blink},{id:`cross-arena`,brief:`CROSS: pick a point on the opposite wall, cross the arena through the player, repeat`},{id:`drift-wander`,brief:`WANDER: drift on random headings, turning toward the player only when the player faces away`},{id:`swarm`,brief:`SWARM: flock with its own kind (boids, kin) and gather in the middle; once kin>4 are near, the whole pack attacks as one wave`,classes:[`tiny`,`small`]},{id:`charge-lunge`,brief:`CHARGE-LUNGE: hold a band from the player, charge up (enter charge), then dash at the player once charged — a ~450 px lunge`,cost:U.dash},{id:`escape-blink`,brief:`ESCAPE BLINK: press the player, and blink away the moment a bullet comes close (threatened); return after a beat`,cost:U.blink},{id:`wall-runner`,brief:`WALL RUNNER: fly along the arena walls (bounce), cutting inward at the player only when unwatched`}],attack:[{id:`none`,brief:`no shooting (attackCooldown 0) — pressure comes from movement alone`,cost:0},{id:`aimed`,brief:`AIMED: single shots straight at the player`,cost:U.fire},{id:`lead`,brief:`LEAD: predictive shots aimed where the player will be (api.aimAtPlayer(bulletSpeed))`,cost:U.fire},{id:`ring`,brief:`RING: a full ring of bullets in every direction`,cost:U.fire},{id:`spiral`,brief:`SPIRAL: one shot per volley at an angle that advances every tick, sweeping the arena`,cost:U.fire},{id:`burst`,brief:`BURST: a 3-shot fan, then a long pause`,cost:U.fire},{id:`panic`,brief:`PANIC FIRE: never shoots until hp drops below half, then fires a ring every volley`,cost:U.fire},{id:`backshot`,brief:`BACKSHOT: fires away from the player while retreating, dropping bullets in its wake`,cost:U.fire},{id:`mine`,brief:`MINES: drop slow bullets (bulletSpeed 80, fire aimed) that linger where the player will pass`,cost:U.fire},{id:`turrets`,brief:`TURRETS: no fire of its own — its shooting parts fire via api.shootFrom (free); use turrets(s) from /lib/aim.js`,classes:[`large`,`boss`],cost:0},{id:`charged-burst`,brief:`CHARGED BURST: charge up (enter charge ~1.5 s) while keeping distance, then release one long burst (fire burst count 6) and back off`,cost:U.fire},{id:`heavy`,brief:`HEAVY SHOT: charge up, then fire one heavy shot (fire heavy) that point defense must zap three times; slow, deliberate`,cost:U.fire,classes:[`medium`,`large`,`boss`]},{id:`fan-close`,brief:`CLOSE FAN: no fire at range; inside 200 px a wide 5-shot fan every volley`,cost:U.fire}],gimmick:[{id:`dodge`,brief:`DODGE: sidestep incoming bullets from s.threats`},{id:`enrage`,brief:`ENRAGE: move and fire faster as hp drops`},{id:`shield-pulse`,brief:`SHIELD PULSE: api.shield for a moment whenever a threat is close`,cost:U.shield},{id:`summon`,brief:`SUMMON: api.spawn a lower-class ally every few seconds while alive`,cost:U.summon},{id:`ring-death`,brief:`RING ON DEATH: set deathEffect "ring" — a bullet ring when destroyed`,cost:U.death},{id:`phase`,brief:`PHASES: alternate a calm phase and an aggressive phase on a timer, changing both movement and fire`},{id:`coward`,brief:`COWARD: flee when the player looks at it (player angle toward it), attack from behind`},{id:`facing-freeze`,brief:`FREEZE: stop dead whenever the player is facing it (watched); move only while unwatched`},{id:`pack-courage`,brief:`PACK COURAGE: timid alone (keep distance) but bold once kin>2 are near (close in); count its own kind`},{id:`charged-shield`,brief:`CHARGED SHIELD: charge up, then raise a long shield (charged shields last twice as long) and advance behind it`,cost:U.shield},{id:`low-hull-hunter`,brief:`HUNTER: hang back while the player hull is high; when playerHp is below half, close in relentlessly`},{id:`none`,brief:`no gimmick — do the movement and attack cleanly`}]};function Cc(){let e=[];for(let t of dn)t.brief&&e.push(t.brief);for(let t of H())t.def.brief&&e.push(t.def.brief);for(let t of es())t.brief&&e.push(t.brief);return e}function wc(e,t,n,r){let i=Sc[e].filter(e=>(!e.classes||!t||e.classes.includes(t))&&(e.cost??0)<=r),a=new Map;for(let t of n)a.set(t[e],(a.get(t[e])??0)+1);let o=Math.min(...i.map(e=>a.get(e.id)??0)),s=i.filter(e=>(a.get(e.id)??0)===o);return s[Math.floor(Math.random()*s.length)]}function Tc(e){let t=Cc(),n=e??`medium`,r=Kn[n]-(n===`large`||n===`boss`?U.parts:0),i=wc(`attack`,e,t,r);r-=i.cost??0;let a=wc(`movement`,e,t,r);r-=a.cost??0;let o=wc(`gimmick`,e,t,r),s={movement:a.id,attack:i.id,gimmick:o.id};return t.some(e=>Ec(e,s))&&(s.gimmick=wc(`gimmick`,e,[...t,s],r).id),s}function Ec(e,t){return e.movement===t.movement&&e.attack===t.attack&&e.gimmick===t.gimmick}function Dc(e,t){return Sc[e].find(e=>e.id===t)?.brief??t}function Oc(e){return[`DESIGN BRIEF (required — the brain must visibly do all three):`,`- movement: ${Dc(`movement`,e.movement)}`,`- attack: ${Dc(`attack`,e.attack)}`,`- gimmick: ${Dc(`gimmick`,e.gimmick)}`].join(`
`)}function kc(e){return`${e.movement} / ${e.attack} / ${e.gimmick}`}var Ac=`modulepreload`,jc=function(e,t){return new URL(e,t).href},Mc={},Nc={},Pc=function(e){return e.pathname.endsWith(`.css`)},Fc=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Ic=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=jc(t,n);let r=s(t),i=Pc(r);return Fc(Mc,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?Nc[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:Ac,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete Nc[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(Nc[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Lc=()=>d.state,Rc={name:`design_enemy`,description:`Create an enemy from a behavior program (see BEHAVIOR LANGUAGE) plus its stats. The engine validates the program, simulates it, checks the class budget and stages the design.`,parameters:{type:`object`,properties:{plan:{type:`string`,description:`FIRST, one or two sentences: the idea, how it satisfies the brief, and which states. Your only place to think.`},name:{type:`string`,description:`Short unique enemy name`},description:{type:`string`,description:`Scan-data blurb shown to the player`},sides:{type:`integer`,description:`Polygon sides, 3-8`},radius:{type:`number`,description:`Body radius in px, 8-30`},toughness:{type:`number`,description:`HP multiplier 0.5-1.5 on the engine-computed class hp (default 1)`},speed:{type:`number`,description:`Max speed px/s, 40-260`},points:{type:`integer`,description:`Score value, 50-600`},attackCooldown:{type:`number`,description:`Seconds between shots, 0-3 (0 = passive)`},bulletSpeed:{type:`number`,description:`Bullet speed px/s, 120-420`},irregular:{type:`boolean`,description:`On/off: a deliberately misshapen silhouette (default false; most designs are regular)`},spikes:{type:`number`,description:`Stellation 0-1: 0.3 serrated, 0.6 a star, 1 long thorns`},symmetry:{type:`integer`,description:`Rotational symmetry 2-5; omit for none`},mirror:{type:`boolean`,description:`Mirror symmetry across the nose axis (outline and single mounts reflected)`},bulletSize:{type:`number`,description:`Projectile radius px, 2-10`},aspect:{type:`number`,description:`Arm length as a multiple of radius, 1-3 (1 = plain polygon)`},aspectSymmetry:{type:`integer`,description:`Arms the aspect stretches into, 1-6 (2 = elongated, 1 = teardrop, 3+ = star); tips are mounts "tip0".."tipN-1"`},nose:{type:`string`,description:`What leads on the nose axis when facing player/heading: "corner" (vertex 0, default) or "edge" (edge 0 and its spike lead — a stellated body points a thorn forward). On a 3-sided body the edge spikes outreach the corner nose, so a spiky triangle that should point forward wants nose "edge" or spikes under 0.3`},facing:{type:`string`,description:`"spin" | "player" (nose tracks the player) | "heading" (nose follows velocity)`},deathEffect:{type:`string`,description:`none | ring (bullet ring). To release enemies on death, carry them as parts`},parts:{type:`string`,description:`Composite body as TEXT: REF@MOUNT, REF@MOUNT(CHILD@MOUNT, ...) e.g. SHOOTER@0, SHARD@tip1 (large/boss only)`},color:{type:`string`,description:`Optional colour, hex ("#ff3b3b") or a name (red, orange, gold, green, teal, cyan, blue, purple, magenta, pink...). A player request that names a colour gets it; otherwise it is used only when no design already wears that hue, else the engine assigns one`},snake:{type:`string`,description:`SNAKE body (LARGE or BOSS only): this design is the HEAD; the body is a repeated pattern of existing designs, then x and the length, e.g. "MINI, MINI, SHOOTER x 24" (4-40 segments, ~30 typical). A LARGE snake uses single-shape segments; a BOSS snake may make up to 20% of its segments composite designs. Segments follow the head; a dead segment frees everything behind it as loose enemies. Counts as carrying (cost 2)`},behavior:{type:`string`,description:`The behavior program as TEXT: one state per line, clauses separated by |, no quotes or braces — see BEHAVIOR LANGUAGE`}},required:[`name`,`description`,`sides`,`radius`,`speed`,`points`,`behavior`]}};function zc(){return[Rc]}var Bc={name:`set_theme`,description:`Set the theme for the upcoming 10-wave set. Every design in that set will be asked to fit it.`,parameters:{type:`object`,properties:{title:{type:`string`,description:`Two or three words, e.g. "Glass Hornets", "Rust Tide"`},description:{type:`string`,description:`One sentence: who these enemies are and what makes the set feel different`},look:{type:`string`,description:`One phrase on silhouettes: sides, arms, spikes, symmetry, size`},play:{type:`string`,description:`One phrase on how they move and fight (ranges, patterns, tempo)`}},required:[`title`,`description`,`look`,`play`]}};function Vc(e){let t=Ge(e),n=Xe().map(e=>`waves ${Ge(e.set).from}-${Ge(e.set).to}: ${e.title} (${e.look}; ${e.play})`),r=H().filter(e=>e.success).map(e=>e.def.name);return[`Waves ${t.from}-${t.to} are a new SET of ten waves. Invent its THEME: a coherent enemy faction or idea that the`,`whole set will be built around — every design requested during it must fit the theme in name, description,`,`silhouette (sides, arms, spikes, symmetry) and behavior (ranges, patterns, tempo). Make it distinct from the`,n.length?`previous themes: ${n.join(`; `)}.`:`unthemed opening waves (the greyscale roster).`,r.length?`Existing designs (the new set replaces them): ${r.slice(-12).join(`, `)}.`:``,`Call set_theme now with title, description, look and play.`].filter(Boolean).join(`
`)}var Hc=null;function Uc(){if(Hc)return Hc;Hc=[];for(let e of[...dn,bn]){let t=xc(e.name);if(!t)continue;let n=ac[e.name],r={...n?{plan:n.plan}:{},name:e.name,description:e.description,sides:e.sides,radius:e.radius,maxHp:e.maxHp,speed:e.speed,points:e.points,attackCooldown:e.attackCooldown,bulletSpeed:e.bulletSpeed,behavior:oc(t,n?.comment)};e.aspect!==void 0&&(r.aspect=e.aspect),e.aspectSymmetry!==void 0&&(r.aspectSymmetry=e.aspectSymmetry),e.facing!==void 0&&(r.facing=e.facing),e.parts&&(r.parts=cc(e.parts)),e.snake&&(r.snake=uc(e.snake)),Hc.push({name:`design_enemy`,args:r,response:{ok:!0,name:e.name,status:`staged`}})}return Hc}function Wc(){let e=[];for(let t of Uc())e.push({role:`assistant`,content:``,tool_calls:[{type:`function`,function:{name:t.name,arguments:t.args}}]}),e.push({role:`tool`,content:[{type:`tool_response`,name:t.name,response:t.response}]});return e}var Gc=12e3,Kc=[{label:`preface.tools (wrapped FunctionTool)`,config:()=>({preface:{messages:[{role:`system`,content:Yl()},...Wc()],tools:zc().map(e=>({type:`function`,function:e})),extra_context:{enable_thinking:Os()}},enableConstrainedDecoding:_s().constrainedDecoding,sessionConfig:{maxOutputTokens:Gc}})},{label:`preface without tools`,config:()=>({preface:{messages:[{role:`system`,content:Yl()},...Wc()],extra_context:{enable_thinking:Os()}},sessionConfig:{maxOutputTokens:Gc}})}],qc=new Map,Jc=e=>[...qc.values()].filter(t=>t.mode===e).length;function Yc(){return 1}var Xc=0;function Zc(e,t){d.floaters=d.floaters.filter(e=>!e.txt.startsWith(`AI DIRECTOR`)),A(d.W/2,d.H*.24,e,t,14,2.5)}var Qc=12e4,$c=!1,el=!1,tl=null;async function nl(){let{ensureLlmTemplate:e,resetLlmTemplate:t}=await Ic(async()=>{let{ensureLlmTemplate:e,resetLlmTemplate:t}=await import(`./llm-CRfRDJtf.js`);return{ensureLlmTemplate:e,resetLlmTemplate:t}},[],import.meta.url);for(let n of Kc){let r=performance.now();try{let t=await e(n.config);return V(null,`template: conversation created (${n.label}${n.label.includes(`tools`)&&_s().constrainedDecoding?`, constrained decoding`:``})`),await t.sendMessage(`You have absorbed the reference implementations. Reply with exactly: READY`),V(!0,`template ready (${n.label}) in ${Math.round(performance.now()-r)}ms`),t}catch(e){V(!1,`template variant "${n.label}" failed: ${String(e).slice(0,100)}`),await t()}}throw Error(`all template variants failed`)}async function rl(){if($c||el){$c=!1,el=!1,tl=null;let{resetLlmTemplate:e}=await Ic(async()=>{let{resetLlmTemplate:e}=await import(`./llm-CRfRDJtf.js`);return{resetLlmTemplate:e}},[],import.meta.url);await e()}return tl||=nl().catch(e=>{throw tl=null,e}),tl}var il=60,al=il;function ol(){al=il}function sl(){let e=Math.round(30*d.stats.lastRoundDps),t=Math.min(Math.round(al*1.5),Math.max(al,e));return al=t,t}function cl(){return Math.round(al*.5)}function ll(){let e=e=>H().filter(t=>t.success&&t.def.enemyClass===e).length+es().filter(t=>t.enemyClass===e).length+[...qc.values()].filter(t=>t.mode===`enemy`&&t.cls===e).length;if(e(`tiny`)<1)return`tiny`;if(e(`small`)<1)return`small`;if(e(`medium`)<2)return`medium`;if(e(`large`)<1)return`large`;let t=[[`tiny`,.5],[`small`,1],[`medium`,1],[`large`,Math.min(1,.5+d.wave*.03)]],n=Math.random()*t.reduce((e,[,t])=>e+t,0);for(let[e,r]of t)if(n-=r,n<=0)return e;return`medium`}function ul(e){let t=cl();return e===`tiny`?{minRadius:5,maxRadius:9,hpMax:Math.min(3,t)}:e===`small`?{minRadius:10,maxRadius:15,hpMax:Math.min(12,t)}:e===`medium`?{minRadius:13,maxRadius:22,hpMax:Math.min(Math.round(t*.7),60)}:{minRadius:22,maxRadius:30,hpMax:t}}function dl(e){return e.mode===`boss`?`BOSS`:e.mode===`theme`?`theme for waves ${Ge(e.set).from}-${Ge(e.set).to}`:e.mode===`custom`?`requested enemy "${e.request.slice(0,40)}${e.request.length>40?`…`:``}"`:e.cls+` enemy`}var fl=[],pl=4;function ml(e){let t=e.trim().slice(0,400);t&&(d.state===`menu`||d.state===`gameover`?V(null,`start a run first — requests go to the arena`):qc.size>=Yc()?(fl.push(t),V(null,`director busy — "${t.slice(0,40)}" queued (${fl.length} waiting)`)):Tl({mode:`custom`,request:t},`manual`))}var hl=24e4,gl=0;function _l(e,t){if(qc.has(e)){for(qc.delete(e),t&&V(!1,t);fl.length&&qc.size<Yc()&&d.state!==`menu`&&d.state!==`gameover`&&Tl({mode:`custom`,request:fl.shift()},`manual`););wl()}}function vl(){return H().filter(e=>e.success&&e.def.enemyClass!==`boss`).length+Qo()}var yl=0,bl=0,xl=null;function Sl(){yl++;let e=Math.min(3e5,15e3*2**(yl-1));bl=performance.now()+e,V(null,`director: ${yl} consecutive failure${yl>1?`s`:``} — next attempt in ${Math.round(e/1e3)}s`,!0),xl!==null&&clearTimeout(xl),xl=window.setTimeout(()=>{xl=null,wl()},e+50)}function Cl(){yl=0,bl=0}function wl(){if(Ml&&d.state!==`menu`&&d.state!==`gameover`&&!(performance.now()<bl))for(;qc.size<Yc();){let e=Ye(d.wave),t=!1;if(e!==null){if(Jc(`theme`))break;t=Tl({mode:`theme`,set:e},`auto`)}else Qo()+Jc(`enemy`)<Wo()?t=Tl({mode:`enemy`,cls:ll()},`auto`):!$o()&&!Jc(`boss`)&&vl()>=3&&(t=Tl({mode:`boss`},`auto`));if(!t)break}}function Tl(e,t){if(d.state===`menu`||d.state===`gameover`)return!1;if(qc.size>=Yc())return t===`manual`&&V(null,`director busy — request ignored`),!1;let n=++gl;return qc.set(n,e),Ol(n,e),V(null,`${t===`auto`?`buffer: `:``}${dl(e)} requested (wave ${Math.max(1,d.wave)}, buffer ${Qo()}/${Wo()}${$o()?` + boss`:``}${qc.size>1?`, ${qc.size} in flight`:``})`),t===`manual`&&Zc(`AI DIRECTOR: DESIGNING ${dl(e).toUpperCase()}...`,e.mode===`boss`?`#ff4dd2`:`#c9fbff`),Wl(e.mode,e.cls,t===`manual`,n,e.mode===`theme`?e.set:void 0,e.mode===`custom`?e.request:void 0).catch(e=>{let n=String(e);/busy/i.test(n)?(Xc++,V(null,`director busy — waiting for the next request`),Xc>=2&&(Xc=0,el=!0,V(null,`busy streak — template will be rebuilt on the next request`))):(V(!1,`${t===`auto`?`buffer `:``}generation failed: `+n.slice(0,400)),t===`auto`&&Sl(),t===`manual`&&Zc(`AI DIRECTOR OFFLINE`,`#ff5cf4`),console.error(`[llm-director]`,e))}).finally(()=>{kl(n),_l(n,``)}),!0}var El=new Map,Dl=2e4;function Ol(e,t){kl(e),El.set(e,setTimeout(()=>{El.delete(e);let n=Ul.get(e);n&&(n.stopTurn=!0,n.cancelStream?.()),el=!0;let r=(n?.spawned??0)>0;V(r?null:!1,`generation watchdog: ${dl(t)} took over ${hl/1e3}s — ${r?`its design had landed; the rest of the turn is cut`:`the turn is cut`}`),El.set(e,setTimeout(()=>{El.delete(e),qc.has(e)&&_l(e,`generation watchdog: ${dl(t)} did not stop — released the director`)},Dl))},hl))}function kl(e){let t=El.get(e);t!==void 0&&clearTimeout(t),El.delete(e)}function Al(){Tl({mode:`enemy`,cls:ll()},`manual`)}function jl(){Tl({mode:`boss`},`manual`)}var Ml=!0;function Nl(e){Ml=e,wl()}function Pl(){return Ml}function Fl(e){return e>=10&&e%10==0}function Il(){if(!Ml)return;let e=0;for(let t=0;t<Go();t++){let t=Xo();if(!t)break;ga(t.def),Gt(t.def.name,t.fingerprint),V(!0,`${t.def.name}: released from the buffer (wave ${d.wave})`),e++}if(e||V(null,`buffer empty at wave ${d.wave} — the director is behind`),Fl(d.wave)){let e=Zo();if(e)hu(e.def);else{let e=jn();ma(e),wn(e)&&Kt(e),V(null,`boss wave ${d.wave} with no staged boss — ${e.name} stands in`)}}wl()}async function Ll(e,t,n=()=>!1,r){let i=e.getReader();r?.(()=>void i.cancel().catch(()=>void 0));let a=``,o=``,s=!1;for(;;){if(n()){await i.cancel().catch(()=>void 0);break}let{done:e,value:r}=await i.read();if(e)break;let c=r.channels?.thought;c&&(o+=c,vt(`thought`,c));let l=t(r);if(l&&(a+=l,vt(`chunk`,l),Bl(a))){s=!0,await i.cancel().catch(()=>void 0);break}}return s?{full:a,thoughts:o,runaway:s}:{full:a,thoughts:o}}var Rl=12e3,zl=4;function Bl(e){if(e.length>Rl)return!0;if(e.length<640)return!1;let t=e.slice(-160),n=0;for(let r=e.indexOf(t);r>=0&&n<zl;r=e.indexOf(t,r+1))n++;return n>=zl}Es(()=>{el=!0,V(null,`thinking: ${ks()} — conversation will be rebuilt`)});function Vl(e){let t=e;for(let n=2;Tn(t)||es().some(e=>e.name===t);n++)t=`${e} ${n}`;return t}function Hl(e,t){let n=Object.values(e.strikes).reduce((e,t)=>e+t,0);return e.strikes[t]>=1||n>=2}var Ul=new Map;async function Wl(e,t,n,r,i,a){let o={spawned:0,lastRejection:null,program:null,stash:null,lastKey:null,repeats:0,stopTurn:!1,waivePlan:!1,programNotes:[],cancelStream:null,strikes:{plan:0,classes:0,budget:0,radius:0,snake:0}};Ul.set(r,o);try{await Kl(e,t,n,o,r,i,a)}catch(s){let c=String(s);if(o.spawned===0&&r===gl&&!el&&/BindingError|deleted object/i.test(c)){V(!1,`template conversation lost — rebuilding and retrying`),el=!0,await Kl(e,t,n,o,r,i,a);return}throw s}finally{Ul.delete(r)}}function Gl(e,t,n,r){Cl();let i=Vl(e.name);i!==e.name&&(V(null,`${e.name} renamed ${i}: a concurrent run took the name`),e.name=i),e.themeSet=Ke(Math.max(1,d.wave)),r?n===`boss`||n===`custom`&&e.enemyClass===`boss`?hu(e):(ga(e),Gt(e.name,t)):(n===`boss`?Yo({def:e,fingerprint:t}):Jo({def:e,fingerprint:t}),Zc(`AI DIRECTOR: ${e.name} READY (${Qo()}/${Wo()}${$o()?` + BOSS`:``})`,`#c9fbff`))}async function Kl(e,t,n,r,i,a,o){let s=performance.now();Ji();let c=e===`custom`,l=c?null:Tc(e===`boss`?`boss`:t);l&&V(null,`brief: ${kc(l)}`);let u=!c&&(e===`boss`||t===`large`)&&Math.random()<tu()?nu(e===`boss`):null,d=u?null:e===`boss`?Po(`boss`):t===`large`?Po(`large`):null;d&&V(null,`body plan: ${Uo(d)}`),u&&V(null,`snake plan: ${u.length} segments, pattern of ${u.patternLen}${u.composites?`, up to ${u.composites} composite`:``}`);let f=(e,t)=>typeof e[t]==`string`?e[t].trim():``,p=()=>Lc()===`gameover`||Lc()===`menu`,m={ok:!1,error:`the run is over; stop creating enemies`},h=e===`boss`||c?6:4,g=c?pl:1,_=c?`this request's limit of ${pl} designs is reached; stop calling the tool`:`an enemy was already created; stop calling the tool`,v=async(i,a,o)=>{let s=(e,t=e)=>(r.lastRejection=e,/does not match the BODY PLAN/.test(e)?r.strikes.plan++:/cannot carry|cannot be a node hub/.test(e)?r.strikes.classes++:/feature budget exceeded/.test(e)?r.strikes.budget++:/far outside the .* window/.test(e)?r.strikes.radius++:/this request is for a SNAKE/.test(e)&&r.strikes.snake++,o(t,!1),V(!1,`${a}: ${t}`),{ok:!1,error:e});l&&(i.brief=l);let f=[...r.programNotes];if(u&&!i.snake){let t=Hl(r,`snake`)?$l(u,e===`boss`?`boss`:`large`,i.name):null;if(!t)return s(`this request is for a SNAKE: pass the snake argument (a pattern of existing designs, then x and the length, e.g. "MINI, MINI, SHOOTER x ${u.length}"); parts on the head are optional`);i.snake=t,f.push(`snake body added: ${t.pattern.join(`, `)} x ${t.length} (the request was for a snake; pass the snake argument yourself next time)`)}if(i.snake&&i.snake.length<12&&!c){let e=u?.length??30;f.push(`snake length ${i.snake.length} -> ${e} (the number after x is the total number of segments; the pattern repeats to fill it)`),i.snake.length=e}if(i.snake&&!c){let t=tr(i,e===`boss`?`boss`:`large`);t&&f.push(t)}if(!c&&(Hl(r,`plan`)&&d&&!r.waivePlan&&(r.waivePlan=!0,V(null,`${i.name}: body plan waived — the design keeps its own parts tree`)),Hl(r,`classes`))){let n=[];er(i.parts,e===`boss`?`boss`:t,n)&&(r.waivePlan=!0),f.push(...n)}if(c)i.custom=!0,i.enemyClass=Zl(i),i.features=[...Gn],delete i.toughness;else if(e===`boss`){let e=gu(i,r.waivePlan?null:d);if(e)return s(e+(i.program&&/feature budget exceeded/.test(e)?` Features are read off the behavior program: remove the enter clause (dash / blink / shield / spawn / charge) or the fire clause you are dropping, or the deathEffect argument.`:``))}else{let e=du(i,t,r.waivePlan?null:d,Hl(r,`radius`));if(`error`in e)return s(e.error+(i.program&&/feature budget exceeded/.test(e.error)?` Features are read off the behavior program: remove the enter clause (dash / blink / shield / spawn / charge) or the fire clause you are dropping, or the deathEffect argument.`:``));f.push(...e.adjusted)}for(let e of f)V(null,`${i.name}: adjusted ${e}`);let h=await Gi(i);if(p())return o(`run ended during validation`,!1),m;if(!h.ok){let e=/Error|exception|undefined|null/i.test(h.reason);return s(`brain failed the 6s movement simulation: ${h.reason}.`+(h.stateTrace?` ${su(h.stateTrace)}`:e?` The brain threw — fix the code (helpers take the arguments their docs show: blend takes [vector, weight] pairs, drive takes api and a vector).`:` The enemy must actively move every tick via api.acc or api.vel.`),`simulation failed (${h.reason})`)}let _=c?null:ir(i,h.used)??ou(h,l,i.program)??(e===`boss`?null:i.program?lu(i):uu(i,h));if(_)return s(_);r.spawned++,r.lastRejection=null,Gl(i,h.fingerprint,e,n);let v=n?`spawned`:`staged`;return o(v,!0),V(!0,`${i.name}: ${v}${a===i.name?``:` from ${a}`} (sim moved ${Math.round(h.moved)}px)`),{ok:!0,name:i.name,class:i.enemyClass??null,radius:i.radius,maxHp:i.maxHp,...f.length?{adjusted:f}:{},simMovedPx:Math.round(h.moved),status:n?`spawned`:`staged for an upcoming wave`,...c&&r.spawned<g?{next:`spawned. If the player's request calls for more, design the next one now (${g-r.spawned} left; ${i.name} can be a part of it); otherwise stop.`}:{}}},y=async e=>{if(p())return m;if(r.spawned>=g)return{ok:!1,error:_};let t=r.stash?{...r.stash,...e}:e,{plan:n,...i}=t,a=JSON.stringify(i);if(a===r.lastKey){if(r.repeats++,r.repeats===1&&!r.waivePlan&&/does not match the BODY PLAN/.test(r.lastRejection??``))r.waivePlan=!0,r.repeats=0,V(null,`${f(t,`name`)||f(t,`path`)}: body plan waived — the design keeps its own parts tree`);else if(r.repeats>=2)return r.stopTurn=!0,r.lastRejection=`${r.lastRejection??`the same failure`} You sent this exact design three times; it can never pass as it is. Change the design itself — a different move, state chain, parts or stats — not just the wording.`,{ok:!1,error:`STOP: this is the same design a third time; it fails the same way every time. Do not call the tool again this turn.`};else return{ok:!1,error:`you resubmitted the SAME design; it will fail the same way (${r.lastRejection??`see above`}). Change the program — a different move in the state that holds, a different transition, or a different state chain.`}}r.lastKey=a,r.repeats=0;let o=await b(t),s=!!o&&typeof o==`object`&&!Array.isArray(o)&&o.ok===!1;return r.stash=s?t:null,s&&typeof o.error==`string`&&(o.error+=` (The rest of the design is kept: resend only the fields you change.)`),o},b=async t=>{let n=f(t,`path`),i=us(n);if(i===null)return{ok:!1,error:`no such file: ${n} — write it first with the write tool`};let a=f(t,`description`),o=xu({...t,code:i},mr(e===`boss`),h,c);return typeof o!=`string`&&r.program&&(o.program=r.program),typeof o==`string`?(r.lastRejection=o,dt(n,a,i,o,!1),V(!1,`${n}: ${o}`),{ok:!1,error:o}):v(o,n,(e,t)=>dt(o.name,a,i,e,t))},x=e=>{xt(e),e.status===`started`?V(null,`tool ${e.name} running…`):e.status===`error`&&V(!1,`tool ${e.name} error: ${e.error??``}`)},S={set_theme:async e=>{if(a===void 0)return{ok:!1,error:`no theme was requested`};let t=bu(e.title,``).slice(0,40),n=bu(e.description,``).slice(0,200),i=bu(e.look,``).slice(0,160),o=bu(e.play,``).slice(0,160);if(!t||!n||!i||!o)return{ok:!1,error:`set_theme needs title, description, look and play — all non-empty strings`};Je({set:a,title:t,description:n,look:i,play:o}),r.spawned++,Cl();let s=Ge(a);return V(!0,`theme for waves ${s.from}-${s.to}: ${t} — ${n}`),Zc(`WAVES ${s.from}-${s.to}: ${t.toUpperCase()}`,`#ffd24d`),{ok:!0,set:a,title:t}},design_enemy:async n=>{if(p())return m;if(r.spawned>=g)return{ok:!1,error:_};let i=r.stash?{...r.stash,...n}:n,a=dc(i.behavior);if(typeof a==`string`)return r.stash=i,r.lastRejection=`behavior program rejected: ${a}`,V(!1,r.lastRejection),{ok:!1,error:r.lastRejection+` (The rest of the design is kept: resend only the fields you change.)`};let o=bu(i.name,`PHANTOM`).replace(/[^A-Za-z0-9 _-]/g,``).trim()||`PHANTOM`,s=bu(i.description,``),l=`/enemies/${o.toLowerCase().replace(/[^a-z0-9]+/g,`_`)}.js`,{behavior:u,...d}=i,f=e===`boss`?`boss`:t;if(f&&!c&&Hl(r,`budget`)){let e=e=>Array.isArray(e)?e.length>0:typeof e==`string`&&!/^\s*(n\/a|null|none|no|false|-|0)?\s*$/i.test(e),t=e(d.parts)||e(d.snake),n=String(d.deathEffect??`none`).toLowerCase()!==`none`,r=Kn[f],i=(t?U.parts:0)+(n?U.death:0),s=gc(a,r,i),c=()=>_c(a).reduce((e,t)=>e+U[t],0);n&&i+c()>r&&(d.deathEffect=`none`,i-=U.death,s.push(`deathEffect`)),t&&!d.snake&&f!==`large`&&f!==`boss`&&i+c()>r&&(delete d.parts,s.push(`parts`)),s.length&&V(null,`${o}: trimmed to the ${f.toUpperCase()} budget — dropped ${s.join(`, `)}`)}r.programNotes=a.notes??[],delete a.notes;for(let e of r.programNotes)V(null,`${o}: ${e}`);return ls(l,vc(a,o.toUpperCase(),s)),r.program=a,y({...d,path:l,features:_c(a)})}},C=(e===`theme`?[Bc]:zc()).map(e=>{let t=S[e.name];if(!t)throw Error(`no executor for tool ${e.name}`);return{...e,execute:async e=>t(e)}}),{messageText:ee}=await Ic(async()=>{let{messageText:e}=await import(`./llm-CRfRDJtf.js`);return{messageText:e}},[],import.meta.url),{AutoToolChat:w}=await Ic(async()=>{let{AutoToolChat:e}=await import(`./dist-yz3R_svK.js`);return{AutoToolChat:e}},[],import.meta.url),T=await rl(),E=new w({engine:{createConversation:async()=>T},tools:C,recurringToolCallLimit:12,onToolProgress:x}),te=async e=>{let t=await Ll(E.sendMessageStreaming(e),ee,()=>r.stopTurn,e=>r.cancelStream=e);return r.cancelStream=null,t.runaway&&(r.stopTurn=!0,r.lastRejection=`your reply ran away, repeating the same lines over and over, and was cut off. Call design_enemy ONCE with the complete design — every state written a single time.`,V(!1,`the reply repeated itself and was cut off after ${t.full.length} characters`)),r.stopTurn&&(el=!0),t},D=e===`theme`?Vc(a??0):c?Ql(o??``):iu(e,t,l,d,u),O=async e=>{r.stopTurn=!1,vt(`begin`,``,0);try{return await te(e)}catch(e){let t=String(e);if(!/parse tool call/i.test(t))throw e;return r.lastRejection=`the engine could not parse your tool call (${t.replace(/^Error:\s*/,``).slice(0,220)}). Re-issue it. Write behavior and parts in the TEXT form (one state per line, clauses separated by |, REF@MOUNT for parts) — no quotes, braces or brackets inside them — and keep name and description plain ASCII.`,V(!1,r.lastRejection),{full:``,thoughts:``}}finally{vt(`end`,``,0)}};Ol(i,qc.get(i)??{mode:`enemy`,cls:t??`medium`});let k=await O(D);Xc=0;let A=0;for(;!r.spawned&&r.lastRejection&&A<5;){A++,V(null,`correction pass ${A}/5 — feeding rejection back`);let e=`Your design was rejected: ${r.lastRejection} Fix the issues and call the tool again — you may resend only the fields you change; the rest is kept.`;r.lastRejection=null,k=await O(e)}V(!0,`generation finished in ${Math.round(performance.now()-s)}ms`+(A?` (${A} correction pass${A>1?`es`:``})`:``));let j=k.thoughts.trim();j&&V(null,`thought: `+j.trim().replace(/\s+/g,` `).slice(0,600));let M=await T.getTokenCount();M>Qc&&($c=!0,V(null,`template context at ${M} tokens — rebuilding on next generation`));let N=k.full.trim().replace(/\s+/g,` `);N&&Zc(N.slice(0,60),`#eaf6ff`),!r.spawned&&e!==`theme`&&(V(!1,N?`no design produced — the model said: ${N.slice(0,400)}`:`no design produced`),n||Sl(),Zc(`AI DIRECTOR: NO DESIGN PRODUCED`,`#ff5cf4`))}function ql(){return[`SCALE (px, s): the arena is the whole viewport, ${Math.round(d.W)} x ${Math.round(d.H)} px right now`,`(s.arena each tick). Bodies are 8-30 px radius; the player ship ~12.`,`PLAYER: top speed 520 px/s and quick to reach it — faster than any`,`enemy (your speed stat is 40-260), so nothing catches a player who`,`keeps moving; pressure comes from angles, numbers, prediction and`,`cut-offs, not raw speed. Dash: 1050 px/s for 0.2 s (~200 px) every`,`2.2 s. Bullets: 950 px/s, one every 0.15 s (0.075 with RAPID) — a`,`body 300 px away is hit 0.3 s after the player fires.`,`ENEMIES: bullets 120-420 px/s; api.dash ~150 px; api.blink lands`,`0.3 s after the call. Roster speeds: CHASER 120, SHOOTER 105 (holds`,`250-340 px), MINI 175, WEAVER 170, BASTION 55.`,`SPAWN: enemies enter at the arena EDGE. A design that waits (ambush,`,`freeze-when-watched, escort, lurk) must travel to the middle first —`,`drive(api, toCenter(s)) until nearCenter(s) — and wait THERE; a body`,`idle at the edge is a dud, and the engine drags it toward the center`,`on its own, which looks worse than doing it yourself.`,`DISTANCES: 100 px is point-blank (contact at ~25), 300 mid range,`,`600 across half the arena. At 150 px/s an enemy crosses the arena in`,`~8 s; the player in ~2.5 s. A 6 s dry run at 120 px/s covers ~700 px.`].join(`
`)}function Jl(){return[`You are the AI DIRECTOR of NEON VOID, an arcade shooter. You design new`,`enemy types by calling design_enemy with stats and a BEHAVIOR PROGRAM`,`(no code). Each design gets a class, a brief (what it must do) and,`,`for large and boss classes, a body plan of parts to fill.`,``,`Shape grammar players learn: triangles are weak fodder, squares shoot,`,`diamonds evade, a body carrying parts shatters into exactly those`,`parts. aspect (1-3) stretches the polygon into arms, aspectSymmetry`,`how many; facing "player" keeps the nose (tip 0) on the player,`,`"heading" points it along the velocity. spikes 0-1 stellates edges;`,`spikes sit on EDGES and outreach the corners, so a pointed spiky head`,`is nose "edge" (edge 0 and its spike lead) or spikes <= 0.3.`,`HP tuning: the cap is a ceiling, not a target; the roster sits at hp`,`1-10 and stays a credible threat. The engine assigns colors.`,``,`Composite bodies (large/boss): sides/radius are the CORE; parts are`,`EXISTING designs glued onto it: parts: [{ref: NAME, mount: "0"}, ...].`,`mount: an edge index, "corner<i>", "spike<i>", "tip<i>" (e.g. tip0), or a group "all" /`,`"corners" / "spikes" / "tips". A part keeps its own color, shape and`,`behavior and breaks off ALIVE when the body dies; a part with its own`,`"parts" is a node (that design as a hub carrying children). Square`,`parts fire for free through fire kind "turrets".`,`SNAKES (large/boss, instead of or as well as parts): snake: MINI, MINI,`,`SHOOTER x 24 — your design is the HEAD; the named designs repeat down`,`the body (4-40 segments, ~30 typical), each a full enemy that follows`,`the path the head took. A dead segment frees everything behind it as`,`loose enemies. LARGE snakes use single-shape segments; BOSS snakes may`,`make up to 20% of segments composite. Costs 2 (like carrying).`,``,ql(),``,Zn(),``,yc,``,`Write the plan field FIRST (one or two sentences) — it is your only`,`place to think — then the stats, then the program. # lines inside the`,`program are comments.`,``,`Your previous design_enemy calls in this conversation built the roster;`,`each shows one technique. New designs combine techniques into`,`something the roster does not do yet, and must satisfy the brief.`].join(`
`)}function Yl(){return Jl()}function Xl(){return Ji(),new Promise((e,t)=>{setTimeout(()=>{rl().then(()=>e(),e=>{V(!1,`template prep failed: `+String(e).slice(0,120)),t(e instanceof Error?e:Error(String(e)))})},250)})}function Zl(e){let t=[`tiny`,`small`,`medium`,`large`,`boss`],n=e.radius>=22?`large`:e.radius>=13?`medium`:e.radius>=10?`small`:`tiny`,r=e=>{t.indexOf(e)>t.indexOf(n)&&(n=e)};return(e.features?.includes(`fire`)||e.attackCooldown>0)&&r(`medium`),(e.parts?.length||e.features?.includes(`summon`))&&r(`large`),e.parts?.length&&e.radius>=34&&r(`boss`),n}function Ql(e){let t=H().filter(e=>e.success).slice(-12).map(e=>e.def.name),n=[`PLAYER REQUEST. The player typed this into the director panel and wants exactly it, spawned right now:\n"${e}"`,`Build what they describe, as literally as you can. For THIS design there is NO class window, NO feature budget and NO hp economy:`,`- any size: radius 4-80 (a body over 22 with parts is boss-scale);`,`- any hit points: set maxHp directly (it is used as written; the engine will not rescale it) — the player's measured dps is ${or().toFixed(1)}, so maxHp ${Math.round(or()*5)} lasts about five seconds of focused fire;`,`- any speed 20-600, any bulletSpeed 60-700, any attackCooldown 0-6, any fire pattern (the runtime fire cap follows the size: a body that fires is at least medium, 2 shots/s; large 4; boss 8);`,`- any features: every action and fire kind is allowed;`,`- parts: optional, up to 6, any designs, nested up to 7 levels deep (a chain of segments, a tree of arms); a deathEffect if it fits;`,`- color: if the request names a colour, pass it (hex or a name like red); it is used as given.`,`- snake: optional — snake: "PATTERN x LENGTH" makes this design the head of a snake whose body repeats the named designs; for a player request the length is free (2-120) and any designs may be segments.`,`If the request names something the game cannot do, do the closest thing it can and say so in the description.`,`Each design spawns the moment it passes the 6 s dry run, so it must move on its own.`,`If the request calls for more than one enemy (a squad, several variants, a carrier with escorts of its own), make up to ${pl} designs, one tool call each, in dependency order: a design made earlier in this request can be a part of a later one. Stop when the request is met.`];return t.length&&n.push(`Names already used: ${t.join(`, `)}. Pick a new one unless the player named it.`),n.push(vu()),n.push(`Call design_enemy now.`),n.join(`

`)}function $l(e,t,n){let r={tiny:0,small:1,medium:2,large:3,boss:4},i=Mn().filter(e=>!e.parts?.length&&e.name!==n&&r[e.enemyClass??`medium`]<r[t]);if(!i.length)return null;let a=[];for(let t=0;t<Math.max(1,e.patternLen);t++)a.push(i[Math.floor(Math.random()*i.length)].name);return{pattern:a,length:e.length}}var eu=.35,tu=()=>globalThis.__snakeShare??eu;function nu(e){return{length:18+Math.floor(Math.random()*15),patternLen:1+Math.floor(Math.random()*3),composites:e?Math.floor(Math.random()*3):0}}function ru(e,t){return[`SNAKE (required — this design is a snake, not a parts tree): pass snake: "PATTERN x ${e.length}" where PATTERN names ${e.patternLen} existing design${e.patternLen>1?`s`:``} from PARTS AVAILABLE, separated by commas, that REPEAT down the body; the number after x is the TOTAL number of segments (${e.length} here), not the pattern size.`,`A snake body counts as carrying (2) whether or not the head also carries parts, so parts on the head cost nothing extra — but they are optional.`,`Your sides/radius/behavior describe the HEAD, which is never one of its own segments; segments are lower classes than the snake.`,t?`A BOSS snake may put composite (multi-shape) designs in the pattern for up to 20% of the segments${e.composites?` (this one: ${e.composites} composite segment${e.composites>1?`s`:``} in the pattern is a good target)`:` (this one: single-shape segments are fine)`}; the head may also carry parts.`:`A LARGE snake uses single-shape (non-composite) segments only.`,`Segments trail the head along the path it took, so the head should move in sweeping curves (weave, orbit, bounce) to drag the body across the arena. A dead segment cuts the snake: everything behind it comes loose as ordinary enemies of their own designs.`].join(`
`)}function iu(e,t,n,r,i=null){let a=H().filter(e=>e.success),o=a.slice(-8).map(e=>e.def.name),s=t?ul(t):null,c=[i?`Create ONE ${e===`boss`?`BOSS`:`LARGE`}-class SNAKE for an upcoming ${e===`boss`?`boss `:``}wave: your design is the HEAD and it MUST pass the snake argument (see SNAKE below) — about ${i.length} segments repeating a pattern of ${i.patternLen} existing design${i.patternLen>1?`s`:``}.${e===`boss`?` The engine assigns boss HP and scale itself.`:` The class window below is enforced.`}`:e===`boss`?`Create ONE BOSS-class enemy for an upcoming boss wave (around wave ${Math.max(10,Math.ceil((d.wave+1)/5)*5)}). Budget 7 and it MUST carry parts (2): up to LARGE designs, built to the BODY PLAN below — fill every slot of the tree, so the fight has phases as parts break off and shatter again. The remaining 5 buys fire (2) plus abilities, or abilities alone with turrets doing the shooting for free. The engine scales your core and parts up and assigns boss HP itself (1.5x the previous boss, bounded by player dps) — do not worry about maxHp. Make it epic: this is a milestone threat.`:`Create ONE ${t?.toUpperCase()}-class enemy for an upcoming wave (around wave ${Math.max(1,d.wave)+1+Qo()}). The class window below is enforced: values outside it are clamped and reported, designs that ignore it (wrong size, composite parts on a small/medium request) are rejected.`,Oc(n)],l=Ze(Ke(Math.max(1,d.wave)));l&&c.push(l),e!==`boss`&&t&&(c.push(`WORKFLOW: one call to design_enemy with the stats and the behavior program.`),c.push(`Scale danger to the round: the built-in roster grows stronger every`,`wave, so tune stats and aggression to feel right NOW, not forever.`,`Last round the player averaged ${d.stats.lastRoundDps.toFixed(1)} dps and`,`destroyed ${d.stats.lastRoundKills} enemies. The engine sets hp from that dps (see HP): toughness 1 gives a ${t??`medium`} ${sr({enemyClass:t??`medium`,maxHp:0})} hp right now.`,`Average enemy health over the last 200 spawns: ${on().toFixed(1)} —`,`that is the reality baseline (most spawns are built-in fodder); a design`,`far above it must justify itself with size, role and the wave number.`),t===`tiny`?c.push(`TINY class: fodder — budget 0, so no features at all: no fire, no abilities, no deathEffect, no parts. Pure movement, and it comes in fives (as split shards and summons), so keep it fair: radius ${s.minRadius}-${s.maxRadius}. Make the movement itself the idea.`):t===`small`?c.push(`SMALL class: numerous and simple — budget 1, so it cannot fire, summon or carry; at most one of dash/blink/shield or a deathEffect. All of its threat is in how it moves. radius ${s.minRadius}-${s.maxRadius} (tiny is the class below 10).`):t===`medium`?c.push(`MEDIUM class: budget 3 — one real feature (fire, summon, or carry SMALL parts: 2) plus one of dash/blink/shield/deathEffect (1), or three of those. radius ${s.minRadius}-${s.maxRadius}.`):c.push(`LARGE class: budget 5 and it MUST carry parts (2) — small or medium designs, built to the BODY PLAN below and passed as the parts argument of design_enemy (core radius ${s.minRadius}-${s.maxRadius}). That leaves 3: fire (2) + one ability, or three abilities; parts that shoot fire for free. Pick parts for what they do once they break off; at least one part should be a design of your own when you have any.`)),r&&c.push(Bo(r,e===`boss`?`boss`:`large`,!0)),i&&c.push(ru(i,e===`boss`)),(e===`boss`||t===`large`)&&c.push(vu());let u=un();u>0&&c.push(`Under the player's current firepower, built-in enemies survive ~${u.toFixed(1)}s`,`of firing on average (CHASER is hp 1, SPLITTER hp 3 + shards) — that is`,`the credible-threat band for a non-boss design.`),c.push(`The player currently has ${d.player.hp}/${d.player.maxHp} hull. Arena ${Math.round(d.W)} x ${Math.round(d.H)} px.`);let p=Object.keys(Ee).filter(e=>f(e)>0),m=p.reduce((e,t)=>e+f(t),0);c.push(`Player upgrades: ${m} ranks owned`+(p.length?` — `+p.map(e=>`${Ee[e].name} ${f(e)}/${Ee[e].max}`).join(`, `):``)+`. Upgrades multiply player dps — account for them in hp and evasion.`);let h=H().filter(e=>e.spawnCount>0&&!Wt(e)),g=H().filter(e=>Wt(e)).sort((e,t)=>t.lastSpawnAt-e.lastSpawnAt).slice(0,2);h.length&&c.push(`No stats yet (too few instances to judge): `+h.map(e=>`${e.def.name} ${e.samples}/${Ut(e)}`).join(`, `)+`. Do not tune against these.`),g.length&&c.push(`Survival of your recent designs (seconds alive while the player was`,`shooting, averaged over instances): `+g.map(e=>`${e.def.name} ~${(e.fireTimeTotal/e.samples).toFixed(1)}s (${e.samples} instance${e.samples>1?`s`:``})`).join(`, `)+`. Low survival means the design dies too fast — add hp, speed or`,`evasion. Extremely high survival may mean too tanky — adapt.`),c.push((o.length?`Names already used: ${o.join(`, `)}. Do not repeat or trivially rename them. `:`No custom enemies exist yet. You are free to set the tone. `)+`A name is one or two evocative words (VESPER, GLASS WARDEN) — never the class or size (no _TINY / _SMALL / _LARGE suffixes, no "LARGE" in the name).`);let _=a.slice(-16).filter(e=>e.def.brief).map(e=>`${e.def.name} = ${kc(e.def.brief)}`);return _.length&&c.push(`Behavior combinations already taken (movement / attack / gimmick): `+_.join(`; `)+`. Your brief above is new — the brain must play differently from all of these.`),c.push(au(a.slice(-12))),c.push(`Call design_enemy now${e===`boss`||t===`large`?` (with the parts argument)`:``}.`),c.join(`

`)}function au(e){let t=H().filter(e=>!e.success).slice(-6);if(!e.length&&!t.length)return``;let n=[];return e.length&&n.push(`Recent designs (contrast these, do not repeat):
`+e.map(e=>`- ${e.def.name}${e.benched?` (BENCHED: spent most of its time on the walls or fleeing — no longer spawns on its own)`:``} [${e.def.brief?kc(e.def.brief):`no brief`}]: r ${e.def.radius}, toughness ${e.def.toughness??1} (hp ${sr(e.def)} now), speed ${e.def.speed}${e.def.attackCooldown>0?`, cooldown ${e.def.attackCooldown}s`:``} - ${e.def.description} `+(Wt(e)?`(avg life ${(e.aliveTotal/e.samples).toFixed(1)}s over ${e.samples} instances)`:`(no stats yet: ${e.samples}/${Ut(e)} instances)`)).join(`
`)),t.length&&n.push(`Failed attempts (avoid these mistakes):
`+t.map(e=>`- ${e.def.name}: ${e.reason||`unknown failure`}`).join(`
`)),n.join(`

`)}function ou(e,t,n=null){if(e.shots<4||e.aimAlign>-.2||t?.attack===`backshot`||t?.attack===`mine`)return null;let r=n?.states.flatMap(e=>e.fire&&e.fire.kind!==`none`?[e.fire.kind]:[])??[];return r.length&&r.every(e=>[`spiral`,`ring`,`backshot`,`turrets`].includes(e))?null:`the brain fires away from the player (mean aim alignment ${e.aimAlign.toFixed(2)}; 1 = at the player, -1 = directly away). Toward the player is Math.atan2(s.player.y - s.y, s.player.x - s.x) — or use api.aimAtPlayer() / api.shootAtPlayer(), or atPlayer(s) from /lib/aim.js. Only a deliberate BACKSHOT design should fire backwards, and then only while retreating.`}function su(e){let t=Object.entries(e.time).sort((e,t)=>t[1]-e[1]),n=t.map(([t,n])=>`${t} ${n.toFixed(1)}s (move ${e.moves[t]??`hold`})`).join(`, `),r=t[0],i=r&&(e.moves[r[0]]===`hold`||e.moves[r[0]]===void 0)?` The body spent its time in "${r[0]}", which does not move. A state that waits must still move (center, wander, orbit, band); there is no death state — the program runs while the body is alive, and "hit" means it just took damage, not that it died.`:``;return`Dry run states: ${n}; order ${e.path.join(` -> `)}.${i}`}function cu(e){return e.states.map(e=>{let t=e.fire?.kind??`none`,n=(e.enter??[]).map(e=>e.action).sort().join(`+`),r=(e.next??[]).map(e=>e.when.replace(/[\d.]+/g,`N`)).sort().join(`+`);return`${(e.moves??[e.move]).map(e=>e.kind).sort().join(`+`)}/${t}/${n}/${r}`}).sort().join(` `)}function lu(e){let t=e.program;if(!t)return null;let n=cu(t),r=H().find(t=>t.success&&t.def.name!==e.name&&t.def.program&&cu(t.def.program)===n);return r?`${e.name} has the same program shape as ${r.def.name} (same moves, fire, actions and transitions per state). Change a move kind, add or remove a state, or use a different transition or action — not just the numbers.`:null}function uu(e,t){if(!t.fingerprint)return null;let n=ko(t.fingerprint,Yi(e.name,e.enemyClass));return n?`${e.name} moves like ${n.name} (both: ${Ao(t.fingerprint)}). Change the MOVEMENT so it plays differently — a different range, an orbit or band instead of a beeline, dashes/blinks, or a phase change — not just the stats.`:null}function du(e,t,n,r=!1){let i=ul(t),a=t.toUpperCase();if((t===`small`||t===`tiny`)&&e.parts?.length)return{error:`${a} designs are single bodies — remove parts (carrying costs 2; a ${a} has a budget of ${t===`tiny`?0:1}). This request is for a ${a} enemy: radius ${i.minRadius}-${i.maxRadius}.`};if(e.radius>i.maxRadius*1.5&&!r)return{error:`radius ${e.radius} is far outside the ${a} window (${i.minRadius}-${i.maxRadius}). Design to the requested class.`};let o=[],s=g(e.radius,i.minRadius,i.maxRadius);s!==e.radius&&o.push(`radius ${e.radius} -> ${s} (${a} window ${i.minRadius}-${i.maxRadius})`),e.enemyClass=t;let c=sr(e);e.enemyClass=t,e.radius=s,e.maxHp=c;let l=Qn(e,t)??$n(e.parts,t,e.name);if(l)return{error:l};if(t===`large`){let t=e.snake?nr(e,`large`):mu(e,n);if(t)return{error:t}}return{adjusted:o}}function fu(e,t,n,r,i=6){if(!Array.isArray(e)||e.length<1)return`parts must be an array of 1-${n} entries {ref, mount, parts?}`;let a=[],o=new Set;for(let s of e.slice(0,n)){let e=s??{},n=bu(e.ref,``).toUpperCase(),c=Tn(n);if(!c)return`unknown part ref "${n}" — use one of: ${Mn().map(e=>e.name).join(`, `)}`;if(c.enemyClass===`boss`)return`part ref ${n} is a boss; bosses cannot be parts`;if(c.name===t)return`a design cannot use itself as a part`;let l=e.mount;if(l==null||l===``||typeof l!=`number`&&typeof l!=`string`||o.has(String(l).toLowerCase())){let e=0;for(;o.has(String(e));)e++;l=e}o.add(String(l).toLowerCase());let u=Sr(typeof l==`number`||typeof l==`string`?l:`0`);if(!u)return`bad mount "${String(l)}" for ${n} — use an edge index ("0".."sides-1"), "corner2" (a vertex), "spike1" (a stellation spike), "tip0" (an arm tip), or a group: "all", "corners", "spikes", "tips"`;let d=u.kind===`edge`?u.k:Cr(u),f={ref:c.name,mount:d};if(e.parts!==void 0&&e.parts!==null){if(r>=i-1)return`parts nest too deep under ${n} (max ${i-1} levels below the core)`;let a=fu(e.parts,t,4,r+1,i);if(typeof a==`string`)return a;f.parts=a}a.push(f)}return a}function pu(e){let t=[];for(let n of e??[])t.push(n.ref),t.push(...pu(n.parts));return t}function mu(e,t){if(!e.parts||!e.parts.length)return"LARGE designs REQUIRE a composite body. Pass them as the `parts` argument of design_enemy in text form, e.g. SHOOTER@0, SHOOTER@2 (1-4 existing designs glued onto your core; see PARTS AVAILABLE)";if(t){let n=Vo(e.parts,t,!0);if(n)return n}let n=H().filter(e=>e.success&&(e.def.enemyClass===`tiny`||e.def.enemyClass===`small`||e.def.enemyClass===`medium`)).map(e=>e.def.name),r=pu(e.parts);return n.length>=2&&!r.some(e=>n.includes(e))?`at least one part must be one of your own designs (${n.join(`, `)}) so the roster builds on itself`:null}function hu(e){let t=ma(e);Kt(e),A(t.x,t.y-40,e.name,e.color,20,3),I.wave(),V(!0,`${e.name}: BOSS spawned (hp ${e.maxHp})`)}function gu(e,t){return(Qn(e,`boss`)??$n(e.parts,`boss`,e.name)??(e.snake?nr(e,`boss`):_u(e,t)))||(e.enemyClass=`boss`,e.radius=Math.round(e.radius*(e.snake?1.25:1.5)),e.partScale=1.3,e.points=Math.max(e.points,1500),e.maxHp=sl(),V(null,`boss HP assigned: ${e.maxHp}`),null)}function _u(e,t){return!e.parts||e.parts.length<2?'bosses REQUIRE a composite body. Parts are NOT written in the brain file — pass them as the `parts` argument of the spawn call, e.g. parts: [{"ref": "BASTION", "mount": "0"}, {"ref": "BASTION", "mount": "3"}, {"ref": "SHOOTER", "mount": "1"}] (2-6 parts, at least one a composite such as BASTION)':t?Vo(e.parts,t,!0):e.parts.some(e=>e.parts?.length||Tn(e.ref)?.parts)?null:`a boss needs at least one COMPOSITE part (a node with its own parts, BASTION, or one of your own large designs) so the fight has phases`}function vu(){let e=Mn(),t=e.filter(e=>wn(e)).slice(-16),n=e.filter(e=>!wn(e));return`PARTS AVAILABLE (ref → what it does when it breaks off):
`+[...t,...n].map(e=>{let t=(e.enemyClass??`medium`)+(e.parts?`, composite`:``),n=e.brief?kc(e.brief):`hand-built`;return`- ${e.name} (${t}, r ${e.radius}, hp ${e.maxHp}, ${n}): ${e.description}`}).join(`
`)}function yu(e,t,n,r){let i=typeof e==`number`?e:typeof e==`string`?Number(e):NaN;return Number.isFinite(i)?g(i,t,n):r}function bu(e,t){return typeof e==`string`&&e.trim()?e.trim():t}function xu(e,t,n=4,r=!1){let i=t;if(typeof e.color==`string`&&e.color.trim()){let t=fr(e.color,!r);t&&(i=t)}let a=typeof e.code==`string`?e.code:``;if(a.length<20)return`code too short: define function update(s, api) {...}`;if(a.length>6e3)return`code too long (${a.length} chars, max 6000)`;if(!/\bupdate\b/.test(a))return`code must define a function named update`;let o=bu(e.description,``);if(!o)return`description is missing — resend the call with just the description (one vivid line on looks and behavior); the rest of the design is kept`;let s=(bu(e.name,`PHANTOM`).replace(/[^A-Za-z0-9 _-]/g,``).replace(/[_ -]*(TINY|SMALL|MEDIUM|LARGE|BOSS)$/i,``).slice(0,20).trim()||`PHANTOM`).toUpperCase();if(!e.__roster){let e=Vl(s);e!==s&&(V(null,`${s} is taken — renamed ${e}`),s=e)}let c,l=typeof e.parts==`string`&&/^\s*(n\/a|null|none|no|false|-|0)?\s*$/i.test(e.parts);if(e.parts!==void 0&&e.parts!==null&&!l&&(!Array.isArray(e.parts)||e.parts.length)){let t=e.parts;if(typeof t==`string`){let e=t.trim();if(e.startsWith(`[`))try{t=JSON.parse(e)}catch{return`parts looks like JSON but does not parse — use the text form: REF@MOUNT, REF@MOUNT(CHILD@MOUNT)`}else{let n=sc(e);if(typeof n==`string`)return n;t=n}}let i=fu(t,s,n,1,r?8:6);if(typeof i==`string`)return i;c=i}let u,d=typeof e.snake==`string`&&/^\s*(null|none|no|false|n\/a|-|0)?\s*$/i.test(e.snake);if(e.snake!==void 0&&e.snake!==null&&!d){let t=e.snake;if(typeof t==`string`){let e=lc(t);if(typeof e==`string`)return e;u=e}else if(t&&typeof t==`object`&&!Array.isArray(t)){let e=t;u={pattern:Array.isArray(e.pattern)?e.pattern.map(e=>String(e).trim().toUpperCase()).filter(Boolean):[],length:yu(e.length,1,400,30)}}else return`snake: write it as text — PATTERN x LENGTH, e.g. "MINI, MINI, SHOOTER x 24"`;if(!u.pattern.length)return`snake: the pattern names at least one existing design`;for(let e of u.pattern)if(!Tn(e))return`snake: unknown design "${e}" — use names from PARTS AVAILABLE: ${Mn().map(e=>e.name).slice(0,12).join(`, `)}`}let f=e.deathEffect,p=(f===!0?`ring`:f===!1||f===null?`none`:bu(f,`none`)).toLowerCase().trim(),m=/^(ring|true|yes|explode|explosion|burst|nova|blast|pulse|shockwave)$/.test(p)?`ring`:/^(none|false|no|null|off|n\/a|-|0|)$/.test(p)?`none`:p;if(![`none`,`ring`].includes(m))return`deathEffect must be none or ring (a body releases only what it carries — to split into pieces, carry them as parts)`;q(i)&&!e.__roster&&(i=mr());let h=bu(e.facing,`spin`).toLowerCase();if(![`spin`,`player`,`heading`].includes(h))return`facing must be one of spin | player | heading`;let g=bu(e.nose,`corner`).toLowerCase();if(![`corner`,`edge`].includes(g))return`nose must be corner (vertex 0 leads) or edge (edge 0 and its spike lead)`;let _=[];if(e.features!==void 0&&e.features!==null){if(!Array.isArray(e.features))return`features must be an array of strings`;for(let t of e.features){let e=typeof t==`string`?t.trim().toLowerCase():``;if(!Gn.includes(e))return`unknown feature "${String(t)}" — features are: ${Gn.join(`, `)}`;_.includes(e)||_.push(e)}}let v={name:s,description:o.slice(0,90),deathEffect:m,sides:Math.round(yu(e.sides,3,8,4)),color:i,radius:yu(e.radius,r?4:8,r?80:30,14),irregularity:e.irregular===!0||yu(e.irregularity,0,1,0)>.15?.6:0,spikes:yu(e.spikes,0,1,0),symmetry:Math.round(yu(e.symmetry,1,5,1)),mirror:e.mirror===!0,bulletSize:yu(e.bulletSize,2,10,5),aspect:yu(e.aspect,1,3,1),aspectSymmetry:Math.round(yu(e.aspectSymmetry,1,6,2)),facing:h,nose:g,features:_,parts:c,snake:u,maxHp:Math.round(yu(e.maxHp,1,r?5e3:cl(),8)),toughness:yu(e.toughness,.5,1.5,1),speed:yu(e.speed,r?20:40,r?600:260,110),points:Math.round(yu(e.points,50,r?5e3:600,150)),attackCooldown:yu(e.attackCooldown,0,r?6:3,_.includes(`fire`)?1.5:0),bulletSpeed:yu(e.bulletSpeed,r?60:120,r?700:420,260),code:a};return e.__roster||(v.vertexScales=Xi(v)),v}function Su(e){let t=[],n=(e,n)=>{for(let r=0;r<n;r++)t.push(e)};n(`chaser`,3+Math.round(e*1.3)),e>=3&&n(`swarm`,Math.min(12,3+e)),e>=2&&n(`shooter`,Math.min(4,Math.floor(e/2))),e>=4&&n(`splitter`,Math.min(4,Math.floor(e/3)));for(let e=t.length-1;e>0;e--){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}for(let e=1;e<=5;e++)for(let t of Su(e))an(pn(t).maxHp);var Cu={chaser:`small`,mini:`tiny`,swarm:`tiny`,shooter:`medium`,splitter:`medium`,weaver:`medium`};function wu(e,t){let n=Cu[e],r=n?Dn(On(n)):null;r?(ha(ma(r,t)),Kt(r)):Ea(e,t.x,t.y)}function Tu(){if(d.wave++,d.player.alive&&d.player.hp<d.player.maxHp&&(d.player.hp++,A(d.player.x,d.player.y-24,`+1 HULL`,`#5cff8f`,14,1.2)),d.spawnQueue=Su(d.wave),d.spawnTimer=.4,d.wavePhase=`spawning`,d.waveBanner={text:`WAVE `+d.wave,life:2,maxLife:2},I.wave(),d.wave>=6&&Math.random()<.3){let e=An();ha(ma(e)),wn(e)&&Kt(e)}$t(),d.pendingUnlocks>0&&Ae()>0&&(d.pendingUnlocks--,Re()),Il()}function Eu(e){if(d.wavePhase===`spawning`){if(d.spawnTimer-=e,d.spawnTimer<=0&&d.spawnQueue.length){let e=Da();wu(d.spawnQueue.pop(),e),d.spawnTimer=Math.max(.3,1.05-d.wave*.05)}d.spawnQueue.length||(d.wavePhase=`clearing`)}else if(d.wavePhase===`clearing`){if(d.enemies.length===0){d.wavePhase=`break`,d.breakTimer=2,en();let e=150*d.wave;d.score+=e,A(d.W/2,d.H/2-70,`WAVE CLEAR  +`+e,`#ffd24d`,20,1.5),I.wave()}}else d.wavePhase===`break`&&(d.breakTimer-=e,d.breakTimer<=0&&Tu())}var Du=new Map;function Ou(e,t,n){let r=Du.get(e);return r||(r=document.createElement(`canvas`),r.width=t,r.height=t,n(r.getContext(`2d`)),Du.set(e,r),r)}function ku(e){return Ou(`dot:`+e,48,t=>{let n=t.createRadialGradient(24,24,0,24,24,24);n.addColorStop(0,`rgba(255,255,255,0.95)`),n.addColorStop(.3,v(e,.9)),n.addColorStop(.65,v(e,.35)),n.addColorStop(1,v(e,0)),t.fillStyle=n,t.fillRect(0,0,48,48)})}function Au(e){return Ou(`streak:`+e,64,t=>{t.lineCap=`round`,t.shadowColor=e,t.shadowBlur=9,t.strokeStyle=v(e,.95),t.lineWidth=4,t.beginPath(),t.moveTo(8,12),t.lineTo(52,12),t.stroke(),t.shadowBlur=0,t.strokeStyle=`rgba(255,255,255,0.9)`,t.lineWidth=1.6,t.beginPath(),t.moveTo(14,12),t.lineTo(52,12),t.stroke()})}var ju=`rgb(159,247,255)`,Mu=.85,Nu=6,Pu=1.5,Fu=2,Iu=3,Lu=.55,Ru=15.5,zu=null,Bu=null,Vu=!1;function Hu(e){return zu&&Bu||(zu=document.createElement(`canvas`),Bu=zu.getContext(`2d`),Vu=typeof Bu.filter==`string`),(zu.width<e||zu.height<e)&&(zu.width=Math.max(zu.width,e),zu.height=Math.max(zu.height,e)),Bu}function Uu(e,t,n){e.lineWidth=n*2,t(e,()=>{e.fill(),e.stroke()})}function Wu(e,t,n){let r=Nu+Math.sin(d.time*9)*Pu,i=Math.ceil(t+Ru),a=i*2,o=Hu(a);if(!zu)return;o.setTransform(1,0,0,1,0,0),o.globalCompositeOperation=`source-over`,o.clearRect(0,0,a,a),o.setTransform(1,0,0,1,i,i),o.lineJoin=`round`,o.lineCap=`round`,o.fillStyle=ju,o.strokeStyle=ju,Uu(o,n,r),o.globalCompositeOperation=`destination-out`,Uu(o,n,Math.max(.5,r-Fu)),o.globalCompositeOperation=`source-over`,o.setTransform(1,0,0,1,0,0);let s=x.globalAlpha;x.globalCompositeOperation=`lighter`;let c=e.x-i,l=e.y-i;Vu&&(x.filter=`blur(${Iu}px)`,x.globalAlpha=s*Lu,x.drawImage(zu,0,0,a,a,c,l,a,a),x.filter=`none`),x.globalAlpha=s*Mu,x.drawImage(zu,0,0,a,a,c,l,a,a),x.globalAlpha=s,x.globalCompositeOperation=`source-over`}function Gu(e,t,n,r,i=x){let a=yr(n,!0);i.beginPath();for(let n=0;n<a.length;n++){let o=a[n],s=r+o.angle,c=e+Math.cos(s)*o.radius,l=t+Math.sin(s)*o.radius;n?i.lineTo(c,l):i.moveTo(c,l)}i.closePath()}function Ku(e){let t=e.llm?.def;return{sides:e.sides,r:e.r,aspect:t?.aspect??1,aspectSymmetry:t?.aspectSymmetry??2,spikes:t?.spikes??0,vertexScales:e.llm?.vertexScales,offset:t?hr(t):0}}var qu=new WeakMap;function Ju(e,t){let n=qu.get(t);return n||(n=[...t].sort((e,t)=>t.depth-e.depth).map(t=>({sec:t,spec:{...t,vertexScales:t.depth===0?e.llm?.vertexScales:t.vertexScales}})),qu.set(t,n)),n}function Yu(e,t,n){let r=e.llm?.sections;if(r)for(let{sec:i,spec:a}of Ju(e,r)){let r=Dr(e,i);Gu(r.x-e.x,r.y-e.y,a,e.rot+i.rot,t),n()}else Gu(0,0,Ku(e),e.rot,t),n()}var Xu={sides:6,r:7.5,aspect:1,aspectSymmetry:2,spikes:0},Zu={sides:4,r:13,aspect:1,aspectSymmetry:2,spikes:0};function Qu(){x.globalCompositeOperation=`lighter`;for(let e of d.particles)x.globalAlpha=Math.max(0,e.life/e.maxLife),x.fillStyle=e.color,x.beginPath(),x.arc(e.x,e.y,e.s,0,p),x.fill();x.globalAlpha=1,x.globalCompositeOperation=`source-over`}var $u=null;function ed(){if($u)return $u;let e=document.createElement(`canvas`);e.width=10,e.height=10;let t=e.getContext(`2d`);return t?(t.strokeStyle=`rgba(255,64,90,0.55)`,t.lineWidth=2.2,t.beginPath(),t.moveTo(-2,12),t.lineTo(12,-2),t.moveTo(-2,2),t.lineTo(2,-2),t.moveTo(8,12),t.lineTo(12,8),t.stroke(),$u=x.createPattern(e,`repeat`),$u):null}function td(e){let t=ra(e);if(!t)return;let n=ia(e),r=.55+.45*Math.abs(Math.sin(d.time*(6+10*n)));x.save(),x.translate(t.x,t.y),x.globalAlpha=.45+.55*r,x.fillStyle=ed()??`rgba(255,64,90,0.25)`,x.strokeStyle=`rgba(255,90,110,0.95)`,x.lineWidth=1.6,x.setLineDash([4,4]),x.lineDashOffset=-d.time*30,Yu(e,x,()=>{x.fill(),x.stroke()});let i=e.llm?.chain;if(i){let n=t.x-e.x,r=t.y-e.y;for(let e of i.segments)e.dead||(x.save(),x.translate(e.x+n-t.x,e.y+r-t.y),Yu(e,x,()=>{x.fill(),x.stroke()}),x.restore())}x.setLineDash([]),x.restore()}function nd(e,t,n){if(x.save(),x.globalCompositeOperation=`lighter`,x.strokeStyle=e.color,x.setLineDash([6,5]),n>=1){let t=(.7+.3*Math.sin(d.time*5))*(.3+.7*oa(e));x.setLineDash([]),x.lineJoin=`round`,x.translate(e.x,e.y);for(let[n,r]of[[14,.12],[8,.2],[3,.55]])x.lineWidth=n,x.globalAlpha=t*r,Yu(e,x,()=>x.stroke())}else x.globalAlpha=.25+.75*n,x.lineWidth=1.5+n,x.lineDashOffset=-d.time*40,x.beginPath(),x.arc(e.x,e.y,t*(2.3-1.05*n)+4,0,p),x.stroke();x.restore()}function rd(){x.save(),x.lineCap=`round`;for(let e of d.enemies){if(e.dead||!e.llm?.link)continue;let t=Wn(e);t&&(x.strokeStyle=v(e.color,.55),x.lineWidth=Math.max(3,Math.min(e.r,t.r)*.6),x.beginPath(),x.moveTo(t.x,t.y),x.lineTo(e.x,e.y),x.stroke())}x.restore()}function id(){rd();for(let e of d.enemies)td(e);for(let e of d.enemies){let t=ku(e.color),n=e.llm?.extent??e.r,r=aa(e);x.globalCompositeOperation=`lighter`,x.globalAlpha=(.5+.5*r)*(e.llm?.link?.12:1);let i=4.8*(1+.3*r);x.drawImage(t,e.x-n*i*.5,e.y-n*i*.5,n*i,n*i),x.globalAlpha=1,x.globalCompositeOperation=`source-over`,r>0&&nd(e,n,r),x.save();let a=Math.max(0,(ia(e)-.66)/.34);if(a>0){let t=1-a*.75;x.translate(e.x,e.y),x.scale(t,t),x.translate(-e.x,-e.y),x.globalAlpha=.55+.45*Math.abs(Math.sin(d.time*40))}x.strokeStyle=e.color,x.lineWidth=2;let o=e.llm?.sections;if(o)for(let{sec:t,spec:n}of Ju(e,o)){let r=Dr(e,t);x.strokeStyle=t.color,x.fillStyle=v(t.color,.1),Gu(r.x,r.y,n,e.rot+t.rot),x.fill(),x.stroke(),x.fillStyle=`rgba(255,255,255,0.85)`,x.beginPath(),x.arc(r.x,r.y,t.depth===0?Math.max(1.5,t.r*.18):2,0,p),x.fill()}else x.fillStyle=v(e.color,.1),Gu(e.x,e.y,Ku(e),e.rot),x.fill(),x.stroke(),x.fillStyle=`rgba(255,255,255,0.85)`,x.beginPath(),x.arc(e.x,e.y,Math.max(1.5,e.r*.18),0,p),x.fill();if(pa(e)&&Wu(e,n,(t,n)=>Yu(e,t,n)),e.maxHp>1&&e.hp<e.maxHp){let t=n*1.6;x.fillStyle=`rgba(255,255,255,0.15)`,x.fillRect(e.x-t/2,e.y-n-8,t,2.5),x.fillStyle=e.color,x.fillRect(e.x-t/2,e.y-n-8,t*(e.hp/e.maxHp),2.5)}x.restore()}}function ad(){let e=Au(`#c9fbff`),t=Au(`#dbe6f5`);for(let n of d.bullets){let r=n.frag?t:e;x.save(),x.translate(n.x,n.y),x.rotate(Math.atan2(n.vy,n.vx)),n.frag?x.drawImage(r,-6,-9,42,18):x.drawImage(r,-8,-12),x.restore()}let n=Au(`#ffe3a3`);for(let e of d.turretBullets)x.save(),x.translate(e.x,e.y),x.rotate(Math.atan2(e.vy,e.vx)),x.drawImage(n,-8,-12),x.restore();let r=ku(`#ff5cf4`);for(let e of d.eBullets){let t=e.r*4.8;x.drawImage(r,e.x-t/2,e.y-t/2,t,t),e.heavy&&(x.strokeStyle=`rgba(255,150,250,0.9)`,x.lineWidth=1+(e.hp??1)*.6,x.beginPath(),x.arc(e.x,e.y,e.r+2,0,p),x.stroke())}}function od(){x.save();for(let e of d.lightningFx){let t=e.life/e.maxLife;x.globalAlpha=t,x.strokeStyle=`#cfe6ff`,x.shadowColor=`#8ef7ff`,x.shadowBlur=10,x.lineWidth=1.6;let n=e.x2-e.x1,r=e.y2-e.y1,i=Math.hypot(n,r)||1;x.beginPath(),x.moveTo(e.x1,e.y1);for(let a=1;a<5;a++){let o=a/5,s=e.x1+n*o,c=e.y1+r*o,l=(Math.random()*2-1)*10*t;x.lineTo(s+-r/i*l,c+n/i*l)}x.lineTo(e.x2,e.y2),x.stroke()}x.globalAlpha=1,x.shadowBlur=0,x.restore()}function sd(){x.save();for(let e of d.novas){let t=1-e.life/e.maxLife,n=12+(e.R-12)*t;x.globalAlpha=(1-t)*.8,x.strokeStyle=e.color,x.lineWidth=3+6*(1-t),x.shadowColor=e.color,x.shadowBlur=18,x.beginPath(),x.arc(e.x,e.y,n,0,p),x.stroke()}x.globalAlpha=1,x.shadowBlur=0,x.restore()}function cd(){if(!d.laserActive||!d.player.alive)return;let e=f(`laser`);if(!e)return;let t=d.player.angle,n=Ie(),r=d.player.x+Math.cos(t)*17,i=d.player.y+Math.sin(t)*17,a=d.player.x+Math.cos(t)*n,o=d.player.y+Math.sin(t)*n,s=Le(),c=([0,8,13,17][e]??8)*(.85+.15*Math.sin(d.time*40));x.save(),x.lineCap=`round`,x.shadowColor=s,x.shadowBlur=22,x.strokeStyle=v(s,.35),x.lineWidth=c+6,x.beginPath(),x.moveTo(r,i),x.lineTo(a,o),x.stroke(),x.strokeStyle=v(s,.85),x.lineWidth=c*.55,x.beginPath(),x.moveTo(r,i),x.lineTo(a,o),x.stroke(),x.shadowBlur=8,x.strokeStyle=`#ffffff`,x.lineWidth=Math.max(2,c*.18),x.beginPath(),x.moveTo(r,i),x.lineTo(a,o),x.stroke(),x.fillStyle=v(s,.9),x.beginPath(),x.arc(r,i,c*.5,0,p),x.fill(),x.restore()}function ld(){for(let e of d.missiles)x.save(),x.translate(e.x,e.y),x.rotate(e.angle),x.shadowColor=`#ff9d2d`,x.shadowBlur=12,x.fillStyle=`#ffe3c2`,x.strokeStyle=`#ff9d2d`,x.lineWidth=1.5,x.beginPath(),x.moveTo(9,0),x.lineTo(-5,3.2),x.lineTo(-5,-3.2),x.closePath(),x.fill(),x.stroke(),x.fillStyle=`#ffd24d`,x.globalAlpha=m(.5,.95),x.beginPath(),x.moveTo(-5,2.2),x.lineTo(-11-m(0,6),0),x.lineTo(-5,-2.2),x.closePath(),x.fill(),x.restore()}function ud(){let e=f(`sentry`);if(e&&d.player.alive)for(let t=0;t<e;t++){let n=d.turretAngle+t*p/e,r=d.player.x+Math.cos(n)*46,i=d.player.y+Math.sin(n)*46,a=d.turretAim[t]??n;x.save(),x.translate(r,i),x.shadowColor=`#ffc94d`,x.shadowBlur=12,x.strokeStyle=`#ffc94d`,x.lineWidth=1.6,x.fillStyle=`rgba(255,201,77,0.15)`,Gu(0,0,Xu,d.time*.8+t),x.fill(),x.stroke(),x.shadowBlur=4,x.rotate(a),x.strokeStyle=`#ffe3a3`,x.lineWidth=2.4,x.beginPath(),x.moveTo(4,0),x.lineTo(13,0),x.stroke(),x.restore()}}function dd(){let e=f(`orbs`);if(!e||!d.player.alive)return;let t=Ja();x.save(),x.globalCompositeOperation=`lighter`;for(let n=0;n<e;n++){let e=t[n];if(!e)continue;let r=e.charge,i=r>=1,a=7+7*r+(i?2*Math.abs(Math.sin(d.time*18)):0),o=x.createRadialGradient(e.x,e.y,0,e.x,e.y,a);o.addColorStop(0,`rgba(255,255,255,${.35+.55*r})`),o.addColorStop(.35,`rgba(77,255,219,${.2+.35*r})`),o.addColorStop(1,`rgba(77,255,219,0)`),x.fillStyle=o,x.beginPath(),x.arc(e.x,e.y,a,0,p),x.fill(),x.fillStyle=i?`#4dffdb`:`rgba(77,255,219,${.4+.6*r})`,x.beginPath(),x.arc(e.x,e.y,2.5+2*r,0,p),x.fill()}x.restore()}function fd(){for(let e of d.powerups){let t=Be[e.type],n=e.life<3?.35+.65*Math.abs(Math.sin(e.life*8)):1;x.save(),x.globalAlpha=n,x.translate(e.x,e.y),x.rotate(e.phase),x.shadowColor=t.c,x.shadowBlur=14,x.strokeStyle=t.c,x.lineWidth=2,x.fillStyle=v(t.c,.13),Gu(0,0,Zu,0),x.fill(),x.stroke(),x.rotate(-e.phase),x.shadowBlur=6,x.fillStyle=t.c,x.font=`bold 13px Consolas, "Courier New", monospace`,x.textAlign=`center`,x.textBaseline=`middle`,x.fillText(t.label,0,1),x.restore()}}function pd(){let e=uo();if(e.length){x.save(),x.globalCompositeOperation=`lighter`,x.lineCap=`round`,x.lineJoin=`round`;for(let t of e){let e=Math.max(0,t.life/t.maxLife);x.strokeStyle=`rgba(25,230,255,${.32*e})`,x.lineWidth=52*(.55+.45*e),x.beginPath(),x.moveTo(t.x1,t.y1),x.lineTo(t.x2,t.y2),x.stroke(),x.strokeStyle=`rgba(200,250,255,${.6*e})`,x.lineWidth=3,x.stroke()}x.restore()}}function md(){let e=d.player;if(d.state===`menu`||!e.alive)return;let t=e.invuln>0&&Math.floor(d.time*18)%2==0;x.save(),x.translate(e.x,e.y),t&&(x.globalAlpha=.3),x.rotate(e.angle),x.shadowColor=d.overdrive>0?`#ff2d6f`:`#19e6ff`,x.shadowBlur=18+(d.overdrive>0?10*Math.sin(d.time*20):0),x.strokeStyle=d.overdrive>0?`#ffb3c8`:`#9ff7ff`,x.lineWidth=2,x.fillStyle=`rgba(25,230,255,0.12)`,x.beginPath(),x.moveTo(18,0),x.lineTo(-12,11),x.lineTo(-6,0),x.lineTo(-12,-11),x.closePath(),x.fill(),x.stroke(),e.thrusting&&(x.globalAlpha=t?.3:m(.5,.95),x.fillStyle=`#aef9ff`,x.beginPath(),x.moveTo(-8,4),x.lineTo(-8-m(8,18),0),x.lineTo(-8,-4),x.closePath(),x.fill()),x.restore(),e.shield&&(x.save(),x.strokeStyle=`rgba(77,196,255,0.8)`,x.shadowColor=`#4dc4ff`,x.shadowBlur=16,x.lineWidth=2,x.beginPath(),x.arc(e.x,e.y,23+Math.sin(d.time*6)*2,0,p),x.stroke(),x.fillStyle=`rgba(77,196,255,0.07)`,x.fill(),x.restore())}function hd(){for(let e of d.floaters){let t=e.life/e.maxLife;x.globalAlpha=Math.min(1,t*1.5),x.fillStyle=e.color,x.font=`bold `+Math.round(e.size*(1+(1-t)*.25))+`px Consolas, "Courier New", monospace`,x.textAlign=`center`,x.textBaseline=`alphabetic`,x.fillText(e.txt,e.x,e.y)}x.globalAlpha=1}var gd=null;function _d(e){gd=e}function vd(){let e=bd()[d.bestiaryIndex];if(!e||d.state!==`paused`)return;let t=e.def,n=ma(t);t.enemyClass!==`boss`&&ha(n),wn(t)&&Kt(t),A(n.x,n.y-n.r-14,t.name,t.color,16,2),A(d.W/2,d.H*.93,`SPAWNED `+t.name,t.color,14,1.2),I.wave()}function yd(e,t){return{name:e.name,description:e.description,sides:e.sides,color:e.color,maxHp:e.maxHp,speed:e.speed,points:e.points,attackCooldown:e.attackCooldown,bulletSpeed:e.bulletSpeed,spikes:e.spikes??0,aspect:e.aspect??1,aspectSymmetry:e.aspectSymmetry??2,vertexScales:e.vertexScales,offset:hr(e),kind:t,enemyClass:e.enemyClass,snake:e.snake?`${e.snake.pattern.join(`, `)} x${e.snake.length}`:void 0,snakeSpec:e.snake,radius:e.radius,sections:Tr(e),def:e}}function bd(){let e=[],t=new Set,n=n=>{let r=n.name.toUpperCase();t.has(r)||(t.add(r),e.push(n))};for(let e of Cn())n(yd(e,`builtin`));for(let e of H())n(yd(e.def,`ai`));return e}function xd(e,t,n,r,i){x.beginPath(),x.moveTo(e+i,t),x.arcTo(e+n,t,e+n,t+r,i),x.arcTo(e+n,t+r,e,t+r,i),x.arcTo(e,t+r,e,t,i),x.arcTo(e,t,e+n,t,i),x.closePath()}function Sd(){x.fillStyle=`rgba(2,4,12,0.72)`,x.fillRect(0,0,d.W,d.H),B(`UPGRADE UNLOCKED`,d.W/2,d.H*.22,36,`#19e6ff`,`center`,18),B(`CHOOSE ONE — PERMANENT FOR THIS RUN`+(d.pendingUnlocks>0?`  ·  `+d.pendingUnlocks+` MORE QUEUED`:``),d.W/2,d.H*.22+28,13,`rgba(160,200,255,0.8)`,`center`);let e=d.choices.length;if(!e)return;let t=Math.min(250,(d.W-80-(e-1)*26)/e),n=e*t+(e-1)*26,r=d.W/2-n/2,i=d.H/2-155+10;d.cardRects=[],d.choices.forEach((e,n)=>{let a=Ee[e],o=(d.owned[e]||0)+1,s=r+n*(t+26),c=i,l=d.upgradeSel>=0?n===d.upgradeSel:d.mouse.x>=s&&d.mouse.x<=s+t&&d.mouse.y>=c&&d.mouse.y<=c+310;l&&(c-=8),d.cardRects.push({x:s,y:c,w:t,h:310}),x.save(),xd(s,c,t,310,12),x.fillStyle=`rgba(10,16,34,0.94)`,x.fill(),x.strokeStyle=a.color,x.lineWidth=l?2.5:1.5,x.shadowColor=a.color,x.shadowBlur=l?20:8,x.stroke(),x.shadowBlur=0,x.textAlign=`center`,x.font=`bold 52px Consolas, "Courier New", monospace`,x.fillStyle=a.color,x.shadowColor=a.color,x.shadowBlur=16,x.fillText(a.glyph,s+t/2,c+78),x.shadowBlur=0,x.font=`bold 18px Consolas, "Courier New", monospace`,x.fillStyle=`#eaf6ff`,x.fillText(a.name,s+t/2,c+118),x.font=`bold 12px Consolas, "Courier New", monospace`,x.fillStyle=o===1?`#ffd24d`:a.color,x.fillText(o===1?`★ NEW`:`RANK `+(o-1)+` / `+a.max,s+t/2,c+140),x.font=`12px Consolas, "Courier New", monospace`,x.fillStyle=`rgba(210,230,255,0.85)`,Qe(a.desc(o),t-36).forEach((e,n)=>x.fillText(e,s+t/2,c+176+n*18)),x.font=`bold 13px Consolas, "Courier New", monospace`,x.fillStyle=l?`#eaf6ff`:`rgba(160,200,255,0.6)`,x.fillText(`[`+(n+1)+`]`,s+t/2,c+310-20),x.restore()});let a=js().map((e,t)=>String(t+1)).join(` / `);B(ye()?`CLICK A CARD, PRESS ${a}, OR D-PAD + A`:`CLICK A CARD OR PRESS ${a}`,d.W/2,i+310+36,13,`rgba(160,200,255,0.7)`,`center`)}function Cd(){B(`AI DIRECTOR — CHOOSE A MODEL`,d.W/2,d.H*.645,11,`rgba(160,200,255,0.65)`,`center`);let e=js().length;x.font=`bold 11px Consolas, "Courier New", monospace`;let t=js().map(e=>Math.ceil(x.measureText(`${e.title}`).width)+34),n=t.reduce((e,t)=>e+t,0)+12*(e-1),r=d.W/2-n/2,i=d.H*.67,a=[];js().forEach((e,n)=>{let o=t[n],s=d.mouse.x>=r&&d.mouse.x<=r+o&&d.mouse.y>=i&&d.mouse.y<=i+26||d.modelSel===n,c=`#19e6ff`;x.save(),x.strokeStyle=s?c:v(c,.4),x.fillStyle=s?v(c,.16):`rgba(0,0,0,0)`,x.lineWidth=1,x.shadowColor=c,x.shadowBlur=s?12:0,x.beginPath(),x.roundRect(r,i,o,26,13),x.fill(),x.stroke(),x.restore(),x.save(),x.font=`bold 11px Consolas, "Courier New", monospace`,x.textAlign=`center`,x.textBaseline=`middle`,x.letterSpacing=`1px`,x.fillStyle=s?c:v(c,.55),x.fillText(e.title,r+o/2,i+13+1),x.restore(),a.push({x:r,y:i,w:o,h:26}),r+=o+12}),d.modelRects=a;let o=ye(),s=js().map((e,t)=>String(t+1)).join(` / `);B(o?`D-PAD + A, CLICK, OR PRESS ${s}`:`CLICK, OR PRESS ${s}`,d.W/2,i+26+24,12,`rgba(160,200,255,0.7)`,`center`)}function wd(){let e=d.llmPhase;if(e===`idle`)return;let t=d.H*.645,n=d.H*.67,r=d.W/2-170,i=e=>(e/1048576).toFixed(0),a=``,o=0,s=`#19e6ff`;e===`checking`?a=`AI DIRECTOR: CHECKING CACHE`:e===`downloading`?(a=`AI DIRECTOR: DOWNLOADING ${i(d.llmLoaded)} / ${i(d.llmTotal)} MB`,o=d.llmTotal>0?d.llmLoaded/d.llmTotal:0):e===`cached`?(a=`AI DIRECTOR: MODEL CACHED`,o=1):e===`loading`?(a=`AI DIRECTOR: LOADING MODEL ${i(d.llmLoaded)} / ${i(d.llmTotal)} MB`,o=d.llmTotal>0?d.llmLoaded/d.llmTotal:0):e===`prefilling`?(a=`AI DIRECTOR: PREPARING PROMPT${d.llmMessage?`  ·  `+d.llmMessage:``}`,o=1,s=`#ffd24d`):e===`ready`?(a=`AI DIRECTOR: ONLINE`+(d.llmMessage?`  ·  `+d.llmMessage.slice(0,48):``),o=1,s=`#5cff8f`):(a=`AI DIRECTOR OFFLINE — GAME RUNS WITHOUT IT`,o=0,s=`#ff5cf4`),B(`AI DIRECTOR`,d.W/2,t,11,`rgba(160,200,255,0.65)`,`center`),x.fillStyle=`rgba(140,240,255,0.12)`,x.fillRect(r,n,340,6),x.fillStyle=s,x.shadowColor=s,x.shadowBlur=8,x.fillRect(r,n,340*Math.max(0,Math.min(1,o)),6),x.shadowBlur=0;let c=e===`error`?`rgba(255,140,235,0.85)`:e===`ready`?`rgba(92,255,143,0.9)`:`rgba(160,200,255,0.75)`;B(a+(e===`error`&&d.llmMessage?`  ·  `+d.llmMessage.slice(0,40):``),d.W/2,n+22,10,c,`center`)}function Td(){x.fillStyle=`rgba(2,4,12,0.35)`,x.fillRect(0,0,d.W,d.H);let e=.75+.25*Math.sin(d.time*2.2);B(`NEON VOID`,d.W/2,d.H*.28,68,`#19e6ff`,`center`,8+30*e),B(`S U R V I V E   T H E   S W A R M`,d.W/2,d.H*.28+34,15,`rgba(160,200,255,0.8)`,`center`);let t=d.H*.48,n=ye();if(B(n?`MOVE  —  LEFT STICK / WASD`:`MOVE  —  WASD / ARROWS`,d.W/2,t,16,`rgba(210,230,255,0.85)`,`center`),B(n?`AIM & SHOOT  —  RIGHT STICK / MOUSE`:`AIM & SHOOT  —  MOUSE / SPACE`,d.W/2,t+26,16,`rgba(210,230,255,0.85)`,`center`),B(n?`PAUSE  —  START / P / ESC`:`PAUSE  —  P / ESC`,d.W/2,t+52,16,`rgba(210,230,255,0.85)`,`center`),!d.modelChosen)Cd();else{if(wd(),x.globalAlpha=e,xs())B(n?`PRESS A OR CLICK TO START`:`CLICK OR PRESS ENTER TO START`,d.W/2,d.H*.78,20,`#eaf6ff`,`center`,10);else{let e=.55+.45*Math.abs(Math.sin(d.time*2.5));B(`WAITING FOR THE AI DIRECTOR...`,d.W/2,d.H*.78,20,`rgba(255,210,77,${e.toFixed(2)})`,`center`,10)}x.globalAlpha=1}d.high>0&&B(`BEST `+d.high.toLocaleString(),d.W/2,d.H*.78+34,15,`rgba(160,200,255,0.7)`,`center`)}function Ed(){x.fillStyle=`rgba(2,4,12,0.55)`,x.fillRect(0,0,d.W,d.H),B(`GAME OVER`,d.W/2,d.H*.32,58,`#ff2d6f`,`center`,26),B(`SCORE  `+d.score.toLocaleString(),d.W/2,d.H*.32+52,26,`#eaf6ff`,`center`,8),B(`WAVE REACHED  `+d.wave+`   ·   UPGRADES  `+d.upgradeIdx,d.W/2,d.H*.32+84,16,`rgba(160,200,255,0.85)`,`center`),d.newBest?(x.globalAlpha=.7+.3*Math.sin(d.time*5),B(`★ NEW BEST ★`,d.W/2,d.H*.32+118,20,`#ffd24d`,`center`,12),x.globalAlpha=1):B(`BEST  `+d.high.toLocaleString(),d.W/2,d.H*.32+118,16,`rgba(160,200,255,0.7)`,`center`),d.time-d.gameOverAt>.8&&(x.globalAlpha=.7+.3*Math.sin(d.time*4),B(ye()?`PRESS A OR CLICK TO RETRY`:`CLICK OR PRESS ENTER TO RETRY`,d.W/2,d.H*.75,18,`#eaf6ff`,`center`,8),x.globalAlpha=1)}function Dd(){et(),x.fillStyle=`rgba(2,4,12,0.5)`,x.fillRect(0,0,d.W,d.H);let e=bd(),t=e.length;d.bestiaryIndex=g(d.bestiaryIndex,0,Math.max(0,t-1)),B(`PAUSED - THREAT DATABASE`,d.W/2,d.H*.12,28,`#eaf6ff`,`center`,14);let n=e[d.bestiaryIndex];if(!n){_d(null),B(`NOTHING TO SCAN YET`,d.W/2,d.H/2,18,`rgba(160,200,255,0.8)`,`center`),B(`PRESS P OR ESC TO RESUME`,d.W/2,d.H/2+32,14,`rgba(160,200,255,0.7)`,`center`);return}let r=d.W/2,i=d.H*.32,a=58+Math.sin(d.time*2.2)*3;if(x.save(),x.shadowColor=n.color,x.shadowBlur=22,x.strokeStyle=n.color,x.lineWidth=2.5,n.snakeSpec&&Od(n.snakeSpec).length)kd(n,r,i,a);else if(n.sections&&n.sections.length){let e=a/Math.max(1,Er(n.sections)),t=d.time*.9,o=Math.cos(t),s=Math.sin(t),c=[...n.sections].sort((e,t)=>t.depth-e.depth);for(let n of c){let a=r+(n.dx*o-n.dy*s)*e,c=i+(n.dx*s+n.dy*o)*e;x.strokeStyle=n.color,x.shadowColor=n.color,x.fillStyle=v(n.color,.12),Gu(a,c,{...n,r:n.r*e},t+n.rot),x.fill(),x.stroke(),x.fillStyle=`rgba(255,255,255,0.85)`,x.beginPath(),x.arc(a,c,2*e,0,p),x.fill()}}else x.fillStyle=v(n.color,.12),Gu(r,i,{sides:n.sides,r:a/Math.max(1,n.aspect),aspect:n.aspect,aspectSymmetry:n.aspectSymmetry,spikes:n.spikes,vertexScales:n.vertexScales,offset:n.offset},d.time*.9),x.fill(),x.stroke(),x.shadowBlur=0,x.fillStyle=`rgba(255,255,255,0.85)`,x.beginPath(),x.arc(r,i,5,0,p),x.fill();x.restore();let o=n.kind===`ai`?`AI-GENERATED`:`BUILT-IN`,s=n.kind===`ai`?`#ff4dd2`:`rgba(160,200,255,0.6)`,c=(n.enemyClass?n.enemyClass.toUpperCase()+` · `:``)+(n.snake?`SNAKE `+n.snake+` · `:``);B(n.name,d.W/2,d.H*.55,26,n.color,`center`,12),B(c+o,d.W/2,d.H*.55+22,11,s,`center`),x.font=`13px Consolas, "Courier New", monospace`,x.textAlign=`center`,x.textBaseline=`alphabetic`,x.fillStyle=`rgba(210,230,255,0.9)`,Qe(n.description||`No scan data.`,Math.min(560,d.W-120)).forEach((e,t)=>x.fillText(e,d.W/2,d.H*.62+t*19));let l=`HP `+n.maxHp+`  ·  SPEED `+Math.round(n.speed)+`  ·  `+n.points+` PTS`;n.attackCooldown>0&&(l+=`  ·  FIRE `+n.attackCooldown.toFixed(1)+`s @ `+Math.round(n.bulletSpeed)),B(l,d.W/2,d.H*.72,13,`rgba(160,200,255,0.85)`,`center`),B(d.bestiaryIndex+1+` / `+t,d.W/2,d.H*.79,15,`#eaf6ff`,`center`,6);let u=d.W/2-85,f=d.H*.79+14,m=d.mouse.x>=u&&d.mouse.x<=u+170&&d.mouse.y>=f&&d.mouse.y<=f+30;x.save(),x.strokeStyle=m?`#ffffff`:n.color,x.fillStyle=v(n.color,m?.28:.14),x.lineWidth=1.5,x.shadowColor=n.color,x.shadowBlur=m?14:6,x.beginPath(),x.rect(u,f,170,30),x.fill(),x.stroke(),x.restore(),B(`SPAWN  [ENTER`+(ye()?` / A`:``)+`]`,d.W/2,f+20,12,m?`#ffffff`:n.color,`center`),_d({x:u,y:f,w:170,h:30}),B(`W/S OR UP/DOWN TO BROWSE`,d.W/2,d.H*.85,12,`rgba(160,200,255,0.65)`,`center`),B(`P OR ESC TO RESUME`,d.W/2,d.H*.89,12,`rgba(160,200,255,0.65)`,`center`)}function Od(e){return e.pattern.map(e=>Tn(e)).filter(e=>!!e)}function kd(e,t,n,r){let i=e.snakeSpec,a=Od(i),o=Math.max(2,Math.min(120,Math.round(i.length))),s=Math.max(4,e.radius),c=[],l=s,u=0;for(let e=0;e<o;e++){let t=a[e%a.length];u+=(l+t.radius)*Pn,c.push(u),l=t.radius}let f=d.W*.82,m=Math.min(r*.5/s,f/Math.max(1,u)),h=new In,g=Math.min(r*.9,40),_=d.time*1.4,y=u*m,b=t+y/2;for(let e=0;e<=160;e++){let t=e/160,r=b-y*(1-t);h.push(r,n+Math.sin(_+t*6)*g)}let S=e=>h.sample(e);x.save(),x.shadowBlur=0,x.lineCap=`round`;for(let e=0;e<o;e++){let t=S(c[e]*m),n=S((e?c[e-1]:0)*m),r=a[e%a.length];x.strokeStyle=v(r.color,.45),x.lineWidth=Math.max(2,r.radius*m*.5),x.beginPath(),x.moveTo(n.x,n.y),x.lineTo(t.x,t.y),x.stroke()}x.lineWidth=1.6;for(let e=o-1;e>=0;e--){let t=S(c[e]*m),n=a[e%a.length];x.strokeStyle=n.color,x.fillStyle=v(n.color,.14),Gu(t.x,t.y,{sides:n.sides,r:n.radius*m,aspect:n.aspect??1,aspectSymmetry:n.aspectSymmetry??2,spikes:n.spikes??0,vertexScales:n.vertexScales,offset:hr(n)},t.angle),x.fill(),x.stroke()}let C=S(0);x.shadowColor=e.color,x.shadowBlur=18,x.strokeStyle=e.color,x.lineWidth=2.5,x.fillStyle=v(e.color,.12),Gu(C.x,C.y,{sides:e.sides,r:s*m,aspect:e.aspect,aspectSymmetry:e.aspectSymmetry,spikes:e.spikes,vertexScales:e.vertexScales,offset:e.offset},C.angle),x.fill(),x.stroke(),x.shadowBlur=0,x.fillStyle=`rgba(255,255,255,0.85)`,x.beginPath(),x.arc(C.x,C.y,3.5,0,p),x.fill(),x.restore()}var Ad=[`Space`,`Tab`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`],jd=null;function Md(e){let t=bd().length-1;d.bestiaryIndex=Math.min(Math.max(0,d.bestiaryIndex+e),Math.max(0,t))}function Nd(){d.state===`playing`?d.state=`paused`:d.state===`paused`&&(d.state=`playing`)}function Pd(e){let t=js().length;d.modelSel=d.modelSel<0?Math.max(0,js().findIndex(e=>e.id===Ms())):(d.modelSel+e+t)%t}function Fd(){return d.state===`menu`&&xs()}function Id(){return d.state===`gameover`&&d.time-d.gameOverAt>.8}function Ld(e){if(ve(e),ye()&&jd&&d.state!==`debug`){if(d.state===`upgrade`){let e=d.choices.length;if(!e)return;let t=z(`left`)||z(`up`),n=z(`right`)||z(`down`);if(t||n){let t=n?1:-1;d.upgradeSel=d.upgradeSel<0?n?0:e-1:(d.upgradeSel+t+e)%e}z(`a`)&&d.upgradeSel>=0&&(P(),ze(d.upgradeSel))}else z(`start`)?(P(),Nd()):d.state===`paused`?(z(`down`)&&Md(1),z(`up`)&&Md(-1),z(`a`)&&vd()):d.state===`menu`&&!d.modelChosen?(d.modelSel<0&&ye()&&(d.modelSel=Math.max(0,js().findIndex(e=>e.id===Ms()))),(z(`left`)||z(`up`))&&Pd(-1),(z(`right`)||z(`down`))&&Pd(1),z(`a`)&&d.modelSel>=0&&(P(),jd.chooseModel(js()[d.modelSel].id))):z(`a`)&&(P(),(Fd()||Id())&&jd.startGame())}}function Rd(e){jd=e,window.addEventListener(`keydown`,t=>{if(d.state===`menu`&&!d.modelChosen){if(t.code===`Digit1`||t.code===`Digit2`||t.code===`Digit3`){P();let n=js()[Number(t.code.slice(5))-1];n&&e.chooseModel(n.id);return}if(t.code===`ArrowLeft`||t.code===`KeyA`||t.code===`ArrowUp`||t.code===`KeyW`){Pd(-1);return}if(t.code===`ArrowRight`||t.code===`KeyD`||t.code===`ArrowDown`||t.code===`KeyS`){Pd(1);return}if((t.code===`Enter`||t.code===`Space`)&&d.modelSel>=0){P(),e.chooseModel(js()[d.modelSel].id);return}}if(d.keys[t.code]=!0,Ad.includes(t.code)&&t.preventDefault(),P(),t.code===`Backquote`)St();else if(d.state===`debug`)Lt(t);else if(d.state===`upgrade`)t.code===`Digit1`&&ze(0),t.code===`Digit2`&&ze(1),t.code===`Digit3`&&ze(2);else{if((t.code===`KeyP`||t.code===`Escape`)&&Nd(),d.state===`paused`){if(t.code===`ArrowDown`||t.code===`KeyS`){Md(1);return}if(t.code===`ArrowUp`||t.code===`KeyW`){Md(-1);return}if(t.code===`Enter`||t.code===`KeyE`){vd();return}}t.code===`KeyG`&&d.state===`playing`?Al():t.code===`KeyB`&&d.state===`playing`?jl():(t.code===`Enter`||t.code===`Space`)&&(Fd()||Id())&&e.startGame()}}),window.addEventListener(`keyup`,e=>{d.keys[e.code]=!1}),window.addEventListener(`mousemove`,e=>{e.target?.closest?.(`#llm-panel, #llm-toggle`)||(d.mouse.x=e.clientX,d.mouse.y=e.clientY,Ce(),d.upgradeSel=-1)}),window.addEventListener(`mousedown`,t=>{if(d.state===`menu`&&!d.modelChosen){if(t.target?.closest?.(`#llm-panel, #llm-toggle`))return;P();let n=d.modelRects.findIndex(e=>t.clientX>=e.x&&t.clientX<=e.x+e.w&&t.clientY>=e.y&&t.clientY<=e.y+e.h);n>=0&&e.chooseModel(js()[n].id)}else{if(d.state===`paused`&&gd){let e=gd;if(t.clientX>=e.x&&t.clientX<=e.x+e.w&&t.clientY>=e.y&&t.clientY<=e.y+e.h){vd();return}}if(!t.target?.closest?.(`#llm-panel, #llm-toggle`)){if(P(),d.state===`upgrade`)for(let e=0;e<d.cardRects.length;e++){let t=d.cardRects[e];if(t&&d.mouse.x>=t.x&&d.mouse.x<=t.x+t.w&&d.mouse.y>=t.y&&d.mouse.y<=t.y+t.h){ze(e);return}}else(Fd()||Id())&&e.startGame(),d.mouse.down=!0}}}),window.addEventListener(`mouseup`,()=>{d.mouse.down=!1}),window.addEventListener(`wheel`,e=>{d.state===`debug`?Rt(e.deltaY):d.state===`paused`&&(e.deltaY>0?Md(1):e.deltaY<0&&Md(-1))}),window.addEventListener(`blur`,()=>{d.state===`playing`&&(d.state=`paused`),d.mouse.down=!1;for(let e in d.keys)d.keys[e]=!1}),document.addEventListener(`contextmenu`,e=>e.preventDefault())}var zd=null,Bd=!1;function Vd(e){d.llmLoaded=e.loaded,d.llmTotal=e.total,e.phase===`ready`?Bd?(d.llmPhase=`ready`,d.llmMessage=_s().label):(Bd=!0,d.llmPhase=`prefilling`,d.llmMessage=_s().label,Xl().then(()=>{d.llmPhase=`ready`,d.llmMessage=_s().label,V(!0,`director ready (${_s().label})`)},()=>{d.llmPhase=`error`,d.llmMessage=`prompt prefill failed`})):(d.llmPhase=e.phase,d.llmMessage=e.message??``)}function Hd(){if(zd&&zd.phase!==`error`){Vd(zd);return}zd={phase:`checking`,loaded:0,total:0},Vd(zd);let e=e=>{zd=e,Vd(e),e.phase===`ready`&&V(!0,`on-device model ready`)};Ic(async()=>{let{ensureLlm:e}=await import(`./llm-CRfRDJtf.js`);return{ensureLlm:e}},[],import.meta.url).then(({ensureLlm:t})=>t(e)).catch(t=>{zd?.phase!==`error`&&e({phase:`error`,loaded:0,total:0,message:String(t)}),V(!1,`model load failed: `+String(t).slice(0,120))})}function Ud(e){for(w(e),ho(e),vo(e),yo(e),bo(),Pa(e,!0),Ba(e),Va(e),Ha(e),Ya(e),Qa(e),xo(e),Eu(e),So(e),Co(e),wo(e),d.chainCd=Math.max(0,d.chainCd-e),d.combo>0&&(d.comboTimer-=e,d.comboTimer<=0&&(d.combo=0,d.multiplier=1)),d.shake*=Math.exp(-5.5*e),d.shake<.05&&(d.shake=0),d.redFlash=Math.max(0,d.redFlash-e*1.2),d.reticleKick=Math.max(0,d.reticleKick-e*30),d.waveBanner&&(d.waveBanner.life-=e,d.waveBanner.life<=0&&(d.waveBanner=null)),d.bullets=d.bullets.filter(e=>!e.dead),d.eBullets=d.eBullets.filter(e=>!e.dead),d.turretBullets=d.turretBullets.filter(e=>!e.dead),d.enemies=d.enemies.filter(e=>!e.dead),d.powerups=d.powerups.filter(e=>!e.dead);d.score>=Oe();)d.upgradeIdx++,Ae()>0?d.pendingUnlocks++:d.score+=1e3}function Wd(e){d.laserActive=!1,w(e),So(e),Co(e),wo(e),d.shake*=Math.exp(-5.5*e),d.shake<.05&&(d.shake=0),d.redFlash=Math.max(0,d.redFlash-e*1.2),d.waveBanner&&(d.waveBanner.life-=e,d.waveBanner.life<=0&&(d.waveBanner=null))}function Gd(e){d.laserActive=!1,w(e),vo(e),yo(e),Pa(e,!1),So(e),Co(e),wo(e),d.shake*=Math.exp(-5.5*e),d.shake<.05&&(d.shake=0),d.redFlash=Math.max(0,d.redFlash-e*1.2),d.waveBanner&&(d.waveBanner.life-=e,d.waveBanner.life<=0&&(d.waveBanner=null)),d.bullets=d.bullets.filter(e=>!e.dead),d.eBullets=d.eBullets.filter(e=>!e.dead),d.turretBullets=d.turretBullets.filter(e=>!e.dead),d.enemies=d.enemies.filter(e=>!e.dead)}function Kd(){Sa(),d.score=0,d.newBest=!1,d.combo=0,d.comboTimer=0,d.multiplier=1,d.enemies=[],d.bullets=[],d.eBullets=[],d.particles=[],d.powerups=[],d.floaters=[],d.missiles=[],d.turretBullets=[],d.novas=[],d.lightningFx=[],d.owned={},d.upgradeIdx=0,d.choices=[],d.cardRects=[],d.upgradeSel=-1,d.turretAngle=0,d.turretFire=[],d.turretAim=[],d.orbAngle=0,Ka(),fo(),d.chainCd=0,d.novaTimer=0,d.pdTimer=0,d.regenTimer=0,d.overdrive=0,d.dashCd=0,d.secondWindUsed=!1,d.pendingUnlocks=0,d.laserActive=!1,d.laserTick=0,d.wave=0,d.spawnQueue=[],d.wavePhase=`break`,d.breakTimer=1.1,d.waveBanner=null,d.shake=0,d.redFlash=0,tn(),ol(),d.player=u(d.W,d.H),d.state=`playing`}function qd(){D(),x.save(),d.shake>.2&&x.translate(m(-d.shake,d.shake),m(-d.shake,d.shake)),Qu(),sd(),pd(),fd(),id(),ad(),ld(),od(),cd(),ud(),md(),dd(),hd(),x.restore(),d.state===`playing`&&d.player.alive&&d.player.hp===1&&(x.fillStyle=`rgba(255,45,80,${.05+.05*Math.sin(d.time*7)})`,x.fillRect(0,0,d.W,d.H)),(d.state===`playing`||d.state===`upgrade`)&&(et(),tt()),d.state===`paused`&&Dd(),d.state===`debug`&&zt(),d.state===`menu`&&Td(),d.state===`gameover`&&Ed(),d.state===`upgrade`&&Sd(),d.redFlash>0&&(x.fillStyle=`rgba(255,40,60,${d.redFlash*.5})`,x.fillRect(0,0,d.W,d.H)),nt()}var Jd=performance.now();function Yd(e){let t=Math.min((e-Jd)/1e3,.033);Jd=e,d.time+=t,Ld(t),d.state===`playing`?Ud(t):d.state===`paused`||d.state===`upgrade`||d.state===`debug`?Wd(t):Gd(t),qd(),requestAnimationFrame(Yd)}function Xd(e){d.modelChosen||(d.modelChosen=!0,bs(e),V(null,`director model chosen: ${e}`),Hd())}function Zd(){d.modelSel=ye()?js().findIndex(e=>e.id===Ms()):-1,Rd({startGame:Kd,chooseModel:Xd}),requestAnimationFrame(Yd)}var Qd=c(o(((e,t)=>{function n(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{let r=e[t],i=typeof r;i!==`object`&&i!==`function`||Object.isFrozen(r)||n(r)}),e}var r=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function i(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function a(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}var o=`</span>`,s=e=>!!e.scope,c=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`},l=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=i(e)}openNode(e){if(!s(e))return;let t=c(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){s(e)&&(this.buffer+=o)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}},u=(e={})=>{let t={children:[]};return Object.assign(t,e),t},d=class e{constructor(){this.rootNode=u(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=u({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},f=class extends d{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new l(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function p(e){return e?typeof e==`string`?e:e.source:null}function m(e){return _(`(?=`,e,`)`)}function h(e){return _(`(?:`,e,`)*`)}function g(e){return _(`(?:`,e,`)?`)}function _(...e){return e.map(e=>p(e)).join(``)}function v(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function y(...e){return`(`+(v(e).capture?``:`?:`)+e.map(e=>p(e)).join(`|`)+`)`}function b(e){return RegExp(e.toString()+`|`).exec(``).length-1}function x(e,t){let n=e&&e.exec(t);return n&&n.index===0}var S=new RegExp(y(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function C(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=p(e),i=``;for(;r.length>0;){let e=S.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],(e[0]===`(`||/^\(\?[<']/.test(e[0]))&&n++)}return i}).map(e=>`(${e})`).join(t)}var ee=/\b\B/,w=`[a-zA-Z]\\w*`,T=`[a-zA-Z_]\\w*`,E=`\\b\\d+(\\.\\d+)?`,te=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,D=`\\b(0b[01]+)`,O=`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,k=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=_(t,/.*\b/,e.binary,/\b.*/)),a({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},A={begin:`\\\\[\\s\\S]`,relevance:0},j={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[A]},M={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[A]},N={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},P=function(e,t,n={}){let r=a({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let i=y(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:_(/[ ]+/,`(`,i,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},F=P(`//`,`$`),ne=P(`/\\*`,`\\*/`),I=P(`#`,`$`),L=Object.freeze({__proto__:null,APOS_STRING_MODE:j,BACKSLASH_ESCAPE:A,BINARY_NUMBER_MODE:{scope:`number`,begin:D,relevance:0},BINARY_NUMBER_RE:D,COMMENT:P,C_BLOCK_COMMENT_MODE:ne,C_LINE_COMMENT_MODE:F,C_NUMBER_MODE:{scope:`number`,begin:te,relevance:0},C_NUMBER_RE:te,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:I,IDENT_RE:w,MATCH_NOTHING_RE:ee,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:E,relevance:0},NUMBER_RE:E,PHRASAL_WORDS_MODE:N,QUOTE_STRING_MODE:M,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[A,{begin:/\[/,end:/\]/,relevance:0,contains:[A]}]},RE_STARTERS_RE:O,SHEBANG:k,TITLE_MODE:{scope:`title`,begin:w,relevance:0},UNDERSCORE_IDENT_RE:T,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:T,relevance:0}});function re(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function ie(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function ae(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=re,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function oe(e,t){Array.isArray(e.illegal)&&(e.illegal=y(...e.illegal))}function se(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function ce(e,t){e.relevance===void 0&&(e.relevance=1)}var R=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=_(n.beforeMatch,m(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},le=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`],ue=`keyword`;function de(e,t,n=ue){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,de(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,fe(n[0],n[1])]})}}function fe(e,t){return t?Number(t):+!pe(e)}function pe(e){return le.includes(e.toLowerCase())}var me={},he=e=>{console.error(e)},ge=(e,...t)=>{console.log(`WARN: ${e}`,...t)},_e=(e,t)=>{me[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),me[`${e}/${t}`]=!0)},ve=Error();function ye(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=b(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function be(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw he(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),ve;if(typeof e.beginScope!=`object`||e.beginScope===null)throw he(`beginScope must be object`),ve;ye(e,e.begin,{key:`beginScope`}),e.begin=C(e.begin,{joinWith:``})}}function xe(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw he(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),ve;if(typeof e.endScope!=`object`||e.endScope===null)throw he(`endScope must be object`),ve;ye(e,e.end,{key:`endScope`}),e.end=C(e.end,{joinWith:``})}}function Se(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function Ce(e){Se(e),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),be(e),xe(e)}function z(e){function t(t,n){return new RegExp(p(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=b(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(C(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function i(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function o(n,r){let a=n;if(n.isCompiled)return a;[ie,se,Ce,R].forEach(e=>e(n,r)),e.compilerExtensions.forEach(e=>e(n,r)),n.__beforeBegin=null,[ae,oe,ce].forEach(e=>e(n,r)),n.isCompiled=!0;let s=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),s=n.keywords.$pattern,delete n.keywords.$pattern),s||=/\w+/,n.keywords&&=de(n.keywords,e.case_insensitive),a.keywordPatternRe=t(s,!0),r&&(n.begin||=/\B|\b/,a.beginRe=t(a.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(a.endRe=t(a.end)),a.terminatorEnd=p(a.end)||``,n.endsWithParent&&r.terminatorEnd&&(a.terminatorEnd+=(n.end?`|`:``)+r.terminatorEnd)),n.illegal&&(a.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return Te(e===`self`?n:e)})),n.contains.forEach(function(e){o(e,a)}),n.starts&&o(n.starts,r),a.matcher=i(a),a}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=a(e.classNameAliases||{}),o(e)}function we(e){return e?e.endsWithParent||we(e.starts):!1}function Te(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return a(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:we(e)?a(e,{starts:e.starts?a(e.starts):null}):Object.isFrozen(e)?a(e):e}var Ee=`11.12.0`,De=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}},Oe=i,ke=a,Ae=Symbol(`nomatch`),je=7,Me=function(e){let t=Object.create(null),i=Object.create(null),a=[],o=!0,s=`Could not find the language '{}', did you forget to load/include a language module?`,c={disableAutodetect:!0,name:`Plain text`,contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:f};function u(e){return l.noHighlightRe.test(e)}function d(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=l.languageDetectRe.exec(t);if(n){let t=j(n[1]);return t||(ge(s.replace(`{}`,n[1])),ge(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>u(e)||j(e))}function p(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(_e(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),_e(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};I(`before:highlight`,a);let o=a.result?a.result:v(a.language,a.code,n);return o.code=a.code,I(`after:highlight`,o),o}function v(e,n,i,a){let c=Object.create(null);function u(e,t){return e.keywords[t]}function d(){if(!O.keywords){A.addText(M);return}let e=0;O.keywordPatternRe.lastIndex=0;let t=O.keywordPatternRe.exec(M),n=``;for(;t;){n+=M.substring(e,t.index);let r=E.case_insensitive?t[0].toLowerCase():t[0],i=u(O,r);if(i){let[e,a]=i;if(A.addText(n),n=``,c[r]=(c[r]||0)+1,c[r]<=je&&(N+=a),e.startsWith(`_`))n+=t[0];else{let n=E.classNameAliases[e]||e;m(t[0],n)}}else n+=t[0];e=O.keywordPatternRe.lastIndex,t=O.keywordPatternRe.exec(M)}n+=M.substring(e),A.addText(n)}function f(){if(M===``)return;let e=null;if(typeof O.subLanguage==`string`){if(!t[O.subLanguage]){A.addText(M);return}e=v(O.subLanguage,M,!0,k[O.subLanguage]),k[O.subLanguage]=e._top}else e=S(M,O.subLanguage.length?O.subLanguage:null);O.relevance>0&&(N+=e.relevance),A.__addSublanguage(e._emitter,e.language)}function p(){O.subLanguage==null?d():f(),M=``}function m(e,t){e!==``&&(A.startScope(t),A.addText(e),A.endScope())}function h(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=E.classNameAliases[e[n]]||e[n],i=t[n];r?m(i,r):(M=i,d(),M=``),n++}}function g(e,t){return e.scope&&typeof e.scope==`string`&&A.openNode(E.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(m(M,E.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),M=``):e.beginScope._multi&&(h(e.beginScope,t),M=``)),O=Object.create(e,{parent:{value:O}}),O}function _(e,t,n){let i=x(e.endRe,n);if(i){if(e[`on:end`]){let n=new r(e);e[`on:end`](t,n),n.isMatchIgnored&&(i=!1)}if(i){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return _(e.parent,t,n)}function y(e){return O.matcher.regexIndex===0?(M+=e[0],1):(ne=!0,0)}function b(e){let t=e[0],n=e.rule,i=new r(n),a=[n.__beforeBegin,n[`on:begin`]];for(let n of a)if(n&&(n(e,i),i.isMatchIgnored))return y(t);return n.skip?M+=t:(n.excludeBegin&&(M+=t),p(),!n.returnBegin&&!n.excludeBegin&&(M=t)),g(n,e),n.returnBegin?0:t.length}function C(e){let t=e[0],r=n.substring(e.index),i=_(O,e,r);if(!i)return Ae;let a=O;O.endScope&&O.endScope._wrap?(p(),m(t,O.endScope._wrap)):O.endScope&&O.endScope._multi?(p(),h(O.endScope,e)):a.skip?M+=t:(a.returnEnd||a.excludeEnd||(M+=t),p(),a.excludeEnd&&(M=t));do O.scope&&A.closeNode(),!O.skip&&!O.subLanguage&&(N+=O.relevance),O=O.parent;while(O!==i.parent);return i.starts&&g(i.starts,e),a.returnEnd?0:t.length}function ee(){let e=[];for(let t=O;t!==E;t=t.parent)t.scope&&e.unshift(t.scope);e.forEach(e=>A.openNode(e))}let w={};function T(t,r){let a=r&&r[0];if(M+=t,a==null)return p(),0;if(w.type===`begin`&&r.type===`end`&&w.index===r.index&&a===``){if(M+=n.slice(r.index,r.index+1),!o){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=w.rule,t}return 1}if(w=r,r.type===`begin`)return b(r);if(r.type===`illegal`&&!i){let e=Error(`Illegal lexeme "`+a+`" for mode "`+(O.scope||`<unnamed>`)+`"`);throw e.mode=O,e}if(r.type===`end`){let e=C(r);if(e!==Ae)return e}if(r.type===`illegal`&&a===``)return r.index===n.length||(M+=`
`),1;if(F>1e5&&F>r.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return M+=a,a.length}let E=j(e);if(!E)throw he(s.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let te=z(E),D=``,O=a||te,k={},A=new l.__emitter(l);ee();let M=``,N=0,P=0,F=0,ne=!1;try{if(E.__emitTokens)E.__emitTokens(n,A);else{for(O.matcher.considerAll();;){F++,ne?ne=!1:O.matcher.considerAll(),O.matcher.lastIndex=P;let e=O.matcher.exec(n);if(!e)break;let t=T(n.substring(P,e.index),e);P=e.index+t}T(n.substring(P))}return A.finalize(),D=A.toHTML(),{language:e,value:D,relevance:N,illegal:!1,_emitter:A,_top:O}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:Oe(n),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:P,context:n.slice(P-100,P+100),mode:t.mode,resultSoFar:D},_emitter:A};if(o)return{language:e,value:Oe(n),illegal:!1,relevance:0,errorRaised:t,_emitter:A,_top:O};throw t}}function b(e){let t={value:Oe(e),illegal:!1,relevance:0,_top:c,_emitter:new l.__emitter(l)};return t._emitter.addText(e),t}function S(e,n){n=n||l.languages||Object.keys(t);let r=b(e),i=n.filter(j).filter(N).map(t=>v(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(j(e.language).supersetOf===t.language)return 1;if(j(t.language).supersetOf===e.language)return-1}return 0}),s=a;return s.secondBest=o,s}function C(e,t,n){let r=t&&i[t]||n;e.classList.add(`hljs`),e.classList.add(`language-${r}`)}function ee(e){let t=null,n=d(e);if(u(n))return;if(I(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(l.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),l.throwUnescapedHTML))throw new De(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let r=t.textContent,i=n?p(r,{language:n,ignoreIllegals:!0}):S(r);e.innerHTML=i.value,e.dataset.highlighted=`yes`,C(e,n,i.language),e.result={language:i.language,re:i.relevance,relevance:i.relevance},i.secondBest&&(e.secondBest={language:i.secondBest.language,relevance:i.secondBest.relevance}),I(`after:highlightElement`,{el:e,result:i,text:r})}function w(e){l=ke(l,e)}let T=()=>{D(),_e(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)};function E(){D(),_e(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)}let te=!1;function D(){function e(){D()}document.readyState===`loading`?(te||window.addEventListener(`DOMContentLoaded`,e,!1),te=!0):document.querySelectorAll(l.cssSelector).forEach(ee)}function O(n,r){let i=null;try{i=r(e)}catch(e){if(he(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),o)he(e);else throw e;i=c}i.name||(i.name=n),t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&M(i.aliases,{languageName:n})}function k(e){delete t[e];for(let t of Object.keys(i))i[t]===e&&delete i[t]}function A(){return Object.keys(t)}function j(e){return e=(e||``).toLowerCase(),t[e]||t[i[e]]}function M(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{i[e.toLowerCase()]=t})}function N(e){let t=j(e);return t&&!t.disableAutodetect}function P(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function F(e){P(e),a.push(e)}function ne(e){let t=a.indexOf(e);t!==-1&&a.splice(t,1)}function I(e,t){let n=e;a.forEach(function(e){e[n]&&e[n](t)})}function re(e){return _e(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),_e(`10.7.0`,`Please use highlightElement now.`),ee(e)}Object.assign(e,{highlight:p,highlightAuto:S,highlightAll:D,highlightElement:ee,highlightBlock:re,configure:w,initHighlighting:T,initHighlightingOnLoad:E,registerLanguage:O,unregisterLanguage:k,listLanguages:A,getLanguage:j,registerAliases:M,autoDetection:N,inherit:ke,addPlugin:F,removePlugin:ne}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=Ee,e.regex={concat:_,lookahead:m,either:y,optional:g,anyNumberOfTimes:h};for(let e in L)typeof L[e]==`object`&&n(L[e]);return Object.assign(e,L),e},Ne=Me({});Ne.newInstance=()=>Me({}),t.exports=Ne,Ne.HighlightJS=Ne,Ne.default=Ne}))()).default,$d=`[A-Za-z$_][0-9A-Za-z$_]*`,ef=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),tf=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],nf=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),rf=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],af=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],of=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`self`,`global`],sf=[].concat(af,nf,rf);function cf(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=$d,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:$d,keyword:ef,literal:tf,built_in:sf,"variable.language":of},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},S={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},C={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...nf,...rf]}},ee={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},w={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},T={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function E(e){return t.concat(`(?!`,e.join(`|`),`)`)}let te={match:t.concat(/\b/,E([...af,`super`,`import`,`await`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},D={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},O={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},k=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,A={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(k)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:C},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),ee,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,C,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},A,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:k,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},w,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},D,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},te,T,S,O,{match:/\$[(.]/}]}}var lf=null,uf=null,df=null,ff=!1,pf=null;Qd.registerLanguage(`javascript`,cf);var mf=250;function hf(e,t,n){let r=e.scrollHeight-e.scrollTop-e.clientHeight<60;for(e.appendChild(t);e.childElementCount>mf;)e.firstElementChild?.remove();(n||r)&&(e.scrollTop=e.scrollHeight)}function gf(){return uf||=document.getElementById(`llm-panel-stream`),uf}function _f(e,t){let n=gf();if(!n)return;let r=document.createElement(`div`);r.className=e;let i=document.createElement(`span`);i.className=`time`,i.textContent=new Date().toLocaleTimeString([],{hour12:!1}),r.appendChild(i),r.appendChild(document.createTextNode(t)),hf(n,r,!1)}var vf=new Map;function yf(e,t){let n=e=>typeof t[e]==`string`?t[e]:``;return e===`design_enemy`?`Design `+(n(`name`)||`enemy`):e===`set_theme`?`Theme: `+(n(`title`)||`?`):e}function bf(e){let t=gf();if(!t)return;let n=yf(e.name,e.arguments);if(e.status===`started`){let r=document.createElement(`div`);r.className=`chip-row`;let i=document.createElement(`span`);i.className=`chip chip-running`,i.textContent=n+` …`,r.appendChild(i),hf(t,r,!0),vf.set(e.id,i);return}let r=vf.get(e.id);r&&(vf.delete(e.id),r.classList.remove(`chip-running`),e.status===`completed`?(r.classList.add(`chip-ok`),r.textContent=`✓ `+n):(r.classList.add(`chip-err`),r.textContent=`✗ `+n),t.scrollTop=t.scrollHeight,e.status===`completed`&&xf.has(e.name)&&Sf())}var xf=new Set([`design_enemy`]);function Sf(){ff&&Cf()}function Cf(){let e=df;if(!e)return;let t=e.querySelector(`.file-view`),n=t&&pf?t.scrollTop:0;e.textContent=``;let r=ds(),i=document.createElement(`div`);i.className=`file-list`;let a=r.findIndex(e=>e.path===pf);a<0&&(a=0),r.forEach((e,t)=>{let n=document.createElement(`div`);n.className=`file-row`+(t===a?` active`:``),n.textContent=e.path;let r=document.createElement(`span`);r.className=`bytes`,r.textContent=e.bytes+`b`,n.appendChild(r),n.addEventListener(`click`,()=>{pf=e.path,Cf()}),i.appendChild(n)}),e.appendChild(i);let o=document.createElement(`div`);o.className=`file-view`;let s=r[a],c=s?.path===pf;if(s){pf=s.path;let e=document.createElement(`div`);e.className=`file-head`,e.textContent=s.path;let t=document.createElement(`pre`);t.className=`file-src`;let n=us(s.path);if(n===null)t.textContent=`(file no longer exists)`;else{let e;try{e=Qd.highlight(n,{language:`javascript`}).value}catch{e=n.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`)}t.innerHTML=e}o.appendChild(e),o.appendChild(t)}else o.textContent=`(no files)`;e.appendChild(o),c&&(o.scrollTop=n),i.children[a]?.scrollIntoView({block:`nearest`})}function wf(e){let t=ds();t.length&&(pf=t[g(Math.max(0,t.findIndex(e=>e.path===pf))+e,0,t.length-1)].path,Cf())}function Tf(e){ff=e===`files`,lf?.classList.toggle(`files-mode`,ff);for(let t of lf?.querySelectorAll(`.ptab`)??[])t.classList.toggle(`active`,t.dataset.tab===e);ff&&Cf()}function Ef(){lf=document.getElementById(`llm-panel`),uf=document.getElementById(`llm-panel-stream`),df=document.getElementById(`llm-panel-files`);let e=document.getElementById(`llm-toggle`);if(!lf||!uf||!df||!e)return;let t=document.getElementById(`llm-auto-toggle`),n=()=>{if(!t)return;let e=Pl();t.textContent=`AUTO: `+(e?`ON`:`OFF`),t.classList.toggle(`off`,!e)};n();let r=document.getElementById(`llm-think-toggle`),i=()=>{r&&(r.textContent=`THINK: `+ks(),r.classList.toggle(`off`,/OFF/.test(ks())))};i(),Es(i),r?.addEventListener(`click`,Ds);let a=document.getElementById(`llm-backend-toggle`),o=()=>{a&&(a.textContent=`MODEL: `+_s().id.toUpperCase())};o(),ys(()=>{o(),i()}),a?.addEventListener(`click`,()=>{bs(_s().id===`e4b`?`26b`:`e4b`),d.modelChosen&&(V(null,`director model: on-device ${_s().label} (applies on reload)`),d.state===`menu`&&location.reload())}),t?.addEventListener(`click`,()=>{Nl(!Pl()),n(),V(null,`auto director `+(Pl()?`enabled`:`disabled`))});let s=document.getElementById(`llm-ask`);s?.addEventListener(`keydown`,e=>{if(e.stopPropagation(),e.key===`Enter`){let e=s.value.trim();if(!e)return;s.value=``,V(null,`player request: ${e}`),ml(e),s.blur()}else e.key===`Escape`&&s.blur()}),e.addEventListener(`click`,()=>{let e=lf.classList.toggle(`open`);document.body.classList.toggle(`panel-open`,e),window.dispatchEvent(new Event(`resize`))});for(let e of lf.querySelectorAll(`.ptab`))e.addEventListener(`click`,()=>Tf(e.dataset.tab===`files`?`files`:`log`));window.addEventListener(`keydown`,e=>{!ff||!lf?.classList.contains(`open`)||e.target instanceof HTMLElement&&e.target.tagName===`INPUT`||(e.key===`ArrowDown`?(e.preventDefault(),e.stopImmediatePropagation(),wf(1)):e.key===`ArrowUp`&&(e.preventDefault(),e.stopImmediatePropagation(),wf(-1)))},!0),pt(e=>{e.quiet||(e.msg.startsWith(`thought: `)?_f(`thought`,`💭 `+e.msg.slice(9)):e.ok===!0?_f(`ok`,`✓ `+e.msg):e.ok===!1?_f(`err`,`✗ `+e.msg):_f(`neutral`,`· `+e.msg))}),ht(e=>{_f(`def`,`✎ wrote ${e.name}${e.description?` — "`+e.description+`"`:``}`),Sf()}),bt(bf);let c=new Map;_t((e,t,n)=>{let r=gf();if(!r)return;if(e===`begin`){let e=document.createElement(`div`);e.className=`gen`;let t=document.createElement(`div`);t.className=`genhead`,t.textContent=n>0||c.size>0?`— generating [slot ${n+1}] —`:`— generating —`;let i=document.createElement(`div`);i.className=`pthought`;let a=document.createElement(`div`);a.className=`pbody`;let o=document.createTextNode(``);a.appendChild(o),e.appendChild(t),e.appendChild(i),e.appendChild(a),hf(r,e,!0),c.set(n,{text:o,thought:i,buf:``});return}let i=c.get(n);i&&(e===`thought`?(i.buf+=t,i.thought.textContent=`💭 `+i.buf):e===`chunk`?i.text.textContent+=t:e===`end`&&c.delete(n),r.scrollTop=r.scrollHeight)})}Ef(),Zd(),new URLSearchParams(window.location.search).has(`llm`)&&Ic(async()=>{let{ensureLlm:e,createLlmConversation:t,messageText:n}=await import(`./llm-CRfRDJtf.js`);return{ensureLlm:e,createLlmConversation:t,messageText:n}},[],import.meta.url).then(async({ensureLlm:e,createLlmConversation:t,messageText:n})=>{await e(e=>{let t=e=>Math.round(e/1048576),n=e.total?` / ${t(e.total)} MB`:``;console.log(`[llm] ${e.phase}: ${t(e.loaded)} MB${n}`)});let r=await(await t({})).sendMessage(`Reply with exactly: NEON VOID ONLINE`);console.log(`[llm] smoke test →`,n(r))}).catch(e=>console.error(`[llm] failed:`,e));export{_s as t};