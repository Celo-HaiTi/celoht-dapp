import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cfpbToolkit: {
    id: "cfpb-your-money-your-goals-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  cfpbSpendingTracker: {
    id: "cfpb-spending-tracker",
    title: "Spending tracker",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cfpbCashFlowBudget: {
    id: "cfpb-creating-cash-flow-budget",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  fdicMoneySmart: {
    id: "fdic-money-smart",
    title: "Money Smart",
    publisher: "Federal Deposit Insurance Corporation",
    url: "https://www.fdic.gov/consumer-resource-center/money-smart",
    accessedAt: "2026-12-10",
  },
};

const lessonId = "household-budget-design-chapter-1-lesson-1";

const pages: LessonPage[] = [
  {
    id: "",
    title: "Bidjè yon kay se yon plan desizyon, se pa yon jijman",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Defini bidjè yon kay epi fè diferans ant li ak yon dosye tranzaksyon ki deja fèt.",
      "Idantifye revni, bòdwo, depans fleksib, depans peryodik ak objektif yon plan itil ka genyen.",
      "Eksplike sipozisyon ak limit ki dèyè yon estimasyon bidjè san prezante l kòm yon règ ki valab pou tout moun.",
    ],
    paragraphs: [
      "Bidjè yon kay se yon plan ki kouvri yon peryòd epi ki konpare revni moun prevwa ki disponib ak fason yo prevwa sèvi ak lajan an. Li ka ede moun nan kay la deside ki bòdwo ki dwe peye, ki kantite pou mete sou kote pou depans ki pa fèt chak mwa, epi si yon objektif yo fikse posib dapre enfòmasyon ki disponib kounye a. Bidjè pa yon nòt sou karaktè yon moun, epi li pa fè revni an vin previzib. Se yon dokiman travay pou pran desizyon, epi yo ta dwe mete l ajou lè gen nouvo prèv.",
      "Fè diferans ant yon plan ak yon dosye tranzaksyon. Yon relve labank, resi, kaye lajan kach oswa antre nan yon zouti pou swiv depans dekri sa ki deja pase; yon bidjè dekri sa kay la prevwa epi gen entansyon fè apre. Konpare de bagay sa yo ka montre yon pwoblèm nan moman lajan an antre oswa soti, yon depans yo te souzestime, oswa yon chanjman nan revni. Zouti CFPB Your Money, Your Goals la gen ladan zouti pou swiv revni ak bòdwo, pran desizyon sou depans, epi kreye yon bidjè ki suiv koule lajan kach. Zouti sa yo ede nan yon pwosesis planifikasyon; yo pa preskri yon sèl distribisyon lajan ki mache pou tout kay.",
      "Yon plan pratik ka mete revni apre dediksyon, bòdwo esansyèl, depans fleksib, peman dèt, ekonomi oswa lòt objektif, ak depans okazyonèl tankou materyèl lekòl, frè anyèl oswa reparasyon. Kategori yo se etikèt pratik, se pa etikèt moral: manje ka nesesè pandan kantite lajan pou li toujou ka chanje; yon bòdwo fiks ka toujou negosye ankò; epi yon depans yo rele opsyonèl ka enpòtan pou byennèt yon kay. Ekri objektif la ak dat limit la ansanm ak montan an lè detay sa yo gen konsekans sou yon desizyon.",
      "Premye kesyon an se ki peryòd plan an kouvri. Yon bidjè chak mwa pratik pou bòdwo chak mwa, men li ka kache sik peman chak semèn oswa yon bòdwo ki dwe peye anvan pwochen salè a. Yon kalandriye koule lajan kach ajoute dat ak balans kòmansman. Youn pa ranplase lòt: total pou yon peryòd teste si revni yo prevwa a kouvri depans yo prevwa, tandiske kalandriye a teste si lajan ap disponib nan dat peman yo dwe fèt. Moun nan kay la ka sèvi ak kont apa, kont pataje oswa yon melanj; plan an ta dwe montre aranjman yo itilize toutbon an.",
      "Egzanp nan leson sa a sèvi ak dola sèlman pou rann kalkil yo vizib. Yo se egzanp pou ilistre lide, se pa rekòmandasyon, règ kalifikasyon oswa previzyon. Taks sou revni, èd piblik, dediksyon sou salè, pwoteksyon konsomatè, aksè ak sèvis bankè, ak orè peman ki komen yo varye selon peyi a ak sitiyasyon chak moun. Sèvi ak enfòmasyon ofisyèl lokal pou detay sa yo. Si enfòmasyon yo pa konplè, make estimasyon yo kòm estimasyon epi montre sa ki ta ka chanje konklizyon an olye ou envante presizyon.",
    ],
    definitions: [
      { term: "Bidjè kay", explanation: "Yon plan ki gen dat epi ki konpare revni moun prevwa ki disponib ak bòdwo, depans, rezèv ak objektif yo planifye pou yon peryòd presi." },
      { term: "Dosye tranzaksyon", explanation: "Prèv yon peman oswa yon depo ki te fèt deja, tankou yon resi oswa yon antre nan kont; li pa yon previzyon lajan kach pou lavni poukont li." },
      { term: "Koule lajan kach", explanation: "Moman ak kantite lajan k ap antre nan yon kay epi k ap soti ladan l pandan yon peryòd." },
    ],
    tables: [{
      title: "Separe kesyon planifikasyon yo",
      headers: ["Kalite apèsi", "Kesyon li reponn", "Prèv yo konn itilize"],
      rows: [
        ["Bidjè pou yon peryòd", "Èske lajan k ap antre yo prevwa a kouvri itilizasyon lajan yo prevwa pou peryòd la?", "Dosye salè, bòdwo, estimasyon, rezèv yo planifye"],
        ["Kalandriye koule lajan kach", "Èske lajan ap disponib nan chak dat peman?", "Dat peman, dat depo, balans kòmansman"],
        ["Dosye tranzaksyon", "Ki lajan ki te antre oswa soti toutbon?", "Resi, relve kont, kaye lajan kach, konfimasyon peman"],
      ],
    }],
    exercise: "Chwazi yon kay imajinè. Ekri peryòd bidjè a, site kat kategori kay la ta dwe konsidere, epi bay yon dosye ki ta ka verifye chak montan yo prevwa. Make estimasyon yo apa ak reyalite yo obsève.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Prepare plan an ak revni ki disponib toutbon ak obligasyon reyèl yo",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Fè diferans ant revni apre dediksyon ak salè brit, epi eksplike poukisa diferans lan enpòtan nan planifikasyon lajan kach.",
      "Klase depans regilye, varyab ak peryodik pandan w ap note ensètitid yo.",
      "Sèvi ak dosye ak yon zouti pou swiv depans pou amelyore estimasyon yo san sipoze tout kay gen menm dokiman yo.",
    ],
    paragraphs: [
      "Kòmanse ak montan ak moman lajan ki kapab sèvi toutbon pou depans kay la. Pou yon anplwaye, salè brit se montan anvan dediksyon; salè nèt se montan moun nan resevwa apre dediksyon tankou taks oswa kontribisyon pou avantaj. Si bidjè a sèvi ak salè brit alòske se ak salè nèt pou peye bòdwo, li egzajere lajan ki disponib la. Travay endepandan, avantaj, lajan fanmi voye, revni pataje ak lajan kach mande lòt kalite prèv ak lòt orè. Sèvi ak dosye kay la genyen yo epi presize sa yo pa montre.",
      "Lè revni an varye, separe yon baz ki pi sèten ak montan ki pa sèten. Istwa depo resan ka ede estime yon seri montan, men yon istwa kout pa pwouve pwochen mwa a ap menm jan. Yon senaryo pridan ka teste si bòdwo fiks yo toujou ka peye lè revni varyab la pi ba. Pa pran pi bon mwa a an silans kòm si se te yon revni mansyèl garanti. Si kay la vle sèvi ak yon sèl montan pou planifye, note metòd la epi konpare l regilyèman ak depo ki fèt toutbon yo.",
      "Klase depans yo selon fason ak moman yo fèt. Bòdwo regilye yo retounen sou yon orè yo konnen; depans fleksib yo varye selon itilizasyon oswa chwa; depans peryodik yo fèt mwens souvan, tankou asirans anyèl, depans lekòl nan kèk sezon oswa antretyen. Etikèt sa yo ede estime moman depans yo, men yo pa definisyon ekonomik ki pa janm chanje. Yon depans ka nesesè epi varyab an menm tan. Pou chak bagay, note montan an, dat limit la, metòd peman an, epi si valè a soti nan yon obsèvasyon, yon pri yo bay oswa yon estimasyon.",
      "Yon zouti pou swiv depans ka fè estimasyon yo baze plis sou prèv. Ekri dat la, montan an ak yon deskripsyon ki itil, epi mete tranzaksyon yo nan kategori sèlman nan nivo detay ki nesesè pou pran yon desizyon. Yon acha an kach ka mande yon nòt alekri; yon relve dijital ka pa bay kontèks tankou ki moun nan kay la oswa ki objektif yon chaj te genyen. Pa rasanble kalifikasyon pou kont, nimewo kat konplè oswa detay pèsonèl ki pa nesesè nan yon fich pataje. CFPB bay Spending tracker kòm yon zouti opsyonèl; yon kay ka sèvi ak yon zouti lokal ki aksesib tou.",
      "Konvèti yon depans peryodik yo konnen an yon montan planifikasyon sèlman si ou presize peryòd ki dèyè l. Si yon frè anyèl se $1,440, divize l pa 12 bay yon rezèv mwayèn $120 pa mwa. Sa pa chanje dat frè a dwe peye, ni sa pa vle di $120 deja ekonomize. Kay la dwe deside ki kote rezèv la ap rete, si lajan an aksesib, epi kijan pou ajiste l si bòdwo reyèl la chanje. Si dat limit la toupre epi pa gen rezèv, mwayèn mansyèl la poukont li pa rezoud bezwen lajan kach imedya a.",
    ],
    definitions: [
      { term: "Revni brit", explanation: "Revni anvan dediksyon ki diminye montan moun nan resevwa; sans li depann de aranjman travay oswa revni an." },
      { term: "Revni nèt", explanation: "Lajan moun nan resevwa apre dediksyon ki konsène l yo, epi ki disponib pou plan lajan kach kay la." },
      { term: "Depans peryodik", explanation: "Yon depans ki fèt mwens souvan pase peryòd bidjè a; yo ta dwe estime montan li ak dat limit li apa." },
    ],
    formulas: [{
      expression: "Montan mansyèl pou planifye yon depans anyèl regilye = depans anyèl yo estime a ÷ 12",
      explanation: "Sa distribye yon estimasyon anyèl sou douz peryòd planifikasyon chak mwa; sa pa pwouve rezèv la deja ekonomize, ni dat limit la se chak mwa.",
      variables: [
        { symbol: "depans anyèl", meaning: "Total yo prevwa pou yon peryòd douz mwa yo nonmen, dapre yon bòdwo, yon pri yo bay oswa yon estimasyon ki make klèman." },
        { symbol: "12", meaning: "Kantite mwa yo itilize pou mwayèn sa a kòm egzanp; yon lòt peryòd bidjè mande yon lòt konvèsyon." },
      ],
      workedCalculation: "Yon frè anyèl egzanp ki se $1,440 bay yon mwayèn $120 pa mwa pou planifikasyon. Verifye montan reyèl la ak dat limit la anvan ou konte sou estimasyon an.",
    }],
    tables: [{
      title: "Klase san kache ensètitid",
      headers: ["Atik", "Etikèt itil", "Dosye pou verifye"],
      rows: [
        ["Salè nèt", "Lajan k ap antre regilyèman", "Dènye fich peman oswa dosye depo"],
        ["Depo sezonye nan travay endepandan", "Lajan k ap antre ki varye", "Istwa depo ak dat pwochen peman an prevwa"],
        ["Bòdwo elektrisite chak mwa", "Regilye, men montan an ka varye", "Dènye bòdwo yo ak dat limit la"],
        ["Depans anyèl lekòl oswa asirans", "Depans peryodik", "Ansyen bòdwo, pri aktyèl oswa avi ofisyèl sou frè a"],
      ],
    }],
    exercise: "Pou yon kay imajinè, klase yon revni regilye, yon revni varyab, yon bòdwo ki repete ak yon depans peryodik. Pou chak, note sous la, moman an ak ensètitid la.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Egzanp detaye: yon sipli mansyèl ka toujou kache yon pwoblèm moman",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Kalkile balans yon peryòd apati lajan k ap antre ak depans yo bay yo.",
      "Mete yon bidjè mansyèl ansanm ak yon sekans koule lajan kach ki gen dat.",
      "Eksplike poukisa yon balans pozitif pou peryòd la pa garanti chak peman ap pase alè.",
    ],
    paragraphs: [
      "Ann pran yon kay imajinè ki prevwa resevwa $2,500 nan salè nèt pandan yon mwa, epi ki deja resevwa $160 nan revni varyab. Kidonk, lis lajan k ap antre pou mwa a se $2,660. Kay la estime depans li planifye yo ap totalize $2,620, sa gen ladan bòdwo regilye, depans fleksib ak yon rezèv mansyèl $120 pou yon depans anyèl. Kalkil peryòd la se $2,660 − $2,620 = $40 ki rete. Sa se yon ti maj ki baze sou estimasyon, se pa prèv kay la gen yon kousen sekirite $40.",
      "Kounye a, ajoute dat. Sipoze balans ki disponib nan kòmansman an se $1,100. Lwaye $900 la dwe peye nan jou 1, sa kite $200. Yon salè $1,250 antre nan jou 5, sa fè balans lan rive $1,450. Sèvis piblik ak $300 makèt koute $460 nan jou 7, sa kite $990. Depo revni varyab $160 la antre nan jou 12, sa fè balans lan rive $1,150; dezyèm salè $1,250 la antre nan jou 15, sa fè l rive $2,400. Depans ki rete yo totalize $1,260 epi yo dwe peye nan jou 18, sa kite $1,140. Balans final la se $40 plis pase balans kòmansman an, sa ki mache ak total mansyèl yo.",
      "Moman an gen enpòtans. Si salè jou 5 la ta anreta, kay la ta ka manke lajan pou yon ti tan apre li fin peye lwaye, menmsi bidjè tout mwa a montre yon balans pozitif. Yon dat peman, dat depo oswa balans kòmansman ki diferan ak sipozisyon yo chanje rezilta a. Se poutèt sa yon bidjè koule lajan kach note lajan nan kòmansman an, lajan k ap antre ak dat li, ak lajan k ap soti ak dat li, nan lòd. Li pa dwe trete yon depo yo prevwa tankou lajan ki deja antre anvan li rive.",
      "Kalkil sa a separe tou yon reyalite yo obsève ak yon plan. Nan egzanp lan, yo di revni varyab $160 la deja resevwa. Lòt montan salè yo ak dat limit yo se sipozisyon pou egzèsis la. Nan yon bidjè reyèl, fich peman, bòdwo ak dosye kont ka ede konfime montan ak dat yo, selon kesyon vi prive ak aksè. Si yon montan pa konnen, montre yon senaryo kote revni pi ba oswa peman anreta olye ou trete estimasyon an kòm yon sètitid.",
      "Egzanp lan pa rekòmande yon balans, yon montan rezèv oswa yon estrateji peman patikilye. Li montre yon metòd: fè total peryòd la, epi teste sekans lan. Yon kay ka chwazi yon lòt peryòd bidjè, sik peman, estrikti kategori oswa fason pou swiv depans. Si obligasyon yo depase revni ki prevwa disponib la, oswa dat yo pa mache ansanm, kalkil la idantifye yon kesyon pou planifikasyon; li pa detèmine ki bòdwo pou pa peye, ni ki pwodui finansye pou itilize.",
    ],
    formulas: [{
      expression: "Balans peryòd la = balans kòmansman + lajan k ap antre ki gen dat − lajan k ap soti ki gen dat",
      explanation: "Aplike antre yo nan lòd dat yo pou verifye si lajan kach ap disponib alè; yon total nan fen peryòd la poukont li ka kache yon balans tanporè ki negatif.",
      variables: [
        { symbol: "balans kòmansman", meaning: "Lajan ki disponib toutbon nan kòmansman peryòd planifikasyon yo chwazi a." },
        { symbol: "lajan k ap antre ki gen dat", meaning: "Depo oswa lòt resi ki antre nan dat yo prevwa oswa konfime a, pandan yo note estati sa a." },
        { symbol: "lajan k ap soti ki gen dat", meaning: "Peman ki anrejistre nan dat limit oswa dat tranzaksyon yo prevwa a." },
      ],
      workedCalculation: "Egzanp lan fini ak $1,140 apati yon balans kòmansman $1,100: $1,100 + $2,660 lajan k ap antre − $2,620 depans = $1,140.",
    }],
    examples: [{
      title: "Plan mansyèl ak verifikasyon koule lajan kach kòm egzanp",
      illustrative: true,
      steps: [
        "Mete salè nèt $2,500 ak revni varyab $160 ki deja resevwa: total lajan k ap antre a se $2,660.",
        "Ajoute depans planifye $2,620, ki gen ladan mwayèn mansyèl $120 pou yon depans anyèl.",
        "Kalkile balans peryòd la: $2,660 − $2,620 = $40.",
        "Aplike antre ki gen dat yo sou balans kòmansman $1,100 la; balans final la se $1,140.",
        "Chanje dat oswa montan yon depo epi fè kalkil la ankò anvan ou di plan an ka mache.",
      ],
      conclusion: "Total peryòd la ak sekans lajan kach ki gen dat yo dakò dapre sipozisyon yo bay yo; okenn nan yo pa garanti revni oswa moman peman nan lavni.",
    }],
    exercise: "Chanje salè jou 5 nan egzanp lan pou l vin $1,000 epi rekalkile balans lan apre chak evènman ki gen dat. Idantifye si se total nan fen peryòd la oswa yon dat ki vini anvan ki montre yon pwoblèm an premye.",
    references: [references.cfpbCashFlowBudget, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Revize konpwomi, ensètitid ak erè bidjè moun fè souvan",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Idantifye erè moun fè lè yo melanje estimasyon, mwayèn ak tranzaksyon ki konfime.",
      "Sèvi ak yon senaryo kote revni pi ba oswa depans pi wo pou teste plan an san prezante l kòm yon previzyon.",
      "Pwoteje vi prive kay la pandan w ap konsève ase prèv pou revize plan an.",
    ],
    paragraphs: [
      "Yon erè moun fè souvan se konte menm lajan an de fwa, pa egzanp, mete yon salè kòm revni epi trete limit kat kredi a kòm lajan kach ki disponib tou. Prete lajan kreye yon obligasyon pou remèt li; se pa revni moun touche. Yon lòt erè se retire yon depans peryodik kòm yon bòdwo mansyèl epi retire l ankò kòm yon bòdwo anyèl apa. Make chak montan ak peryòd li pou menm obligasyon an parèt yon sèl fwa nan total peryòd la, pandan rezèv li ak dat limit li rete vizib nan plan koule lajan kach la.",
      "Mwayèn yo se rezime ki itil, men yo ka kache varyasyon. Divize yon depans anyèl pa douz ede konpare l ak revni mansyèl, men peman reyèl la ka dwe fèt nan yon mwa sèlman. Fè mwayèn sou revni varyab ka ede konstwi yon senaryo, men lajan an ka pa antre nan moman yo prevwa a. Kenbe yon baz nòmal, yon senaryo kote revni pi ba oswa peman anreta, ak prèv ki soutni chak nan yo. Yon senaryo reponn kesyon “e si sipozisyon sa yo rive?”; se pa yon prediksyon y ap rive.",
      "Kategori bidjè yo reflete chwa ak sitiyasyon lokal tou. Règ ki bay pousantaj fiks pou depans pa obligatwa pou tout moun, epi yo ka pa adapte ak revni iregilye, gwo depans lojman, swen pou fanmi, dèt oswa pri lokal yo. Pa rele depans ki nesesè yo gaspiye lajan, ni pa sipoze yon kay ka bese yon bòdwo san yon lòt opsyon pratik. Objektif la se fè konpwomi yo parèt klè, idantifye limit yo, epi deside ki enfòmasyon oswa sipò ki nesesè.",
      "Vi prive ak aksè enpòtan. Se pa tout kay ki gen bank sou entènèt, dosye ki estab, yon aparèy prive oswa kont ki sou non yon sèl moun. Yon kaye papye, dosye anvlòp lajan kach oswa revizyon aloral ka mache si kay la chwazi sa. Pa mande modpas, detay konplè kat, nimewo kont, done imigrasyon oswa idantifyan sansib pou yon egzèsis nan klas. Si yo sèvi ak dosye pataje, dakò sou kiyès ki ka wè yo epi retire detay ki pa nesesè pou pran desizyon an.",
      "Lè chif yo pa mache, verifye aritmetik la ak peryòd la an premye. Apre sa, idantifye ki done ki konfime, ki estime oswa ki manke. Yon pwochen etap pratik ka mete montan yon bòdwo ajou, chanje peryòd planifikasyon an pou l mache ak dat revni yo, pale ak yon founisè sou dat limit la, oswa konsilte yon sèvis lokal ki kalifye. Leson sa a pa preskri ki obligasyon pou retade, pa rekòmande prete lajan, epi li pa detèmine kalifikasyon pou avantaj. Règ ak konsekans lokal yo diferan; sèvi ak enfòmasyon ofisyèl lokal anvan ou pran yon desizyon ki gen gwo konsekans.",
    ],
    definitions: [
      { term: "Senaryo", explanation: "Yon kalkil kondisyonèl ki montre kijan yon plan ta ye si sipozisyon yo bay yo te kenbe; se pa yon previzyon." },
      { term: "Rezèv", explanation: "Lajan yo mete apa volontèman pou yon itilizasyon yo nonmen nan lavni; yon antre nan bidjè a poukont li pa pwouve lajan an disponib." },
      { term: "Balans ki disponib", explanation: "Lajan yo ka itilize toutbon nan yon moman presi, selon tranzaksyon k ap tann, blokaj, aksè ak kont ak règ founisè a." },
    ],
    tables: [{
      title: "Erè moun fè souvan ak yon fason pi pridan pou verifye",
      headers: ["Risk erè", "Poukisa sa bay move lide", "Etap revizyon"],
      rows: [
        ["Konte limit kredi kòm revni", "Sa ajoute lajan prete san montre obligasyon pou remèt li", "Mete lajan prete a apa, ansanm ak kondisyon li ak obligasyon peman an"],
        ["Sèvi ak yon mwayèn mansyèl kòm montan pou dat limit la", "Bòdwo a ka rive kòm yon sèl pi gwo peman", "Ekri dat limit reyèl la epi teste balans lan anvan dat sa a"],
        ["Trete revni ki pa sèten kòm si li garanti", "Yon mank lajan ka parèt anvan depo a antre", "Make estimasyon an epi teste yon senaryo kote revni pi ba oswa peman anreta"],
        ["Sove plis done kont pase sa ki nesesè", "Sa ogmante risk pou vi prive ak sekirite", "Sèvi ak dosye minimòm, maske oswa imajinè nan egzèsis yo"],
      ],
    }],
    examples: [{
      title: "Revizyon rezèv pou depans anyèl kòm egzanp",
      illustrative: true,
      steps: [
        "Yon kay anrejistre yon frè anyèl estime $1,440 ak yon montan planifikasyon mansyèl $120.",
        "Bòdwo anyèl la dwe peye nan yon sèl peman, kidonk mwayèn mansyèl la pa pwouve $1,440 disponib kounye a.",
        "Verifye dat limit reyèl la, montan an ak balans ki deja ekonomize a anvan ou di rezèv la fin ranpli.",
      ],
      conclusion: "Yon montan yo prevwa mete nan bidjè ak lajan yo deja mete apa se de reyalite diferan.",
    }],
    exercise: "Revize egzanp detaye a epi ekri de sipozisyon ki ka pa mache. Pou chak, di ki prèv ou ta verifye ak yon kalkil ou ta mete ajou.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Aplike metòd la: prepare, verifye epi esplike yon bidjè",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Prepare yon ti bidjè ak yon verifikasyon koule lajan kach ki gen dat, avèk chif imajinè.",
      "Eksplike yon rezilta ak prèv, sipozisyon ak limit li yo.",
      "Reponn kesyon konesans epi idantifye sa ki ta chanje konklizyon an.",
    ],
    paragraphs: [
      "Sèvi ak metòd sa a pou yon kay imajinè oswa yon senaryo yon enstriktè bay. Premyèman, chwazi yon peryòd planifikasyon ak yon balans kòmansman ki disponib. Apre sa, ekri revni nèt yo prevwa resevwa, ak dat ak nivo konfyans pou chak. Ajoute bòdwo, depans fleksib, peman dèt ak rezèv pou depans peryodik, pandan w ap montre montan ak dat limit yo. Rekonsilye total kategori yo, epi aplike antre ki gen dat yo nan lòd. Si yon valè pa sèten, fè yon lòt senaryo ki make klèman olye ou chwazi montan ki pi favorab la an silans.",
      "Entèprete rezilta a an de pati. Balans peryòd la montre si lajan k ap antre yo planifye a kouvri depans ki nan lis la dapre sipozisyon yo. Balans ki pi ba a nan dat yo montre ki lè plan an gen mwens espas pou varyasyon. Okenn nan chif sa yo pa di kay la sa li dwe bay valè, ni yo pa garanti yon depo nan lavni ap antre. Plan an ka bezwen chanjman, plis enfòmasyon oswa èd yon konseye finansye lokal moun ka fè konfyans. Pa konsidere yon balans negatif kòm yon echèk moral.",
      "Sèvi ak dosye yo nan bon mezi. Yon fich peman ka soutni yon estimasyon salè nèt; dènye bòdwo yo ka soutni montan ak dat limit; yon zouti pou swiv depans ka ede idantifye modèl yon moun vle egzamine. Yon resi ka pwouve yon acha, men li pa nesesèman pwouve montan mansyèl ki repete. Lè sous yo pa dakò, note diferans lan epi chèche bòdwo aktyèl ki gen otorite oswa dosye kont lan. Kenbe egzèsis la imajinè epi limite detay pèsonèl yo.",
      "Zouti CFPB la bay resous apa pou swiv revni ak bòdwo, depans ak koule lajan kach, tandiske pwogram Money Smart FDIC la ofri resous edikasyon finansye. Materyèl sa yo se zouti edikatif; yo pa ranplase konsèy lokal sou dwa, taks, avantaj oswa konsèy finansye pèsonalize. Kou sa a sèvi ak yo kòm sous pou konsèp planifikasyon; li pa pretann yon fich travay ameriken aplike otomatikman pou tout peyi oswa tout kay.",
      "Anvan ou prezante yon konklizyon, ekri yon fraz pou chak nan bagay sa yo: reyalite yo obsève, sipozisyon yo, kalkil la ak limit la. Egzanp: “Bòdwo imajinè yo totalize $2,620 epi lajan k ap antre ki nan lis la totalize $2,660, sa kite $40 pou mwa a; sa sipoze toude salè yo antre nan dat yo bay yo, epi yon reta ka kreye yon mank lajan pou yon ti tan.” Fòm sa a separe aritmetik ak sètitid epi li di lektè a egzakteman ki nouvo prèv ki ta ka chanje analiz la.",
    ],
    definitions: [
      { term: "Reyalite yo obsève", explanation: "Yon valè ki baze sou yon dosye yo idantifye oswa sou yon obsèvasyon dirèk, ak dat ak limit sa li kouvri byen klè." },
      { term: "Sipozisyon", explanation: "Yon valè oswa yon kondisyon yo sèvi avè l nan yon kalkil ki poko konfime pou senaryo a." },
      { term: "Limit", explanation: "Yon fwontyè nou konnen sou sa prèv oswa metòd ki disponib yo ka soutni." },
    ],
    tables: [{
      title: "Yon nòt bidjè lòt moun ka verifye",
      headers: ["Pati", "Sa pou ekri", "Egzanp"],
      rows: [
        ["Reyalite", "Sa yon dosye konfime", "Egzèsis la bay $2,500 salè nèt ak $160 revni varyab ki deja resevwa"],
        ["Sipozisyon", "Sa yo prevwa men ki poko konfime", "Toude salè pwograme yo antre nan dat yo bay yo"],
        ["Kalkil", "Metòd la ak rezilta a", "$2,660 lajan k ap antre − $2,620 depans planifye = $40"],
        ["Limit", "Sa ki ka chanje rezilta a", "Yon depo anreta oswa yon bòdwo ki pi wo chanje balans ki gen dat la"],
      ],
    }],
    exercise: "Kreye yon bidjè imajinè pou yon mwa ki gen omwen twa lajan k ap antre, senk lajan k ap soti ak yon depans peryodik. Kalkile balans peryòd la, idantifye balans ki pi ba a nan dat yo, epi ekri reyalite yo, sipozisyon yo ak limit la. Pa sèvi ak kalifikasyon kont reyèl ni idantifyan pèsonèl.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Ki sa ki pi byen dekri yon bidjè kay?",
    options: [
      "Yon plan ki gen dat, ki konpare revni ki prevwa disponib ak fason yo planifye sèvi ak lajan an",
      "Yon dosye konplè sou tout tranzaksyon ki te fèt deja",
      "Yon garanti revni ak bòdwo yo pap chanje",
      "Yon règ pousantaj inivèsèl pou tout kay",
    ],
    answer: "Yon plan ki gen dat, ki konpare revni ki prevwa disponib ak fason yo planifye sèvi ak lajan an",
    explanation: "Bidjè se yon plan travay ki gade lavni. Dosye yo montre sa ki te pase deja, epi yo dwe mete plan an ajou lè prèv yo chanje.",
  },
  {
    type: "multiple-choice",
    prompt: "Poukisa yon bidjè lajan kach ta dwe sèvi ak salè nèt olye salè brit an jeneral?",
    options: [
      "Salè nèt pi pre montan moun nan resevwa epi ki disponib pou planifikasyon lajan kach kay la",
      "Salè brit se toujou yon dèt kay la",
      "Salè nèt garanti dat pwochen depo a",
      "Salè brit gen ladan depans fleksib sèlman",
    ],
    answer: "Salè nèt pi pre montan moun nan resevwa epi ki disponib pou planifikasyon lajan kach kay la",
    explanation: "Dediksyon diminye salè brit la anvan moun nan resevwa lajan an. Kay la toujou ta dwe verifye pwòp revni li ak moman depo yo.",
  },
  {
    type: "number",
    prompt: "Nan egzanp detaye a, lajan mansyèl ki antre nan lis la se $2,660 epi depans planifye yo se $2,620. Ki balans peryòd la?",
    answer: 40,
    explanation: "$2,660 − $2,620 = $40 ki rete dapre sipozisyon yo bay yo; sa pa yon kousen sekirite ki garanti.",
  },
  {
    type: "multiple-choice",
    prompt: "Yo divize yon depans anyèl $1,440 pa 12 pou planifikasyon chak mwa. Kisa $120 ki soti a vle di?",
    options: [
      "Yon montan mwayèn pou planifikasyon chak mwa, se pa prèv yo ekonomize $120",
      "Yon bòdwo ki nesesèman dwe peye chak mwa",
      "Yon rediksyon garanti nan depans anyèl la",
      "Yon balans kont ki konfime",
    ],
    answer: "Yon montan mwayèn pou planifikasyon chak mwa, se pa prèv yo ekonomize $120",
    explanation: "Divizyon an distribye estimasyon an sou douz peryòd planifikasyon. Dat limit reyèl la, bòdwo a ak rezèv ki disponib la dwe verifye apa.",
  },
  {
    type: "true-false",
    prompt: "Yon balans bidjè mansyèl pozitif pwouve yo ka peye chak bòdwo nan dat limit li.",
    answer: false,
    explanation: "Total mansyèl la ka pozitif pandan yon bòdwo dwe peye anvan revni an antre. Analiz koule lajan kach ki gen dat verifye risk moman sa a.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki antre ki pa ta dwe trete kòm revni kay la touche?",
    options: [
      "Yon limit kat kredi",
      "Yon salè nèt ki konfime",
      "Yon peman avantaj yo resevwa",
      "Yon depo lajan kach ki konfime",
    ],
    answer: "Yon limit kat kredi",
    explanation: "Limit kredi se kapasite pou prete, se pa revni; nenpòt lajan yo prete kreye yon obligasyon ak kondisyon yo ta dwe konsidere apa.",
  },
  {
    type: "multiple-choice",
    prompt: "Yon kay gen revni varyab epi yon bòdwo dwe peye anvan pwochen depo li prevwa a. Ki etap planifikasyon ki apwopriye?",
    options: [
      "Make ensètitid revni an epi teste yon senaryo kote revni an pi ba oswa depo a anreta",
      "Sipoze pi bon mwa nan istwa a ap repete",
      "Konte limit kredi a kòm yon depo",
      "Inyore dat bòdwo a paske total nan fen mwa a pozitif",
    ],
    answer: "Make ensètitid revni an epi teste yon senaryo kote revni an pi ba oswa depo a anreta",
    explanation: "Yon senaryo fè sipozisyon yo parèt klè epi montre kijan balans ki gen dat la chanje, san li pa prezante senaryo a kòm yon previzyon.",
  },
  {
    type: "short-answer",
    prompt: "Site yon dosye ki ka soutni montan yon bòdwo yo prevwa epi bay yon detay li ka pa pwouve.",
    answer: "Yon bòdwo resan ka soutni montan an; li ka pa pwouve pwochen bòdwo a ap menm jan.",
    explanation: "Yon dosye gen yon dat ak yon dimansyon presi. Yo ta dwe mete estimasyon yo ajou si pri a, itilizasyon an oswa dat limit la chanje.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki deklarasyon ki fè diferans kòrèkteman ant yon reyalite yo obsève ak yon sipozisyon?",
    options: [
      "Yon reyalite gen prèv yo idantifye ki soutni l; yo sèvi ak yon sipozisyon men yo poko konfime l",
      "Yon reyalite toujou yon previzyon; yon sipozisyon toujou yon resi",
      "Yo vle di menm bagay depi aritmetik la kòrèk",
      "Pa bezwen make yon sipozisyon si li sanble posib",
    ],
    answer: "Yon reyalite gen prèv yo idantifye ki soutni l; yo sèvi ak yon sipozisyon men yo poko konfime l",
    explanation: "Make sitiyasyon prèv la pèmèt yon lòt lektè evalye ensètitid la epi wè ki nouvo enfòmasyon ki ta ka chanje konklizyon an.",
  },
  {
    type: "true-false",
    prompt: "Chak kay ta dwe sèvi ak menm pousantaj fiks pou lojman, ekonomi ak lòt depans.",
    answer: false,
    explanation: "Revni, depans, responsablite, kote ak objektif kay yo diferan. Règ pousantaj yo pa obligatwa pou tout moun, ni yo pa ranplase yon plan ki gen dat.",
  },
];

export const authoredHouseholdBudgetDesignHtLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId,
  language: "ht" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-ht`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-ht-q${index + 1}`,
  })),
};
