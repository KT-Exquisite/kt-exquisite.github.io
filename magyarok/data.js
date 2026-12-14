const library = [
["a1-book","A1 주교재","인쇄 154쪽~끝. 본문, 동사 부록, 듣기 대본","154쪽",57],
["a1-workbook","A1 문법교재","인쇄 94~112쪽. 8장 문법표와 연습","94쪽",19],
["a2-book","A2 주교재","표지~인쇄 30쪽. 자기소개, 가족, 외모","본문 12쪽",31],
["a2-workbook","A2 문법교재","표지~인쇄 22쪽. 1장 활용과 어순","본문 6쪽",21],
["a2-key","A2 주교재 답지","전체 25쪽. 1~8장","1장 정답",25],
["a1-key","A1 주교재 답지","전체 24쪽. 2023년 1월 이후 판본용","12~14장",24],
["a1-grammar","A1 주교재 문법","전체 53쪽. 헝가리어·영어 문법 해설","목차",53],
["a1-workbook-key","A1 문법교재 답지","전체 24쪽. 94~112쪽 문항은 답지 19~23쪽","13~14장 정답",24],
];
const vocabulary = [
["A1",155,"szakdolgozat","졸업 논문","szakdolgozatot ír","A szakdolgozatomat a magyar filmekről írom."],
["A1",156,"ösztöndíj","장학금","ösztöndíjjal","Egy évig ösztöndíjjal tanulok."],
["A1",156,"hiányzik","그립다, 부족하다","vkinek hiányzik vki/vmi","Nagyon hiányzik nekem a családom."],
["A1",157,"kiejtés","발음","a kiejtést gyakorolja","Minden reggel gyakorlom a kiejtést."],
["A1",161,"nyelvóra","언어 수업","nyelvórára jár","Kedden magyar nyelvórára járok."],
["A1",164,"előadás","강의, 공연","előadást hallgat / előadásra jár","Délután egy érdekes előadást hallgatok."],
["A1",166,"kistestvér","어린 동생","kistestvére lesz","Dórának kistestvére lesz."],
["A1",166,"szigorú","엄격한","szigorú szülő","A tanárom szigorú, de türelmes."],
["A1",168,"nagynéni","이모, 고모 등","a nagynéném / a nagynénje","Hétvégén a nagynénémnél ebédelek."],
["A1",170,"háziállat","반려동물","háziállatot tart","Szeretnék háziállatot tartani."],
["A1",173,"születésnap","생일","a születésnapom / születésnapra","Júniusban lesz a születésnapom."],
["A1",174,"meghív","초대하다","meghív vkit vmire","Meghívlak a születésnapomra."],
["A1",176,"ajándékoz","선물하다","ajándékoz vmit vkinek","Egy könyvet ajándékoztam a húgomnak."],
["A1",178,"földszint","지상층, 1층","a földszinten / a földszintre","A konyha a földszinten van."],
["A1",179,"kamra","식료품 저장실","a kamrában / a kamrába","A kamrában van a liszt."],
["A1",180,"komód","서랍장","a komód fölött","A komód fölött van egy kép."],
["A1",182,"mellett","~옆에","az ablak mellett","Az ablak mellett van a fotel."],
["A1",184,"rendet rak","정리하다","rendet rak a szobában","Szombaton rendet rakok a szobámban."],
["A1",185,"albérlet","임대 주택","albérletben lakik","A barátom albérletben lakik."],
["A1",186,"mosogat","설거지하다","mosogatok / mosogattam","Tegnap vacsora után mosogattam."],
["A1",186,"rejtvényt fejt","퍼즐을 풀다","rejtvényt fejtek","A vonaton rejtvényt fejtek."],
["A1",188,"lefekszik","눕다, 잠자리에 들다","lefekszem / lefeküdtem","Tegnap tízkor feküdtem le."],
["A2",12,"ismerkedik","서로 알아가다, 처음 만나다","megismerkedik vkivel","A nyelvórán új emberekkel ismerkedem."],
["A2",13,"villamosmérnök","전기공학 엔지니어","villamosmérnökként dolgozik","Egy cégnél dolgozom villamosmérnökként."],
["A2",13,"szakfolyóirat","전문 학술지","szakfolyóiratot olvas","A kollégám szakfolyóiratot olvas."],
["A2",14,"üzleti út","출장","üzleti úton van / üzleti útra megy","Jövő héten üzleti útra megyek."],
["A2",15,"foglalkozik","~을 다루다, 종사하다","foglalkozik vmivel","Fordítással foglalkozom."],
["A2",15,"részt vesz","참여하다","részt vesz vmin","Egy intenzív tanfolyamon veszek részt."],
["A2",17,"előadás","공연, 강의","élvezi az előadást","Nagyon élveztem az esti előadást."],
["A2",18,"érdekel","~에게 흥미를 일으키다","vkit érdekel vmi","Engem érdekel a történelem."],
["A2",19,"történelem","역사","목적격 történelmet","A magyar történelmet tanulom."],
["A2",20,"ismerős","아는 사람","ismerősöm / ismerőseim","Vannak magyar ismerőseim."],
["A2",21,"sógornő","형제의 아내, 배우자의 여자 형제","a sógornőm / a sógornője","A sógornőm Pécsen él."],
["A2",22,"szülő","부모","복수 소유형 szüleim","A szüleim Szegeden laknak."],
["A2",23,"gyereket nevel","아이를 키우다","gyereket nevelnek","Két gyereket nevelnek."],
["A2",25,"szemöldök","눈썹","vastag szemöldök","A fiúnak vastag szemöldöke van."],
["A2",26,"göndör","곱슬곱슬한","göndör hajú","A barátnőm göndör hajú."],
["A2",27,"öltöny","정장","öltönyös","Egy szürke öltönyös férfi áll ott."],
["A2",28,"előtér","전경","az előtérben","Az előtérben egy pár táncol."],
["A2",30,"szemszín","눈 색깔","jellemző szemszín","Nálunk a barna szemszín jellemző."],
];
const grammar = [
["A1",154,"목적어와 정·부정 활용","무목적어 또는 불특정 목적어에는 부정 활용을, 정관사·지시사·고유명사 등으로 특정된 목적어에는 정활용을 쓴다.","egy könyvet → olvasok|a könyvet → olvasom|kit → ismersz|melyik fiút → ismered","Könyvet olvasok. / Ezt a könyvet olvasom.","A1 주교재 154·158쪽 · 문법 해설 23~26쪽"],
["A1",168,"인칭대명사 목적격","engem, téged, minket, titeket은 보통 부정 활용과 결합한다. őt, őket과 존칭 목적격은 정활용을 쓴다. én이 téged 또는 titeket을 목적어로 취하면 -lak/-lek를 쓴다.","én → engem|te → téged|ő → őt|ők → őket","Lia ismer engem. / Lia ismeri őt.","A1 문법교재 99~100쪽 · 문법 해설 42쪽"],
["A1",169,"소유 접미사","소유 대상에 소유자의 인칭을 표시한다. 어간 말음과 모음조화에 따라 형태가 달라진다.","kutya → kutyám|kert → kerted|család → családja|név → nevem","A kutyánk a kertben van.","A1 문법교재 94~96쪽 · 문법 해설 28~29쪽"],
["A1",170,"소유와 존재동사","현재 소유 부정은 nincs, 과거와 미래 소유 부정은 각각 nem volt, nem lesz로 표현한다.","volt ↔ nem volt|van ↔ nincs|lesz ↔ nem lesz|Péternek + autója","Nekem nincs autóm. Péternek lesz autója.","A1 문법교재 97~99·108~110쪽"],
["A1",172,"1인칭 단수 과거","1인칭 단수 과거는 정·부정 활용 기본형이 같다. 연결모음과 -tt, 불규칙 어간을 확인한다.","ígér → ígértem|tanít → tanítottam|eszik → ettem|alszik → aludtam","Tegnap tortát sütöttem és teát ittam.","A1 문법교재 100~102쪽 · 문법 해설 14쪽"],
["A1",173,"날짜와 서수","오늘 날짜를 묻는 Hányadika?와 사건이 일어나는 날짜를 묻는 Hányadikán?을 구별한다.","1. → elseje|1-jén → elsején|6. → hatodika|6-án → hatodikán","Június hatodikán van a születésnapom.","A1 문법교재 103~104쪽 · 문법 해설 36·40~41쪽"],
["A1",174,"-lak/-lek 활용","주어가 én이고 목적어가 친칭 2인칭 téged 또는 titeket/benneteket일 때 사용한다.","hív → hívlak|keres → kereslek|hall → hallak|szeretne → szeretnélek","Várlak benneteket a kávézóban.","A1 문법교재 102~103쪽"],
["A1",179,"사람과 일행을 나타내는 -ék","한 사람을 중심으로 가족이나 일행을 부른다. 문장의 동사는 3인칭 복수로 활용한다.","Szép → Szépék|Anna → Annáék|anya → anyáék|fiam → fiamék","Annáék a szomszédban laknak.","A1 문법교재 104쪽 · 문법 해설 36쪽"],
["A1",182,"위치 후치사","위치를 설명하는 말은 기준이 되는 명사 뒤에 온다.","előtt ↔ mögött|alatt ↔ fölött|mellett = 옆|között = 사이","A lámpa az asztal fölött van.","A1 문법교재 105~106쪽"],
["A1",185,"-s / -sz / -z 동사의 정활용","어간 끝의 s, sz, z가 활용 어미의 j와 만나면 동화되어 길어진다.","olvas + ja → olvassa|visz + jük → visszük|néz + jük → nézzük|főz + jük → főzzük","Kivisszük a bögréket a konyhába.","A1 문법교재 106~107쪽"],
["A1",188,"소유문의 어순과 부정","소유물에 대조 초점을 주면 소유물이 동사 바로 앞에 온다. 전체 부정에는 nincs, 부분 부정에는 nem … hanem …을 쓴다.","Van autóm.|Autóm van, nem motorom.|Nincs autóm.|Nem nekem van autóm, hanem neki.","Nekem két macskám van.","A1 문법교재 108~112쪽 · 문법 해설 49~51쪽"],
["A2",13,"공부·일하는 장소","일반 건물에는 -ban/-ben, 일부 기관에는 -n/-on/-en/-ön, 기업·단체·매체에는 -nál/-nél이 흔하다.","iskolában|egyetemen|postán|egy cégnél","Egy egyetemen tanulok, és egy cégnél dolgozom.","A2 문법교재 6쪽"],
["A2",14,"현재 활용의 다섯 동사군","규칙, -ik, -s/-sz/-z, 두 특징을 갖춘 -ik, 불규칙 동사의 기본형을 나눈 뒤 목적어에 맞춰 활용한다.","vár → vársz|néz → nézel|dolgozik → dolgozol|megy → mész","Egy filmet nézel? / A filmet nézed?","A2 문법교재 7~12쪽"],
["A2",18,"모음이 탈락하는 동사","일부 활용형에서 어간의 마지막 모음이 빠진다. érdekel의 문장에서는 흥미를 일으키는 대상이 주어다.","érez → érzem|javasol → javaslom|érdekel → érdekli|végez → végzek","Annát érdeklik a filmek.","A2 문법교재 13~14쪽"],
["A2",19,"불규칙 목적격","목적격 접미사 -t를 붙이면서 모음 탈락·단축, v 삽입, -alom/-elem 변화가 일어나는 명사들이 있다.","történelem → történelmet|étterem → éttermet|tér → teret|tó → tavat","Látod azt a kis tavat?","A2 문법교재 15쪽"],
["A2",20,"복수 소유물 -i","소유 대상이 여럿이면 -i로 복수임을 나타낸다. 자음 어간에서는 3인칭 단수 소유형이 단서가 된다.","autóm → autóim|rokonom → rokonaim|barátom → barátaim|szülő → szüleim","Vannak magyar barátaid?","A2 문법교재 16~17쪽 · A1 문법교재 94~96쪽"],
["A2",26,"외모와 옷차림 파생 접미사","눈·머리·얼굴 같은 신체 특징에는 -(j)ú/-(j)ű, 옷이나 액세서리에는 -s 계열을 쓴다.","szem → szemű|haj → hajú|ing → inges|öltöny → öltönyös","Az a zöld szemű lány piros blúzos.","A2 문법교재 17~18쪽"],
["A2",28,"소유 대상의 반복을 피하는 -é","앞에 나온 소유 대상을 되풀이하지 않을 때 소유자에 -é를 붙인다. 인칭에는 enyém, tied/tiéd 등의 형태가 있다.","Liza → Lizáé|apukám → apukámé|én → enyém|te → tied / tiéd","Ez a könyv Lizáé, az pedig az enyém.","A2 문법교재 18~19쪽"],
["A2",15,"동사와 함께 쓰이는 격어미","동사마다 자연스럽게 연결되는 목적어나 보어가 다르다. 동사와 의문사 또는 격을 함께 익힌다.","foglalkozik vmivel|találkozik vkivel|részt vesz vmin|hasonlít vkire","A barátommal találkozom, aztán egy előadáson veszek részt.","A2 문법교재 19~21쪽"],
["A2",12,"초점과 어순","의문사나 대조할 말을 활용 동사 바로 앞에 둔다. 주어는 초점보다 앞에 오는 경우가 흔하다.","Ki tanul magyarul?|Mióta tanul magyarul?|Judit magyarul tanul.|Judit nem németül tanul.","Éva egy nyelviskolában tanít.","A2 문법교재 21~22쪽"],
];
const passages = [
["A1",155,"도쿄에서 보내는 학기",["Zita magyar egyetemista, és egy szemesztert Tokióban tölt.","Délelőtt japánul tanul, délután pedig angol nyelvű előadásokra jár.","Esténként a szakdolgozatát írja. Néha a magyar kenyér is hiányzik neki."],["지타는 헝가리 대학생이고 도쿄에서 한 학기를 보낸다.","오전에는 일본어를 배우고 오후에는 영어로 진행되는 강의에 다닌다.","저녁에는 졸업 논문을 쓴다. 가끔 헝가리 빵도 그립다."],["szemeszter · 학기","szakdolgozatát · 소유형 + 목적격","neki hiányzik · 그리움을 느끼는 사람은 여격"],"오후 강의는 어떤 언어로 진행되나요?","영어"],
["A1",157,"세 사람의 언어 공부",["Annamari oroszul tanul, mert a barátja orosz.","Tamara magántanárnál tanul angolul.","Viki egyedül tanul latinul, és most Cicerót olvas."],["안너머리는 남자친구가 러시아인이어서 러시아어를 공부한다.","터머러는 개인 교사에게 영어를 배운다.","비키는 혼자 라틴어를 공부하며 지금은 키케로의 글을 읽는다."],["magántanár · 개인 교사","Cicerót · 고유명사의 목적격","oroszul tanul · 언어명 + -ul/-ül"],"누가 혼자 공부하나요?","비키"],
["A1",166,"잘란의 가족",["Zalán még óvodába jár. Júliusban lesz ötéves.","Az apja tesztmérnök, az anyja pedig egy cégnél csoportvezető.","A kutyájuk, Oszkár, szeret a kertben játszani."],["잘란은 아직 유치원에 다닌다. 7월에 다섯 살이 된다.","아버지는 테스트 엔지니어이고 어머니는 회사 팀장이다.","가족의 개 오스카르는 정원에서 노는 것을 좋아한다."],["óvoda · 유치원","kutyájuk · 그들의 개","egy cégnél · 회사에서"],"잘란은 언제 다섯 살이 되나요?","7월"],
["A1",175,"생일 초대",["Zalán vasárnap ünnepli a születésnapját.","A családja délutánra hívja meg a barátokat.","Bea el tud menni, de Ottó Franciaországba utazik."],["잘란은 일요일에 생일을 축하한다.","가족은 오후에 친구들을 초대한다.","베어는 갈 수 있지만 오토는 프랑스로 여행을 간다."],["ünnepel · 축하하다","születésnapját · 소유형 + 목적격","Franciaországba · 프랑스로"],"누가 여행 때문에 참석하지 못하나요?","오토"],
["A1",178,"집 둘러보기",["A Szép család nagy házban lakik.","A konyha mellett van az étkező, Zalán szobája pedig az emeleten van.","A dolgozószobában néha vendégek alszanak."],["세프 가족은 큰 집에 산다.","부엌 옆에는 식당이 있고 잘란의 방은 위층에 있다.","서재에서는 가끔 손님들이 잔다."],["étkező · 식당","emeleten · 위층에","konyha mellett · 부엌 옆에"],"부엌 옆에는 무엇이 있나요?","식당"],
["A1",188,"퇴근 후와 집안일",["Viktor későn ért haza, mert sokáig dolgozott.","Vacsorát főzött, aztán leült a kanapéra.","Ágota délután a parkban futott, este pedig olvasott."],["빅토르는 오래 일해서 늦게 귀가했다.","저녁을 만들고 소파에 앉았다.","아고터는 오후에 공원에서 달리고 저녁에는 책을 읽었다."],["hazaér · 귀가하다","főzött · főz의 3인칭 과거","a parkban · 공원에서"],"아고터는 오후에 어디에서 달렸나요?","공원"],
["A2",13,"에바와 얀의 자기소개",["Éva nyelvtanár, Jan pedig villamosmérnök.","Most Koppenhágában élnek, de jövőre Magyarországra költöznek.","Éva és Jan egy üzleti úton találkozott Japánban."],["에바는 언어 교사이고 얀은 전기공학 엔지니어다.","지금은 코펜하겐에 살지만 내년에 헝가리로 이사한다.","에바와 얀은 일본에서 출장 중에 만났다."],["villamosmérnök · 전기공학 엔지니어","Magyarországra · 헝가리로","találkozik vkivel · ~와 만나다"],"두 사람은 어느 나라에서 만났나요?","일본"],
["A2",18,"언너의 문화생활",["Anna tavaly óta Budapesten él.","Szereti a koncerteket és a dél-európai filmeket.","A fotózás is érdekli, és főleg embereket fényképez."],["언너는 작년부터 부다페스트에 산다.","콘서트와 남유럽 영화를 좋아한다.","사진에도 관심이 있고 주로 사람들을 찍는다."],["tavaly óta · 작년부터","a filmeket · 정관사 + 복수 목적격","a fotózás érdekli · 사진이 그의 흥미를 끈다"],"언너는 주로 무엇을 찍나요?","사람들"],
["A2",22,"발린트가 소개하는 가족",["Bálint nagyszülei közül az apai nagyszülei élnek.","A nagypapája még biciklizik, a nagymamája pedig a kertben dolgozik.","A nagynénje Olaszországban él a családjával."],["발린트의 조부모 중 친조부모가 살아 계신다.","할아버지는 아직 자전거를 타고 할머니는 정원에서 일한다.","고모는 가족과 이탈리아에 산다."],["apai · 아버지 쪽의","nagyszülei · 3인칭 단수 복수 소유","családjával · 가족과 함께"],"고모는 어느 나라에 사나요?","이탈리아"],
["A2",29,"춤추는 사람들",["Az előtérben Vica és Benedek táncol.","Lea fotómodell. Most Zsolttal táncol.","Róbertet leginkább a motorok érdeklik."],["앞쪽에서는 비처와 베네데크가 춤을 춘다.","레어는 사진 모델이다. 지금 졸트와 춤을 춘다.","로베르트는 오토바이에 가장 관심이 있다."],["előtérben · 전경에","Zsolttal · 졸트와","Róbertet · 사람 이름의 목적격"],"레어는 누구와 춤추나요?","졸트"],
];
const translationPairs = [
  ['arrival', 'A1', 164, 'Január óta itt lakom.', '나는 1월부터 여기서 살고 있다.', 'óta · ~부터', '시작 시점에 óta를 썼다.'],
  ['table-position', 'A1', 182, 'A lámpa az asztal fölött van.', '등은 탁자 위쪽에 있다.', 'fölött · ~의 위쪽에', '기준 명사 뒤에 fölött를 썼다.'],
  ['university-study', 'A2', 13, 'Az egyetemen tanulok.', '나는 대학교에서 공부한다.', 'egyetemen · 대학에서', '장소 접미사와 1인칭 동사형을 확인했다.'],
  ['green-eyes', 'A2', 26, 'A húgom zöld szemű.', '내 여동생은 눈이 초록색이다.', 'zöld szemű · 초록색 눈을 가진', 'húgom의 소유형과 szemű의 철자를 확인했다.'],
  ['zita', 'A1', 156, 'A szakdolgozatomat írom.', '나는 졸업 논문을 쓰고 있다.', 'szakdolgozat · 졸업 논문', '소유 접미사와 목적격 -t를 확인했다.'],
  ['missing', 'A1', 156, 'Hiányzik a magyar kenyér.', '헝가리 빵이 그립다.', 'hiányzik · 그립다', '그리움의 대상이 주어라는 점을 확인했다.'],
  ['pronunciation', 'A1', 158, 'A kiejtés nehéz.', '발음이 어렵다.', 'kiejtés · 발음', '3인칭 현재 형용사 서술에서 van을 생략했다.'],
  ['language', 'A1', 164, 'Szeptember óta tanulok magyarul.', '나는 9월부터 헝가리어를 배우고 있다.', 'óta · ~부터', '시작 시점과 언어 표현을 모두 옮겼다.'],
  ['family', 'A1', 166, 'Van egy kutyánk.', '우리에게 개 한 마리가 있다.', 'kutya · 개', '1인칭 복수 소유형을 확인했다.'],
  ['childhood', 'A1', 173, 'Gyerekkoromban szerettem biciklizni.', '어릴 때 나는 자전거 타기를 좋아했다.', 'gyerekkor · 어린 시절', '과거형과 부정사를 확인했다.'],
  ['invite', 'A1', 174, 'Szeretnélek meghívni az ünnepségre.', '너를 축하 행사에 초대하고 싶어.', 'meghív · 초대하다', '-lak/-lek가 친칭 상대에게 쓰이는지 확인했다.'],
  ['birthday', 'A1', 175, 'Köszönjük a meghívást, ott leszünk!', '초대해 주셔서 감사합니다. 참석할게요!', 'meghívás · 초대', '감사와 참석 의사를 모두 옮겼다.'],
  ['room', 'A1', 178, 'Az étkező a konyha mellett van.', '식당은 부엌 옆에 있다.', 'étkező · 식당', '기준 명사 뒤에 mellett를 썼다.'],
  ['housework', 'A1', 186, 'A konyhában főzök és mosogatok.', '나는 부엌에서 요리하고 설거지한다.', 'mosogat · 설거지하다', '장소와 두 동작을 모두 옮겼다.'],
  ['work', 'A2', 13, 'Egy multinacionális cégnél dolgozom.', '나는 다국적 기업에서 일한다.', 'cég · 회사', '회사에 붙는 장소 접미사를 확인했다.'],
  ['business', 'A2', 13, 'Gyakran megyek üzleti útra.', '나는 자주 출장을 간다.', 'üzleti út · 출장', '빈도와 방향 표현을 함께 옮겼다.'],
  ['course', 'A2', 15, 'Egy intenzív tanfolyamon veszek részt.', '나는 집중 과정에 참여한다.', 'részt vesz · 참여하다', 'tanfolyam에 맞는 격어미를 확인했다.'],
  ['interest', 'A2', 18, 'Annát érdeklik a filmek.', '언너는 영화에 관심이 있다.', 'érdekel · 흥미를 끌다', '헝가리어 문장의 주어 filmek에 동사를 일치시켰다.'],
  ['friends', 'A2', 20, 'Vannak magyar ismerőseid?', '헝가리인 지인들이 있니?', 'ismerős · 지인', '복수 소유물과 2인칭 소유형을 확인했다.'],
  ['parents', 'A2', 22, 'A szüleim Magyarországon élnek.', '내 부모님은 헝가리에 사신다.', 'szülő · 부모', 'szüleim의 불규칙 소유형을 확인했다.'],
  ['hair', 'A2', 26, 'Zsuzsi rövid, barna hajú lány.', '주저는 짧은 갈색 머리의 여자아이다.', 'haj · 머리카락', '색과 길이를 빠짐없이 옮겼다.'],
  ['dress', 'A2', 27, 'A zöld inges fiú ott áll.', '초록색 셔츠를 입은 남자아이가 저기 서 있다.', 'ing · 셔츠', '옷차림을 나타내는 -s 계열 형태를 확인했다.'],
  ['foreground', 'A2', 28, 'Az előtérben egy szürke öltönyös fiú táncol.', '앞쪽에서 회색 정장을 입은 남자가 춤을 춘다.', 'előtér · 전경', '위치와 옷차림을 모두 옮겼다.'],
  ['eye', 'A2', 30, 'A családomban mindenkinek más színű szeme van.', '우리 가족은 사람마다 눈 색깔이 다르다.', 'szemszín · 눈 색깔', '가족 구성원마다 다르다는 의미를 살렸다.'],
];
const writing = translationPairs.flatMap(([id,level,page,hungarian,korean,hint,check])=>[
  [level,page,'한→헝',korean,hint,hungarian,check+'|장모음과 철자를 확인했다.','hu',id+'/ko-hu'],
  [level,page,'헝→한',hungarian,hint,korean,check+'|한국어로 자연스럽게 옮겼다.','ko',id+'/hu-ko'],
]);
const drills = [
["A2",15,"Réka fordítással ___. (foglalkozik, 현재)","foglalkozik","foglalkozom","foglalkoztok","foglalkoznak"],
["A2",20,"A garázsban állnak az ___. (autó, 나의, 여러 대)","autóim","autóm","autóid","autóink"],
["A1",154,"Ezt a könyvet minden este ___. (olvas, én)","olvasom","olvasok","olvasol","olvasni"],
["A1",156,"Nekem nagyon ___ a családom.","hiányzik","hiányzanak","hiányzol","hiányzom"],
["A1",168,"Lia jól ismeri ___. (ő)","őt","ő","engem","téged"],
["A1",169,"Ez a mi ___. (kutya)","kutyánk","kutyájuk","kutyátok","kutyája"],
["A1",170,"Tegnap még ___ kutyám, ma már nincs.","volt","van","lesz","voltam"],
["A1",172,"Tegnap vizet ___. (iszik, én)","ittam","iszom","ittál","ivott"],
["A1",173,"Mikor van a születésnapod? Május ___. (1.)","elsején","elseje","első","elsőn"],
["A1",174,"Holnap ___ benneteket. (vár, én)","várlak","várom","vártok","várnak"],
["A1",179,"Szépék otthon ___. (marad)","maradnak","marad","maradok","maradunk"],
["A1",182,"Az ablak ___ áll a szék. (옆에)","mellett","fölött","mögött","alatt"],
["A1",185,"A bögréket ___ a konyhába. (kivisz, mi)","kivisszük","kiviszünk","kiviszik","kiviszitek"],
["A1",188,"Este korán ___ aludni. (lefekszik, én, 과거)","lefeküdtem","lefekszem","lefeküdtél","lefeküdt"],
["A2",13,"Egy multinacionális ___ dolgozik. (cég)","cégnél","cégben","céghez","cégtől"],
["A2",14,"Milyen filmet ___? (néz, te)","nézel","nézed","nézi","néztek"],
["A2",18,"Annát ___ a filmek. (érdekel)","érdeklik","érdekli","érdekel","érdekelem"],
["A2",19,"Szeretem a magyar ___. (történelem)","történelmet","történelem","történelemt","történelemet"],
["A2",20,"Vannak magyar ___? (barát, te, 여러 명)","barátaid","barátod","barátaim","barátaitok"],
["A2",22,"A ___ Szegeden laknak. (부모님, 나의)","szüleim","szülőm","szülők","szüleid"],
["A2",26,"Ott áll a kék ___ fiú. (szem)","szemű","szemü","szemes","szemét"],
["A2",27,"Ki az a fehér ___ férfi? (ing)","inges","ingos","ingű","ingös"],
["A2",28,"Ez a könyv ___, az pedig az enyém. (Liza의 것)","Lizáé","Lizának","Lizát","Lizája"],
["A2",15,"Egy intenzív tanfolyamon ___ veszek.","részt","részből","résszel","résznek"],
];





// Each row provides an error-identification sentence and its correction.
const errorItems = [
["A1",164,"Én|január óta|itt|laksz.","laksz.","Én január óta itt lakom."],
["A1",170,"Tegnap|még|nincs|autóm.","nincs","Tegnap még nem volt autóm."],
["A2",18,"Pétert|nagyon|érdekli|a sportok.","érdekli","Pétert nagyon érdeklik a sportok."],
["A2",20,"Nekem|vannak|régi|könyved.","könyved.","Nekem vannak régi könyveim."],
["A1",154,"Én|ezt a könyvet|olvasok|este.","olvasok","Én ezt a könyvet olvasom este."],
["A1",157,"Mi|most|oroszul|tanulok.","tanulok.","Mi most oroszul tanulunk."],
["A1",168,"Lia|jól|ismeri|engem.","ismeri","Lia jól ismer engem."],
["A1",169,"Ez|a mi|kutyátok|itt.","kutyátok","Ez a mi kutyánk itt."],
["A1",170,"Nekem|ma|nem van|autóm.","nem van","Nekem ma nincs autóm."],
["A1",172,"Én|tegnap este|teát|ittál.","ittál.","Én tegnap este teát ittam."],
["A1",173,"A születésnapom|május|elseje|van.","elseje","A születésnapom május elsején van."],
["A1",174,"Én|holnap|várom|benneteket.","várom","Én holnap várlak benneteket."],
["A1",179,"Annáék|ma|otthon|marad.","marad.","Annáék ma otthon maradnak."],
["A1",185,"A bögréket|mi|kiviszük|a konyhába.","kiviszük","A bögréket mi kivisszük a konyhába."],
["A2",13,"Egy|multinacionális|cégban|dolgozik.","cégban","Egy multinacionális cégnél dolgozik."],
["A2",14,"Te|gyakran|nézsz|tévét.","nézsz","Te gyakran nézel tévét."],
["A2",15,"Én|fordítást|foglalkozom|mindennap.","fordítást","Én fordítással foglalkozom mindennap."],
["A2",18,"Annát|nagyon|érdekli|a filmek.","érdekli","Annát nagyon érdeklik a filmek."],
["A2",19,"Szeretem|a|magyar|történelemt.","történelemt.","Szeretem a magyar történelmet."],
["A2",20,"Neked|vannak|magyar|barátod?","barátod?","Neked vannak magyar barátaid?"],
["A2",22,"A szüleim|most|Szegeden|lakik.","lakik.","A szüleim most Szegeden laknak."],
["A2",26,"Az|a barna|haj|lány Zsuzsi.","haj","Az a barna hajú lány Zsuzsi."],
["A2",27,"A|fehér|ing|férfi ott áll.","ing","A fehér inges férfi ott áll."],
["A2",28,"Ez|a könyv|az enyémek|itt.","az enyémek","Ez a könyv az enyém itt."],
];
const grammarItems = [
["A1",164,"‘9월부터 지금까지’의 시작 시점을 나타내는 표현은?","szeptember óta","szeptemberig","szeptemberben","szeptemberre"],
["A1",168,"‘나를’에 해당하는 인칭대명사 형태는?","engem","én","nekem","velem"],
["A2",15,"‘나는 음악을 다룬다’라는 뜻이 되도록 foglalkozom에 붙이는 표현은?","zenével","zenét","zenéhez","zenétől"],
["A2",20,"‘네 친구들’에 해당하는 표현은?","barátaid","barátod","barátaim","barátaink"],
["A1",154,"어떤 목적어에는 정활용을 쓰나요?","ezt a könyvet","egy könyvet","három könyvet","valamit"],
["A1",157,"semmit을 목적어로 쓸 때 어떤 활용을 쓰나요?","부정 활용","정활용","-lak/-lek 활용","과거형"],
["A1",168,"3인칭 단수 ‘그를/그녀를’에 해당하는 목적격은?","őt","ő","Önt","vele"],
["A1",169,"kutyájuk의 소유자는 누구인가요?","그들","나","우리","너희"],
["A1",170,"현재의 소유를 부정할 때 쓰는 형태는?","nincs","nem volt","nem lesz","van"],
["A1",172,"ettem의 시제와 인칭은?","과거 1인칭 단수","현재 1인칭 단수","과거 2인칭 단수","과거 3인칭 단수"],
["A1",173,"사건이 발생하는 날짜를 묻는 의문사는?","Hányadikán?","Hányadika?","Hányan?","Hányszor?"],
["A1",174,"én이 친칭 2인칭을 목적어로 취할 때 쓰는 특수 어미는?","-lak/-lek","-nak/-nek","-ban/-ben","-val/-vel"],
["A1",179,"Szépék가 주어일 때 동사의 인칭은?","3인칭 복수","3인칭 단수","2인칭 복수","1인칭 복수"],
["A1",182,"‘책상 위쪽에’를 나타내는 표현은?","az asztal fölött","az asztal alatt","az asztal mellett","az asztal mögött"],
["A2",13,"장소를 뜻하는 ‘대학에서’의 형태는?","egyetemen","egyetemre","egyetemről","egyetemhez"],
["A2",14,"néz의 2인칭 단수 현재 부정 활용형은?","nézel","nézed","nézi","néztek"],
["A2",15,"foglalkozik의 보어를 묻는 표현은?","Mivel?","Kit?","Hova?","Kiből?"],
["A2",18,"Annát érdeklik a filmek.의 문법적 주어는?","a filmek","Annát","érdeklik","생략된 ő"],
["A2",19,"tó의 목적격 형태는?","tavat","tót","tavot","tókat"],
["A2",20,"autóim은 무엇을 나타내나요?","내 자동차 여러 대","네 자동차 한 대","우리 자동차 여러 대","그들의 자동차 한 대"],
["A2",22,"szüleim의 소유자는 누구인가요?","나","너","우리","그들"],
["A2",26,"‘파란 눈을 가진’에 해당하는 표현은?","kék szemű","kék szeme","kék szemét","kék szemes"],
["A2",27,"‘셔츠를 입은’의 inges에 쓰인 파생 접미사는?","-s","-i","-é","-ű"],
["A2",28,"Lizáé에서 -é는 어떤 역할을 하나요?","생략된 소유물을 가리킨다","직접목적어를 표시한다","여러 소유물을 표시한다","장소를 표시한다"],
];



const workbookGrammar = [["A1",94,95,"소유 접미사 인칭별 활용","모음 뒤에는 -m, -d, -ja/-je, -nk, -tok/-tek/-tök, -juk/-jük를 붙인다. 어말 a/e는 흔히 á/é로 길어진다. 자음 어간은 연결 모음과 3인칭 j의 유무를 함께 익힌다.","kutyám · kutyád · kutyája|kutyánk · kutyátok · kutyájuk|kertem · kerted · kertje|teraszom · teraszod · terasza","A kertünkben van egy nagy fa."],
["A1",94,96,"불규칙 소유형과 가족 호칭","일부 명사는 소유 접미사를 붙일 때 어간이 바뀐다. 가족 호칭은 특히 3인칭이나 복수 형태까지 확인한다.","dolog → dolgom|víz → vizem|fiú → fiam / fia|öcs → öcsém / öccse|édesanya → édesanyám / édesanyja|nagynéni → nagynéném / nagynénje","Az öcsém és a fiam együtt játszanak."],
["A1",97,98,"시제별 소유 표현과 부정","소유자는 -nak/-nek 또는 nekem, neked 등으로 나타낼 수 있다. 소유물에 인칭 표지를 붙인다. 현재 부정은 nincs, 과거는 nem volt, 미래는 nem lesz다.","(Nekem) van kutyám.|(Nekem) nincs kutyám.|Volt macskám. / Nem volt macskám.|Lesz papagájom. / Nem lesz papagájom.","Péternek nincs kutyája, de van macskája."],
["A1",98,99,"존재동사 van의 세 시제","현재 3인칭에서 명사·형용사가 서술어일 때는 van/vannak을 생략한다. 위치·존재를 나타낼 때는 쓰며, 과거와 미래에는 volt/lesz 계열을 쓴다.","vagyok · vagy · van|vagyunk · vagytok · vannak|voltam · voltál · volt · voltunk · voltatok · voltak|leszek · leszel · lesz · leszünk · lesztek · lesznek","Péter tanár. Most az iskolában van. Tegnap otthon volt."],
["A1",99,100,"목적격 인칭대명사와 생략","engem, téged, őt는 문맥상 분명하면 생략할 수 있고, 대조·강조할 때는 드러낸다. 1·2인칭과 3인칭·존칭 목적어에 따라 활용이 달라진다.","engem · téged|minket / bennünket · titeket / benneteket|Önt · Önöket|őt · őket","Ismersz engem? / Ismered őt? / Csak téged kereslek."],
["A1",100,102,"1인칭 단수 과거의 규칙형과 불규칙형","과거 표지 -t/-tt 뒤에 1인칭 단수 어미를 붙인다. 이 인칭에서는 정·부정 활용의 기본 형태가 같다. -ik 동사와 어간이 바뀌는 동사를 구별한다.","néz → néztem|segít → segítettem|játszik → játszottam|jön → jöttem|iszik → ittam|alszik → aludtam","Tegnap a levelet írtam, utána pedig teát ittam."],
["A1",102,103,"친칭 목적어와 -lak/-lek","주어가 én이고 목적어가 téged 또는 titeket/benneteket이면 -lak/-lek를 쓴다. 존칭 Önt/Önöket은 일반 정활용을 쓴다.","vár → várlak|ismer → ismerlek|hall → hallak|meghívlak téged / meghívom Önt","Várlak benneteket az állomáson."],
["A1",103,104,"날짜 읽기 Hányadika? / Hányadikán?","오늘이 며칠인지와 사건이 며칠에 일어나는지에 서로 다른 형태를 쓴다. 1일은 예외형을 익힌다.","május 1. → május elseje|május 1-jén → május elsején|január 6. → január hatodika|január 6-án → január hatodikán","Ma január hatodika van. Január hatodikán utazom."],
["A1",104,104,"가족이나 일행을 나타내는 -ék","이름이나 친족 호칭에 -ék를 붙여 그 사람과 가족 또는 일행을 가리킨다. 주어로 쓰면 동사는 복수형이다.","Juli → Juliék|Anna → Annáék|anya → anyáék|a Szép család → Szépék","Juliék a nagymamánál ebédelnek."],
["A1",105,106,"위치 후치사와 위치 묻기","Hol?에 답할 때 공간 기준인 명사 뒤에 후치사를 둔다. 두 기준 사이를 나타낼 때는 A és B között 형식을 쓴다.","a ház előtt / mögött|az asztal alatt / fölött|a hotel mellett|a hotel és a pályaudvar között","A kép az ágy fölött van."],
["A1",106,107,"-s·-sz·-z 동사의 정활용 동화","정활용 어미가 j로 시작하는 형태에서는 어간의 s/sz/z와 j가 동화된다. -i 계열처럼 j가 없는 형태에서는 이 동화가 일어나지 않는다.","olvas + ja → olvassa|visz + jük → visszük|néz + jük → nézzük|főz + jük → főzzük","A levest főzzük, közben a híradót nézzük."],
["A1",108,110,"소유문의 초점과 전체·부분 부정","소유물이나 소유자를 대조하면 그 성분이 동사 바로 앞에 온다. 소유 자체를 부정할 때는 nincs 등을, 특정 성분을 대조할 때는 nem … hanem …을 쓴다.","Péternek van kutyája.|Péternek kutyája van.|Péternek nincs kutyája.|Nem Péternek van kutyája, hanem Annának.","Nem macskám van, hanem kutyám."],
["A1",111,112,"의문문·조동사 문장의 초점 어순","의문사나 강조할 성분을 활용된 동사 앞에 둔다. 조동사와 부정사의 순서는 어느 성분을 강조하느냐에 따라 달라질 수 있다. 부정이나 의문사 초점 뒤에서는 동사 접두사가 분리되기도 한다.","Kinek akarsz telefonálni?|Nem tudok síelni.|Síelni nem tudok.|Mikor kelsz fel?","Két tortát szeretnénk kérni. / Szeretnénk két tortát kérni."],
["A2",6,7,"공부하고 일하는 장소의 격어미","Hol?의 기본 선택은 장소·건물에 -ban/-ben, 일부 기관에 -n 계열, 회사·조직·매체에 -nál/-nél이다. 기관 이름과 격어미를 묶어 익힌다.","iskolában · bankban|egyetemen · a postán|a rendőrségen · a városházán|egy cégnél · a rádiónál","Az egyetemen tanulok, a hétvégén pedig egy étteremben dolgozom."],
["A2",7,9,"동사 유형과 정·부정 목적어 구별","타동사는 Kit?/Mit?에 답하는 목적격을 취할 수 있다. 무목적어와 불특정 목적어는 부정 활용, 정관사·고유명사·지시사나 melyik으로 특정된 목적어는 정활용이 일반적이다.","várok / egy buszt várok|ezt a buszt várom|Kit ismersz?|Melyik diákot ismered?","Egy könyvet olvasok. Ezt a könyvet már ismerem."],
["A2",10,12,"현재형 활용표: 규칙형·-ik·불규칙","어간 끝이 s/sz/z인 동사의 부정 활용 2인칭 단수는 -l 계열이다. 일부 -ik 동사의 1인칭 단수에는 두 어형이 쓰인다. megy, jön, van은 인칭별로 익힌다.","vársz · nézel · internetezel|lakom / lakok|megyek · mész · megy|jövök · jössz · jön|vagyok · vagy · van","Mit nézel? / Ezt a filmet nézed?"],
["A2",13,14,"어간 모음이 탈락하는 동사","érez, javasol, érdekel 등은 일부 활용에서 마지막 어간 모음을 떨어뜨린다. 모음 탈락 여부는 동사와 인칭에 따라 다르다.","érez → érzek / érzem|javasol → javaslok / javaslom|érdekel → érdekel / érdekli|végez → végzek","Annát érdeklik a filmek. Engem a történelem érdekel."],
["A2",15,15,"불규칙 목적격의 네 가지 형태","-t 앞에서 모음이 탈락하거나 짧아지며, 일부 명사에는 v가 나타난다. -alom/-elem 계열의 목적격도 함께 익힌다.","forgalom → forgalmat|torony → tornyot|kéz → kezet|ló → lovat|tó → tavat","A téren egy szobrot látok."],
["A2",16,17,"소유물이 여럿일 때 -i","소유 대상이 복수이면 -i가 포함된 형태를 쓴다. 자음 어간에는 -ai/-ei/-jai/-jei가 나타날 수 있다. barát와 szülő처럼 예외인 어형을 따로 익힌다.","autóim · autóid · autói|rokonaim · rokonaid · rokonai|testvéreim · testvéreid · testvérei|barátaim · szüleim","A szüleim Pécsen laknak, a barátaim Budapesten."],
["A2",17,18,"외모와 복장 묘사: -ú/-ű와 -s","신체 특징에는 -(j)ú/-(j)ű 계열을, 의복이나 장신구에는 -s 계열을 쓰는 표현을 익힌다. -s의 연결 모음은 어휘별로 확인한다.","kék szem → kék szemű|barna haj → barna hajú|piros ing → piros inges|fehér öltöny → fehér öltönyös","A barna hajú lány egy piros inges fiúval beszélget."],
["A2",18,19,"생략한 소유물을 가리키는 -é","이미 언급한 소유물을 반복하지 않을 때 소유자 표현에 -é를 붙인다. 인칭대명사에 대응하는 소유 대명사 형태도 쓰인다.","Liza → Lizáé|az apukám → az apukámé|enyém · tied/tiéd · övé|miénk · tietek/tiétek · övék","Az az autó Lizáé. Ez az autó az enyém."],
["A2",19,20,"자동사와 함께 쓰는 보어","자동사는 직접목적어 없이 쓰일 수 있지만 동사마다 결합하는 격이나 의문사가 다르다.","foglalkozik vmivel → Mivel?|találkozik vkivel → Kivel?|részt vesz vmin → Min?|hasonlít vkire → Kire?|költözik valahova → Hova?","Egy tanfolyamon veszek részt, és új emberekkel találkozom."],
["A2",20,21,"타동사와 목적격 결합","직접목적어에 -t 계열을 붙이고, 목적어가 특정되는지에 따라 동사를 활용한다. 일부 동사는 다른 보어도 함께 취한다.","lakást keres|egy autót bérel|hallgatja a szimfóniát|bemutatja Annát a barátainak","Lakást keresek, de ezt a lakást már ismerem."],
["A2",21,22,"초점 위치와 질문·답변","교재의 기본 패턴은 의문사, 새 정보, 대조되는 표현이 활용 동사 바로 앞에 오는 것이다. 같은 문장에서도 질문에 따라 초점이 바뀐다.","Ki tanul magyarul? → Anna.|Mióta tanul magyarul? → Szeptember óta.|Milyen nyelven tanul Anna? → Magyarul.|Anna nem angolul, hanem magyarul tanul.","Szeptember óta tanulok magyarul. / Szeptember óta magyarul tanulok."]].map(([level,page,last,title,rule,forms,example]) => Object.assign([level,page,title,rule,forms,example,level+' 문법교재 인쇄 '+page+(last===page?'':'~'+last)+'쪽'], {source:'workbook',last}));

const workbookMatches = [
  [2,0,1],[3,2],[1,4],[4,5],[6,6],[5,7],[7,8],[8,9],[9,10],[10,11],
  [11,13],[0,14],[12,15],[13,16],[14,17],[15,18],[16,19],[17,20],[18,21,22],[19,23]
];
const combinedWorkbookIndexes = new Set();
const grammarSaveAliases = {};
for (const [mainIndex,...workbookIndexes] of workbookMatches) {
  const original=grammar[mainIndex];
  const notes=workbookIndexes.map(index=>workbookGrammar[index]);
  for(const index of workbookIndexes) combinedWorkbookIndexes.add(index);
  const saveKey=original.slice(0,3).join('/');
  grammarSaveAliases[saveKey]=notes.map(note=>'workbook/'+note.slice(0,3).join('/'));
  const forms=[...new Set(notes.flatMap(note=>note[4].split('|')))];
  const merged=[...original];
  merged[3]=notes.map(note=>note[3]).join(' '+String.fromCharCode(10)+String.fromCharCode(10)).trim();
  merged[4]=forms.join('|');
  merged[5]=[...new Set([original[5],...notes.map(note=>note[5])])].join('|');
  merged.source='shared';
  grammar[mainIndex]=merged;
}
grammar.push(...workbookGrammar.filter((_,index)=>!combinedWorkbookIndexes.has(index)));


