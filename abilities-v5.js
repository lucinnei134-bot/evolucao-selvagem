/* EVOLUÇÃO SELVAGEM — SISTEMA DE HABILIDADES 5.0
   Núcleo modular inicial: registro completo da fauna + quatro protótipos funcionais.
   A versão publicada não é alterada; este arquivo é carregado somente na branch 5.0.
*/
(()=>{
 'use strict';

 const coreReady=Array.isArray(S)&&Array.isArray(A)&&typeof use==='function'&&typeof step==='function'&&typeof drawOver==='function'&&typeof die==='function'&&typeof bio==='function'&&typeof rad==='function'&&typeof mhp==='function';
 if(!coreReady){console.error('[Habilidades 5.0] O motor principal ainda não está pronto.');return}

 const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
 const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y);
 const angleDiff=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
 const TAU=Math.PI*2;

 // Catálogo individual: os 52 animais recebem ID, papel, descrição e tipo próprios.
 // "adapter" preserva a habilidade 4.x até a mecânica individual ser migrada.
 const rows=[
  ['Rato','mouse_false_trail','decoy','Finta de Toca','Deixa um rastro falso para confundir perseguidores.'],
  ['Coelho','rabbit_burrow','burrow','Escavação','Cava uma toca temporária e desaparece dentro dela.'],
  ['Porco-espinho','porcupine_quill_field','zone','Campo de Espinhos','Ergue os espinhos e cria uma área defensiva.'],
  ['Cervo','deer_escape_leap','mobility','Salto de Fuga','Salta para escapar de ataques e obstáculos.'],
  ['Alce','moose_antler_sweep','area','Varredura de Galhada','Executa uma varredura frontal com a galhada.'],
  ['Anta','tapir_mud_cloud','zone','Nuvem de Lama','Levanta lama que dificulta a aproximação.'],
  ['Bisão-europeu','bison_ram','charge','Aríete','Avança e empurra animais atingidos.'],
  ['Gaur','gaur_territorial_stomp','area','Pisoteio Territorial','Produz uma onda de impacto ao redor do corpo.'],
  ['Raposa','fox_false_trail','decoy','Rastro Falso','Cria uma isca visual para desviar perseguidores.'],
  ['Onça','jaguar_ambush_pounce','grab','Bote de Emboscada','Salta sobre a presa e tenta segurá-la.'],
  ['Lemingue','lemming_snow_tunnel','burrow','Túnel Polar','Abre um esconderijo temporário na neve.'],
  ['Lebre-da-neve','snowhare_zigzag','mobility','Zigue-zague Polar','Realiza uma sequência curta de esquivas.'],
  ['Raposa-do-ártico','arctic_fox_whiteout','camouflage','Mimetismo Branco','Reduz a percepção dos adversários.'],
  ['Lobo-ártico','arctic_wolf_howl','support','Uivo Boreal','Coordena e fortalece aliados próximos.'],
  ['Urso-polar','polar_bear_ice_paw','area','Patada Quebra-gelo','Golpeia o solo e desequilibra rivais próximos.'],
  ['Glutão','wolverine_tenacity','counter','Fúria Tenaz','Resiste ao impacto e contra-ataca.'],
  ['Boi-almiscarado','muskox_horn_wall','defense','Muralha de Chifres','Prepara uma defesa frontal que repele ameaças.'],
  ['Tigre-siberiano','siberian_tiger_snow_pounce','ambush','Bote na Neve','Oculta a aproximação e desfere um bote.'],
  ['Lobo','wolf_pack_cerco','support','Cerco da Matilha','Coordena aliados para cercar uma presa.'],
  ['Urso-pardo','brown_bear_heavy_paw','area','Patada de Impacto','Aplica um golpe pesado com atordoamento.'],
  ['Sapo','frog_harpoon_tongue','projectile_grab','Língua-Arpão','Projeta a língua para puxar alvos menores.'],
  ['Cobra','snake_venom_spit','projectile','Jato de Veneno','Dispara veneno e pode contaminar o terreno.'],
  ['Tartaruga-mordedora','snapping_turtle_shell','defense','Casco Fortaleza','Recolhe-se e prepara um contra-ataque.'],
  ['Jacaré','alligator_submerged_ambush','ambush','Emboscada Submersa','Esconde-se na água e ataca de surpresa.'],
  ['Crocodilo','crocodile_water_drag','drag','Arrasto de Margem','Agarra uma presa e tenta arrastá-la para a água.'],
  ['Sucuri','anaconda_constriction','grab','Constrição','Enrola o corpo no alvo e restringe seus movimentos.'],
  ['Gavial','gharial_precision_lunge','charge','Estocada de Focinho','Ataca em linha reta com alcance preciso.'],
  ['Crocodilo-do-nilo','nile_crocodile_death_roll','grab','Giro Mortal','Prende a presa e executa uma rotação.'],
  ['Urso-negro-asiático','asian_black_bear_climb','terrain','Escalada Defensiva','Usa árvores próximas como rota de fuga.'],
  ['Tigre-de-bengala','bengal_tiger_reeds_ambush','ambush','Bote nos Juncos','Aproveita a vegetação para atacar de surpresa.'],
  ['Rato-canguru','kangaroo_rat_double_leap','mobility','Salto Duplo','Executa dois impulsos em sequência.'],
  ['Escorpião','scorpion_paralytic_sting','projectile','Ferrão Paralisante','Ferroa e aplica um efeito debilitante.'],
  ['Fenec','fennec_sand_dive','burrow','Mergulho na Areia','Some temporariamente sob a areia.'],
  ['Hiena','hyena_disruptive_call','area','Chamado Desestabilizador','Desorganiza e afasta inimigos próximos.'],
  ['Leão','lion_territorial_roar','area','Rugido Territorial','Emite um rugido que provoca medo em área.'],
  ['Caracal','caracal_spring_leap','mobility','Salto de Mola','Salta para alcançar ou evitar um adversário.'],
  ['Lobo-da-arábia','arabian_wolf_tracking_mark','mark','Marcação de Rastro','Marca uma presa para facilitar a perseguição.'],
  ['Guepardo','cheetah_terminal_sprint','mobility','Arrancada Terminal','Acelera intensamente em linha reta.'],
  ['Puma','puma_grappling_pounce','grab','Bote de Agarrão','Salta sobre o alvo e tenta imobilizá-lo.'],
  ['Camundongo','field_mouse_crack_escape','burrow','Fenda Instantânea','Procura uma fenda para escapar rapidamente.'],
  ['Peixinho','minnow_school_turn','support','Virada de Cardume','Muda de direção junto ao cardume.'],
  ['Caranguejo','crab_anchor_pincer','grab','Pinça de Ancoragem','Prende brevemente um adversário com as pinças.'],
  ['Polvo','octopus_ink_cloud','zone','Nuvem de Tinta','Libera tinta para ocultar sua posição.'],
  ['Tubarão','shark_torpedo_bite','charge','Mordida Torpedo','Avança com uma mordida de impacto.'],
  ['Orca','orca_surface_wave','area','Onda de Superfície','Cria uma onda que empurra animais próximos.'],
  ['Barracuda','barracuda_piercing_dash','charge','Flecha Perfurante','Executa uma investida linear veloz.'],
  ['Tubarão-branco','great_white_breaking_bite','attack','Mordida de Ruptura','Concentra força em uma mordida poderosa.'],
  ['Cachalote','sperm_whale_sonar','reveal','Sonar Abissal','Detecta e marca animais próximos.'],
  ['Golfinho','dolphin_coordinated_echo','support','Eco Coordenado','Revela alvos e auxilia aliados.'],
  ['Tartaruga-marinha','sea_turtle_current','environment','Corrente de Nadadeira','Altera temporariamente o fluxo da água ao redor.'],
  ['Elefante africano','african_elephant_seismic_impact','area','Impacto Sísmico','Golpeia o solo e produz uma onda de choque.'],
  ['Mamute ancestral africano','ancestral_mammoth_avalanche','area','Avalanche Ancestral','Libera uma onda de terreno adaptada ao bioma.']
 ];

 const registry=Object.create(null);
 rows.forEach(row=>registry[row[0]]={
  species:row[0],id:row[1],type:row[2],title:row[3],description:row[4],
  implementation:'legacy-adapter',status:'catalogued'
 });

 Object.assign(registry['Coelho'],{implementation:'v5-prototype',kind:'burrow',cooldown:15,prepare:.48,duration:4.2,objectTTL:15,radius:30});
 Object.assign(registry['Cobra'],{implementation:'v5-prototype',kind:'venom-projectile',cooldown:11,projectileSpeed:650,projectileRange:455,projectileLife:.78,projectileRadius:8,zoneRadius:58,zoneTTL:4.8,poisonDuration:2.2});
 Object.assign(registry['Sucuri'],{implementation:'v5-prototype',kind:'constriction',cooldown:15,range:205,cone:1.25,duration:2.65,escapeTime:1.05,tickDamage:4.2,tickInterval:.62});
 Object.assign(registry['Crocodilo'],{implementation:'v5-prototype',kind:'water-drag',cooldown:16,range:215,cone:1.35,duration:2.75,escapeTime:1.1,tickDamage:4.8,tickInterval:.68,waterSearch:245});

 const objectList=[],projectiles=[],zones=[];
 const MAX_OBJECTS=34,MAX_PROJECTILES=28,MAX_ZONES=26;
 let nextId=1, lastUiAt=0;
 const prototypeNames=['Coelho','Cobra','Sucuri','Crocodilo'];
 const visible=(o)=>Math.abs(o.x-cx)<C.width/Math.max(.001,Z)/2+160&&Math.abs(o.y-cy)<C.height/Math.max(.001,Z)/2+160;
 const message=(actor,text,color)=>{
  if(actor!==P)return;
  try{ft(actor,text,color||'#e8e8d2')}catch(_){}
  toast=text;tt=2.5;
 };
 const spawnObject=o=>{
  if(objectList.length>=MAX_OBJECTS)objectList.shift();
  o.id=nextId++;objectList.push(o);return o;
 };
 const spawnZone=o=>{
  if(zones.length>=MAX_ZONES)zones.shift();
  o.id=nextId++;o.hitAt=new Map();zones.push(o);return o;
 };
 const removeProjectile=i=>projectiles.splice(i,1);
 const sameHabitat=(a,b)=>{
  const x=a?.s,y=b?.s;if(!x||!y)return false;
  return x.aq===y.aq||!!x.sw||!!y.sw||!!x.el||!!y.el;
 };
 const canTarget=(attacker,target,allowDeadAttacker=false)=>{
  if(!attacker||!target||attacker===target||(!allowDeadAttacker&&attacker.dead)||target.dead||target.hid||target.submerged)return false;
  if(!attacker.s||!target.s||attacker.s.n===target.s.n)return false;
  if(target.ef?.inv>0||!sameHabitat(attacker,target))return false;
  const rules=window.EvolucaoSelvagemThreatLogic410;
  if(rules&&typeof rules.canAttack==='function'){
   try{return !!rules.canAttack(attacker,target)}catch(_){}
  }
  return Math.abs((attacker.s.t||0)-(target.s.t||0))<=4;
 };
 const nearestFrontTarget=(actor,range,cone)=>{
  if(actor.bot&&actor.tg&&canTarget(actor,actor.tg)&&dist(actor,actor.tg)<=range+rad(actor)+rad(actor.tg))return actor.tg;
  let best=null,bestScore=Infinity;
  const facing=Number.isFinite(actor.a)?actor.a:actor.ta||0;
  for(const other of A){
   if(!canTarget(actor,other))continue;
   const d=dist(actor,other),limit=range+rad(actor)+rad(other);
   if(d>limit)continue;
   const angle=Math.atan2(other.y-actor.y,other.x-actor.x);
   const delta=Math.abs(angleDiff(angle,facing));
   if(delta>cone)continue;
   const score=d+delta*45;
   if(score<bestScore){best=other;bestScore=score}
  }
  return best;
 };
 const startCooldown=(actor,cfg)=>{
  actor.cd=Math.max(Number(actor.cd)||0,cfg.cooldown||12);
  actor.atk=Math.max(actor.atk||0,.18);
 };
 const animationFx={Coelho:'burrow',Cobra:'snakeStrike',Sucuri:'constrict',Crocodilo:'drag'};
 const animate=(actor,kind,duration,angle)=>{
  const length=duration||.7,facing=Number.isFinite(angle)?angle:actor.a;
  actor.v5Anim={kind,age:0,duration:length,angle:facing};
  const fx=animationFx[actor.s?.n];
  if(fx){actor.b4Anim={age:0,dur:length,dir:facing,fx,seed:((actor.sp||0)*17+(T||0)*13)%97};actor.b4LastSkill=registry[actor.s.n]?.title||kind;}
 };
 const clearActorState=(actor,reason)=>{
  if(!actor)return;
  const state=actor.v5State;
  if(state&&state.target&&state.target.v5GrabbedBy===actor)state.target.v5GrabbedBy=null;
  if(state&&state.kind==='burrow'){
   if(state.hole)state.hole.occupied=false;
   actor.hid=state.priorHidden?1:0;
  }
  actor.v5State=null;
  actor.v5Anim=null;actor.b4Anim=null;
  if(reason==='interrupted'&&actor===P)message(actor,'A habilidade foi interrompida.','#ffd27e');
 };
 const endBurrow=(actor,manual)=>{
  const state=actor?.v5State;if(!state||state.kind!=='burrow')return;
  if(state.hole)state.hole.occupied=false;
  actor.hid=state.priorHidden?1:0;actor.vx=0;actor.vy=0;actor.m=0;actor.v5State=null;
  animate(actor,'burrow-exit',.42,actor.a);
  if(manual)message(actor,'Você saiu da toca.','#d8e9b9');
 };
 const canUse=(actor)=>!!actor&&!actor.dead&&actor.s&&actor.ef&&(actor.ef.stun||0)<=0&&!actor.submerged;
 const targetAngle=(a,b)=>Math.atan2(b.y-a.y,b.x-a.x);
 const waterAt=(x,y)=>window.beta3WaterAt?window.beta3WaterAt(x,y):{level:0,type:'terra'};
 const findWaterPoint=(origin,maxRadius,preferDeep)=>{
  const center=waterAt(origin.x,origin.y);
  if(center.level===2)return{x:origin.x,y:origin.y,level:2};
  let best=null,bestD=Infinity;
  const step=20,max=maxRadius||220;
  for(let r=step;r<=max;r+=step){
   for(let k=0;k<20;k++){
    const a=k*TAU/20,x=origin.x+Math.cos(a)*r,y=origin.y+Math.sin(a)*r,w=waterAt(x,y);
    if(!w.level)continue;
    const score=r+(preferDeep&&w.level===1?350:0);
    if(score<bestD){best={x,y,level:w.level,type:w.type};bestD=score}
   }
   if(best&&bestD<r+step*.5)break;
  }
  return best;
 };
 const createVenomZone=(owner,x,y,radius,ttl)=>{
  return spawnZone({kind:'venom',owner,x,y,r:radius||58,ttl:ttl||4.8,life:ttl||4.8,pulse:.1,color:'#9bd75b'});
 };
 const applyVenom=(owner,target,duration)=>{
  if(!target||target.dead||target.hid||target.submerged)return;
  target.ef.poi=Math.max(target.ef.poi||0,duration||2.2);
  target.ef.slow=Math.max(target.ef.slow||0,.65);
  target.last=owner;target.lt=2;
  if(target===P)message(target,'Você foi atingido por veneno!','#b9e879');
  else if(owner===P)message(owner,'Veneno atingiu '+target.s.n+'!','#b9e879');
 };
 const launchVenom=(actor,cfg)=>{
  const angle=Number.isFinite(actor.a)?actor.a:actor.ta||0;
  const speed=cfg.projectileSpeed;
  if(projectiles.length>=MAX_PROJECTILES)projectiles.shift();
  projectiles.push({
   id:nextId++,kind:'venom',owner:actor,
   x:actor.x+Math.cos(angle)*(rad(actor)+7),y:actor.y+Math.sin(angle)*(rad(actor)+7),
   vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,
   range:cfg.projectileRange,travel:0,ttl:cfg.projectileLife,r:cfg.projectileRadius,
   zoneRadius:cfg.zoneRadius,zoneTTL:cfg.zoneTTL,poisonDuration:cfg.poisonDuration,color:'#a9e65f'
  });
  animate(actor,'venom-spit',.46,angle);
  message(actor,'Jato de Veneno!','#c4ed86');
 };
 const startConstriction=(actor,cfg)=>{
  const target=nearestFrontTarget(actor,cfg.range,cfg.cone);
  if(!target){if(actor.bot)actor.cd=2;message(actor,'Aponte para uma presa próxima para usar a constrição.','#e7d39b');return false}
  startCooldown(actor,cfg);
  actor.v5State={kind:'constriction',target,age:0,tick:cfg.tickInterval,escape:0,startedAt:T,species:actor.s.n};
  target.v5GrabbedBy=actor;
  animate(actor,'constriction',cfg.duration,actor.a);
  message(actor,'Constrição iniciada! Mova-se para tentar escapar.','#d7c58b');
  return true;
 };
 const startWaterDrag=(actor,cfg)=>{
  const target=nearestFrontTarget(actor,cfg.range,cfg.cone);
  if(!target){if(actor.bot)actor.cd=2;message(actor,'Aproxime-se de uma presa e aponte para ela.','#e7d39b');return false}
  const ownWater=findWaterPoint(actor,cfg.waterSearch,true);
  const targetWater=findWaterPoint(target,cfg.waterSearch,true);
  if(!ownWater||!targetWater){if(actor.bot)actor.cd=4;message(actor,'O arrasto precisa acontecer perto da água.','#a8e5ed');return false}
  startCooldown(actor,cfg);
  actor.v5State={kind:'water-drag',target,age:0,tick:cfg.tickInterval,escape:0,destination:targetWater,startedAt:T,species:actor.s.n};
  target.v5GrabbedBy=actor;
  animate(actor,'water-drag',cfg.duration,actor.a);
  message(actor,'Presa agarrada: arrastando para a água!','#a8e8ee');
  return true;
 };
 const activatePrototype=(actor,cfg)=>{
  if(!canUse(actor))return;
  if(cfg.kind==='burrow'){
   startCooldown(actor,cfg);
   actor.v5State={kind:'burrow',phase:'windup',age:0,duration:cfg.duration,prepare:cfg.prepare,objectTTL:cfg.objectTTL,x:actor.x,y:actor.y,species:actor.s.n,hole:null,priorHidden:!!actor.hid};
   animate(actor,'burrow-dig',cfg.prepare+.2,actor.a);
   message(actor,'Começando a cavar...','#d9c69b');
  }else if(cfg.kind==='venom-projectile'){
   startCooldown(actor,cfg);launchVenom(actor,cfg);
  }else if(cfg.kind==='constriction'){
   if(actor.cd>0)return;
   startConstriction(actor,cfg);
  }else if(cfg.kind==='water-drag'){
   if(actor.cd>0)return;
   startWaterDrag(actor,cfg);
  }
 };
 const oldUse=use;
 use=function(actor){
  if(!actor||actor.dead)return;
  if(actor.v5State?.kind==='burrow'){endBurrow(actor,true);return}
  const cfg=registry[actor.s?.n];
  if(cfg&&cfg.implementation==='v5-prototype'){
   if(actor.cd>0||actor.ef?.stun>0||actor.submerged)return;
   activatePrototype(actor,cfg);return;
  }
  const before=actor.cd||0,result=oldUse(actor);
  if(actor.cd>before&&cfg){actor.v5LastSkill={id:cfg.id,title:cfg.title,at:T}}
  return result;
 };

 // Intercepta movimento antes da resolução de colisões do motor base.
 const oldCtrl=ctrl;
 ctrl=function(actor){
  if(actor?.v5State&&['burrow','constriction','water-drag'].includes(actor.v5State.kind)){
   actor.m=0;actor.vx=0;actor.vy=0;return;
  }
  if(actor?.v5GrabbedBy?.v5State&&actor.bot){actor.m=0;actor.vx=0;actor.vy=0;return}
  return oldCtrl(actor);
 };
 const oldAI=ai;
 ai=function(actor,dt){
  if(actor?.v5State&&['burrow','constriction','water-drag'].includes(actor.v5State.kind)){
   actor.m=0;actor.vx=0;actor.vy=0;return;
  }
  if(actor?.v5GrabbedBy?.v5State){actor.m=0;actor.vx=0;actor.vy=0;return}
  return oldAI(actor,dt);
 };
 const oldUpd=upd;
 upd=function(actor,dt){
  const ownerBefore=actor?.v5GrabbedBy,freezeGrabbedBot=!!(actor?.bot&&ownerBefore?.v5State);
  const holdX=actor?.x,holdY=actor?.y;
  const result=oldUpd(actor,dt);
  const state=actor?.v5State;
  if(state?.kind==='burrow'){
   actor.x=state.x;actor.y=state.y;actor.vx=0;actor.vy=0;actor.m=0;
   actor.hid=state.phase==='buried'?1:(state.priorHidden?1:0);
  }
  if(freezeGrabbedBot&&ownerBefore.v5State&&actor&&!actor.dead){
   actor.x=holdX;actor.y=holdY;actor.vx=0;actor.vy=0;actor.m=0;
  }
  return result;
 };
 const updateProjectiles=dt=>{
  for(let i=projectiles.length-1;i>=0;i--){
   const p=projectiles[i],owner=p.owner;
   if(!owner||owner.dead){removeProjectile(i);continue}
   const dx=p.vx*dt,dy=p.vy*dt;
   p.x+=dx;p.y+=dy;p.travel+=Math.hypot(dx,dy);p.ttl-=dt;
   let impact=null;
   for(const other of A){
    if(!canTarget(owner,other))continue;
    if(dist(p,other)<=p.r+rad(other)){impact=other;break}
   }
   if(impact){
    applyVenom(owner,impact,p.poisonDuration);
    createVenomZone(owner,p.x,p.y,p.zoneRadius*.82,p.zoneTTL*.72);
    removeProjectile(i);continue;
   }
   if(p.ttl<=0||p.travel>=p.range||p.x<0||p.y<0||p.x>W||p.y>W){
    createVenomZone(owner,p.x,p.y,p.zoneRadius,p.zoneTTL);removeProjectile(i);
   }
  }
 };
 const releaseGrab=(owner,reason)=>{
  const state=owner?.v5State;if(!state||!['constriction','water-drag'].includes(state.kind))return;
  const target=state.target;
  if(target&&target.v5GrabbedBy===owner)target.v5GrabbedBy=null;
  owner.v5State=null;owner.v5Anim=null;owner.b4Anim=null;
  if(reason==='escape'&&target)message(target,'Você conseguiu escapar!','#b7e89b');
  else if(reason==='interrupted'&&owner===P)message(owner,'O agarrão foi interrompido!','#ffd27e');
 };
 const applyGrabDamage=(owner,target,amount)=>{
  if(!target||target.dead)return;
  target.hp-=amount;target.last=owner;target.lt=2;
  if(target.hp<=0)die(target,owner);
 };
 const updateOwnerStates=dt=>{
  for(const actor of A){
   if(!actor||actor.dead)continue;
   if(actor.v5Anim){actor.v5Anim.age+=dt;if(actor.v5Anim.age>=actor.v5Anim.duration)actor.v5Anim=null}
   const state=actor.v5State;if(!state)continue;
   if(state.species!==actor.s?.n){clearActorState(actor,'evolved');continue}
   if(state.kind==='burrow'){
    state.age+=dt;
    if(state.phase==='windup'&&state.age>=state.prepare){
     state.phase='buried';state.age=0;actor.hid=1;actor.x=state.x;actor.y=state.y;
     state.hole=spawnObject({kind:'burrow',owner:actor,x:state.x,y:state.y,r:Math.max(24,rad(actor)*1.12),ttl:state.duration+(state.objectTTL||15),life:state.duration+15,occupied:true});
     message(actor,'Toca pronta. Você está escondido.','#d7eab4');
    }else if(state.phase==='buried'){
     actor.hid=1;actor.x=state.x;actor.y=state.y;actor.vx=0;actor.vy=0;actor.m=0;
     if(state.age>=state.duration){endBurrow(actor,false)}
    }
   }else if(state.kind==='constriction'||state.kind==='water-drag'){
    const target=state.target;
    if(!target||target.dead||target.v5GrabbedBy!==actor){releaseGrab(actor,'invalid');continue}
    state.age+=dt;state.tick-=dt;
    actor.vx=0;actor.vy=0;actor.m=0;
    if(target===P&&target.m>.35){
     const escapeDirection=Math.atan2(target.y-actor.y,target.x-actor.x);
     if(Math.abs(angleDiff(Number.isFinite(target.ta)?target.ta:target.a,escapeDirection))<.72)state.escape+=dt*clamp(target.m,.35,1);
     else state.escape=Math.max(0,state.escape-dt*.25);
    }else if(target.bot&&target.s.t>actor.s.t+1){
     state.escape+=dt*.16;
    }
    if(state.kind==='constriction'){
     const d=rad(actor)*.58+rad(target)*.55,angle=actor.a+.35;
     target.x=actor.x+Math.cos(angle)*d;target.y=actor.y+Math.sin(angle)*d;
     target.vx=0;target.vy=0;target.m=0;
    }else{
     const beforeX=target.x,beforeY=target.y,destination=state.destination;
     const k=clamp(dt*2.45,.02,.16);
     target.x+=(destination.x-target.x)*k;target.y+=(destination.y-target.y)*k;
     target.vx=dt>0?(target.x-beforeX)/dt:0;target.vy=dt>0?(target.y-beforeY)/dt:0;
     const water=waterAt(target.x,target.y);
     if(water.level===2&&!target.s.aq&&!target.s.sw){target.submerged=true;target.b3Breath=Math.max(0,target.b3Breath??5.5)}
    }
    if(state.tick<=0){
     state.tick=state.kind==='constriction'?registry['Sucuri'].tickInterval:registry['Crocodilo'].tickInterval;
     applyGrabDamage(actor,target,state.kind==='constriction'?registry['Sucuri'].tickDamage:registry['Crocodilo'].tickDamage);
    }
    if(state.escape>=(state.kind==='constriction'?registry['Sucuri'].escapeTime:registry['Crocodilo'].escapeTime)){releaseGrab(actor,'escape');continue}
    if(state.age>=(state.kind==='constriction'?registry['Sucuri'].duration:registry['Crocodilo'].duration))releaseGrab(actor,'timeout');
   }
  }
  for(const target of A){
   const owner=target?.v5GrabbedBy;
   if(!owner||owner.dead||!owner.v5State||owner.v5State.target!==target){if(target)target.v5GrabbedBy=null;continue}
   const state=owner.v5State;
   if(state.kind==='constriction'){
    const d=rad(owner)*.58+rad(target)*.55,angle=owner.a+.35;
    target.x=owner.x+Math.cos(angle)*d;target.y=owner.y+Math.sin(angle)*d;
    target.vx=owner.vx||0;target.vy=owner.vy||0;target.m=0;
   }
  }
 };
 const updateZones=dt=>{
  for(let i=zones.length-1;i>=0;i--){
   const z=zones[i];z.ttl-=dt;z.pulse-=dt;
   if(z.ttl<=0){zones.splice(i,1);continue}
   if(z.kind==='venom'&&z.pulse<=0){
    z.pulse=.52;
    for(const actor of A){
     if(!canTarget(z.owner,actor,true)||dist(z,actor)>z.r+rad(actor))continue;
     const last=z.hitAt.get(actor)||-999;
     if(T-last<1.2)continue;
     z.hitAt.set(actor,T);applyVenom(z.owner,actor,1.45);
    }
   }
  }
  for(let i=objectList.length-1;i>=0;i--){
   const o=objectList[i];o.ttl-=dt;
   if(o.ttl<=0){if(o.kind==='burrow'&&o.owner?.v5State?.hole===o)o.occupied=false;objectList.splice(i,1)}
  }
 };
 const tick=dt=>{
  const delta=clamp(Number(dt)||0,0,.06);
  updateOwnerStates(delta);updateProjectiles(delta);updateZones(delta);
 };
 const oldStep=step;
 step=function(dt){oldStep(dt);if(st==='play')tick(dt)};
 const oldDrawOver=drawOver;
 const renderBurrow=o=>{
  X.save();X.globalAlpha=clamp(o.ttl/4,0,1)*.92;
  X.fillStyle='#0007';X.beginPath();X.ellipse(o.x+3,o.y+5,o.r*1.22,o.r*.66,-.08,0,TAU);X.fill();
  X.fillStyle='#7a5a37';X.beginPath();X.ellipse(o.x,o.y,o.r*1.16,o.r*.66,-.08,0,TAU);X.fill();
  X.fillStyle='#352719';X.beginPath();X.ellipse(o.x,o.y-1,o.r*.82,o.r*.45,-.08,0,TAU);X.fill();
  X.strokeStyle='#b99762';X.lineWidth=3;X.beginPath();X.ellipse(o.x,o.y,o.r*1.16,o.r*.66,-.08,0,TAU);X.stroke();
  if(o.occupied){X.fillStyle='#d9c89c';X.beginPath();X.ellipse(o.x-o.r*.22,o.y-o.r*.52,o.r*.11,o.r*.22,-.25,0,TAU);X.ellipse(o.x+o.r*.14,o.y-o.r*.53,o.r*.11,o.r*.22,.2,0,TAU);X.fill()}
  X.restore();
 };
 const renderVenomZone=z=>{
  const pulse=.94+.06*Math.sin(T*7+z.id);
  X.save();X.globalAlpha=.6*clamp(z.ttl/1.2,0,1)+.22;
  X.fillStyle='#83c64b';X.strokeStyle='#c4ec82';X.lineWidth=2;
  X.beginPath();X.ellipse(z.x,z.y,z.r*pulse,z.r*.62*pulse,Math.sin(z.id)*.2,0,TAU);X.fill();X.stroke();
  for(let i=0;i<5;i++){const a=i*TAU/5+z.id*.8,rr=z.r*(.28+(i%2)*.2);X.globalAlpha=.23;X.beginPath();X.arc(z.x+Math.cos(a)*rr,z.y+Math.sin(a)*rr*.55,4+(i%3)*2,0,TAU);X.fill()}
  X.restore();
 };
 const renderProjectile=p=>{
  X.save();X.globalAlpha=.34;X.strokeStyle='#c6f18c';X.lineWidth=5;X.beginPath();X.moveTo(p.x-p.vx*.055,p.y-p.vy*.055);X.lineTo(p.x,p.y);X.stroke();
  X.globalAlpha=.95;X.fillStyle='#a5e65c';X.beginPath();X.arc(p.x,p.y,p.r,0,TAU);X.fill();
  X.globalAlpha=.7;X.fillStyle='#ecffb8';X.beginPath();X.arc(p.x-p.r*.28,p.y-p.r*.3,p.r*.3,0,TAU);X.fill();X.restore();
 };
 const renderActorAbility=a=>{
  const state=a.v5State,anim=a.v5Anim,r=rad(a);
  if(state?.kind==='burrow'&&state.phase==='windup'){
   X.save();X.translate(a.x,a.y);X.rotate(a.a);const p=clamp(state.age/state.prepare,0,1);
   X.strokeStyle='#c79a62';X.lineWidth=3;X.globalAlpha=.45+.45*p;
   for(let i=0;i<3;i++){const q=i*2.1+T*8;X.beginPath();X.moveTo(r*.4,-r*.22+i*r*.2);X.quadraticCurveTo(r*(.9+p*.3),Math.sin(q)*r*.7,r*(1.1+p*.5),Math.cos(q)*r*.55);X.stroke()}
   X.fillStyle='#a98250';for(let i=0;i<5;i++){const q=i*2.4+T*5;X.beginPath();X.arc(Math.cos(q)*r*1.15,Math.sin(q)*r*.8,2.5+i%2,0,TAU);X.fill()}
   X.restore();
  }
  if(state?.kind==='constriction'&&state.target&&!state.target.dead){
   const target=state.target,tr=rad(target),pulse=Math.sin(T*11)*.07;
   X.save();X.translate(target.x,target.y);X.rotate(T*1.1+a.sp*.3);
   for(let i=0;i<3;i++){X.beginPath();X.ellipse(0,0,tr*(1.08+i*.13),tr*(.68+i*.11),0,i*.35,TAU+i*.35);X.strokeStyle=i===1?'#c5b46d':'#6f9a4b';X.lineWidth=tr*(.12+pulse);X.stroke()}
   X.restore();
  }
  if(state?.kind==='water-drag'&&state.target&&!state.target.dead){
   const t=state.target;X.save();X.strokeStyle='#b5e8d9';X.lineWidth=Math.max(3,r*.16);X.globalAlpha=.8;
   X.beginPath();X.moveTo(a.x+Math.cos(a.a)*r*.8,a.y+Math.sin(a.a)*r*.8);X.quadraticCurveTo((a.x+t.x)*.5+Math.sin(T*8)*12,(a.y+t.y)*.5, t.x,t.y);X.stroke();
   for(let i=0;i<4;i++){const q=i/3;X.globalAlpha=.45;X.beginPath();X.arc(a.x+(t.x-a.x)*q,a.y+(t.y-a.y)*q,3+q*3+Math.sin(T*8+i)*1.5,0,TAU);X.stroke()}
   X.restore();
  }
  if(anim?.kind==='venom-spit'){
   const p=clamp(anim.age/anim.duration,0,1);X.save();X.translate(a.x,a.y);X.rotate(anim.angle);
   X.globalAlpha=1-p*.65;X.strokeStyle='#d9f7a6';X.lineWidth=3;X.beginPath();X.moveTo(r*.65,0);X.quadraticCurveTo(r*(1+p),-r*.22,r*(1.6+p*.25),0);X.stroke();
   X.fillStyle='#9bd75b';X.beginPath();X.arc(r*(1.45+p*.25),0,3+4*(1-p),0,TAU);X.fill();X.restore();
  }
 };
 const renderWorld=()=>{
  X.save();X.lineCap='round';X.lineJoin='round';
  for(const o of objectList)if(visible(o)&&o.kind==='burrow')renderBurrow(o);
  for(const z of zones)if(visible(z)&&z.kind==='venom')renderVenomZone(z);
  for(const p of projectiles)if(visible(p))renderProjectile(p);
  for(const a of A)if(a&&!a.dead&&visible(a))renderActorAbility(a);
  X.restore();
 };
 drawOver=function(){oldDrawOver();renderWorld()};

 const oldHit=hit;
 hit=function(attacker,target,multiplier){
  const ownerState=target?.v5State;
  const grabbedOwner=target?.v5GrabbedBy;
  const result=oldHit(attacker,target,multiplier);
  if(target&&!target.dead&&ownerState&&['constriction','water-drag'].includes(ownerState.kind)&&attacker!==ownerState.target){
   releaseGrab(target,'interrupted');
  }
  if(target&&!target.dead&&grabbedOwner&&attacker&&attacker!==grabbedOwner&&attacker!==target){
   if(grabbedOwner.v5State)releaseGrab(grabbedOwner,'interrupted');
  }
  return result;
 };
 const oldDie=die;
 die=function(actor,killer){
  if(actor){clearActorState(actor,'death');for(const o of A)if(o?.v5GrabbedBy===actor)o.v5GrabbedBy=null}
  return oldDie(actor,killer);
 };
 const oldInit=init;
 init=function(line){
  objectList.length=0;projectiles.length=0;zones.length=0;nextId=1;
  for(const actor of A||[])if(actor){actor.v5State=null;actor.v5Anim=null;actor.v5GrabbedBy=null}
  return oldInit(line);
 };

 // HUD discreto para deixar claro quando o jogador está escondido ou preso.
 const stateChip=document.createElement('div');stateChip.id='es-v5-state';
 stateChip.style.cssText='display:none;position:fixed;z-index:11;left:50%;top:calc(env(safe-area-inset-top) + 58px);transform:translateX(-50%);max-width:calc(100vw - 24px);padding:7px 11px;border:1px solid #c9d49b88;border-radius:999px;background:rgba(10,25,16,.88);color:#f3efd9;font:800 9px/1.2 system-ui,sans-serif;letter-spacing:.7px;text-align:center;pointer-events:none;box-shadow:0 4px 14px #0005';
 document.body.appendChild(stateChip);
 const updateUi=()=>{
  if(!P||P.dead||st!=='play'){stateChip.style.display='none';return}
  const cfg=registry[P.s?.n],label=document.getElementById('h-skill');
  if(label&&cfg&&cfg.implementation==='v5-prototype')label.textContent=cfg.title;
  let text='';
  if(P.v5State?.kind==='burrow')text='TOCA ATIVA · USE A HABILIDADE PARA SAIR';
  else if(P.v5GrabbedBy?.v5State?.kind==='constriction')text='PRESO PELA SUCURI · MOVA-SE PARA ESCAPAR';
  else if(P.v5GrabbedBy?.v5State?.kind==='water-drag')text='SENDO ARRASTADO · MOVA-SE PARA RESISTIR';
  stateChip.textContent=text;stateChip.style.display=text?'block':'none';
 };
 if(typeof window.__esAddUiTask==='function')window.__esAddUiTask(updateUi,180);
 else setInterval(updateUi,250);

 const runSelfTests=()=>{
  const names=S.map(s=>s.n),registered=names.filter(n=>!!registry[n]),ids=rows.map(r=>r[1]),custom=prototypeNames.filter(n=>registry[n]?.implementation==='v5-prototype');
  const checks={
   expectedSpecies:S.length===52,
   completeCatalog:registered.length===S.length,
   uniqueSpeciesNames:new Set(names).size===S.length,
   uniqueAbilityIds:new Set(ids).size===rows.length,
   fourFunctionalPrototypes:custom.length===4,
   projectilePrototype:registry.Cobra.kind==='venom-projectile',
   burrowPrototype:registry.Coelho.kind==='burrow',
   grabPrototype:registry.Sucuri.kind==='constriction',
   waterPrototype:registry.Crocodilo.kind==='water-drag',
   boundedTemporaryObjects:objectList.length<=MAX_OBJECTS&&projectiles.length<=MAX_PROJECTILES&&zones.length<=MAX_ZONES
  };
  return{version:'5.0-core-preview',checks,passed:Object.values(checks).every(Boolean),registeredSpecies:registered.length,prototypes:custom,legacyAdapters:S.length-custom.length};
 };
 const api={
  version:'5.0-core-preview',
  registry,
  prototypeNames:prototypeNames.slice(),
  runSelfTests,
  getDiagnostics:()=>({version:'5.0-core-preview',species:S.length,objects:objectList.length,projectiles:projectiles.length,zones:zones.length,prototypes:prototypeNames.length}),
  getCatalog:()=>rows.map(r=>({species:r[0],id:r[1],type:r[2],title:r[3],implementation:registry[r[0]].implementation})),
  clear:()=>{objectList.length=0;projectiles.length=0;zones.length=0}
 };
 window.EvolucaoSelvagemAbilities5=api;
 const beta4=window.EvolucaoSelvagemBeta4,oldGetSkill=beta4?.getSkill;
 if(beta4&&typeof oldGetSkill==='function')beta4.getSkill=name=>{const skill=oldGetSkill(name);if(skill&&registry[name]?.implementation==='v5-prototype')skill.title=registry[name].title;return skill};

 // Identidade da prévia 5.0 — a versão oficial 4.x permanece intacta na main.
 document.title='Evolução Selvagem — Beta 5.0 · Habilidades Vivas';
 const heading=document.querySelector('#m h1');if(heading)heading.textContent='🐘 Evolução Selvagem · BETA 5.0';
 document.querySelectorAll('.beta1-mark').forEach(mark=>{mark.innerHTML='<i></i> BETA 5.0 · HABILIDADES VIVAS'});
 const guide=document.querySelector('.h-guide');
 if(guide&&!guide.dataset.esV5){guide.dataset.esV5='1';guide.innerHTML+=' · HABILIDADES 5.0: ações próprias por espécie'};
 console.info('[Evolução Selvagem] Sistema de Habilidades 5.0 carregado.',runSelfTests());
})();