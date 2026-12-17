const routes = {
  home: ["학습 홈","home"], vocab: ["어휘 노트","book"], grammar: ["문법 노트","layers"],
  reading: ["독해·번역","book"], writing: ["쓰기 연습","pen"], exam: ["단어카드","layers"], mock: ["모의고사","check"], sources: ["자료 찾기","file"]
};
const shapes = {
  home:'<path d="m2 11 10-8 10 8M5 10v11h5v-6h4v6h5V10"/>',
  book:'<path d="M12 5C9 3 5 2 2 4v15c3-2 7-1 10 1 3-2 7-3 10-1V4c-3-2-7-1-10 1v15"/>',
  layers:'<path d="m2 7 10-5 10 5-10 5L2 7Zm0 5 10 5 10-5M2 17l10 5 10-5"/>',
  pen:'<path d="m3 21 1-6L16 3a2 2 0 0 1 3 0l2 2a2 2 0 0 1 0 3L9 20l-6 1ZM14 5l5 5"/>',
  check:'<path d="M9 5H5a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-4M9 3h6v4H9zM7 14l3 3 7-7"/>',
  file:'<path d="M5 2h9l5 5v15H5zM14 2v6h5M8 12h8M8 16h8"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zM16 8c3 2 3 6 0 8M19 5c5 4 5 10 0 14"/>',
  list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"/>',
  settings:'<circle cx="12" cy="12" r="4"/><path d="m4 10-2 2 2 2 1 4 3 1 2 3h4l2-3 3-1 1-4 2-2-2-2-1-4-3-1-2-3h-4L8 5 5 6z"/>',
  search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>'
};
const icon = name => '<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">'+shapes[name]+'</svg>';
const root = document.querySelector('#screen');
const nav = document.querySelector('#navigation');
const menu = document.querySelector('#menu');
const announce = msg => { document.querySelector('#announcement').textContent = msg; };
const escape = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const asOptions = (opts,value) => opts.map(([key,label])=>'<option value="'+escape(key)+'" '+(String(key)===String(value)?'selected':'')+'>'+escape(label)+'</option>').join('');
const button = (label,action,classes='',extra='') => '<button type="button" data-action="'+action+'" class="'+classes+'" '+extra+'>'+label+'</button>';
const panel = (title,body,classes='') => '<section class="panel block '+classes+'"><h2>'+title+'</h2>'+body+'</section>';
const row = value => '<div class="row">'+escape(value)+'</div>';
const hu = value => '<span lang="hu">'+escape(value)+'</span>';
const isWorkbook = item => item.source==='workbook';
const bookSource = item => isWorkbook(item)?'문법교재':'주교재';
const matchesSource = (item,source) => !source || source==='all' || item.source==='shared' || source===bookSource(item);
const pageKey = (item,page=item[1]) => item[0]+'/'+bookSource(item)+'/'+page;
const itemPages = item => Array.from({length:(item.last??item[1])-item[1]+1},(_,i)=>item[1]+i);
const ref = item => item[0]+' '+bookSource(item)+' '+item[1]+(item.last&&item.last!==item[1]?'~'+item.last:'')+'쪽';
const keyFor = item => item[8] ?? (isWorkbook(item)?'workbook/':'')+item.slice(0,3).join('/');
const vocabHead = word => word.normalize('NFC').toLowerCase();
const vocabKey = word => 'vocab/'+vocabHead(word);
// MagyarOK A2+, printed p. 25, exercise 22 and its headings.
const bodyVocabulary = new Map([
  ['testrész','신체 부위, 몸의 부분'],['test','몸, 신체'],['fej','머리'],['homlok','이마'],
  ['szemöldök','눈썹'],['áll','턱 / 서 있다'],['haj','머리카락, 머리털'],
  ['szem','눈'],['orr','코'],['fül','귀'],['nyak','목'],['száj','입'],['arc','얼굴, 낯'],
  ['könyök','팔꿈치'],['váll','어깨'],['mellkas','가슴, 흉곽'],['térd','무릎'],
  ['kar','팔'],['láb','다리, 발'],['lábfej','발'],['has','배, 복부'],['hát','등 / 음, 글쎄'],
  ['kéz','손'],
]);
const bodyRef=['A2',25,'book'];
const courseIndex=new Map(courseVocabulary.map(row=>[vocabHead(row[0]),row]));
for(const [word,meaning] of bodyVocabulary) {
  const original=courseIndex.get(word);
  courseIndex.set(word,[word,meaning,true,original?.[3],bodyRef,original?.[4]]);
}
textbookReview.push(['A1',164,'book','이동','beszáll','타다,승차하다,차에 타다']);
const reviewed=new Map();
const writtenSentences=new Set(writing.filter(x=>x[7]==='hu').map(x=>vocabHead(x[5])));
for(const [level,page,source,topic,word,meaning,form] of textbookReview){
  const key=vocabHead(word),prior=courseIndex.get(key);
  const meta=reviewed.get(key)??{topics:new Set(),refs:prior?.slice(3).filter(Boolean)??[]};
  meta.topics.add(topic);
  if(form) meta.form='목적격 · '+form;
  if(word.includes(' ')) meta.topics.add('교재 표현');
  const ref=[level,page,source];
  if(!meta.refs.some(r=>r.every((v,i)=>v===ref[i]))) meta.refs.unshift(ref);
  reviewed.set(key,meta);
  const entry=[word,meaning,true,prior?.[3],prior?.[4]];
  if(!bodyVocabulary.has(key)) entry[level==='A1'?3:4]=ref;
  courseIndex.set(key,entry);
  if(/[.!?]$/u.test(word)&&!writtenSentences.has(key)){
    writtenSentences.add(key);
    const hint=topic+' · '+(word.endsWith('?')?'질문하는 문장':'교재 표현');
    const check='시제와 인칭을 확인했다.|원문의 의미를 자연스럽게 옮겼다.';
    for(const lang of ['hu','ko']){
      const huTarget=lang==='hu';
      writing.push(Object.assign([level,page,huTarget?'한→헝':'헝→한',huTarget?meaning.split(',')[0]:word,
        hint,huTarget?word:meaning,check,lang,'review/'+key+'/'+lang],{source}));
    }
  }
}
for(const passage of passages){
  const [level,page,title,lines,translations,tips]=passage;
  lines.forEach((sentence,i)=>{
    const key=vocabHead(sentence);
    if(writtenSentences.has(key)) return;
    writtenSentences.add(key);
    for(const lang of ['hu','ko']){
      const target=lang==='hu';
      writing.push(Object.assign([level,page,target?'한→헝':'헝→한',target?translations[i]:sentence,
        title+' · '+(i+1)+'번째 문장|'+tips[2],target?sentence:translations[i],
        '문맥에 맞게 어휘를 골랐다.|시제와 인칭을 확인했다.',lang,'passage/'+key+'/'+lang],{source:passage.source}));
    }
  });
}
const courseEntries=[...courseIndex.values()].sort((a,b)=>a[0].localeCompare(b[0],'hu'));
const curatedVocab = new Map(vocabulary.map(item=>[vocabHead(item[2]),item]));
const vocabNotes = courseEntries.map(([word,meaning,,a1,a2,extraRef])=>{
  const curated=curatedVocab.get(vocabHead(word));
  const meta=reviewed.get(vocabHead(word));
  const refs=(meta?.refs??[a1,a2,extraRef===a2||extraRef?.every((value,i)=>value===a2?.[i])?undefined:extraRef])
    .filter(Boolean).map(([level,page,source])=>Object.assign([level,page],{source}));
  const [level,page]=refs[0];
  return Object.assign([level,page,word,meaning,meta?.form??curated?.[4],curated?.[5]],{refs,source:refs[0].source,7:[bodyVocabulary.has(word)?'신체 명칭 testrészek':'',...meta?.topics??[]].join(' '),8:vocabKey(word)});
});
const tabs = (items,active,action) => '<div class="tabs">'+items.map((label,i)=>button(label,action,'','data-value="'+i+'" aria-pressed="'+(i===active)+'"')).join('')+'</div>';
const btn = (label,action,extra='') => button(label,action,'primary',extra);
// Study order is editorial. Keep the complete index and exam pools independent.
const focusGroups = [
  ['학업·진로','szakdolgozat ösztöndíj szemeszter előadás szeminárium szakfolyóirat kiejtés nyelvtanulás nyelvóra nyelviskola magántanár anyanyelv idegen_nyelv tanfolyam egyetemista csoporttárs szótár szak gyakorol hiányzik angol_nyelvű ösztöndíjjal előadásokra_jár'],
  ['가족·인간관계','családtag rokon szülő nagyszülők testvér báty öcs nővér húg kistestvér nagynéni nagybácsi unokatestvér unokabáty unokanővér unokaöcs unokahúg unoka sógor sógornő após anyós házaspár férj feleség anyai_nagyszülők apai_nagyszülők családmodell gyereknevelés háztartás gyereket_nevel pénzt_keres eltartja_a_családot vezeti_a_háztartást háziállat háziállatot_tart teknős papagáj'],
  ['신체 명칭',[...bodyVocabulary.keys()]],
  ['외모·성격','tulajdonság szemszín paróka göndör félhosszú szőke vörös ősz kopaszodó egyenes széles barna_hajú göndör_hajú kék_szemű széles_vállú nagy_orrú hosszú_lábú barátságos_arcú mosolygós rokonszenves ellenszenves türelmes türelmetlen figyelmes szigorú kíváncsi féltékeny barátságos ismerős'],
  ['의복·액세서리','ruházat ruhadarab kiegészítő öltöny nadrág ing blúz póló pulóver szoknya kabát cipő csizma zokni kalap fülbevaló karkötő szemüveg visel öltönyös nadrágos inges fülbevalós szoknyás cipős'],
  ['주거·가구','albérlet bérel elköltözik környék családi_ház földszint emelet helyiség előszoba nappali hálószoba dolgozószoba vendégszoba fürdőszoba étkező konyha kamra erkély garázs bútor komód faliszekrény szekrény dohányzóasztal étkezőasztal íróasztal kanapé fotel függöny szőnyeg polc tükör fürdőkád mosógép mosogató tűzhely hűtőszekrény lépcső zuhany ágy szék lámpa váza'],
  ['일상·집안일','házimunka rendet_rak mosogat takarít kimos kezet_mos leckét_ír rejtvényt_fejt zuhanyozik reggelizik lefekszik felkel betesz kitesz kivisz levisz behoz kidob pakol körbevezet beszáll kiszáll felmegy lemegy hazaér'],
  ['직업·직장','foglalkozás villamosmérnök tesztmérnök csoportvezető irodavezető építész vállalkozó munkanélküli ügyfél kolléga üzleti_út üzleti_útra_megy multinacionális_cég értekezlet szabadnap döntési_szabadság előny hátrány stresszes szakember nyugdíjas'],
  ['여가·초대','szabadidő születésnap ünnepség meghív meghívás meghívó ünnepel ajándékoz ajándékba_kap bulit_rendez fotókiállítás koncertre_jár önkénteskedik kirándul kertészkedik biciklizik zongorázik gitározik úszik síel unatkozik lustálkodik internetezik'],
  ['동사·필수 구문','ismerkedik bemutatkozik bemutat_valakinek_valakit megismerkedik_valakivel foglalkozik foglalkozik_valamivel részt_vesz részt_vesz_valamin érdekel hasonlít_valakire valamilyennek_tűnik beszél_valakivel_valamiről gondolkodik_valamin vár_valakire találkozik_valakivel segít_valakinek_valamiben meghív_valakit_valamire telefonál_valakinek örül_valaminek koncentrál_valamire függ_valamitől elégedett_valamivel valakivel_jár valamilyen_szakon_végez vonatkozik_valamire érez javasol mozog'],
  ['위치·시간·비교','mögött fölött előtt alatt mellett körül a_közelben mióta óta tavaly_óta régóta gyerekkoromban hányadikán általában rendszeresen ritkán gyakran átlagosan legfeljebb legalább ugyanennyi ebből_a_szempontból ezzel_együtt őszintén_szólva'],
];
focusGroups.push(['교재 보충 표현',extraTerms.flatMap(row=>row[3].split(';').map(pair=>pair.split('=')[0]))]);
const focusIndex = new Map();
for(const [topic,entries] of focusGroups){
  const keys=Array.isArray(entries)?entries:entries.split(' ').map(w=>w.replaceAll('_',' '));
  for(const key of keys) focusIndex.set(vocabHead(key),{topic,rank:focusIndex.size});
}
const focusNotes=vocabNotes.filter(item=>focusIndex.has(vocabHead(item[2])));
const focusOf=item=>focusIndex.get(vocabHead(item[2]));
focusNotes.sort((a,b)=>focusOf(a).rank-focusOf(b).rank);

const personCodes=['1','2','3','11','22','33'];
const subjects=['én','te','ő','mi','ti','ők'];
const personLabel=text=>text.replace(/([123])인칭 (단수|복수)/g,(_,n,s)=>'['+(s==='복수'?n+n:n)+']');
function personForms(title,columns,extras=[]){
  const rule=grammar.find(r=>r[2]===title);
  const lines=personCodes.map((code,i)=>code+' · '+subjects[i]+'|'+columns.map(c=>c[1].split(' ')[i].replaceAll('_',' ')).join('|'));
  rule.personTable={heads:['인칭',...columns.map(c=>c[0])],lines,extras};
  rule[4]=[...rule.personTable.heads,...lines,...extras].join('|');
}
personForms('소유 대상의 반복을 피하는 -é',[
 ['소유대명사','enyém tied/tiéd övé miénk tietek/tiétek övék'],
 ['소유물 복수','enyéim tieid övéi mieink tieitek övéik']
],['Liza → Lizáé','az apukám → az apukámé']);
personForms('소유 접미사',[
 ['어미 · kutya','-m -d -ja -nk -tok -juk'],
 ['kutya','kutyám kutyád kutyája kutyánk kutyátok kutyájuk'],
 ['kert','kertem kerted kertje kertünk kertetek kertjük']
],['terasz → [1] teraszom · [2] teraszod · [3] terasza','[1] dolgom · vizem',...['fiú fiam fia','öcs öcsém öccse','édesanya édesanyám édesanyja','nagynéni nagynéném nagynénje','kéz kezem keze','szem szemem szeme','váll vállam válla','láb lábam lába'].map(x=>{const [base,a,b]=x.split(' ');return base+' → [1] '+a+' · [3] '+b})]);
personForms('복수 소유물 -i',[
 ['autó','autóim autóid autói autóink autóitok autóik'],
 ['rokon','rokonaim rokonaid rokonai rokonaink rokonaitok rokonaik'],
 ['testvér','testvéreim testvéreid testvérei testvéreink testvéreitek testvéreik']
],['[1] barátaim · szüleim']);
personForms('인칭대명사 목적격',[
 ['목적격','engem téged őt minket/bennünket titeket/benneteket őket'],
 ['여격','nekem neked neki nekünk nektek nekik']
],['존칭 · [3] Önt / [33] Önöket','[1·2·11·22] 목적어 → 부정활용. [1] 주어 → [2·22] 목적어는 -lak/-lek','[3·33] 목적어 및 존칭 → 정활용']);
personForms('목적어와 정·부정 활용',[
 ['부정 어미','-ok/-ek/-ök -sz/-l ∅/-ik -unk/-ünk -tok/-tek/-tök -nak/-nek'],
 ['정 어미','-om/-em/-öm -od/-ed/-öd -ja/-i -juk/-jük -játok/-itek -ják/-ik']
],['∅는 어미가 없는 형태입니다. 동사군에 따라 연결 모음이나 자음 동화가 나타납니다.','[1] egy buszt várok / ezt a buszt várom','[2] Kit ismersz? / Melyik diákot ismered?']);
personForms('현재 활용의 다섯 동사군',[
 ['vár','várok vársz vár várunk vártok várnak'],
 ['megy','megyek mész megy megyünk mentek mennek'],
 ['jön','jövök jössz jön jövünk jöttök jönnek']
],['[1] lakom / lakok','[2] nézel · internetezel','van은 존재동사 표에서 확인하세요.']);
personForms('존재동사 van의 세 시제',[
 ['과거','voltam voltál volt voltunk voltatok voltak'],
 ['현재','vagyok vagy van vagyunk vagytok vannak'],
 ['미래','leszek leszel lesz leszünk lesztek lesznek']
]);
personForms('-s / -sz / -z 동사의 정활용',[
 ['olvas','olvasom olvasod olvassa olvassuk olvassátok olvassák'],
 ['visz','viszem viszed viszi visszük viszitek viszik'],
 ['néz','nézem nézed nézi nézzük nézitek nézik']
],['[3] olvas + ja → olvassa','[11] visz + jük → visszük · néz + jük → nézzük · főz + jük → főzzük']);
const vowelRule=grammar.find(r=>r[2]==='모음이 탈락하는 동사');
vowelRule[8]=keyFor(vowelRule);
vowelRule[2]='Hangzóvesztő igék · 모음 탈락 동사';
vowelRule[7]='모음이 탈락하는 동사 hangzoveszto hangzovesztő ragozás hangzóvesztő ragozás';
vowelRule[3]=[
 'IGERAGOZÁS · hangzóvesztő igék',
 '일부 동사는 인칭과 활용에 따라 어간의 마지막 모음이 탈락합니다. 형태 탭에서 동사를 선택하면 짧아진 어간이 주황색으로 표시됩니다.',
 'érez → érz-  ·  [1] érzek / érzem, [3] érez / érzi',
 'javasol → javasl-  ·  [11] javaslunk / javasoljuk',
 'érdekel → érdekl-  ·  [33] érdekelnek / érdeklik',
 '-ol/-el, -og/-eg, -oz/-ez로 끝나는 동사에서 볼 수 있습니다. 같은 어말을 가진 모든 동사에 적용되는 규칙은 아닙니다.',
 '정중한 표현에서 Ön은 [3], Önök은 [33]으로 활용합니다. [1]이 [2]나 [22]를 목적어로 취할 때는 -lak/-lek형을 씁니다.'
].join('\n');
const vowelVerbs=[
 ['érez','느끼다','érz','érzek érzel érez érzünk éreztek éreznek','érzem érzed érzi érezzük érzitek érzik','érezlek'],
 ['javasol','제안하다','javasl','javaslok javasolsz javasol javaslunk javasoltok javasolnak','javaslom javaslod javasolja javasoljuk javasoljátok javasolják','javasollak'],
 ['érdekel','관심을 끌다','érdekl','érdeklek érdekelsz érdekel érdeklünk érdekeltek érdekelnek','érdeklem érdekled érdekli érdekeljük érdeklitek érdeklik','érdekellek'],
 ['végez','마치다, 수행하다','végz','végzek végzel végez végzünk végeztek végeznek','végzem végzed végzi végezzük végzitek végzik',''],
 ['mozog','움직이다, 운동하다','mozg','mozgok mozogsz mozog mozgunk mozogtok mozognak','',''],
 ['énekel','노래하다','énekl','éneklek énekelsz énekel éneklünk énekeltek énekelnek','éneklem énekled énekli énekeljük éneklitek éneklik','']
];
vowelRule[4]=vowelVerbs.flat().join('|');
vowelRule[5]=[
 '[2] Érzed ezt a jó illatot? · 이 좋은 향기가 나니?',
 '[3] Érzi ezt a jó illatot? · 이 좋은 향기가 나세요?',
 'Érdekel téged a zene? · 너는 음악에 관심이 있니?',
 'Érdekli Önt a zene? · 음악에 관심이 있으세요?',
 'Érdekel benneteket a zene? · 너희는 음악에 관심이 있니?',
 '[22] Sokat mozogtok? · 너희는 운동을 많이 하니?',
 '[33] Ezt a programot javasolják? · 여러분은 이 프로그램을 추천하시나요?',
 '[1] Most végzem a munkámat. · 나는 지금 내 일을 하고 있다.',
 '[2] Mit énekelsz? · 무슨 노래를 부르니?',
 'Annát érdeklik a filmek. · 안나는 영화에 관심이 있다.',
 'Engem a történelem érdekel. · 나는 역사에 관심이 있다.',
 'Évát érdekli a film. · 에바는 그 영화에 관심이 있다.',
 'Évát érdeklik a filmek. · 에바는 영화들에 관심이 있다.'
].join('|');
let vowelIndex=0;
function vowelForms(){
 const [verb,,short,indef,def,special]=vowelVerbs[vowelIndex];
 const highlight=w=>!w?'—':w.startsWith(short)?'<b style="color:#b34b00">'+short+'</b>'+w.slice(short.length):w;
 const lines=personCodes.map((code,i)=>'<tr><td>'+code+' · '+subjects[i]+'</td><td lang="hu">'+highlight(indef.split(' ')[i])+'</td><td lang="hu">'+highlight(def.split(' ')[i])+'</td></tr>');
 return '<label>동사 선택 <select id="vowel-verb">'+asOptions(vowelVerbs.map(([v,k],i)=>[i,v+' · '+k]),vowelIndex)+'</select></label>'+
 '<p class="metadata">'+verb+' → <b style="color:#b34b00">'+short+'-</b> · 모음이 탈락한 어간</p>'+
 '<table style="width:100%;text-align:center;border-spacing:0 8px;font-size:clamp(12px,3.3vw,16px)"><thead><tr><th>인칭</th><th>부정활용</th><th>정활용</th></tr></thead><tbody>'+lines.join('')+'</tbody></table>'+
 row(special?'[1 → 2·22] '+special:verb==='mozog'?'접두사 없이 쓰는 mozog는 부정활용만 합니다.':verb==='végez'?'[1] Egy feladatot végzek. · 과제 하나를 수행한다.':'[1] Éneklek egy dalt. · 노래 한 곡을 부른다.');
}
function renderForms(item){
 if(item===vowelRule)return vowelForms();
 if(item===governmentNote)return governmentForms();
 const t=item.personTable;
 const rows=arr=>'<div class="columns">'+arr.map(row).join('')+'</div>';
 if(!t)return rows(item[4].split('|'));
 const cells=(line,tag)=>line.map((v,i)=>'<'+tag+(tag==='th'?' scope="col"':i?' lang="hu"':'')+' style="padding:6px 3px;border-bottom:1px solid #eacaa2;overflow-wrap:anywhere">'+escape(v)+'</'+tag+'>').join('');
 return '<p class="metadata">단수 1 · 2 · 3　복수 11 · 22 · 33</p><table style="width:100%;border-collapse:collapse;text-align:center;font-size:clamp(12px,2.7vw,16px)"><thead><tr>'+cells(t.heads,'th')+'</tr></thead><tbody>'+t.lines.map(l=>'<tr>'+cells(l.split('|'),'td')+'</tr>').join('')+'</tbody></table>'+rows(t.extras);
}

for(const rule of grammar){
 rule[3]=personLabel(rule[3]).replace('1·2인칭과 3인칭','[1·2·11·22]와 [3·33]').replaceAll('3인칭','[3·33]');
 if(rule[2]==='소유 접미사')rule[3]=rule[3].replace('-m, -d, -ja/-je, -nk, -tok/-tek/-tök, -juk/-jük','[1] -m, [2] -d, [3] -ja/-je, [11] -nk, [22] -tok/-tek/-tök, [33] -juk/-jük');
 if(rule[2]==='1인칭 단수 과거')rule[4]=rule[4].split('|').map(x=>'[1] '+x).join('|');
 if(rule[2]==='-lak/-lek 활용'){
   rule[3]='[1] én → [2] téged 또는 [22] titeket/benneteket이면 -lak/-lek를 쓴다. 존칭 Önt/Önöket은 일반 정활용을 쓴다.';
   rule[4]='[1 → 2·22] vár → várlak|[1 → 2·22] ismer → ismerlek|[1 → 2·22] hall → hallak|[1 → 2] meghívlak téged / [1 → 존칭] meghívom Önt';
 }
}
for(const item of writing)for(const i of [4,6])item[i]=personLabel(item[i]);
for(const item of passages)item[5]=item[5].map(personLabel);

// A2 workbook, exercise 19a. Pattern, question, case, meaning, example and translation.
const intransitivePatterns=[
 ['valakinek tetszik valami','Kinek? Mi?','-nak/-nek + 주격','누군가의 마음에 무엇이 들다','Tetszik nekem ez a fotó.','나는 이 사진이 마음에 든다.'],
 ['valamilyen szakon végez','Milyen szakon?','szak + -on','어떤 전공으로 졸업하다','Német szakon végeztem.','나는 독일어과를 졸업했다.'],
 ['valamin részt vesz','Min?','-n/-on/-en/-ön','행사 등에 참여하다','Részt veszek ezen a konferencián.','나는 이 학술 대회에 참가한다.'],
 ['valamivel foglalkozik','Mivel?','-val/-vel','무엇을 다루다, 어떤 일에 종사하다','Technikai újításokkal foglalkozom.','나는 기술 혁신을 다룬다.'],
 ['valakivel találkozik','Kivel?','-val/-vel','누구와 만나다','Egy barátommal találkozom.','나는 친구 한 명과 만난다.'],
 ['valakivel valamiről beszél','Kivel? Miről?','-val/-vel + -ról/-ről','누구와 무엇에 관해 이야기하다','A munkájáról beszélek Verával.','나는 베라와 베라의 일에 관해 이야기한다.'],
 ['valamilyen nyelven beszél','Milyen nyelven?','nyelven 또는 언어명 + -ul/-ül','어떤 언어로 말하다','Magyarul beszélek.','나는 헝가리어로 말한다.'],
 ['valamiként dolgozik','Miként?','-ként','어떤 직업으로 일하다','Mérnökként dolgozom.','나는 엔지니어로 일한다.'],
 ['valamilyennek tűnik valaki','Milyennek?','-nak/-nek','누군가가 어떠해 보이다','Szimpatikusnak tűnik ez a fiú.','이 남자아이는 호감이 가는 인상이다.'],
 ['valakire hasonlít','Kire?','-ra/-re','누구를 닮다','Anyukámra hasonlítok.','나는 엄마를 닮았다.'],
 ['valahol dolgozik','Hol?','장소 · 회사는 -nál/-nél','어디에서 일하다','Egy cégnél dolgozom.','나는 한 회사에서 일한다.'],
 ['valahol születik (valamikor)','Hol? Mikor?','장소 + 연도에 -ban/-ben','어디에서 언제 태어나다','Budapesten születtem (1984-ben).','나는 1984년에 부다페스트에서 태어났다.'],
 ['valahol van','Hol?','위치 · 예문은 -en','어디에 있다','Egy koncerten vagyok.','나는 콘서트에 와 있다.'],
 ['valahol él','Hol?','위치 · 예문은 -ban','어디에 살다','Dániában élek.','나는 덴마크에 산다.'],
 ['valahol lakik','Hol?','위치 · 예문은 -ben','어디에 거주하다','Bécsben lakom.','나는 빈에 산다.'],
 ['valahol ül','Hol?','위치 · 예문은 -en','어디에 앉아 있다','Egy értekezleten ülök.','나는 회의에 참석해 있다.'],
 ['valahonnan jön','Honnan?','출발점 · 예문은 -ról','어디에서 오다','A piacról jövök.','나는 시장에서 오는 길이다.'],
 ['valahova költözik','Hova?','목적지 · 예문은 -re','어디로 이사하다','Szegedre költözöm.','나는 세게드로 이사한다.'],
 ['valahova megy','Hova?','목적지 · 예문은 -ra','어디로 가다','Üzleti útra megyek.','나는 출장을 간다.'],
 ['valahova jár','Hova?','목적지 · 예문은 -re','어디에 정기적으로 다니다','Egyetemre járok.','나는 대학교에 다닌다.'],
 ['valahol jár','Hol?','방문한 장소 · 예문은 -ban','어디에 가 본 적이 있다','Még soha nem jártam Dániában.','나는 덴마크에 아직 한 번도 가 본 적이 없다.'],
 ['valakivel jár','Kivel?','-val/-vel','누구와 사귀다','Amál két hónapja jár a barátjával.','어말은 남자 친구와 사귄 지 두 달 됐다.']
];
const governmentNote=grammar.find(r=>r[2]==='동사와 함께 쓰이는 격어미');
governmentNote[8]=keyFor(governmentNote);
governmentNote[2]='Vonzatos igék · 자동사의 지배격';
governmentNote[3]=[
 'Fontosabb tárgyatlan (intranzitív) igék a fejezetben',
 '동사와 의문사를 한 쌍으로 익히세요. 형태 탭에서 22개 구문과 어미를, 예문 탭에서 교재 문장과 해석을 볼 수 있습니다.',
 'Hol? 위치 → -ban/-ben, -n/-on/-en/-ön, -nál/-nél',
 'Hova? 목적지 → -ba/-be, -ra/-re, -hoz/-hez/-höz',
 'Honnan? 출발점 → -ból/-ből, -ról/-ről, -tól/-től',
 'jár 비교 · Hova? 다니다 / Hol? 가 본 적이 있다 / Kivel? 사귀다',
 'dolgozik 비교 · Miként? 직업 / Hol? 근무 장소',
 'beszél 비교 · Kivel? 상대 / Miről? 주제 / Milyen nyelven? 언어',
 '자음 뒤에서 -val/-vel의 v는 앞 자음과 같아집니다. barátom + val → barátommal, újítások + val → újításokkal'
].join('\n');
governmentNote[4]=intransitivePatterns.map(x=>x.slice(0,4).join(' · ')).join('|');
governmentNote[5]=intransitivePatterns.map(x=>x.slice(4).join(' · ')).join('|')+'|A barátommal találkozom, aztán egy előadáson veszek részt. · 친구를 만난 뒤 강의에 참석한다.|Egy tanfolyamon veszek részt, és új emberekkel találkozom. · 강좌에 참여하며 새로운 사람들을 만난다.|Boldognak tűnik. · 행복해 보인다.|A nővéremre hasonlítok. · 나는 언니를 닮았다.';
governmentNote[7]='동사와 함께 쓰이는 격어미 intranzív 자동사 지배격 vmivel vkivel vmin vkire';
grammar.splice(grammar.indexOf(governmentNote)+1,0,Object.assign(['A2',20,'타동사의 지배격 · 목적격 -t','직접목적어에는 -t 계열을 붙입니다. 목적어가 특정되는지에 따라 동사를 활용합니다. 일부 동사는 다른 보어도 함께 취합니다.','lakást keres|egy autót bérel|hallgatja a szimfóniát|bemutatja Annát a barátainak','Lakást keresek, de ezt a lakást már ismerem. · 집을 구하고 있지만 이 집은 이미 알고 있다.'],{source:'shared'}));
function governmentForms(){
 return '<div style="max-height:60vh;overflow:auto" tabindex="0">'+intransitivePatterns.map(([pattern,ask,ending,meaning],i)=>
 '<div class="row" style="display:block"><strong lang="hu">'+(i+1)+'. '+escape(pattern)+'</strong><br>'+escape(meaning)+'<br><b lang="hu">'+escape(ask)+'</b> · '+escape(ending)+'</div>').join('')+'</div>';
}

const data = {vocab:vocabNotes,grammar,reading:passages,writing};
const persisted = (()=>{try{return JSON.parse(localStorage.getItem('magyarok-progress-v1')) ?? {};}catch{return {};}})();
const progress = {vocab:{},grammar:{},drafts:{},history:[],...persisted};
for(const item of vocabulary) {
  const legacy=keyFor(item);
  if(progress.vocab[legacy]) progress.vocab[vocabKey(item[2])]=true;
  delete progress.vocab[legacy];
}
for (const [key,aliases] of Object.entries(grammarSaveAliases)) {
  if (aliases.some(alias=>progress.grammar[alias])) progress.grammar[key]=true;
  for (const alias of aliases) delete progress.grammar[alias];
}
function save() {
  try { localStorage.setItem('magyarok-progress-v1',JSON.stringify(progress)); return true; }
  catch { announce('이 브라우저에서 진행 기록을 저장할 수 없습니다.'); return false; }
}
const settings = Object.fromEntries(Object.keys(data).map(k=>[k,{level:'all',page:'all',query:'',status:'all',selected:null,tab:0}]));
let screen, translation=false, bigText=false, showAnswer=false, review=false, cardBack=false, sourceQuery='', openedSource=null, sourcePage=1;
const translationDrafts = {};
const examStates = {
  exam:{config:{level:'all',count:20,minutes:0,random:true},attempt:null,result:null},
  mock:{config:{level:'all',count:30,minutes:0,difficulty:'normal'},attempt:null,result:null,tab:0},
};
const rangeText = "A1 154쪽~ · A2 ~30쪽";
const levelOptions = [["all","A1·A2 전체"],["A1","A1+"],["A2","A2+"]];
const practiceTag = '교재 내용을 바탕으로 만든 연습 자료';
const shuffled = array => {
  const copy = [...array];
  for (let i=copy.length-1;i>0;i--) {const j=Math.floor(Math.random()*(i+1)); [copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
};
const makeQuestion = (item,type,prompt,answer,options=[],example='') => ({level:item[0],page:item[1],source:item.source,type,prompt,answer,options,example});
function makeErrorQuestion(item) {
  const segments=item[2].split('|');
  const prompt='문법적으로 틀린 부분을 고르세요.<br><span class="error-sentence">'+segments.map((part,i)=>
    '<span><b>'+(i+1)+'</b> '+escape(part)+'</span>').join(' ')+'</span>';
  return makeQuestion(item,'틀린 곳 찾기',prompt,item[3],segments,item[4]);
}
const wordAnswerAliases = {
  szakdolgozat:['졸업논문','학위논문'],
  ösztöndíj:['학업 장려금','장학 지원금'],
  hiányzik:['보고 싶다','그리워하다','모자라다','결여되다','빠져 있다','없어서 아쉽다'],
  kiejtés:['소리 내는 법','발음법'],
  nyelvóra:['어학 수업','외국어 수업','언어 강의'],
  előadás:['발표','강연','공연 무대'],
  kistestvér:['나이 어린 동생','어린 남동생이나 여동생'],
  szigorú:['엄격하다','엄하다','엄한'],
  nagynéni:['이모','고모','숙모','외숙모','큰어머니','작은어머니'],
  háziállat:['애완동물','가축','집에서 기르는 동물'],
  születésnap:['탄생일','생신'],
  meghív:['초청하다','초대','초청'],
  ajándékoz:['선물을 주다','선물로 주다','증정하다'],
  földszint:['지상 1층','지상 일층','일층'],
  kamra:['식료품 창고','식품 저장고','식품 저장실','식료품을 보관하는 곳'],
  komód:['서랍이 달린 장','서랍형 수납장'],
  mellett:['옆','옆에','곁','곁에','가까이에','바로 옆에'],
  'rendet rak':['정돈하다','정리 정돈하다','정리를 하다','어지러운 것을 치우다'],
  albérlet:['셋방','임대 아파트','임대 숙소','임대방','빌린 집','세 들어 사는 집'],
  mosogat:['설거지','설거지를 하다','그릇을 씻다','접시를 닦다'],
  'rejtvényt fejt':['수수께끼를 풀다','퀴즈를 풀다','퍼즐 풀기'],
  lefekszik:['잠자리에 들어가다','자리에 눕다','자러 가다'],
  ismerkedik:['서로 알게 되다','서로 알아가다','인사를 나누며 서로 알아가다','처음 만나 서로를 알아가다'],
  villamosmérnök:['전기 엔지니어','전기 기술자','전기공학 기술자','전기공학자'],
  szakfolyóirat:['학술지','전문지','전문 저널','전문 분야 정기간행물'],
  'üzleti út':['업무 출장','사업 출장','업무상 여행'],
  foglalkozik:['다루다','종사하다','관여하다','관련 일을 하다'],
  'részt vesz':['참가하다','참석하다','참여','참가','참석'],
  érdekel:['관심을 끌다','흥미를 끌다','흥미를 유발하다','관심을 불러일으키다','관심이 있다','흥미가 있다','흥미를 일으키다'],
  történelem:['역사학','지나온 역사'],
  ismerős:['지인','면식 있는 사람','아는 이','낯익은','낯익다','익숙한'],
  sógornő:['형수','형수님','제수','제수씨','형제의 아내','시누이','처형','처제','배우자의 여자 형제','동서'],
  szülő:['부모님','어버이'],
  'gyereket nevel':['아이를 기르다','자녀를 키우다','자녀를 기르다','자녀를 양육하다','아이를 양육하다'],
  szemöldök:['눈썹 털'],
  fej:['두부'],
  haj:['두발','머리카락','머리털'],
  nyak:['목덜미를 포함한 목'],
  mellkas:['가슴통','흉부'],
  térd:['무릎 부위'],
  lábfej:['발 부분'],
  has:['배 부분'],
  göndör:['곱슬한','곱슬인','곱슬곱슬하다','곱슬머리의','곱슬'],
  öltöny:['양복','신사복','남성 정장','슈트','수트'],
  előtér:['앞쪽','전경부','앞부분','앞쪽 공간','현관 홀','로비'],
  szemszín:['눈동자 색','눈동자 색깔','눈 색','눈의 색','홍채 색'],
};
const equivalentGlosses = [
  ['집','가옥','주택'],['가방','백'],['기차','열차'],['자동차','승용차','차량'],
  ['영화','영화 작품'],['도시','도회지'],['대학교','대학'],
  ['교사','선생님','교원'],['친구','벗'],['아이','어린이','아동'],
  ['아버지','아빠','부친'],['어머니','엄마','모친'],['할머니','조모'],['할아버지','조부'],
  ['소녀','여자아이'],['소년','남자아이'],['남자','남성'],['여자','여성'],
  ['사과','사과 열매'],['가게','상점','점포'],['우체국','우편국'],['사전','어휘 사전'],
  ['정원','뜰'],['침실','잠자는 방'],['현관','출입구'],['욕실','목욕실','목욕탕'],
  ['가구','집기'],['탁자','테이블'],['의자','걸상'],['전등','램프','등'],['냉장고','냉장 장치'],
  ['고양이','냥이'],['개','강아지'],['말','말 (동물)'],['채소','야채'],['감자','포테이토'],
  ['가장 좋아하는 것','최애'],['가끔','때때로','이따금'],['약','대략','가량'],
  ['항상','늘','언제나'],['즉시','곧바로','바로'],['함께','같이'],['조용히','고요히'],
  ['기억하다','기억이 나다'],['휴식하다','쉬다'],['출발하다','떠나다','출발'],['도착하다','도착'],
  ['배우다','학습하다'],['가르치다','지도하다'],['공부하다','학습하다'],['일하다','근무하다'],
  ['말하다','이야기하다'],['대화하다','이야기를 나누다'],
  ['만들다','제작하다'],['골라내다','고르다','선택하다'],['구매하다','사다','구입하다'],
  ['씻다','세척하다'],['깨끗이 하다','깨끗하게 하다','청소하다'],['찾다','찾아보다'],
  ['축하하다','축하'],['요청하다','부탁하다','청하다'],['전화하다','전화를 걸다'],
  ['알다','알고 있다'],['기다리다','대기하다'],['입다','착용하다'],['착용','입기'],
  ['예쁜','아름다운','곱다','예쁘다','아름답다'],['큰','크다'],['작은','작다'],
  ['좋은','좋다'],['나쁜','나쁘다'],['새롭다','새로운'],['빠르다','빠른'],
  ['느리다','느린'],['어렵다','어려운'],['쉽다','쉬운'],['재미있다','재미있는','흥미롭다','흥미로운'],
  ['피곤하다','피곤한','피로하다'],['행복하다','행복한'],['슬프다','슬픈'],
  ['정확하다','정확한'],['강하다','강한','세다'],['길다','긴'],['짧다','짧은'],
];
const answerParts = text => text.split(/[,;\/／·，、\n]+/).map(s=>s.trim()).filter(Boolean);
const normalizeWordAnswer = text => text.normalize('NFKC').toLowerCase()
  .replace(/[\s~～.,!?。！？“”‘’"'()（）]/gu,'');
const glossAliases = new Map();
for(const group of equivalentGlosses) {
  for(const gloss of group) {
    const key=normalizeWordAnswer(gloss);
    glossAliases.set(key,[...(glossAliases.get(key)??[]),...group]);
  }
}
function makeWordQuestion(item,word,meaning,graded,example='') {
  const question=makeQuestion(item,'어휘',hu(word)+'의 뜻은?',graded?meaning:null,[],graded?example:meaning);
  if(!graded) return question;
  const meanings=answerParts(meaning).map(s=>s.replace(/\s+등$/u,''));
  const aliases=Object.hasOwn(wordAnswerAliases,word)?wordAnswerAliases[word]:[];
  question.accepted=[...new Set([meaning,...meanings,...aliases,...meanings.flatMap(gloss=>glossAliases.get(normalizeWordAnswer(gloss))??[])])];
  question.acceptedKeys=new Set(question.accepted.map(normalizeWordAnswer).filter(Boolean));
  return question;
}
function isExamAnswerCorrect(question,response='') {
  if(question.answer===null) return false;
  if(question.bases||question.valid)return Array.isArray(response)&&question.blanks.every((_,i)=>workbookCell(question,i,response[i]));
  if(question.blanks) {
    const normalize=value=>value.normalize('NFC').trim().replace(/\s+/gu,' ').toLocaleLowerCase('hu');
    return Array.isArray(response)&&response.length===question.blanks.length&&
      question.blanks.every((answer,i)=>normalize(response[i])===normalize(answer));
  }
  if(!question.acceptedKeys) return response===question.answer;
  const keys=question.acceptedKeys;
  if(keys.has(normalizeWordAnswer(response))) return true;
  const parts=answerParts(response);
  return parts.length>0&&parts.every(part=>keys.has(normalizeWordAnswer(part)));
}
const bank=[
  ...vocabulary.filter(item=>!reviewed.has(vocabHead(item[2]))).map(item=>makeWordQuestion(item,item[2],item[3],true,item[5])),
  ...courseEntries.filter(([word])=>reviewed.has(vocabHead(word))).flatMap(([word,meaning,,a1,a2])=>
    [a1,a2].filter(Boolean).map(([level,page,source])=>makeWordQuestion(Object.assign([level,page],{source}),word,meaning,true))),
  ...[...bodyVocabulary].filter(([word])=>!reviewed.has(word)&&!vocabulary.some(item=>item[0]==='A2'&&item[2]===word))
    .map(([word,meaning])=>makeWordQuestion(bodyRef,word,meaning,true)),
];
const uniqueBank=[...new Map(bank.map(q=>[vocabHead(q.prompt),q])).values()];
function fullVocabularyPool(level) {
  return courseEntries.flatMap(([word,meaning,graded,a1,a2])=>{
    const entry=level==='A1'?a1:level==='A2'?a2:a1??a2;
    if(!entry) return [];
    const [bookLevel,page,source]=entry;
    const item=Object.assign([bookLevel,page],{source});
    return [makeWordQuestion(item,word,meaning,graded)];
  });
}
const fullVocabularyPools=Object.fromEntries(['all','A1','A2'].map(level=>[level,fullVocabularyPool(level)]));
const focusPrompts=new Set(focusNotes.map(n=>hu(n[2])+'의 뜻은?'));
fullVocabularyPools.core=fullVocabularyPools.all.filter(q=>focusPrompts.has(q.prompt));
const mockSections = [
  ['헝→한 문장번역', passages.flatMap(item=>item[3].map((sentence,i)=>
    makeQuestion(item,'헝→한 문장번역',hu(sentence),null,[],item[4][i])))],
  ['한→헝 문장번역', writing.filter(item=>item[7]==='hu').map(item=>
    makeQuestion(item,'한→헝 문장번역',escape(item[3]),null,[],item[5]))],
  ['문법문제', grammarItems.map(item=>makeQuestion(item,'문법문제',escape(item[2]),item[3],item.slice(3)))],
  ['틀린 곳 찾기', errorItems.map(makeErrorQuestion)],
  ['빈칸 채우기', drills.map(item=>makeQuestion(item,'빈칸 채우기',hu(item[2]),item[3],item.slice(3)))],
];
const workbookMockLabel='문법교재 · A1·A2';
const difficultyLabels={normal:'노말',hard:'하드'};
function makeMockSections(rows,source) {
  const sections=mockSections.map(([label])=>[label,[]]);
  for(const [level,page,toKorean,toHungarian,rule,error,gap] of rows) {
    const item=Object.assign([level,page],{source});
    const questions=[
      makeQuestion(item,'헝→한 문장번역',hu(toKorean[0]),null,[],toKorean[1]),
      makeQuestion(item,'한→헝 문장번역',escape(toHungarian[1]),null,[],toHungarian[0]),
      makeQuestion(item,'문법문제',escape(rule[0]),rule[1],rule.slice(1)),
      makeErrorQuestion(Object.assign([level,page,...error],{source})),
      makeQuestion(item,'빈칸 채우기',hu(gap[0]),gap[1],gap.slice(1)),
    ];
    questions.forEach((question,i)=>sections[i][1].push(question));
  }
  return sections;
}
const workbookSections=makeMockSections(workbookMock,'workbook');
const hardMainSections=makeMockSections(hardMock.map(([level,page,,...tasks])=>[level,page,...tasks]));
const hardWorkbookSections=makeMockSections(hardMock.map(([level,,page,...tasks])=>[level,page,...tasks]),'workbook');
function mockScenes() {
  const scenes=[];
  const add=(level,main,workbook,a,b,ko)=>{
    for(const part of [a,b])part[4]=personLabel(part[4]).replace('1인칭 소유','[1] 소유').replace('2인칭 소유','[2] 소유').replace('친칭 2인칭','[2] 친칭').replace('3인칭 부정활용','[3] 부정활용').replace('복수 소유자와 한','[33] 소유자와 한').replace('-ék가 붙은 주어에 복수 동사','-ék가 붙은 주어에 [33] 동사');
    scenes.push({level,main,workbook,a,b,ko});
  };
  const particle=(word,withFinal,withoutFinal)=>word+((word.charCodeAt(word.length-1)-0xAC00)%28?withFinal:withoutFinal);
  for(const [thing,own,other,ko] of [
    ['könyv','könyvem','könyved','책'],['táska','táskám','táskád','가방'],
    ['kulcs','kulcsom','kulcsod','열쇠'],['bicikli','biciklim','biciklid','자전거'],['kabát','kabátom','kabátod','코트']
  ]) for(const [when,negative,positive,kr] of [
    ['Ma','nincs','van','오늘'],['Tegnap','nem volt','volt','어제'],
    ['Holnap','nem lesz','lesz','내일'],['Most','nincs','van','지금'],['Jövő héten','nem lesz','lesz','다음 주에']
  ]) {
    add('A1',170,97,[when+' nekem',negative,own,['nem vagyok','nem vagytok','nincsenek'],'1인칭 소유의 부정'],
      ['neked viszont',positive,other,['vagy','vagyok','vagyunk'],'2인칭 소유의 긍정'],
      kr+' 나에게는 '+particle(ko,'이','가')+' 없'+(when==='Tegnap'?'었지만':when==='Holnap'||when==='Jövő héten'?'겠지만':'지만')+', 너에게는 있'+(when==='Tegnap'?'었다.':when==='Holnap'||when==='Jövő héten'?'을 것이다.':'다.'));
  }
  for(const [place,kr] of [['a kávézóban','카페에서'],['az állomáson','역에서'],['otthon','집에서'],['az irodában','사무실에서'],['az iskolában','학교에서']]) {
    for(const [person,acc,pn] of [['Anna','Annát','언너'],['Juli','Julit','줄리'],['Péter','Pétert','페테르'],['Zita','Zitát','지터']]) {
      add('A1',174,103,['Holnap téged', 'várlak',place,['várom','várok','vársz'],'친칭 2인칭 목적어에 -lak'],
        ['utána '+acc,'várom',place,['várlak','várok','vársz'],'고유명사 목적어에 정활용'],
        '내일 '+kr+' 너를 기다리고, 그다음에는 '+pn+'도 거기서 기다릴 거야.');
    }
  }
  for(const [object,ko] of [['A lámpa','등'],['A kép','그림'],['A táska','가방'],['A doboz','상자'],['A szék','의자']]) {
    for(const [ref,kr,post,meaning,next,nextKo] of [
      ['az ablak','창문','mellett','옆','az ajtó','문'],['az asztal','탁자','alatt','아래','a szék','의자'],
      ['az ágy','침대','fölött','위','a polc','선반'],['a szekrény','장롱','mögött','뒤','az ajtó','문']
    ]) {
      if(object.toLowerCase()===next)continue;
      add('A1',182,105,[object+' '+ref,post,'van',[post+'e',post+'t',post+'be'],'기준 명사 뒤에 위치 후치사'],
        ['nem '+next,'előtt','',['előttre','előtte','előttől'],'부정하는 위치에도 후치사'],
        particle(ko,'은','는')+' '+kr+' '+meaning+'에 있고, '+nextKo+' 앞에 있지는 않다.');
    }
  }
  for(const [time,day,ordinal,kr] of [
    ['Május','elseje','elsején','5월 1일'],['Június','hatodika','hatodikán','6월 6일'],
    ['Január','hetedike','hetedikén','1월 7일'],['Március','tizedike','tizedikén','3월 10일'],['Április','ötödike','ötödikén','4월 5일']
  ]) for(const [action,ko] of [['utazom','여행을 간다'],['vizsgázom','시험을 본다'],['dolgozom','일한다'],['találkozunk','우리는 만난다'],['tanulok','공부한다']]) {
    add('A1',173,104,['Ma '+time.toLowerCase(),day,'van',[ordinal,'első','hatodik'],'날짜 자체를 나타내는 서수형'],
      [time.toLowerCase(),ordinal,action,[day,'első','hatodik'],'사건이 일어나는 날짜를 나타내는 형태'],
      '오늘은 '+kr+'이다. '+kr+'에 '+ko+'.');
  }
  for(const [drink,koDrink] of [['teát','차'],['vizet','물'],['kávét','커피'],['tejet','우유']]) for(const [food,koFood] of [
    ['almát','사과'],['kenyeret','빵'],['sajtot','치즈'],['levest','수프']
  ]) {
    add('A1',172,101,['Tegnap '+drink,'ittam','',['ittál','ittunk','iszom'],'iszik의 1인칭 단수 과거'],
      ['aztán '+food,'ettem','',['ettél','ettünk','eszem'],'eszik의 1인칭 단수 과거'],
      '어제 '+particle(koDrink,'을','를')+' 마시고 나서 '+particle(koFood,'을','를')+' 먹었다.');
  }
  for(const [show,itemKo] of [['a filmet','영화'],['a híradót','뉴스'],['a sorozatot','연속극'],['a műsort','프로그램']]) for(const [food,foodKo] of [
    ['a levest','수프'],['a rizst','쌀'],['a tésztát','파스타'],['a húst','고기']
  ]) {
    add('A1',185,106,['Mi '+food,'főzzük','',['főzjük','főzünk','főzik'],'főz의 1인칭 복수 정활용'],
      ['közben '+show,'nézzük','',['nézjük','nézünk','nézik'],'néz의 1인칭 복수 정활용'],
      '우리는 '+particle(foodKo,'을','를')+' 요리하면서 '+particle(itemKo,'을','를')+' 본다.');
  }
  for(const [profession,job] of [['tanár','교사'],['mérnök','엔지니어'],['orvos','의사'],['diák','학생'],['újságíró','기자']]) for(const [at,loc,expected,wrong,ko] of [
    ['a','postán','postára',['postáról','postához'],'우체국'],['az','egyetemen','egyetemre',['egyetemről','egyetemhez'],'대학교'],
    ['egy','bankban','bankba',['bankból','bankhoz'],'은행'],['egy','cégnél','céghez',['cégtől','cégbe'],'회사'],
    ['a','városházán','városházára',['városházáról','városházához'],'시청']
  ]) {
    add('A2',13,6,['A kollégám '+profession+', és '+at,loc,'dolgozik',[expected,...wrong],'근무하는 위치에 쓰는 격'],
      ['én ma '+(at==='egy'?'a':at),expected,'megyek',[loc,...wrong],'이동 목적지에 쓰는 격'],
      '내 동료는 '+job+'이고 '+ko+'에서 일한다. 나는 오늘 그곳에 간다.');
  }
  for(const [person,acc,kr] of [['Anna','Annát','언너'],['Péter','Pétert','페테르'],['Judit','Juditot','유디트'],['András','Andrást','언드라시'],['Zsófi','Zsófit','조피']]) for(const [one,many,ko,multi] of [
    ['a történelem','a régi filmek','역사','옛 영화들'],['az irodalom','a könyvek','문학','책들'],
    ['a zene','a koncertek','음악','콘서트들'],['a festészet','a szobrok','회화','조각상들'],
    ['a sport','a nyelvek','스포츠','여러 언어']
  ]) {
    add('A2',18,13,[acc, 'érdekli',one,['érdeklik','érdekelem','érdekeljük'],'단수 주어에 3인칭 단수 정활용'],
      ['őt egyébként','érdeklik',many,['érdekli','érdekeled','érdekeljük'],'복수 주어에 3인칭 복수 정활용'],
      particle(kr,'은','는')+' '+ko+'에 관심이 있고 '+multi+'에도 관심이 있다.');
  }
  for(const [singular,first,second,third,ko] of [
    ['autó','autóim','autóid','autói','자동차'],['testvér','testvéreim','testvéreid','testvérei','형제자매'],
    ['rokon','rokonaim','rokonaid','rokonai','친척'],['barát','barátaim','barátaid','barátai','친구'],
    ['könyv','könyveim','könyveid','könyvei','책']
  ]) for(const [here,there,kr1,kr2] of [
    ['itt','ott','여기','저기'],['otthon','máshol','집','다른 곳'],['nálam','nálad','내 쪽','네 쪽'],
    ['közel','messze','가까운 곳','먼 곳'],['ott','itt','저기','여기']
  ]) {
    add('A2',20,16,['Az én',first,here+' vannak',[second,third,singular],'1인칭 단수 소유자와 복수 소유물'],
      ['a te',second,there+' vannak',[first,third,singular],'2인칭 단수 소유자와 복수 소유물'],
      '내 '+particle(ko,'은','는')+' '+kr1+'에 있고, 네 '+particle(ko,'은','는')+' '+kr2+'에 있다.');
  }
  for(const [description,form,ko,wrong] of [
    ['barna','hajú','갈색 머리를 가진',['haja','haját','hajon']],
    ['fekete','hajú','검은 머리를 가진',['haja','haját','hajon']],
    ['szőke','hajú','금발인',['haja','haját','hajon']],
    ['vörös','hajú','붉은 머리를 가진',['haja','haját','hajon']],
    ['kék','szemű','파란 눈을 가진',['szeme','szemét','szemben']],
    ['barátságos','arcú','인상이 친근한',['arca','arcát','arcon']],
    ['nagy','orrú','코가 큰',['orra','orrát','orron']],
    ['széles','vállú','어깨가 넓은',['válla','vállát','vállon']],
    ['hosszú','lábú','다리가 긴',['lába','lábát','lábon']]
  ]) for(const [dress,huDress,koDress] of [
    ['fehér','inges','흰 셔츠'],['piros','blúzos','빨간 블라우스'],['szürke','öltönyös','회색 정장'],
    ['kék','pólós','파란 티셔츠'],['zöld','inges','초록 셔츠']
  ]) {
    add('A2',26,17,['A '+description,form,'ember itt áll',wrong,'신체 특징을 묘사하는 -(j)ú/-(j)ű'],
      ['a '+dress,huDress,'ember pedig ott áll',[huDress+'t',huDress+'re',huDress+'sel'],'옷차림을 묘사하는 -s 계열'],
      ko+' 사람은 여기 서 있고, '+particle(koDress,'을','를')+' 입은 사람은 저기 서 있다.');
  }
  for(const [nom,acc,bad,ko] of [
    ['ló','lovat','lót','말'],['tó','tavat','tót','호수'],['torony','tornyot','toronyt','탑'],['szobor','szobrot','szobort','조각상']
  ]) for(const [place,kr] of [['a képen','그림에서'],['a fényképen','사진에서'],['a filmben','영화에서'],['a könyvben','책에서']]) {
    add('A2',19,15,['Egy',acc,'látok '+place,[bad,nom,acc+'ot'],'명사 '+nom+'의 불규칙 목적격'],
      ['a testvérem viszont','nem látja','',['nem látok','nem látod','nem látjuk'],'생략된 특정 목적어에 3인칭 단수 정활용'],
      '나는 '+kr+' '+ko+' 하나를 볼 수 있지만, 내 형제자매는 그것을 보지 못한다.');
  }
  for(const [course,form,ko] of [
    ['tanfolyam','tanfolyamon','강좌'],['szeminárium','szemináriumon','세미나'],['előadás','előadáson','강연'],['konferencia','konferencián','학술회의']
  ]) for(const [friend,kr] of [['Annával','언너'],['Péterrel','페테르'],['Judittal','유디트'],['Zitával','지터']]) {
    add('A2',15,19,['Egy',form,'veszek részt',[course+'ra',course+'t',course+'hoz'],'részt vesz에 쓰는 장소 격어미'],
      ['utána '+friend,'találkozom','',['találkozol','találkozik','találkoznak'],'találkozik의 1인칭 단수 현재'],
      '나는 '+ko+'에 참여하고 나서 '+kr+'와 만난다.');
  }
  addPracticeScenes(add);
  return scenes;
}

function generatedMockQuestion(scene,type,workbook,hard) {
  const item=Object.assign([scene.level,workbook?scene.workbook:scene.main],{source:workbook?'workbook':undefined});
  const {a,b,ko}=scene;
  const clause=(parts,target=parts[1])=>[parts[0],target,parts[2]].filter(Boolean).join(' ');
  const sentence=clause(a)+', '+clause(b)+'.';
  const capital=text=>text[0].toLocaleUpperCase('hu')+text.slice(1);
  if(type===0||type===1) {
    const huSentence=hard?'Azt mondta, hogy '+sentence.replace(/^(A[z]?|Ma|Tegnap|Holnap|Most|Jövő|Egy)(?= )/u,word=>word.toLowerCase()):sentence;
    const koSentence=hard?'그 사람의 말에 따르면, '+ko:ko;
    return type===0?makeQuestion(item,mockSections[type][0],hu(huSentence),null,[],koSentence):
      makeQuestion(item,mockSections[type][0],escape(koSentence),null,[],huSentence);
  }
  if(type===2) {
    const rules=[...new Set([
      a[4],b[4],'장소로부터 멀어지는 방향','과거 [1] 정활용',
      '[33] 소유자와 단수 소유물','직접목적어의 복수 표지'
    ])];
    const distractors=shuffled(rules.filter(rule=>rule!==a[4]&&rule!==b[4])).slice(0,3);
    const answer=hard?a[4]+' / '+b[4]:a[4];
    const marked=(p)=>(p[0]+' [ '+p[1]+' ] '+p[2]).trim();
    const question=hard?marked(a)+', '+marked(b)+'. 두 표시 부분을 순서대로 설명한 것은?':
      marked(a)+', '+clause(b)+'. 표시된 형태의 문법 기능은?';
    const options=hard?[answer,b[4]+' / '+a[4],a[4]+' / '+distractors[0],distractors[1]+' / '+b[4]]:[answer,...distractors];
    return makeQuestion(item,mockSections[type][0],escape(question),answer,[...new Set(options)]);
  }
  if(type===3) {
    const incorrectPart=hard&&Math.random()<.5?b:a;
    const wrong=shuffled(incorrectPart[3])[0];
    const first=[a[0],incorrectPart===a?wrong:a[1],a[2]].filter(Boolean);
    const second=[b[0],incorrectPart===b?wrong:b[1],b[2]].filter(Boolean);
    first[first.length-1]+=',';
    second[second.length-1]+='.';
    const segments=[...first,...second];
    const wrongIndex=(incorrectPart===b?first.length:0)+1;
    const question=makeErrorQuestion(Object.assign([...item,segments.join('|'),segments[wrongIndex],sentence],{source:item.source}));
    question.options=segments.map((segment,i)=>(i+1)+'. '+segment);
    question.answer=question.options[wrongIndex];
    return question;
  }
  const blanks=hard?[a[1],b[1]]:[a[1]];
  const prompt=hard?capital(clause(a,'___'))+', '+clause(b,'___')+'.':capital(clause(a,'___'))+', '+clause(b)+'.';
  return {...makeQuestion(item,mockSections[type][0],hu(prompt)+'<br><small>'+escape(ko)+'</small>',blanks.join(' / '),[],sentence),blanks};
}

const recentMockKey='magyarok-last-generated-mock';
let recentMock=(()=>{
  try {return new Set(JSON.parse(sessionStorage.getItem(recentMockKey)??'[]'));} catch {return new Set();}
})();
// A pair of targets per reading. Each target is a whole word in the indicated line.
const passageTargets={
 'A1b154':['könyvet könyv 목적격 -t','ismerem ismersz [1] 정활용'],
 'A1b155':['szemesztert szemeszter 기간을 나타내는 목적격','előadásokra előadásoktól 복수 명사에 방향을 나타내는 -ra'],
 'A1b157':['barátja barátját [3] 소유 형태','magántanárnál magántanárnak 사람을 기준으로 한 장소 -nál'],
 'A1b161':['nyelvtanulásban nyelvtanulást 도움이 되는 분야를 나타내는 -ban','zenét zene 목적격 앞에서 e가 é로 길어짐'],
 'A1b164':['céget cég 연결 모음이 있는 목적격','szabadnapot szabadnapok kevés 뒤 단수 목적격'],
 'A1b166':['óvodába óvodát 목적지 -ba','cégnél céget 근무처 -nél'],
 'A1b170':['teknősöm teknősöket [1] 소유 접미사','háziállatom háziállatot 소유 부정문에서 소유물의 주격'],
 'A1b175':['ünnepli ünnepelnek [3] 정활용','barátokat barátok 복수 목적격'],
 'A1b178':['házban házat 거주 장소 -ban','emeleten emeletet 위치를 나타내는 -en'],
 'A1b180':['nappaliban nappalit 내부 위치 -ban','áll állsz [3] 현재 부정활용'],
 'A1b185':['bögréket bögrék 복수 목적격','mosógépbe mosógépet 안으로 향하는 -be'],
 'A1b187':['központja központját [3] 소유 형태','írom írok [1] 정활용'],
 'A1b188':['dolgozott dolgoztál [3] 과거 부정활용','kanapéra kanapét 이동의 도착점 -ra'],
 'A1b198':['barátomra barátomnak vár의 대상 -ra','neki őt 전화 상대를 나타내는 여격'],
 'A1b203':['közelben közelbe 위치를 나타내는 -ben','térig teret 도달 한계 -ig'],
 'A1b204':['nadrágot nadrág 목적격 -ot','tetszik tetszenek 단수 주어와 [3] 동사'],
 'A1w96':['öccse öccsét öcs의 불규칙 소유형','minket nekünk [11] 목적격 대명사'],
 'A1w101':['keltem keltél [1] 과거 동사','családomnak családomat 수혜자를 나타내는 -nak'],
 'A1w104':['lesznek lesz 복수 주어와 미래형 [33]','felhívlak felhívtok [1 → 2·22] 특수 어미'],
 'A1w110':['Péternek Pétert 소유자를 표시하는 여격','biciklije biciklijét 소유물의 주격'],
 'A2b13':['nyelvtanár nyelvtanárt 직업을 나타내는 명사 술어','Magyarországra Magyarországot 목적지 -ra'],
 'A2b15':['Mivel Mit foglalkozik의 보어 -vel','útra utat 출장 목적지 -ra'],
 'A2b16':['kertészkedem kertészkedém [1] -ik 동사 활용','esik esnek 단수 주어와 [3] 동사'],
 'A2b18':['Budapesten Budapestet 도시의 위치 -en','koncerteket koncertek 복수 목적격'],
 'A2b19':['Téged Neked [2] 목적격 대명사','engem nekem [1] 목적격 대명사'],
 'A2b21':['nagynéném nagynénémet [1] 소유 접미사','fiuk fiúkat [33] 소유자와 단수 소유물'],
 'A2b22':['élnek él 복수 주어와 [33] 동사','kertben kertet 내부 위치 -ben'],
 'A2b23':['háztartást háztartás 목적격 -t','dolgozik dolgoznak mindkét 뒤 단수 일치'],
 'A2b25':['vállú vállát 신체 특징을 나타내는 -ú','szemöldöke szemöldökét [3] 소유 형태'],
 'A2b26':['hajú haját 신체 특징을 나타내는 -ú','parókát paróka 목적격 앞에서 a가 á로 길어짐'],
 'A2b27':['szoknyás szoknyát 옷차림을 나타내는 -s','mellette mellettet [3] 인칭형 후치사'],
 'A2b29':['előtérben előteret 내부 위치 -ben','Zsolttal Zsoltot 동반 격어미의 자음 동화'],
 'A2b30':['szeme szemét 소유물의 주격','szemű szemet 신체 특징을 나타내는 -ű'],
 'A2w6':['bankban bankot 근무 장소 -ban','cégnél céget 소속 기업 -nél'],
 'A2w13':['Érzed Érzel 모음 탈락과 [2] 정활용','javaslom javaslok azt에 맞춘 [1] 정활용'],
 'A2w15':['szobrot szobor 모음 탈락형 목적격','tornyot torony 어간이 바뀌는 목적격'],
 'A2w16':['laknak lakik 복수 주어와 [33] 동사','testvéreim testvéreimet [1] 소유자와 복수 소유물'],
 'A2w18':['enyém engem [1] 소유대명사','Lizáé Lizát 소유 대상을 대신하는 -é'],
 'A2w19':['konferencián konferenciát részt vesz의 행사에 -n','barátommal barátomat találkozik의 상대에 -val/-vel'],
 'A2w22':['iskolában iskolát 근무 장소 -ban','németet német 목적격 -et']
};
const readingId=p=>p[0]+(isWorkbook(p)?'w':'b')+p[1];
function readingQuestion(p,type,hard,variant){
 const id=readingId(p);
 let q;
 if(type<2){
   const n=hard?2:1;
   const text=p[3].slice(variant,variant+n).join(' ');
   const ko=p[4].slice(variant,variant+n).join(' ');
   q=makeQuestion(p,mockSections[type][0],type?escape(ko):hu(text),null,[],type?text:ko);
 }else{
   const lines=passageTargets[id].map((spec,i)=>{
     const [word,wrong,...rule]=spec.split(' ');
     return {text:p[3][i],ko:p[4][i],word,wrong,rule:rule.join(' ')};
   });
   const picked=hard?lines:[lines[variant]];
   const sentence=picked.map(x=>x.text).join(' ');
   const label=mockSections[type][0];
   if(type===2){
     const marked=picked.map(x=>x.text.replace(x.word,'[ '+x.word+' ]')).join(' ');
     const answer=picked.map(x=>x.rule).join(' / ');
     const alternatives=['[22] 현재 정활용','동작의 출발점 -ból/-ből','[11] 미래형'];
     const options=[answer,...alternatives.map((rule,i)=>hard?i===0?lines[1].rule+' / '+lines[0].rule:i===1?rule+' / '+lines[1].rule:lines[0].rule+' / '+rule:rule)];
     q=makeQuestion(p,label,hu(marked)+(hard?' 표시된 두 형태를 순서대로 설명한 것은?':' 표시된 형태의 기능은?'),answer,options,sentence);
   }else if(type===3){
     const x=lines[variant];
     const tokens=sentence.split(' ');
     const idx=tokens.findIndex(t=>t.replace(/[.,!?]/g,'')===x.word);
     tokens[idx]=tokens[idx].replace(x.word,x.wrong);
     const options=tokens.map((t,i)=>(i+1)+'. '+t);
     q=makeErrorQuestion(Object.assign([...p.slice(0,2),tokens.join('|'),options[idx],sentence],{source:p.source}));
     q.options=options;
   }else{
     const blanks=picked.map(x=>x.word);
     const prompt=picked.map(x=>x.text.replace(x.word,'___')).join(' ');
     q={...makeQuestion(p,label,hu(prompt)+'<br><small>'+escape(picked.map(x=>x.ko).join(' '))+'</small>',blanks.join(' / '),[],sentence),blanks};
   }
 }
 return {...q,reading:id,readingTitle:p[2]};
}
function mockPlan(config,level){
 const sections=config.count/10;
 if(config.level==='workbook'){
   const total=level==='A1'?4:7;
   return shuffled(Array.from({length:sections},(_,i)=>Math.floor(total/sections)+Number(i<total%sections)));
 }
 if(config.level!=='all')return (sections===3?[7,7,6]:sections===4?[5,5,5,5]:[4,4,4,4,4]);
 return sections===3?[5,5,4]:sections===4?[5,5,4,4]:[4,4,4,4,4];
}
function mockUnit(p){
 if(isWorkbook(p))return p[0]+' 문법';
 if(p[0]==='A1')return p[1]<165?'7장':p[1]<191?'8장':'부록';
 return p[1]<16?'소개':p[1]<20?'관심사':p[1]<25?'가족':'외모';
}
function generateMockExam(config){
 if(config.level==='workbook')return workbookExam(config.difficulty==='hard');
 const workbook=config.level==='workbook', hard=config.difficulty==='hard';
 const levels=workbook||config.level==='all'?['A1','A2']:[config.level];
 const scenes=mockScenes(), usedScenes=new Set(), usedPrompts=new Set();
 const sections=Array.from({length:config.count/10},()=>[]);
 const storage='magyarok-distribution-v1/'+config.level+'/'+config.difficulty;
 let history={};
 try{history=JSON.parse(localStorage.getItem(storage))||{};}catch{}
 const count=k=>history[k]||0;
 const record=k=>history[k]=count(k)+1;
 for(const level of levels){
   const plan=mockPlan(config,level);
   const pool=passages.filter(p=>p[0]===level&&(!workbook||isWorkbook(p)));
   const unitSizes={},unitUses={},sceneUses={};
   for(const p of pool){
     const u=mockUnit(p);
     unitSizes[u]=(unitSizes[u]||0)+1;
     unitUses[u]=0;
   }
   const deck=[];
   while(pool.length&&deck.length<plan.reduce((a,b)=>a+b,0)){
     const score=p=>Number(unitUses[mockUnit(p)]>0)*10000+count(readingId(p))*100+(unitUses[mockUnit(p)]+0.5)/unitSizes[mockUnit(p)];
     const p=shuffled(pool).sort((a,b)=>score(a)-score(b))[0];
     pool.splice(pool.indexOf(p),1);
     deck.push(p);
     unitUses[mockUnit(p)]++;
     record(readingId(p));
   }
   const slots=shuffled(plan.flatMap((n,type)=>Array(n).fill(type)));
   for(const type of slots){
     const weight=p=>count(readingId(p)+'/'+type)+Number(history['last/'+readingId(p)]===type)*0.5;
     const p=shuffled(deck).sort((a,b)=>weight(a)-weight(b))[0];
     deck.splice(deck.indexOf(p),1);
     const id=readingId(p)+'/'+type;
     const variants=type<2&&!hard?[0,1,2]:[0,1];
     const choices=shuffled(variants).map(i=>({i,q:readingQuestion(p,type,hard,i)}));
     const cost=x=>Number(recentMock.has(x.q.prompt))*100+count(id+'/'+x.i)+Number(history['line/'+readingId(p)]===x.i)*0.5;
     const chosen=choices.filter(x=>!usedPrompts.has(x.q.prompt)).sort((a,b)=>cost(a)-cost(b))[0];
     if(!chosen)continue;
     history['line/'+readingId(p)]=chosen.i;history['last/'+readingId(p)]=type;record(id);record(id+'/'+chosen.i);
     usedPrompts.add(chosen.q.prompt);
     sections[type].push(chosen.q);
   }
   for(const [type,section] of sections.entries()){
     const size=10/levels.length;
     const available=shuffled(scenes.filter(s=>s.level===level&&!usedScenes.has(s))).map(s=>({
       s,q:generatedMockQuestion(s,type,workbook,hard),group:'scene/'+level+'/'+(workbook?s.workbook:s.main)
     }));
     while(section.filter(q=>q.level===level).length<size){
       const cost=x=>Number(recentMock.has(x.q.prompt))*1000+(sceneUses[x.group]||0)*100+count(x.group);
       const best=available.filter(x=>!usedPrompts.has(x.q.prompt)).reduce((a,b)=>!a||cost(b)<cost(a)?b:a,null);
       if(!best)return [];
       usedScenes.add(best.s);usedPrompts.add(best.q.prompt);
       sceneUses[best.group]=(sceneUses[best.group]||0)+1;
       record(best.group);
       section.push(best.q);
     }
   }
 }
 const questions=sections.flatMap(shuffled);
 recentMock=new Set(questions.map(q=>q.prompt));
 try{localStorage.setItem(storage,JSON.stringify(history));}catch{}
 try{sessionStorage.setItem(recentMockKey,JSON.stringify([...recentMock]));}catch{}
 return questions;
}

function poolFor(mode,config,draw=false) {
  if(mode==='exam') {
    const words=config.count==='all'||config.level==='core'?fullVocabularyPools[config.level]:config.level==='all'?uniqueBank:bank.filter(q=>q.level===config.level);
    return draw&&config.random?shuffled(words):words;
  }
  const workbook=config.level==='workbook';
  const sections=config.difficulty==='hard'?(workbook?hardWorkbookSections:hardMainSections):(workbook?workbookSections:mockSections);
  const levels=workbook||config.level==='all'?['A1','A2']:[config.level];
  return sections.flatMap(([,questions])=>{
    const selected=levels.flatMap(level=>{
      const candidates=questions.filter(q=>q.level===level);
      return (draw?shuffled(candidates):candidates).slice(0,10/levels.length);
    });
    return draw?shuffled(selected):selected;
  });
}
const examCounts = {exam:[10,20,30,'all'],mock:[30,40,50]};
const examCount = (config,available) => config.count==='all'?available:Math.min(config.count,available);
function selectedItems(route) {
  const s=settings[route];
  const query=s.query.trim().normalize('NFC').toLowerCase();
  const focus=route==="vocab" && s.focus!=="all";
  const rows=focus?focusNotes:data[route];
  return rows.filter(item=>(!focus||!s.focus||s.focus==="core"||focusOf(item).topic===s.focus) && (item.refs??[item]).some(entry=>(s.level==='all'||s.level===entry[0])
      && (s.page==='all'||itemPages(entry).some(page=>s.page===pageKey(entry,page)))
      && matchesSource(entry,s.source))
    && (!query||(focus&&focusOf(item).topic.includes(query))||item.flat().join(' ').normalize('NFC').toLowerCase().includes(query))
    && (s.status==='all'||s.status==='saved'&&progress[route][keyFor(item)]||s.status==='todo'&&!progress[route][keyFor(item)])
    && (!s.type||s.type==='all'||s.type===item[2]));
}
function current(route) {
  const items=selectedItems(route), s=settings[route];
  const item=items.find(entry=>keyFor(entry)===s.selected) ?? items[0];
  s.selected=item ? keyFor(item) : null;
  return {items,item,s};
}
function toolbar(route, withSearch = true) {
  const s=settings[route];
  const sourceItems=route==='vocab'&&s.focus!=='all'?focusNotes.filter(item=>!s.focus||s.focus==='core'||focusOf(item).topic===s.focus):data[route];
  const items=sourceItems.flatMap(item=>item.refs??[item]).filter(item=>(s.level==='all'||s.level===item[0])&&matchesSource(item,s.source));
  const sortedPages=(route==='vocab'||route==='reading'||route==='writing'?items.sort((a,b)=>a[0].localeCompare(b[0])||bookSource(a).localeCompare(bookSource(b))||a[1]-b[1]):items);
  const pages=[...new Map(sortedPages.flatMap(item=>itemPages(item).map(page=>[pageKey(item,page),[pageKey(item,page),(s.level==='all'?item[0]+' ':'')+(route==='vocab'||route==='reading'||route==='writing'?bookSource(item)+' ':'')+page+'쪽']]))).values()];
  const label=route==='grammar'?'저장한 문법':'학습 상태';
  return '<form class="panel toolbar" id="filter">'+
    (withSearch?'<input id="query" type="search" aria-label="내용 검색" placeholder="'+routes[route][0]+' · 내용 검색" value="'+escape(s.query)+'">':'')+
    (route==='vocab'?'<label>학습 범위 <select data-filter="focus">'+asOptions([['core','시험 핵심 전체'],...focusGroups.map(([name])=>[name,name]),['all','전체 어휘']],s.focus||'core')+'</select></label>':'')+
    '<label>교재 <select data-filter="level">'+asOptions(levelOptions,s.level)+'</select></label>'+
    (['grammar','reading','writing'].includes(route)?'<label>자료 <select data-filter="source">'+asOptions([['all','전체 자료'],['주교재','주교재'],['문법교재','문법교재']],s.source||'all')+'</select></label>':'')+
    (route==='grammar'?'':'<label>인쇄 쪽수 <select data-filter="page">'+asOptions([['all','전체 쪽수'],...pages],s.page)+'</select></label>')+
    (route==='vocab'||route==='grammar'?'<label>'+label+' <select data-filter="status">'+asOptions(route==='grammar'?[['all','전체'],['saved','저장함']]:[['all','전체'],['saved','암기함'],['todo','미암기']],s.status)+'</select></label>':'')+
    (route==='writing'?'<label>연습 유형 <select data-filter="type">'+asOptions([['all','전체'],...[...new Set(writing.map(x=>x[2]))].map(v=>[v,v])],s.type||'all')+'</select></label>':'')+
    (route==='reading'?tabs(['본문 읽기','번역 연습'],s.tab,'reading-tab')+button(bigText?'기본 글자 크기':'큰 글자로 보기','big'):'')+
    (withSearch?'<button class="primary" type="submit">'+icon('search')+' 찾기</button>':'')+'</form>';
}
function listPanel(route,items,item) {
  const title=route==='grammar'?'문법 목록':'단어 목록';
  return '<details class="panel block" open><summary>'+icon('list')+' '+title+' ('+items.length+')</summary><div class="list">'+items.map((entry,i)=>
    button('<span class="num">'+(i+1)+'</span><span>'+escape(route==='grammar'?personLabel(entry[2]):entry[2])+(route==='vocab'&&settings.vocab.focus!=='all'?'<small>'+escape(focusOf(entry).topic)+'</small>':'')+(route==='grammar'?'':'<small>'+escape((entry.refs??[entry]).filter(r=>settings[route].level==='all'||r[0]===settings[route].level).map(ref).join(' · '))+'</small>')+'</span>','pick',entry===item?'active':'','data-value="'+escape(keyFor(entry))+'" aria-pressed="'+(entry===item)+'"')).join('')+(items.length?'':row('검색 조건에 맞는 자료가 없습니다.'))+'</div></details>';
}
function pager(items,item,word) {
  const index=items.indexOf(item);
  return '<div class="actions">'+btn('이전 '+word,'prev',index<=0?'disabled':'')+btn('다음 '+word,'next',index>=items.length-1?'disabled':'')+'</div>';
}
function note(route) {
  const {items,item,s}=current(route);
  let inner=row(route==='vocab'&&s.focus!=='all'?'조건에 맞는 핵심 어휘가 없습니다. 학습 범위에서 전체 어휘를 선택해 보세요.':'목록에서 학습할 자료를 선택하세요.');
  if(item && route==='vocab') {
    inner='<div class="inset"><div class="word">'+button(icon('sound'),'speak','outline','aria-label="단어 듣기"')+'<h3>'+hu(item[2])+'</h3></div><dl class="fields">'+
      ['뜻','활용','예문'].map((label,i)=>item[i+3]?'<dt class="tag">'+label+'</dt><dd class="inset">'+(i?hu(item[i+3]):escape(item[3]))+'</dd>':'').join('')+
      '</dl><p class="metadata">'+escape(item.refs.map(ref).join(' · '))+'</p></div><div class="actions">'+btn(progress.vocab[keyFor(item)]?'✓ 암기함':'✓ 암기 표시','toggle-save')+btn('다음 단어','next',items.indexOf(item)===items.length-1?'disabled':'')+'</div>'+
      '<details class="panel block extra" '+(review?'open':'')+' id="flash"><summary>'+icon('book')+' 단어 카드로 복습하기</summary><div class="inset"><p>'+ (cardBack?escape(item[3]):hu(item[2]))+'</p>'+button(cardBack?'단어 다시 보기':'뜻 뒤집기','flip')+'</div>'+pager(items,item,'카드')+'</details>';
  }
  if(item && route==='grammar') {
    const sections=['<h3>핵심 규칙</h3>'+item[3].split(/\n+/).map(text=>row(text.trim())).join(''),'<h3>형태 정리</h3>'+renderForms(item),'<h3>예문</h3>'+(item===governmentNote||item===vowelRule?'<div style="max-height:60vh;overflow:auto" tabindex="0">'+item[5].split('|').map((s,i)=>row((i+1)+'. '+s)).join('')+'</div>':item[5].split('|').map(row).join(''))];
    inner=tabs(['설명','형태','예문'],s.tab,'grammar-tab')+'<div class="inset"><div class="grammar-panes">'+sections.map((section,i)=>
      '<div data-grammar-pane="'+i+'" '+(s.tab===i?'':'inert aria-hidden="true"')+'>'+section+'</div>').join('')+'</div>'+
      button(progress.grammar[keyFor(item)]?'✓ 저장함':'문법 저장','toggle-save')+'</div>'+pager(items,item,'문법');
  }
  return toolbar(route)+'<div class="columns notes">'+listPanel(route,items,item)+panel(icon('book')+' '+(route==='vocab'?'단어 자세히 보기':escape(personLabel(item?.[2]??'문법 자세히 보기'))),inner)+'</div>';
}
function readingScreen() {
  const {items,item,s}=current('reading');
  if(!item) return toolbar('reading')+panel('검색 결과',row('검색 조건에 맞는 본문이 없습니다.'));
  const lines = (arr,lang)=>'<ol class="reading-lines">'+arr.map((t,i)=>'<li class="row"><span class="num">'+(i+1)+'</span><span lang="'+lang+'">'+escape(t)+'</span></li>').join('')+'</ol>';
  const guide=['단어','어형','문장 구조'].map((x,i)=>'<div><h3>'+x+'</h3>'+row(item[5][i])+'</div>').join('');
  return toolbar('reading')+'<div class="stack">'+
    panel(escape(item[2]),'<div class="metadata">'+ref(item)+' · '+practiceTag+'</div><label>지문 선택 <select data-filter="readingPick" style="max-width:100%">'+asOptions(items.map(x=>[keyFor(x),x[2]]),keyFor(item))+'</select></label>')+
    '<div class="columns">'+panel('헝가리어 연습 지문','<div class="'+(bigText?'bigtext':'')+'">'+lines(item[3],'hu')+'</div>')+
    panel('한국어 해석',(s.tab===1?'<textarea id="translation" aria-label="내 번역" placeholder="먼저 직접 번역해 보세요.">'+escape(translationDrafts[keyFor(item)])+'</textarea>':'')+
    button(translation?'해석 숨기기':'해석 보기','translation','primary','aria-expanded="'+translation+'"')+
    (translation?'<div class="'+(bigText?'bigtext':'')+'">'+lines(item[4],'ko')+'</div>':row('헝가리어 지문을 먼저 읽어 보세요.')))+'</div>'+
    '<details class="panel block" open><summary>'+icon('list')+' 문장 살펴보기</summary><div class="home-grid">'+guide+'</div></details>'+panel('내용 확인',row(item[6])+'<details><summary>정답 보기</summary>'+row(item[7])+'</details>')+'</div>'+pager(items,item,'본문');
}
function writingScreen() {
  const {items,item}=current('writing');
  if(!item) return toolbar('writing')+panel('쓰기 연습',row('해당하는 연습이 없습니다.'));
  const draft=progress.drafts[keyFor(item)]??{text:'',checks:[],done:false};
  return toolbar('writing')+'<div class="columns writing">'+panel(icon('pen')+' 직접 번역하기',
    '<div class="row"><span class="tag">문제</span><strong>'+escape(item[3])+'</strong></div><p class="metadata">'+ref(item)+' · '+escape(item[2])+'</p>'+
    '<textarea id="draft" lang="'+item[7]+'" placeholder="'+(item[7]==='hu'?'헝가리어로 번역하세요.':'한국어로 번역하세요.')+'" aria-label="내 답안" rows="10">'+escape(draft.text)+'</textarea>'+
    '<p class="metadata count" id="count">'+[...draft.text].length+'자</p><div class="actions">'+button('임시 저장','draft-save')+btn('✓ 작성 완료','draft-done')+'</div><p class="metadata" id="draft-status">'+(draft.done?'작성 완료':draft.text?'이 브라우저에 임시 저장됨':'')+'</p>')+
    '<div class="stack">'+panel(icon('book')+' 표현 도움말',item[4].split('|').map(row).join(''))+
    '<details class="panel block" '+(showAnswer?'open':'')+' id="example"><summary>예시 답안</summary><p>'+escape(item[5])+'</p></details>'+
    panel(icon('check')+' 스스로 점검하기',item[6].split('|').map((x,i)=>'<label class="row"><input type="checkbox" data-check="'+i+'" '+(draft.checks.includes(i)?'checked':'')+'>'+escape(x)+'</label>').join(''))+'</div></div>'+pager(items,item,'문제');
}
function sourceScreen() {
  const matches=library.filter(item=>[...item.slice(1,3),...passages.filter(p=>item[0]===p[0].toLowerCase()+'-'+(p.source||'book')).map(p=>p[2]),...textbookReview.filter(r=>item[0]===r[0].toLowerCase()+'-'+r[2]).map(r=>r.slice(3,6).join(' '))].join(' ').toLowerCase().includes(sourceQuery.toLowerCase()));
  const cards=matches.map(item=>'<div class="row"><div><strong>'+escape(item[1])+'</strong><div class="metadata">'+escape(item[2])+'</div></div></div>').join('');
  return '<form class="panel toolbar" id="source-filter"><input id="source-query" type="search" aria-label="자료 검색" placeholder="교재·답지·학습 주제 검색" value="'+escape(sourceQuery)+'"><button class="primary">찾기</button></form>'+
    panel(icon('file')+' 교재와 답지', '<p>기기에 저장한 PDF를 선택해 열 수 있습니다.</p><button type="button" class="primary" id="open-local-pdf">내 PDF 열기</button><input class="sr" id="local-pdf" type="file" accept="application/pdf,.pdf" tabindex="-1" aria-label="PDF 선택"><p id="local-pdf-status" class="metadata" role="status"></p>'+ (cards || row('검색 결과가 없습니다.')));
}
function homeScreen() {
  const links=Object.entries(routes).filter(([k])=>k!=='home').map(([k,[title,glyph]])=>'<a class="button" href="#'+k+'">'+icon(glyph)+' '+title+'</a>').join('');
  const words=vocabNotes.filter(item=>progress.vocab[keyFor(item)]).length;
  const rules=Object.values(progress.grammar).filter(Boolean).length;
  const done=writing.filter(item=>progress.drafts[keyFor(item)]?.done).length;
  return '<div class="stack">'+panel('헝가리어 시험 대비','<p class="home-intro">A1+ 후반과 A2+ 1장의 헝가리어를 어휘, 문법, 독해와 쓰기로 복습하세요.</p><div class="home-grid">'+links+'</div>')+
    '<div class="columns">'+panel('시험 범위',row('A1 주교재 · 인쇄 154쪽부터 끝까지')+row('A1 문법교재 · 인쇄 94쪽부터 끝까지')+row('A2 주교재 · 인쇄 30쪽까지')+row('A2 문법교재 · 인쇄 22쪽까지'))+
    panel('내 학습 기록',row('핵심 어휘 '+focusNotes.filter(n=>progress.vocab[keyFor(n)]).length+' / '+focusNotes.length)+row('암기 단어 '+words+' / '+vocabNotes.length)+row('저장한 문법 '+rules+' / '+grammar.length)+row('완료한 쓰기 '+done+' / '+writing.length)+row('응시한 모의고사 '+progress.history.filter(h=>h.mode==='mock').length+'회')+row('이전 단어시험 기록 '+progress.history.filter(h=>h.mode==='exam').length+'회'))+'</div></div>';
}
function examHistory(mode) {
  const entries=progress.history.filter(h=>h.mode===mode || (mode==='mock'&&!h.mode));
  return entries.map(h=>row((h.mode?'':'이전 모의시험 · ')+h.date+' · '+h.level+(mode==='mock'?' · '+(difficultyLabels[h.difficulty]??difficultyLabels.normal):'')+' · '+h.total+'문항 · '+(h.written?'주관식 ':mode==='mock'?'자동 채점 ':'객관식 ')+h.correct+'/'+h.scored+(h.manual?' · '+(h.written?'자기 점검 ':'서술형 ')+h.manual+'문항':''))).join('')
    || '<p class="exam-empty">아직 응시한 시험이 없어요.</p>';
}
function examSettings() {
  const mode=screen;
  const mock=mode==='mock';
  const {config,tab}=examStates[mode];
  const eligible=mock&&config.level==='workbook'?Array(50):poolFor(mode,config);
  const preview=eligible[0];
  const workbook=mock&&config.level==='workbook';
  const counts=workbook?[50]:examCounts[mode];
  const count=examCount(config,eligible.length);
  const presetLimit=mock?eligible.length:poolFor(mode,{...config,count:10}).length;
  const scopeOptions=[['all','A1 154쪽~끝 · A2 ~30쪽'],...levelOptions.slice(1)];
  if(!mock) scopeOptions[0][1]='A1·A2 주교재 및 문법교재';
  if(!mock) scopeOptions.push(['core','어휘 노트 · 시험 핵심 '+focusNotes.length+'개']);
  if(mock) scopeOptions[0][1]='A1·A2 전체 · 주교재 및 문법교재';
  if(mock) scopeOptions.push(['workbook',workbookMockLabel]);
  const setup='<div class="'+(mock?'mock-form':'inset')+'">'+
    '<div class="setting-row"><label class="tag" for="exam-level">출제 범위</label><select id="exam-level" data-exam="level">'+asOptions(scopeOptions,config.level)+'</select></div>'+
    (mock?'<div class="setting-row"><label class="tag" for="exam-difficulty">난이도</label><select id="exam-difficulty" data-exam="difficulty">'+asOptions(Object.entries(difficultyLabels),config.difficulty)+'</select></div>':'')+
    '<div class="setting-row"><span class="tag">문항 수</span><div class="choices exam-counts'+(mock?'':' vocab-counts')+'">'+counts.map(x=>'<label><input type="radio" name="number" data-exam="count" value="'+x+'" '+(config.count===x?'checked':'')+((x==='all'?!fullVocabularyPools[config.level]?.length:x>presetLimit)?' disabled':'')+'><span>'+(x==='all'?'전체':x+'문항')+'</span></label>').join('')+'</div></div>'+
    '<div class="setting-row"><label class="tag" for="exam-minutes">제한 시간</label><select id="exam-minutes" data-exam="minutes">'+asOptions([[0,'제한 없음'],[10,'10분'],[20,'20분'],[30,'30분'],[45,'45분'],[60,'60분']],config.minutes)+'</select></div>'+
    (mock?'':'<div class="setting-row"><span class="tag">문제 순서</span><label class="choices switch"><input type="checkbox" role="switch" data-exam="random" '+(config.random?'checked':'')+'><span>무작위 출제</span></label></div>')+'</div>';
  const summary='<section class="panel block exam-start"><div><strong class="tag">선택한 설정</strong> <span class="exam-summary">'+(mock?difficultyLabels[config.difficulty]+' · ':'')+count+'문항 · '+(config.minutes?config.minutes+'분':'제한 없음')+(mock?'':' · '+(config.random?'무작위 출제':'기본 순서'))+'</span></div>'+btn('시험 시작','start',count?'':'disabled')+'</section>';
  if(mock) {
    const tabBar='<div class="mock-tabs" aria-label="모의고사 보기">'+[0,1].map(i=>button(i?'시험 기록':'시험 준비','exam-tab','','data-value="'+i+'" aria-pressed="'+(i===tab)+'"')).join('')+'</div>';
    const history=panel(icon('file')+' '+(tab===1?'시험 기록':'최근 시험 기록'),examHistory(mode),'mock-history');
    return tabBar+'<div class="stack">'+(tab===1?history:panel(icon('settings')+' 시험 설정',setup,'mock-settings')+summary+panel('문항 구성',workbook?workbookParts.map((label,i)=>row((10*i+1)+'~'+(10*i+10)+'번 · '+label)).join('')+row('1·2파트 자동 채점 · 3~5파트 예시 답안으로 자기 점검'):row('서로 다른 지문 '+(config.level==='all'?({30:28,40:36,50:40})[count]:config.level==='workbook'?11:20)+'개와 무작위 조합 문장을 출제합니다.')+mockSections.slice(0,count/10).map(([label],i)=>row((i*10+1)+'~'+((i+1)*10)+'번 · '+label)).join(''),'mock-outline')+history)+'</div>';
  }
  const sample=preview?'<div class="inset"><p>'+preview.prompt+'</p><p class="metadata">한국어 뜻을 직접 입력하세요. 등록된 동의어도 정답으로 인정됩니다.</p></div>':row('출제할 어휘가 없습니다.');
  const fullNote=config.count==='all'&&config.level==='core'?row('핵심 어휘 '+focusNotes.length+'개를 한 번씩 출제합니다.'):config.count==='all'?'<p>전체는 선택한 레벨의 교재 어휘를 기본형 기준으로 한 번씩 출제합니다. 검토용 뜻이 붙은 문항은 답을 적고 제출 후 직접 확인할 수 있습니다.</p>':'';
  return '<div class="stack"><div class="columns">'+panel(icon('settings')+' 시험 설정',setup+fullNote)+panel(icon('book')+' 시험 미리보기',sample)+'</div>'+summary+panel(icon('file')+' 최근 시험 기록',examHistory(mode))+'</div>';
}
function examScreen() {
  const {attempt:exam,result}=examStates[screen];
  if(result) {
    const feedback=result.questions.map((q,i)=>{
      const response=result.answers[i]??'';
      const correct=isExamAnswerCorrect(q,response);
      const answered=Array.isArray(response)?response.some(value=>value.trim()):Boolean(response.trim());
      const displayed=Array.isArray(response)?response.map(value=>value.trim()||'미응답').join(' / '):response;
      if(q.bases)return '<li class="inset"><span class="tag">'+(correct?'정답':answered?'오답':'미응답')+'</span> '+q.prompt+workbookTable(q,response,true)+'<small>'+escape(ref(Object.assign([q.level,q.page],{source:q.source})))+'</small></li>';
      const status=q.answer===null?'자기 점검':correct?'정답':answered?'오답':'미응답';
      return '<li class="inset '+(q.answer===null?'':correct?'correct':'wrong')+'"><span class="tag">'+status+'</span><p>'+q.prompt+'</p>'+
        '<p><strong>내 답:</strong> '+escape(answered?displayed:'미응답')+'</p>'+
        '<p><strong>'+(q.answer===null?(screen==='exam'?'참고 뜻':'예시 답안'):'정답')+':</strong> '+escape(q.answer??q.example)+'</p>'+
        (q.accepted?.length>1?'<p class="metadata">인정 답안 · '+escape(q.accepted.slice(1).join(' · '))+'</p>':'')+
        (q.answer!==null&&q.example?'<p class="metadata">'+escape(q.example)+'</p>':'')+'<div class="metadata">'+escape(ref(Object.assign([q.level,q.page],{source:q.source})))+(q.readingTitle?' · '+escape(q.readingTitle):'')+'</div></li>';
    }).join('');
    return '<div class="stack">'+panel('시험 결과','<strong>'+(screen==='exam'?'주관식 ':'자동 채점 ')+result.correct+' / '+result.scored+'</strong>'+(result.manual?'<p>'+(screen==='exam'?'자기 점검 ':'서술형 ')+result.manual+'문항은 아래 참고 답안과 비교해 보세요.</p>':'<p>아래에서 문항별 정답을 확인할 수 있습니다.</p>')+btn('시험 설정으로','reset-exam'))+
    '<ol class="stack">'+feedback+'</ol></div>';
  }
  if(!exam) return examSettings();
  const q=exam.questions[exam.index];
  const response=exam.answers[exam.index];
  const blankFields=q.bases?workbookTable(q,response):q.blanks?.map((_,i)=>'<label class="row"><span>'+(q.valid?'지배격':q.blanks.length===1?'빈칸':(i+1)+'번 빈칸')+
    '</span><input type="text" lang="hu" data-exam-blank autocomplete="off" spellcheck="false" value="'+escape(response?.[i])+'"></label>').join('');
  return panel('문제 '+(exam.index+1)+' / '+exam.questions.length,'<p class="metadata">'+escape(q.type)+' · '+q.level+(screen==='mock'?' · '+difficultyLabels[exam.difficulty]:'')+' · <strong id="timer">'+timeLeft(exam)+'</strong></p>'+
  '<p class="bigtext">'+q.prompt+'</p>'+
  (blankFields??(q.options.length?q.options.map((o,i)=>'<label class="row option"><input type="radio" name="answer" value="'+escape(o)+'" '+(exam.answers[exam.index]===o?'checked':'')+'><span class="num">'+String.fromCharCode(65+i)+'</span>'+escape(o)+'</label>').join(''):
  '<textarea id="exam-answer" lang="'+(q.target||(q.type==='한→헝 문장번역'?'hu':'ko'))+'" aria-label="서술형 답안" placeholder="'+(q.target==='hu'?'헝가리어 문장을 작성하세요.':q.target==='ko'?'한국어로 옮겨 쓰세요.':screen==='exam'?'한국어 뜻을 적으세요.':'번역을 작성하세요.')+'">'+escape(response)+'</textarea>'))+
  '<div class="actions">'+button('이전 문제','exam-prev','',exam.index===0?'disabled':'')+btn('다음 문제','exam-next','aria-keyshortcuts="Control+Enter" title="Ctrl+Enter"'+(exam.index===exam.questions.length-1?' disabled':''))+btn('제출','submit-exam')+'</div>');
}
function timeLeft(exam) {
  if(!exam?.deadline) return '제한 없음';
  const seconds=Math.max(0,Math.ceil((exam.deadline-Date.now())/1000));
  return [Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':');
}
const deck={page:0,size:12,backs:new Set(),order:null};
function deckItems(){
 const items=selectedItems('vocab');
 if(deck.order)items.sort((a,b)=>deck.order.get(keyFor(a))-deck.order.get(keyFor(b)));
 return items;
}
function resetDeck(){
 deck.page=0;
 deck.backs.clear();
}
function cardScreen(){
 const items=deckItems(),count=items.length;
 const pages=Math.ceil(count/deck.size);
 deck.page=Math.max(0,Math.min(deck.page,pages-1));
 const start=deck.page*deck.size;
 const shown=items.slice(start,start+deck.size);
 const controls=toolbar('vocab').replace('어휘 노트 ·','단어카드 ·');
 if(!count)return controls+panel('단어카드',row('조건에 맞는 단어가 없습니다.')+button('필터 초기화','deck-reset'));
 const allBack=shown.every(x=>deck.backs.has(keyFor(x)));
 const cards=shown.map((item,i)=>{
  const id=keyFor(item),back=deck.backs.has(id),saved=!!progress.vocab[id];
  const attr='data-value="'+escape(id)+'"';
  return '<article class="panel study-card'+(back?' turned':'')+'">'+
   '<header><small>'+(start+i+1)+' · '+escape(focusOf(item)?.topic||ref(item.refs[0]))+'</small>'+
   button(saved?'✓ 암기함':'암기 표시','deck-save','',attr+' aria-pressed="'+saved+'"')+'</header>'+
   button('<strong lang="'+(back?'ko':'hu')+'">'+escape(back?item[3]:item[2])+'</strong><small>'+(back?'단어 보기':'뜻 보기')+'</small>','deck-flip','card-face',attr+' aria-pressed="'+back+'"')+
   '<footer>'+button(icon('sound'),'deck-speak','',attr+' aria-label="단어 듣기"')+
   '<a href="#vocab" data-action="deck-note" '+attr+'>어휘 노트 ↗</a></footer></article>';
 }).join('');
 const pager='<div class="actions deck-nav">'+button('이전','deck-prev','',deck.page?'':'disabled')+
 '<label>페이지 <select data-deck-page>'+asOptions(Array.from({length:pages},(_,i)=>[i,i+1]),deck.page)+'</select> / '+pages+'</label>'+
 button('다음','deck-next','primary',deck.page+1<pages?'':'disabled')+'</div>';
 return controls+'<div class="deck-bar"><strong>'+(start+1)+'–'+(start+shown.length)+' / '+count+'개</strong>'+
 button(allBack?'이 페이지 단어 보기':'이 페이지 뜻 보기','deck-all')+button(deck.order?'기본 순서':'섞기','deck-shuffle')+pager+'</div>'+
 '<div class="study-grid">'+cards+'</div>'+pager;
}
function deckAction(action,id){
 const items=deckItems(),item=items.find(x=>keyFor(x)===id);
 if(action==='deck-note'){settings.vocab.selected=id;cardBack=false;return;}
 if(action==='deck-speak'){if(item)speak(item[2]);return;}
 if(action==='deck-save'&&item){progress.vocab[id]=!progress.vocab[id];save();}
 if(action==='deck-flip')deck.backs.has(id)?deck.backs.delete(id):deck.backs.add(id);
 if(action==='deck-all'){
   const ids=items.slice(deck.page*deck.size,(deck.page+1)*deck.size).map(keyFor);
   const hide=ids.every(key=>deck.backs.has(key));
   for(const key of ids)hide?deck.backs.delete(key):deck.backs.add(key);
 }
 if(action==='deck-shuffle'){
   deck.order=deck.order?null:new Map(shuffled(vocabNotes).map((n,i)=>[keyFor(n),i]));
   resetDeck();
 }
 if(action==='deck-reset'){
   Object.assign(settings.vocab,{query:'',level:'all',page:'all',status:'all',focus:'core',selected:null});
   resetDeck();
 }
 if(action==='deck-prev'||action==='deck-next'){
   deck.page+=action==='deck-next'?1:-1;
   deck.backs.clear();
 }
 render();
 if(action==='deck-prev'||action==='deck-next')root.querySelector('.deck-bar')?.scrollIntoView({block:'nearest'});
 if(id)Array.from(root.querySelectorAll('[data-action="'+action+'"]')).find(el=>el.dataset.value===id)?.focus({preventScroll:true});
}

function render() {
  const [title,glyph]=routes[screen];
  document.body.classList.toggle('mock-mode',screen==='mock');
  nav.innerHTML=Object.entries(routes).filter(([k])=>k!=='sources').map(([k,[name,ic]])=>'<a href="#'+k+'" '+(screen===k?'class="active" aria-current="page"':'')+'>'+icon(ic)+' '+name+'</a>').join('');
  document.querySelector('#crumb').textContent=title;
  const markup={home:homeScreen,vocab:()=>note('vocab'),grammar:()=>note('grammar'),reading:readingScreen,writing:writingScreen,exam:cardScreen,mock:examScreen,sources:sourceScreen}[screen]();
  const shownRange=screen==='mock'&&examStates.mock.config.level==='workbook'?workbookMockLabel:rangeText;
  root.innerHTML='<div class="page-title"><h1>'+icon(glyph)+' '+title+'</h1>'+(screen==='grammar'?'':'<span class="scope"><b>범위</b>'+shownRange+'</span>')+'</div>'+markup;
}
function route() {
  const routeId=location.hash.slice(1);
  screen=Object.hasOwn(routes,routeId)?routeId:'home';
  menu.setAttribute('aria-expanded','false');
  nav.classList.remove('open');
  render();
  window.scrollTo(0,0);
}
function preserveDraft() {
  const area=document.querySelector('#draft'), item=current('writing').item;
  if(!area||!item) return;
  const key=keyFor(item);
  const old=progress.drafts[key];
  const checks=[...root.querySelectorAll('[data-check]:checked')].map(x=>Number(x.dataset.check));
  progress.drafts[key]={text:area.value,checks,done:!!old?.done&&old.text===area.value};
  save();
}
function captureExam() {
  const exam=examStates[screen]?.attempt;
  if(!exam) return;
  if(exam.questions[exam.index].blanks) {
    exam.answers[exam.index]=Array.from(root.querySelectorAll('[data-exam-blank]'),input=>input.value);
    return;
  }
  const input=root.querySelector('#exam-answer, input[name="answer"]:checked');
  if(input) exam.answers[exam.index]=input.value;
}
function moveExamQuestion(direction,focusAnswer=false) {
  const exam=examStates[screen]?.attempt;
  if(!exam) return;
  const nextIndex=exam.index+direction;
  if(nextIndex<0||nextIndex>=exam.questions.length) return;
  captureExam();
  exam.index=nextIndex;
  render();
  if(focusAnswer) root.querySelector('#exam-answer, [data-exam-blank], input[name="answer"]')?.focus();
}
function markExam(mode=screen) {
  const state=examStates[mode];
  const exam=state?.attempt;
  if(!exam) return;
  if(screen===mode) captureExam();
  clearInterval(exam.timer);
  const {questions,answers}=exam;
  const scored=questions.filter(q=>q.answer!==null).length;
  const correct=questions.reduce((n,q,i)=>n+Number(isExamAnswerCorrect(q,answers[i])),0);
  state.result={questions,answers,correct,scored,manual:questions.length-scored};
  const scope=state.config.level;
  progress.history.unshift({mode,date:new Intl.DateTimeFormat('ko-KR').format(new Date()),level:scope==='workbook'?workbookMockLabel:scope==='core'?'시험 핵심':scope==='all'?'A1·A2':scope,difficulty:exam.difficulty,written:mode==='exam',total:questions.length,correct,scored,manual:state.result.manual});
  save();
  state.attempt=null;
  if(screen===mode) {render();window.scrollTo(0,0);}
}
function beginExam() {
  const mode=screen;
  const state=examStates[mode], config=state.config;
  const pool=mode==='mock'?generateMockExam(config):poolFor(mode,config,true);
  const chosen=mode==='mock'&&config.level==='workbook'?pool:pool.slice(0,examCount(config,pool.length));
  if(!chosen.length) return;
  const questions=mode==='mock'?chosen.map(q=>q.type==='틀린 곳 찾기'?q:{...q,options:shuffled(q.options)}):chosen;
  const exam={questions,index:0,answers:[],difficulty:config.difficulty,deadline:config.minutes?Date.now()+config.minutes*60000:0};
  state.attempt=exam;
  if(exam.deadline) exam.timer=setInterval(()=>{
    if(Date.now()>=exam.deadline){markExam(mode);return;}
    const display=screen===mode?document.querySelector('#timer'):null;
    if(display) display.textContent=timeLeft(exam);
  },250);
  render();
}
function speak(message) {
  if(!('speechSynthesis' in window)) {announce('이 브라우저는 음성 재생을 지원하지 않습니다.');return;}
  const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith('hu'));
  if(!voice) {alert('헝가리어 음성을 사용할 수 없습니다. 기기 또는 브라우저의 음성 설정에서 헝가리어를 확인하세요.');return;}
  speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(message);
  utterance.voice=voice; utterance.lang='hu-HU'; utterance.rate=.87;
  speechSynthesis.speak(utterance);
}
menu.addEventListener('click',()=>{
  const open=menu.getAttribute('aria-expanded')==='true';
  menu.setAttribute('aria-expanded',String(!open));
  nav.classList.toggle('open',!open);
});
window.addEventListener('hashchange',route);
window.addEventListener('keydown',e=>{
  if(screen==='exam'&&e.key==='Enter'&&e.ctrlKey&&!e.isComposing&&!e.repeat){e.preventDefault();root.querySelector('[data-action=deck-next]:not(:disabled)')?.click();return;}
  if(e.key!=='Enter'||!e.ctrlKey||e.altKey||e.shiftKey||e.metaKey||e.isComposing||e.keyCode===229||e.defaultPrevented
    ||!examStates[screen]?.attempt) return;
  e.preventDefault();
  if(!e.repeat) moveExamQuestion(1,true);
});
root.addEventListener('submit',e=>{
  e.preventDefault();
  if(e.target.id==='filter') {translation=false;showAnswer=false;cardBack=false;if(screen==='exam'||screen==='vocab')resetDeck();const s=settings[screen==='exam'?'vocab':screen];s.query=document.querySelector('#query')?.value??'';s.selected=null;}
  if(e.target.id==='source-filter') sourceQuery=document.querySelector('#source-query').value;
  render();
});
root.addEventListener('input',e=>{
  const t=e.target;
  if(t.id==='draft') {document.querySelector('#count').textContent=[...t.value].length+'자';preserveDraft();}
  if(t.id==='translation') translationDrafts[keyFor(current('reading').item)]=t.value;
  if(t.id==='exam-answer'||t.hasAttribute('data-exam-blank')) captureExam();
});
root.addEventListener('change',e=>{
  const t=e.target;
  if(t.id==='vowel-verb'){
    vowelIndex=Number(t.value);
    t.closest('[data-grammar-pane]').innerHTML='<h3>형태 정리</h3>'+vowelForms();
    root.querySelector('#vowel-verb').focus({preventScroll:true});return;
  }
  if(t.hasAttribute('data-deck-page')){deck.page=Number(t.value);deck.backs.clear();render();root.querySelector('.deck-bar')?.scrollIntoView({block:'nearest'});return;}
  const filter=t.dataset.filter;
  if(filter) {
    if(screen==='writing') preserveDraft();
    if(screen==='exam'||screen==='vocab')resetDeck();const s=settings[screen==='exam'?'vocab':screen];
    if(filter==='readingPick'){s.selected=t.value;translation=false;render();return;}
    s[filter]=t.value; s.selected=null; s.query=document.querySelector('#query')?.value??s.query;
    if(filter==='focus') s.page='all';
    if(filter==='level'||filter==='source') s.page='all';
    translation=false; showAnswer=false; cardBack=false; render(); return;
  }
  if(t.id==='source-page') {sourcePage=Number(t.value);render();return;}
  if(t.hasAttribute('data-check')) {preserveDraft();return;}
  if(t.name==='answer') {captureExam();return;}
  if(t.dataset.exam) {
    const prop=t.dataset.exam;
    const {config}=examStates[screen];
    config[prop]=prop==='random'?t.checked:prop==='level'||prop==='difficulty'||t.value==='all'?t.value:Number(t.value);
    if(prop==='level') {
      if(screen==='mock'&&config.level==='workbook'){config.previousCount=config.count;config.count=50;}
      else if(config.previousCount){config.count=config.previousCount;delete config.previousCount;}
      const available=poolFor(screen,config).length;
      const sizes=examCounts[screen];
      if(config.count>available) config.count=sizes.filter(size=>size<=available).at(-1)??sizes[0];
    }
    render();
  }
});
root.addEventListener('toggle',e=>{
  if(e.target.id==='flash') review=e.target.open;
  if(e.target.id==='example') showAnswer=e.target.open;
},true);
root.addEventListener('click',e=>{
  const control=e.target.closest('[data-action]');
  if(!control) return;
  const a=control.dataset.action, value=control.dataset.value;
  if(screen==='exam'&&a.startsWith('deck-')){deckAction(a,value);return;}
  const info=data[screen]?current(screen):null;
  if(a==='source') {openedSource=value;sourcePage=Number(control.dataset.page);render();document.querySelector('.source-view')?.scrollIntoView({block:'start'});return;}
  if(a==='start') {beginExam();return;}
  if(a==='exam-tab') {examStates[screen].tab=Number(value);render();return;}
  if(a==='reset-exam') {examStates[screen].result=null;render();window.scrollTo(0,0);return;}
  if(a==='submit-exam') {markExam();return;}
  if(a==='exam-prev'||a==='exam-next') {moveExamQuestion(a==='exam-prev'?-1:1);return;}
  if(!info?.item) return;
  const {item,items,s}=info;
  if(a==='speak'){speak(item[2]);return;}
  if(a==='toggle-save'){
    const key=keyFor(item);progress[screen][key]=!progress[screen][key];save();
  }
  if(a==='pick'||a==='prev'||a==='next') {
    if(screen==='writing') preserveDraft();
    const target=a==='pick'?items.find(x=>keyFor(x)===value):items[items.indexOf(item)+(a==='next'?1:-1)];
    if(!target) return;
    s.selected=keyFor(target);s.tab=screen==='reading'?s.tab:0;
    translation=false;showAnswer=false;cardBack=false;
  }
  if(a==='grammar-tab') {
    s.tab=Number(value);
    for(const tab of root.querySelectorAll('[data-action="grammar-tab"]')) tab.setAttribute('aria-pressed',String(tab===control));
    for(const pane of root.querySelectorAll('[data-grammar-pane]')) {
      const inactive=Number(pane.dataset.grammarPane)!==s.tab;
      pane.inert=inactive;
      pane.setAttribute('aria-hidden',String(inactive));
    }
    return;
  }
  if(a==='reading-tab') {s.tab=Number(value);translation=false;}
  if(a==='translation') translation=!translation;
  if(a==='big') {
    bigText=!bigText;
  }
  if(a==='flip'){review=true;cardBack=!cardBack;}
  if(a==='draft-save'||a==='draft-done') {
    const key=keyFor(item);
    preserveDraft();
    const draft=progress.drafts[key];
    if(a==='draft-done'&&!draft.text.trim()) {document.querySelector('#draft-status').textContent='완료하려면 답안을 먼저 작성하세요.';document.querySelector('#draft').focus();return;}
    if(a==='draft-done') draft.done=true;
    const saved=save();
    document.querySelector('#draft-status').textContent=saved?(a==='draft-done'?'작성 완료':'이 브라우저에 임시 저장됨'):'이 브라우저에서 저장하지 못했습니다.';
    return;
  }
  const noteList=screen==='grammar'||screen==='vocab'?root.querySelector('details:has(.list)'):null;
  if(noteList) {
    const {scrollY}=window, {scrollTop}=noteList.querySelector('.list');
    const wasOpen=noteList.open, wasFocused=document.activeElement===control;
    render();
    const newList=root.querySelector('details:has(.list)');
    newList.open=wasOpen;
    newList.querySelector('.list').scrollTop=scrollTop;
    if(wasFocused) {
      const replacement=[...root.querySelectorAll('[data-action]')].find(el=>el.dataset.action===a&&el.dataset.value===value);
      replacement?.focus({preventScroll:true});
    }
    window.scrollTo(0,scrollY);
    return;
  }
  render();
});
route();




let localPdfUrl;
root.addEventListener('click',event=>{
  if(event.target.closest('#open-local-pdf')) root.querySelector('#local-pdf').click();
});
root.addEventListener('change',event=>{
  if(event.target.id!=='local-pdf') return;
  const file=event.target.files[0];
  if(!file) return;
  const status=root.querySelector('#local-pdf-status');
  if(file.type!=='application/pdf' && !/\.pdf$/i.test(file.name)) {
    status.textContent='PDF 파일을 선택하세요.';
    return;
  }
  if(localPdfUrl) URL.revokeObjectURL(localPdfUrl);
  localPdfUrl=URL.createObjectURL(file);
  const documentLink=document.createElement('a');
  documentLink.className='button';
  documentLink.href=localPdfUrl;
  documentLink.target='_blank';
  documentLink.rel='noopener';
  documentLink.textContent=file.name+' 열기';
  status.replaceChildren(documentLink);
});
