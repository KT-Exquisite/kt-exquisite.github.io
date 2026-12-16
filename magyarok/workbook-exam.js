const workbookParts=['인칭어미 표 채우기','동사의 지배격 쓰기','강조어로 문장 만들기','한→헝 작문','헝→한 작문'];
const workbookForms=[
 [94,'단수 소유물 · kutya','kutyá','m d ja nk tok juk'],
 [94,'단수 소유물 · tévé','tévé','m d je nk tek jük'],
 [95,'단수 소유물 · kert','kert','em ed je ünk etek jük'],
 [95,'단수 소유물 · család','család','om od ja unk otok juk'],
 [16,'복수 소유물 · autó','autó','im id i ink itok ik'],
 [16,'복수 소유물 · kolléga','kollégá','im id i ink itok ik'],
 [16,'복수 소유물 · testvér','testvér','eim eid ei eink eitek eik'],
 [16,'복수 소유물 · barát','barát','aim aid ai aink aitok aik'],
 [99,'존재동사 과거 · van','volt','am ál ∅ unk atok ak'],
 [99,'존재동사 미래 · van','lesz','ek el ∅ ünk tek nek'],
 [10,'현재 부정활용 · vár','vár','ok sz ∅ unk tok nak'],
 [10,'현재 부정활용 · néz','néz','ek el ∅ ünk tek nek'],
 [10,'현재 부정활용 · tanít','tanít','ok asz ∅ unk otok anak'],
 [10,'현재 부정활용 · fest','fest','ek esz ∅ ünk etek enek'],
 [10,'현재 부정활용 · internetezik','internetez','em/ek el ik ünk tek nek'],
 [11,'현재 정활용 · vár','vár','om od ja juk játok ják'],
 [11,'현재 정활용 · tanít','tanít','om od ja juk játok ják'],
 [106,'현재 정활용 · néz','néz','em ed i zük itek ik'],
 [106,'현재 정활용 · olvas','olvas','om od sa suk sátok sák'],
 [106,'현재 정활용 · főz','főz','öm öd i zük itek ik'],
 [13,'현재 정활용 · érez','érz','em ed i zük itek ik'],
 [13,'현재 부정활용 · érez','érz érz érez érz érez érez','ek el ∅ ünk tek nek'],
 [13,'현재 정활용 · javasol','javasl javasl javasol javasol javasol javasol','om od ja juk játok ják'],
 [13,'현재 부정활용 · mozog','mozg mozog mozog mozg mozog mozog','ok sz ∅ unk tok nak']
];
// The displayed noun determines the vowel variant and any consonant assimilation.
const governmentRows=[
 ['foglalkozik','다루는 분야','Technikai újítások','foglalkozom.','kal','val/vel','vmivel'],
 ['találkozik','만나는 사람','A barátom','találkozom.','mal','val/vel','vkivel'],
 ['részt vesz','참가하는 행사','Egy konferenciá','veszek részt.','n','n/on/en/ön','vmin'],
 ['hasonlít','닮은 사람','Az anyukám','hasonlítok.','ra','ra/re','vkire'],
 ['tűnik','어떻게 보이는지','A fiú kedves','tűnik.','nek','nak/nek','vmilyennek'],
 ['tetszik','마음에 들어 하는 사람','Péter','tetszik a fotó.','nek','nak/nek','vkinek'],
 ['beszél','대화의 주제','A munkám','beszélek.','ról','ról/ről','vmiről'],
 ['beszél','대화 상대','Verá','beszélek.','val','val/vel','vkivel'],
 ['dolgozik','직업 자격','Mérnök','dolgozom.','ként','ként','vmiként'],
 ['dolgozik','소속 회사','Egy nemzetközi cég','dolgozom.','nél','nál/nél','vhol'],
 ['végez','졸업한 전공','Német szak','végeztem.','on','n/on/en/ön','vmilyen szakon'],
 ['jár','사귀는 상대','Amál a barátjá','jár.','val','val/vel','vkivel'],
 ['jár','정기적으로 가는 곳','Egyetem','járok.','re','ra/re','vhova'],
 ['jön','출발지','A piac','jövök.','ról','ról/ről','vhonnan'],
 ['megy','출장 목적지','Üzleti út','megyek.','ra','ra/re','vhova'],
 ['költözik','이사하는 곳','Szeged','költözöm.','re','ra/re','vhova'],
 ['él','사는 나라','Dániá','élek.','ban','ban/ben','vhol'],
 ['ül','참석 중인 회의','Egy értekezlet','ülök.','en','n/on/en/ön','vhol'],
 ['érdekel','관심을 느끼는 사람','Anná','érdekli a fizika.','t','t','vkit',20],
 ['bérel','빌리는 대상','Lakás','bérelek.','t','t','vmit',20],
 ['kér','요청하는 대상','Időpont','kérek.','ot','t','vmit',20],
 ['olvas','읽는 대상','Magyar irodalm','olvasok.','at','t','vmit',20],
];
const focusRows=[
 [109,'Gergőnek','van','öt telefonja'],
 [109,'Csabának','volt','két kutyája'],
 [109,'Hugónak','van','két lánya'],
 [109,'Nekem','lesz','egy autóm'],
 [109,'Péternek','egy kutyája','van'],
 [109,'Csabának','két kutyája','volt'],
 [109,'Hugónak','két lánya','van'],
 [111,'Én','egyedül','megyek','uszodába'],
 [112,'Gábor','a tengernél','szeret','nyaralni'],
 [112,'Gábor','nyaralni','szeret','a tengernél'],
 [22,'Klára','angolt','tanít','egy iskolában'],
 [22,'Klára','egy iskolában','tanít','angolt'],
 [22,'A férjem','irodavezetőként','dolgozik','egy magyar cégnél'],
 [22,'A férjem','egy magyar cégnél','dolgozik','irodavezetőként'],
 [22,'A mi cégünk is','technikai újításokkal','foglalkozik'],
 [22,'Én','üzleti útra','megyek','holnap'],
 [22,'Én','a feleségemmel','voltam','Horvátországban'],
 [22,'Én','Horvátországban','voltam','a feleségemmel'],
 [22,'Vali édesapja','németül','szeretne','tanulni'],
 [22,'Én','nem Dániából','jövök,','hanem Hollandiából'],
 [22,'Én','nem koncertre','akarok','menni'],
 [21,'Én','tavaly óta','ismerem','a barátomat']
];
function workbookItem(page){
 return Object.assign([page>90?'A1':'A2',page],{source:'workbook'});
}
function workbookKey(s){
 return String(s??'').normalize('NFC').toLocaleLowerCase('hu').replace(/[\s–—−-]/gu,'');
}
function workbookCell(q,i,value){
 const key=workbookKey(value);
 if(q.bases){
   if(q.blanks[i]==='∅'&&['-','–','—','0','Ø','ø','무어미'].includes(String(value??'').trim()))return true;
   return !!key&&q.blanks[i].split('/').some(x=>key===workbookKey(x)||key===workbookKey(q.bases[i]+(x==='∅'?'':x)));
 }
 return !!key&&q.valid.some(x=>workbookKey(x)===key);
}
function workbookTable(q,answers=[],result=false){
 const rows=personCodes.map((code,i)=>{
  const value=answers[i]??'';
  const cell=result?escape(value||'미응답'):'<input type="text" data-exam-blank lang="hu" aria-label="'+code+' '+subjects[i]+' 어미" autocomplete="off" spellcheck="false" style="width:6em;min-width:0" value="'+escape(value)+'">';
  return '<tr><th scope="row">'+code+' · '+subjects[i]+'</th><td>'+hu(q.bases[i])+'</td><td>'+cell+'</td>'+(result?'<td>'+(workbookCell(q,i,value)?'✓ ':'✗ ')+escape(q.blanks[i])+'</td>':'')+'</tr>';
 }).join('');
 return '<table style="width:100%;text-align:center;border-spacing:0 6px"><thead><tr><th>인칭</th><th>제시형</th><th>'+(result?'내 답':'어미')+'</th>'+(result?'<th>정답</th>':'')+'</tr></thead><tbody>'+rows+'</tbody></table>';
}
function workbookExam(hard){
 const storeKey='magyarok-workbook-five-'+(hard?'hard':'normal');
 let last=[];
 try{last=JSON.parse(localStorage.getItem(storeKey)||'[]');}catch{}
 const selected=[];
 function pick(rows,n){
  const list=shuffled(rows).sort((a,b)=>Number(last.includes(JSON.stringify(a)))-Number(last.includes(JSON.stringify(b)))).slice(0,n);
  selected.push(...list.map(r=>JSON.stringify(r)));
  return list;
 }
 const out=[];
 const tables=shuffled([...pick(workbookForms.slice(0,4),1),...pick(workbookForms.slice(4,8),1),...pick(workbookForms.slice(8,10),1),...pick(workbookForms.slice(10,17),hard?2:4),...pick(workbookForms.slice(17),hard?5:3)]);
 for(const [page,title,base,forms] of tables){
  const blanks=forms.split(' '),bases=base.includes(' ')?base.split(' '):Array(6).fill(base);
  const prompt='<strong>'+escape(title)+'</strong><br><small>제시형 뒤에 붙는 부분을 쓰세요. 어미가 없으면 0 또는 ∅를 입력하세요.</small>';
  out.push({...makeQuestion(workbookItem(page),workbookParts[0],prompt,blanks.join(' / '),[]),blanks,bases});
 }
 for(const [verb,role,stem,tail,suffix,family,pattern,page=19] of shuffled([...pick(governmentRows.slice(0,9),5),...pick(governmentRows.slice(9,18),3),...pick(governmentRows.slice(18),2)])){
  const word=stem.split(' ').at(-1)+suffix;
  const valid=hard?[suffix,word]:[suffix,word,pattern,family,...family.split('/')];
  if(!hard){if(/^vm|^vk/.test(pattern))valid.push(pattern.replace(/^v/,'vala'));if(pattern==='vhol')valid.push('valahol');if(pattern==='vhova')valid.push('valahova');if(pattern==='vhonnan')valid.push('valahonnan');}
  const prompt='<strong lang="hu">'+escape(verb)+'</strong> · '+escape(role)+'<br>'+hu(stem+'___ '+tail)+'<br><small>'+(hard?'문장에 맞게 모음조화와 동화를 반영한 어미를 쓰세요.':'지배격 어미 또는 문장에 맞는 어미를 쓰세요.')+'</small>';
  out.push({...makeQuestion(workbookItem(page),workbookParts[1],prompt,'-'+suffix,[],verb+' · '+pattern+' (-'+family+') → '+stem+suffix+' '+tail),blanks:[suffix],valid});
 }
 const focusSet=hard?[...pick(focusRows.slice(4,10),4),...pick(focusRows.slice(12),6)]:[...pick(focusRows.slice(0,10),5),...pick(focusRows.slice(10),5)];
 for(const [page,...parts] of shuffled(focusSet)){
  const focus=page===109&&['van','volt','lesz'].includes(parts[1])?0:1;
  const tokens=parts.map((x,i)=>i===focus?'<strong style="background:#ffe09a;text-decoration:underline;padding:3px">'+escape(x)+'</strong>':escape(x));
  const order=shuffled(tokens);
  if(order.join()===tokens.join())order.push(order.shift());
  const prompt='밑줄 친 표현을 강조해 한 문장을 만드세요.'+(hard?'':'<br><small>강조할 표현을 활용 동사 바로 앞에 놓으세요.</small>')+'<br><span lang="hu">'+order.join(' · ')+'</span>';
  out.push({...makeQuestion(workbookItem(page),workbookParts[2],prompt,null,[],parts.join(' ')+'.'),target:'hu'});
 }
 // Place all eleven workbook readings across both directions, with disjoint sentence IDs.
 const groups=shuffled(passages.filter(isWorkbook));
 const used=new Set();
 for(const dir of [0,1]){
  const texts=dir===0?groups.slice(0,10):groups.slice(1);
  const batch=[];
  for(const p of texts){
   const choices=p[3].map((s,i)=>[s,p[4][i]]).filter(([s])=>!used.has(s));
   if(hard){choices.sort((a,b)=>b[0].length-a[0].length);if(choices.length>1)choices.pop();}
   const [sentence,ko]=pick(choices,1)[0];
   used.add(sentence);
   batch.push({...makeQuestion(p,workbookParts[dir+3],dir?hu(sentence):escape(ko),null,[],dir?ko:sentence),target:dir?'ko':'hu',readingTitle:p[2]});
  }
  out.push(...shuffled(batch));
 }
 try{localStorage.setItem(storeKey,JSON.stringify(selected));}catch{}
 return out.map((q,i)=>({...q,type:(Math.floor(i/10)+1)+'파트 · '+q.type}));
}

