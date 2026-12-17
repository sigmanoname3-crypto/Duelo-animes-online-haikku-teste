(function(R){
const DB2_COST=40,DB2_DASH=.3,DB2_N=15,DB2_GAP=.1,DB2_DMG=2,DB2_FIN=5,DB2_GRAB=1.75,DB2_THROW=2.3,RV_N=3,RV_T0=.06,AM_EVERY=10,AM_MAX=3,AM_R=30,RP_COST=60,RP_HP=67,RP_SPD=200,RP_DMG=3,RP_HIT=1,RP_CDW=12,RP_CUT=[.62,1.17],RP_TF=[.9,1.45],RV_DMG=10,RV_BLD=1,RV_BLP=5,RV_HOLE=5,DS_COST=30,DS_HIT=.22,DS_BLD=5,DS_DMG=5,DS_R=95,DS_T=5,G=250,DC_T=3,DC_WIN=.12,DC_DMG=50,DC_KV=1500,DC_RB=2.4,CL_T=3,CL_MUL=2.3,CL_R=44,DN_T=6,DN_N=8,DN_NERF=.1,ZP=1.5,ZA=1.3,ZR=.07,W=672,CR=100,XD=.25,TP=.07,D={drev:.3,dgdraw:.4,dgholst:.45,dbarr:2.7,dsauro:.55,dfarm:1.8,mhspin:2.6,mhknife:3.6,cmimp:2.3,cmpunch:1.15,pshoot:2.43,cgguard:2.8,disc:.9,jbeat:8.3,iggy:2.5,skull:3.6,sfinger:1.5,sfseq:3,jab:.3,heavy:.315,power:.7,throw:.55,ssj3:.8,dodge:.35,dcpunch:.5,hit:.3,rasen:.55,nika:1,raio:.9,tail:.6,fuse:.9,fstrike:.5,rball:.5,torn:.8,acerto:.6,bdpunch:.45,grab:.5,drag:4,beatdown:9.3,dempsey:1.5,gazela:.8,ifig:.95,ibpunch:.55,ibeat:13.5,gbar:6.7,cgbar:3,cgrock:1.75,gsoul:.7,kcar:.6,knife:.5,stop:.95,btd:.6,gscor:.9,gheal:.55,gret:1},A={disc:.4,jab:.1,heavy:.105,power:.35,throw:.3,rasen:.3,raio:.6,tail:.3,fstrike:.2,rball:.2,torn:.5,acerto:.3,bdpunch:.2,ibpunch:.3,dcpunch:.2,gsoul:.35,kcar:.3,knife:.25,stop:.66,btd:.3,gscor:.35,gheal:.22},
BR=13,BR_HITS=10,BRB_M=1.25,BRB_SPD=250,GR_SPD=560,GR_DASH=.35,GR_R=62,DRAG_SPD=220,DRAG_GO=1.6,DRAG_RET=1.6,DRAG_DMG=4,DRAG_TICK=.3,DRAG_SLAM=0,DRAG_BACK=40,DRAG_FRONT=160,SOP_DMG=4,BD_T=9,FIN_T=2.2,BD_DMG=1.5,BD_GAP=.15,BD_REL=-.045,BD_COST=60,BD_R=360,BD_KV=1100,ORB=20,BEAM=20,SHU=20,RASEN=20,DRAIN=.5,BAZ=20,BAZR=240,NWAIT=10,NIKA_HP=.2,RAIO_COST=Math.round(70*.8),RAIO_DMG=20,TAIL_DMG=20,TAILR=135,DIN_HEAL=.4,MN_T=12,MN_DMG=.8,MN_CD=1,MN_SPD=130,SWAPCD=3,BEN_EN=4,JV=520,JG=1500,AIR=45,PETRI_T=2,PETRI_DMG=10,GAZE_SPD=420,RAIO_SPD=340,HAKI_T=10,HAKI_M=1.3,PARAL_T=3,PARAL_SPD=320,PARAL_DMG=0,ACE_DMG=20,BALLS=2,BALL_BUFF=.2,BALL_SPD=520,ACE_SPD=330,TORN_T=10,TG=1400,TORN_DPS=4,GI=11,IP=12,GN=30,KR=31,DIU=32,JT=33,PC=34,KN_T=10,KN_MAX=5,KN_DMG=5,KN_BLD=4,KN_BLD_T=10,KN_SPD=520,KN_COST=45,PS_COST=46,PD_COST=60,PS_DMG=5,PS_N=4,PS_BLD=5,PS_BLD_T=4.16,PS_SPD=900,PS_T0=1.05,PS_GAP=.28,PS_PICK=.65,STOP_COST=35,STOP_DMG=50,STOP_KV=1700,STOP_VY=260,GS_T=4,GS_N=3,GS_DMG=15,GS_KV=1100,GS_VY=420,GS_R=100,GXS_COST=48,GXS_STONE_SPD=520,GXS_STONE_T=.22,GXS_BEAM_SPD=950,GXS_DMG=40,GXS_N=2,GXS_T=6,GXS_SPD=150,GXS_POIS=4,GXS_POIT=5,GXS_REACH=20,GXS_TIP=80,GXH_COST=60,GXR_COST=70,GXR_P2=3.32,GXR_P3=GXR_P2+6.82,GXR_CT=GXR_P3+.9,GXR_DMG=80,GXR_ST=1.2,GXH_HEAL=40,GB_T=6.7,GB_GAP=.1,GB_DMG=30/Math.round(GB_T/GB_GAP),GER_DMG=46/Math.round(GB_T/GB_GAP),DB_T=4,DB_DMG=30/Math.round(DB_T/GB_GAP),RR_COST=100,RR_DMG=120,RR_P1=1.2,RR_P2=3,RR_P3=4,RR_P4=8,RR_T=9,GB_EN=.1,KQ_DMG=.15,KQ_BTD_SPD=1100,KQ_BTD_COST=50,KQ_CAR_DMG=10,KQ_CAR_SPD=200,KQ_CAR_STUN=1,KQ_BOOM_N=4,KQ_BOOM=30,KQ_FUSE=1.8,KQ_T=6.9,KQ_N=200,KQ_GAP=KQ_T/KQ_N,GB_REGEN=8,GB_R=90,IB_T=12.94,IB_DMG=90/38,IB_RATE=3,IB_R=90,IB_COST=70,LB_COST=44,LB_DMG=48,LB_STUN=2,LB_HIT=.42,STUN_T=3,CMP_COST=60,CMP_DMG=50,CMP_STUN=4,CMP_HIT=.46,CMP_REACH=100,CMP_P0=.2,RK_COST=50,GK_DMG=20,GK_STUN=2.8,GK_R=52,GK_RIP=.12,GK_RISE=.45,GK_UP=.8,GK_THROW=1.2,GK_GAP=.2,GK_FALL=1.95,GK_SPD=700,GK_BACK=30,GK_HW=46,GK_BH=112,HL_T=8,CG_COST=40,CG_WSPD=360,CG_WMAX=1.5,CG_DMG=40,CG_T=3,CG_GAP=.1,CG_N=25,CG_FIN=2.7,CG_ST=3,CG_KV=1500,CH=[{n:'Goko',skill:'Kamehamehu',cost:50,sp:60,spName:'SSJ',pass:'Zenkai: +50% socos · +30% habilidades · -7% dano recebido'},{n:'Narutu',skill:'Esfera Azul',cost:40,sp:80,spName:'Shuriken',sp2:70,sp2Name:'Rasen Shuriken'},{n:'Luffo',skill:'Bazuuka',cost:40,pass:'Haki do Armamento · Nika · Raio do Céu'},{n:'Diego',skill:'Garra Sauro',cost:30,sp:0,spName:'Revólver (R, sem custo de energia): saca a pistola do coldre de perna; cada toque no soco (J) dá 1 tiro (3 no total, 10 de dano + furo e 1s de sangramento de 5 de dano que acumula entre os tiros; 45 de dano com as 3 balas); sem balas, ele guarda a arma',sp2:40,sp2Name:'Barragem de Garras (Q, 40 de energia): dash, 15 garradas em sequência (2 de dano cada) e joga o oponente longe (5 de dano)',sp3:RP_COST,sp3Name:'Fazendeiros (Z, 60 de energia): aparecem 2 fazendeiros civis perto do Diego; ele arranha os dois e eles viram velociraptors aliados com 67 de vida, que perseguem e mordem o oponente (3 de dano por mordida) até o inimigo matá-los; só dá para chamar outros depois que os dois morrerem',pass:'Garra Sauro (E, 30 de energia): um arranhão de dinossauro no torso, 5 de dano no golpe e sangramento de 5 de dano por segundo por 5s; enche metade da barra DINO do Diego (2 arranhões); cheia, ele vira velociraptor por 5s e não ataca, não defende e não esquiva · Fúria Dino (passiva): cada golpe que acerta enche a barra MONSTRO (igual à do Disco do Pucci); em 100% ele vira o Monstro por 10s: +40% de dano e -15% de dano recebido, só anda, pula, soca, esquiva e defende'},{n:'Vegetal',skill:'Galcku Roo',cost:50,sp:60,pass:'Zenkai: +50% socos · +30% habilidades · -7% dano recebido'},{n:'Girino',skill:'Paralisação',cost:30,sp:80,spName:'Tornadua',sp2:40,sp2Name:'Acerto',sp3:60,sp3Name:'Beatdown'},{n:'Ippu',skill:'Dempsey Pro',cost:50,sp2:30,sp2Name:'Soco da Gazela',sp3:IB_COST,sp3Name:'Beatdown',sp4:LB_COST,sp4Name:'Liver Blow'},{n:'Brócolis',skill:'Sopro Gigantesco',cost:50,sp2:40,sp2Name:'Agarrão Rasante',pass:'Zenkai Lendário: socos e habilidades ganham dano igual à % de vida perdida · -10% dano recebido · LSSJ Berserk: ao receber 10 golpes, o cabelo muda'},{n:'Giurnu',skill:'Barragem',cost:30,sp:48,spName:'Escorpiões Dourados (só no Requiem)',sp2:15,sp2Name:'Alma Fora do Corpo',sp3:60,sp3Name:'Cura',sp4:70,sp4Name:'Retorno a Zero (só no Requiem)',pass:'Experiência de Ouru: o stand fica em suas costas e é ele quem ataca'},{n:'Yoshikagu Kiro',skill:'Barragem',cost:30,sp:KQ_BTD_COST,spName:'Bolha de Gato',sp2:30,sp2Name:'Carrinho',pass:'Rainha do Assassinato: o stand fica em suas costas e é ele quem ataca · no 4º soco seguido, o alvo explode · Bites the Dust (só na forma Bite the Dustu): depois de usar a passiva, ao chegar a 40% de vida ou menos volta 1 minuto no tempo com 70% de vida (1 vez)'}];
const PG_HITS=10,PG_NS=7,DISC_R=100,hasStand=f=>[8,9,10,11,12].some(p=>hs(f,p)),FU_T=40,FU_COST=0,FU_HP=2,FU_BASE=1.25,SP3C=25,RB_NORMAL=20,RB_EVIL=30,FZ=c=>c>3&&c<11||c>=14&&c<30,FI=c=>c<11?c-4:c>=14&&c<30?c-7:-1,EVL=new Set(),pk=f=>f.v?4:f.ch===35?13:f.ch===PC?12:f.ch===JT?11:f.ch===DIU?10:f.ch===GN?8:f.ch===KR?9:f.ch===GI?5:f.ch===IP?6:f.ch===BR?7:f.ch,hs=(f,p)=>f.pc?f.pc.includes(p):pk(f)===p,zk=f=>hs(f,0)||hs(f,4),zp=(f,b)=>{const l=hs(f,7)?1+Math.max(0,1-f.hp/f.mhp):1;return zk(f)?Math.max(b,l):l},gb=f=>f.ch===GI||!!(f.pc&&f.pc.includes(5)),zr=o=>hs(o,7)?1-ZR-.03:zk(o)?1-ZR:1,hitOk=(o,f)=>!(o.hp<=0||o.s==='dodge'&&o.t<.25||o.s==='nika'||o.s==='fuse'||o.inv>0)&&!(o.g&&(f.x-o.x)*o.dir>0),frz=f=>f.igz>0||(f.ns>0&&!hasStand(f))||f.bm>0||f.pt>0||f.pz>0||f.tw>0||f.st>0||f.sl>0||f.bd>0||f.gr>0||f.fin>0,crossing=f=>f.s==='dodge'&&f.t<XD&&!!f.cv,evil=o=>o.ch===3||o.ch===6||o.ch===8||o.ch===9||EVL.has(o.ch),
FCH=[{n:'Narugoko',skill:'Kameha-Rasengan',cost:40,sp:50,spName:'Modo Sábio Supremo',sp2:30,sp2Name:'Rajada Fundida'},
{n:'Gokuffo',skill:'Gomu Gomu Kamehameha',cost:40,sp:50,spName:'Nika Saiyajin',sp2:30,sp2Name:'Rajada Fundida'},
{n:'Diegoko',skill:'Kameha-Dino',cost:40,sp:50,spName:'Dino Super Saiyajin',sp2:30,sp2Name:'Rajada Fundida'},
{n:'Naruffo',skill:'Gomu Rasengan Gigante',cost:40,sp:50,spName:'Gear 5 Ninja',sp2:30,sp2Name:'Rajada Fundida'},
{n:'Narugo',skill:'Shuriken Jurássico',cost:40,sp:50,spName:'Rei Jurássico',sp2:30,sp2Name:'Rajada Fundida'},
{n:'Luffogo',skill:'Trovão Pré-Histórico',cost:40,sp:50,spName:'Gear 5 Dino',sp2:30,sp2Name:'Rajada Fundida'},
{n:'Godenot',skill:'Big Bang Kamehamehu',cost:40,sp:50,spName:'SSJB',sp2:30,sp2Name:'Rajada Fundida',sp3:25,sp3Name:'Bola Arco-Íris'}],
FV=[{buff:8,inv:0,heal:.1},{buff:5,inv:3,heal:0},{buff:6,inv:0,heal:.3},{buff:6,inv:2,heal:0},{buff:6,inv:0,heal:.25},{buff:5,inv:2,heal:.2},{buff:7,inv:2,heal:.2}],
FP=[{dmg:55,spd:270,w:34},{dmg:60,spd:420,w:30},{dmg:38,spd:300,w:32,pet:1.6},{dmg:68,spd:190,w:44},{dmg:42,spd:330,w:30,dr:45},{dmg:48,spd:480,w:28,pet:1.2},{dmg:75,spd:300,w:44}],
FIDX={'0,1':4,'0,2':5,'0,3':6,'1,2':7,'1,3':8,'2,3':9},
canF=(a,b)=>!FZ(a.ch)&&!FZ(b.ch)&&pk(a)!==pk(b)&&fuOf(pk(a),pk(b))!==undefined,
cof=f=>f.ch===35?CH[13]:f.ch===PC?CH[12]:f.ch===JT?CH[11]:f.ch===DIU?CH[10]:f.ch===KR?CH[9]:f.ch===GN?CH[8]:FZ(f.ch)?(f.vg?(VGC||(VGC=Object.assign({},FCH[6],{n:'Vegitu'}))):FCH[FI(f.ch)]):f.ch===GI?CH[5]:f.ch===IP?CH[6]:f.ch===BR?CH[7]:f.v?CH[4]:CH[f.ch],fuOf=(a,b)=>FIDX[Math.min(a,b)+','+Math.max(a,b)],
sp2c=f=>f.ch===35?0:f.ch===PC?(f.cm?CG_COST:CH[12].sp2):f.ch===JT?CH[11].sp2:f.ch===DIU?((f.kn||0)>0?KN_COST:STOP_COST):f.ch===KR?CH[9].sp2:f.ch===GN?CH[8].sp2:FZ(f.ch)?FCH[FI(f.ch)].sp2:f.ch===2?RAIO_COST:f.ch===GI?CH[5].sp2:f.ch===IP?CH[6].sp2:f.ch===BR?CH[7].sp2:CH[f.ch].sp2,hasSp2=f=>f.ch===3||f.ch===JT||f.ch===PC||f.ch===DIU||f.ch===GN&&!f.ger||f.ch===KR||f.ch===BR||f.ch===1||f.ch===GI||f.ch===IP||FZ(f.ch)||f.ch===2&&f.g5>0;
const PB=[
{sk:'Kamehamehu',skin:'#f2c7a3',hair:'#17131a',top:'#ff7a1a',pants:'#1f4fc8',shoe:'#14206b',aura:'#ffb000',dmg:60,spd:420,w:30,bv:[7,0,.1]},
{sk:'Esfera Azul',skin:'#f8cfae',hair:'#ffd21f',top:'#ff7a1a',pants:'#23306e',shoe:'#1b3f8a',aura:'#4fc3ff',dmg:55,spd:300,w:34,dr:25,bv:[5,2,0]},
{sk:'Bazuuka',skin:'#f8cfae',hair:'#17131a',top:'#b23a24',pants:'#e9cd8f',shoe:'#8a6a3c',aura:'#ff3b2f',dmg:65,spd:340,w:32,bv:[6,0,.25]},
{sk:'Petrificar',skin:'#f8cfae',hair:'#fbfdff',top:'#f3f6fc',pants:'#eef2fa',shoe:'#8a6a3c',aura:'#dfe8ff',dmg:45,spd:300,w:32,pet:1.4,bv:[6,1,.15]},
{sk:'Galcku Roo',skin:'#ffe27a',hair:'#ffd21f',top:'#2f7be8',pants:'#f3f8ff',shoe:'#14183a',aura:'#a24bff',dmg:62,spd:400,w:30,bv:[7,0,.1]},
{sk:'Paralisação',skin:'#f2c7a3',hair:'#2a2430',top:'#3fc04a',pants:'#6b4030',shoe:'#3a2314',aura:'#9dff6a',dmg:50,spd:360,w:30,par:1.5,bv:[5,2,.15]},
{sk:'Dempsey Pro',skin:'#f2c7a3',hair:'#17131a',top:'#1a2aa8',pants:'#1a2aa8',shoe:'#eceef2',aura:'#b44dff',dmg:66,spd:380,w:28,bv:[6,1,.2]},
{sk:'Sopro Gigantesco',skin:'#ffe27a',hair:'#8dff3a',top:'#3fc04a',pants:'#6b4030',shoe:'#3a2314',aura:'#8dff3a',dmg:70,spd:300,w:36,bv:[7,0,.1]}],
NM={'0,5':'Gorino','0,6':'Gokuppu','0,7':'Gocolis','1,4':'Narutal','1,5':'Narurino','1,6':'Narippu','1,7':'Narucolis','2,4':'Luffotal','2,5':'Luffino','2,6':'Luffippu','2,7':'Luffocolis','3,4':'Diegotal','3,5':'Dierino','3,6':'Diegippu','3,7':'Diecolis','4,5':'Vegerino','4,6':'Vegippu','4,7':'Vegecolis','5,6':'Girippu','5,7':'Girocolis','6,7':'Ippolis'},NEWF=[];
FIDX['0,4']=10;
for(let i=0;i<8;i++)for(let j=i+1;j<8;j++){const k=i+','+j;if(FIDX[k]!==undefined)continue;const id=14+NEWF.length,A=PB[i],B=PB[j];FIDX[k]=id;NEWF.push([i,j,id]);if(i===3||j===3)EVL.add(id);
 FCH.push({n:NM[k],skill:A.sk+'-'+B.sk,cost:40,sp:50,spName:'Poder Fundido',sp2:30,sp2Name:'Rajada Fundida'});
 FV.push({buff:Math.round((A.bv[0]+B.bv[0])/2)+1,inv:Math.max(A.bv[1],B.bv[1]),heal:(A.bv[2]+B.bv[2])/2});
 const p={dmg:Math.round((A.dmg+B.dmg)/2*1.1),spd:Math.round((A.spd+B.spd)/2),w:Math.round((A.w+B.w)/2)+2},pet=Math.max(A.pet||0,B.pet||0),dr=Math.max(A.dr||0,B.dr||0),par=Math.max(A.par||0,B.par||0);
 if(pet)p.pet=pet;if(dr)p.dr=dr;if(par)p.par=par;FP.push(p)}
CH[10]={n:'Diu',skill:'Muda Muda',cost:30,sp:50,spName:'Sucção (R)',sp2:KN_COST,sp2Name:'Facas (45) / Stop Sign (35, sem facas)',pass:'Stand: The World (O Mundo) fica em suas costas e é ele quem ataca · Stop Sign: sem facas, pega a placa, dá 2 dashes, acerta (40 de dano) e lança o inimigo pra trás · Facas: a cada 10s surge uma faca no chão; pegue até 5 e arremesse todas (5 de dano cada + sangramento de 4 por faca por 10s, sem somar o tempo) · Sucção (R, 50 de energia): O Mundo segura o inimigo, solta e some; Diu pega o pescoço dele e suga o sangue (+45 de vida pra ele, -15 pro inimigo) · AWK: com 30% de vida ou menos aparece o botão AWK: Diu suga o sangue de um idoso caído, recupera 70% da vida e entra na ULT · Na ULT: O Mundo (3º ataque) para o tempo e deixa o inimigo stunado por 9s · Road Roller (2º ataque da ULT, 100 de energia): para o tempo, some, reaparece jogando um rolo compressor no inimigo, MUDA MUDA nele até explodir (120 de dano)'};
const JB_T=8.3,JB_ST=2.5,JB_MV=1.4,JB_GAP=.09,JB_N=40,JB_TICK=.9,JB_FIN=6.55,JB_FD=30,RG_T=20,RG_TAKE=.6,RG_DEAL=.3,RG_MUL=1.4,IG_COST=57,IG_DMG=40,IG_REL=1.14,IG_S=1.3,IG_E=2.35,IG_T=2.5,IG_STUN=5,SF_COST=38,SF_DMG=31,SF_R=182,SF_NEAR=95,SF_KV=380,SB_COST=60,SB_DMG=55,SB_KV=1000,SB_HIT=.35,SB_FLY=1.95,VG_COST=50,VG_T=2,VG_STOP=3,VG_KICK=1.55,VG_DMG=30,SF_HIT=.5,SQ_COST=50,SQ_DMG=12.48,SQ_N=5,SQ_ST=.4,SQ_GAP=.4;
CH[11]={n:'Jotaru Kujo',skill:'Ora Barrage',cost:30,sp:99999,spName:'Star Finger (R, 38 de energia, 31 de dano): Star Platinum aponta com o braço normal e o DEDO estica até a cabeça do oponente (efeito vermelho), empurrando se ele estiver perto; com 50 de energia vira Sequência de Star Finger (5 golpes de 12,48 cada, vento rápido); o oponente fica imóvel e Jotaro invulnerável durante o golpe',sp2:IG_COST,sp2Name:'Iggy (57 de energia, 40 de dano): um cachorro confuso aparece, Star Platinum o joga na cara do oponente, ele peida e o oponente fica travado e depois stunado por 5s; não ganha energia durante o golpe e ele não pode ser cancelado',pass:'Stand: Star Platinum fica em suas costas e é ele quem ataca · Ora Barrage (30 de energia): Star Platinum vem pra frente e soca sem parar (ORA ORA ORA), igual ao Muda Muda do Diu · AWK: com 20% de vida ou menos aparece o botão AWK (ao lado de Esquiva): Jotaro e Star Platinum apontam pra frente, o tempo para (tela cinza), o Rage Meter enche na hora e o inimigo fica stunado por 5s'};
const WB_COST=30;
CH[12]={n:'Pucci',skill:'Tiros',cost:PS_COST,sp:99999,spName:'',sp2:WB_COST,sp2Name:'Barrage (Q, 30 de energia): White Snake soca sem parar, igual à do Jotaro (30 de dano no total)',pass:'Stand: White Snake fica em suas costas e é ele quem ataca (soco, esquiva e guarda) · Tiros (E, 46 de energia, com a barra DISCO vazia): uma arma aparece no chão, o White Snake pega e atira 4 vezes (5 de dano cada) e os tiros causam sangramento de 5 de dano por segundo; acertando os 4, são 45 de dano no total · Barra DISCO: cada soco normal que acerta enche a barra; cheia, Extrair Disco (E, 60 de energia) tira o stand do oponente por 7s (quem tem stand só usa o soco normal; quem não tem fica parado dormindo) · EVOLUÇÃO (30% de vida): toca o áudio das 14 falas, o White Snake arranca um osso do braço do Pucci e dá ao bebê verde, que se funde a ele e faz surgir o C-Moon no lugar do White Snake, e Pucci recupera 35% de vida. C-Moon: depois de evoluir o Pucci perde os golpes do White Snake, mas o C-Moon soca com os próprios braços articulados (só soco normal) · 1º ataque Inversão (E, 60 de energia, 50 de dano): C-Moon soca o peito do oponente e vira o peito dele do avesso, deixando-o stunado por 4s; acerta mesmo se o oponente esquivar e, se ele estiver longe, o C-Moon não estica o braço: o oponente é puxado para o lugar do golpe · 2º ataque Barragem de Gravidade (Q, 40 de energia, 40 de dano): C-Moon soca sem parar por 3s e o soco final joga o oponente longe e o deixa stunado por 3s · 3º ataque Pedras Gravitacionais (R, 50 de energia, 20 de dano por pedra, 60 no total): C-Moon levanta o braço e arranca 3 pedras gigantes do chão; a 3ª é lançada pro alto e some. Ele então joga as outras 2 no oponente (uma nele e outra 30 pixels atrás) e a 3ª despenca em cima da cabeça dele, deixando-o stunado por 2,8s (zzz). O chão fica destruído por 8s · 4º poder Leveza (X, 5 de energia): por 6s o Pucci pula 200% mais alto, anda 70% mais rápido e o dash vai 40% mais longe · Empalar (C, 55 de energia, 60 de dano no total): C-Moon atravessa o torso do oponente com um soco forte, segura ele no braço e causa sangramento por 5s (35 do soco + 25 do sangramento); dá pra esquivar · EVOLUÇÃO 2 (20% de vida, com o C-Moon): cutscene em que o oponente (ou o stand dele, se tiver stand) acerta um soco forte na cabeça do Pucci, que fica com 10% de vida, e o arremessa; ele fica preso em metais retorcidos, o C-Moon inverte a gravidade e o leva até um ônibus espacial logo acima, onde o C-Moon evolui para MADE IN HEAVEN e o Pucci recupera 50% de vida · MADE IN HEAVEN: por enquanto só tem o soco normal, além de andar, pular, esquivar e guardar'};
CH[12].pass+=' · MADE IN HEAVEN, Aceleração do Tempo (Q, 50 de energia): por 8s, movimento 3x mais rápido e ataques 2x mais rápidos; no fim o universo reseta e o Pucci recupera 100% da vida';
CH[13]={n:'Funny Valentine',skill:'',cost:99999,sp:99999,spName:'',pass:'Ainda sem habilidades: por enquanto só anda'};
const DIO_F=FIDX['3,5'],DT_N=2,DT_DMG=1.5,DT_DPS=2,DT_BITES=10,DT_COST=80,isDio=f=>f.ch===DIO_F;
FCH[FI(DIO_F)]={n:'Diorino',skill:'Steel Ball Petrificada',cost:40,sp:DT_COST,spName:'Tornadua dos Dinossauros',sp2:30,sp2Name:'Rajada Fundida'};
/* Diego não tem fusões: tira da tabela toda dupla que tenha o pick 3 (as outras fusões e seus ids continuam iguais) */
for(const k of Object.keys(FIDX))if(k.split(',').includes('3'))delete FIDX[k];
const mk=(x,dir,ch,i)=>({x,dir,ch,i,hp:350,mhp:350,tr:0,hk:0,haki:0,dy:0,nk1:0,g5:0,en:0,s:'idle',t:0,done:false,g:false,ph:0,mv:0,orb:0,y:0,vy:0,ov:0,inv:0,dn:0,dc:0,hc:0,br:0,hf:0,kh:0});
const mkP=(x,dir,p,i)=>p===4?Object.assign(mk(x,dir,0,i),{v:1}):p===5?Object.assign(mk(x,dir,GI,i),{balls:BALLS,lost:[]}):p===6?mk(x,dir,IP,i):p===7?mk(x,dir,BR,i):p===8?mk(x,dir,GN,i):p===9?mk(x,dir,KR,i):p===10?mk(x,dir,DIU,i):p===11?mk(x,dir,JT,i):p===12?mk(x,dir,PC,i):p===13?mk(x,dir,35,i):mk(x,dir,p,i);
const bdTf=(f,o)=>Math.max(.09,Math.min(.45,Math.max(30,Math.abs(o.x-f.x)-10)/850));
// Pucci não leva dano enquanto ataca (White Snake ou C-Moon)
function pcAtk(f){return f.ch===PC&&/^(pshoot|disc|gbar|cmimp|cmpunch|cgrock|cgbar|cgguard|mhknife|mhspin|mhult|mhsk)$/.test(f.s)}
function hitOk2(o){return !(o.s==='dodge'&&o.t<.25||o.s==='nika'||o.s==='fuse'||o.inv>0)}
function gretHit(o,src){o.gdone=1;o.inv=Math.max(o.inv||0,.5);o.gtr=1;o.gto=src.i;o.gzs=src.s&&D[src.s]&&src.s!=='idle'&&src.s!=='hit'&&src.s!=='dodge'?src.s:'heavy';o.t=Math.max(o.t,D.gret-.5);src.pt=src.pz=src.tw=0;src.s='idle';src.t=0;src.done=false;src.g=false;src.orb=0}
function zrEnd(S){const z=S.zr,g=S.f[z.i],o=S.f[z.o];S.zr=null;if(!g||!o)return;o.hp=Math.max(0,o.hp-GXR_DMG);o.st=GXR_ST;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0;o.x=Math.max(28,Math.min(W-28,o.x+g.dir*70));g.s='idle';g.t=0;g.done=false;g.gdone=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:21})}
function skEnd(S){const k=S.sk,g=S.f[k.i],o=S.f[1-k.i];S.sk=null;if(!g||!o)return;const cx=v=>Math.max(28,Math.min(W-28,v)),hold=cx(k.gx+k.dir*84);g.s='idle';g.t=0;g.done=false;g.g=false;g.x=cx(hold-k.dir*42);o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0;o.y=0;o.vy=0;o.x=cx(hold+k.dir*70);o.st=.7;o.tsm=0}
function rrEnd(S){const r=S.rr,g=S.f[r.i],o=S.f[1-r.i];S.rr=null;if(!g||!o)return;o.hp=Math.max(0,o.hp-RR_DMG);o.st=1.2;o.tsm=0;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0;g.s='idle';g.t=0;g.done=false;g.g=false;g.x=r.gx;o.x=Math.max(28,Math.min(W-28,r.ox+g.dir*70));(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}
/* Diego: passiva Fúria Dino. Cada golpe que acerta enche a barra (MG_K por ponto de dano); em 100% ele vira o Monstro por MG_T s */
const MG_T=10,MG_K=.5,MG_MUL=1.4,MG_RED=.15;
function hurt(o,d,src,rng,ng){const h0=o.hp;hurt0(o,d,src,rng,ng);if(src&&src!==o&&src.ch===3&&!(src.mon>0)&&!(src.dn>0)&&src.hp>0&&o.hp<h0)src.mg=Math.min(100,(src.mg||0)+(h0-o.hp)*MG_K)}
function mgTick(S,f,dt){
 if(f.ch!==3)return;
 if(f.mon>0){f.mon=Math.max(0,f.mon-dt);if(f.hp<=0)f.mon=0;if(f.mon<=0){f.mg=0;(S.ex||(S.ex=[])).push({x:f.x,t:0,k:50})}return}
 if((f.mg||0)>=100&&f.hp>0&&!(f.dn>0)&&!(f.y>0)&&(f.s==='idle'||f.s==='hit')){f.mon=MG_T;f.mg=0;f.arm=0;f.s='idle';f.t=0;f.done=false;f.g=false;f.orb=0;(S.ex||(S.ex=[])).push({x:f.x,t:0,k:50})}}
function hurt0(o,d,src,rng,ng){
 if(src&&src!==o&&src.ch===PC&&!src.cm&&o.hp>0&&(src.s==='jab'||src.s==='heavy')&&!(o.g&&(src.x-o.x)*o.dir>0)&&!(o.ns>0))src.pg=Math.min(100,(src.pg||0)+100/PG_HITS);
 if(src&&src!==o&&src.ch===JT&&!(src.rgo>0)&&o.hp>0&&!(o.g&&(src.x-o.x)*o.dir>0))src.rg=Math.min(100,(src.rg||0)+(src.s==='gbar'?100/3/Math.round(DB_T/GB_GAP):src.s==='jab'||src.s==='heavy'?100/30:0));
 if(o.ch===GN&&o.s==='gret'&&!o.gdone&&src&&src.ch!==undefined&&src!==o&&!(src.rz>0)&&o.hp>0){gretHit(o,src);return}
 if(hs(o,6)&&o.hp<=o.mhp*.5)d*=.9;
 d*=zr(o);if(o.mon>0)d*=1-MG_RED;if(src.dn>0)d*=1-DN_NERF;
 if(o.s==='dodge'&&o.t<.25||o.s==='nika'||o.s==='fuse'||o.inv>0)return;
 if(src.ch===GN){src.ghit=1;src.inv=0}
 if(frz(o)){o.hp=Math.max(0,o.hp-d);if(!(src.tr>0)&&!ng)src.en=Math.min(100,src.en+d*.6);return}
 if(o.g&&(src.x-o.x)*o.dir>0){d*=rng?.5:.2;if(!(o.tr>0))o.en=Math.min(100,o.en+3)}
 else if(!(o.ch===GI&&(o.s==='power'||o.s==='torn'||o.s==='acerto'||o.s==='bdpunch'||o.s==='beatdown'))&&!(o.ch===IP&&o.s==='ibeat')&&!((o.ch===GN||o.ch===KR||o.ch===DIU)&&o.s==='gbar')&&!(o.ch===JT&&(o.s==='iggy'||o.s==='jbeat'||o.s==='sfinger'||o.s==='sfseq'))&&o.s!=='drag'&&o.s!=='bclost'){o.s='hit';o.t=0;o.done=false;o.orb=0;o.x+=src.dir*(d>10?16:7)}
 o.hp=Math.max(0,o.hp-d);if(!(src.tr>0)&&!ng)src.en=Math.min(100,src.en+d*.6);
 if(hs(o,7)&&!o.br&&!(o.g&&(src.x-o.x)*o.dir>0)&&++o.hc>=BR_HITS){o.br=1;o.hf=.8}}
function dinoHit(f,o,S){}
function petrify(t,src){
 if(t.s==='dodge'&&t.t<.25||t.s==='nika'||t.s==='fuse'||t.inv>0||frz(t))return;
 if(t.g&&(src.x-t.x)*t.dir>0)return;
 t.pt=PETRI_T;t.s='idle';t.t=0;t.g=false;t.orb=0;t.done=false;
 t.hp=Math.max(0,t.hp-PETRI_DMG*zr(t)*(src.dn>0?1-DN_NERF:1));if(!(src.tr>0))src.en=Math.min(100,src.en+PETRI_DMG*.6)}
function petriPara(t,src){
 if(t.s==='dodge'&&t.t<.25||t.s==='nika'||t.s==='fuse'||t.inv>0||frz(t))return false;
 if(t.g&&(src.x-t.x)*t.dir>0)return false;
 t.pt=PETRI_T;t.pz=PARAL_T;t.s='idle';t.t=0;t.g=false;t.orb=0;t.done=false;
 t.hp=Math.max(0,t.hp-PETRI_DMG*zr(t)*(src.dn>0?1-DN_NERF:1));if(!(src.tr>0))src.en=Math.min(100,src.en+PETRI_DMG*.6);return true}
const clOk=f=>(f.ch===0||f.ch===BR)&&!frz(f),clK=f=>f.ch===BR?2:f.v?1:0;
function clash(S,x,m){S.cl={t:CL_T,mt:CL_T,c:[0,0],x,m,k:[clK(S.f[0]),clK(S.f[1])]};S.cw=null;
 for(const f of S.f){f.s='power';f.t=.36;f.done=true;f.g=false;f.orb=0;f.inv=.05;f.y=0;f.vy=0;f.kv=0}}
function clTry(f,o,S,mul){
 const mf=mul*zp(f,ZA),m=[1,1];
 if(o.s==='power'&&!o.done&&clOk(o)){m[f.i]=mf;m[o.i]=mulOf(o)*zp(o,ZA);clash(S,(f.x+o.x)/2,m);return true}
 if(f.ch===BR){const q=S.pr.find(q=>!q.k&&q.ow===o.i);if(q){S.pr=S.pr.filter(z=>z!==q);m[f.i]=mf;m[o.i]=q.m||1;clash(S,q.x,m);return true}}
 return false}
function clUp(S,a,b,dt){const c=S.cl,p=S.f[0],e=S.f[1];
 c.c[0]+=Math.min(4,a.cl||0);c.c[1]+=Math.min(4,b.cl||0);c.t-=dt;
 for(const f of S.f){f.s='power';f.t=.36;f.done=true;f.inv=.05;f.g=false;f.y=0;f.vy=0;f.kv=0;f.dir=S.f[1-f.i].x>f.x?1:-1}
 const tot=c.c[0]+c.c[1],half=Math.max(0,Math.abs(e.x-p.x)/2-24);
 c.x=(p.x+e.x)/2+(e.x>p.x?1:-1)*(tot?(c.c[0]-c.c[1])/tot:0)*half*.85;
 if(c.t>0)return;
 const w=c.c[0]>c.c[1]?0:c.c[1]>c.c[0]?1:-1,ex=S.ex||(S.ex=[]);S.cl=null;
 for(const f of S.f){f.s='idle';f.t=0;f.done=false;f.inv=0}
 if(w<0){ex.push({x:c.x,t:0});ex.push({x:c.x,t:0,k:9,c:11});S.cw={w:-1,t:0};return}
 const f=S.f[w],t=S.f[1-w];
 hurt(t,BEAM*c.m[w]*CL_MUL,f,1);t.kv=f.dir*700;t.vy=300;t.y=.01;
 ex.push({x:t.x,t:0});ex.push({x:t.x,t:0,k:5});ex.push({x:t.x,t:0,k:9,c:11});S.cw={w,t:0}}
const BC_T=3,BC_MUL=1.8,BC_MIN=2.5,isBS=f=>f.hp>0&&f.s==='gbar'&&!(f.y>0)&&(f.ch===GN||f.ch===KR||f.ch===DIU||f.ch===JT||f.ch===PC);
function bcTry(S){if(S.over||S.cl||S.dc||S.bc||S.rb)return;const p=S.f[0],e=S.f[1];
 if(isBS(p)&&isBS(e)&&(e.x-p.x)*p.dir>0&&(p.x-e.x)*e.dir>0&&Math.abs(p.x-e.x)<=GB_R+40)bcStart(S)}
function bcStart(S){const p=S.f[0],e=S.f[1],mid=Math.max(52,Math.min(W-52,(p.x+e.x)/2)),s=p.dir;p.x=mid-s*26;e.x=mid+s*26;
 S.bc={t:BC_T,mt:BC_T,c:[0,0],x:mid,ch:[p.ch,e.ch]};S.cw=null;
 for(const f of S.f){f.inv=.05;f.kv=0;f.cv=0;f.vy=0;f.y=0;f.g=false}
 (S.ex||(S.ex=[])).push({x:mid,t:0,k:16,dir:0})}
function bcUp(S,a,b,dt){const c=S.bc;c.c[0]+=Math.min(4,a.cl||0);c.c[1]+=Math.min(4,b.cl||0);c.t-=dt;
 for(const f of S.f){f.inv=.05;f.mv=0;f.kv=0;f.vy=0;f.y=0;f.g=false;f.dir=S.f[1-f.i].x>f.x?1:-1}
 if(c.t>0)return;
 S.bc=null;for(const f of S.f)f.inv=0;
 const w=c.c[0]>c.c[1]?0:c.c[1]>c.c[0]?1:(Math.random()<.5?0:1),Wn=S.f[w],L=S.f[1-w];
 const tot=Wn.ch===KR?KQ_T:Wn.ch===DIU||Wn.ch===JT||Wn.ch===PC?DB_T:D.gbar,gp=Wn.ch===KR?KQ_GAP:GB_GAP;
 Wn.t=Math.min(Wn.t,tot-BC_MIN);Wn.gn=Math.min(Wn.gn||0,Math.floor(Wn.t/gp));Wn.bcm=BC_MUL;
 L.s='bclost';L.t=0;L.done=true;L.g=false;L.gn=0;L.orb=0;
 S.bw={t:0,w};(S.ex||(S.ex=[])).push({x:L.x,t:0,k:9,c:11})}
function dcTry(S){const p=S.f[0],e=S.f[1];
 if(S.over||S.cl||S.dc||S.rb)return;
 const ok=f=>f.s==='dodge'&&f.t<=DC_WIN+.02&&f.y<AIR&&f.hp>0&&f.dx===f.dir&&!frz(f)&&!(f.bd>0)&&!(f.gr>0);
 if(ok(p)&&ok(e)&&p.dir!==e.dir&&Math.abs(p.t-e.t)<=DC_WIN&&Math.abs(p.x-e.x)<=CR+60)dcStart(S)}
function dcStart(S){const p=S.f[0],e=S.f[1];
 const mid=Math.max(52,Math.min(W-52,(p.x+e.x)/2)),s=p.dir;p.x=mid-s*24;e.x=mid+s*24;
 for(const f of S.f){f.s='dclash';f.t=0;f.done=true;f.g=false;f.orb=0;f.inv=.05;f.y=0;f.vy=0;f.kv=0;f.cv=0;f.dx=0}
 S.dc={t:DC_T,mt:DC_T,c:[0,0],x:mid};S.cw=null;(S.ex||(S.ex=[])).push({x:mid,t:0,k:16,dir:0})}
function dcUp(S,a,b,dt){const c=S.dc,ex=S.ex||(S.ex=[]);
 c.c[0]+=Math.min(4,a.cl||0);c.c[1]+=Math.min(4,b.cl||0);c.t-=dt;
 for(const f of S.f){f.s='dclash';f.t+=dt;f.ph+=dt;f.mv=0;f.inv=.05;f.g=false;f.y=0;f.vy=0;f.kv=0;f.dir=S.f[1-f.i].x>f.x?1:-1}
 if(c.t>0)return;
 S.dc=null;for(const f of S.f)f.inv=0;
 const w=c.c[0]>c.c[1]?0:c.c[1]>c.c[0]?1:-1;
 if(w<0){for(const f of S.f){f.s='hit';f.t=0;f.done=false;f.kv=-f.dir*650;f.vy=220;f.y=.01;ex.push({x:f.x,t:0,k:9,c:11})}return}
 const f=S.f[w];f.s='dcpunch';f.t=0;f.done=false}
function dcHit(f,o,S,mul){
 o.inv=0;o.g=false;hurt(o,DC_DMG*mul*zp(f,ZA),f,1);
 o.s='hit';o.t=0;o.done=false;o.kv=f.dir*DC_KV;o.vy=420;o.y=.01;
 S.rb={t:0,x:o.x,w:f.i};const ex=S.ex||(S.ex=[]);ex.push({x:o.x,t:0,k:16,dir:f.dir});ex.push({x:o.x,t:0,k:9,c:11})}
function lostB(S,q){const o=S.f[q.ow];if(o&&gb(o))(o.lost||(o.lost=[])).push({x:Math.max(20,Math.min(W-20,q.x)),y:q.y||G-84})}
function paralyze(t,src){
 if(t.s==='dodge'&&t.t<.25||t.s==='nika'||t.s==='fuse'||t.inv>0||frz(t))return;
 if(t.g&&(src.x-t.x)*t.dir>0)return;
 t.pz=PARAL_T;t.s='idle';t.t=0;t.g=false;t.orb=0;t.done=false;
 if(PARAL_DMG>0){t.hp=Math.max(0,t.hp-PARAL_DMG);if(!(src.tr>0))src.en=Math.min(100,src.en+PARAL_DMG*.6)}}
function tornado(t,d){
 if(t.s==='dodge'&&t.t<.25||t.s==='nika'||t.s==='fuse'||t.inv>0||t.tw>0)return false;
 t.tw=TORN_T;t.twd=d?1:0;t.twk=d?1:0;t.twb=d?TORN_T/DT_BITES/2:0;t.twn=0;t.pz=0;t.pt=0;t.s='idle';t.t=0;t.g=false;t.orb=0;t.done=false;return true}
function swap(S,i){const a=S.f[i],b=S.bn[i];b.x=a.x;b.dir=a.dir;b.i=i;b.y=0;b.vy=0;b.s='idle';b.t=0;b.done=false;b.g=false;b.pt=0;b.pz=0;b.tw=0;a.pz=0;a.tw=0;a.i=i;a.s='idle';a.t=0;a.g=false;S.f[i]=b;S.bn[i]=a;(S.ex||(S.ex=[])).push({x:b.x,t:0,k:6})}
function mulOf(f){return(f.rgo>0?RG_MUL:1)*(gb(f)?1+BALL_BUFF*(f.balls||0):1)*(f.mon>0?MG_MUL:1)*(f.tr>0?1.5:1)*(f.haki>0?HAKI_M:1)*(hs(f,6)&&f.hp<=f.mhp*.5?1.5:1)*(FZ(f.ch)?FU_BASE*(f.ov>0?1.4:1):1)}
function sting(t,d,src){const s=t.s,tt=t.t,dn=t.done,x=t.x,ob=t.orb;hurt(t,d,src,0,1);if(t.s==='hit'&&s!=='hit'){t.s=s;t.t=tt;t.done=dn;t.x=x;t.orb=ob}}
function gscSpawn(S,ow,ex){const a=S.gsc||(S.gsc=[]);for(let k=0;k<GXS_N;k++)a.push({x:Math.max(28,Math.min(W-28,ex+(k-(GXS_N-1)/2)*16)),ow,t:GXS_T,cd:0,dir:1,mv:0,bt:0,u:0,k,sd:0})}
// Pedras Gravitacionais (C-Moon, R): 3 pedras gigantes sobem do chão; a 3ª é mandada pra cima e some;
// as outras 2 são jogadas no oponente (uma nele e outra 30px atrás); a 3ª despenca na cabeça dele e o deixa stunado (zzz)
function gkHit(q,o,r){const by=o.y||0,dy=q.h<by?by-q.h:q.h>by+GK_BH?q.h-by-GK_BH:0;return Math.hypot(q.x-o.x,dy)<r}
function gkBreak(S,q,hit){(S.gd||(S.gd=[])).push({x:q.x,h:Math.max(q.h,GK_R*.6),t:0,sd:Math.random()*6});if(hit)(S.ex||(S.ex=[])).push({x:q.x,t:0,k:5});q.ph='dead'}
function gkSting(o,d,f){const s=o.s,t=o.t,dn=o.done,x=o.x,ob=o.orb;hurt(o,d,f,1,1);if(o.s==='hit'&&s!=='hit'){o.s=s;o.t=t;o.done=dn;o.x=x;o.orb=ob}}
function gkStun(o){o.g=false;o.s='idle';o.t=0;o.done=false;o.orb=0;o.st=Math.max(o.st||0,GK_STUN);o.tsm=0;if(!(o.cmi>0)){o.cgs=0;o.zz=GK_STUN}}
function gkSpawn(S,f){const d=f.dir,cl=v=>Math.max(GK_R,Math.min(W-GK_R,v)),hl=S.hl||(S.hl=[]);
 const r=[{dx:70,top:128},{dx:165,top:176},{dx:-75,top:150}].map((p,k)=>{const x=cl(f.x+d*p.dx);hl.push({x,t:0});return{k,x,h:GK_R*.5,h0:GK_R*.5,top:p.top,ph:'rise'}});
 (S.gk||(S.gk=[])).push({ow:f.i,t:f.t,d,r})}
function gkUp(S,dt){
 if(S.hl)S.hl=S.hl.filter(h=>(h.t+=dt)<HL_T);
 if(S.gd)S.gd=S.gd.filter(e=>(e.t+=dt)<.9);
 if(!S.gk)return;
 S.gk=S.gk.filter(c=>{c.t+=dt;const f=S.f[c.ow],o=S.f[1-c.ow],[ra,rb,r3]=c.r;
  const thr=(q,tx)=>{const dx=tx-q.x,dh=GK_R-q.h,n=Math.hypot(dx,dh)||1;q.vx=dx/n*GK_SPD;q.vh=dh/n*GK_SPD;q.ph='fly'};
  if(!c.n1&&c.t>=GK_THROW){c.n1=1;c.tx=o.x;thr(ra,c.tx)}
  if(!c.n2&&c.t>=GK_THROW+GK_GAP){c.n2=1;thr(rb,c.tx+(c.tx>=f.x?1:-1)*GK_BACK)}
  if(!c.n3&&c.t>=GK_FALL){c.n3=1;r3.ph='fall';r3.x=Math.max(GK_R,Math.min(W-GK_R,o.x));r3.h=250+GK_R+50;r3.vh=-300}
  for(const q of c.r){
   if(q.ph==='rise'){const u=Math.max(0,Math.min(1,(c.t-GK_RIP)/GK_RISE));q.h=q.h0+(q.top-q.h0)*u*(2-u);if(u>=1)q.ph='hover'}
   else if(q.ph==='hover'){q.h=q.top+Math.sin(c.t*5+q.k*2.1)*3;if(q.k===2&&c.t>=GK_UP){q.ph='up';q.vh=200}}
   else if(q.ph==='up'){q.vh+=3400*dt;q.h+=q.vh*dt;if(q.h>250+GK_R+30)q.ph='away'}
   else if(q.ph==='fly'){q.x+=q.vx*dt;q.h+=q.vh*dt;
    if(o.hp>0&&hitOk2(o)&&gkHit(q,o,GK_HW)){gkSting(o,GK_DMG,f);gkBreak(S,q,1)}
    else if(q.h<=GK_R+2)gkBreak(S,q,0)
    else if(q.x<-GK_R||q.x>W+GK_R)q.ph='dead'}
   else if(q.ph==='fall'){q.vh-=1800*dt;q.h+=q.vh*dt;
    if(o.hp>0&&hitOk2(o)&&gkHit(q,o,GK_HW)){const ox=o.x;hurt(o,GK_DMG,f,1,1);o.x=ox;if(o.hp>0)gkStun(o);gkBreak(S,q,1)}
    else if(q.h<=GK_R)gkBreak(S,q,0)}}
  return c.r.some(q=>q.ph!=='dead')})}
function strike(f,o,S){
 const mul=mulOf(f);
 {const R={jab:[f.orb>0?76:armR(f),f.orb>0?ORB:f.ch===3&&f.cmb===4?8:5],heavy:[f.orb>0?76:armR(f),f.orb>0?ORB:6],tail:[TAILR,TAIL_DMG],fstrike:[120,20],stop:[75,STOP_DMG],gsoul:[GS_R,GS_DMG]}[f.s];
  if(R)rpArea(S,f.i,f.x,R[0],R[1]*mul);
  if(f.s==='power'&&f.ch===2)rpArea(S,f.i,f.x,BAZR,BAZ*mul,f.dir);
  if(f.s==='power'&&f.ch===BR)rpArea(S,f.i,f.x,W,20*mul,f.dir)}
 if(f.s==='disc'){if((o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<DISC_R&&o.y<AIR&&o.hp>0&&hitOk(o,f)&&!(o.g&&(f.x-o.x)*o.dir>0)&&!(o.ns>0)){o.ns=PG_NS;o.s='idle';o.t=0;o.done=false;o.orb=0;o.g=false;const dk={x:o.x,t:0,k:42,d:f.dir,oy:o.y||0,ger:!!(o.ger||(o.gxp&&o.gxp.ger)),pi:(o.pc&&o.pc.length?o.pc.slice(0,2):[pk(o)])};if(hasStand(o)){dk.stay=1;dk.rx=Math.min(W-14,o.x-f.dir*7+34);o.dsc=dk}else(S.ex||(S.ex=[])).push(dk)}return}
 if(f.s==='dcpunch'){dcHit(f,o,S,mul);return}
 if(f.s==='stop'){if((o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<75&&o.y<AIR){const blk=o.g&&(f.x-o.x)*o.dir>0,hp0=o.hp;hurt(o,STOP_DMG*mul,f,0,0);if(o.hp<hp0&&!blk&&o.hp>0){o.s='hit';o.t=0;o.done=false;o.orb=0;o.g=false;o.kv=f.dir*STOP_KV;o.vy=STOP_VY;o.y=.01}(S.ex||(S.ex=[])).push({x:o.x,t:0})}return}
 if(f.s==='knife'){const n=Math.min(KN_MAX,f.kn||0);f.kn=0;if(n>0)S.pr.push({x:f.x+f.dir*34,dir:f.dir,ow:f.i,k:29,n});return}
 if(f.s==='kcar'){S.pr.push({x:f.x+f.dir*34,dir:f.dir,ow:f.i,k:23});return}
 if(f.s==='btd'){S.pr.push({x:f.x+f.dir*30,dir:f.dir,ow:f.i,k:24});return}
 if(f.s==='gheal'){f.hp=Math.min(f.mhp,f.hp+GXH_HEAL);(S.ex||(S.ex=[])).push({x:f.x,t:0,k:27});return}
 if(f.s==='gscor'){S.pr.push({x:f.x+f.dir*30,x0:f.x+f.dir*30,dir:f.dir,ow:f.i,k:25,ph:0,t:0,ox:f.x+f.dir*GXS_TIP});return}
 if(f.s==='gsoul'){if((o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<GS_R&&o.y<AIR&&!(o.sl>0)&&!(o.bd>0)&&!(o.gr>0)&&hitOk(o,f)){const n=f.scn||0,blk=o.g&&(f.x-o.x)*o.dir>0,ex=S.ex||(S.ex=[]);
  if(n>=GS_N){f.scn=0;hurt(o,GS_DMG*mul*zp(f,ZA),f,0,0);o.sl=GS_T;o.pt=o.pz=o.tw=0;o.s='idle';o.t=0;o.g=false;o.orb=0;o.done=false;ex.push({x:o.x,t:0,k:17})}
  else{f.scn=n+1;hurt(o,GS_DMG*mul*zp(f,ZA),f,0,0);if(!blk){o.s='hit';o.t=0;o.done=false;o.orb=0;o.kv=f.dir*GS_KV;o.vy=GS_VY;o.y=.01;ex.push({x:o.x,t:0,k:5});ex.push({x:o.x,t:0,k:9,c:11})}}}return}
 if(o.y>=AIR&&['tail','jab','heavy'].includes(f.s))return;
 if(o.tw>0&&((f.s==='heavy'||f.s==='jab')&&!(f.orb>0)))return;
 if(f.s==='bdpunch'){if((o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<BD_R&&o.y<AIR&&!(o.bd>0)&&hitOk(o,f)){o.bd=BD_T;o.bdm=BD_T;o.pt=o.pz=o.tw=0;o.s='idle';o.t=0;o.g=false;o.orb=0;o.done=false;f.s='beatdown';f.t=0;f.done=false;f.bdn=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}return}
 if(f.s==='ibpunch'){if((o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<IB_R&&o.y<AIR&&!(o.bd>0)&&hitOk(o,f)){o.bd=IB_T;o.bdm=IB_T;o.pt=o.pz=o.tw=0;o.s='idle';o.t=0;o.g=false;o.orb=0;o.done=false;f.x=Math.max(28,Math.min(W-28,o.x-f.dir*46));f.s='ibeat';f.t=0;f.done=false;f.ibn=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5});S.ex.push({x:f.x,t:0,k:15})}return}
 if(f.s==='rball'){S.pr.push({x:f.x+f.dir*34,dir:f.dir,ow:f.i,k:6});return}
 if(f.s==='acerto'){S.pr.push({x:f.x+f.dir*30,y:G-128,vx:f.dir*140,vy:-170,dir:f.dir,ow:f.i,k:8,life:5});return}
 if(f.s==='torn'){const x0=f.x+f.dir*30,T=.5;S.pr.push({x:x0,y:G-128,vx:(o.x-x0)/T,vy:(98-.5*TG*T*T)/T,dir:f.dir,ow:f.i,k:16,l:0,d:isDio(f)?1:0});return}
 if(f.s==='fstrike'){if((o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<120&&o.y<AIR)hurt(o,20*mul,f);(S.ex||(S.ex=[])).push({x:f.x+f.dir*70,t:0,k:9,c:f.ch});return}
 if(f.s==='tail'){if((o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<TAILR)hurt(o,TAIL_DMG*mul,f);return}
 if(f.s==='raio'){S.pr.push({x:f.x,y:20,dir:f.dir,ow:f.i,k:3,m:mul,life:5});return}
 if(f.s==='rasen'){S.pr.push({x:f.x+f.dir*40,dir:f.dir,ow:f.i,k:2,m:mul});return}
 if(f.s==='throw'){S.pr.push({x:f.x+f.dir*30,dir:f.dir,ow:f.i,k:1,m:mul});return}
 if(f.s==='power'){if(clOk(f)&&!S.cl&&o.y<AIR&&f.y<AIR&&clTry(f,o,S,mul))return;if(f.ch===BR){let L=f.dir>0?W-f.x:f.x;if((o.x-f.x)*f.dir>0&&o.y<AIR){L=Math.abs(o.x-f.x);hurt(o,20*mul*zp(f,ZA),f,1);(S.ex||(S.ex=[])).push({x:o.x,t:0})}f.lzl=L;return}if(f.ch===GI){S.pr.push({x:f.x+f.dir*30,dir:f.dir,ow:f.i,k:7});return}if(isDio(f)){S.pr.push({x:f.x+f.dir*30,dir:f.dir,ow:f.i,k:17});return}if(FZ(f.ch)){S.pr.push({x:f.x+f.dir*34,dir:f.dir,ow:f.i,k:5,fz:f.ch,m:mul*zp(f,ZA)});return}if(f.ch===3){S.pr.push({x:f.x+f.dir*30,dir:f.dir,ow:f.i,k:4});return}if(f.ch===2){if(o.y<AIR&&(o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<BAZR)hurt(o,BAZ*mul,f,1);return}if(f.ch===1)f.orb=6;else S.pr.push({x:f.x+f.dir*34,dir:f.dir,ow:f.i,m:mul*zp(f,ZA),v:f.v?1:0});return}
 const orb=(f.s==='jab'||f.s==='heavy')&&f.orb>0,cmb=f.ch===3&&f.s==='jab'?f.cmb:0,r=orb?76:cmb===4?92:armR(f);
 if(orb)f.orb=0;
 if((o.x-f.x)*f.dir>-12&&Math.abs(o.x-f.x)<r){if(orb)hurt(o,ORB*mul,f,1,1);else{const ok=hs(f,3)&&hitOk(o,f),hp0=o.hp;hurt(o,(cmb===4?8:cmb===3?6:5)*mul*zp(f,ZP),f);if(f.ch===3&&(f.s==='jab'||f.s==='heavy')&&cmb!==4&&o.hp<hp0){o.cs=f.s==='heavy'?.55:.42;o.csd=f.s==='heavy'?2:f.lh?1:0;o.csf=f.dir}if(cmb===3&&o.hp<hp0&&!(o.g&&(f.x-o.x)*o.dir>0)){o.pbl=Math.max(o.pbl||0,1.5);o.pbd=0;f.x2=1}if(cmb===4&&o.hp<hp0&&!(o.g&&(f.x-o.x)*o.dir>0)){o.s='hit';o.t=0;o.done=false;o.g=false;o.kv=f.dir*950;o.vy=340;o.y=Math.max(o.y,.01)}if(ok)dinoHit(f,o,S);if(f.ch===KR&&!(o.bm>0)&&o.hp<hp0&&++f.kh>=KQ_BOOM_N&&o.hp>0){f.kh=0;f.kb=1;o.bm=KQ_FUSE;o.bmo=f.i;o.s='idle';o.t=0;o.done=false;o.orb=0;o.g=false}}if(hs(f,2)&&f.haki<=0&&++f.hk>=4){f.hk=0;f.haki=HAKI_T}}}
/* hitbox = até onde o braço DESENHADO chega [jab, soco forte], medido nos quadros do jogo, + meio corpo do alvo */
const ARM_ST={8:[102,118],9:[109,124],10:[112,128],11:[109,125],12:[108,124]},ARM_CH={1:[81,61],3:[57,57],6:[61,41]},BODY=14;
function armR(f){const p=f.ns>0?0:[8,9,10,11,12].find(p=>hs(f,p)),a=!p?ARM_CH[f.ch]||[57,37]:f.mih?[110,126]:f.cm&&p===12?[116,134]:f.ger&&p===8?[111,128]:ARM_ST[p];return Math.max(55,a[f.s==='jab'?0:1]+BODY)}
function step(f,o,i,dt,S){
 const q=f.qte;if(q){if(q.e>0)q.e-=dt;
  if(i&&i.qn&&i.qn!==f.qlast){f.qlast=i.qn;if(i.qk===q.s[q.n]+1)q.n++;else{q.n=0;q.e=.35}}
  if(q.n>=5&&f.hp>0&&!(f.ns>0)){const p=[8,9,10,11,12].find(p=>hs(f,p));if(p)S.stk={t:0,v:f.i,a:1-f.i,p}}
  if(q.n>=5||f.hp<=0)f.qte=null}
 if(f.dsc)f.dsc.t+=dt;
 if(f.ns>0){f.ns=Math.max(f.dsc?.001:0,f.ns-dt);if(hasStand(f)&&i)i=Object.assign({},i,{pw:0,sp:0,sp2:0,sp3:0,sp4:0,sp5:0,d:0,ju:0,g:0,awk:0,nk:0,tg:0,fu:0,cl:0})}
 if(f.inver>0){f.inver=Math.max(0,f.inver-dt);if(i){i=Object.assign({},i);if(i.pw||i.sp||i.sp2||i.sp3||i.sp4){i.pw=i.sp=i.sp2=i.sp3=i.sp4=0;i[['pw','sp','sp2'][Math.random()*3|0]]=1}}}
 if((f.qte||o.qte)&&i)i=Object.assign({},i,{jb:0,hv:0,pw:0,sp:0,sp2:0,sp3:0,sp4:0,sp5:0,nk:0,fu:0,awk:0});/* faca presa: ninguém ataca até tirar */
 if(f.ch===35&&i)i=Object.assign({},i,{hv:0,pw:0,sp:0,sp2:0,sp3:0,sp4:0,sp5:0,nk:0,fu:0,awk:0});/* Funny Valentine: só anda */
 if(f.mon>0&&!(f.dn>0)&&i)i={l:i.l,r:i.r,g:i.g,ju:i.ju,jb:i.jb,hv:i.hv,d:i.d,qn:i.qn,qk:i.qk};/* Monstro: anda, pula, soca, esquiva e defende (sem habilidades) */
 if(f.dn>0&&i)i={l:i.l,r:i.r,ju:i.ju,qn:i.qn,qk:i.qk};/* virou dinossauro: só anda e pula */
 if(f.ch===3&&i)i=Object.assign({},i,{sp4:0,sp5:0});/* Diego: garra, barragem, revólver e fazendeiros (habilidades 1, 2, 3 e 4) */
 if(f.mih&&f.ch===PC&&i)i=Object.assign({},i,{mu:i.sp3,mk5:i.sp4,ms:i.sp,acl:i.sp2,sp:0,sp2:0,sp3:0,sp4:0,sp5:0,nk:0,fu:0,awk:0});/* Made in Heaven: soco (M1), soco forte (M2) e FACAS (E) */
 if(f.cm&&f.ch===PC&&i){if(i.sp3)f.gdv=f.gdv?0:1;if(i.sp4&&!(f.lv>0)&&f.en>=LV_COST&&f.hp>0&&f.s==='idle'&&!frz(f)){f.en-=LV_COST;f.lv=LV_T}i=Object.assign({},i,{sp3:0,sp4:0,nk:0,fu:0})}
 if(f.cgs&&!(f.st>0))f.cgs=0;if(f.zz>0&&!(f.st>0))f.zz=0;
 const aclK=f.acl>0&&/^(jab|heavy|mhknife|mhspin|dodge)$/.test(f.s)?ACL_ATK:1;if(f.acl>0){f.acl=Math.max(0,f.acl-dt);if(f.acl<=0)f.aclEnd=1}f.t+=dt*aclK*(f.ch===3&&f.s==='jab'?(f.cmb===4?.55:f.cmb===3?.6:1):1);f.ph+=dt;f.mv=0;if(f.cmi>0)f.cmi=Math.max(0,f.cmi-dt);if(f.mhh>0)f.mhh=Math.max(0,f.mhh-dt);if(f.skbl>0)f.skbl-=dt;if(f.lv>0)f.lv=Math.max(0,f.lv-dt);if(f.imp>0)f.imp=Math.max(0,f.imp-dt);if(f.y>0||f.vy>0){f.vy-=JG/(lvOn(f)?LV_JUMP:1)*dt;f.y+=f.vy*dt;if(f.y<=0){f.y=0;f.vy=0}}
 if(f.kv){f.x=Math.max(28,Math.min(W-28,f.x+f.kv*dt));f.kv*=Math.max(0,1-3.5*dt);if(Math.abs(f.kv)<15)f.kv=0}
 if(f.rpc>0)f.rpc=Math.max(0,f.rpc-dt);if(f.cs>0)f.cs=Math.max(0,f.cs-dt);if(f.hf>0)f.hf=Math.max(0,f.hf-dt);if(f.haki>0)f.haki=Math.max(0,f.haki-dt);if(f.inv>0)f.inv=Math.max(0,f.inv-dt);if(pcAtk(f))f.inv=Math.max(f.inv||0,.04);if(f.ch===IP&&(f.s==='dempsey'||f.s==='gazela'||f.s==='ibpunch'||f.s==='ibeat'||f.s==='ifig'))f.inv=Math.max(f.inv||0,.04);if(f.ch===GN){if(f.s==='jab'||f.s==='heavy'||f.s==='gbar'||f.s==='gsoul'){if(f.s!==f.gps||f.t<(f.glt||0))f.ghit=0;f.gps=f.s;f.glt=f.t;if(!f.ghit)f.inv=Math.max(f.inv||0,.04)}else{f.gps=null;f.ghit=0}}if(f.ov>0)f.ov=Math.max(0,f.ov-dt);if(f.swt>0){f.swt=Math.max(0,f.swt-dt);f.sdal=f.swt>0?Math.max(.001,1-f.swt/.3):null}if(f.tsm&&!(f.st>0))f.tsm=0;if(f.dn>0){f.dn=Math.max(0,f.dn-dt);if(f.dn<=0)(S.ex||(S.ex=[])).push({x:f.x,t:0,k:12})}mgTick(S,f,dt);
 if(f.tr>0){f.en=Math.max(0,f.en-DRAIN*dt);if(f.en<=0)f.tr=0}else if(!((f.ch===GN||f.ch===KR||f.ch===DIU||f.ch===JT||f.ch===PC)&&f.s==='gbar')&&f.s!=='cgbar'&&!(f.ch===JT&&f.s==='iggy'&&f.t<IG_E)&&!(f.ch===JT&&f.s==='jbeat')&&!(f.ch===JT&&(f.s==='sfinger'||f.s==='sfseq'||f.s==='skull')))f.en=Math.min(100,f.en+(FZ(f.ch)?9:f.ch===GN?GB_REGEN:6)*dt);if(f.orb>0)f.orb-=dt;
 if(f.bm>0){f.bm=Math.max(0,f.bm-dt);if(f.bm<=0){const kq=S.f[f.bmo];f.hp=Math.max(0,f.hp-KQ_BOOM);f.s='hit';f.t=0;f.done=false;f.kv=(kq?kq.dir:-f.dir)*450;f.vy=320;f.y=.01;(S.ex||(S.ex=[])).push({x:f.x,t:0,k:22})}}
 if(frz(f)){if((f.ch===GI||isDio(f))&&!f.done&&(f.s==='power'||f.s==='torn'||f.s==='acerto'))(f.lost||(f.lost=[])).push({x:f.x,y:G-30});f.pt=Math.max(0,(f.pt||0)-dt);f.pz=Math.max(0,(f.pz||0)-dt);f.tw=Math.max(0,(f.tw||0)-dt);f.st=Math.max(0,(f.st||0)-dt);f.zz=Math.max(0,(f.zz||0)-dt);if(f.sl>0){f.sl=Math.max(0,f.sl-dt);if(f.sl<=0)(S.ex||(S.ex=[])).push({x:f.x,t:0,k:17})}if(f.fin>0){f.fin=Math.max(0,f.fin-dt);if(f.fin<=0)f.fk=0}f.g=false;f.s='idle';f.t=0;f.done=false;f.dir=o.x>f.x?1:-1;return}
 if(f.s!=='idle'&&f.t>=(f.ch===KR&&f.s==='gbar'?KQ_T:(f.ch===DIU||f.ch===JT||f.ch===PC)&&f.s==='gbar'?DB_T:D[f.s])){f.s='idle';f.t=0}
 // pegar o disco (0,5s pega, 1,35s o stand volta, 1,5s levanta)
 if(f.dsc&&f.s==='idle'&&f.ns<=.001&&!(f.y>0)&&f.hp>0&&Math.abs(f.x-f.dsc.rx)<=30){f.s='pick';f.t=0;f.done=true;if(Math.abs(f.dsc.rx-f.x)>3)f.dir=f.dsc.rx>f.x?1:-1}
 if(f.s==='pick'){f.g=false;if(f.dsc&&f.t>=1.35){f.dsc=null;f.ns=0}if(f.t>=1.5){f.s='idle';f.t=0;f.done=false}}
 f.g=false;
 if(f.ch===JT){if(f.rgo>0){f.rgo=Math.max(0,f.rgo-dt);f.rg=100*f.rgo/RG_T;if(f.rgo<=0)f.rg=0}else if((f.rg||0)>=99.9){f.rgo=RG_T;f.rg=100}}
  if(f.s==='jbeat'){f.inv=Math.max(f.inv||0,.05);f.g=false;
   if(!f.jbm&&f.t>=JB_MV){f.jbm=1;f.dir=o.x>f.x?1:-1;f.x=Math.max(28,Math.min(W-28,o.x-f.dir*64));f.y=0;f.vy=0}
   while((f.jbn||0)<JB_N&&f.t>=JB_ST+((f.jbn||0)+.5)*JB_GAP){f.jbn=(f.jbn||0)+1;if(o.hp>0&&!pcAtk(o))o.hp=Math.max(0,o.hp-JB_TICK*mulOf(f))}
   if(!f.jbf&&f.t>=JB_FIN){f.jbf=1;if(o.hp>0&&!pcAtk(o))o.hp=Math.max(0,o.hp-JB_FD*mulOf(f));o.g=false;o.s='hit';o.t=0;o.done=false;o.orb=0;o.kv=f.dir*950;o.vy=380;o.y=.01;const ex=S.ex||(S.ex=[]);ex.push({x:o.x,t:0});ex.push({x:o.x,t:0,k:9,c:11})}}
  if(f.s==='iggy'){if(f.t<IG_REL)f.dir=o.x>f.x?1:-1;
   if(!f.igh&&f.t>=IG_S){f.igh=(o.hp>0&&hitOk2(o)&&!frz(o))?1:-1;if(f.igh===1){o.g=false;o.hp=Math.max(0,o.hp-IG_DMG);o.s='idle';o.t=0;o.done=false;o.orb=0}}
   if(f.igh===1&&f.t>=IG_E){f.igh=2;o.st=IG_STUN;o.tsm=0;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0}}
  if(f.s==='cmpunch'){f.dir=o.x>f.x?1:-1;f.g=false;const can=o.hp>0&&!(o.s==='nika'||o.s==='fuse'||o.inv>0)&&!frz(o)&&o.y<AIR,tx=Math.max(28,Math.min(W-28,f.x+f.dir*CMP_REACH));
    if(!f.cmh&&can&&f.t>=CMP_P0&&Math.abs(o.x-f.x)>CMP_REACH){if(!f.cmp){f.cmp=1;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:6})}const left=CMP_HIT-f.t;o.x+=(tx-o.x)*(left>dt?dt/left:1)}
    if(!f.cmh&&f.t>=CMP_HIT){f.cmh=can?1:-1;if(can){if(Math.abs(o.x-f.x)>CMP_REACH)o.x=tx;if(f.cmv){o.hp=Math.max(0,o.hp-16*mulOf(f));o.g=false;o.s='hit';o.t=0;o.done=false;o.orb=0;o.kv=f.dir*1200;o.vy=330;o.y=.01;o.inver=8;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:6})}else{o.hp=Math.max(0,o.hp-CMP_DMG*mulOf(f));o.g=false;o.s='idle';o.t=0;o.done=false;o.orb=0;o.st=CMP_STUN;o.tsm=0;o.cmi=CMP_STUN;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:6})}}}}
  if(f.s==='cmimp'){f.g=false;if(!f.emh)f.dir=o.x>f.x?1:-1;const tx=Math.max(28,Math.min(W-28,f.x+f.dir*EM_REACH));
    if(!f.emh){const can=o.hp>0&&!(o.s==='nika'||o.s==='fuse'||o.inv>0||o.s==='dodge'&&o.t<.25)&&!(o.bd>0)&&!(o.gr>0)&&o.y<AIR;
     if(can&&f.t>=CMP_P0&&Math.abs(o.x-f.x)>EM_REACH){const left=EM_HIT-f.t;o.x+=(tx-o.x)*(left>dt?dt/left:1)}
     if(f.t>=EM_HIT){f.emh=can?1:-1;if(can){o.hp=Math.max(0,o.hp-EM_DMG*mulOf(f));o.pbl=Math.max(o.pbl||0,EM_BLD_T);o.pbd=0;o.st=EM_OUT-EM_HIT+EM_STUN;o.tsm=0;o.cmi=0;o.orb=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:6})}}}
    // preso no braço: o C-Moon segura o oponente levantado até puxar o braço de volta
    if(f.emh===1){if(f.t<EM_OUT){f.x=Math.max(28,Math.min(W-28,tx-f.dir*EM_REACH));o.x=tx;o.y=EM_LIFT;o.vy=0;o.kv=0;o.s='idle';o.t=0;o.done=false;o.g=false;o.imp=.06}
     else if(!f.emr){f.emr=1;o.imp=0;o.kv=f.dir*260}}}
  if(f.s==='cgrock'){f.g=false;if(f.t<GK_THROW)f.dir=o.x>f.x?1:-1;
   if(!f.rks&&f.t>=GK_RIP){f.rks=1;gkSpawn(S,f)}}
  if(f.s==='cgbar'){f.g=false;
   // o C-Moon sai do Pucci e anda até o oponente; o tempo da barragem (f.t) só começa a contar quando ele chega
   if(!f.cgw){const tg=Math.max(40,Math.abs(o.x-f.x)-34);f.cgwt=(f.cgwt||0)+dt;f.cgsx=(f.cgsx==null?-30:f.cgsx)+CG_WSPD*dt;f.t=0;if(f.cgsx>=tg||f.cgwt>=CG_WMAX){f.cgsx=tg;f.cgw=1}}
   const front=(o.x-f.x)*f.dir>0&&o.y<AIR;
   while((f.cgn||0)<CG_N&&f.t>=.15+(f.cgn||0)*CG_GAP){f.cgn=(f.cgn||0)+1;if(o.hp>0&&front){const ox=o.x;hurt(o,(CG_DMG-15)/CG_N,f,0,1);if(!frz(o))o.x=ox}}
   if(!f.cgf&&f.t>=CG_FIN){f.cgf=1;if(o.hp>0&&front&&hitOk2(o)){const hp0=o.hp;hurt(o,15,f,0,1);
     if(o.hp<hp0){o.g=false;o.s='idle';o.t=0;o.done=false;o.orb=0;o.kv=f.dir*CG_KV;o.vy=380;o.y=Math.max(o.y,.01);o.st=Math.max(o.st||0,CG_ST);o.tsm=0;o.cgs=1;const ex=S.ex||(S.ex=[]);ex.push({x:o.x,t:0});ex.push({x:o.x,t:0,k:9,c:11})}}}}
   // Guarda armado (C-Moon): 3 tiros depois que a arma é tomada
   if(f.s==='cgguard'){f.dir=o.x>f.x?1:-1;while((f.pbn||0)<3&&f.t>=1.65+(f.pbn||0)*.3){f.pbn=(f.pbn||0)+1;S.pr.push({x:f.x+f.dir*74,dir:f.dir,ow:f.i,k:31})}}
   if(f.s==='mhspin'){f.g=false;f.inv=Math.max(f.inv||0,.05);
    if(!f.msh){const p=msPos(f,o,f.t);f.x=Math.max(28,Math.min(W-28,p.x));f.mz=p.z}/* gira em volta do inimigo */
    f.dir=o.x>f.x?1:-1;
    if(!f.msh&&f.t>=MS_HIT){f.msh=-1;f.mz=1;/* golpe final: perfura o peito */
     if(o.hp>0&&hitOk2(o)&&!(o.bd>0)&&!(o.gr>0)&&o.y<AIR&&Math.abs(o.x-f.x)<90){f.msh=1;/* empalado: 40 de dano exatos (atravessa guarda e redução) + stun + sangramento */
      o.hp=Math.max(0,o.hp-MS_DMG*mulOf(f));o.mhh=MS_HOLE_T;
      if(o.hp>0){o.st=Math.max(o.st||0,MS_STUN);o.tsm=0;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0;o.pbl=Math.max(o.pbl||0,MS_BLD_T);o.pbd=0}
      (S.ex||(S.ex=[])).push({x:o.x,t:0,k:40})}}}
   if(f.s==='mhult')mhUlt(f,o,dt,S);
   if(f.s==='mhsk')mhSkull(f,o,dt,S);
   if(f.s==='mhknife'){f.g=false;f.inv=Math.max(f.inv||0,.05);
    if(f.t<MK_RUN){const u=f.t/MK_RUN,sp=140+1100*u*u;f.dir=f.mkd||1;if((o.x-f.x)*f.dir<0||Math.abs(o.x-f.x)>50)f.x=Math.max(28,Math.min(W-28,f.x+f.dir*sp*dt*aclK))}/* acelera até sumir */
    else if(f.t<MK_APP){f.dir=f.mkd||1}/* fora do jogo */
    else{
     if(!f.mka){f.mka=1;const od=o.dir||1;let bx=o.x-od*MK_BEH;if(bx<28||bx>W-28)bx=o.x+od*MK_BEH;f.x=Math.max(28,Math.min(W-28,bx))}/* aparece atrás do inimigo */
     f.dir=o.x>f.x?1:-1;
     while((f.mkn||0)<MK_N&&f.t>=MK_T0+(f.mkn||0)*MK_GAP){const k=f.mkn=(f.mkn||0)+1;S.pr.push({k:32,ow:f.i,sx:f.x+f.dir*22,sy:G-(f.y||0)-96+((k-1)%3)*9,tx:o.x,ty:G-(o.y||0)-70,t:0,fl:MK_FLY/(f.acl>0?ACL_ATK:1),dir:f.dir})}}}
   if(f.s==='pshoot'){f.dir=o.x>f.x?1:-1;while((f.pbn||0)<PS_N&&f.t>=PS_T0+(f.pbn||0)*PS_GAP){f.pbn=(f.pbn||0)+1;S.pr.push({x:f.x+f.dir*74,dir:f.dir,ow:f.i,k:30})}}
  if(f.ch===JT&&(f.s==='sfinger'||f.s==='sfseq')){f.inv=Math.max(f.inv||0,.05);f.g=false;const sq=f.s==='sfseq',HT=sq?SQ_ST:SF_HIT;if(!f.sfh)f.dir=o.x>f.x?1:-1;
   if(!f.sfh&&f.t>=HT){const ok=o.hp>0&&hitOk2(o)&&!frz(o)&&(o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<=SF_R&&o.y<AIR;f.sfh=ok?1:-1;f.sfn=0;
    if(ok&&!sq){o.hp=Math.max(0,o.hp-SF_DMG*mulOf(f));o.g=false;o.s='idle';o.t=0;o.done=false;o.orb=0;if(Math.abs(o.x-f.x)<=SF_NEAR)o.kv=f.dir*SF_KV;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:40})}}
   if(f.sfh===1&&sq){while(f.sfn<SQ_N&&f.t>=SQ_ST+f.sfn*SQ_GAP){f.sfn++;if(o.hp>0){o.hp=Math.max(0,o.hp-SQ_DMG*mulOf(f));o.g=false;o.s='idle';o.t=0;o.done=false;o.orb=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:41,n:f.sfn});if(f.sfn===SQ_N&&Math.abs(o.x-f.x)<=SF_NEAR)o.kv=f.dir*SF_KV}}}}
  if(f.ch===JT&&f.s==='skull'){f.inv=Math.max(f.inv||0,.05);f.g=false;
   if(!f.skh){if(f.t>=.15){const gap=(o.x-f.x)*f.dir;if(gap>0&&gap<=64&&o.hp>0&&hitOk2(o)&&!frz(o)&&o.y<AIR){f.skh=1;f.skt=f.t;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0;o.kv=0}
      else{f.x=Math.max(28,Math.min(W-28,f.x+f.dir*(gap>62?Math.min(620*dt,gap-62):620*dt)));if(f.t>=.65)f.skh=-1}}}
   else if(f.skh===-1){if(f.t>=.9){f.s='idle';f.t=0}}
   else{const u=f.t-f.skt;if(!f.skd&&u>=SB_HIT){f.skd=1;if(!pcAtk(o))o.hp=Math.max(0,o.hp-SB_DMG*mulOf(f));o.skbl=4}
    if(!f.skl&&u>=SB_FLY){f.skl=1;o.s='hit';o.t=0;o.kv=f.dir*SB_KV;o.vy=240}
    if(u>=SB_FLY+.25){f.s='idle';f.t=0}}}
  if(f.s==='stop'){f.dir=o.x>f.x?1:-1;const T=f.t;if((T>=.285&&T<.475)||(T>=.50&&T<.64)){const gap=Math.abs(o.x-f.x);if(gap>46)f.x+=f.dir*Math.min(gap-46,700*dt);f.x=Math.max(28,Math.min(W-28,f.x))}}
 if(f.s==='cgbar'&&f.t<CG_FIN-.25||f.s==='gbar'&&(f.ch===GN||f.ch===KR||f.ch===DIU||f.ch===JT||f.ch===PC)){f.dir=o.x>f.x?1:-1;const m=(i.r?1:0)-(i.l?1:0);f.x+=m*105*dt;f.mv=m*f.dir}
 if(f.s==='idle'||f.s==='hit'){
  if(f.s==='idle'){f.dir=o.x>f.x?1:-1;
  if(i.g)f.g=true;else{const m=(i.r?1:0)-(i.l?1:0);f.x+=m*105*(f.acl>0?ACL_SPD:lvOn(f)?LV_SPD:1)*dt;f.mv=m*f.dir}}
  const c=cof(f).cost;
  if(i.ju&&f.s==='idle'&&!(f.y>0)){f.vy=JV;f.y=.01}
  if(i.d&&f.s==='idle'){const m=(i.r?1:0)-(i.l?1:0),toE=o.x>f.x?1:-1,near=Math.abs(o.x-f.x)<=CR*(lvOn(f)?LV_DASH:1),away=m!==0&&m!==toE;
   const tx=Math.max(28,Math.min(W-28,o.x+toE*48));
   if(near&&(f.y>0&&!away||m===toE)&&(tx-o.x)*toE>0){f.dx=toE;f.cv=(tx-f.x)/XD;f.s='dodge';f.t=0;f.done=false;f.ox=f.x;f.tpd=0}
   else{f.dx=m||-f.dir;f.cv=0;f.s='dodge';f.t=0;f.done=false;f.ox=f.x;f.tpd=0}}
  else if(i.sp5&&f.ch===PC&&f.cm&&f.s==='idle'&&!(f.y>0)&&o.hp>0&&f.en>=EM_COST){f.en-=EM_COST;f.s='cmimp';f.t=0;f.done=false;f.emh=0;f.emr=0}
  else if(i.acl&&f.ch===PC&&f.mih&&f.s==='idle'&&!(f.acl>0)&&f.en>=ACL_COST&&o.hp>0){f.en-=ACL_COST;f.acl=ACL_T}
  else if(i.mk5&&f.ch===PC&&f.mih&&f.s==='idle'&&f.en>=SH_COST&&!(f.y>0)&&o.hp>0){f.en-=SH_COST;f.s='mhsk';f.t=0;f.done=false;f.up=0;f.cb=0;f.sht=f.shk=f.shm=f.shp=f.shl=f.shn=0}
  else if(i.mu&&f.ch===PC&&f.mih&&f.s==='idle'&&f.en>=MU_COST&&!(f.y>0)&&o.hp>0){f.en-=MU_COST;f.s='mhult';f.t=0;f.done=false;f.up=0;f.cb=0;f.udk=-1;f.ubh=0;f.un=0;f.urt=0;f.uph=0;f.uks=0;f.ukn=0}
  else if(i.ms&&f.ch===PC&&f.mih&&f.s==='idle'&&f.en>=MS_COST&&!(f.y>0)&&o.hp>0){f.en-=MS_COST;f.s='mhspin';f.t=0;f.done=false;f.up=0;f.cb=0;f.msh=0;f.mz=0;f.msd=f.x>=o.x?1:-1;f.msr=Math.max(80,Math.min(160,Math.abs(o.x-f.x)))}
  else if(i.pw&&f.ch===PC&&f.mih&&f.s==='idle'&&f.en>=MK_COST&&!(f.y>0)&&o.hp>0){f.en-=MK_COST;f.s='mhknife';f.t=0;f.done=false;f.up=0;f.cb=0;f.mkn=0;f.mkh=0;f.mka=0;f.mkd=o.x>f.x?1:-1}
  else if(i.pw&&f.ch===PC&&f.cm&&!f.mih&&f.en>=10&&!(f.y>0)&&o.hp>0){f.cmv=f.en<CMP_COST?1:0;f.en-=f.cmv?10:CMP_COST;f.s='cmpunch';f.t=0;f.done=false;f.up=0;f.cb=0;f.cmh=0;f.cmp=0}
  else if(i.pw&&f.ch===PC&&!f.cm&&(f.pg||0)>=100&&f.en>=PD_COST&&!(f.y>0)&&o.hp>0&&!(o.ns>0)){f.en-=PD_COST;f.pg=0;f.s='disc';f.t=0;f.done=false;f.up=0;f.cb=0}
  else if(i.pw&&f.ch===PC&&!f.cm&&((f.pg||0)<100||o.ns>0)&&f.en>=PS_COST&&!(f.y>0)){f.en-=PS_COST;f.s='pshoot';f.t=0;f.done=false;f.up=0;f.cb=0;f.pbn=0}
  else if(i.sp3&&f.ch===3&&!(f.y>0)&&o.hp>0&&f.en>=RP_COST&&!(f.rpc>0)&&!rpAlive(S,f.i)){f.en-=RP_COST;f.arm=0;f.s='dfarm';f.t=0;f.done=true;f.rpc=RP_CDW;rpSpawn(S,f)}
  else if(i.sp2&&f.ch===3&&!(f.y>0)&&o.hp>0&&f.en>=DB2_COST){f.en-=DB2_COST;f.arm=0;f.s='dbarr';f.t=0;f.done=true;f.dbn=0;f.dbc=0}
  else if(i.sp&&f.ch===3){if(!(f.y>0)){const n=f.ammo??RV_N;if(f.arm){f.arm=0;f.s='dgholst';f.t=0;f.done=true}else if(n>0){f.ammo=n;f.arm=1;f.s='dgdraw';f.t=0;f.done=true}}}
  else if(i.hv&&f.ch===3&&f.arm){if(f.ammo>0){f.s='drev';f.t=0;f.done=true;f.rvn=0;f.rvx=0}}
  else if(i.pw&&f.ch===3){if(f.en>=DS_COST&&!(f.y>0)&&o.hp>0){f.en-=DS_COST;f.arm=0;f.s='dsauro';f.t=0;f.done=true;f.dsh=0}}
  else if(i.pw&&f.ch!==PC&&f.en>=c&&!(f.ch===1&&f.orb>0)&&!((f.ch===GI||isDio(f))&&(f.balls<1||o.pz>0||o.tw>0||o.pt>0))){f.en-=c;if(f.ch===GI||isDio(f))f.balls--;f.s=f.ch===IP?'dempsey':f.ch===JT&&f.rgo>0&&o.hp>0?'jbeat':f.ch===GN||f.ch===KR||f.ch===DIU||f.ch===JT?'gbar':'power';f.t=0;f.done=false;f.up=0;f.cb=0;f.pn=0;f.gn=0;f.jbm=0;f.jbn=0;f.jbf=0}
  else if(i.sp&&f.ch===0&&!f.v&&f.tr<=0&&f.en>=CH[0].sp){f.en-=CH[0].sp;f.tr=1;f.s='ssj3';f.t=0;f.done=false}
  else if(i.sp&&f.ch===1&&f.en>=CH[1].sp){f.en-=CH[1].sp;f.s='throw';f.t=0;f.done=false}
  else if(i.sp2&&f.ch===1&&f.en>=CH[1].sp2){f.en-=CH[1].sp2;f.s='rasen';f.t=0;f.done=false}
  else if(i.sp2&&f.ch===2&&f.g5&&f.en>=RAIO_COST){f.en-=RAIO_COST;f.s='raio';f.t=0;f.done=false}
  else if(i.sp2&&f.ch===GI&&f.balls>0&&f.en>=CH[5].sp2){f.en-=CH[5].sp2;f.balls--;f.s='acerto';f.t=0;f.done=false}
  else if(i.sp&&f.ch===GI&&f.balls>0&&f.en>=CH[5].sp&&!(o.tw>0)){f.en-=CH[5].sp;f.balls--;f.s='torn';f.t=0;f.done=false}
  else if(i.sp&&isDio(f)&&f.balls>0&&f.en>=DT_COST&&!(o.tw>0)){f.en-=DT_COST;f.balls--;f.s='torn';f.t=0;f.done=false}
  else if(i.sp&&FZ(f.ch)&&!isDio(f)&&f.en>=cof(f).sp){const v=FV[FI(f.ch)];f.en-=cof(f).sp;f.s='ssj3';f.t=0;f.done=false;f.ov=v.buff;f.inv=v.inv;f.hp=Math.min(f.mhp,f.hp+f.mhp*v.heal)}
  else if(i.sp2&&FZ(f.ch)&&f.en>=cof(f).sp2){f.en-=cof(f).sp2;if(f.pc&&f.pc.includes(5)&&f.balls>0){f.balls--;(f.lost||(f.lost=[])).push({x:f.x,y:G-30})}f.s='fstrike';f.t=0;f.done=false}
  else if(i.sp2&&f.ch===DIU&&(f.kn||0)>0&&!(f.y>0)&&f.en>=KN_COST){f.en-=KN_COST;f.s='knife';f.t=0;f.done=false}
  else if(i.sp2&&f.ch===DIU&&!((f.kn||0)>0)&&!(f.y>0)&&f.en>=STOP_COST){f.en-=STOP_COST;f.s='stop';f.t=0;f.done=false}
  else if(i.sp&&f.ch===PC&&f.cm&&f.gdv&&f.s==='idle'&&!(f.y>0)&&o.hp>0&&f.en>=35){f.en-=35;f.s='cgguard';f.t=0;f.done=false;f.pbn=0}
  else if(i.sp&&f.ch===PC&&f.cm&&!f.gdv&&f.s==='idle'&&!(f.y>0)&&o.hp>0&&f.en>=RK_COST){f.en-=RK_COST;f.s='cgrock';f.t=0;f.done=false;f.rks=0}
  else if(i.sp2&&f.ch===PC&&f.cm&&f.s==='idle'&&!(f.y>0)&&o.hp>0&&f.en>=CG_COST){f.en-=CG_COST;f.s='cgbar';f.t=0;f.done=false;f.cgn=0;f.cgf=0;f.cgw=0;f.cgsx=-30;f.cgwt=0}
  else if(i.sp2&&f.ch===PC&&!f.cm&&f.s==='idle'&&!(f.y>0)&&o.hp>0&&f.en>=WB_COST){f.en-=WB_COST;f.s='gbar';f.t=0;f.done=false;f.up=0;f.cb=0;f.pn=0;f.gn=0;f.jbm=0;f.jbn=0;f.jbf=0}
  else if(i.sp2&&f.ch===JT&&!(f.y>0)&&o.hp>0&&f.en>=IG_COST){f.en-=IG_COST;f.s='iggy';f.t=0;f.done=false;f.igh=0}
  else if(i.sp4&&f.ch===JT&&!(f.y>0)&&o.hp>0&&f.en>=SB_COST){f.en-=SB_COST;f.s='skull';f.t=0;f.done=false;f.skh=0;f.skd=0;f.skl=0;f.inv=Math.max(f.inv||0,.05)}
  else if(i.sp&&f.ch===JT&&!(f.y>0)&&o.hp>0&&f.en>=SF_COST){const sq=f.en>=SQ_COST;f.en-=sq?SQ_COST:SF_COST;f.s=sq?'sfseq':'sfinger';f.t=0;f.done=false;f.sfh=0;f.sfn=0;f.inv=Math.max(f.inv||0,.05)}
  else if(i.sp2&&f.ch===KR&&!(f.y>0)&&f.en>=CH[9].sp2){f.en-=CH[9].sp2;f.s='kcar';f.t=0;f.done=false}
  else if(i.sp&&f.ch===KR&&f.rq>0&&!(f.y>0)&&f.en>=KQ_BTD_COST){f.en-=KQ_BTD_COST;f.s='btd';f.t=0;f.done=false}
  else if(i.sp3&&f.ch===GN&&!(f.y>0)&&f.en>=GXH_COST&&f.hp<f.mhp&&!(o.bd>0)&&!(o.gr>0)){f.en-=GXH_COST;f.s='gheal';f.t=0;f.done=false}
  else if(i.sp4&&f.ch===GN&&f.ger&&!(f.y>0)&&f.en>=GXR_COST&&!(o.bd>0)&&!(o.gr>0)){f.en-=GXR_COST;f.s='gret';f.t=0;f.done=false;f.gdone=0}
  else if(i.sp&&f.ch===GN&&f.ger&&!(f.y>0)&&f.en>=GXS_COST&&!(o.bd>0)&&!(o.gr>0)){f.en-=GXS_COST;f.s='gscor';f.t=0;f.done=false}
  else if(i.sp2&&f.ch===GN&&!f.ger&&!(f.y>0)&&f.en>=CH[8].sp2&&!(o.sl>0)&&!(o.bd>0)&&!(o.gr>0)){f.en-=CH[8].sp2;f.s='gsoul';f.t=0;f.done=false}
  else if(i.sp2&&f.ch===IP&&Math.abs(o.x-f.x)<=120&&f.en>=CH[6].sp2){f.en-=CH[6].sp2;f.s='gazela';f.t=0;f.done=false;f.up=0}
  else if(i.sp2&&f.ch===BR&&!(f.y>0)&&f.en>=CH[7].sp2&&!(o.gr>0)&&!(o.bd>0)){f.en-=CH[7].sp2;f.s='grab';f.t=0;f.done=false}
  else if(i.sp3&&f.ch===GI&&f.balls>=BALLS&&f.en>=BD_COST&&!(o.bd>0)&&!(f.y>0)){f.en-=BD_COST;f.s='bdpunch';f.t=0;f.done=false}
  else if(i.sp4&&f.ch===IP&&f.s==='idle'&&!(f.y>0)&&!(o.bd>0)&&o.hp>0&&f.en>=LB_COST){f.en-=LB_COST;f.s='ifig';f.t=0;f.done=false;f.up=0}
  else if(i.sp3&&f.ch===IP&&!(f.y>0)&&!(o.bd>0)&&f.en>=IB_COST){f.en-=IB_COST;f.s='ibpunch';f.t=0;f.done=false}
  else if(i.sp3&&f.ch===10&&f.en>=SP3C){f.en-=SP3C;f.s='rball';f.t=0;f.done=false}
  else if(i.hv){f.t=0;f.done=false;f.lh=!f.lh;if(f.ch===3){f.s='jab';f.cmb=f.ph-(f.cmt||0)>1.1?1:(f.cmb||0)%4+1;f.cmt=f.ph}else{f.s='heavy';f.cmb=0}}}
 if(f.ch===IP&&(f.s==='dempsey'||f.s==='gazela'||f.s==='ibpunch'||f.s==='ifig'))ippu(f,o,dt,S);
 if(f.s==='dfarm'){f.g=false;f.mv=0;if(f.t>=.85&&f.t<1.05)f.x=Math.max(28,Math.min(W-28,f.x+f.dir*140*dt))}
 if(f.s==='dsauro'){f.g=false;if(f.t<DS_HIT&&Math.abs(o.x-f.x)>55&&(o.x-f.x)*f.dir>0)f.x+=f.dir*260*dt;
  if(!f.dsh&&f.t>=DS_HIT){f.dsh=1;const d=(o.x-f.x)*f.dir,hp0=o.hp;if(d>-12&&d<DS_R&&o.y<AIR&&hitOk(o,f)){hurt(o,DS_DMG*mulOf(f),f);if(o.hp<hp0){o.dbl=DS_BLD;if(!(o.dn>0)){f.db=Math.min(100,(f.db||0)+50);if(f.db>=100&&o.hp>0){f.db=0;o.dn=DS_T;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:12})}}}}}}
 if(f.s==='drev'){f.g=false;if(!f.rvn&&f.t>=RV_T0){f.rvn=1;f.ammo--;f.dir=o.x>f.x?1:-1;f.rvx=f.dir>0?W:0;
   if(o.y<AIR&&o.hp>0&&hitOk(o,f)){const hp0=o.hp,blk=o.g&&(f.x-o.x)*o.dir>0;hurt(o,RV_DMG*mulOf(f),f,1);
    if(o.hp<hp0){f.rvx=o.x;if(!blk){(o.rvb||(o.rvb=[])).push(RV_BLD);o.bhn=Math.min(RV_N,(o.bh>0?o.bhn:0)+1);o.bh=RV_HOLE;o.bhf=.22;o.bhd=f.dir}}}}}
 if(f.arm&&!(f.ammo>0)&&(f.s==='idle'||f.s==='drev'&&f.t>=.24)){f.arm=0;f.s='dgholst';f.t=0;f.done=true}/* acabaram os tiros: guarda */
 if(f.s==='dbarr'){f.g=false;const cl=v=>Math.max(28,Math.min(W-28,v));
  if(!f.dbc){const d=(o.x-f.x)*f.dir;if(d>-12&&d<70&&o.y<AIR&&hitOk(o,f)){f.dbc=1;f.t=DB2_DASH}else if(f.t<DB2_DASH)f.x=cl(f.x+f.dir*600*dt);else{f.s='idle';f.t=0}}
  if(f.dbc){while(f.dbn<DB2_N&&f.t>=DB2_DASH+f.dbn*DB2_GAP){f.dbn++;hurt(o,DB2_DMG*mulOf(f),f)}
   if(f.dbn<DB2_N){if(o.s==='hit'){o.t=0;o.kv=0;o.x=cl(f.x+f.dir*52)}}
   /* final: agarra pelo torso, levanta e rasga com a outra garra, jogando longe */
   else if(f.dbn===DB2_N&&f.t>=DB2_GRAB){const u=Math.min(1,(f.t-DB2_GRAB)/.2),ox=cl(f.x+f.dir*36);f.x=ox-f.dir*36;
    o.x=cl(f.x+f.dir*(52-16*u));o.y=16*u;o.vy=0;o.kv=0;o.s='hit';o.t=0;o.done=false;o.g=false;o.orb=0;
    if(f.t>=DB2_THROW){f.dbn++;hurt(o,DB2_FIN*mulOf(f),f);o.s='hit';o.t=0;o.done=false;o.g=false;o.kv=f.dir*1800;o.vy=430}}}}
 if(f.s==='grab'){if(f.t<GR_DASH)f.x+=f.dir*GR_SPD*dt;if(!f.done&&Math.abs(o.x-f.x)<GR_R&&(o.x-f.x)*f.dir>-20&&o.y<AIR&&!(o.bd>0)&&!(o.gr>0)&&!(o.s==='dodge'&&o.t<.25||o.s==='nika'||o.s==='fuse'||o.inv>0||o.hp<=0)){f.done=true;o.gr=1;o.pt=o.pz=o.tw=0;o.s='idle';o.t=0;o.g=false;o.orb=0;o.done=false;o.y=0;o.vy=0;o.kv=0;f.s='drag';f.t=0;f.done=false;f.gc=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}}
 if(f.s==='dodge'&&!f.tpd&&f.t>=TP){f.tpd=1;f.x+=f.cv?f.cv*XD:(f.dx||-f.dir)*230*(lvOn(f)?LV_DASH:1)*XD}
 if(f.x2&&(f.s!=='jab'||f.t>=D.jab*.62)){if(f.s==='jab'){o.cs=.42;o.csd=o.csd?0:1}f.x2=0}/* corte do braço esquerdo */
 if(A[f.s]!==undefined&&!f.done&&f.t>=A[f.s]){f.done=true;strike(f,o,S)}
 if(gb(f)&&f.g&&f.lost&&f.lost.length){for(const b of f.lost)S.pr.push({x:b.x,y:b.y,dir:f.dir,ow:f.i,k:9,life:3});f.lost=[]}
 f.x=Math.max(28,Math.min(W-28,f.x))}
function ippu(f,o,dt,S){
 const mul=mulOf(f),d=Math.abs(o.x-f.x),front=(o.x-f.x)*f.dir>0,
  safe=o.s==='dodge'&&o.t<.25||o.s==='nika'||o.s==='fuse'||o.inv>0||o.y>=AIR;
 if(f.s==='dempsey'){
  if((f.t<.2||f.t>=.28&&f.t<.48)&&d>44)f.x+=f.dir*420*dt;
  if(!f.up&&f.t>=.55){f.up=1;
   if(front&&d<95&&!safe){f.cb=1;o.g=false;o.st=STUN_T;o.s='idle';o.t=0;o.orb=0;o.done=false;o.pt=o.pt||0;
    hurt(o,4*mul,f,0,1);(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}
   else{f.s='idle';f.t=0;f.up=0;f.cb=0;f.pn=0;return}}
  if(f.cb)while((f.pn||0)<5&&f.t>=.75+.1*(f.pn||0)){f.pn=(f.pn||0)+1;
   if(o.st>0&&d<120){hurt(o,3.2*mul,f,0,1);(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}}}
 else if(f.s==='ibpunch'){if(f.t<.28&&d>46)f.x+=f.dir*420*dt}
 else if(f.s==='ifig'){/* Liver Blow: entra baixo e crava o gancho no fígado (48 de dano + 2s de stun) */
  if(f.t<.3){if(d>44)f.x+=f.dir*260*dt}else if(f.t<LB_HIT&&d>40)f.x+=f.dir*560*dt;
  if(!f.up&&f.t>=LB_HIT){f.up=1;
   if(front&&d<100&&!safe){const ex=S.ex||(S.ex=[]);/* quebra a guarda: dano exato + stun */
    o.hp=Math.max(0,o.hp-LB_DMG*mul);if(o.hp>0){o.st=Math.max(o.st||0,LB_STUN);o.tsm=0;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0}
    ex.push({x:o.x,t:0,k:45});ex.push({x:o.x,t:0,k:5})}}}
 else if(f.s==='gazela'){
  if(f.t<.3){if(d>40)f.x+=f.dir*40*dt}
  else if(f.t<.42&&d>40)f.x+=f.dir*520*dt;
  if(!f.up&&f.t>=.38){f.up=1;
   if(front&&d<100&&!safe){hurt(o,20*mul,f,0,1);(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}}}}
function aiI(f,o,dt){
 const i={},d=Math.abs(f.x-o.x),tw=o.x>f.x?'r':'l',aw=tw==='r'?'l':'r',C=CH[6];
 f.ct=(f.ct||0)-dt;
 if(f.ct<=0){f.ct=.25+Math.random()*.35;const r=Math.random();
  f.plan=d>85?(r<.7?'in':'g'):d<50?(r<.35?'out':'atk'):(r<.6?'atk':r<.8?'g':'in');
  if(f.en>=C.cost&&d<240&&d>50&&Math.random()<.45)f.plan='pw';
  if(f.en>=C.sp2&&d<=110&&Math.random()<.5)f.plan='q';
  if(f.en>=C.sp3&&d<=110&&!(o.bd>0)&&Math.random()<.45)f.plan='bd';
  if(f.en>=LB_COST&&d<=80&&Math.random()<.3)f.plan='lb'}
 if(['jab','heavy','power','fstrike','dempsey','gazela'].includes(o.s)){if(!f.seen){f.seen=1;if(d<100&&Math.random()<.4)f.gt=.45}}else f.seen=0;
 if(f.gt>0){f.gt-=dt;i.g=1;return i}
 if(f.plan==='in')i[tw]=d>70;else if(f.plan==='out')i[aw]=1;else if(f.plan==='g')i.g=1;
 else if(f.plan==='atk'&&d<80){i.hv=1;f.ct=.5}
 else if(f.plan==='pw'){i.pw=1;f.plan='in'}else if(f.plan==='q'){i.sp2=1;f.plan='in'}else if(f.plan==='bd'){i.sp3=1;f.plan='in'}else if(f.plan==='lb'){i.sp4=1;f.plan='in'}
 return i}
function aiF(f,o,dt){
 const i={},d=Math.abs(f.x-o.x),tw=o.x>f.x?'r':'l',aw=tw==='r'?'l':'r',C=cof(f);
 if(f.dy>0){f.dw=(f.dw||0)+dt;if(f.dw>.8)i.nk=1;return i}f.dw=0;
 f.ct=(f.ct||0)-dt;
 if(f.ct<=0){f.ct=.25+Math.random()*.35;const r=Math.random();f.plan=d>85?(r<.7?'in':'pw'):d<50?(r<.35?'out':'atk'):(r<.6?'atk':r<.8?'g':'in');
  if(f.en>=C.cost&&d>60&&Math.random()<.45)f.plan='pw';if(f.en>=C.sp&&!(f.ov>0)&&Math.random()<.3)f.plan='sp';if(f.en>=C.sp2&&d<110&&Math.random()<.45)f.plan='q';if(f.ch===10&&f.en>=SP3C&&d>60&&Math.random()<.4)f.plan='r'}
 if(['jab','heavy','power','fstrike'].includes(o.s)){if(!f.seen){f.seen=1;if(d<100&&Math.random()<.4)f.gt=.45}}else f.seen=0;
 if(f.gt>0){f.gt-=dt;i.g=1;return i}
 if(f.plan==='in')i[tw]=d>70;else if(f.plan==='out')i[aw]=1;else if(f.plan==='g')i.g=1;
 else if(f.plan==='atk'&&d<80){i.hv=1;f.ct=.5}
 else if(f.plan==='sp'){i.sp=1;f.plan='in'}else if(f.plan==='pw'){i.pw=1;f.plan='in'}else if(f.plan==='q'){i.sp2=1;f.plan='in'}else if(f.plan==='r'){i.sp3=1;f.plan='in'}
 return i}
function aiG(f,o,dt){
 const i={},d=Math.abs(f.x-o.x),tw=o.x>f.x?'r':'l',aw=tw==='r'?'l':'r',C=CH[5],hold=o.tw>0||o.pz>0;
 f.ct=(f.ct||0)-dt;
 if(f.ct<=0){f.ct=.25+Math.random()*.35;const r=Math.random();
  f.plan=hold?(d>70?'in':'atk'):d>85?(r<.7?'in':'pw'):d<50?(r<.35?'out':'atk'):(r<.6?'atk':r<.8?'g':'in');
  if(!hold&&f.balls>0){if(f.en>=C.sp2&&d>50&&Math.random()<.4)f.plan='q';if(f.en>=C.cost&&d>60&&Math.random()<.5)f.plan='pw';if(f.en>=C.sp&&Math.random()<.5)f.plan='sp';if(f.balls>=BALLS&&f.en>=C.sp3&&d<BD_R-60&&Math.random()<.6)f.plan='bd'}
  if(f.balls<1&&f.lost&&f.lost.length)f.plan='g'}
 if(!hold&&['jab','heavy','power','fstrike'].includes(o.s)){if(!f.seen){f.seen=1;if(d<100&&Math.random()<.4)f.gt=.45}}else f.seen=0;
 if(f.gt>0){f.gt-=dt;i.g=1;return i}
 if(f.plan==='in')i[tw]=d>70;else if(f.plan==='out')i[aw]=1;else if(f.plan==='g')i.g=1;
 else if(f.plan==='atk'){if(d<80){i.hv=1;f.ct=.5}else i[tw]=1}
 else if(f.plan==='sp'){i.sp=1;f.plan='in'}else if(f.plan==='pw'){i.pw=1;f.plan='in'}else if(f.plan==='q'){i.sp2=1;f.plan='in'}else if(f.plan==='bd'){i.sp3=1;f.plan='in'}
 return i}
function aiB(f,o,dt){
 const i={},d=Math.abs(f.x-o.x),tw=o.x>f.x?'r':'l',aw=tw==='r'?'l':'r',C=CH[7];
 f.ct=(f.ct||0)-dt;
 if(f.ct<=0){f.ct=.25+Math.random()*.35;const r=Math.random();
  f.plan=d>85?(r<.7?'in':'g'):d<50?(r<.35?'out':'atk'):(r<.6?'atk':r<.8?'g':'in');
  if(f.en>=C.cost&&d>70&&Math.random()<.5)f.plan='pw';
  if(f.en>=C.sp2&&d<220&&Math.random()<.5)f.plan='q'}
 if(['jab','heavy','power'].includes(o.s)){if(!f.seen){f.seen=1;if(d<100&&Math.random()<.4)f.gt=.45}}else f.seen=0;
 if(f.gt>0){f.gt-=dt;i.g=1;return i}
 if(f.plan==='in')i[tw]=d>70;else if(f.plan==='out')i[aw]=1;else if(f.plan==='g')i.g=1;
 else if(f.plan==='atk'&&d<80){i.hv=1;f.ct=.5}
 else if(f.plan==='pw'){i.pw=1;f.plan='in'}else if(f.plan==='q'){i.sp2=1;f.plan='in'}
 return i}
function aiN(f,o,dt){
 const i={},d=Math.abs(f.x-o.x),tw=o.x>f.x?'r':'l',aw=tw==='r'?'l':'r',C=CH[8];
 f.ct=(f.ct||0)-dt;
 if(f.ct<=0){f.ct=.25+Math.random()*.35;const r=Math.random();
  f.plan=d>85?(r<.7?'in':'g'):d<50?(r<.35?'out':'atk'):(r<.6?'atk':r<.8?'g':'in');
  if(f.en>=C.cost&&d<=GB_R-10&&Math.random()<.45)f.plan='pw';
  if(!f.ger&&f.en>=C.sp2&&d<=GS_R-15&&!(o.sl>0)&&Math.random()<.4)f.plan='q';
  if(f.ger&&f.en>=GXS_COST&&d>80&&d<440&&Math.random()<.4)f.plan='s';
  if(f.hp<=f.mhp-GXH_HEAL&&f.en>=GXH_COST&&d>90&&Math.random()<.5)f.plan='h'}
 if(['jab','heavy','power','gbar'].includes(o.s)){if(!f.seen){f.seen=1;if(d<100&&Math.random()<.4)f.gt=.45}}else f.seen=0;
 if(f.s==='gbar'){if(d>GB_R-25)i[tw]=1;return i}
 if(f.s==='idle'&&f.ger&&f.en>=GXR_COST&&!(o.rz>0)&&['jab','heavy','power','gbar','torn','acerto'].includes(o.s)&&d<130&&Math.random()<.04){i.sp4=1;return i}
 if(f.s==='gsoul'||f.s==='gscor'||f.s==='gheal'||f.s==='gret')return i;
 if(o.sl>0){if(d>60)i[tw]=1;else i.hv=1;return i}
 if(f.gt>0){f.gt-=dt;i.g=1;return i}
 if(f.plan==='in')i[tw]=d>70;else if(f.plan==='out')i[aw]=1;else if(f.plan==='g')i.g=1;
 else if(f.plan==='atk'&&d<80){i.hv=1;f.ct=.5}
 else if(f.plan==='pw'){i.pw=1;f.plan='in'}else if(f.plan==='q'){i.sp2=1;f.plan='in'}else if(f.plan==='s'){i.sp=1;f.plan='in'}else if(f.plan==='h'){i.sp3=1;f.plan='in'}
 return i}
function aiK(f,o,dt){
 const i={},d=Math.abs(f.x-o.x),tw=o.x>f.x?'r':'l',aw=tw==='r'?'l':'r';
 f.ct=(f.ct||0)-dt;
 if(f.ct<=0){f.ct=.25+Math.random()*.35;const r=Math.random();
  f.plan=d>85?(r<.7?'in':'g'):d<50?(r<.35?'out':'atk'):(r<.6?'atk':r<.8?'g':'in');
  if(f.en>=CH[9].cost&&d<=GB_R-10&&Math.random()<.45)f.plan='pw';
  if(f.en>=CH[9].sp2&&d>60&&Math.random()<.35)f.plan='q';
  if(f.rq>0&&f.en>=KQ_BTD_COST&&d>70&&Math.random()<.35)f.plan='b'}
 if(f.plan==='b'){f.plan='in';i.sp=1;return i}
 if(['jab','heavy','power','gbar'].includes(o.s)){if(!f.seen){f.seen=1;if(d<100&&Math.random()<.4)f.gt=.45}}else f.seen=0;
 if(f.s==='gbar'){if(d>GB_R-25)i[tw]=1;return i}
 if(o.sl>0){if(d>60)i[tw]=1;else i.hv=1;return i}
 if(f.gt>0){f.gt-=dt;i.g=1;return i}
 if(f.plan==='in')i[tw]=d>70;else if(f.plan==='out')i[aw]=1;else if(f.plan==='g')i.g=1;
 else if(f.plan==='atk'&&d<80){i.hv=1;f.ct=.5}
 else if(f.plan==='pw'){i.pw=1;f.plan='in'}else if(f.plan==='q'){i.sp2=1;f.plan='in'}
 return i}
function ai(f,o,dt){
 if(f.rpn&&f.s==='idle'&&Math.random()<.08)return{hv:1};/* bate nos raptors que estão perto */
 if(f.dsc&&f.ns<=.001&&f.s==='idle'){const g=f.dsc.rx-f.x;if(Math.abs(g)>20)return g>0?{r:1}:{l:1}}
 if(f.ch===PC&&(f.pg||0)>=100&&f.en>=PD_COST&&f.s==='idle'&&!(f.y>0)&&o.hp>0&&!(o.ns>0)&&Math.abs(o.x-f.x)<DISC_R-10&&Math.random()<.15)return{pw:1};
 if(f.ch===3&&f.s==='idle'&&!(f.dn>0)&&o.hp>0){if(!(f.rpc>0)&&f.en>=RP_COST&&!(f.y>0)&&Math.random()<.012)return{sp3:1};const far=Math.abs(o.x-f.x)>110;if(f.arm&&far&&Math.random()<.06)return{hv:1};if(!f.arm&&(f.ammo??RV_N)>0&&far&&!(f.y>0)&&Math.random()<.02)return{sp:1}}
 if(f.ch===PC&&(f.pg||0)<100&&f.en>=PS_COST&&f.s==='idle'&&!(f.y>0)&&o.hp>0&&Math.abs(o.x-f.x)>110&&Math.random()<.04)return{pw:1};
 if(f.ch===PC&&f.mih&&f.s==='idle'&&f.en>=MU_COST&&o.hp>0&&Math.abs(o.x-f.x)<260&&Math.random()<.05)return{sp3:1};
 if(f.ch===PC&&f.mih&&f.s==='idle'&&f.en>=SH_COST&&o.hp>0&&Math.abs(o.x-f.x)<260&&Math.random()<.02)return{sp4:1};
 if(f.ch===PC&&f.mih&&!(f.acl>0)&&f.s==='idle'&&f.en>=ACL_COST&&o.hp>0&&Math.random()<.03)return{sp2:1};
 if(f.ch===PC&&f.cm&&f.s==='idle'&&f.en>=RK_COST&&!(f.y>0)&&o.hp>0&&Math.random()<.02)return{sp:1};
 if(f.ch===PC&&f.s==='idle'&&f.en>=sp2c(f)&&!(f.y>0)&&o.hp>0&&Math.abs(o.x-f.x)<GB_R-25&&Math.random()<.03)return{sp2:1};
 if(f.ch===DIU&&f.aw===1&&f.s==='idle'&&!(f.y>0)&&f.dy<=0)return{awk:1};
 if(f.ch===JT&&f.aw===1&&f.s==='idle'&&!(f.y>0))return{awk:1};
 if(f.ch===DIU&&f.s==='idle'&&f.en>=SK_COST&&!(f.y>0)&&o.hp>0&&Math.abs(o.x-f.x)<=SK_R&&Math.random()<.012)return{sp:1};
 if(f.ch===DIU&&f.ult>0&&f.s==='idle'&&f.en>=RR_COST&&!(f.y>0)&&o.hp>0&&Math.random()<.02)return{sp4:1};
 if(f.ch===DIU&&f.ult>0&&f.s==='idle'&&f.en>=TS_COST&&!(f.y>0)&&!(o.st>0)&&o.hp>0&&Math.random()<.02)return{sp3:1};
 if(f.ch===DIU&&f.s==='idle'&&f.dy<=0){const d0=Math.abs(f.x-o.x);if((f.kn||0)>=3&&d0>80&&Math.random()<.04)return{sp2:1};if(!((f.kn||0)>0)&&f.en>=STOP_COST&&d0>70&&d0<260&&Math.random()<.03)return{sp2:1};if(f.kx!=null&&Math.abs(f.kx-f.x)>14&&d0>70)return f.kx>f.x?{r:1}:{l:1}}
 if(f.ch===KR)return aiK(f,o,dt);
 if(f.ch===GN)return aiN(f,o,dt);
 if(f.ch===BR)return aiB(f,o,dt);
 if(f.ch===GI)return aiG(f,o,dt);
 if(f.ch===IP)return aiI(f,o,dt);
 if(FZ(f.ch))return aiF(f,o,dt);
 const i={},d=Math.abs(f.x-o.x),tw=o.x>f.x?'r':'l',aw=tw==='r'?'l':'r',c=cof(f).cost;
 if(f.dy>0){f.dw=(f.dw||0)+dt;if(f.dw>.8)i.nk=1;return i}f.dw=0;
 f.ct=(f.ct||0)-dt;
 if(f.ct<=0){f.ct=.25+Math.random()*.4;const r=Math.random();
  f.plan=d>85?(r<.75?'in':'pw'):d<50?(r<.4?'out':'atk'):(r<.6?'atk':r<.8?'g':'in');
  if(d>70&&Math.random()<.08)f.plan='j';if(f.en>=c&&f.orb<=0&&(f.ch===1||d>60&&(f.ch!==2||d<230))&&Math.random()<.35)f.plan='pw';if(f.ch===0&&!f.v&&f.tr<=0&&f.en>=CH[0].sp&&d<160&&Math.random()<.5)f.plan='sp';if(f.ch===1&&f.en>=CH[1].sp&&f.orb<=0&&d>60&&Math.random()<.5)f.plan='sp';if(f.ch===1&&f.en>=CH[1].sp2&&f.orb<=0&&d>50&&Math.random()<.4)f.plan='q';if(f.ch===2&&f.g5&&f.en>=RAIO_COST&&Math.random()<.4)f.plan='q';if(f.ch===JT&&f.s==='idle'&&f.en>=IG_COST&&!(o.st>0)&&Math.random()<.25)f.plan='q';}
 if(['jab','heavy','power'].includes(o.s)){if(!f.seen){f.seen=1;if(d<100&&Math.random()<.45)f.gt=.45}}else f.seen=0;
 if(f.gt>0){f.gt-=dt;i.g=1;return i}
 if(f.ch===1&&f.orb>0){if(d<74)i.hv=1;else i[tw]=1;return i}
 if(f.plan==='in')i[tw]=d>70;
 else if(f.plan==='j'){i.ju=1;i[tw]=1;f.plan='in'}
 else if(f.plan==='out')i[aw]=1;
 else if(f.plan==='g')i.g=1;
 else if(f.plan==='atk'&&d<80){i.hv=1;f.ct=.5}
 else if(f.plan==='sp'){if(f.en>=(CH[f.ch]||CH[13]).sp)i.sp=1;f.plan='in'}
 else if(f.plan==='pw'){if(f.en>=c&&f.orb<=0&&(f.ch!==2||d<235))i.pw=1;f.plan='in'}
 else if(f.plan==='q'){if(f.en>=sp2c(f)&&f.ch!==DIU)i.sp2=1;f.plan='in'}
 return i}
function nika(f){f.dy=0;f.hp=f.mhp*NIKA_HP;f.g5=1;f.s='nika';f.t=0;f.done=false;f.g=false}
function fuse(S,i){
 const a=S.f[i],b=S.bn[i],k=fuOf(pk(a),pk(b)),F=mk(a.x,a.dir,k,i);
 F.y=a.y||0;F.vy=a.vy||0;F.mhp=(a.mhp+b.mhp)*FU_HP;F.hp=Math.min(F.mhp,(a.hp+b.hp)*FU_HP);F.en=Math.min(100,Math.max(0,a.en-FU_COST)+30);F.s='fuse';F.t=0;F.done=false;F.dn=a.dn||0;F.pc=[pk(a),pk(b)];if(k===10&&S.pp&&S.pp[i])F.vg=1;if(F.pc.includes(5)){F.balls=BALLS;F.lost=[]}
 const ph=mk(F.x,F.dir,b.ch,i);ph.hp=0;
 S.fz[i]={a,b,t:FU_T};S.fu1[i]=1;S.f[i]=F;S.bn[i]=ph;(S.ex||(S.ex=[])).push({x:F.x,t:0,k:8,c:k})}
function unfuse(S,i){
 const z=S.fz[i],F=S.f[i],sum=Math.max(1,z.a.hp+z.b.hp),r=Math.max(.01,F.hp/(sum*FU_HP));
 for(const c of[z.a,z.b]){c.hp=Math.max(1,Math.min(c.mhp,c.hp*r));c.x=F.x;c.dir=F.dir;c.y=F.y||0;c.vy=F.vy||0;c.s='idle';c.t=0;c.done=false;c.g=false;c.pt=0;c.pz=0;c.tw=0;c.orb=0;c.i=i}
 z.a.dn=F.dn||0;z.a.en=Math.min(100,F.en);z.b.en=Math.min(100,F.en*.5);
 S.f[i]=z.a;S.bn[i]=z.b;S.fz[i]=null;(S.sc||(S.sc=[0,0]))[i]=SWAPCD;(S.ex||(S.ex=[])).push({x:F.x,t:0,k:8,c:0})}
const CS_T=9.5,CS_AT=20,KC_T=10,KC_AT=10,GX_I=7,GX_T=GX_I+12.5,GX_AT=30;
// AWK do Diu: <=30% de vida libera o botão; cutscene suga sangue (cura 70%) e entra na ULT
const SK_COST=50,SK_HEAL=45,SK_DMG=15,SK_R=190,SK_P1=.55,SK_P2=1.45,SK_P3=1.85,SK_P4=3.3,SK_T=3.75;
const AWK_TH=.3,AWK_HEAL=.7,DV_T=8.2,DV_AT=2.9,DV_END=5.6,TS_SND=4,TS_EYE=5.85,TS_T=6.65,TS_Y=96,TS_RISE=.9,TS_COST=80,TS_STUN=9;
const SNAP=new WeakMap(),BTD_BACK=60,BTD_HP=.7,BTD_TH=.4,BTD_FREEZE=1.5;
function snapSave(S){let L=SNAP.get(S);if(!L){L=[];SNAP.set(S,L)}const last=L[L.length-1];if(last&&S.mt-last.t<1)return;
 try{L.push({t:S.mt,d:structuredClone({f:S.f,bn:S.bn,fz:S.fz,fu1:S.fu1,sc:S.sc,mn:S.mn,gsc:S.gsc,csd:S.csd})})}catch(e){return}
 while(L.length&&S.mt-L[0].t>BTD_BACK+2)L.shift()}
function btdCheck(S){const i=S.f.findIndex(f=>f.ch===KR&&f.rq>0&&f.kb&&!f.btdU&&f.hp<=f.mhp*BTD_TH);if(i<0)return false;
 const L=SNAP.get(S);if(!L||!L.length)return false;
 const sn=L.find(e=>S.mt-e.t<=BTD_BACK&&e.d.f[i]&&e.d.f[i].ch===KR);if(!sn)return false;
 const d=structuredClone(sn.d);S.f=d.f;S.bn=d.bn;S.fz=d.fz;S.fu1=d.fu1;S.sc=d.sc;S.mn=d.mn;S.gsc=d.gsc;S.csd=d.csd;
 const k=S.f[i];k.hp=k.mhp*BTD_HP;k.rq=2;k.btdU=1;k.kb=1;k.bm=0;k.s='idle';k.t=0;k.done=false;k.g=false;k.st=0;k.y=0;k.vy=0;
 S.pr=[];S.ex=[];S.cl=null;S.cw=null;S.kc=null;S.kcd=1;S.bt={t:0,i};SNAP.set(S,[]);return true}
let VGC=null;
const PT_T=4.6,PO_R=36,PO_HEAL=.25,PO_DELAY=2,poOk=f=>!!f&&f.hp>0&&(pk(f)===0||pk(f)===4),
poSide=S=>{if(!S.bn)return -1;for(const i of[0,1]){const z=S.fz&&S.fz[i],a=z?z.a:S.f[i],b=z?z.b:S.bn[i];if(!a||!b)continue;const x=pk(a),y=pk(b);if(((x===0&&y===4)||(x===4&&y===0))&&(z?S.f[i].hp>0:(a.hp>0&&b.hp>0)))return i}return -1};
function potara(S,dt){
 if(S.over||S.pod)return;
 if(!S.po){if(poSide(S)<0){S.pot=0;return}S.pot=(S.pot||0)+dt;if(S.pot>=PO_DELAY){S.po={x:W/2,t:0,s:poSide(S)};(S.ex||(S.ex=[])).push({x:W/2,t:0,k:10})}return}
 S.po.t+=dt;
 const f=S.f[S.po.s];
 if(poOk(f)&&Math.abs(f.x-S.po.x)<PO_R&&(f.y||0)<70){
  f.hp=Math.min(f.mhp,f.hp+f.mhp*PO_HEAL);(S.ex||(S.ex=[])).push({x:S.po.x,t:0,k:10});S.pp=S.pp||[0,0];S.pp[S.po.s]=1;S.pt={t:0,s:S.po.s};S.po=null;S.pod=1}}
const IC_T=1.5;
/* AWK do Jotaro: com 20% de vida ou menos aparece o botão; pose apontando (Star Platinum + Jotaro), o tempo para, rage cheio e o inimigo fica stunado 5s */
const JA_TH=.2,JA_EYE=1.85,JA_T=2.65,JA_STUN=5;
/* cutscene de abertura: só quando os dois lutadores que ENTRAM em campo são Jotaro e Diu (um de cada) */
function icInit(S){if(S&&S.f&&S.f.length>=2){const a=S.f[0].ch,b=S.f[1].ch;if((a===JT&&b===DIU)||(a===DIU&&b===JT))S.ic={t:0}}}
const CM_TH=.3,CM_AUD=11.7,CM_P=[11.7,12.6,14.5,16.4,18.2,20.1],CM_T=21.4,CM_HEAL=.35,LV_COST=5,LV_T=6,LV_JUMP=3,LV_SPD=1.7,LV_DASH=1.4,EM_COST=55,EM_DMG=35,EM_BLD_T=5,EM_HIT=.45,EM_OUT=1.7,EM_STUN=1.2,EM_REACH=115,EM_LIFT=14;
/* Made in Heaven: C-Moon com 20% de vida ou menos -> cutscene (soco do oponente/stand, preso nos metais, gravidade invertida, ônibus espacial) e evolução */
const ACL_COST=50,ACL_T=8,ACL_SPD=3,ACL_ATK=2,/* Made in Heaven, 3ª habilidade (Q): aceleração do tempo */MS_COST=60,MS_DMG=40,MS_BLD_T=7,MS_STUN=3,MS_ORB=1.35,MS_HIT=1.5,MS_REV=2,MS_ENDR=46,MS_HOLE_T=6,MS_ARM_T=.3;/* buraco no estômago dura 6s; o braço só aparece por 0,3s *//* Made in Heaven, 2º ataque (R): gira em volta do inimigo e perfura o peito (40 de dano, 7s de sangramento de 5/s, 3s de stun) */
function msPos(f,o,T){const u=Math.min(1,T/MS_ORB),ph=MS_REV*6.2832*Math.pow(u,1.6),R=(f.msr||100)+(MS_ENDR-(f.msr||100))*u*u;return{x:o.x+(f.msd||1)*R*Math.cos(ph),z:Math.sin(ph)}}
const MK_COST=67,MK_N=5,MK_DMG=10,MK_BLD=1.7,MK_BLD_T=10,MK_RUN=.55,MK_APP=2.2,MK_T0=2.45,MK_GAP=.15,MK_FLY=.14,MK_BEH=58;/* Made in Heaven, 1º ataque (E): acelera até sumir do jogo, reaparece ATRÁS do inimigo e joga 5 facas (10 de dano cada) + sangramento de 1.7/s por 10s */
/* Made in Heaven, 4ª habilidade (Z): mini ult. 2 dashes -> barragem -> acelera e some por 3s -> volta perfurando o peito -> 5 facas */
const MU_COST=100,MU_D=.6,MU_B=2.1,MU_A=MU_B+MK_RUN,MU_R=MU_A+3,MU_H=MU_R+.25,MU_K=MU_H+.6,MU_END=MU_K+1.1,MU_HITS=10,MU_DMG=3,MU_PIERCE=30,MU_ANK=12;/* as 5 facas da mini ult miram o tornozelo */
function mhUlt(f,o,dt,S){
 const T=f.t,cl=v=>Math.max(28,Math.min(W-28,v)),end=()=>{f.s='idle';f.t=0;f.done=false},lock=t=>{if(o.hp>0){o.st=Math.max(o.st||0,t);o.tsm=0;o.s='hit';o.t=0;o.done=false;o.g=false;o.orb=0}};
 f.g=false;f.inv=Math.max(f.inv||0,.05);
 if(o.hp<=0&&T<MU_K)return end();
 if(T<MU_D){const k=T<MU_D/2?0:1;if(f.udk!==k){f.udk=k;f.ox=f.x;f.dir=o.x>f.x?1:-1;f.utx=cl(k?o.x-f.dir*55:(f.x+o.x-f.dir*55)/2)}
  const u=Math.min(1,(T-k*MU_D/2)/.12);f.x=f.ox+(f.utx-f.ox)*u;f.dx=f.dir;f.tpd=1}
 else if(T<MU_B){
  if(!f.ubh){if(!(hitOk2(o)&&!frz(o)&&o.y<AIR&&Math.abs(o.x-f.x)<90))return end();f.ubh=1;f.dir=o.x>=f.x?1:-1}
  lock(.1);o.x=cl(f.x+f.dir*55);
  while(f.un<MU_HITS&&T>=MU_D+f.un*(MU_B-MU_D)/MU_HITS){f.un++;o.hp=Math.max(0,o.hp-MU_DMG*mulOf(f));(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}}
 else if(T<MU_A){const u=(T-MU_B)/MK_RUN;f.x=cl(f.x+f.dir*(140+1100*u*u)*dt)}
 else if(T<MU_R){}/* sumido por 3s: o oponente fica livre */
 else if(T<MU_H){if(!f.urt){f.urt=1;f.dir=o.dir||1;f.ux=cl(o.x-f.dir*180)}f.dir=o.x>=f.x?1:-1;const u=(T-MU_R)/(MU_H-MU_R);f.x=cl(f.ux+(o.x-f.dir*46-f.ux)*u)}
 else if(!f.uph){f.uph=1;f.dir=o.x>=f.x?1:-1;f.x=cl(o.x-f.dir*46);
  if(!(hitOk2(o)&&!(o.bd>0)&&!(o.gr>0)))return end();
  o.hp=Math.max(0,o.hp-MU_PIERCE*mulOf(f));o.mhh=MS_HOLE_T;lock(2);o.pbl=Math.max(o.pbl||0,MS_BLD_T);o.pbd=0;(S.ex||(S.ex=[])).push({x:o.x,t:0,k:40})}
 else if(T>=MU_K){
  if(!f.uks){f.uks=1;f.dir=o.x>=f.x?1:-1;f.x=cl(o.x-f.dir*150);f.mkd=f.dir}
  while(f.ukn<MK_N&&T>=MU_K+.25+f.ukn*MK_GAP){const k=++f.ukn;S.pr.push({k:32,ow:f.i,ank:1,sx:f.x+f.dir*22,sy:G-96+((k-1)%3)*9,tx:o.x,ty:G-(o.y||0)-MU_ANK,t:0,fl:MK_FLY,dir:f.dir})}
  if(T>=MU_END)end()}
}
/* Made in Heaven, 5ª habilidade (X): faca no crânio -> aparece atrás -> barragem no peito -> soco forte no crânio. 15+30+25 = 70; o sangramento não dá dano */
const SH_COST=80,SH_IN=.45,SH_B=1.45,SH_W=2.75,SH_P=3.1,SH_L=4.7,SH_END=4.95;
function mhSkull(f,o,dt,S){
 const T=f.t,cl=v=>Math.max(28,Math.min(W-28,v)),end=()=>{f.s='idle';f.t=0;f.done=false},dmg=v=>{o.hp=Math.max(0,o.hp-v*mulOf(f))},lock=()=>{if(o.hp>0){o.st=Math.max(o.st||0,.1);o.tsm=0;o.s='hit';o.t=0;o.done=false;o.g=false;o.orb=0}};
 f.g=false;f.inv=Math.max(f.inv||0,.05);
 if(T<.3){f.dir=o.x>=f.x?1:-1;return}
 if(!f.sht){f.sht=1;if(!(hitOk2(o)&&!frz(o)&&o.y<AIR&&Math.abs(o.x-f.x)<300))return end();S.pr.push({k:32,nd:1,ow:f.i,sx:f.x+f.dir*22,sy:G-105,tx:o.x,ty:G-100,t:0,fl:.15,dir:f.dir})}
 if(o.hp>0)lock();
 if(T>=SH_IN&&!f.shk){f.shk=1;dmg(15)}
 if(T>=SH_B){
  if(!f.shm){f.shm=1;const od=o.dir||1;let bx=o.x-od*55;if(bx<28||bx>W-28)bx=o.x+od*55;f.x=cl(bx);f.dir=o.x>=f.x?1:-1}
  if(T<SH_W)o.x=cl(f.x+f.dir*55);
  while(f.shn<10&&T>=SH_B+f.shn*(SH_W-SH_B)/10){f.shn++;dmg(3);(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}}
 if(T>=SH_P&&!f.shp){f.shp=1;dmg(25);o.skbl=7;/* sangramento só visual */(S.ex||(S.ex=[])).push({x:o.x,t:0,k:40})}
 if(T>=SH_L&&!f.shl){f.shl=1;o.st=0;o.s='hit';o.t=0;o.kv=f.dir*SB_KV;o.vy=240;if(o.hp>0)o.qte={s:[0,0,0,0,0].map(()=>Math.random()*4|0),n:0,e:0}}
 if(T>=SH_END)end()
}
/* Stand devolve a faca: C = cutscene (stand pega e arremessa), F = voo até o MiH, W = janela do M1, B = voo de volta */
const SKT_C=.9,SKT_F=.8,SKT_W=.3,SKT_B=.3,SKT_DMG=5,SKT_BLD=2.5,SKT_BT=2;
function sktTick(S,a,b,dt){
 const hit=f=>{f.hp=Math.max(0,f.hp-SKT_DMG);f.rbl=SKT_BT;(S.ex||(S.ex=[])).push({x:f.x,t:0,k:20})};
 for(const f of S.f)if(f.rbl>0){const u=Math.min(dt,f.rbl);f.rbl-=u;if(f.hp>0)f.hp=Math.max(0,f.hp-SKT_BLD*u)}
 const k=S.stk;if(!k)return;const A=S.f[k.a],V=S.f[k.v],i=k.a===0?a:b;k.t+=dt;
 if(A.hp<=0||V.hp<=0){S.stk=null;return}
 if(k.back){if(k.t>=SKT_B){hit(V);S.stk=null}return}
 /* só vale o 1º clique com a faca no ar: clicou cedo demais, perdeu */
 if(k.t>=SKT_C&&!k.try&&i&&(i.jb||i.hv)){k.try=1;if(k.t>=SKT_C+SKT_F-SKT_W)k.ok=1}
 if(k.t>=SKT_C+SKT_F){if(k.ok){k.back=1;k.t=0}else{hit(A);S.stk=null}}
}
const MI_TH=.2,MI_HEAL=.5,MI_HIT_HP=.1,MI_P=[1.2,2.1,3,4,5.7,7,8.7,10.5],MI_T=11.8;
/* Made in Heaven, 3ª habilidade (Q): passados os 8s da aceleração nasce um buraco negro que engole o mundo; todos viajam pelo espaço até ele e voltam ao spawnpoint onde nasceram
   BH_P = [fim do nascimento do buraco negro, fim do mundo sendo engolido, fim da viagem (volta ao spawnpoint)] */
const BH_P=[2,6,10],BH_T=11.8,SPX=[182,490],SPD=[1,-1];
const lvOn=f=>f.ch===PC&&f.lv>0;
/* 4ª habilidade do Diego: aparecem 2 fazendeiros civis, ele arranha os dois e eles viram velociraptors aliados (RP_HP de vida; só somem quando o inimigo os mata) */
function rpSpawn(S,f){let s=f.dir;if(f.x+s*100>W-30||f.x+s*100<30)s=-s;f.dir=s;const L=S.rp||(S.rp=[]);
 for(let k=0;k<2;k++)L.push({ow:f.i,k,x:f.x+s*(58+k*42),dir:-s,age:0,r:0,cut:0,cutd:0,tr:0,t:0,mv:0,bt:0,cd:0,sd:38+k*18,hp:RP_HP,mhp:RP_HP,hc:0,fl:0})}
const rpAlive=(S,i)=>(S.rp||[]).some(m=>m.ow===i);
/* golpe do lutador `by` nos raptors do outro: raio r em volta de x; com dir, só o que estiver na frente */
function rpArea(S,by,x,r,d,dir){for(const m of S.rp||[])if(m.r&&m.ow!==by&&Math.abs(m.x-x)<r&&!(dir&&(m.x-x)*dir<-12))rpHurt(S,m,d)}
function rpHurt(S,m,d){if(m.hp<=0||!(d>0))return;m.hp=Math.max(0,m.hp-d);m.fl=.15;(S.ex||(S.ex=[])).push({x:m.x,t:0,k:5})}
function rpTick(S,dt){
 for(const f of S.f)f.rpn=0;
 /* barragens e golpes especiais: estado:[alcance, dano, intervalo, começa em, só de frente] */
 const B={gbar:[110,5,.2,.3],cgbar:[110,5,.2,.15],dbarr:[75,DB2_DMG,DB2_GAP,DB2_DASH],dempsey:[90,6,.2,.15],gazela:[90,12,.6,.15],ibpunch:[90,12,.6,.3],ibeat:[90,5,.2,0],ifig:[90,5,.2,.15],bdpunch:[90,12,.6,.2],beatdown:[90,5,.2,0],jbeat:[100,6,.25,JB_ST],sfinger:[SF_R,20,2,SF_HIT],sfseq:[SF_R,8,.3,SQ_ST],skull:[64,20,2,.15],iggy:[110,15,2,IG_S],cmpunch:[CMP_REACH+20,16,1.2,CMP_HIT],cmimp:[EM_REACH,20,3,EM_HIT],mhsk:[100,8,.25,.3],mhult:[120,8,.25,.3],mhspin:[100,25,2,MS_HIT],dsauro:[DS_R,DS_DMG,1,DS_HIT],drag:[70,DRAG_DMG,DRAG_TICK,0],grab:[GR_R,8,1,0],drev:[W,RV_DMG,1,RV_T0,1]};
 for(const m of S.rp||[]){if(m.hc>0)m.hc-=dt;if(m.fl>0)m.fl-=dt;const e=S.f[1-m.ow],a=e&&e.hp>0&&B[e.s];
  if(m.r&&a&&m.hc<=0&&e.t>=a[3]&&Math.abs(m.x-e.x)<a[0]&&!(a[4]&&(m.x-e.x)*e.dir<0)){m.hc=a[2];rpHurt(S,m,a[1]*mulOf(e))}}
 S.rp=(S.rp||[]).filter(m=>{const g=S.f[m.ow],t=S.f[1-m.ow];if(!g||g.hp<=0||m.hp<=0)return false;m.age+=dt;
 if(!m.r){if(!m.cutd&&m.age>=RP_CUT[m.k]){m.cutd=1;m.cut=.3}if(m.cut>0)m.cut-=dt;if(m.age>=RP_TF[m.k]){m.r=1;m.tr=.5;m.cd=.7}return true}
 if(m.tr>0)m.tr-=dt;m.mv=0;if(Math.abs(t.x-m.x)<60)t.rpn=1;if(m.bt>0)m.bt-=dt;if(m.cd>0)m.cd-=dt;if(t.hp<=0||m.tr>.25)return true;
 const dx=t.x-m.x;m.dir=dx>=0?1:-1;
 if(Math.abs(dx)>m.sd){m.x+=m.dir*RP_SPD*dt;m.mv=1}
 else if(m.cd<=0&&!(t.y>=AIR)){m.cd=RP_HIT;m.bt=.3;hurt(t,RP_DMG,{x:m.x,dir:m.dir,en:0,tr:0},0,1);(S.ex||(S.ex=[])).push({x:t.x,t:0,k:5})}
 m.x=Math.max(28,Math.min(W-28,m.x));return true})}
/* munição pelo mapa: quando o Diego fica sem balas, depois de AM_EVERY s cai uma caixa (só uma por vez); ao pegar andando por cima ele recebe as RV_N balas de uma vez; sem balas de novo, a próxima caixa cai */
function ammoTick(S,dt){
 for(const f of S.f)if(f.amg>0)f.amg=Math.max(0,f.amg-dt);
 const dg=S.f.filter(f=>f.ch===3);if(!dg.length){S.amt=0;return}
 const L=S.am||(S.am=[]);for(const q of L)q.t+=dt;
 if(!L.length&&dg.some(f=>f.hp>0&&!(f.ammo>0)&&f.ammo!==undefined)){S.amt=(S.amt||0)+dt;
  if(S.amt>=AM_EVERY){S.amt=0;L.push({x:Math.round(70+Math.random()*(W-140)),t:0})}}else S.amt=0;
 for(const f of dg){if(!(f.hp>0)||f.dn>0||(f.y||0)>45||(f.ammo??RV_N)>=RV_N)continue;
  const k=L.findIndex(q=>q.t>=.4&&Math.abs(q.x-f.x)<=AM_R);
  if(k>=0){L.splice(k,1);f.ammo=RV_N;f.amg=1.2}}}
function tick(S,a,b,dt){
 if(S.ic){S.ic.t+=dt;if(S.ic.t>=IC_T)S.ic=null;return}
 if(S.bt){S.bt.t+=dt;if(S.bt.t>=BTD_FREEZE)S.bt=null;return}
 if(S.pt){S.pt.t+=dt;if(S.pt.t>=PT_T)S.pt=null;return}
 if(S.zr){S.zr.t+=dt;if(S.zr.t>=GXR_CT)zrEnd(S);return}
 if(S.sk){const d=S.sk,g=S.f[d.i],o=S.f[1-d.i],t0=d.t;d.t+=dt;const a=Math.max(t0,SK_P3),b=Math.min(d.t,SK_P4);if(b>a){const q=(b-a)/(SK_P4-SK_P3);if(g&&g.hp>0)g.hp=Math.min(g.mhp,g.hp+SK_HEAL*q);if(o&&o.hp>0)o.hp=Math.max(0,o.hp-SK_DMG*q)}if(d.t>=SK_T)skEnd(S);return}
 if(S.vg){const v=S.vg,j=S.f[v.i],d=S.f[1-v.i];v.t+=dt;if(!v.hit&&v.t>=VG_KICK){v.hit=1;d.hp=Math.max(0,d.hp-VG_DMG)}
  if(v.t>=VG_T){const s=v.jx>v.ox?1:-1;j.x=v.jx;j.dir=-s;d.x=Math.max(28,Math.min(W-28,v.jx-s*62));d.dir=s;for(const f of[j,d]){f.s='idle';f.t=0;f.done=false;f.g=false;f.y=0;f.vy=0;f.kv=0;f.cv=0;f.st=0;f.orb=0}d.st=VG_STOP;d.tsm=1;j.tsm=0;S.vg=null}return}
 if(S.rr){const r=S.rr,j=S.f[1-r.i],q=r.i===0?b:a;if(q&&q.sp4&&j.ch===JT&&j.hp>0&&j.en>=VG_COST&&r.t>=RR_P3+1&&r.t<RR_P4){j.en-=VG_COST;let jx=r.ox+S.f[r.i].dir*120;if(jx<40||jx>W-40)jx=r.ox-S.f[r.i].dir*120;S.vg={t:0,i:j.i,ox:r.ox,jx};S.rr=null;return}
  r.t+=dt;if(r.t>=RR_T)rrEnd(S);return}
 if(S.kc){S.kc.t+=dt;if(S.kc.t>=KC_T){const f=S.f[S.kc.i];f.rq=2;S.kc=null;S.kcd=1}return}
 if(S.gx){S.gx.t+=dt;if(S.gx.t>=GX_T){const gf=S.f[S.gx.i];if(gf)gf.ger=1;S.gx=null;S.gxd=1}return}
 if(S.cm){const d=S.cm,f=S.f[d.i];d.t+=dt;if(f){f.s='idle';f.t=0;f.done=false;f.g=false;f.mv=0}if(d.t>=CM_T){if(f){f.cm=1;f.pg=0;f.hp=Math.min(f.mhp,f.hp+f.mhp*CM_HEAL)}S.cm=null}return}
 if(S.mh){const d=S.mh,f=S.f[d.i],o=S.f[1-d.i];d.t+=dt;if(f){f.s='idle';f.t=0;f.done=false;f.g=false;f.mv=0}if(o){o.s='idle';o.t=0;o.done=false;o.g=false;o.mv=0}
  if(d.t>=MI_P[1]&&!d.hit){d.hit=1;if(f)f.hp=Math.max(1,f.mhp*MI_HIT_HP)}/* o soco acerta: Pucci fica com 10% de vida */
  if(d.t>=MI_P[7]&&!d.ev){d.ev=1;if(f){f.mih=1;f.pg=0;f.hp=Math.min(f.mhp,f.hp+f.mhp*MI_HEAL)}}
  if(d.t>=MI_T){if(f&&!f.mih){f.mih=1;f.hp=Math.min(f.mhp,f.hp+f.mhp*MI_HEAL)}S.mh=null}return}
 if(S.bh){const d=S.bh;d.t+=dt;for(const q of S.f){q.s='idle';q.t=0;q.done=false;q.g=false;q.mv=0}
  if(d.t>=BH_P[2]&&!d.ret){d.ret=1;for(const q of S.f){q.x=SPX[q.i];q.dir=SPD[q.i];q.y=0;q.vy=0;q.kv=0}const pc=S.f[d.i];if(pc.hp>0)pc.hp=pc.mhp}/* volta ao spawnpoint onde nasceram; no universo resetado o Pucci recupera 100% da vida */
  if(d.t>=BH_T)S.bh=null;return}
 if(S.dv){const d=S.dv,f=S.f[d.i],t0=d.t;d.t+=dt;if(f&&f.hp>0){const a=Math.max(t0,DV_AT),b=Math.min(d.t,DV_END);if(b>a)f.hp=Math.min(f.mhp,f.hp+f.mhp*AWK_HEAL*(b-a)/(DV_END-DV_AT))}if(d.t>=DV_T){if(f){f.ult=1;f.aw=2}S.dv=null}return}
 if(S.ja){const d=S.ja,f=S.f[d.i],T=(d.t+=dt);
  if(f){f.s='idle';f.t=0;f.done=false;f.g=false;f.y=0;f.vy=0;f.jpt=Math.max(0,Math.min(1,(T-.15)/.55,(JA_T-T)/.3))}
  if(T>=JA_EYE&&!d.fz){d.fz=1;if(f){f.rg=100;f.rgo=RG_T}const o=S.f[1-d.i];if(o&&o.hp>0){o.st=JA_STUN;o.tsm=1;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0}}
  if(T>=JA_T){if(f)f.jpt=0;S.ja=null}return}
 if(S.ts){const d=S.ts,f=S.f[d.i],T=(d.t+=dt);
  /* Diu sobe, paira até gritar, o tempo para, e ele desce; o stun só começa a correr quando ele pisa no chão */
  let y;if(T<TS_RISE){const u=T/TS_RISE;y=TS_Y*(1-Math.pow(1-u,3))}else if(T<TS_EYE)y=TS_Y+Math.sin(T*3.2)*3;else{const u=Math.min(1,(T-TS_EYE)/(TS_T-TS_EYE));y=TS_Y*(1-u*u)}
  if(f){f.y=Math.max(0,y);f.vy=0;f.s='idle';f.t=0;f.done=false;f.tsa=Math.max(0,Math.min(1,(T-(TS_SND-.35))/.35,(TS_T-T)/.3));f.sdal=0}
  if(T>=TS_EYE&&!d.fz){d.fz=1;const o=S.f[1-d.i];if(o&&o.hp>0){o.st=TS_STUN;o.tsm=1;o.s='idle';o.t=0;o.done=false;o.g=false;o.orb=0}}
  if(T>=TS_T){if(f){f.y=0;f.tsa=0;f.sdal=.001;f.swt=.3}S.ts=null}return}
 if(S.cs){S.cs.t+=dt;if(S.cs.t>=CS_T){const f=S.f[S.cs.i];f.br=1;f.hf=.8;f.hc=BR_HITS;S.cs=null;S.csd=1}return}
 if(!S.over){S.mt=(S.mt||0)+dt;snapSave(S);ammoTick(S,dt);rpTick(S,dt);const ks=S.kks||(S.kks=[0,0]),gs=S.gks||(S.gks=[0,0]),cs=S.cks||(S.cks=[0,0]);if(S.mt>=KC_AT){const i=S.f.findIndex(f=>f.ch===KR&&f.hp>0&&!(f.rq>0)&&!ks[f.i]);if(i>=0){ks[i]=1;S.kc={t:0,i}}}
  if(S.mt>=GX_AT){const i=S.f.findIndex(f=>f.ch===GN&&f.hp>0&&!f.ger&&!gs[f.i]);if(i>=0){gs[i]=1;S.gx={t:0,i}}}
  if(S.mt>=CS_AT){const i=S.f.findIndex(f=>hs(f,7)&&!f.br&&f.hp>0&&!cs[f.i]);if(i>=0){cs[i]=1;S.cs={t:0,i}}}}
 let p=S.f[0],e=S.f[1];const dyf=S.f.find(f=>f.dy>0);
 if(dyf){if((dyf.i===0?a:b).nk)nika(dyf);else if((dyf.dy-=dt)<=0){dyf.dy=0;S.over=1;S.win=1-dyf.i}return}
 if(!S.over&&!dyf&&!S.cl&&!S.dc&&!S.zr){for(const f of S.f){if(f.ch!==PC||f.hp<=0||f.cm||f.cmq||f.pc||f.ns>0||f.gr>0||f.bd>0||f.dn>0||f.st>0)continue;if(f.hp<=f.mhp*CM_TH&&S.f[1-f.i].hp>0){f.cmq=1;f.s='idle';f.t=0;f.done=false;f.g=false;f.y=0;f.vy=0;f.mv=0;S.cm={t:0,i:f.i};return}}}
 if(!S.over&&!dyf&&!S.cl&&!S.dc&&!S.zr){for(const f of S.f){if(f.ch!==PC||f.hp<=0||!f.cm||f.mih||f.mhq||f.pc||f.ns>0||f.gr>0||f.bd>0||f.dn>0||f.st>0)continue;if(f.hp<=f.mhp*MI_TH&&S.f[1-f.i].hp>0){f.mhq=1;f.s='idle';f.t=0;f.done=false;f.g=false;f.y=0;f.vy=0;f.mv=0;f.lv=0;S.mh={t:0,i:f.i};return}}}
 if(!S.over&&!dyf&&!S.cl&&!S.dc&&!S.zr){for(const f of S.f){if(!f.aclEnd)continue;f.aclEnd=0;const o=S.f[1-f.i];if(f.ch!==PC||!f.mih||f.hp<=0||o.hp<=0)continue;for(const q of S.f){q.s='idle';q.t=0;q.done=false;q.g=false;q.mv=0;q.y=0;q.vy=0;q.kv=0}S.bh={t:0,i:f.i};return}}
 if(!S.over&&!dyf&&!S.cl&&!S.dc&&!S.zr){for(const f of S.f){if(f.ch!==DIU||f.hp<=0||f.aw===2)continue;if(f.hp<=f.mhp*AWK_TH)f.aw=1;const inp=f.i===0?a:b;if(f.aw===1&&inp&&inp.awk&&!(f.ns>0)&&f.s==='idle'&&!frz(f)&&!(f.y>0)&&S.f[1-f.i].hp>0){f.aw=2;f.s='idle';f.t=0;f.done=false;f.g=false;S.dv={t:0,i:f.i};return}}}
 if(!S.over&&!dyf&&!S.cl&&!S.dc&&!S.zr){for(const f of S.f){if(f.ch!==JT||f.hp<=0||f.aw===2)continue;if(f.hp<=f.mhp*JA_TH)f.aw=1;const inp=f.i===0?a:b;if(f.aw===1&&inp&&inp.awk&&!(f.ns>0)&&f.s==='idle'&&!frz(f)&&!(f.y>0)&&S.f[1-f.i].hp>0){f.aw=2;f.s='idle';f.t=0;f.done=false;f.g=false;S.ja={t:0,i:f.i};return}}}
 if(!S.over&&!dyf&&!S.cl&&!S.dc&&!S.zr){for(const f of S.f){if(f.ch!==DIU||f.hp<=0)continue;const o=S.f[1-f.i],inp=f.i===0?a:b;if(inp&&inp.sp&&f.s==='idle'&&!frz(f)&&!(f.y>0)&&o.hp>0&&!(o.y>0)&&!(o.bd>0)&&!(o.gr>0)&&f.en>=SK_COST&&Math.abs(o.x-f.x)<=SK_R){f.en-=SK_COST;f.g=false;f.dir=o.x>f.x?1:-1;S.sk={t:0,i:f.i,ox:o.x,gx:f.x,dir:f.dir};return}}}
 if(!S.over&&!dyf&&!S.cl&&!S.dc&&!S.zr){for(const f of S.f){if(f.ch!==DIU||!(f.ult>0)||f.hp<=0)continue;const o=S.f[1-f.i],inp=f.i===0?a:b;if(inp&&inp.sp4&&f.s==='idle'&&!frz(f)&&!(f.y>0)&&o.hp>0&&f.en>=RR_COST){f.en-=RR_COST;f.s='idle';f.t=0;f.done=false;f.g=false;S.rr={t:0,i:f.i,ox:o.x,gx:Math.max(28,Math.min(W-28,o.x-f.dir*84))};return}if(inp&&inp.sp3&&f.s==='idle'&&!frz(f)&&!(f.y>0)&&o.hp>0&&!(o.st>0)&&f.en>=TS_COST){f.en-=TS_COST;f.s='idle';f.t=0;f.done=false;f.g=false;S.ts={t:0,i:f.i};return}}}
 if(S.bn){S.fz=S.fz||[null,null];S.fu1=S.fu1||[0,0];
  for(const i of[0,1]){const z=S.fz[i],f0=S.f[i];
   if(z){if((z.t-=dt)<=0&&f0.s!=='fuse')unfuse(S,i)}
   else if((i?b:a).fu&&!(f0.dn>0)&&!S.fu1[i]&&canF(f0,S.bn[i])&&f0.s==='idle'&&!frz(f0)&&f0.en>=FU_COST&&S.bn[i].hp>0)fuse(S,i)}
  const sc=S.sc||(S.sc=[0,0]);for(const i of[0,1]){sc[i]=Math.max(0,sc[i]-dt);const f=S.f[i],bn=S.bn[i];bn.en=Math.min(100,bn.en+BEN_EN*dt);if(bn.dn>0)bn.dn=Math.max(0,bn.dn-dt);if((i?b:a).tg&&!(f.dn>0)&&!(f.mon>0)&&sc[i]<=0&&f.s==='idle'&&!frz(f)&&bn.hp>0){swap(S,i);sc[i]=SWAPCD}}p=S.f[0];e=S.f[1]}
 if(S.cw&&(S.cw.t+=dt)>1.4)S.cw=null;
 if(S.rb&&(S.rb.t+=dt)>DC_RB)S.rb=null;
 if(S.bw&&(S.bw.t+=dt)>1.6)S.bw=null;
 if(!S.cl&&!S.dc&&!S.bc)dcTry(S);
 if(!S.cl&&!S.dc&&!S.bc)bcTry(S);
 for(const f of S.f)if(f.s==='bclost'){const w=S.f[1-f.i];if(!(w.s==='gbar'&&w.hp>0&&w.bcm)){f.s='idle';f.t=0;f.done=false}}
 for(const f of S.f)f.igz=0;for(const f of S.f)if(f.ch===JT&&f.hp>0&&(f.s==='iggy'&&f.igh===1||f.s==='jbeat'&&f.t<JB_FIN||(f.s==='sfinger'||f.s==='sfseq')&&f.sfh===1||f.s==='skull'&&f.skh===1&&!f.skl))S.f[1-f.i].igz=1;
  for(const f of S.f)if(f.bcm&&f.s!=='gbar')f.bcm=0;
 for(const f of S.f)if(f.s==='dclash'&&!S.dc&&S.f[1-f.i].s!=='dcpunch'){f.s='idle';f.t=0}
 if(S.cl)clUp(S,a,b,dt);else if(S.dc)dcUp(S,a,b,dt);else if(S.bc)bcUp(S,a,b,dt);else{step(p,e,a,dt,S);if(!S.cl)step(e,p,b,dt,S)}
 for(const f of S.f)if(f.s==='drag'){const t=S.f[1-f.i];
  if(f.hp<=0||t.hp<=0||!(t.gr>0)){t.gr=0;f.s='idle';f.t=0;f.dp=0;f.lzl=0;continue}
  f.x+=f.dir*DRAG_SPD*dt;const wall=f.dir>0?f.x>=W-28:f.x<=28;f.x=Math.max(28,Math.min(W-28,f.x));
  if(!f.dp){
   t.x=Math.max(28,Math.min(W-28,f.x-f.dir*DRAG_BACK));t.y=0;t.vy=0;
   f.gc=(f.gc||0)+dt;while(f.gc>=DRAG_TICK){f.gc-=DRAG_TICK;hurt(t,DRAG_DMG,f,1,1);(S.ex||(S.ex=[])).push({x:t.x,t:0,k:5})}
   if(wall||f.t>=DRAG_GO){f.dp=1;f.dir=-f.dir;f.t=0;f.gc=0;(S.ex||(S.ex=[])).push({x:t.x,t:0,k:9,c:11})}}
  else{
   {const off=DRAG_BACK+(DRAG_FRONT-DRAG_BACK)*Math.min(1,f.t/.25);t.x=Math.max(28,Math.min(W-28,f.x+f.dir*off));t.y=0;t.vy=0;t.dir=-f.dir;f.tof=Math.abs(t.x-f.x)}f.lzl=f.dir>0?W-f.x:f.x;
   f.gc=(f.gc||0)+dt;while(f.gc>=DRAG_TICK){f.gc-=DRAG_TICK;hurt(t,SOP_DMG*mulOf(f)*zp(f,ZA),f,1,1);(S.ex||(S.ex=[])).push({x:t.x+t.dir*45,t:0})}
   if(wall||f.t>=DRAG_RET){t.gr=0;t.s='hit';t.t=0;t.done=false;t.kv=f.dir*450;t.vy=320;t.y=.01;f.s='idle';f.t=0;f.dp=0;f.lzl=0;(S.ex||(S.ex=[])).push({x:t.x,t:0,k:9,c:11})}}}
 for(const f of S.f)if(f.gr>0&&S.f[1-f.i].s!=='drag')f.gr=0;
 for(const f of S.f)if(f.s==='beatdown'){const t=S.f[1-f.i];
  if(f.hp<=0||t.hp<=0||!(t.bd>0)){t.bd=0;f.s='idle';f.t=0;continue}
  t.bdr=Math.max(0,BD_T-f.t);{const tf=bdTf(f,t);for(let th=BD_REL+BD_GAP*f.bdn+tf;th<=BD_T&&f.t>=th;th=BD_REL+BD_GAP*f.bdn+tf){f.bdn++;hurt(t,BD_DMG,f,1,1)}}
  if(f.t>=BD_T){t.bd=0;t.s='hit';t.t=0;t.done=false;t.kv=f.dir*BD_KV;t.vy=380;t.y=.01;f.s='idle';f.t=0;t.fin=f.fin=FIN_T;t.fk=1;f.fk=2;(S.ex||(S.ex=[])).push({x:t.x,t:0,k:9,c:11})}}
 for(const f of S.f)if(f.s==='ibeat'){const t=S.f[1-f.i],tot=Math.floor(IB_T*IB_RATE);
  if(f.hp<=0||t.hp<=0||!(t.bd>0)){t.bd=0;f.s='idle';f.t=0;continue}
  t.bdr=Math.max(0,IB_T-f.t);t.bdm=IB_T;
  while(f.ibn<tot&&f.t>=(f.ibn+1)/IB_RATE){f.ibn++;hurt(t,IB_DMG,f,1,1);(S.ex||(S.ex=[])).push({x:t.x,t:0,k:14,sd:Math.random()*6})}
  if(f.t>=IB_T){t.bd=0;t.s='hit';t.t=0;t.done=false;t.kv=f.dir*BD_KV;t.vy=380;t.y=.01;f.s='idle';f.t=0;(S.ex||(S.ex=[])).push({x:t.x,t:0,k:9,c:11})}}
 gkUp(S,dt);
 for(const f of S.f)if((f.ch===GN||f.ch===KR||f.ch===DIU||f.ch===JT||f.ch===PC)&&f.s==='gbar'){const o=S.f[1-f.i],gp=f.ch===KR?KQ_GAP:GB_GAP,n=f.ch===KR?KQ_N:Math.round((f.ch===DIU||f.ch===JT||f.ch===PC?DB_T:GB_T)/gp);
  while(f.gn<n&&f.t>=(f.gn+.5)*gp){f.gn++;
   if(o.hp>0&&(o.x-f.x)*f.dir>0&&Math.abs(o.x-f.x)<=GB_R){const ox=o.x;hurt(o,(f.ch===KR?KQ_DMG:f.ger?GER_DMG:f.ch===DIU||f.ch===JT||f.ch===PC?DB_DMG:GB_DMG)*(f.bcm||1),f,0,1);if(!frz(o))o.x=ox;if(f.ch!==JT&&f.ch!==PC)(S.ex||(S.ex=[])).push({x:o.x,t:0,k:5})}}}
 for(const t of S.f)if(t.sl>0&&S.f[1-t.i].hp<=0)t.sl=0;
 for(const t of S.f)if(t.bd>0){const a=S.f[1-t.i];if(a.s!=='beatdown'&&a.s!=='ibeat')t.bd=0}
 for(const f of S.f)if(f.tw>0)f.hp=Math.max(0,f.hp-(f.twk?DT_DPS:TORN_DPS)*zr(f)*dt);
 for(const f of S.f){if(!(f.tw>0)){f.twd=0;continue}if(!f.twd)continue;const a=S.f[1-f.i];f.twb=(f.twb||0)+dt;
  while(f.twb>=TORN_T/DT_BITES&&(f.twn||0)<DT_BITES&&f.hp>0){f.twb-=TORN_T/DT_BITES;f.twn=(f.twn||0)+1;for(let k=0;k<DT_N;k++)hurt(f,DT_DMG,a,1,1);(S.ex||(S.ex=[])).push({x:f.x,t:0,k:5})}
  if(f.twn>=DT_BITES)f.twd=0}
 const d=e.x-p.x;if(Math.abs(d)<34&&!crossing(p)&&!crossing(e)){const s=Math.sign(d)||1,m=(34-Math.abs(d))/2;p.x-=s*m;e.x+=s*m}
 S.mn=(S.mn||[]).filter(m=>{const t=S.f[1-m.ow];if((m.t-=dt)<=0)return false;m.mv=0;if(m.bt>0)m.bt-=dt;if(m.cd>0)m.cd-=dt;if(t.hp<=0||S.f[m.ow].gr>0||S.f[m.ow].bd>0)return true;
  const dx=t.x-m.x;m.dir=dx>=0?1:-1;
  if(Math.abs(dx)>m.sd){m.x+=m.dir*MN_SPD*dt;m.mv=1}
  else if(m.cd<=0&&!(t.y>=AIR)){m.cd=MN_CD;m.bt=.3;hurt(t,MN_DMG,{x:m.x,dir:m.dir,en:0,tr:0},0,1);(S.ex||(S.ex=[])).push({x:t.x,t:0,k:5})}
  m.x=Math.max(28,Math.min(W-28,m.x));return true});
 S.gsc=(S.gsc||[]).filter(m=>{const t=S.f[1-m.ow];if((m.t-=dt)<=0)return false;m.mv=0;if(m.bt>0)m.bt-=dt;if(m.u<1)m.u=Math.min(1,m.u+dt*4);
  if(m.sd)return true;
  if(t.hp<=0||S.f[m.ow].gr>0||S.f[m.ow].bd>0)return true;
  const dx=t.x-m.x;m.dir=dx>=0?1:-1;
  if(Math.abs(dx)>GXS_REACH){m.x+=m.dir*GXS_SPD*dt;m.mv=1}
  else if(!(t.y>=AIR)&&!(t.s==='dodge'&&t.t<.25||t.s==='nika'||t.s==='fuse'||t.inv>0)){m.sd=1;m.bt=.25;m.t=Math.min(m.t,.4);(t.psn||(t.psn=[])).push(GXS_POIT);S.ex.push({x:t.x,t:0,k:5})}
  m.x=Math.max(28,Math.min(W-28,m.x));return true});
 {S.kn=(S.kn||[]).filter(k=>S.f[k.ow]&&S.f[k.ow].ch===DIU&&S.f[k.ow].hp>0);const kn=S.kn;
  for(const f of S.f){if(f.ch!==DIU||f.hp<=0){f.kx=null;continue}
   const own=kn.filter(k=>k.ow===f.i);
   if((f.kn||0)+own.length<KN_MAX){f.kt=(f.kt||0)+dt;if(f.kt>=KN_T){f.kt=0;let kx=W/2,best=-1;for(let r=0;r<12;r++){const c=70+Math.random()*(W-140),dd=Math.abs(c-f.x);if(dd>best){best=dd;kx=c;if(dd>=150)break}}kn.push({x:kx,ow:f.i,t:0})}}else f.kt=0;
   for(let r=kn.length-1;r>=0;r--){const k=kn[r];if(k.ow===f.i&&f.y<AIR&&Math.abs(k.x-f.x)<28&&(f.kn||0)<KN_MAX){f.kn=(f.kn||0)+1;kn.splice(r,1)}}
   const nx=kn.filter(k=>k.ow===f.i).sort((a,b)=>Math.abs(a.x-f.x)-Math.abs(b.x-f.x))[0];f.kx=nx?nx.x:null}
  for(const k of kn)k.t+=dt}
 sktTick(S,a,b,dt);
 for(const f of S.f)if(f.dbl>0){const q=Math.min(dt,f.dbl);f.dbl-=q;if(f.hp>0)f.hp=Math.max(0,f.hp-5*q)}/* arranhão do Diego: 5 de dano por segundo */
 for(const f of S.f)if(f.rvb&&f.rvb.length){let d=0;f.rvb=f.rvb.map(r=>{const u=Math.min(dt,r);d+=RV_BLP*u;return r-u}).filter(r=>r>1e-6);if(f.hp>0)f.hp=Math.max(0,f.hp-d)}/* sangramento do revólver: cada tiro soma uma carga de 1s com 5 de dano (acumula) */
 for(const f of S.f)if(f.bld){f.bld.t-=dt;if(f.bld.t<=0)f.bld=null;else if(f.hp>0)f.hp=Math.max(0,f.hp-KN_BLD*f.bld.n*dt)}
 for(const f of S.f){if(f.bh>0)f.bh-=dt;if(f.bhf>0)f.bhf-=dt}/* furos de bala */
 for(const f of S.f)if(f.pbd>0)f.pbd-=dt;else if(f.pbl>0){const u=Math.min(dt,f.pbl);f.pbl-=u;if(f.hp>0)f.hp=Math.max(0,f.hp-PS_BLD*u)}
 for(const f of S.f)if(f.psn&&f.psn.length){f.psn=f.psn.map(v=>v-dt).filter(v=>v>0);if(f.hp>0)f.hp=Math.max(0,f.hp-GXS_POIS*dt*f.psn.length)}
 S.ex=(S.ex||[]).filter(e=>(e.t+=dt)<(e.k===16?.8:e.k===8?1.2:e.k===11?.9:e.k===28||e.k===27?.9:e.k===12?.7:e.k===50?1:e.k===15||e.k===21||e.k===17||e.k===26?.7:e.k===22?.8:e.k===40?.7:e.k===42?2.8:e.k===45?.4:.4));
 if(!S.cl){const qa=S.pr.find(q=>!q.k&&q.ow===0),qb=S.pr.find(q=>!q.k&&q.ow===1);
  if(qa&&qb&&qa.dir!==qb.dir&&Math.abs(qb.x-qa.x)<CL_R&&clOk(S.f[0])&&clOk(S.f[1])&&['idle','power'].includes(S.f[0].s)&&['idle','power'].includes(S.f[1].s)){
   S.pr=S.pr.filter(q=>q!==qa&&q!==qb);clash(S,(qa.x+qb.x)/2,[qa.m||1,qb.m||1])}}
 S.pr=S.pr.filter(q=>{
  const t=S.f[1-q.ow],air=t.y>=AIR;
  if(S.f[q.ow].gr>0||S.f[q.ow].bd>0)return true;
  {const d={1:SHU,2:RASEN,3:RAIO_DMG,4:15,5:20,6:RB_NORMAL,8:ACE_DMG,13:BEAM,16:15,23:KQ_CAR_DMG,25:GXS_DMG,29:KN_DMG*(q.n||1),30:PS_DMG,31:10,32:MK_DMG}[q.k===undefined?13:q.k];
   const x=q.k===32?(q.t+dt>=q.fl&&!q.nd?q.tx:null):q.x,low=!((q.k===3||q.k===8)&&q.y<G-150);
   if(d&&x!=null&&low)for(const m of S.rp||[])if(m.r&&m.ow!==q.ow&&Math.abs(m.x-x)<30&&!(q.rh&&q.rh[m.ow+'-'+m.k])){(q.rh||(q.rh={}))[m.ow+'-'+m.k]=1;rpHurt(S,m,d*(q.m||1))}}
  if(q.k===1){q.x+=q.dir*200*dt;
   if((Math.abs(q.x-t.x)<28&&!air)||q.x<20||q.x>W-20){S.ex.push({x:q.x,t:0});if(Math.abs(q.x-t.x)<50&&!air)hurt(t,SHU*(q.m||1),S.f[q.ow],1,1);return false}
   return true}
  if(q.k===2){q.x+=q.dir*280*dt;if(Math.abs(q.x-t.x)<34&&!air){S.ex.push({x:q.x,t:0});hurt(t,RASEN*(q.m||1),S.f[q.ow],1,1);return false}
   if(q.x<20||q.x>W-20){S.ex.push({x:q.x,t:0});return false}return true}
  if(q.k===25){
   q.t+=dt;q.x+=q.dir*(q.ph?GXS_BEAM_SPD:GXS_STONE_SPD)*dt;
   const hit=Math.abs(q.x-t.x)<30&&!air&&t.hp>0,wall=q.x<20||q.x>W-20;
   if(!q.ph&&!hit&&!wall&&q.t>=GXS_STONE_T){q.ph=1;q.x0=q.x;S.ex.push({x:q.x,t:0,k:25});return true}
   if(hit||wall){const ex=hit?t.x:Math.max(20,Math.min(W-20,q.x));
    if(hit)hurt(t,GXS_DMG,S.f[q.ow],1,1);
    if(!(t.hp<=0))gscSpawn(S,q.ow,ex);
    S.ex.push({x:ex,t:0,k:26});return false}
   return true}
  if(q.k===24){q.x+=q.dir*KQ_BTD_SPD*dt;
   if(Math.abs(q.x-t.x)<30&&!air){const f0=S.f[q.ow],hp0=t.hp;hurt(t,.01,f0,1,1);
    if(t.hp<hp0&&t.hp>0&&!(t.bm>0)){t.bm=KQ_FUSE;t.bmo=q.ow;t.s='idle';t.t=0;t.done=false;t.orb=0;t.g=false}
    S.ex.push({x:q.x,t:0,k:22});return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===32){q.t+=dt;if(q.t<q.fl*.7&&t.hp>0){q.tx=t.x;q.ty=G-(t.y||0)-(q.ank?MU_ANK:70)}
   if(q.t>=q.fl){if(!q.nd&&Math.abs(q.tx-t.x)<34&&!air&&t.hp>0&&hitOk2(t)){const f0=S.f[q.ow],hp0=t.hp,blk=t.g&&f0&&(f0.x-t.x)*t.dir>0;hurt(t,MK_DMG,f0,1,1);if(t.hp<hp0&&!blk){const b0=t.bld;t.bld={t:MK_BLD_T,n:Math.max(MK_BLD/KN_BLD,b0?b0.n:0)};if(f0)f0.mkh=1}}return false}
   return true}
  if(q.k===31){q.x+=q.dir*PS_SPD*dt;
   if(Math.abs(q.x-t.x)<26&&!air&&t.hp>0&&hitOk2(t)){const f0=S.f[q.ow],hp0=t.hp,blk=t.g&&(f0.x-t.x)*t.dir>0;hurt(t,10,f0,1,1);
    if(t.hp<hp0&&!blk){t.pbl=3;t.pbd=.35}
    S.ex.push({x:q.x,t:0});return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===30){q.x+=q.dir*PS_SPD*dt;
   if(Math.abs(q.x-t.x)<26&&!air&&t.hp>0&&hitOk2(t)){const f0=S.f[q.ow],hp0=t.hp,blk=t.g&&(f0.x-t.x)*t.dir>0;hurt(t,PS_DMG,f0,1,1);
    if(t.hp<hp0&&!blk)t.pbl=PS_BLD_T;
    S.ex.push({x:q.x,t:0});return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===29){q.x+=q.dir*KN_SPD*dt;
   if(Math.abs(q.x-t.x)<30&&!air&&t.hp>0){const f0=S.f[q.ow],hp0=t.hp,blk=t.g&&(f0.x-t.x)*t.dir>0;hurt(t,KN_DMG*q.n,f0,1,1);
    if(t.hp<hp0&&!blk){const b0=t.bld;t.bld={t:KN_BLD_T,n:Math.min(KN_MAX,(b0?b0.n:0)+q.n)}}
    S.ex.push({x:q.x,t:0});return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===23){q.x+=q.dir*KQ_CAR_SPD*dt;
   if(Math.abs(q.x-t.x)<28&&!air){const f0=S.f[q.ow],hp0=t.hp,blk=t.g&&(f0.x-t.x)*t.dir>0;hurt(t,KQ_CAR_DMG,f0,1,1);
    if(t.hp<hp0&&!blk&&!frz(t)&&t.hp>0){t.st=KQ_CAR_STUN;t.s='idle';t.t=0;t.g=false;t.orb=0;t.done=false}
    S.ex.push({x:q.x,t:0,k:22});return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===13){q.x+=q.dir*BRB_SPD*dt;if(Math.abs(q.x-t.x)<30&&!air){S.ex.push({x:q.x,t:0});hurt(t,BEAM*(q.m||1),S.f[q.ow],1);return false}return q.x>-60&&q.x<W+60}
  if(q.k===9){const f0=S.f[q.ow],hx=f0.x+f0.dir*16,hy=G-86,dx=hx-q.x,dy=hy-q.y,L=Math.hypot(dx,dy)||1,st=BALL_SPD*dt;
   if(L<=Math.max(14,st)){if(gb(f0))f0.balls=Math.min(BALLS,(f0.balls||0)+1);return false}
   q.x+=dx/L*st;q.y+=dy/L*st;return(q.life-=dt)>0}
  if(q.k===8){const ty=G-84,dx=t.x-q.x,dy=ty-q.y,L=Math.hypot(dx,dy)||1,k=Math.min(1,5*dt);
   q.vx+=(dx/L*ACE_SPD-q.vx)*k;q.vy+=(dy/L*ACE_SPD-q.vy)*k;q.x+=q.vx*dt;q.y+=q.vy*dt;
   if(Math.hypot(t.x-q.x,ty-q.y)<26){S.ex.push({x:q.x,t:0,k:10});hurt(t,ACE_DMG,S.f[q.ow],1,1);lostB(S,q);return false}
   if((q.life-=dt)>0)return true;lostB(S,q);return false}
  if(q.k===16){
   if(q.l>0){q.l-=dt;if(q.l<=0){if(Math.abs(q.x-t.x)<50&&!air&&tornado(t,q.d))S.ex.push({x:t.x,t:0,k:11});lostB(S,q);return false}return true}
   q.vy+=TG*dt;q.x=Math.max(20,Math.min(W-20,q.x+q.vx*dt));q.y+=q.vy*dt;
   if(q.y>=G-30){q.y=G-30;q.vx=q.vy=0;q.l=.3;S.ex.push({x:q.x,t:0,k:10})}
   return true}
  if(q.k===17){q.x+=q.dir*PARAL_SPD*dt;
   if(Math.abs(q.x-t.x)<24&&!air){S.ex.push({x:q.x,t:0,k:10});if(petriPara(t,S.f[q.ow]))S.ex.push({x:t.x,t:0,k:4});lostB(S,q);return false}
   if(q.x>-30&&q.x<W+30)return true;lostB(S,q);return false}
  if(q.k===7){q.x+=q.dir*PARAL_SPD*dt;
   if(Math.abs(q.x-t.x)<24&&!air){S.ex.push({x:q.x,t:0,k:10});paralyze(t,S.f[q.ow]);lostB(S,q);return false}
   if(q.x>-30&&q.x<W+30)return true;lostB(S,q);return false}
  if(q.k===6){q.x+=q.dir*260*dt;
   if(Math.abs(q.x-t.x)<24&&!air){S.ex.push({x:q.x,t:0,k:9,c:10});hurt(t,evil(t)?RB_EVIL:RB_NORMAL,S.f[q.ow],1,1);return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===5){const v=FP[FI(q.fz)];q.x+=q.dir*v.spd*dt;
   if(Math.abs(q.x-t.x)<v.w&&!air){S.ex.push({x:q.x,t:0,k:9,c:q.fz});hurt(t,20*(q.m||1),S.f[q.ow],1,1);
    if(v.pet){petrify(t,S.f[q.ow]);if(t.pt>0)t.pt=v.pet}if(v.dr)t.en=Math.max(0,t.en-v.dr);if(v.par){paralyze(t,S.f[q.ow]);if(t.pz>0)t.pz=v.par}return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===4){q.x+=q.dir*GAZE_SPD*dt;
   if(Math.abs(q.x-t.x)<30&&!air){S.ex.push({x:q.x,t:0,k:4});petrify(t,S.f[q.ow]);return false}
   return q.x>-30&&q.x<W+30}
  if(q.k===3){const tx=t.x,ty=G-84,dx=tx-q.x,dy=ty-q.y,L=Math.hypot(dx,dy)||1,st=RAIO_SPD*dt;
   if(L<30){S.ex.push({x:q.x,t:0,k:3});hurt(t,RAIO_DMG,S.f[q.ow],1,1);return false}
   q.x+=dx/L*Math.min(st,L);q.y+=dy/L*Math.min(st,L);return(q.life-=dt)>0}
  q.x+=q.dir*230*dt;
  if(Math.abs(q.x-t.x)<28&&!air){hurt(t,BEAM*(q.m||1),S.f[q.ow],1);return false}
  return q.x>-30&&q.x<W+30});
 for(const f of S.f){if(f.rz>0)f.rz=Math.max(0,f.rz-dt);if(f.gtr){f.gtr=0;const o=S.f[f.gto];if(o&&!S.zr){S.zr={t:0,i:f.i,o:f.gto,s:f.gzs};o.y=0;o.vy=0;f.y=0;f.vy=0}}}
 potara(S,dt);
 if(btdCheck(S))return;
 for(const f of S.f)if(f.hp<=0&&hs(f,2)&&!f.nk1){f.nk1=1;f.dy=NWAIT;f.s='hit';f.t=0;f.g=false}
 if(!S.f.some(f=>f.dy>0)){if(S.bn)for(const i of[0,1])if(S.f[i].hp<=0&&S.bn[i].hp>0)swap(S,i);
  if(S.f[0].hp<=0||S.f[1].hp<=0){S.over=1;S.win=S.f[1].hp<=0?0:1}}}
const api={MG_T,RP_COST,RV_N,RV_T0,SKT_C,SKT_F,SKT_W,SH_COST,SH_IN,SH_B,SH_W,SH_P,SH_L,MU_COST,MU_D,MU_B,MU_A,MU_R,MU_H,MU_K,BH_P,BH_T,SPX,SPD,ACL_COST,LB_COST,LB_HIT,MK_COST,MK_N,MK_DMG,MK_RUN,MK_APP,MS_COST,MS_DMG,MS_HIT,MS_ORB,MS_HOLE_T,MS_ARM_T,msPos,RK_COST,HL_T,GK_R,GK_RIP,GK_UP,GK_THROW,GK_GAP,GK_FALL,GK_STUN,CG_COST,CG_FIN,CMP_COST,CMP_STUN,CMP_HIT,CM_TH,CM_AUD,CM_P,CM_T,MI_TH,MI_HEAL,MI_P,MI_T,LV_COST,EM_COST,EM_HIT,EM_OUT,PG_HITS,PG_NS,hasStand,JB_MV,JB_T,JB_ST,JB_FIN,JB_N,JB_GAP,RG_T,IG_COST,IG_DMG,IG_REL,IG_S,IG_E,IG_T,IG_STUN,SB_COST,SB_HIT,SB_FLY,VG_COST,VG_T,VG_KICK,VG_DMG,SF_COST,SF_DMG,SF_R,SF_HIT,SQ_COST,SQ_DMG,SQ_N,SQ_ST,SQ_GAP,IC_T,icInit,JA_TH,JA_EYE,JA_T,JA_STUN,SK_COST,SK_HEAL,SK_DMG,SK_R,SK_P1,SK_P2,SK_P3,SK_P4,SK_T,TP,TS_T,TS_SND,TS_EYE,TS_COST,TS_STUN,AWK_HEAL,AWK_TH,DV_T,DV_AT,DV_END,DIU,JT,PC,PS_COST,PD_COST,PS_N,PS_T0,PS_GAP,PS_PICK,BC_T,BC_MUL,STOP_COST,KN_MAX,KN_T,KN_DMG,KN_BLD,KN_BLD_T,PT_T,GXR_P2,GXR_P3,GXR_CT,GXR_COST,GXH_COST,GXS_COST,DC_RB,DC_T,GX_I,GX_T,KQ_BTD_COST,KC_T,CL_T,CL_MUL,CS_T,GN,KR,GS_T,GS_R,GS_N,GB_T,DB_T,RR_COST,RR_DMG,RR_P1,RR_P2,RR_P3,RR_P4,RR_T,GB_GAP,KQ_GAP,GB_R,DIO_F,DT_N,DT_BITES,BR,BD_T,FIN_T,BD_DMG,BD_GAP,BD_REL,bdTf,IB_T,IB_RATE,DRAG_BACK,DN_T,W,IP,STUN_T,FZ,PARAL_T,TORN_T,G,D,CH,mk,mkP,canF,SP3C,tick,ai,BAZR,RAIO_COST,sp2c,hasSp2,TAILR,FCH,FU_T,FU_COST,fuOf,chOf:cof,FI,PB,NEWF,pk,PS:['Zenkai','','Haki + Nika','Era Jurássica','Zenkai','Steel Ball','Ippu (<50% de vida)','Zenkai Lendário + LSSJ Berserk','Experiência de Ouru','Rainha do Assassinato']};
if(typeof module!=='undefined')module.exports=api;else R.Game=api;
})(this);
