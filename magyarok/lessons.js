// Adapted practice texts. The reference identifies the pattern, not a verbatim quotation.
const practiceTexts = [
['A1',154,'어떤 책을 읽나요?',
'Egy japán könyvet olvasok.|Ezt a könyvet már jól ismerem.|A barátom is olvassa, de nem érti az utolsó mondatot.',
'나는 일본어 책 한 권을 읽고 있다.|이 책은 이미 잘 안다.|내 친구도 이 책을 읽지만 마지막 문장을 이해하지 못한다.',
'utolsó · 마지막|ezt a könyvet · 지시사와 명사 모두 목적격|불특정 könyvet에는 olvasok, 특정된 책에는 olvassa','친구가 이해하지 못하는 부분은?','마지막 문장'],
['A1',161,'언어 공부에 대한 의견',
'Szerintem az olvasás sokat segít a nyelvtanulásban.|A barátnőm inkább zenét hallgat.|Nem vagyok benne biztos, hogy ez nekem is segít.',
'내 생각에는 독서가 어학 공부에 큰 도움이 된다.|내 친구는 음악 듣기를 더 좋아한다.|이 방법이 나에게도 도움이 될지는 확신이 없다.',
'inkább · 오히려, 더 선호하여|tanulásban · 학습에서|biztos vagyok benne, hogy … · ~라고 확신하다','친구가 더 좋아하는 학습 방법은?','음악 듣기'],
['A1',164,'직업의 장단점',
'Az édesanyám egy céget vezet.|Sokat keres, de kevés szabadnapot kap.|Ha beteg, a cégnél megáll az élet.',
'어머니는 회사를 경영하신다.|수입은 많지만 쉬는 날이 적다.|어머니가 아프시면 회사 일이 마비된다.',
'szabadnap · 쉬는 날|céget · cég의 목적격|ha로 조건을 먼저 제시한다','직업의 단점은?','쉬는 날이 적다.'],
['A1',170,'지금은 어떤 동물을 키울까?',
'Gyerekkoromban két teknősöm volt.|Most nincs háziállatom, mert kicsi a lakásom.|Jövőre talán lesz egy kiskutyám.',
'어릴 때 거북이 두 마리를 키웠다.|지금은 집이 작아서 반려동물이 없다.|내년에는 강아지가 한 마리 생길지도 모른다.',
'teknős · 거북이|két teknősöm · 수사 뒤 단수|volt, nincs, lesz로 소유의 시제를 구분한다','지금 동물을 키우지 않는 이유는?','집이 작아서'],
['A1',180,'거실의 색과 가구',
'A nappaliban egy bordó kanapé van.|A kanapé előtt egy dohányzóasztal áll.|A komód fölött egy kép van, és a fal mellett egy fotel áll.',
'거실에는 와인색 소파가 있다.|소파 앞에는 커피 테이블이 놓여 있다.|서랍장 위에는 그림이 있고 벽 옆에는 안락의자가 있다.',
'bordó · 와인색의|nappaliban · 거실 안에|기준 명사 뒤에 előtt, fölött, mellett를 붙인다','그림 아래에 있는 가구는?','서랍장'],
['A1',185,'방을 정리하는 순서',
'Először kiviszem a bögréket a konyhába.|A piszkos zoknit beteszem a mosógépbe.|Végül kidobom a pizzásdobozt.',
'먼저 머그잔들을 부엌으로 가져간다.|더러운 양말을 세탁기에 넣는다.|마지막으로 피자 상자를 버린다.',
'végül · 마지막으로|bögréket · 복수 목적격|ki-는 밖으로, be-는 안으로 향하는 동작이다','세탁기에 무엇을 넣나요?','더러운 양말'],
['A1',187,'주방에서 보내는 시간',
'Nálunk a konyha a lakás központja.|Apa itt olvas újságot, én pedig itt írom a leckét.|Vacsora után együtt mosogatunk.',
'우리 집에서는 주방이 집의 중심이다.|아빠는 여기서 신문을 읽고 나는 여기서 숙제를 한다.|저녁 식사 후에는 함께 설거지한다.',
'központ · 중심|központja · 그 중심|itt를 동사 바로 앞에 두어 장소를 강조한다','저녁 식사 후 함께 하는 일은?','설거지'],
['A1',198,'약속 장소로 가는 길',
'A barátomra várok a téren.|Telefonálok neki, mert már késő van.|Azt mondja, hogy még a villamoson ül.',
'광장에서 친구를 기다리고 있다.|이미 늦어서 친구에게 전화한다.|친구는 아직 전차에 타고 있다고 말한다.',
'villamos · 전차|barátomra · 내 친구를 기다리는 대상|vár는 -ra/-re, telefonál은 -nak/-nek와 쓴다','친구는 지금 어디에 있나요?','전차 안'],
['A1',203,'약국 길 안내',
'Elnézést, van itt a közelben gyógyszertár?|Igen, itt balra fordul, és egyenesen megy a térig.|A gyógyszertár a posta mellett van.',
'실례합니다. 이 근처에 약국이 있나요?|네, 여기서 왼쪽으로 돌아 광장까지 쭉 가세요.|약국은 우체국 옆에 있어요.',
'egyenesen · 똑바로|térig · 광장까지|길 안내에서는 존칭 현재형으로 방향을 알려 줄 수 있다','약국 옆 건물은?','우체국'],
['A1',204,'옷 가게에서',
'Egy fekete nadrágot szeretnék venni.|Ez a nadrág nagyon tetszik, de túl kicsi.|Van nagyobb méretben is?',
'검은 바지를 하나 사고 싶어요.|이 바지가 아주 마음에 들지만 너무 작아요.|더 큰 사이즈도 있나요?',
'méret · 크기|nagyobb · 더 큰|szeretnék 뒤에 동사원형을 붙여 희망을 나타낸다','어떤 크기를 찾나요?','더 큰 사이즈'],
['A1',96,'아버지의 형제',
'Az édesapámnak van egy öccse.|A nagybátyám ritkán lát minket.|Mi viszont minden héten felhívjuk őt.',
'아버지에게는 남동생이 한 명 있다.|삼촌은 우리를 드물게 만난다.|하지만 우리는 매주 삼촌에게 전화한다.',
'viszont · 반면에|öcs → öccse · 그의 남동생|minket은 부정활용, őt는 정활용과 결합한다','누가 매주 전화하나요?','우리가 삼촌에게 전화한다.','workbook'],
['A1',101,'일요일에 한 일',
'Vasárnap későn keltem fel.|Ebédet főztem a családomnak.|A vacsorát már a bátyám készítette.',
'일요일에는 늦게 일어났다.|가족을 위해 점심을 요리했다.|저녁은 형이 준비했다.',
'későn · 늦게|főztem · 내가 요리했다|későn이 강조되면 fel은 활용 동사 뒤로 간다','점심은 누구를 위해 만들었나요?','가족','workbook'],
['A1',104,'새해 전날의 손님',
'December harmincegyedikén Juliék nálunk lesznek.|Délután felhívlak, és elmondom a címet.|Este nyolckor várunk benneteket.',
'12월 31일에 율리 일행이 우리 집에 올 예정이다.|오후에 너에게 전화해서 주소를 알려 줄게.|저녁 여덟 시에 너희를 기다릴게.',
'cím · 주소|Juliék · 율리와 그 일행|felhívlak의 주어는 나, várunk의 주어는 우리다','몇 시에 오길 바라나요?','저녁 8시','workbook'],
['A1',110,'누구의 자전거일까?',
'Nem Péternek van új biciklije, hanem Évának.|Péternek nincs is biciklije.|Ő mindig gyalog megy az egyetemre.',
'새 자전거가 있는 사람은 페테르가 아니라 에바다.|페테르는 자전거가 아예 없다.|그는 늘 걸어서 대학교에 간다.',
'gyalog · 걸어서|biciklije · 그의 자전거|nem X, hanem Y로 소유자를 대조한다','새 자전거의 주인은?','에바','workbook'],
['A2',15,'파티에서 처음 만난 두 사람',
'Mivel foglalkozik?|Villamosmérnök vagyok, és gyakran megyek üzleti útra.|A feleségemmel is egy üzleti úton találkoztam.',
'무슨 일을 하세요?|전기 엔지니어이고 출장을 자주 갑니다.|아내와도 출장 중에 만났어요.',
'üzleti út · 출장|feleségemmel · 나의 아내와|útra는 목적지, úton은 상황이나 장소를 나타낸다','아내를 어떻게 만났나요?','출장 중에'],
['A2',16,'주말마다 다른 취미',
'Szombatonként szívesen kertészkedem.|Ha esik az eső, inkább zongorázom.|A húgom ilyenkor rajzol vagy fest.',
'토요일마다 나는 정원 가꾸기를 즐긴다.|비가 오면 피아노 치는 것을 더 좋아한다.|여동생은 이럴 때 그림을 그리거나 색칠한다.',
'kertészkedik · 정원을 가꾸다|szombatonként · 토요일마다|ha 뒤에 조건, 주절에 그에 따른 행동이 온다','비가 올 때 화자가 하는 일은?','피아노 치기'],
['A2',19,'공통 관심사 찾기',
'Téged is érdekel a történelem?|Őszintén szólva engem inkább a sport érdekel.|Engem is érdekelnek a téli sportok, így van egy közös témánk.',
'너도 역사에 관심이 있어?|솔직히 나는 스포츠에 더 관심이 있어.|나도 겨울 스포츠에 관심이 있으니 공통 화제가 하나 있네.',
'közös téma · 공통 화제|témánk · 우리의 화제|관심 대상인 sportok이 복수여서 érdekelnek을 쓴다','둘의 공통 화제는?','스포츠'],
['A2',21,'가족사진의 관계',
'Az édesanyám húga a nagynéném.|A férje a nagybátyám, a fiuk pedig az unokatestvérem.|Az unokatestvéremmel gyakran kirándulok.',
'어머니의 여동생은 내 이모다.|그분의 남편은 이모부이고 두 분의 아들은 내 사촌이다.|나는 그 사촌과 자주 나들이를 간다.',
'unokatestvér · 사촌|fiuk · 그들의 아들|소유자 뒤에 소유 인칭 표지가 붙은 친족 명칭을 놓는다','함께 나들이를 가는 사람은?','이모의 아들인 사촌'],
['A2',23,'달라지는 가족의 역할',
'Régen a nagymamám vezette a háztartást.|Ma mindkét szülő dolgozik a családunkban.|A szüleim együtt nevelik a gyerekeket, és együtt végzik a házimunkát.',
'예전에는 할머니가 살림을 맡으셨다.|지금 우리 가족은 부모님 두 분 모두 일하신다.|부모님은 함께 아이들을 키우고 집안일도 함께 하신다.',
'háztartás · 가사|szüleim · 나의 부모님|mindkét 뒤에는 단수 명사와 단수 동사를 쓴다','지금 집안일은 누가 하나요?','부모님 두 분'],
['A2',25,'초상화 속 신체 특징',
'A képen egy széles vállú férfi áll.|Magas a homloka, sűrű a szemöldöke, és hosszú a nyaka.|A jobb kezében egy könyvet tart.',
'그림 속에 어깨가 넓은 남자가 서 있다.|그는 이마가 넓고 눈썹이 짙으며 목이 길다.|오른손에는 책을 들고 있다.',
'szemöldök · 눈썹|kéz → keze → kezében · 그의 손 안에|신체 부위에 소유 인칭 표지를 붙여 외모를 묘사한다','남자는 어느 손에 책을 들었나요?','오른손'],
['A2',26,'가발을 고르는 중',
'Zsuzsi rövid, barna hajú lány.|Most egy hosszú, szőke parókát próbál.|A barátnője szerint a göndör haj jobban illik hozzá.',
'주지는 짧은 갈색 머리를 한 여자아이다.|지금은 긴 금발 가발을 써 보고 있다.|친구의 생각에는 곱슬머리가 주지에게 더 잘 어울린다.',
'paróka · 가발|haj → hajú · ~한 머리의|szerint 앞에 의견을 가진 사람을 둔다','원래 머리색은?','갈색'],
['A2',27,'사진에서 친구 찾기',
'Ki az a kék szoknyás lány a bal oldalon?|Ő a húgom, mellette pedig a barátnője áll.|A barátnője piros pulóvert és fekete csizmát visel.',
'왼쪽에 파란 치마를 입은 여자아이는 누구야?|내 여동생이야. 그 옆에는 여동생 친구가 서 있어.|그 친구는 빨간 스웨터를 입고 검은 부츠를 신고 있어.',
'csizma · 부츠|szoknya → szoknyás · 치마를 입은|visel 뒤의 두 목적어에 모두 -t가 붙는다','빨간 스웨터를 입은 사람은?','여동생의 친구'],
['A2',30,'우리 가족의 눈 색깔',
'Nálunk majdnem mindenkinek barna szeme van.|Csak az öcsém kék szemű.|A nagypapámra hasonlít, neki is kék a szeme.',
'우리 집은 거의 모두 갈색 눈이다.|남동생만 파란 눈이다.|남동생은 할아버지를 닮았고 할아버지도 파란 눈이다.',
'majdnem · 거의|mindenkinek · 모든 사람에게|닮은 대상은 hasonlít과 -ra/-re로 나타낸다','남동생은 누구를 닮았나요?','할아버지'],
['A2',6,'세 사람의 근무지',
'Én egy bankban dolgozom.|A nővérem a postán dolgozik, a bátyám pedig egy nemzetközi cégnél.|Mind a hárman ugyanabban a városban élünk.',
'나는 은행에서 일한다.|누나는 우체국에서 일하고 형은 국제 기업에서 일한다.|우리 셋 모두 같은 도시에 산다.',
'nemzetközi · 국제적인|ugyanabban · 바로 그 안에, 같은 곳에|근무처에 따라 bankban, postán, cégnél을 구별한다','형은 어디서 일하나요?','국제 기업','workbook'],
['A2',13,'어디로 갈까?',
'Érzed ezt a jó illatot?|Azt javaslom, hogy ma itt ebédeljünk.|A barátaimat is érdekli ez az új étterem.',
'이 좋은 향기 나니?|오늘은 여기서 점심을 먹자고 제안해.|내 친구들도 이 새 식당에 관심이 있어.',
'illat · 향기|érez → érzed, javasol → javaslom|barátaimat은 목적어이며 단수 주어 étterem에 맞춰 érdekli를 쓴다','화자가 제안하는 일은?','이곳에서 점심을 먹는 것','workbook'],
['A2',15,'광장에서 본 풍경',
'A téren egy szobrot látok.|A szobor mellett egy magas tornyot fényképezek.|A hídon egy fehér lovat is látok.',
'광장에서 조각상을 하나 본다.|조각상 옆에 있는 높은 탑 하나를 촬영한다.|다리 위에서는 흰 말도 한 마리 본다.',
'szobor · 조각상|szobrot, tornyot, lovat · 불규칙 목적격|egy로 소개한 불특정 대상에는 부정활용을 쓴다','다리 위에서 본 동물은?','흰 말','workbook'],
['A2',16,'멀리 사는 친척들',
'A szüleim Budapesten laknak.|A testvéreim már külföldön élnek.|Az unokatestvéreink gyakran meglátogatnak minket.',
'부모님은 부다페스트에 사신다.|내 형제자매들은 이미 외국에서 살고 있다.|우리 사촌들은 우리를 자주 방문한다.',
'külföldön · 외국에서|testvéreim · 내 형제자매들|소유물이 여러 개일 때 -i와 소유자 인칭 표지를 함께 쓴다','외국에 사는 사람들은?','화자의 형제자매들','workbook'],
['A2',18,'두 벌의 외투',
'Ez a fekete kabát az enyém.|A barna kabát Lizáé.|Az ő kabátja ugyanolyan hosszú, mint az enyém.',
'이 검은 코트는 내 것이다.|갈색 코트는 리자의 것이다.|리자의 코트는 내 것과 길이가 같다.',
'enyém · 내 것|Liza → Lizáé · 리자의 것|ugyanolyan …, mint …로 같은 정도를 나타낸다','두 코트의 공통점은?','길이가 같다.','workbook'],
['A2',19,'학회에서 만난 친구',
'Egy konferencián veszek részt.|Ebéd után egy régi barátommal találkozom.|A munkájáról beszélgetünk, mert technikai újításokkal foglalkozik.',
'나는 학회에 참가한다.|점심 후에 오랜 친구 한 명을 만난다.|그 친구가 기술 혁신을 다루기 때문에 우리는 그 친구의 일에 대해 이야기한다.',
'újítás · 혁신|munkájáról · 그의 일에 관해|részt vesz 뒤의 행사와 találkozik의 상대는 서로 다른 격을 취한다','친구가 다루는 분야는?','기술 혁신','workbook'],
['A2',22,'영어를 가르치는 사람',
'Klára egy iskolában tanít angolt.|Nem németet tanít, hanem angolt.|A kollégája viszont németet tanít ugyanabban az iskolában.',
'클라라는 학교에서 영어를 가르친다.|가르치는 과목은 독일어가 아니라 영어다.|반면에 동료는 같은 학교에서 독일어를 가르친다.',
'kolléga · 동료|angolt · 영어를|대조하려는 목적어를 활용 동사 바로 앞에 둔다','독일어를 가르치는 사람은?','클라라의 동료','workbook']
];
for(const [level,page,title,huText,koText,guide,question,answer,source='book'] of practiceTexts){
  const lines=huText.split('|'),translations=koText.split('|'),tips=guide.split('|');
  passages.push(Object.assign([level,page,title,lines,translations,tips,question,answer],{source}));
}
passages.sort((a,b)=>a[0].localeCompare(b[0])||Number(a.source==='workbook')-Number(b.source==='workbook')||a[1]-b[1]);

// Supplement existing rules without changing their saved IDs.
function extendRule(level,page,forms,example){
  const rule=grammar.find(row=>row[0]===level&&row[1]===page);
  rule[4]+='|'+forms;
  rule[5]+='|'+example;
}
extendRule('A1',168,'engem / téged / minket / titeket → 부정활용 (én → téged, titeket은 -lak/-lek)|őt / őket / Önt / Önöket → 정활용','Látsz engem? · 내가 보여?|Látod őt? · 그 사람이 보여?');
extendRule('A1',169,'kéz → kezem, keze|szem → szemem, szeme|váll → vállam, válla|láb → lábam, lába','Kék a szeme. · 그 사람은 눈이 파랗다.|Hosszú a haja. · 머리카락이 길다.');
extendRule('A1',179,'Julié · 율리의 것 ↔ Juliék · 율리 일행|Juliékhoz / Juliéknál / Juliéktól','Juliéknál vacsorázunk. · 우리는 율리네 집에서 저녁을 먹는다.');
extendRule('A1',188,'Nem Annának van … · 소유자 대조|Annának nem kutyája van … · 소유물 대조','Annának nem kutyája van, hanem macskája. · 안나가 키우는 것은 개가 아니라 고양이다.');
extendRule('A2',18,'engem érdekel / érdekelnek|őt érdekli / érdeklik|érdekel → érdeklünk, érdeklek','Évát érdekli a film. · 에바는 그 영화에 관심이 있다.|Évát érdeklik a filmek. · 에바는 영화들에 관심이 있다.');
extendRule('A2',19,'étterem → éttermet|tükör → tükröt|mű → művet|híd → hidat|történelem → történelmet','Egy tükröt keresek. · 거울 하나를 찾는다.');
extendRule('A2',20,'testvéreim / testvéreid / testvérei|testvéreink / testvéreitek / testvéreik','A testvéreim külföldön élnek. · 내 형제자매들은 외국에 산다.');
extendRule('A2',26,'fülbevaló → fülbevalós|szoknya → szoknyás|cipő → cipős|váll → széles vállú','A kék szemű, piros inges fiú az öcsém. · 파란 눈에 빨간 셔츠를 입은 소년이 내 남동생이다.');
extendRule('A2',15,'szakon végez · 전공을 마치다|mérnökként dolgozik · 엔지니어로 일하다|valamilyennek tűnik · ~하게 보이다|valakivel jár · 누구와 사귀다','Boldognak tűnik. · 행복해 보인다.|A nővéremre hasonlítok. · 나는 언니를 닮았다.');
for(const r of [
['A1',156,'기간과 시작점 · -tól/-től, -ig, óta','시작과 끝을 함께 말할 때는 시작점에 -tól/-től, 끝에 -ig를 붙인다. 지금도 계속되는 일은 시작점 뒤에 óta를 두고 현재형으로 말한다.','januártól júniusig · 1월부터 6월까지|tavaly óta · 작년부터 지금까지|mióta? · 언제부터?','Március óta tanulok latinul. · 3월부터 라틴어를 공부하고 있다.'],
['A1',164,'이동 방향과 동사 접두사','중립적인 긍정문에서는 접두사를 동사 앞에 붙인다. 일반적인 동작 부정이나 다른 성분을 강조할 때는 접두사가 동사 뒤로 간다.','be ↔ ki · 안으로 ↔ 밖으로|fel ↔ le · 위로 ↔ 아래로|hol? az irodában / hova? az irodába / honnan? az irodából','Bemegyek az irodába. · 사무실에 들어간다.|Nem megyek be. · 들어가지 않는다.|Mikor mész be? · 언제 들어가니?'],
['A1',111,'부정 대명사와 이중 부정','senki, semmi 등을 쓰는 부정문에서는 동사도 부정한다. 대명사에는 동사가 요구하는 격어미를 붙인다.','kit? → senkit|kinek? → senkinek|kivel? → senkivel|mit? → semmit','Senkit nem ismerek itt. · 나는 여기서 아무도 모른다.|Senkinek nem telefonálok. · 아무에게도 전화하지 않는다.','workbook'],
['A2',19,'érdekel과 tetszik의 경험자','érdekel에서 관심을 느끼는 사람은 목적격, tetszik에서 마음에 들어 하는 사람은 여격이다. 두 경우 모두 관심의 대상이 문법적 주어이다.','engem érdekel ↔ nekem tetszik|Annát érdekli ↔ Annának tetszik|Annát érdeklik ↔ Annának tetszenek','Engem érdekel ez a könyv. · 나는 이 책에 관심이 있다.|Nekem tetszik ez a könyv. · 나는 이 책이 마음에 든다.'],
['A2',19,'같은 정도의 비교 · olyan …, mint','비교할 성질 앞에 olyan 또는 ugyanolyan을 두고 mint 뒤에 비교 대상을 놓는다. 반복되는 소유물은 -é로 줄일 수 있다.','olyan hosszú, mint · ~만큼 긴|ugyanolyan színű, mint · ~와 똑같은 색인|nem olyan nagy, mint · ~만큼 크지 않은','A hajam olyan hosszú, mint a tiéd. · 내 머리는 네 머리만큼 길다.|Kata autója olyan gyors, mint Robié. · 커터의 차는 로비의 차만큼 빠르다.','workbook']
]) grammar.push(Object.assign(r.slice(0,6),{source:r[6]||'book'}));

const extraTerms=[
['A1',161,'의견','biztos valamiben=~을 확신하다;azt mondja, hogy…=~라고 말하다'],
['A1',164,'이동','bejön=들어오다;feljön=올라오다;lejön=내려오다;beszáll az autóba=차에 타다;kiszáll az autóból=차에서 내리다'],
['A1',174,'초대','ráér=시간이 있다,시간이 되다;közbejön=일이 생기다,갑자기 일이 생기다'],
['A1',180,'주거','négyzetméter=제곱미터;csendes=조용한;nyugodt környék=조용한 동네,한적한 동네'],
['A1',185,'주거','kollégista=기숙사생;otthon lakik a szülőknél=부모님 집에 살다;saját lakása van=자기 소유의 집이 있다;rokonoknál lakik=친척 집에서 살다'],
['A1',184,'정리','a helyére tesz=제자리에 놓다;feltesz a polcra=선반에 올려놓다'],
['A1',187,'집안일','a lakás központja=집의 중심;újságot olvas=신문을 읽다;statisztika=통계'],
['A1',198,'동사','vár valamire=무엇을 기다리다;visszakér=돌려 달라고 하다;szkájpol valakivel=누구와 스카이프로 통화하다'],
['A1',204,'쇼핑','próbafülke=탈의실,피팅룸;méret=크기,사이즈;nagyobb=더 큰'],
['A1',111,'부정','senkit=아무도,아무를;semmit=아무것도;sehova=아무 데도','workbook'],
['A2',13,'직장','intenzíven=집중적으로;villamosmérnöki szak=전기공학 전공;technikai újítás=기술 혁신'],
['A2',19,'관심사','közös téma=공통 화제,공통 주제;sportág=스포츠 종목,운동 종목;valakit érdekel valami=누군가가 무엇에 관심이 있다'],
['A2',23,'가족','jellemző=특징적인,전형적인;különbség=차이;érték=가치;változik=변하다;együtt változik=함께 변하다'],
['A2',26,'외모','barna szemű=갈색 눈의;vörös hajú=붉은 머리의;félhosszú hajú=중간 길이 머리의;mosolygós arcú=웃는 얼굴의'],
['A2',28,'위치','a háttérben=배경에,뒤쪽에;az előtérben=앞쪽에,전경에'],
['A2',29,'관계','együtt jár valakivel=누구와 사귀다;boldognak tűnik=행복해 보이다'],
['A2',30,'외모','ritkább=더 드문;gyakoribb=더 흔한;más színű=다른 색의'],
['A2',20,'동사','magyar irodalmat olvas=헝가리 문학을 읽다;történelmet tanít=역사를 가르치다;szimfóniát hallgat=교향곡을 듣다','workbook'],
['A2',18,'소유','az övé=그의 것,그녀의 것;a miénk=우리 것,우리의 것;a tiétek=너희 것,너희의 것;az övék=그들의 것','workbook'],
['A2',19,'동사','valahol jár=어딘가에 가 본 적이 있다;valahova jár=어딘가에 다니다;valahonnan jön=어딘가에서 오다','workbook']
];
for(const [level,page,topic,terms,source='book'] of extraTerms){
  for(const pair of terms.split(';')) textbookReview.push([level,page,source,topic,...pair.split('=')]);
}

function addPracticeScenes(add){
  for(const [who,kr] of [['Juliék','율리 일행'],['Annáék','안나 일행'],['Péterék','페테르 일행'],['Éváék','에바 일행']]){
    for(const [pet,owned,animal] of [['kutya','kutyájuk','개'],['macska','macskájuk','고양이'],['teknős','teknősük','거북이'],['papagáj','papagájuk','앵무새']]){
      add('A1',179,104,[who,'itt vannak','',['itt van','itt vagy','itt vagyunk'],'-ék가 붙은 주어에 복수 동사'],
        ['és a',owned,'is itt van',[pet+'m',pet+'d',pet+'t'],'복수 소유자와 한 마리의 동물'],
        kr+'이 여기 있고 그들의 '+animal+'도 여기에 있다.');
    }
  }
  for(const [time,kr] of [['Tegnap','어제'],['Vasárnap','일요일에'],['Reggel','아침에'],['Este','저녁에']]){
    for(const [verb,object,bad,ko] of [['kimostam','a ruhát','kimostak','빨래를 했다'],['elmosogattam','a bögréket','elmosogattak','머그잔들을 설거지했다'],['kidobtam','a pizzásdobozt','kidobtak','피자 상자를 버렸다'],['kivittem','a székeket','kivittek','의자들을 밖으로 옮겼다']]){
      add('A1',185,101,[time+' én',verb,object,[bad],'특정 목적어와 1인칭 단수 과거 정활용'],
        ['utána pedig','rendet raktam','a szobámban',['rendet raktál','rendet rakták'],'rendet rak의 과거 부정활용'],
        kr+' 나는 '+ko+'. 그런 다음 내 방을 정리했다.');
    }
  }
  for(const [person,ko] of [['Annát','안나'],['Pétert','페테르'],['Juditot','유디트'],['Gábort','가보르']]){
    for(const [where,kr] of [['a parkban','공원에서'],['a könyvtárban','도서관에서'],['a moziban','영화관에서'],['az utcán','거리에서']]){
      add('A1',168,100,['Én '+person,'látom',where,['látok','látsz'],'이름 목적어에 정활용'],
        ['de ő engem nem','lát','',['látja','látom'],'engem 목적어에 3인칭 부정활용'],
        '나는 '+kr+' '+ko+'의 모습을 보지만 그 사람은 나를 보지 못한다.');
    }
  }
  for(const [name,owner,kr] of [['Anna','Annáé','안나'],['Juli','Julié','율리'],['Éva','Éváé','에바'],['Robi','Robié','로비']]){
    for(const [object,adj,ko,property] of [['kabát','hosszú','코트','길이'],['szoknya','hosszú','치마','길이'],['táska','nagy','가방','크기'],['pulóver','nagy','스웨터','크기']]){
      add('A2',28,18,['A fekete '+object,owner,'',[name+'nak',name+'t'],'소유자를 나타내는 -é'],
        ['és ugyanolyan '+adj+', mint az','enyém','',['engem','nekem'],'1인칭 단수 소유대명사'],
        '검은색 '+ko+'의 주인은 '+kr+'이고 내 것과 '+property+'가 같다.');
    }
  }
  for(const [who,ko] of [['A bátyám','오빠는'],['A nővérem','언니는'],['Az öcsém','남동생은'],['A húgom','여동생은']]){
    for(const [relative,korean] of [['az apámra','아버지를'],['az anyámra','어머니를'],['a nagyapámra','할아버지를'],['a nagymamámra','할머니를']]){
      add('A2',30,19,[who,relative,'hasonlít',[relative.replace(/ra$/,'nak'),relative.replace(/ra$/,'t')],'hasonlít의 대상에 -ra/-re'],
        ['és mindig vidámnak','tűnik','',['tűnök','tűnnek'],'단수 주어와 tűnik'],
        '내 '+ko+' '+korean+' 닮았고 늘 쾌활해 보인다.');
    }
  }
  for(const [attire,desc,ko] of [['szoknyás','piros','빨간 치마를 입은'],['fülbevalós','hosszú','긴 귀걸이를 한'],['kabátos','fekete','검은 코트를 입은'],['blúzos','fehér','흰 블라우스를 입은']]){
    for(const [trait,form,kr] of [['barna','szemű','갈색 눈이다'],['szőke','hajú','금발이다'],['széles','vállú','어깨가 넓다'],['mosolygós','arcú','웃는 얼굴이다']]){
      add('A2',27,17,['A '+desc,attire,'lány a húgom',[attire+'t',attire+'ak'],'옷차림이나 장신구를 나타내는 -s'],
        ['és a nővérem '+trait,form,'',[form+'t',form+'ek'],'신체 특징을 나타내는 -ú/-ű'],
        ko+' 여자아이는 내 여동생이고, 언니는 '+kr+'.');
    }
  }
}

grammar.push(
 ['A1',163,'발음과 철자 · u/ú, ü/ű, o/ó, ö/ő','같은 계열의 모음도 길이에 따라 표기가 달라진다. 두 점은 전설 원순 모음, 두 개의 긴 악센트는 그 장모음을 표시한다.','u / ú · munka, utca / hús, hosszú|ü / ű · szünet, gyümölcs / művész, szűk|o / ó · otthon, rokon / hó, sógor|ö / ő · öt, mögött / főz, idő','Júliusban úszom. · 나는 7월에 수영한다.|A főnök a fürdőszobában van. · 상사는 욕실에 있다.'],
 ['A2',21,'예·아니요 의문문과 억양','의문사 없이 평서문과 같은 어순으로도 예·아니요 질문을 만들 수 있다. 세 음절 이상의 중립적인 질문은 보통 끝에서 두 번째 음절에서 음높이가 올라갔다가 마지막 음절에서 내려간다.','평서문 · Szeretsz főzni.|예·아니요 질문 · Szeretsz főzni?|의문사 질문 · Mit szeretsz főzni?','Vannak magyar barátaid? · 헝가리인 친구들이 있니?|Érdekel a történelem? · 역사에 관심이 있니?']
);
