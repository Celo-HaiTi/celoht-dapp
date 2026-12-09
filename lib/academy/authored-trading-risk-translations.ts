import type { CourseTranslationStatus } from "../../courses";
import type { LessonPage, LessonQuestion } from "./lessons.ts";

type AuthoredPageDraft = Omit<LessonPage, "id" | "editorialStatus">;
type AuthoredQuestionDraft = Omit<LessonQuestion, "id">;
type LocalizedEdition = {
  language: Exclude<CourseTranslationStatus, "en">;
  pages: [AuthoredPageDraft, AuthoredPageDraft, AuthoredPageDraft, AuthoredPageDraft, AuthoredPageDraft];
  questions: AuthoredQuestionDraft[];
};
type AuthoredLessonEdition = {
  courseId: string;
  lessonId: string;
  language: CourseTranslationStatus;
  pages: [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];
  questions: LessonQuestion[];
};

const reference = {
  id: "finra-frequent-intraday-trading-2026",
  title: "Frequent Intraday Trading: Understanding the Basics",
  publisher: "Financial Industry Regulatory Authority (FINRA)",
  url: "https://www.finra.org/investors/insights/frequent-intraday-trading",
  accessedAt: "2026-12-09",
  publishedAt: "2026-06-04",
};

const localizedDrafts: LocalizedEdition[] = [
  {
    language: "ht",
    pages: [
      {
        title: "Risk, ekspozisyon ak desizyon k ap fèt la",
        learningObjectives: [
          "Fè diferans ant yon pèt posib ak yon previzyon sou direksyon mache a.",
          "Idantifye risk mache, levye, likidite, depans ak operasyon.",
          "Dekri sipozisyon ki nesesè anvan ou estime ekspozisyon pèt yon pozisyon.",
        ],
        paragraphs: [
          "Jesyon risk kòmanse lè nou nonmen desizyon an ak fason li ka mal pase. Nan yon tranzaksyon, ekspozisyon se kantite yon byen oswa yon kontra ki ka chanje valè; pèt se rezilta finansye negatif apre mouvman pri, depans ak ekzekisyon pran an konsiderasyon. Yon estimasyon risk depann sou kondisyon: li dekri yon rezilta dapre sipozisyon nou ekri, li pa pwomèt pèt la ap kanpe nan montan sa a. Sa enpòtan paske mache a ka sote pri ki te prevwa pou sòti, likidite ka disparèt, epi yon lòd ka egzekite a yon lòt pri.",
          "Fè diferans ant risk ak ensètitid. Yon modèl ka estime sansiblite yon pozisyon pou yon chanjman pri oswa kalkile pèt ant pri antre ak yon nivo stop nou gen entansyon itilize. Men, li pa konnen tout evènman k ap vini yo, li pa garanti lòd la ap jwenn achtè oswa vandè, epi li pa fè mache temèt la vin previzib. Volatilite dekri varyasyon pri yo pandan yon peryòd chwazi; se yon enfòmasyon itil, men li pa mezire tout risk. De pozisyon ki gen menm volatilite istorik ka gen diferan likidite, levye, risk nouvèl ak kondisyon kontra.",
          "Fè envantè risk la nan plizyè nivo. Pou tranzaksyon an, note direksyon, kantite nominal, kondisyon stop, spread ak frè yo. Pou pòtfolyo a, chèche konsantrasyon ak pozisyon ki ka pèdi ansanm lè menm faktè ekonomik la chanje. Pou kont lan, verifye lajan disponib, prete, kondisyon maj ak sa ki rive si gen defisi. Pou operasyon, konsidere aksè ak platfòm nan, fason lòd yo trete, ak si w konprann enstriman an. Yon kontwòl itil dwe reponn ak yon risk nou deja idantifye.",
          "Anvan kalkil la, ekri non enstriman an, kalite kont lan, lajan kont lan, pri antre sipoze, kondisyon sòti oswa anilasyon lide a, kantite ak depans ki antre nan kalkil la. Pou kontra, verifye miltiplikatè ak règleman regleman an. Si yon done nesesè pa disponib, rezilta onèt la se estimasyon an poko konplè, pa yon chif envante. FINRA avèti komès souvan ka lakoz pèt ak pi gwo depans; lè maj itilize, pèt la ka depase montan ki te depoze okòmansman. Sa pa bay yon limit pèt garanti.",
        ],
        definitions: [
          { term: "Ekspozisyon", explanation: "Valè mache oswa sansiblite kontra ki afekte lè yon pri oswa to chanje." },
          { term: "Estimasyon risk", explanation: "Kalkil kondisyonèl ki sèvi ak sipozisyon klè; se pa yon garanti sou pèt maksimòm." },
        ],
        exercise: "Chwazi yon enstriman imajinè epi ekri sis done ou bezwen pou estime ekspozisyon pèt li. Make tout done ou pa ka verifye.",
        references: [reference],
      },
      {
        title: "Poukisa pèt planifye a ka diferan ak pèt reyèl la",
        paragraphs: [
          "Yon kalkil senp pou kantite pozisyon kòmanse ak distans ant pri antre sipoze a ak pri sòti nou ta itilize si mache a deplase kont nou. Pou yon enstriman lineyè ki site nan menm lajan ak kont lan, risk pri estime pou chak inite se distans absoli ant antre ak sòti a miltipliye pa miltiplikatè kontra a. Kantite estime a se bidjè pèt imajinè a divize pa risk sa a pou chak inite. Matematik la ka fè plan an konsistan, men li pa deside si tranzaksyon an apwopriye, si sòti a ap egzekite, ni si bidjè a bon pou yon moun.",
          "Yon lòd stop bay yon enstriksyon apre yon kondisyon deklanche; li pa toujou garanti ekzekisyon nan pri deklanchman an. Mache rapid, diferans pri ant sesyon, entèripsyon komès oswa mank pwofondè ka kreye glisman pri. Yon lòd limit mete yon pi move pri akseptab, men li ka pa egzekite ditou. Se yon echanj ant kontwòl pri ak chans pou lòd la egzekite. Si plan an konte sou yon limit ki pa egzekite tankou risk la deja redwi, estimasyon an ap twò ba.",
          "Levye chanje kantite ekspozisyon an parapò ak lajan oswa valè kont lan mete. Prete lajan oswa itilize dérivés ka bay yon pozisyon sou mache ki pi gwo pase depans inisyal la. Sa ogmante enpak mouvman pri, epi selon enstriman an, kont lan, kondisyon konpayi an ak jiridiksyon an, sa ka pote apèl maj, likidasyon fòse oswa pèt ki depase depo inisyal la. Maj pa yon limit pèt. FINRA eksplike risk komès sou maj ak posiblite pou konpayi an mande regle yon defisi rapidman; kondisyon presi yo dwe verifye nan kont lan.",
          "Mete depans nan plan an: komisyon, frè mache, finansman, spread ak glisman diminye rezilta nèt la. Ti depans repete ka grandi nan estrateji ki gen anpil tranzaksyon. Likidite a ka chanje tou; kantite lòd ki vizib la ka chanje anvan pa w la rive, epi gwo lòd ka jwenn pri diferan ak dènye pri ki parèt. Se poutèt sa, separe sipozisyon pri yo ak depans ak ekzekisyon. Si done yo pa pèmèt yon bon chif glisman, bay yon entèval oswa teste yon senaryo estrès olye ou bay fo presizyon.",
        ],
        formulas: [{
          expression: "Kantite inite estime = bidjè pèt ÷ (|antre − sòti planifye| × miltiplikatè kontra)",
          explanation: "Relasyon senplifye sa a sipoze rezilta lineyè, miltiplikatè konnen, sòti toupre pri planifye a, epi pa gen konvèsyon lajan.",
          variables: [
            { symbol: "bidjè pèt", meaning: "Montan imajinè pou egzèsis la, se pa yon konsèy pèsonèl." },
            { symbol: "antre", meaning: "Pri ouvèti sipoze pou chak inite." },
            { symbol: "sòti planifye", meaning: "Pri fèmti sipoze si mache a deplase kont pozisyon an." },
            { symbol: "miltiplikatè kontra", meaning: "Valè lajan chak inite pri reprezante nan kontra a." },
          ],
          workedCalculation: "Si bidjè a se $50, distans pri a se $0.50 epi miltiplikatè a se 1, kalkil la bay 100 inite anvan frè ak glisman.",
        }],
        exercise: "Eksplike poukisa pri deklanchman yon stop, pri ekzekisyon an ak yon maksimòm pèt garanti se twa bagay diferan.",
        references: [reference],
      },
      {
        title: "Egzanp travay: kalkile, epi teste sipozisyon yo",
        paragraphs: [
          "Konsidere yon kont egzèsis ki gen $10,000, sèlman kòm egzanp imajinè. Elèv la sipoze li antre nan yon aksyon a $25 epi li ta sòti a $24.50. Distans lan se $0.50 pou chak aksyon. Pou yon aksyon senp ki gen miltiplikatè 1, bidjè egzèsis $50 divize pa $0.50 bay 100 aksyon. Valè nominal sipoze a se 100 fwa $25, sa vle di $2,500. Chif sa yo montre matematik sèlman; yo pa yon rekòmandasyon sou pousantaj risk, kantite aksyon oswa direksyon pri.",
          "Kounye a ajoute sa premye kalkil la te kite deyò. Sipoze frè ale-retou yo se $4, epi senaryo estrès la ajoute $0.10 glisman negatif pou chak aksyon. Nan ka senplifye sa a, ekspozisyon pèt la vin 100 fwa ($0.50 + $0.10) plis $4, sa bay $64 olye $50. Pozisyon an pa respekte bidjè kalkil inisyal la anba sipozisyon sa yo. Elèv la ka revize sipozisyon yo, diminye kantite a oswa pa kontinye; fòmil la pa chwazi pou li.",
          "Teste yon diferans pri ant sesyon yo tou. Si mache a ouvè a $23.50 olye li negosye toupre sòti $24.50 lan, pèt pri a pou 100 aksyon se 100 fwa ($25 − $23.50), sa bay $150 anvan frè yo. Stop la te ka antre kòrèkteman; diferans lan rive paske mache a pa t ofri pri sipoze a. Egzanp lan montre distans stop planifye a se yon estimasyon, pa yon pwomès ke pèt la pap depase pri sa a.",
          "Yon kalkil itil dwe fasil pou verifye. Ekri kantite inite, distans pri, miltiplikatè, frè, konvèsyon lajan si sa nesesè, ak sipozisyon estrès yo. Kenbe matematik la separe ak jijman sou si ekspozisyon an akseptab. Si enstriman an gen rezilta ki pa lineyè, kondisyon kontra ki chanje, frè finansman oswa regleman nan yon lòt lajan, fòmil aksyon senp lan pa sifi. Sèvi ak dokiman ofisyèl enstriman an ak yon metòd ki adapte. Pa kopye bidjè imajinè $50 la kòm yon règ.",
        ],
        examples: [{
          title: "Kalkil imajinè pou aksyon",
          illustrative: true,
          steps: [
            "Sipoze antre a se $25.00 epi sòti a se $24.50: distans pri a se $0.50.",
            "Divize bidjè imajinè $50 la pa $0.50 pa aksyon: sa bay 100 aksyon anvan frè.",
            "A $25 pa aksyon, valè nominal sipoze a se $2,500.",
            "Ajoute $4 frè ak $0.10 estrès pa aksyon: 100 × $0.60 + $4 = $64.",
            "Si pri a tonbe dirèkteman a $23.50, pèt pri a se $150 anvan frè; stop la pa t garanti egzekisyon a $24.50.",
          ],
          conclusion: "Kalkil la depann de sipozisyon li yo; li pa yon rekòmandasyon tranzaksyon.",
        }],
        tables: [{
          title: "Sa ki ka chanje estimasyon an",
          headers: ["Done", "Sipozisyon debaz", "Kesyon estrès"],
          rows: [
            ["Pri sòti", "$24.50", "E si pwochen pri ki disponib la se $23.50?"],
            ["Depans", "$4 ale-retou", "Èske frè, spread oswa finansman ka pi wo?"],
            ["Kantite", "100 aksyon", "Èske yon lòt pozisyon ajoute menm ekspozisyon an?"],
          ],
        }],
        exercise: "Rekalkile pèt imajinè a si sòti a se $24.00 epi glisman negatif la se $0.15 pa aksyon. Montre tout etap yo.",
        references: [reference],
      },
      {
        title: "Laboratwa ka: de pozisyon, yon risk pataje",
        paragraphs: [
          "Ka sa a se yon egzanp imajinè; li pa dekri yon envestisè reyèl ni yon evènman istorik. Yon elèv note de pozisyon ipotetik. Pozisyon A gen yon estimasyon pèt planifye $50, epi Pozisyon B gen $40. Sòm aritmetik la se $90 anvan frè ak glisman ki depase nivo sòti yo. Sòm lan itil, men li pa dekri tout risk pòtfolyo a. Si toude pozisyon yo depann de menm sektè, lajan, atant sou to enterè oswa direksyon mache, yon sèl evènman ka afekte yo ansanm.",
          "Premye travay laboratwa a se idantifye faktè komen san pretann nou konnen yon korelasyon egzak. Ekri sa ki ta ka fè chak pozisyon pèdi, epi make faktè ki sipèpoze. Apre sa, mande si menm pwoblèm likidite, nouvèl, entèripsyon platfòm oswa kontrent finansman ka touche toude. Yon pòtfolyo ki gen plizyè senbòl pa otomatikman divèsifye; diferan non ka kache yon sèl sous risk. Konklizyon an dwe separe sa prèv yo montre ak sa ki rete ensèten.",
          "Dezyèm travay la se konpare rezilta planifye ak rezilta anba estrès. Si A rive nan sòti li te planifye a men B sote pri sòti li, kalkile pèt B nan pri estrès la epi rekalkile total konbine a. Ajoute depans tranzaksyon yo apa. Si youn nan pozisyon yo sèvi ak lajan prete oswa yon dérivé, verifye kondisyon kont lan ak kontra a olye ou sipoze pèt la limite. FINRA avèti maj ka ekspoze envestisè a ak pèt ki depase lajan yo depoze okòmansman.",
          "Anfen, note kontwòl ki ta diminye ekspozisyon an: mwens inite, pa kenbe pozisyon ki sipèpoze, yon limit kont, verifye enstriksyon sòti a oswa chwazi pa fè tranzaksyon an. Yon kontwòl dwe mezire epi verifye. 'Gade mache a byen' pa bay yon mezi; 'kalkile pèt planifye tout pozisyon yo anvan voye lòd' pi konkrè. Men sa toujou pa anpeche twou pri epi li pa garanti ekzekisyon. Yon bon repons di sa kontwòl la diminye, sa li pa kontwole, ak ki sipozisyon ki bezwen pi bon prèv.",
        ],
        examples: [{
          title: "Revizyon imajinè sou faktè pataje",
          illustrative: true,
          steps: [
            "Ekri estimasyon planifye A ($50) ak B ($40).",
            "Ajoute yo: $90 anvan depans, glisman siplemantè ak estrès ansanm.",
            "Lis faktè komen yo epi teste yon senaryo kote toude pozisyon yo deplase kont ou.",
            "Rekalkile total estrès la ak pri sòti ipotetik yo; pa trete premye estimasyon yo kòm limit pèt.",
            "Chwazi yon kontwòl ekspozisyon ki mezire, epi note sa li pa ka anpeche.",
          ],
        }],
        supplementary: [{
          summary: "Poukisa ka a pa sèvi ak yon sèl chif korelasyon",
          paragraphs: [
            "Yon korelasyon nimerik depann de done yo chwazi, peryòd la, definisyon enstriman yo ak kondisyon mache yo. Li ka chanje epi li pa garanti kijan de pozisyon ap reyaji nan yon kriz. Ka sa a sèvi ak analiz faktè pataje kòm yon premye tès kalitatif, pa kòm ranplasman pou yon modèl pòtfolyo ki verifye.",
          ],
        }],
        exercise: "Prepare yon nòt ka yon paj: ekspozisyon total planifye, yon faktè pataje, yon rezilta anba estrès, yon kontwòl ak yon limit kontwòl sa a.",
        references: [reference],
      },
      {
        title: "Sentèz, tès konesans ak pratik pwofesyonèl",
        learningObjectives: [
          "Eksplike poukisa estimasyon pèt planifye pa yon garanti sou pèt maksimòm.",
          "Sèvi ak prèv ak sipozisyon pou prezante yon kalkil risk pozisyon.",
          "Idantifye lè enstriman an oswa kont lan mande yon analiz pi espesyalize.",
        ],
        paragraphs: [
          "Leson prensipal la se ke risk se yon kesyon estriktire sou ekspozisyon, sipozisyon ak pèt posib; se pa yon previzyon sou pwochen pri a. Yon fòmil kantite pozisyon ka tradui yon bidjè imajinè ak distans pri an kantite inite, men rezilta a itil sèlman si done enstriman an, sipozisyon ekzekisyon yo ak depans yo kòrèk. Lòd stop ak limit gen diferan kondisyon ekzekisyon; pa gen youn ki garanti kont pèt nan tout sitiyasyon.",
          "Anvan evalye yon tranzaksyon, separe mouvman mache ak levye, likidite, depans, règ kont ak echèk operasyon. Nan pòtfolyo a, chèche si pozisyon diferan depann de menm faktè ekonomik. Nan kont lan, konprann lajan kach, prete, maj ak regleman. Pou komès souvan, FINRA konseye envestisè yo konsidere objektif finansye ak tolerans risk yo, konprann depans ak sistèm konpayi an, epi pa sèvi ak lajan ki nesesè pou depans esansyèl. Règ ak pwoteksyon varye selon kote ak kalite kont; verifye kondisyon pa w yo ak konpayi an ak otorite ki aplikab la.",
          "Yon nòt pwofesyonèl dwe fasil pou yon lòt moun repwodui: li idantifye enstriman an, done yo, fòmil la, sipozisyon yo, sous la, kalkil la ak limit li yo. Li separe estimasyon debaz ak senaryo estrès epi li note sa ki ta anile konklizyon an. Si yon done pa konnen, ekri sa klèman olye ou envante li. Bon abitid sa a itil menm lè desizyon final la se sispann, mande èd kalifye oswa pa fè tranzaksyon an. Egzanp edikatif sa yo pa prevwa rannman ni yo pa chwazi kantite ki apwopriye pou yon moun.",
          "Pou devwa, fè yon fèy risk vid pou yon enstriman fiksyon; pa sèvi ak yon kont reyèl. Mete sipozisyon pri antre ak sòti, kantite, miltiplikatè, frè, kondisyon levye oswa maj, faktè pòtfolyo ki pataje ak yon senaryo twou pri. Rekalkile lè yon sipozisyon chanje. Nan refleksyon an, make ki valè ki soti nan yon sous fyab, kiyès ki sipozisyon, epi kiyès ki enkoni; eksplike ki prèv ki ta chanje analiz la. Pa mete enfòmasyon sou kont, bous oswa idantite nan yon sistèm piblik. Tcheke lajan sitasyon an, kondisyon kontra, frè finansman ak règleman regleman an anvan ou konte sou nenpòt kalkil.",
          "Evalye kalite kalkil la separe ak kalite desizyon an. Yon divizyon kòrèk pa valide yon bidjè pèt ki pa apwopriye, kondisyon kontra ki manke oswa yon sous ki pa fyab. Anvan ou konte sou fèy la, verifye lajan sitasyon an mache ak lajan kont lan, miltiplikatè ak règleman an koresponn ak enstriman an, epi frè yo gen ladan finansman ki enpòtan. Ekri kesyon ki poko rezoud olye ou prezante sipozisyon kòm sètitid. Verifikasyon sa yo fè analiz la pi fasil pou revize, men yo pa retire ensètitid.",
        ],
        exercise: "Devwa: prepare fèy risk fiksyon ki dekri a epi make chak valè kòm verifye, sipoze oswa enkoni.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "Kisa yon estimasyon risk pozisyon reprezante?", options: ["Yon kalkil kondisyonèl ki baze sou sipozisyon ki ekri", "Yon garanti stop la ap egzekite nan pri egzak la", "Yon previzyon sou direksyon mache a", "Yon ranplasman pou li kondisyon kontra yo"], answer: "Yon kalkil kondisyonèl ki baze sou sipozisyon ki ekri", explanation: "Rezilta a depann de antre, sòti, miltiplikatè, depans ak ekzekisyon; twou pri oswa mank likidite ka fè pèt reyèl la diferan." },
      { type: "multiple-choice", prompt: "Nan egzanp aksyon an, ki distans pri a ant antre $25.00 ak sòti planifye $24.50?", options: ["$0.05", "$0.50", "$2.50", "$25.00"], answer: "$0.50", explanation: "$25.00 mwens $24.50 egal $0.50 pa aksyon, anvan frè ak glisman." },
      { type: "number", prompt: "Avèk bidjè imajinè $50 ak risk $0.50 pa aksyon, konbyen aksyon kalkil senp lan bay anvan depans?", answer: 100, explanation: "$50 divize pa $0.50 pa aksyon egal 100 aksyon; se yon egzanp matematik, pa yon konsèy." },
      { type: "true-false", prompt: "Yon lòd stop garanti pozisyon an ap fèmen nan pri deklanchman an menm si mache a fè yon twou pri.", answer: false, explanation: "Yon stop gen kondisyon ekzekisyon; mache rapid oswa twou pri ka bay yon lòt pri ekzekisyon." },
      { type: "multiple-choice", prompt: "Ki done ki nesesè nan relasyon senp pou kantite pozisyon an?", options: ["Bidjè pèt, antre, sòti planifye ak miltiplikatè kontra", "Nòt kou, tit nouvèl ak non itilizatè kont lan", "Sèlman dènye pri a", "Yon objektif rannman san pri sòti"], answer: "Bidjè pèt, antre, sòti planifye ak miltiplikatè kontra", explanation: "Kalkil la divize yon bidjè imajinè pa pèt pou chak inite ki soti nan distans pri ak miltiplikatè." },
      { type: "multiple-choice", prompt: "Poukisa de enstriman diferan ka toujou kreye risk pòtfolyo ki konsantre?", options: ["Yo ka depann de menm faktè ekonomik oswa likidite", "Senbòl diferan toujou deplase nan direksyon opoze", "Plizyè enstriman retire levye otomatikman", "Risk pòtfolyo egziste sèlman pou yon enstriman"], answer: "Yo ka depann de menm faktè ekonomik oswa likidite", explanation: "Pozisyon ka pataje ekspozisyon ak sektè, lajan, to oswa evènman; non diferan pa pwouve divèsifikasyon." },
      { type: "true-false", prompt: "Frè ak glisman ka fè pèt reyèl la diferan ak kalkil ki sèvi sèlman ak pri antre ak sòti.", answer: true, explanation: "Komisyon, spread, finansman ak yon pri ekzekisyon diferan ka ogmante pèt la." },
      { type: "multiple-choice", prompt: "Ki objektif prensipal yon senaryo estrès nan egzanp lan?", options: ["Teste kijan rezilta a chanje si yon sipozisyon vin mwens favorab", "Garanti pri estrès la ap rive", "Retire tout ensètitid", "Idantifye yon pwofi sèten"], answer: "Teste kijan rezilta a chanje si yon sipozisyon vin mwens favorab", explanation: "Senaryo a teste sansiblite estimasyon an; li pa prevwa ni garanti evènman an ap rive." },
      { type: "multiple-choice", prompt: "Dapre sous FINRA a, ki risk komès sou maj pote pou komès souvan?", options: ["Pèt ka depase montan ki te depoze okòmansman", "Tout lòd garanti pri ki parèt la", "Depans komès toujou zewo", "Maj retire risk mache"], answer: "Pèt ka depase montan ki te depoze okòmansman", explanation: "FINRA avèti komès sou maj ka lakoz pèt pi gwo pase depo inisyal la; verifye kondisyon kont ak règ lokal yo." },
      { type: "multiple-choice", prompt: "Ki enfòmasyon ki fè yon lòt moun ka verifye fèy risk la pi fasil?", options: ["Enstriman, done, sipozisyon, frè, sous, kalkil ak limit", "Sèlman kantite final la", "Yon deklarasyon estrateji a san risk", "Yon rannman espere ki pa verifye"], answer: "Enstriman, done, sipozisyon, frè, sous, kalkil ak limit", explanation: "Yon nòt repwodiktib montre metòd la ak ensètitid yo pou lòt moun ka verifye rezònman an." },
    ],
  },
  {
    language: "es",
    pages: [
      {
        title: "Riesgo, exposición y la decisión que se está tomando",
        learningObjectives: [
          "Distinguir una posible pérdida de una predicción sobre la dirección del mercado.",
          "Identificar fuentes de riesgo de mercado, apalancamiento, liquidez, costos y operación.",
          "Describir los supuestos necesarios antes de estimar la exposición a pérdidas de una posición.",
        ],
        paragraphs: [
          "La gestión del riesgo comienza por nombrar la decisión y las formas en que podría salir mal. En una operación, la exposición es la cantidad de un activo o contrato cuyo valor puede cambiar; la pérdida es el resultado financiero adverso después de considerar movimientos de precio, costos y ejecución. Una estimación del riesgo es condicional: describe un resultado bajo supuestos declarados, no promete que la pérdida se detendrá en esa cantidad. Esta diferencia importa porque el mercado puede saltarse el precio de salida previsto, la liquidez puede desaparecer y una orden puede ejecutarse a un precio distinto del solicitado.",
          "Separe riesgo de incertidumbre. Un modelo puede estimar la sensibilidad a un cambio de precio o calcular la pérdida entre una entrada y un nivel de salida previsto. No puede conocer todos los acontecimientos futuros, garantizar que habrá contraparte ni volver predecible un mercado volátil. La volatilidad describe variaciones de precios durante un período elegido; es un dato para el análisis, no una medida completa del riesgo. Dos posiciones con volatilidad histórica parecida pueden diferir en liquidez, apalancamiento, exposición a noticias y condiciones contractuales.",
          "Elabore un inventario en varios niveles. Para la operación, anote dirección, valor nominal, supuestos del stop, diferencial y comisiones. Para la cartera, busque concentración y posiciones que podrían perder juntas si cambia el mismo factor. Para la cuenta, compruebe efectivo disponible, préstamos, requisitos de margen y consecuencias de un déficit. En el plano operativo, considere disponibilidad de la plataforma, manejo de órdenes y su comprensión del instrumento. Un control solo es útil si responde a un riesgo que ya se identificó.",
          "Antes de calcular, registre instrumento, tipo de cuenta, divisa, entrada supuesta, condición de salida o invalidación, cantidad y costos. En contratos, confirme multiplicador y liquidación. Si falta un dato necesario, la conclusión honesta es que la estimación está incompleta, no inventar una cifra. FINRA advierte que la negociación frecuente puede producir pérdidas y costos mayores; con margen, las pérdidas pueden superar el depósito inicial. Esa advertencia no establece un límite garantizado de pérdida.",
        ],
        definitions: [
          { term: "Exposición", explanation: "Valor de mercado o sensibilidad contractual afectada por cambios de precio o tasa." },
          { term: "Estimación del riesgo", explanation: "Cálculo condicional con supuestos explícitos; no garantiza una pérdida máxima." },
        ],
        exercise: "Elija un instrumento hipotético y enumere seis datos necesarios para estimar su exposición a pérdidas. Marque los que no pueda verificar.",
        references: [reference],
      },
      {
        title: "Por qué la pérdida planificada puede diferir de la pérdida realizada",
        paragraphs: [
          "Un cálculo básico del tamaño de una posición comienza con la distancia entre una entrada supuesta y la salida prevista si el precio se mueve en contra. Para un instrumento lineal cotizado en la divisa de la cuenta, el riesgo de precio estimado por unidad es la distancia absoluta entre entrada y salida multiplicada por el multiplicador contractual. La cantidad estimada es un presupuesto hipotético de pérdida dividido por ese riesgo unitario. La operación aritmética puede hacer coherente un plan, pero no determina si la operación es adecuada, si la salida se ejecutará ni si el presupuesto es apropiado para una persona.",
          "Una orden stop indica qué hacer cuando se activa una condición; no garantiza necesariamente la ejecución al precio de activación. Un mercado rápido, una brecha entre sesiones, una suspensión o poca profundidad pueden causar deslizamiento. Una orden limitada fija el peor precio aceptable, pero quizá no se ejecute. Existe una compensación entre control del precio y certeza de ejecución. Si el plan cuenta una orden limitada no ejecutada como si ya hubiera reducido el riesgo, la exposición quedará subestimada.",
          "El apalancamiento cambia la exposición respecto del efectivo o patrimonio comprometido. Los fondos prestados o derivados pueden crear una posición mayor que el desembolso inicial. Eso amplifica el efecto de los movimientos y, según instrumento, cuenta, condiciones de la firma y jurisdicción, puede causar requisitos de margen, liquidación forzada o pérdidas superiores al depósito inicial. El margen no limita las pérdidas. FINRA describe riesgos de operar frecuentemente con margen y señala que la firma puede exigir que un déficit se atienda con prontitud; confirme los términos de su cuenta.",
          "Incluya los costos: comisiones, tarifas de mercado, financiación, diferencial y deslizamiento reducen el resultado neto. Costos pequeños y repetidos pueden acumularse con alta rotación. La liquidez también cambia: la profundidad visible puede variar antes de que llegue la orden y una orden grande puede ejecutarse a otro precio que la última cotización. Separe los supuestos de precio de los costos y la ejecución. Si los datos no justifican una cifra exacta de deslizamiento, indique un rango o pruebe un escenario de estrés en vez de aparentar precisión.",
        ],
        formulas: [{
          expression: "Unidades estimadas = presupuesto de pérdida ÷ (|entrada − salida prevista| × multiplicador del contrato)",
          explanation: "Esta relación simplificada supone un pago lineal, multiplicador conocido, salida cercana al precio previsto y ninguna conversión de divisa.",
          variables: [
            { symbol: "presupuesto de pérdida", meaning: "Cantidad hipotética para el ejercicio, no una recomendación personal." },
            { symbol: "entrada", meaning: "Precio supuesto de apertura por unidad." },
            { symbol: "salida prevista", meaning: "Precio supuesto de cierre adverso." },
            { symbol: "multiplicador", meaning: "Valor monetario que representa cada unidad de precio del contrato." },
          ],
          workedCalculation: "Con presupuesto de $50, distancia de $0.50 y multiplicador 1, el cálculo da 100 unidades antes de costos y deslizamiento.",
        }],
        exercise: "Explique por qué el disparador de un stop, la ejecución y una pérdida máxima garantizada son conceptos distintos.",
        references: [reference],
      },
      {
        title: "Ejemplo resuelto: calcular y poner a prueba los supuestos",
        paragraphs: [
          "Considere una cuenta de práctica hipotética con capital de $10,000. Se supone una entrada a $25 por acción y una salida prevista a $24.50. La distancia es $0.50 por acción. Para una acción sencilla con multiplicador uno, un presupuesto de ejercicio de $50 dividido por $0.50 produce 100 acciones. El valor nominal supuesto es 100 por $25, o $2,500. Estas cifras ilustran aritmética; no recomiendan un porcentaje de riesgo, tamaño de operación ni pronóstico.",
          "Añada ahora supuestos que el primer cálculo omitió. Suponga costos de ida y vuelta de $4 y una reserva de estrés por ejecución adversa de $0.10 por acción. En este caso deliberadamente simplificado, la exposición pasa a 100 por ($0.50 + $0.10) más $4, es decir, $64 en vez de $50. Bajo esos supuestos, la posición excede el presupuesto aritmético inicial. El estudiante puede revisar los supuestos, reducir unidades o no continuar; la fórmula no elige por él.",
          "Pruebe también una brecha. Si el mercado abre a $23.50 en lugar de negociar cerca de la salida prevista de $24.50, la pérdida de precio en 100 acciones es 100 por ($25 − $23.50), o $150 antes de costos. La orden stop pudo haberse ingresado correctamente; la diferencia surge porque el mercado no ofreció el precio supuesto. El ejemplo muestra que la distancia planificada del stop es una estimación, no una garantía contractual de pérdida máxima.",
          "Un cálculo útil se puede auditar. Registre unidades, diferencia de precio, multiplicador, costos, conversión de divisa si corresponde y supuestos de estrés. Separe la aritmética del juicio sobre tolerabilidad. Si el instrumento tiene pagos no lineales, condiciones variables, cargos de financiación o liquidación en otra divisa, la fórmula de acciones no basta; consulte especificaciones oficiales y un método adecuado. No copie el presupuesto hipotético de $50 como regla para otra cuenta.",
        ],
        examples: [{
          title: "Cálculo ilustrativo de una posición en acciones",
          illustrative: true,
          steps: [
            "Suponga entrada de $25.00 y salida prevista de $24.50: distancia de $0.50.",
            "Divida el presupuesto hipotético de $50 por $0.50 por acción: 100 acciones antes de costos.",
            "A $25 por acción, el valor nominal supuesto es $2,500.",
            "Añada $4 de costos y $0.10 de estrés por acción: 100 × $0.60 + $4 = $64.",
            "Si el precio cae a $23.50, la pérdida de precio es $150 antes de costos; el stop no garantizó una ejecución a $24.50.",
          ],
          conclusion: "El cálculo depende de sus supuestos y no es una recomendación de operación.",
        }],
        tables: [{
          title: "Qué puede cambiar la estimación",
          headers: ["Dato", "Supuesto base", "Pregunta de estrés"],
          rows: [
            ["Precio de salida", "$24.50", "¿Y si el siguiente precio disponible es $23.50?"],
            ["Costos", "$4 ida y vuelta", "¿Pueden subir tarifas, diferencial o financiación?"],
            ["Cantidad", "100 acciones", "¿Otra posición añade la misma exposición?"],
          ],
        }],
        exercise: "Recalcule la pérdida hipotética con salida a $24.00 y deslizamiento adverso de $0.15 por acción. Muestre cada paso.",
        references: [reference],
      },
      {
        title: "Laboratorio de caso: dos posiciones, un riesgo compartido",
        paragraphs: [
          "Este caso es ilustrativo, no un relato de un inversionista real ni de un episodio histórico. Un estudiante registra dos posiciones hipotéticas. La posición A tiene una pérdida planificada estimada de $50 y la B de $40. La suma aritmética es $90 antes de costos y deslizamiento adicional. Es útil, pero no describe todo el riesgo de cartera. Si ambas dependen del mismo sector, divisa, expectativa de tasas o dirección del mercado, un acontecimiento puede afectarles a la vez.",
          "La primera tarea del laboratorio es identificar factores comunes sin fingir que se conoce una correlación precisa. Anote qué podría causar una pérdida en cada posición y marque los factores que se superponen. Pregunte si la misma falta de liquidez, noticia, interrupción de plataforma o restricción de financiación podría afectar a ambas. Tener varios símbolos no garantiza diversificación; nombres distintos pueden ocultar una fuente común de riesgo. La conclusión debe separar evidencia de incertidumbre.",
          "La segunda tarea compara resultados planificados y estresados. Si A llega a su salida prevista pero B atraviesa su nivel de salida por una brecha, calcule la pérdida de B al precio estresado y vuelva a sumar el total. Añada los costos por separado. Si alguna posición usa fondos prestados o derivados, revise las condiciones de la cuenta y del contrato, sin suponer que la pérdida está limitada. FINRA advierte que el margen puede exponer al inversionista a pérdidas superiores a los fondos depositados inicialmente.",
          "Por último, registre un control que cambiaría la exposición: menos unidades, evitar posiciones superpuestas, un límite de cuenta, una instrucción de salida verificada o decidir no operar. El control debe ser observable y revisable. «Vigilar el mercado» no es medible; «calcular la pérdida planificada conjunta antes de enviar una orden» sí lo es. Aun así, no evita brechas ni garantiza ejecución. Una respuesta profesional dice qué reduce el control, qué no puede controlar y qué supuesto requiere mejor evidencia.",
        ],
        examples: [{
          title: "Revisión ilustrativa de un factor compartido",
          illustrative: true,
          steps: [
            "Registre la estimación planificada de A ($50) y B ($40).",
            "Súmelas: $90 antes de costos, deslizamiento adicional y estrés conjunto.",
            "Enumere factores comunes y pruebe un escenario adverso simultáneo.",
            "Recalcule el total estresado con precios hipotéticos; no trate estimaciones como límites de pérdida.",
            "Elija un control de exposición medible y describa sus límites.",
          ],
        }],
        supplementary: [{
          summary: "Por qué el caso no usa una cifra fija de correlación",
          paragraphs: [
            "Una correlación numérica depende de los datos, período, instrumentos y condiciones de mercado seleccionados. Puede cambiar y no garantiza el comportamiento conjunto durante el estrés. Este caso usa factores compartidos como filtro cualitativo, no como sustituto de un modelo de cartera validado.",
          ],
        }],
        exercise: "Entregue una nota de una página: exposición planificada conjunta, un factor compartido, un resultado estresado, un control y una limitación.",
        references: [reference],
      },
      {
        title: "Síntesis, evaluación y práctica profesional",
        learningObjectives: [
          "Explicar por qué una pérdida planificada no es una pérdida máxima garantizada.",
          "Usar evidencia y supuestos para comunicar un cálculo de riesgo de posición.",
          "Reconocer cuándo un instrumento o una cuenta requiere un análisis más especializado.",
        ],
        paragraphs: [
          "La idea central es que el riesgo es una pregunta estructurada sobre exposición, supuestos y pérdidas posibles, no una predicción del próximo precio. Una fórmula de tamaño de posición convierte un presupuesto hipotético y una distancia de precios en unidades, pero solo sirve si las especificaciones del instrumento, los supuestos de ejecución y los costos son correctos. Las órdenes stop y limitadas tienen propiedades de ejecución distintas; ninguna debe describirse como garantía universal contra pérdidas.",
          "Antes de evaluar una operación, distinga movimiento de mercado, apalancamiento, liquidez, costos, reglas de cuenta y fallas operativas. En la cartera, pregunte si varias posiciones dependen del mismo factor económico. En la cuenta, entienda efectivo, préstamos, margen y liquidación. Para negociación frecuente, FINRA recomienda evaluar objetivos y tolerancia al riesgo, comprender costos y sistemas de la firma, y no usar activos esenciales. Reglas, protecciones y términos varían; confirme los datos vigentes con su firma y autoridades aplicables.",
          "Una nota profesional es reproducible: permite identificar instrumento, datos, fórmula, supuestos, fuente, cálculo y limitaciones. Separa la estimación base del escenario de estrés y registra qué invalidaría la conclusión. Si falta un dato, lo declara. Este hábito sirve incluso cuando la decisión final es detenerse, buscar asistencia calificada o no operar. Ningún ejemplo educativo de este material predice rendimientos ni determina el tamaño apropiado para una persona.",
          "Para la tarea, prepare una hoja de riesgo en blanco para un instrumento ficticio, no para una cuenta real. Incluya supuestos de entrada y salida, unidades, multiplicador, costos, términos de margen, factores compartidos de cartera y un escenario de brecha. Recalcule al cambiar un supuesto. En una reflexión breve, identifique valores verificados, supuestos e incógnitas, y explique qué evidencia cambiaría el análisis. No introduzca datos privados de cuenta, billetera o identidad en un sistema público. Compruebe divisa de cotización, condiciones contractuales, financiación y liquidación antes de usar una cifra.",
          "Revise por separado la calidad del cálculo y la calidad de la decisión. Un cociente correcto no valida un presupuesto de pérdida inadecuado, condiciones contractuales incompletas ni una fuente débil. Antes de confiar en la hoja, confirme que la divisa cotizada coincide con la cuenta, que el multiplicador y la liquidación corresponden al instrumento y que los costos incluyen financiación y tarifas pertinentes. Registre preguntas sin resolver en vez de convertirlas en supuestos seguros. Estas comprobaciones hacen que el análisis pueda revisarse; no eliminan la incertidumbre.",
        ],
        exercise: "Tarea: prepare la hoja ficticia descrita y marque cada valor como verificado, supuesto o desconocido.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "¿Qué representa una estimación del riesgo de una posición?", options: ["Un cálculo condicional basado en supuestos declarados", "La garantía de ejecución exacta al precio stop", "Una predicción de la dirección del mercado", "Un sustituto de las especificaciones contractuales"], answer: "Un cálculo condicional basado en supuestos declarados", explanation: "Depende de entrada, salida, multiplicador, costos y ejecución; brechas o falta de liquidez pueden cambiar la pérdida realizada." },
      { type: "multiple-choice", prompt: "En el ejemplo, ¿cuál es la distancia entre entrada de $25.00 y salida prevista de $24.50?", options: ["$0.05", "$0.50", "$2.50", "$25.00"], answer: "$0.50", explanation: "$25.00 menos $24.50 equivale a $0.50 por acción antes de costos y deslizamiento." },
      { type: "number", prompt: "Con presupuesto hipotético de $50 y riesgo de $0.50 por acción, ¿cuántas acciones resulta antes de costos?", answer: 100, explanation: "$50 dividido por $0.50 por acción da 100 acciones; es aritmética ilustrativa, no consejo." },
      { type: "true-false", prompt: "Una orden stop garantiza el cierre al precio disparador incluso durante una brecha.", answer: false, explanation: "Una brecha o un mercado rápido puede producir una ejecución a otro precio." },
      { type: "multiple-choice", prompt: "¿Qué datos necesita la relación simplificada de tamaño de posición?", options: ["Presupuesto de pérdida, entrada, salida prevista y multiplicador", "Nota del curso, noticia y usuario de la cuenta", "Solo el último precio", "Un objetivo de retorno sin salida"], answer: "Presupuesto de pérdida, entrada, salida prevista y multiplicador", explanation: "La cantidad divide un presupuesto hipotético por la pérdida unitaria derivada de distancia y multiplicador." },
      { type: "multiple-choice", prompt: "¿Por qué dos valores distintos pueden concentrar el riesgo de cartera?", options: ["Pueden depender del mismo factor económico o de liquidez", "Símbolos distintos siempre se mueven en sentidos opuestos", "Varios valores eliminan automáticamente el apalancamiento", "El riesgo de cartera solo existe con un instrumento"], answer: "Pueden depender del mismo factor económico o de liquidez", explanation: "Pueden compartir exposición a sector, divisa, tasas o eventos; etiquetas diferentes no prueban diversificación." },
      { type: "true-false", prompt: "Costos y deslizamiento pueden hacer que la pérdida realizada difiera de un cálculo basado solo en precios.", answer: true, explanation: "Comisiones, diferencial, financiación y ejecución a otro precio pueden aumentar el resultado adverso." },
      { type: "multiple-choice", prompt: "¿Cuál es el propósito de un escenario de estrés en el ejemplo?", options: ["Probar el cambio si un supuesto se vuelve menos favorable", "Garantizar que ocurrirá el precio estresado", "Eliminar toda incertidumbre", "Identificar una ganancia segura"], answer: "Probar el cambio si un supuesto se vuelve menos favorable", explanation: "El escenario prueba la sensibilidad de la estimación; no predice ni garantiza el evento." },
      { type: "multiple-choice", prompt: "Según la fuente de FINRA, ¿qué riesgo se asocia con operar frecuentemente con margen?", options: ["Las pérdidas pueden superar el depósito inicial", "Todas las órdenes garantizan el precio mostrado", "Los costos siempre son cero", "El margen elimina el riesgo de mercado"], answer: "Las pérdidas pueden superar el depósito inicial", explanation: "FINRA advierte que las pérdidas con margen pueden superar los fondos depositados; confirme reglas y términos aplicables." },
      { type: "multiple-choice", prompt: "¿Qué hace que una hoja de riesgo sea más fácil de revisar?", options: ["Instrumento, datos, supuestos, costos, fuente, cálculo y límites", "Solo la cantidad final", "Afirmar que la estrategia es segura", "Un rendimiento esperado no verificado"], answer: "Instrumento, datos, supuestos, costos, fuente, cálculo y límites", explanation: "Una nota reproducible muestra método e incertidumbre para que otra persona pueda revisar el razonamiento." },
    ],
  },
  {
    language: "fr",
    pages: [
      {
        title: "Risque, exposition et décision étudiée",
        learningObjectives: [
          "Distinguer une perte possible d’une prévision sur l’orientation du marché.",
          "Identifier les risques de marché, de levier, de liquidité, de coût et d’exploitation.",
          "Décrire les hypothèses nécessaires avant d’estimer l’exposition à la perte d’une position.",
        ],
        paragraphs: [
          "La gestion du risque commence par nommer la décision et les façons dont elle peut échouer. Dans une opération, l’exposition correspond à la quantité d’un actif ou d’un contrat dont la valeur peut changer; la perte est le résultat financier défavorable après prise en compte des mouvements de prix, des coûts et de l’exécution. Une estimation du risque est conditionnelle: elle décrit un résultat sous des hypothèses explicites, sans promettre que la perte s’arrêtera à ce montant. Cette distinction compte, car le marché peut franchir le prix de sortie prévu, la liquidité peut disparaître et l’ordre peut être exécuté à un autre prix.",
          "Distinguez le risque de l’incertitude. Un modèle peut estimer la sensibilité à une variation de prix ou calculer la perte entre une entrée et un niveau de sortie prévu. Il ne peut connaître tous les événements futurs, garantir une contrepartie ni rendre prévisible un marché volatil. La volatilité décrit les variations observées pendant une période choisie; c’est un élément d’analyse, pas une mesure complète du risque. Deux positions à volatilité historique similaire peuvent différer par leur liquidité, leur levier, leur exposition aux nouvelles et leurs conditions contractuelles.",
          "Établissez un inventaire à plusieurs niveaux. Pour l’opération, notez le sens, le notionnel, les hypothèses de stop, l’écart achat-vente et les frais. Pour le portefeuille, cherchez les concentrations et les positions susceptibles de baisser ensemble si un même facteur évolue. Pour le compte, vérifiez les liquidités, l’emprunt, les exigences de marge et les conséquences d’un déficit. Sur le plan opérationnel, considérez la disponibilité de la plateforme, le traitement des ordres et votre compréhension de l’instrument. Un contrôle n’est utile que s’il répond à un risque identifié.",
          "Avant le calcul, notez l’instrument, le type de compte, la devise, le prix d’entrée supposé, la condition de sortie ou d’invalidation, la quantité et les coûts. Pour un contrat, vérifiez le multiplicateur et le règlement. Si une donnée nécessaire manque, la conclusion honnête est que l’estimation est incomplète, et non qu’il faut inventer un chiffre. FINRA avertit que les opérations fréquentes peuvent entraîner des pertes et des coûts plus élevés; avec marge, les pertes peuvent dépasser le dépôt initial. Cela ne constitue pas un plafond garanti.",
        ],
        definitions: [
          { term: "Exposition", explanation: "Valeur de marché ou sensibilité contractuelle affectée par une variation de prix ou de taux." },
          { term: "Estimation du risque", explanation: "Calcul conditionnel reposant sur des hypothèses explicites; ce n’est pas une perte maximale garantie." },
        ],
        exercise: "Choisissez un instrument fictif et listez six données nécessaires à l’estimation de son exposition à la perte. Marquez celles que vous ne pouvez pas vérifier.",
        references: [reference],
      },
      {
        title: "Pourquoi la perte prévue peut différer de la perte réalisée",
        paragraphs: [
          "Un calcul élémentaire de taille de position part de l’écart entre une entrée supposée et une sortie prévue si le marché évolue défavorablement. Pour un instrument linéaire coté dans la devise du compte, le risque de prix estimé par unité correspond à l’écart absolu entre entrée et sortie multiplié par le multiplicateur du contrat. La quantité estimée est un budget de perte hypothétique divisé par ce risque unitaire. Le calcul peut rendre un plan cohérent, mais il ne décide ni de la pertinence de l’opération, ni de l’exécution de la sortie, ni du caractère approprié du budget.",
          "Un ordre stop indique quoi faire après le déclenchement d’une condition; il ne garantit pas nécessairement une exécution au prix de déclenchement. Un marché rapide, un gap entre deux séances, une interruption ou une faible profondeur peuvent entraîner du glissement. Un ordre à cours limité fixe le pire prix acceptable, mais peut ne pas être exécuté. Il existe donc un compromis entre maîtrise du prix et certitude d’exécution. Si le plan traite un ordre limité non exécuté comme une réduction effective du risque, l’exposition sera sous-estimée.",
          "Le levier modifie l’exposition par rapport aux liquidités ou aux fonds propres engagés. Un emprunt ou un produit dérivé peut créer une position supérieure à la mise initiale. Cela amplifie les effets des variations de prix et peut, selon l’instrument, le compte, les conditions de la firme et la juridiction, entraîner des exigences de marge, une liquidation forcée ou des pertes supérieures au dépôt initial. La marge ne plafonne pas les pertes. FINRA décrit les risques du trading fréquent sur marge et indique qu’un déficit peut devoir être comblé rapidement; vérifiez les règles propres à votre compte.",
          "Intégrez les coûts: commissions, frais de marché, financement, écart et glissement réduisent le résultat net. De petits coûts répétés s’accumulent lorsque le taux de rotation est élevé. La liquidité évolue également: la profondeur affichée peut changer avant l’arrivée de l’ordre et un ordre important peut être exécuté à un prix différent de la dernière cotation. Présentez séparément les hypothèses de prix, de coût et d’exécution. Si les données ne justifient pas un chiffre précis de glissement, indiquez une fourchette ou testez un scénario de stress plutôt que d’afficher une précision trompeuse.",
        ],
        formulas: [{
          expression: "Unités estimées = budget de perte ÷ (|entrée − sortie prévue| × multiplicateur du contrat)",
          explanation: "Cette relation simplifiée suppose un résultat linéaire, un multiplicateur connu, une sortie proche du prix prévu et aucune conversion de devise.",
          variables: [
            { symbol: "budget de perte", meaning: "Montant fictif pour l’exercice, et non une recommandation personnelle." },
            { symbol: "entrée", meaning: "Prix d’ouverture supposé par unité." },
            { symbol: "sortie prévue", meaning: "Prix de clôture supposé en cas de mouvement défavorable." },
            { symbol: "multiplicateur", meaning: "Valeur monétaire représentée par une unité de prix du contrat." },
          ],
          workedCalculation: "Avec un budget de 50 $, un écart de 0,50 $ et un multiplicateur de 1, le calcul donne 100 unités avant coûts et glissement.",
        }],
        exercise: "Expliquez pourquoi le déclencheur d’un stop, son exécution et une perte maximale garantie sont trois notions différentes.",
        references: [reference],
      },
      {
        title: "Exemple résolu: calculer puis contester les hypothèses",
        paragraphs: [
          "Considérez un compte d’exercice fictif de 10 000 $. L’entrée supposée est de 25 $ par action et la sortie prévue de 24,50 $. L’écart est de 0,50 $ par action. Pour une action simple avec un multiplicateur égal à un, un budget d’exercice de 50 $ divisé par 0,50 $ donne 100 actions. La valeur notionnelle supposée est de 100 fois 25 $, soit 2 500 $. Ces chiffres illustrent un calcul; ils ne recommandent ni un pourcentage de risque, ni une taille de position, ni une prévision de prix.",
          "Ajoutez les hypothèses omises au premier calcul. Supposons des coûts aller-retour de 4 $ et une réserve de stress de 0,10 $ par action pour une exécution défavorable. Dans ce cas volontairement simplifié, l’exposition devient 100 fois (0,50 $ + 0,10 $), plus 4 $, soit 64 $ au lieu de 50 $. Selon ces hypothèses, la position dépasse le budget arithmétique initial. L’élève peut revoir ses hypothèses, réduire la quantité ou renoncer; la formule ne prend pas cette décision à sa place.",
          "Testez ensuite un gap. Si le marché ouvre à 23,50 $ au lieu de traiter près de la sortie prévue à 24,50 $, la perte de prix sur 100 actions est de 100 fois (25 $ − 23,50 $), soit 150 $ avant coûts. Le stop a pu être correctement saisi; l’écart vient du fait que le marché n’a pas proposé le prix supposé. L’exemple montre que la distance prévue d’un stop est une estimation, pas une garantie contractuelle de perte maximale.",
          "Un calcul utile doit être vérifiable. Consignez la quantité, l’écart de prix, le multiplicateur, les coûts, la conversion de devise si nécessaire et les hypothèses de stress. Séparez le calcul du jugement sur la tolérance de l’exposition. Si le produit a un résultat non linéaire, des modalités variables, des frais de financement ou un règlement dans une autre devise, la formule de l’action ne suffit pas; consultez les spécifications officielles et une méthode adaptée. Ne reprenez pas le budget fictif de 50 $ comme règle pour un autre compte.",
        ],
        examples: [{
          title: "Calcul illustratif d’une position en actions",
          illustrative: true,
          steps: [
            "Supposez une entrée à 25,00 $ et une sortie à 24,50 $: l’écart est de 0,50 $.",
            "Divisez le budget fictif de 50 $ par 0,50 $ par action: 100 actions avant coûts.",
            "À 25 $ par action, la valeur notionnelle supposée est de 2 500 $.",
            "Ajoutez 4 $ de coûts et 0,10 $ de stress par action: 100 × 0,60 $ + 4 $ = 64 $.",
            "Si le prix tombe à 23,50 $, la perte de prix est de 150 $ avant coûts; le stop n’a pas garanti une exécution à 24,50 $.",
          ],
          conclusion: "Le calcul dépend de ses hypothèses et ne constitue pas une recommandation d’opération.",
        }],
        tables: [{
          title: "Facteurs qui modifient l’estimation",
          headers: ["Donnée", "Hypothèse de base", "Question de stress"],
          rows: [
            ["Prix de sortie", "24,50 $", "Et si le prochain prix disponible était 23,50 $?"],
            ["Coûts", "4 $ aller-retour", "Les frais, l’écart ou le financement peuvent-ils augmenter?"],
            ["Quantité", "100 actions", "Une autre position ajoute-t-elle la même exposition?"],
          ],
        }],
        exercise: "Recalculez la perte fictive avec une sortie à 24,00 $ et un glissement défavorable de 0,15 $ par action. Montrez chaque étape.",
        references: [reference],
      },
      {
        title: "Étude de cas pratique: deux positions, un risque commun",
        paragraphs: [
          "Ce cas est illustratif; il ne décrit ni un investisseur réel ni un événement historique. Une personne étudie deux positions fictives. La position A présente une perte prévue estimée à 50 $ et la position B à 40 $. Leur somme arithmétique est de 90 $ avant coûts et glissement au-delà des sorties supposées. Cette somme est utile, mais elle ne décrit pas tout le risque du portefeuille. Si les deux positions dépendent du même secteur, de la même devise, d’une anticipation de taux ou de la direction générale du marché, un seul événement peut les affecter ensemble.",
          "La première tâche consiste à repérer les facteurs communs sans prétendre connaître une corrélation exacte. Notez ce qui pourrait entraîner une perte pour chaque position et soulignez les recoupements. Demandez-vous si le même manque de liquidité, la même nouvelle, une interruption de plateforme ou une contrainte de financement pourrait toucher les deux. Plusieurs symboles ne garantissent pas la diversification; des noms différents peuvent masquer une source commune de risque. La conclusion doit distinguer les éléments observés de l’incertitude.",
          "La deuxième tâche compare les résultats prévus et stressés. Si A atteint sa sortie prévue mais que B franchit la sienne lors d’un gap, calculez la perte de B au prix stressé puis recalculez le total combiné. Ajoutez les coûts séparément. Si une position utilise un emprunt ou un dérivé, consultez les conditions du compte et du contrat au lieu de supposer que la perte est plafonnée. FINRA avertit que la marge peut exposer les investisseurs à des pertes supérieures aux fonds déposés initialement.",
          "Enfin, consignez le contrôle qui modifierait l’exposition: moins d’unités, pas de positions qui se chevauchent, une limite de compte, une instruction de sortie vérifiée ou le choix de ne pas opérer. Le contrôle doit être observable et révisable. «Surveiller attentivement le marché» n’est pas mesurable; «calculer la perte prévue totale avant l’envoi d’un ordre» l’est davantage. Même ce contrôle n’empêche pas les gaps et ne garantit pas l’exécution. Une réponse professionnelle précise ce qu’il réduit, ce qu’il ne contrôle pas et quelle hypothèse exige de meilleures preuves.",
        ],
        examples: [{
          title: "Examen illustratif d’un facteur commun",
          illustrative: true,
          steps: [
            "Notez les estimations prévues de A (50 $) et B (40 $).",
            "Additionnez-les: 90 $ avant coûts, glissement supplémentaire et stress commun.",
            "Listez les facteurs communs et testez un scénario défavorable simultané.",
            "Recalculez le total stressé avec les prix fictifs; ne traitez pas les estimations comme des plafonds.",
            "Choisissez un contrôle mesurable et indiquez ses limites.",
          ],
        }],
        supplementary: [{
          summary: "Pourquoi le cas n’utilise pas un coefficient fixe de corrélation",
          paragraphs: [
            "Une corrélation numérique dépend des données, de la période, des instruments et des conditions de marché choisis. Elle peut évoluer et ne garantit pas le comportement commun lors d’un stress. Le cas utilise les facteurs partagés comme filtre qualitatif, et non comme substitut à un modèle de portefeuille validé.",
          ],
        }],
        exercise: "Rédigez une note d’une page: exposition prévue combinée, facteur commun, résultat stressé, contrôle et limite de ce contrôle.",
        references: [reference],
      },
      {
        title: "Synthèse, évaluation et pratique professionnelle",
        learningObjectives: [
          "Expliquer pourquoi une perte prévue ne garantit pas une perte maximale.",
          "Utiliser des preuves et des hypothèses pour communiquer un calcul de risque de position.",
          "Repérer quand un instrument ou un compte nécessite une analyse plus spécialisée.",
        ],
        paragraphs: [
          "L’idée centrale est que le risque est une question structurée d’exposition, d’hypothèses et de pertes possibles, et non une prédiction du prochain cours. Une formule de taille de position transforme un budget fictif et un écart de prix en unités, mais son résultat dépend des spécifications de l’instrument, des hypothèses d’exécution et des coûts. Les ordres stop et limités ont des propriétés d’exécution différentes; aucun ne doit être présenté comme une garantie universelle contre les pertes.",
          "Avant d’évaluer une opération, distinguez mouvement de marché, levier, liquidité, coûts, règles du compte et défaillance opérationnelle. À l’échelle du portefeuille, demandez-vous si plusieurs positions dépendent du même facteur économique. À l’échelle du compte, comprenez les liquidités, l’emprunt, la marge et le règlement. Pour les opérations fréquentes, FINRA recommande d’évaluer ses objectifs et sa tolérance au risque, de comprendre les coûts et les systèmes de la firme, et de ne pas engager des actifs essentiels. Les règles et protections varient; vérifiez les modalités en vigueur auprès de votre firme et des autorités compétentes.",
          "Une note professionnelle est reproductible: un lecteur peut retrouver l’instrument, les données, la formule, les hypothèses, la source, le calcul et les limites. Elle distingue l’estimation de base du scénario de stress et indique ce qui invaliderait la conclusion. Si une donnée manque, elle le dit. Cette méthode est utile même si la décision finale consiste à s’arrêter, demander une aide qualifiée ou ne pas opérer. Aucun exemple pédagogique ne prédit un rendement ni ne détermine la taille adaptée à une personne.",
          "Pour le devoir, construisez une feuille de risque vierge pour un instrument fictif, pas pour un compte réel. Incluez les entrées et sorties supposées, unités, multiplicateur, coûts, modalités de marge, facteurs communs du portefeuille et un scénario de gap. Recalculez après changement d’une hypothèse. Dans une courte réflexion, marquez les valeurs vérifiées, supposées et inconnues; dites quelles preuves changeraient l’analyse. Ne saisissez pas de données privées de compte, de portefeuille numérique ou d’identité dans un système public. Vérifiez la devise de cotation, les modalités du contrat, le financement et le règlement.",
          "Évaluez séparément la qualité du calcul et celle de la décision. Un quotient exact ne valide pas un budget de perte inadapté, des modalités contractuelles manquantes ou une source fragile. Avant d’utiliser la feuille, vérifiez que la devise de cotation correspond au compte, que le multiplicateur et le règlement décrivent l’instrument, et que les coûts couvrent le financement et les frais pertinents. Consignez les questions non résolues plutôt que de les transformer en certitudes. Ces contrôles rendent l’analyse vérifiable, sans supprimer l’incertitude.",
        ],
        exercise: "Devoir: préparez la feuille fictive décrite et marquez chaque valeur comme vérifiée, supposée ou inconnue.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "Que représente une estimation du risque d’une position?", options: ["Un calcul conditionnel fondé sur des hypothèses déclarées", "La garantie d’une exécution au prix stop exact", "Une prévision de la direction du marché", "Un remplacement des spécifications du contrat"], answer: "Un calcul conditionnel fondé sur des hypothèses déclarées", explanation: "Elle dépend de l’entrée, de la sortie, du multiplicateur, des coûts et de l’exécution; un gap ou un manque de liquidité peut modifier la perte." },
      { type: "multiple-choice", prompt: "Dans l’exemple, quel est l’écart entre l’entrée à 25,00 $ et la sortie prévue à 24,50 $?", options: ["0,05 $", "0,50 $", "2,50 $", "25,00 $"], answer: "0,50 $", explanation: "25,00 $ moins 24,50 $ donne 0,50 $ par action, avant coûts et glissement." },
      { type: "number", prompt: "Avec un budget fictif de 50 $ et un risque de 0,50 $ par action, combien d’actions le calcul donne-t-il avant coûts?", answer: 100, explanation: "50 $ divisés par 0,50 $ par action donnent 100 actions; c’est un exemple arithmétique, pas un conseil." },
      { type: "true-false", prompt: "Un ordre stop garantit une clôture au prix de déclenchement même lors d’un gap.", answer: false, explanation: "Un gap ou un marché rapide peut entraîner une exécution à un autre prix." },
      { type: "multiple-choice", prompt: "Quelles données requiert la relation simplifiée de taille de position?", options: ["Budget de perte, entrée, sortie prévue et multiplicateur", "Note du cours, nouvelle et nom d’utilisateur", "Seulement le dernier cours", "Objectif de rendement sans sortie"], answer: "Budget de perte, entrée, sortie prévue et multiplicateur", explanation: "La quantité divise un budget fictif par la perte unitaire issue de l’écart et du multiplicateur." },
      { type: "multiple-choice", prompt: "Pourquoi deux titres différents peuvent-ils concentrer le risque du portefeuille?", options: ["Ils peuvent dépendre du même facteur économique ou de liquidité", "Des symboles différents évoluent toujours en sens inverse", "Plusieurs titres suppriment automatiquement le levier", "Le risque de portefeuille ne concerne qu’un instrument"], answer: "Ils peuvent dépendre du même facteur économique ou de liquidité", explanation: "Ils peuvent partager une exposition à un secteur, une devise, des taux ou un événement; des noms distincts ne prouvent pas la diversification." },
      { type: "true-false", prompt: "Les coûts et le glissement peuvent différencier la perte réalisée d’un calcul fondé uniquement sur les prix.", answer: true, explanation: "Commissions, écart, financement et exécution à un autre prix peuvent augmenter la perte." },
      { type: "multiple-choice", prompt: "Quel est le but principal du scénario de stress dans l’exemple?", options: ["Tester le changement lorsque une hypothèse devient moins favorable", "Garantir l’arrivée du prix stressé", "Supprimer toute incertitude", "Trouver un profit certain"], answer: "Tester le changement lorsque une hypothèse devient moins favorable", explanation: "Le scénario teste la sensibilité de l’estimation; il ne prédit ni ne garantit l’événement." },
      { type: "multiple-choice", prompt: "Selon la source FINRA, quel risque accompagne les opérations fréquentes sur marge?", options: ["Les pertes peuvent dépasser le dépôt initial", "Tous les ordres garantissent le cours affiché", "Les coûts sont toujours nuls", "La marge supprime le risque de marché"], answer: "Les pertes peuvent dépasser le dépôt initial", explanation: "FINRA avertit que les pertes sur marge peuvent excéder les fonds déposés; vérifiez les règles et modalités applicables." },
      { type: "multiple-choice", prompt: "Qu’est-ce qui facilite la vérification d’une feuille de risque?", options: ["Instrument, données, hypothèses, coûts, source, calcul et limites", "La quantité finale seulement", "Affirmer que la stratégie est sûre", "Un rendement attendu non vérifié"], answer: "Instrument, données, hypothèses, coûts, source, calcul et limites", explanation: "Une note reproductible expose la méthode et l’incertitude pour permettre la vérification du raisonnement." },
    ],
  },
  {
    language: "pt-BR",
    pages: [
      {
        title: "Risco, exposição e a decisão em análise",
        learningObjectives: [
          "Distinguir uma possível perda de uma previsão sobre a direção do mercado.",
          "Identificar fontes de risco de mercado, alavancagem, liquidez, custos e operação.",
          "Descrever as premissas necessárias antes de estimar a exposição a perdas de uma posição.",
        ],
        paragraphs: [
          "A gestão de risco começa ao nomear a decisão e as formas como ela pode dar errado. Em uma operação, exposição é a quantidade de um ativo ou contrato cujo valor pode mudar; perda é o resultado financeiro adverso após considerar movimento de preço, custos e execução. Uma estimativa de risco é condicional: descreve um resultado sob premissas declaradas, não promete que a perda parará naquele valor. Isso importa porque o mercado pode ultrapassar o preço de saída previsto, a liquidez pode desaparecer e a ordem pode ser executada por outro preço.",
          "Separe risco de incerteza. Um modelo pode estimar a sensibilidade a uma variação de preço ou calcular a perda entre uma entrada e um nível de saída planejado. Ele não conhece todos os eventos futuros, não garante uma contraparte e não torna previsível um mercado volátil. Volatilidade descreve variações observadas em um período escolhido; é um dado de análise, não uma medida completa de risco. Duas posições com volatilidade histórica semelhante podem diferir em liquidez, alavancagem, exposição a notícias e termos contratuais.",
          "Faça um inventário em vários níveis. Para a operação, anote direção, valor nominal, premissas do stop, spread e tarifas. Para a carteira, procure concentração e posições que podem perder juntas quando o mesmo fator muda. Para a conta, confira caixa disponível, empréstimos, requisitos de margem e consequências de um déficit. No aspecto operacional, considere disponibilidade da plataforma, tratamento das ordens e seu entendimento do instrumento. Um controle só é útil quando responde a um risco já identificado.",
          "Antes do cálculo, registre instrumento, tipo de conta, moeda, entrada assumida, condição de saída ou invalidação, quantidade e custos. Em contratos, confirme multiplicador e liquidação. Se faltar uma informação necessária, a conclusão honesta é que a estimativa está incompleta, não inventar um número. A FINRA alerta que operações frequentes podem gerar perdas e custos maiores; com margem, as perdas podem superar o depósito inicial. Isso não estabelece um limite garantido de perda.",
        ],
        definitions: [
          { term: "Exposição", explanation: "Valor de mercado ou sensibilidade contratual afetada por uma variação de preço ou taxa." },
          { term: "Estimativa de risco", explanation: "Cálculo condicional com premissas explícitas; não é uma perda máxima garantida." },
        ],
        exercise: "Escolha um instrumento hipotético e liste seis dados necessários para estimar sua exposição a perdas. Marque os que não consegue verificar.",
        references: [reference],
      },
      {
        title: "Por que a perda planejada pode diferir da perda realizada",
        paragraphs: [
          "Um cálculo básico do tamanho da posição começa pela distância entre uma entrada presumida e a saída planejada se o preço se mover contra a posição. Para um instrumento linear cotado na moeda da conta, o risco de preço estimado por unidade é a distância absoluta entre entrada e saída multiplicada pelo multiplicador do contrato. A quantidade estimada é um orçamento hipotético de perda dividido por esse risco unitário. A aritmética pode tornar o plano coerente, mas não determina se a operação é adequada, se a saída será executada ou se o orçamento é apropriado para alguém.",
          "Uma ordem stop é uma instrução após uma condição de disparo; não garante necessariamente execução no preço de disparo. Mercado rápido, gap entre sessões, interrupção ou pouca profundidade podem causar slippage. Uma ordem limitada define o pior preço aceitável, mas talvez não seja executada. Existe uma troca entre controle de preço e certeza de execução. Se o plano considerar uma ordem limitada não executada como se já tivesse reduzido o risco, a exposição ficará subestimada.",
          "A alavancagem muda a exposição em relação ao caixa ou patrimônio comprometido. Dinheiro emprestado ou derivativos podem criar uma posição maior que o desembolso inicial. Isso amplia o efeito das variações e, conforme instrumento, conta, termos da corretora e jurisdição, pode gerar exigências de margem, liquidação forçada ou perdas superiores ao depósito inicial. Margem não limita perdas. A FINRA descreve os riscos de operações frequentes com margem e informa que a corretora pode exigir a cobertura rápida de um déficit; confira os termos específicos da conta.",
          "Inclua os custos: comissões, tarifas de mercado, financiamento, spread e slippage reduzem o resultado líquido. Custos pequenos e repetidos se acumulam em estratégias de alta rotatividade. A liquidez também muda: a profundidade exibida pode variar antes da chegada da ordem, e uma ordem grande pode ser executada por preço diferente da última cotação. Separe premissas de preço, custos e execução. Se os dados não justificarem um valor preciso de slippage, informe uma faixa ou teste um cenário de estresse em vez de apresentar falsa precisão.",
        ],
        formulas: [{
          expression: "Unidades estimadas = orçamento de perda ÷ (|entrada − saída planejada| × multiplicador do contrato)",
          explanation: "A relação simplificada presume retorno linear, multiplicador conhecido, saída próxima do preço planejado e nenhuma conversão de moeda.",
          variables: [
            { symbol: "orçamento de perda", meaning: "Valor hipotético do exercício, não uma recomendação pessoal." },
            { symbol: "entrada", meaning: "Preço presumido de abertura por unidade." },
            { symbol: "saída planejada", meaning: "Preço presumido de fechamento adverso." },
            { symbol: "multiplicador", meaning: "Valor monetário representado por cada unidade de preço do contrato." },
          ],
          workedCalculation: "Com orçamento de $50, distância de $0,50 e multiplicador 1, o cálculo resulta em 100 unidades antes de custos e slippage.",
        }],
        exercise: "Explique por que o disparo de um stop, sua execução e uma perda máxima garantida são três conceitos diferentes.",
        references: [reference],
      },
      {
        title: "Exemplo resolvido: calcular e questionar as premissas",
        paragraphs: [
          "Considere uma conta de exercício hipotética com patrimônio de $10.000. A entrada presumida é de $25 por ação e a saída planejada é de $24,50. A distância é $0,50 por ação. Para uma ação simples com multiplicador um, um orçamento de exercício de $50 dividido por $0,50 resulta em 100 ações. O valor nominal presumido é 100 vezes $25, ou $2.500. Esses números ilustram a aritmética; não recomendam percentual de risco, tamanho de posição nem previsão de preço.",
          "Agora inclua premissas deixadas de fora do primeiro cálculo. Suponha custos de ida e volta de $4 e uma reserva de estresse de execução adversa de $0,10 por ação. Nesse caso deliberadamente simplificado, a exposição passa a 100 vezes ($0,50 + $0,10), mais $4, totalizando $64 em vez de $50. Sob essas premissas, a posição excede o orçamento aritmético inicial. O estudante pode rever as premissas, reduzir unidades ou não prosseguir; a fórmula não escolhe por ele.",
          "Teste também um gap. Se o mercado abrir a $23,50 em vez de negociar perto da saída planejada de $24,50, a perda de preço em 100 ações será 100 vezes ($25 − $23,50), ou $150 antes dos custos. O stop pode ter sido inserido corretamente; a diferença ocorre porque o mercado não ofereceu o preço presumido. O exemplo demonstra que a distância planejada do stop é uma estimativa, não uma garantia contratual de perda máxima.",
          "Um cálculo útil pode ser auditado. Registre unidades, diferença de preço, multiplicador, custos, conversão de moeda quando aplicável e premissas de estresse. Separe a aritmética do julgamento sobre tolerabilidade. Se o instrumento tiver retorno não linear, termos variáveis, custos de financiamento ou liquidação em outra moeda, a fórmula de ações não basta; consulte as especificações oficiais e um método adequado. Não copie o orçamento hipotético de $50 como regra para outra conta.",
        ],
        examples: [{
          title: "Cálculo ilustrativo de posição em ações",
          illustrative: true,
          steps: [
            "Suponha entrada a $25,00 e saída planejada a $24,50: distância de $0,50.",
            "Divida o orçamento hipotético de $50 por $0,50 por ação: 100 ações antes dos custos.",
            "A $25 por ação, o valor nominal presumido é $2.500.",
            "Some $4 de custos e $0,10 de estresse por ação: 100 × $0,60 + $4 = $64.",
            "Se o preço cair a $23,50, a perda de preço será $150 antes dos custos; o stop não garantiu execução a $24,50.",
          ],
          conclusion: "O cálculo depende das premissas e não é uma recomendação de operação.",
        }],
        tables: [{
          title: "O que pode mudar a estimativa",
          headers: ["Dado", "Premissa base", "Pergunta de estresse"],
          rows: [
            ["Preço de saída", "$24,50", "E se o próximo preço disponível for $23,50?"],
            ["Custos", "$4 ida e volta", "Tarifas, spread ou financiamento podem aumentar?"],
            ["Quantidade", "100 ações", "Outra posição adiciona a mesma exposição?"],
          ],
        }],
        exercise: "Recalcule a perda hipotética com saída a $24,00 e slippage adverso de $0,15 por ação. Mostre cada etapa.",
        references: [reference],
      },
      {
        title: "Estudo de caso prático: duas posições, um risco compartilhado",
        paragraphs: [
          "Este caso é ilustrativo; não descreve um investidor real nem um evento histórico. Um estudante registra duas posições hipotéticas. A posição A tem perda planejada estimada em $50 e a posição B em $40. A soma aritmética é $90 antes de custos e slippage além das saídas presumidas. A soma é útil, mas não descreve todo o risco da carteira. Se ambas dependerem do mesmo setor, moeda, expectativa de juros ou direção de mercado, um evento pode afetá-las ao mesmo tempo.",
          "A primeira tarefa do laboratório é identificar fatores comuns sem fingir conhecer uma correlação precisa. Anote o que poderia causar perda em cada posição e marque os fatores sobrepostos. Pergunte se a mesma falta de liquidez, notícia, interrupção da plataforma ou restrição de financiamento poderia afetar ambas. Vários símbolos não garantem diversificação; nomes diferentes podem ocultar uma fonte comum de risco. A conclusão deve separar evidência de incerteza.",
          "A segunda tarefa compara resultados planejados e estressados. Se A atingir sua saída planejada, mas B passar por um gap, calcule a perda de B pelo preço de estresse e some novamente o total. Adicione os custos separadamente. Se uma posição usar dinheiro emprestado ou derivativo, revise os termos da conta e do contrato em vez de presumir que a perda está limitada. A FINRA alerta que a margem pode expor investidores a perdas superiores aos valores depositados inicialmente.",
          "Por fim, registre o controle que mudaria a exposição: menos unidades, evitar posições sobrepostas, um limite de conta, uma instrução de saída verificada ou decidir não operar. O controle deve ser observável e revisável. “Acompanhar o mercado” não é mensurável; “calcular a perda planejada conjunta antes de enviar uma ordem” é. Mesmo assim, o controle não evita gaps nem garante execução. Uma resposta profissional informa o que ele reduz, o que não controla e qual premissa precisa de evidência melhor.",
        ],
        examples: [{
          title: "Revisão ilustrativa de fator compartilhado",
          illustrative: true,
          steps: [
            "Registre as estimativas planejadas de A ($50) e B ($40).",
            "Some-as: $90 antes de custos, slippage adicional e estresse conjunto.",
            "Liste fatores comuns e teste um cenário adverso simultâneo.",
            "Recalcule o total estressado com preços hipotéticos; não trate estimativas como limites de perda.",
            "Escolha um controle de exposição mensurável e declare seus limites.",
          ],
        }],
        supplementary: [{
          summary: "Por que o caso não usa uma correlação fixa",
          paragraphs: [
            "Uma estimativa numérica de correlação depende dos dados, período, instrumentos e condições de mercado escolhidos. Ela pode mudar e não garante o comportamento conjunto durante um estresse. Este caso usa fatores compartilhados como triagem qualitativa, não como substituto de um modelo de carteira validado.",
          ],
        }],
        exercise: "Entregue uma nota de uma página: exposição planejada conjunta, um fator compartilhado, um resultado estressado, um controle e uma limitação.",
        references: [reference],
      },
      {
        title: "Síntese, avaliação e prática profissional",
        learningObjectives: [
          "Explicar por que uma perda planejada não é uma perda máxima garantida.",
          "Usar evidências e premissas para comunicar um cálculo de risco de posição.",
          "Identificar quando um instrumento ou conta exige análise mais especializada.",
        ],
        paragraphs: [
          "A ideia central é que risco é uma pergunta estruturada sobre exposição, premissas e perdas possíveis, não uma previsão do próximo preço. Uma fórmula de tamanho de posição transforma um orçamento hipotético e uma distância de preço em unidades, mas seu resultado depende das especificações do instrumento, premissas de execução e custos. Ordens stop e limitadas têm propriedades de execução diferentes; nenhuma deve ser apresentada como garantia universal contra perdas.",
          "Antes de avaliar uma operação, diferencie movimento de mercado, alavancagem, liquidez, custos, regras da conta e falhas operacionais. Na carteira, pergunte se posições diferentes dependem do mesmo fator econômico. Na conta, entenda caixa, empréstimo, margem e liquidação. Para operações frequentes, a FINRA recomenda avaliar objetivos e tolerância a risco, entender custos e sistemas da corretora e não usar recursos essenciais. Regras, proteções e termos variam; confirme as condições vigentes com sua corretora e autoridades competentes.",
          "Uma nota profissional é reproduzível: outro leitor pode identificar instrumento, dados, fórmula, premissas, fonte, cálculo e limitações. Ela separa a estimativa-base do cenário de estresse e registra o que invalidaria a conclusão. Se um dado falta, a nota diz isso. Esse hábito é útil mesmo quando a decisão final é parar, procurar ajuda qualificada ou não operar. Nenhum exemplo educacional prevê retorno nem determina o tamanho adequado para uma pessoa.",
          "Para a tarefa, crie uma planilha de risco em branco para um instrumento fictício, não para uma conta real. Inclua premissas de entrada e saída, unidades, multiplicador, custos, termos de margem, fatores compartilhados da carteira e um cenário de gap. Recalcule quando uma premissa mudar. Em uma reflexão breve, identifique valores verificados, presumidos e desconhecidos e explique qual evidência mudaria a análise. Não insira dados privados de conta, carteira digital ou identidade em um sistema público. Confira moeda de cotação, termos do contrato, financiamento e liquidação antes de confiar em qualquer cálculo.",
          "Avalie separadamente a qualidade do cálculo e a qualidade da decisão. Um quociente correto não valida um orçamento de perda inadequado, termos contratuais incompletos nem uma fonte fraca. Antes de confiar na planilha, confirme se a moeda de cotação corresponde à conta, se o multiplicador e a liquidação descrevem o instrumento e se os custos incluem financiamento e tarifas pertinentes. Registre dúvidas não resolvidas em vez de transformá-las em certezas. Essas verificações tornam a análise revisável, mas não eliminam a incerteza.",
        ],
        exercise: "Tarefa: prepare a planilha fictícia descrita e marque cada valor como verificado, presumido ou desconhecido.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "O que uma estimativa de risco de posição representa?", options: ["Um cálculo condicional baseado em premissas declaradas", "Uma garantia de execução no preço exato do stop", "Uma previsão da direção do mercado", "Um substituto para especificações do contrato"], answer: "Um cálculo condicional baseado em premissas declaradas", explanation: "Ela depende de entrada, saída, multiplicador, custos e execução; gaps ou falta de liquidez podem alterar a perda realizada." },
      { type: "multiple-choice", prompt: "No exemplo, qual é a distância entre entrada a $25,00 e saída planejada a $24,50?", options: ["$0,05", "$0,50", "$2,50", "$25,00"], answer: "$0,50", explanation: "$25,00 menos $24,50 equivale a $0,50 por ação antes de custos e slippage." },
      { type: "number", prompt: "Com orçamento hipotético de $50 e risco de $0,50 por ação, quantas ações o cálculo simples produz antes dos custos?", answer: 100, explanation: "$50 dividido por $0,50 por ação resulta em 100 ações; é um exemplo aritmético, não recomendação." },
      { type: "true-false", prompt: "Uma ordem stop garante o fechamento no preço de disparo mesmo durante um gap.", answer: false, explanation: "Um gap ou mercado rápido pode resultar em execução a outro preço." },
      { type: "multiple-choice", prompt: "Quais dados são necessários na relação simplificada de tamanho de posição?", options: ["Orçamento de perda, entrada, saída planejada e multiplicador", "Nota do curso, notícia e usuário da conta", "Somente o último preço", "Meta de retorno sem saída"], answer: "Orçamento de perda, entrada, saída planejada e multiplicador", explanation: "A quantidade divide um orçamento hipotético pela perda unitária derivada da distância e do multiplicador." },
      { type: "multiple-choice", prompt: "Por que dois ativos diferentes ainda podem concentrar o risco da carteira?", options: ["Podem depender do mesmo fator econômico ou de liquidez", "Símbolos diferentes sempre se movem em sentidos opostos", "Vários ativos eliminam a alavancagem automaticamente", "Risco de carteira só existe com um instrumento"], answer: "Podem depender do mesmo fator econômico ou de liquidez", explanation: "Podem compartilhar exposição a setor, moeda, juros ou evento; nomes diferentes não comprovam diversificação." },
      { type: "true-false", prompt: "Custos e slippage podem fazer a perda realizada diferir de um cálculo baseado apenas nos preços.", answer: true, explanation: "Comissões, spread, financiamento e execução por outro preço podem aumentar o resultado adverso." },
      { type: "multiple-choice", prompt: "Qual é o principal objetivo do cenário de estresse no exemplo?", options: ["Testar a mudança quando uma premissa fica menos favorável", "Garantir que o preço estressado ocorrerá", "Eliminar toda incerteza", "Encontrar lucro certo"], answer: "Testar a mudança quando uma premissa fica menos favorável", explanation: "O cenário testa a sensibilidade da estimativa; não prevê nem garante o evento." },
      { type: "multiple-choice", prompt: "Segundo a fonte da FINRA, qual risco está associado a operações frequentes com margem?", options: ["As perdas podem superar o depósito inicial", "Todas as ordens garantem o preço exibido", "Os custos são sempre zero", "A margem elimina o risco de mercado"], answer: "As perdas podem superar o depósito inicial", explanation: "A FINRA alerta que perdas com margem podem exceder os valores depositados; confirme regras e termos aplicáveis." },
      { type: "multiple-choice", prompt: "O que torna uma planilha de risco mais fácil de ser revisada por outra pessoa?", options: ["Instrumento, dados, premissas, custos, fonte, cálculo e limites", "Somente a quantidade final", "Afirmar que a estratégia é segura", "Um retorno esperado não verificado"], answer: "Instrumento, dados, premissas, custos, fonte, cálculo e limites", explanation: "Uma nota reproduzível expõe o método e a incerteza para que outra pessoa possa verificar o raciocínio." },
    ],
  },
];

export const authoredTradingRiskTranslations: AuthoredLessonEdition[] = localizedDrafts.map((edition) => ({
  courseId: "trading-risk-management",
  lessonId: "trading-risk-and-position-sizing-chapter-1-lesson-1",
  language: edition.language,
  pages: [
    { ...edition.pages[0], id: `trading-risk-foundations-page-1-${edition.language}`, editorialStatus: "academic_review_pending" },
    { ...edition.pages[1], id: `trading-risk-foundations-page-2-${edition.language}`, editorialStatus: "academic_review_pending" },
    { ...edition.pages[2], id: `trading-risk-foundations-page-3-${edition.language}`, editorialStatus: "academic_review_pending" },
    { ...edition.pages[3], id: `trading-risk-foundations-page-4-${edition.language}`, editorialStatus: "academic_review_pending" },
    { ...edition.pages[4], id: `trading-risk-foundations-page-5-${edition.language}`, editorialStatus: "academic_review_pending" },
  ],
  questions: edition.questions.map((question, index) => ({
    ...question,
    id: `trading-risk-and-position-sizing-chapter-1-lesson-1-authored-${edition.language}-q${index + 1}`,
  })),
}));
