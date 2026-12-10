import type { LessonPage, LessonQuestion } from "./lessons.ts";

const virtualCardReferences = {
  stripeVirtualCards: {
    id: "stripe-issuing-virtual-cards",
    title: "Virtual cards with Issuing",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/cards/virtual",
    accessedAt: "2026-12-10",
  },
  stripeSpendingControls: {
    id: "stripe-issuing-spending-controls",
    title: "Issuing spending controls",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/controls/spending-controls",
    accessedAt: "2026-12-10",
  },
  stripeDisputes: {
    id: "stripe-issuing-disputes",
    title: "Issuing disputes",
    publisher: "Stripe Documentation",
    url: "https://docs.stripe.com/issuing/purchases/disputes",
    accessedAt: "2026-12-10",
  },
  emvTokenization: {
    id: "emv-payment-tokenisation",
    title: "EMV Payment Tokenisation",
    publisher: "EMVCo",
    url: "https://www.emvco.com/emv-technologies/payment-tokenisation/",
    accessedAt: "2026-12-10",
  },
  pciDss: {
    id: "pci-dss-overview",
    title: "PCI Data Security Standard (PCI DSS)",
    publisher: "PCI Security Standards Council",
    url: "https://www.pcisecuritystandards.org/standards/pci-dss/",
    accessedAt: "2026-12-10",
  },
  euInterchange: {
    id: "eu-regulation-2015-751",
    title: "Regulation (EU) 2015/751 on interchange fees for card-based payment transactions",
    publisher: "European Parliament and Council of the European Union",
    url: "https://eur-lex.europa.eu/eli/reg/2015/751/oj/eng",
    accessedAt: "2026-12-10",
    publishedAt: "2015-04-29",
  },
};

const lessonId = "virtual-card-operations-chapter-1-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Yon kat vityèl se yon kalifikasyon, se pa yon rezo peman apa",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Fè diferans ant yon kalifikasyon kat vityèl, yon rezo kat, yon enstitisyon ki emèt kat, yon jeton bous dijital ak yon kont machann.",
      "Montre òganizasyon ki kreye, administre, aksepte epi trete yon tranzaksyon ak kat vityèl.",
      "Idantifye kiyès ki posede dosye a anvan ou bay yon moun responsablite pou yon refi, yon ekspozisyon done oswa yon litij.",
    ],
    paragraphs: [
      "Yon kat vityèl se yon kalifikasyon kat peman ki reprezante epi jere nimerikman, olye yo livre l kòm yon kat fizik an plastik. Mo “vityèl” la dekri fòm kalifikasyon an; li pa vle di gen yon rezo peman apa ni li pa garanti tranzaksyon an pi an sekirite. Yon kat vityèl ka toujou pase nan aranjman akseptasyon kat ki enplike yon moun ki gen kat la oswa yon anplwaye, yon pwogram oswa platfòm, yon enstitisyon ki emèt kat la, yon pwosesè, yon rezo kat, machann nan ak bank akizitè machann nan. Nan kèk pwogram, yon sèl konpayi jwe plizyè wòl; nan lòt yo, wòl yo separe pami plizyè founisè ki gen kontra.",
      "Enstitisyon ki emèt kat la bay kont kat la oswa kalifikasyon peman an, epi li pran desizyon otorizasyon sou kont lan oswa delege yo. Yon manadjè pwogram ka konfigire pwodwi a, enskri moun ki gen kat, bay kontwòl epi ofri sipò, men pouvwa li genyen toutbon depann de akò li ak enstitisyon ki emèt kat la ak aranjman teknik la. Yon pwosesè okipe fonksyon mesaj, kont oswa pwogram ki defini. Rezo kat la bay règ patisipasyon ak sèvis rezo. Machann nan aksepte kalifikasyon an epi soumèt tranzaksyon an atravè relasyon li ak bank akizitè a. Pati ki gen mak li parèt nan yon aplikasyon an pa nesesèman enstitisyon ki emèt kat la, rezo a, gadyen an, ni pati ki pran tout desizyon yo.",
      "Yo souvan sèvi ak kalifikasyon kat vityèl pou acha biznis, abònman, depans anplwaye, acha akizisyon oswa peman bay yon founisè yon sèl fwa. Kontwòl pwodwi a ka gen ladan limit montan, restriksyon sou kategori machann, restriksyon peyi, restriksyon chanèl oswa bidjè pou chak moun ki gen kat. Sa yo se fonksyon konfigirasyon, yo pa karakteristik inivèsèl tout kat vityèl genyen. Pa egzanp, dokiman Issuing Stripe la dekri kat vityèl ki kreye ak sèvis Issuing li a ak kontwòl depans apa. Sa se prèv sou yon aplikasyon espesifik, se pa yon règ ki di tout enstitisyon ki emèt kat yo ofri menm paramèt oswa menm konpòtman pa defo.",
      "Ou dwe fè diferans tou ant yon nimewo kat vityèl ak yon jeton peman EMV. Yon kat vityèl ka sèvi ak yon PAN yo emèt pou itilizasyon dijital; yon bous dijital oswa yon tranzaksyon machann ki itilize jetonizasyon ka sèvi ak yon Jeton Peman EMV ki ranplase yon PAN epi ki ka limite ak yon machann, yon aparèy oswa yon senaryo peman. Lòt founisè sèvi ak mo “jeton” pou pwòp referans pa yo. Mande ki kalifikasyon egzak yo te soumèt ak ki spesifikasyon oswa sistèm ki defini l. PCI DSS aplike selon done yon antite estoke, trete, transmèt oswa ka enfliyanse sekirite yo, se pa sèlman selon si kat la vityèl.",
      "Lè yon tranzaksyon echwe, prepare yon kat wòl anvan ou ekri yon konklizyon. Repons otorizasyon an soti nan chemen desizyon bò enstitisyon ki emèt kat la; resi machann nan dekri yon evènman nan kesye a; yon evènman pwosesè dekri sa sistèm sa a te resevwa; epi dosye peman bank akizitè a konsène finansman machann nan. Dosye sa yo reponn kesyon diferan. Yon bon ankèt konekte yo ak referans ak lè ki apwouve, separe reyalite yo obsève ak sipozisyon, epi voye kesyon ki poko rezoud la bay patisipan ki posede pwochen dosye ki gen otorite a.",
    ],
    definitions: [
      { term: "Kat vityèl", explanation: "Yon kalifikasyon kat peman yo emèt pou itilizasyon dijital; kontwòl ak sik lavi li depann de enstitisyon ki emèt kat la ak pwogram nan." },
      { term: "Enstitisyon ki emèt kat la", explanation: "Enstitisyon ki emèt yon kalifikasyon kat epi ki responsab fonksyon kont ak otorizasyon bò pa li, dapre aranjman ki aplikab yo." },
      { term: "Manadjè pwogram", explanation: "Yon founisè ki ka okipe fonksyon pwodwi, enskripsyon, kontwòl oswa sipò dapre yon akò espesifik ak enstitisyon ki emèt kat la oswa pwogram nan." },
      { term: "Jeton Peman EMV", explanation: "Yon valè peman apa ki ranplase yon PAN nan tranzaksyon ki sipòte l epi ki ka limite ak yon domèn itilizasyon defini." },
    ],
    tables: [{
      title: "Patisipan diferan, prèv diferan",
      headers: ["Wòl", "Responsablite tipik", "Prèv pou mande"],
      rows: [
        ["Enstitisyon ki emèt kat la", "Kalifikasyon an ak otorizasyon kont lan", "Evènman enstitisyon an, repons otorizasyon, eta kalifikasyon an"],
        ["Manadjè pwogram", "Konfigirasyon pwogram nan ak operasyon moun ki gen kat yo", "Règleman kontwòl, istwa konfigirasyon, dosye sipò"],
        ["Pwosesè", "Trete teknikman fonksyon defini yo epi delivre evènman yo", "ID evènman pwosesè yo, lè yo, eta livrezon"],
        ["Machann / bank akizitè", "Akseptasyon, kaptire, konpansasyon ak dosye bò machann nan", "Resi machann, kaptire, konpansasyon, prèv litij"],
      ],
    }],
    exercise: "Chwazi yon senaryo acha ak kat vityèl. Trase apa chemen mesaj yo ak chemen lajan an, mete non yon òganizasyon sèlman lè yon sous apiye sa, epi bay yon dosye chak wòl ka konfime ak otorite.",
    references: [
      virtualCardReferences.euInterchange,
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Sik lavi kalifikasyon an ak fason pou manyen l an sekirite",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Swiv yon kat vityèl depi kreyasyon rive nan sispansyon, ranplasman ak fèmti.",
      "Fè diferans ant eta kont lan, eta kat la ak eta jeton an.",
      "Diminye ekspozisyon PAN ak done otantifikasyon sansib nan operasyon yo.",
    ],
    paragraphs: [
      "Sik lavi yon kat vityèl souvan gen ladan enskripsyon nan pwogram nan, asosiyasyon ak moun ki gen kat la, kreyasyon kalifikasyon an, aktivasyon oswa disponiblite, itilizasyon pou otorizasyon, sispansyon oswa ranplasman, epi fèmti. Lòd etap yo ak kontwòl ki disponib yo varye selon enstitisyon ki emèt kat la. Gen API ki kreye yon kat vityèl ki ka sèvi tousuit; lòt pwogram mande verifikasyon, aktivasyon oswa yon revizyon kontwòl anvan sa. Nan konsepsyon operasyonèl la, reprezante dosye moun ki gen kat la, kalifikasyon kat la, kont ki anba l la ak nenpòt jeton rezo kòm objè apa, paske chanje eta youn pa nesesèman mete eta lòt yo ajou.",
      "Yon sik lavi solid anrejistre kiyès ki te mande yon aksyon, ki pèmisyon ki te otorize l, kilè li te pran efè ak ki sistèm ki te konfime chanjman an. Nan jounal nòmal yo, sèvi ak ID objè ki pa sansib ak referans maske ki apwouve. Pa janm konsidere nimewo kat la kòm yon idantifyan kliyan ki p ap chanje. Yon kalifikasyon ranplasman ka gen yon lòt PAN pandan relasyon biznis la rete menm jan; yon jeton bous dijital ka gen pwòp eta pwovizyonman pa l. Verifye pwosedi enstitisyon ki emèt kat la ak sèvis jeton an anvan ou sipoze fèmen yon objè ap dezaktive tout kalifikasyon ki asosye avè l.",
      "Aksè ak done se yon limit kontwòl. Stripe rekòmande pou limite rekipere detay kat vityèl ki pa maske ak mwayen ekspozisyon ki sipòte epi ki konfòm, tankou Dashboard li a oswa Issuing Elements; dokiman li yo avèti rekipere oswa ekspòte done atravè API mande bon jan pwoteksyon lè y ap estoke yo, epi se pa tout metòd ekspozisyon ki konfòm ak PCI DSS. Sa montre yon modèl kontwòl ki espesifik ak yon aplikasyon. PCI SSC dekri PCI DSS kòm yon baz minimòm pou antite ki estoke, trete oswa transmèt done moun ki gen kat oswa done otantifikasyon sansib, ansanm ak antite ki ka enfliyanse sekirite anviwònman done moun ki gen kat la. Lefèt ke yon pwodwi vityèl pa etabli poukont li yon egzanpsyon.",
      "Jetonizasyon peman EMV se yon lòt sik lavi; se pa yon lòt non pou emèt yon kat vityèl. EMVCo dekri kijan yo ranplase yon PAN ak yon jeton apa ki ka limite ak yon machann, yon aparèy oswa yon senaryo peman. Pwovizyonman, sispansyon ak ranplasman jeton an depann de pwogram jeton an ak patisipan li yo. Yon machann ka sèvi tou ak yon jeton prive nan kès sekirize li, ki reprezante sèlman yon kalifikasyon li konsève nan pwòp sistèm li. Moun k ap mennen ankèt pa dwe dedui se yon jeton EMV yo te itilize apati yon ikòn aplikasyon, yon nimewo maske oswa mo “jeton” nan tablodbò yon machann.",
      "Pou yon gid operasyonèl, defini sous verite pou chak eta: eta kat bò enstitisyon ki emèt la, eta moun ki gen kat la, eta jeton an, repons otorizasyon an ak finisman tranzaksyon an. Anrejistre lè evènman an te fèt ak lè sistèm pa w la te resevwa l, paske evènman ki rive anreta oswa an doub ka konplike liy tan an. Limite aksè ak done kat selon wòl, siveye rekipere done ak chanjman konfigirasyon, epi sèvi ak yon anviwònman tès ki apwouve pou fòmasyon. Si gen yon ensidan sekirite, konsève prèv yo epi suiv pwosesis ensidan ak rapò òganizasyon an olye ou kopye detay kat nan tikè jeneral.",
    ],
    definitions: [
      { term: "Eta sik lavi kat la", explanation: "Yon estati founisè a defini, tankou an atant, aktif, sispann, ranplase oswa fèmen; pou konnen sans egzak la, fòk ou konsilte dokiman founisè a." },
      { term: "PAN", explanation: "Nimewo kont prensipal ki asosye ak yon kont kat peman; dwe pwoteje selon egzijans sekirite done ki aplikab yo." },
      { term: "Sik lavi jeton", explanation: "Pwovizyonman, itilizasyon, sispansyon, ranplasman oswa efasman yon jeton pa patisipan ki responsab pwogram jeton sa a." },
    ],
    tables: [{
      title: "Pa melanje dosye sik lavi yo",
      headers: ["Objè", "Egzanp kesyon", "Prèv ki gen otorite"],
      rows: [
        ["Moun ki gen kat la", "Èske moun oswa anplwaye sa a te otorize pou pwogram nan?", "Dosye enskripsyon ak aksè ki apwouve"],
        ["Kat vityèl", "Èske kalifikasyon sa a te aktif nan lè otorizasyon an?", "Dosye kat enstitisyon ki emèt la ak lè aplikasyon an te pran efè"],
        ["Jeton peman", "Èske yo te soumèt yon jeton, e ki domèn/eta li te genyen?", "Dosye enstitisyon ki emèt la oswa sèvis jeton an"],
        ["Tranzaksyon", "Èske yo te otorize l, kaptire l oswa mete l an litij?", "Dosye evènman enstitisyon ki emèt la, pwosesè a, bank akizitè a ak rezo a"],
      ],
    }],
    exercise: "Ekri yon lis verifikasyon sik lavi ki bay yon responsab ak yon sous estati ki gen otorite pou moun ki gen kat la, kat la, jeton an ak tranzaksyon an. Idantifye kote yon evènman sispansyon ta ka rive anreta oswa pa gaye nan lòt sistèm yo.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Kontwòl otorizasyon, limit ak yon kalkil rezoud",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Eksplike kijan kontwòl sou machann, jewografi, chanèl ak montan ka limite itilizasyon kat la.",
      "Kalkile bidjè ki rete a dapre yon règleman ipotetik ki byen defini.",
      "Idantifye sa yon kontwòl pa garanti.",
    ],
    paragraphs: [
      "Kontwòl kat vityèl yo ta dwe tradui objektif biznis la an yon règleman otorizasyon ki ka teste. Yon kat akizisyon pou yon founisè yo nonmen ka bezwen yon restriksyon sou founisè oswa machann nan, yon lajan defini, yon plafon montan, yon dat ekspirasyon ak yon responsab idantifye. Yon kat depans anplwaye ka sèvi pito ak yon alokasyon pou kategori, yon bidjè chak jou oswa chak mwa, yon lis peyi otorize oswa yon règ pou prezans fizik kat la. Règ ki pi restriksyon an pa otomatikman pi bon: yon kòd kategori ki twò etwat ka bloke acha lejitim, tandiske yon plafon ki twò laj ka pèmèt depans moun pa t prevwa. Chwazi kontwòl yo selon risk ak pwosesis travay la, epi teste ni apwobasyon nou espere yo ni refi nou espere yo.",
      "Dokiman Issuing Stripe la se yon egzanp konkrè kontwòl ki ka konfigire: li dekri kategori machann ki otorize oswa bloke, peyi, idantifyan machann nan ka kote fonksyon an disponib yon fason limite, règ sou prezans kat la, ak limit depans nan nivo kat oswa moun ki gen kat la. Li mansyone tou detay aplikasyon tankou limit nan lajan kat la, entèval ki baze sou dat ki kòmanse a minui UTC, ak yon rasanbleman depans ki fèt ak pi bon efò epi ki ka pran reta. Reyalite sa yo espesifik ak pwodwi Stripe la; pa kopye yo kòm règ inivèsèl rezo kat. Pou yon lòt enstitisyon ki emèt kat, sèvi ak dokiman API ak kontra li ki ajou.",
      "Kalkil demonstratif: yon òganizasyon fikse yon bidjè chak semèn ipotetik 300 inite pou yon kat vityèl yo bay yon moun. Kat la deja gen 240 inite depans konfime nan menm entèval la. Yon nouvo otorizasyon 80 inite ta fè total la rive 320; kidonk yon limit strik ta dwe rejte l si kontwòl enstitisyon ki emèt kat la sèvi ak menm entèval la, menm konvèsyon lajan ak menm definisyon depans lan. Plas nominal ki rete a se 300 − 240 = 60 inite. Rezilta a toujou depann de sa enstitisyon an konte, lè tranzaksyon an fèt, anilasyon yo, otorizasyon anplis ak nenpòt reta nan rasanbleman depans lan.",
      "Fè diferans ant kontwòl otorizasyon ak evènman tranzaksyon ki vini apre. Enstitisyon ki emèt kat la ka apwouve yon otorizasyon, epi pita yon kaptire, yon poubwa, yon livrezon pasyèl oswa yon ajisteman nan konpansasyon ka chanje montan final la. Stripe fè konnen poubwa ak frè anplis ka anrejistre pita epi depase limit depans lan. Se poutèt sa, limit la se yon kontwòl nan moman otorizasyon an, li pa yon pwomès depans final ki regle a pap janm depase montan sa a. Siveyans ak rekonsilyasyon ta dwe konpare montan ki otorize, kaptire, pase nan konpansasyon ak ranbouse.",
      "Yon règleman kontwòl dwe fasil pou revize: anrejistre objektif biznis la, responsab la, montan limit la ak entèval la, lajan an, dimansyon machann yo, itilizasyon ki eskli yo, dat aplikasyon an ak apwobasyon an. Defini sa k ap pase lè règleman an chanje ak fason pou evalye tranzaksyon ki deja egziste yo. Pa mete kle sekrè, PAN konplè oswa CVC nan tikè konfigirasyon. Teste chanjman règleman yo nan yon anviwònman tès ki otorize, obsève evènman otorizasyon an epi konfime sans tèm founisè a anvan deplwaman. Yon kontwòl moun pa ka obsève oswa esplike difisil pou verifye; li ka ogmante risk fwod epi lakòz refi ki pa nesesè.",
    ],
    formulas: [{
      expression: "Plas nominal ki rete = limit entèval la − depans konfime nan menm entèval la",
      explanation: "Aritmetik sa a valab sèlman si limit la ak depans lan gen menm lajan, menm entèval ak menm metòd rasanbleman depans founisè a defini.",
      variables: [
        { symbol: "L", meaning: "Limit ki konfigire pou entèval ki konsène a." },
        { symbol: "S", meaning: "Depans enstitisyon ki emèt kat la konte sou menm limit sa a." },
      ],
      workedCalculation: "Pou L = 300 inite ak S = 240 inite, plas nominal ki rete a se 60 inite; yon otorizasyon 80 inite ta depase règleman ipotetik la pa 20 inite.",
    }],
    tables: [{
      title: "Kontwòl, objektif ak risk ki rete",
      headers: ["Kontwòl", "Sa li itil pou", "Sa li pa anpeche poukont li"],
      rows: [
        ["Limit montan ak entèval", "Limite depans pwogram nan gen entansyon fè", "Ajisteman kaptire anreta oswa rasanbleman ki pa kòrèk"],
        ["Restriksyon machann/kategori", "Limite kote yo aksepte yon otorizasyon", "Move klasifikasyon, kont konpwomèt oswa erè règleman"],
        ["Restriksyon peyi/chanèl", "Diminye ekspozisyon nan kontèks itilizasyon ki pa apwouve", "Erè konfigirasyon enstitisyon oswa founisè a"],
        ["Ekspirasyon ak sispansyon", "Limite peryòd nouvo itilizasyon posib", "Tranzaksyon ki deja otorize oswa eta jeton ki apa"],
      ],
    }],
    exercise: "Avèk limit 300 inite a ak 240 inite depans konfime a, kalkile plas nominal ki rete a epi deside kijan pou trete yon demann 80 inite. Apre sa, site twa detay sou founisè a ou dwe verifye anvan ou prevwa rezilta otorizasyon an toutbon.",
    references: [
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeVirtualCards,
    ],
  },
  {
    id: "",
    title: "Laboratwa ka: konpwomèt kat founisè epi konteste tranzaksyon",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Rekonstwi yon sispèk move itilizasyon kat vityèl apati dosye plizyè patisipan posede.",
      "Fè diferans ant yon otorizasyon ak yon tranzaksyon kaptire ki kalifye pou pwosesis litij.",
      "Konsève prèv san ekspoze sekrè kat ni deklare yon rezilta responsablite ki pa apiye.",
    ],
    paragraphs: [
      "Senaryo demonstratif: yon konpayi kreye yon kat vityèl pou yon founisè lojisyèl epi mete yon bidjè chak mwa sou li. Yon anplwaye rapòte yon tranzaksyon li pa rekonèt epi li mande sipò pou “anile peman kat la”. Pa prese konkli yo te vòlè kalifikasyon an oswa tranzaksyon an ka konteste. Premyèman, detèmine si dosye a se yon otorizasyon, yon kaptire, yon ranbousman oswa yon evènman konpansasyon ki deja anrejistre. Yon otorizasyon annatant ak yon tranzaksyon fini se prèv diferan; remèd ki disponib yo depann de estati a, règ enstitisyon ki emèt kat la, règ rezo a, lwa lokal ak kontra pwogram nan.",
      "Konsève ID kat la oswa referans maske ki apwouve a, idantifyan moun ki gen kat la ak pwogram nan, montan, lajan, deskripsyon machann nan, idantifyan machann nan si li disponib, chanèl, peyi, lè yo, repons otorizasyon an ak konfigirasyon kontwòl ki te an vigè nan moman sa a. Kenbe ID evènman enstitisyon ki emèt kat la ak pwosesè a san chanje. Pa mete PAN konplè, CVC, kòd pas yon sèl fwa oswa kle API sekrè nan yon tikè ensidan nòmal. Mande enstitisyon ki emèt kat la oswa founisè pwogram nan ki fòm kalifikasyon yo te soumèt epi si te gen yon jeton; sèvi ak chanèl otorize yo pou prèv sansib.",
      "Apre sa, konpare demann nan ak objektif ki te apwouve a ak règleman kontwòl la. Èske machann nan te prevwa? Èske deskripsyon machann nan te diferan ak non komèsyal founisè a? Èske yon règ kategori oswa peyi te aktif? Èske moun ki gen kat la oswa apwobatè a te chanje yon limit yon ti tan anvan evènman an? Sa yo se kesyon ankèt, se pa prèv move konduit. Sèvi ak tras verifikasyon konfigirasyon an ak dosye otorizasyon ki enpòtan bò enstitisyon ki emèt kat la, epi matche referans tranzaksyon an ak prèv kaptire ak konpansasyon. Si yo poko kaptire evènman an, chemen litij la ka poko disponib.",
      "Gid litij Issuing Stripe la di yo pa ka konteste yon otorizasyon atravè pwosesis sa a epi yo ka depoze yon litij apre otorizasyon an fin konplete epi biznis akizitè a fin kaptire tranzaksyon an. Gid la dekri tou egzijans espesifik rezo a, delè pou prèv ak posiblite pou yo rejte soumèt ki pa valab oswa ki fèt anreta. Konsidere sa kòm pwosesis Stripe dokimante a, pa kòm yon delè oswa règ legal inivèsèl. Enstitisyon ki responsab emisyon kat la oswa pwogram nan dwe bay pwosesis litij ki aplikab pou pwodwi kat la ak jiridiksyon an.",
      "Yon nòt ka ki ka defann separe reyalite konfime ak ipotèz: “Dosye enstitisyon an montre yon otorizasyon 82 inite a 14:02 UTC” se yon reyalite si dosye a apiye l; “kont founisè a te konpwomèt” rete yon ipotèz jiskaske gen prèv. Si yo kaptire tranzaksyon an, suiv pwosesis litij enstitisyon ki emèt kat la san pèdi tan, mete dosye kòmann, livrezon, aksè ak korespondans ki enpòtan, epi pa chanje jounal yo. Si se yon otorizasyon sèlman, mande founisè a ki opsyon ki genyen pou anile, tann li ekspire oswa sispann kat la. Konklizyon final la ta dwe di sa yo konnen, sa ki poko verifye, kiyès ki responsab pwochen aksyon an ak ki prèv ki ta chanje konklizyon an.",
    ],
    examples: [{
      title: "Lòd prèv pou yon chaj moun pa rekonèt",
      illustrative: true,
      steps: [
        "Bloke oswa limite kalifikasyon an atravè kontwòl founisè a apwouve a, pandan w ap verifye efè sa genyen sou tranzaksyon ki deja otorize.",
        "Matche otorizasyon ak repons enstitisyon ki emèt kat la ak evènman pwosesè a, avèk idantifyan ak lè ki apwouve.",
        "Detèmine si gen dosye kaptire ak konpansasyon, epi konpare montan an ak nenpòt ranbousman oswa ajisteman.",
        "Si tranzaksyon an kalifye, soumèt litij la atravè pwosesis enstitisyon ki emèt kat la oswa pwogram nan genyen kounye a, epi konsève referans soumèt la.",
      ],
      conclusion: "Yon otorizasyon sispèk, yon tranzaksyon kaptire ak yon litij ki reyisi se twa eta diferan.",
    }],
    exercise: "Ekri yon rezime ensidan ki gen twa reyalite konfime, twa ipotèz, prèv ki nesesè pou teste chak ipotèz ak pwochen pati ki responsab la. Pa mete kalifikasyon konplè ni deklare kiyès ki responsab.",
    references: [
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.pciDss,
    ],
  },
  {
    id: "",
    title: "Revizyon operasyonèl, glosè ak evalyasyon konesans",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Rezime kijan emisyon kat vityèl, kontwòl, otorizasyon ak tretman litij mache ansanm.",
      "Sèvi ak sous yo pou verifye yon konklizyon sou operasyon kat vityèl.",
      "Esplike poukisa fòk verifye dokiman pwodwi ak règ ki espesifik ak jiridiksyon an.",
    ],
    paragraphs: [
      "Yon pwogram kat vityèl se yon aranjman peman ki gen règ, se pa sèlman yon ekran ki montre yon nimewo. Moun k ap jere l dwe konnen kiyès ki emèt kalifikasyon an, kiyès ki kontwole konfigirasyon pwogram nan, kijan yo pran desizyon otorizasyon, ki pwosesè ki resevwa done epi ki dosye ki pwouve kaptire ak finansman ki fèt apre. Yon kat responsablite klè anpeche erè komen kote yo mande yon founisè konfime yon reyalite se yon lòt patisipan sèlman ki ka etabli.",
      "Pi bon kontwòl operasyonèl yo presi epi yo ka obsève. Defini kiyès ki ka kreye kat, ki objektif biznis chak kat sèvi, ki dimansyon machann ak montan li genyen, règ ekspirasyon ak ranplasman li, epi kiyès ki ka sispann li. Kenbe yon istwa ki ka verifye sou chanjman règleman ak aksè. Diminye ekspozisyon PAN ak done otantifikasyon sansib; sèvi ak mwayen ekspozisyon ki apwouve, kontwòl aksè ak pwosedi ensidan. Jetonizasyon ka diminye valè done PAN ki ekspoze lè konsepsyon jeton an ak restriksyon domèn yo aplikab, men li pa elimine pran kont an otaj, konpwomèt aparèy, apwobasyon fèb, fwod machann ni pann founisè.",
      "Lè w ap revize yon tranzaksyon, nonmen evènman an anvan ou bay li sans: otorizasyon, kaptire, konpansasyon, ranbousman, soumèt litij ak rezolisyon litij se bagay diferan. Verifye chak reklamasyon ak mèt dosye a epi konsève lè evènman an, lè sistèm nan resevwa l, lajan an, montan an ak referans lan. Limit ak kontwòl machann mache dapre definisyon ki espesifik ak chak enstitisyon ki emèt kat la; yo pa garanti otomatikman montan final ki regle a gen yon plafon. Kondisyon litij ak delè pou prèv varye selon rezo, pwodwi, kontra ak lwa.",
      "Materyèl Stripe yo site la se dokiman pwodwi epi yo montre yon sèl aplikasyon emisyon kat. EMVCo dekri kad la ak konsèp domèn itilizasyon pou Jeton Peman EMV. PCI SSC dekri piblik yo vize a ak objektif baz minimòm PCI DSS la. Règleman (EU) 2015/751 bay definisyon ak règ lalwa nan kad legal pa l. Okenn nan sous sa yo poukont li pa pwouve kijan yon lòt founisè te konfigire yon kat oswa ki obligasyon legal ki aplike pou yon kliyan patikilye. Pou desizyon pwodiksyon, konfime dokiman aktyèl enstitisyon ki emèt kat la oswa pwogram nan, epi chèche konsèy pwofesyonèl sou konfòmite oswa lalwa kote sa nesesè.",
      "Sèvi ak evalyasyon an pou montre kapasite pou rezone, pa pou repete yon fraz. Yon bon repons idantifye kalifikasyon ak evènman egzak la, site dosye ki apiye l, nonmen yon limit epi di ki prèv ki ta ka ranvèse konklizyon an. Si yon paramèt espesifik founisè oswa yon règ jiridiksyon poko konnen, make l kòm enkoni epi mande dokiman ki gen otorite. Pa ranplase prèv ak konfyans, epi pa prezante leson sa a kòm konsèy finansye, legal oswa sekirite adapte pou yon moun.",
    ],
    definitions: [
      { term: "Otorizasyon", explanation: "Yon desizyon bò enstitisyon ki emèt kat la sou yon demann yo soumèt; apwobasyon poukont li pa pwouve kaptire, regleman oswa rezilta litij." },
      { term: "Kaptire", explanation: "Yon soumèt pou konplete tranzaksyon an bò machann oswa pwosesè a, ki fèt apre oswa ansanm ak otorizasyon dapre pwosesis ki aplikab la." },
      { term: "Lè kontwòl la pran efè", explanation: "Lè yo dokimante yon règleman oswa eta kalifikasyon an kòm aplikab; fòk yo konpare l ak lè evènman tranzaksyon an." },
      { term: "Mèt prèv la", explanation: "Patisipan ki gen dosye ki gen otorite pou konfime yon evènman oswa yon estati an patikilye." },
    ],
    tables: [{
      title: "Lis final verifikasyon prèv",
      headers: ["Kesyon", "Prèv", "Limit sa pou di"],
      rows: [
        ["Ki kalifikasyon yo te itilize?", "Dosye enstitisyon ki emèt kat la/sèvis jeton an", "Yon nimewo maske poukont li ka pa idantifye kalite jeton an"],
        ["Èske kontwòl la te aktif?", "Konfigirasyon ki gen vèsyon ak lè li te pran efè", "Paramèt aktyèl la ka diferan ak paramèt ki te an vigè lè evènman an fèt"],
        ["Èske tranzaksyon an te fini?", "Dosye kaptire/konpansasyon", "Otorizasyon pa prèv kaptire"],
        ["Èske yo ka mete l an litij?", "Kalifikasyon selon enstitisyon/pwogram nan ak pwosesis aktyèl rezo a", "Egzanp yon founisè pa yon règ legal inivèsèl"],
      ],
    }],
    exercise: "Chwazi yon reklamasyon nan laboratwa ka a epi ekri yon konklizyon yo ka demanti: site dosye ki apiye l, bay yon eksplikasyon altènatif epi di ki prèv ki ta montre konklizyon an pa valab.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.emvTokenization,
      virtualCardReferences.pciDss,
      virtualCardReferences.euInterchange,
    ],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Kisa mo “vityèl” la etabli sou yon kat peman?",
    options: [
      "Yo reprezante epi jere kalifikasyon an nimerikman olye li se yon kat fizik an plastik.",
      "Kalifikasyon an sèvi ak yon rezo peman apa.",
      "Yo otomatikman fè jetonizasyon pou chak tranzaksyon.",
      "Enstitisyon ki emèt kat la pa patisipe nan otorizasyon.",
    ],
    answer: "Yo reprezante epi jere kalifikasyon an nimerikman olye li se yon kat fizik an plastik.",
    explanation: "Vityèl dekri fòm kalifikasyon an. Li pa kreye yon nouvo rezo peman, ni li pa garanti jetonizasyon oswa itilizasyon san risk.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki patisipan ki pi dirèkteman responsab desizyon otorizasyon sou kont lan?",
    options: ["Enstitisyon ki emèt kat la", "Machann nan", "Patwon moun ki gen kat la", "Pòtay peman an"],
    answer: "Enstitisyon ki emèt kat la",
    explanation: "Enstitisyon ki emèt kat la responsab fonksyon kont ak otorizasyon bò pa li, men pwosesis teknik egzak la ka gen pwosesè ladan l.",
  },
  {
    type: "true-false",
    prompt: "Tout kat vityèl se Jeton Peman EMV.",
    answer: false,
    explanation: "Yon kat vityèl ka sèvi ak yon PAN. Yon Jeton Peman EMV se yon valè apa ki ranplase PAN nan tranzaksyon ki sipòte l.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki prèv ki pi byen konfime si yon règleman depans pou moun ki gen kat la te aktif nan moman otorizasyon an?",
    options: [
      "Konfigirasyon kontwòl la ki gen vèsyon ak lè li te pran efè",
      "Yon ekran paramèt jodi a sèlman",
      "Logo machann nan",
      "Desen nimerik kat la",
    ],
    answer: "Konfigirasyon kontwòl la ki gen vèsyon ak lè li te pran efè",
    explanation: "Paramèt aktyèl la ka diferan ak règleman ki te an vigè lè evènman an fèt; sèvi ak yon istwa konfigirasyon ki ka verifye.",
  },
  {
    type: "number",
    prompt: "Limit chak semèn nan se 300 inite dapre yon ipotèz, epi depans konfime nan menm entèval la se 240 inite. Ki plas nominal ki rete?",
    answer: 60,
    explanation: "300 − 240 = 60 inite, si lajan an ak entèval la menm epi depans yo rasanble selon definisyon founisè a.",
  },
  {
    type: "multiple-choice",
    prompt: "Poukisa yon limit otorizasyon 300 inite pa toujou garanti depans final ki regle a rete anba 300?",
    options: [
      "Ajisteman kaptire, poubwa, frè oswa règ rasanbleman ki fèt pita ka chanje montan yo konte a.",
      "Yon limit otorizasyon aplike sèlman ak kat fizik.",
      "Yo pa janm verifye kontwòl machann.",
      "Tout enstitisyon ki emèt kat inyore lajan tranzaksyon an.",
    ],
    answer: "Ajisteman kaptire, poubwa, frè oswa règ rasanbleman ki fèt pita ka chanje montan yo konte a.",
    explanation: "Kontwòl nan moman otorizasyon an depann de sans founisè a bay tèm yo epi li ka pa limite tout ajisteman tranzaksyon ki fèt apre.",
  },
  {
    type: "true-false",
    prompt: "Yo ka toujou soumèt yon otorizasyon annatant kòm litij sou tranzaksyon.",
    answer: false,
    explanation: "Gid Issuing Stripe la di yo pa ka konteste yon otorizasyon atravè pwosesis pa li; konfime pwosesis founisè ki aplikab la.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki deklarasyon sou PCI DSS rezime PCI SSC la apiye?",
    options: [
      "Li bay yon baz minimòm pou antite ki manyen done kont kat oswa ki enfliyanse anviwònman done moun ki gen kat la.",
      "Kat vityèl pa antre nan dimansyon li otomatikman.",
      "Li ranplase règ fonksyònman enstitisyon ki emèt kat la ak rezo a.",
      "Li garanti pa gen fwod peman k ap fèt.",
    ],
    answer: "Li bay yon baz minimòm pou antite ki manyen done kont kat oswa ki enfliyanse anviwònman done moun ki gen kat la.",
    explanation: "PCI SSC dekri objektif baz minimòm nan ak antite li vize yo; dimansyon an depann de anviwònman done reyèl la ak evalyasyon an.",
  },
  {
    type: "short-answer",
    prompt: "Site de eta tranzaksyon nou pa dwe konsidere kòm menm bagay lè n ap mennen ankèt sou yon chaj kat vityèl.",
    answer: "otorizasyon ak kaptire",
    explanation: "Otorizasyon an anrejistre yon desizyon enstitisyon ki emèt kat la; kaptire se yon soumèt pita oswa ansanm pou konplete tranzaksyon an. Konpansasyon, regleman, ranbousman ak litij se lòt eta apa.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki pi bon repons lan lè pwogram nan pa konnen ki patisipan ki posede dosye yon evènman ki nan litij?",
    options: [
      "Anrejistre ensètitid la epi mande enstitisyon ki emèt kat la, pwosesè a, bank akizitè a oswa founisè jeton an ki posede dosye ki gen otorite a.",
      "Devine apati mak ki parèt nan aplikasyon an.",
      "Kopye nimewo kat konplè a nan yon konvèsasyon sipò.",
      "Sipoze tranzaksyon an se fwod.",
    ],
    answer: "Anrejistre ensètitid la epi mande patisipan ki posede dosye ki gen otorite a.",
    explanation: "Yon ankèt ki ka defann separe reyalite konfime ak sipozisyon, limite done sansib epi poze chak kesyon bay mèt dosye ki konsène a.",
  },
];

export const authoredVirtualCardOperationsHtLesson = {
  courseId: "payments-virtual-cards",
  lessonId,
  language: "ht" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-ht`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-q${index + 1}-ht`,
  })),
};
