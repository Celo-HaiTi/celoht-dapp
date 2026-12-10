import type { CourseTranslationStatus } from "../../courses";
import type { LessonPage, LessonQuestion } from "./lessons.ts";

type LocalizedDraft = {
  language: Exclude<CourseTranslationStatus, "en">;
  pages: [Omit<LessonPage, "id" | "editorialStatus">, Omit<LessonPage, "id" | "editorialStatus">, Omit<LessonPage, "id" | "editorialStatus">, Omit<LessonPage, "id" | "editorialStatus">, Omit<LessonPage, "id" | "editorialStatus">];
  questions: Omit<LessonQuestion, "id">[];
};

const reference = {
  id: "finra-margin-calls-2026",
  title: "Know What Triggers a Margin Call",
  publisher: "Financial Industry Regulatory Authority (FINRA)",
  url: "https://www.finra.org/investors/insights/margin-calls",
  accessedAt: "2026-12-10",
  publishedAt: "2026-06-04",
};

const drafts: LocalizedDraft[] = [
  {
    language: "ht",
    pages: [
      {
        title: "Ekite kont lan, garanti ak limit antretyen",
        learningObjectives: [
          "Fè diferans ant ekite kont, egzijans antretyen ak sipli maj.",
          "Eksplike poukisa maj disponib pa menm bagay ak lajan kach oswa limit pèt.",
          "Idantifye detay kont ak enstriman pou verifye anvan entèprete yon apèl maj.",
        ],
        paragraphs: [
          "Yon kont sou maj mete byen kliyan an ansanm ak kredi oswa sekirite prete, selon kondisyon yon akò koutye. Nan yon egzanp senp kote kliyan an posede aksyon, ekite kont lan ka reprezante kòm valè mache aktyèl sekirite yo mwens prè maj la. Se yon relasyon senplifye: lajan kach, pozisyon kout, opsyon, frè ki akimile ak metòd konpayi an ka chanje ekite ki parèt sou kont lan. FINRA note konpayi yo ka itilize tèm tankou ekite kont, valè nèt oswa valè likidasyon. Sèvi ak definisyon ki nan deklarasyon ak akò aktyèl pa w la.",
          "Egzijans antretyen se ekite minimòm konpayi an mande pou yon pozisyon oswa kont rete ouvè. Se pa montan ki prete a, depo inisyal la oswa yon garanti sou pèt maksimòm. Si ekite a desann pi ba pase egzijans ki aplikab la, kont lan ka gen yon defisi antretyen. Sipli maj, pafwa yo rele kousen, se kantite ekite ki depase egzijans lan dapre kalkil konpayi an. Kousen pozitif la ka absòbe kèk mouvman negatif, men li ka diminye si pri yo tonbe, egzijans lan chanje oswa konpozisyon pòtfolyo a chanje.",
          "Egzijans inisyal ak egzijans antretyen pa reponn menm kesyon. Egzijans inisyal la aplike lè w ap louvri yon pozisyon oswa prete; egzijans antretyen an aplike pandan pozisyon an rete ouvè. Atik FINRA a dekri règ Etazini pou kèk acha aksyon ki elijib epi li esplike konpayi koutye ka fikse egzijans pa yo pi wo pase minimòm regilasyon yo. Sa gen yon kontèks koutye ameriken. Se pa règ inivèsèl pou avni, echanj etranje, byen dijital, opsyon, tout kont oswa tout peyi. Verifye règ ak kondisyon pwodwi aktyèl la.",
          "Garanti bay kreditè a dwa sou byen selon akò a; sa pa rann pozisyon prete a san danje. Yon bès pri ka diminye valè garanti a ak ekite kont lan an menm tan. Konpayi an ka chanje tou ekite minimòm li mande pou yon sekirite oswa yon gwoup sekirite. Se poutèt sa, kantite lajan ki te depoze okòmansman oswa yon sèl chif purchasing power pa sifi pou mezire kapasite risk. Yon bon analiz note lè evalyasyon an fèt, balans prè a, pousantaj antretyen an, definisyon ekite konpayi an ak pozisyon oswa frè ki pa antre nan kalkil la.",
        ],
        definitions: [
          { term: "Ekite kont", explanation: "Valè enterè kliyan an nan kont lan dapre metòd konpayi an; souvan byen yo mwens obligasyon yo, men definisyon egzak la ka varye." },
          { term: "Egzijans antretyen", explanation: "Ekite minimòm konpayi an mande pou kenbe yon pozisyon oswa kont, dapre règ ak akò ki aplikab yo." },
          { term: "Sipli maj", explanation: "Ekite ki depase egzijans antretyen an, selon metòd konpayi an ak pozisyon aktyèl yo." },
        ],
        exercise: "Sèvi ak yon deklarasyon maj imajinè pou jwenn definisyon ekite a, balans prè a, egzijans antretyen an, lè evalyasyon an fèt ak kalite pozisyon ki pa antre nan kalkil byen-mwens-prè a.",
        references: [reference],
      },
      {
        title: "Kijan yon defisi maj ka parèt",
        learningObjectives: [
          "Dekri twa sitiyasyon FINRA idantifye ki ka deklanche apèl maj.",
          "Fè diferans ant chanjman mache a ak chanjman nan egzijans konpayi an.",
          "Eksplike poukisa lè siveyans lan fèt ak remèd yo depann de akò koutye a.",
        ],
        paragraphs: [
          "Atik edikasyon FINRA a klase kòz apèl maj an twa mekanis. Premyèman, yon tranzaksyon ka kreye defisi lè kliyan an ouvri pozisyon an, paske kont lan pa satisfè egzijans inisyal ki aplikab la. Dezyèmman, valè sekirite yo ka diminye, sa ki bese ekite kont lan pi ba pase egzijans antretyen an. Twazyèmman, konpayi an ka ogmante egzijans antretyen pa li pou yon sekirite oswa yon gwoup pozisyon. Dènye ka a enpòtan paske apèl la ka rive san nouvo tranzaksyon ni bès pri: kousen ki nesesè a chanje.",
          "Yon defisi mache ka devlope plizyè fason. Yon pozisyon long ka pèdi valè pandan balans prè a rete. Yon byen ki konsantre ka lakòz gwo pati chanjman ekite a. Yon pozisyon kout ka deplase kont kliyan an lè pri sekirite prete a monte; opsyon ka gen valè ki pa lineyè ak egzijans kont espesifik. Sa yo se egzanp konsèptyèl, pa yon modèl konplè. Pa aplike fòmil aksyon long lan otomatikman sou pozisyon kout, opsyon oswa lòt pwodwi; kondisyon kontra ak kont lan enpòtan.",
          "Egzijans kay se kondisyon konpayi an tabli, epi li ka pi wo pase minimòm regilatè oswa bous la. FINRA di konpayi yo ka monte egzijans sa yo, sitou pou sekirite yo konsidere kòm trè temèt oswa ki gen risk espesyal; yo ka pa oblije bay avi alekri davans. Pa konsidere yon ansyen egzijans kòm yon pousantaj ki pap janm chanje. Prèv ki pi enpòtan yo se akò aktyèl la, avi konpayi an, enfòmasyon sou kont lan ak règ ofisyèl ki aplikab pou pwodwi ak jiridiksyon an.",
          "Siveyans lan pa menm nan tout konpayi. FINRA note gen konpayi ki siveye maj an tan reyèl epi ki ka bloke tranzaksyon ki ta kreye defisi pandan jounen an; gen lòt ki kalkile nivo yo nan fen jounen an. Yon balans fèmti pa nesesèman montre tout sa ki pase pandan jounen an oswa repons konpayi an. Kesyon operasyonèl yo se: ki definisyon ekite a, kilè yo kalkile l, ki egzijans ki aplike, epi ki aksyon konpayi an ka pran? Li divilgasyon maj la epi verifye delè, depo ki elijib ak règleman likidasyon yo; pa sipoze gen delè gras.",
        ],
        examples: [{
          title: "Twa chemen diferan pou rive nan apèl maj",
          illustrative: true,
          steps: [
            "Defisi nan tranzaksyon: konpare nouvo pozisyon an ak egzijans inisyal aktyèl kont lan.",
            "Bès valè: rekalkile ekite kont lan ak sipli antretyen sou valè ki ajou yo.",
            "Egzijans ogmante: kenbe valè mache ak prè a menm, epi rekalkile ak nouvo pousantaj kay la.",
            "Pou chak ka, verifye lè konpayi an siveye kont lan ak remèd kontra yo; pa sipoze yon delè inivèsèl.",
          ],
          conclusion: "Apèl la endike yon defisi kont yon egzijans; kòz, lè ak remèd la depann de kont lan ak konpayi an.",
        }],
        exercise: "Pou chak nan twa deklanchè yo, ekri yon done ki chanje ak yon done ki ka rete menm jan. Eksplike poukisa diferans lan enpòtan.",
        references: [reference],
      },
      {
        title: "Kalkil travay: ekite, egzijans ak kousen",
        learningObjectives: [
          "Kalkile ekite senplifye ak sipli antretyen nan yon egzanp aksyon long.",
          "Rekalkile kousen an apre yon bès pri oswa yon chanjman egzijans.",
          "Dekri limit yon kalkil maj senplifye.",
        ],
        paragraphs: [
          "Imajine yon kont egzèsis ki kenbe aksyon ki elijib ki vo $20,000, ak yon prè maj $12,000, san lòt byen, dèt oswa frè nan egzanp senplifye sa a. Ekite a se $20,000 mwens $12,000, sa bay $8,000. Si egzijans antretyen imajinè a se 30 pousan valè mache aktyèl la, ekite ki nesesè a se $6,000. Sipli antretyen an se $8,000 mwens $6,000, sa bay $2,000. Chif sa yo se sipozisyon ansèyman; yo pa deklare egzijans aktyèl oswa inivèsèl pou yon kont reyèl.",
          "Kounye a sipoze valè aksyon yo desann a $18,000 pandan prè a rete $12,000. Ekite senplifye a vin $6,000. Avèk pousantaj antretyen 30 pousan, egzijans lan vin $5,400, epi gen $600 sipli. Yon lòt bès ka elimine kousen sa a. Kalkil la montre ekite ak egzijans lan gen enpòtans ansanm: premye a chanje ak valè nèt kont lan, dezyèm nan se yon pousantaj ki aplike sou baz aktyèl egzèsis la.",
          "Kounye a kenbe valè mache a nan $18,000 ak prè a nan $12,000, men ogmante pousantaj kay imajinè a a 40 pousan. Ekite ki nesesè a vin $7,200. Avèk sèlman $6,000 ekite senplifye, kont lan gen $1,200 defisi, menm si valè mache a pa t chanje ant de kalkil sa yo. Sa montre kijan ogmantasyon egzijans lan ka kreye yon apèl maj epi poukisa yon ansyen kousen pa yon garanti pèmanan.",
          "Yon fèy kalkil ki ka verifye bay sous pou chak done epi separe ekite, ekite obligatwa ak sipli. Li note si evalyasyon an fèt an tan reyèl oswa nan fen jounen an, kijan konpayi an trete lajan kach ak pozisyon kout, epi si enterè oswa frè akimile. Pa awondi yon ti kousen pou fè l parèt an sekirite. Pa aplike egzanp aksyon long lan sou opsyon, lavant kout, avni, echanj etranje oswa byen dijital; rezilta ak règ maj yo diferan. Si metòd ofisyèl kont lan pa klè, repons onèt la se mande dokiman konpayi an.",
        ],
        formulas: [{
          expression: "Ekite senplifye = valè mache − prè maj; sipli antretyen = ekite − (valè mache × pousantaj antretyen)",
          explanation: "Sèvi ak sa sèlman pou egzanp aksyon long ki dekri a. Konpayi reyèl yo ka ajoute lòt balans, pozisyon, frè ak egzijans espesifik pou pwodwi a.",
          variables: [
            { symbol: "valè mache", meaning: "Valè aktyèl yo sipoze nan kalkil imajinè a." },
            { symbol: "prè maj", meaning: "Montan prete ki rete nan egzanp lan." },
            { symbol: "pousantaj antretyen", meaning: "Pousantaj imajinè pou egzèsis la, se pa yon règ inivèsèl." },
          ],
          workedCalculation: "Avèk valè $18,000, prè $12,000 ak pousantaj imajinè 30%: ekite = $6,000; egzijans = $5,400; sipli = $600.",
        }],
        tables: [{
          title: "Tablo sansiblite imajinè",
          headers: ["Valè mache", "Prè", "Pousantaj imajinè", "Ekite", "Egzijans", "Sipli / (defisi)"],
          rows: [
            ["$20,000", "$12,000", "30%", "$8,000", "$6,000", "$2,000"],
            ["$18,000", "$12,000", "30%", "$6,000", "$5,400", "$600"],
            ["$18,000", "$12,000", "40%", "$6,000", "$7,200", "($1,200)"],
          ],
        }],
        exercise: "Rekalkile de premye liy yo si prè a se $11,500. Montre ekite, ekite obligatwa ak sipli antretyen; make done ki se sipozisyon.",
        references: [reference],
      },
      {
        title: "Laboratwa ka: egzijans kay la chanje",
        learningObjectives: [
          "Analize yon apèl maj ki soti nan chanjman egzijans, pa nan bès pri.",
          "Konpare repons lajan kach, sekirite elijib ak lavant selon egzanp sous la.",
          "Idantifye kontèks kote fòmil sa yo pa dwe itilize.",
        ],
        paragraphs: [
          "Laboratwa sa a se yon ka imajinè, pa dosye yon envestisè reyèl. Kont lan kenbe yon sekirite ki pa chanje valè pandan senaryo a. Konpayi an monte egzijans kay li, epi sipli maj kont lan vin defisi. Premye travay elèv la se verifye avi ak akò a: ki sekirite ki afekte, kilè nouvo pousantaj la antre an aplikasyon, kijan konpayi an kalkile apèl la, epi si gen pozisyon kout, opsyon oswa lòt pwodwi ki rann egzanp aksyon senp lan pa aplikab.",
          "Atik FINRA a bay de egzanp aritmetik pou yon apèl kay $6,000 ak yon egzijans kay 40 pousan. Nan kontèks li dekri a, depo sekirite elijib dwe vo $10,000, dapre kalkil apèl la divize pa youn mwens pousantaj egzijans lan: $6,000 ÷ (1 − 0.40). Vann sekirite nan kont lan ka mande yon lavant $15,000, kalkile kòm apèl la divize pa pousantaj la: $6,000 ÷ 0.40. Montan yo diferan paske règ egzanp yo trete garanti depoze ak lavant ki diminye prè maj la yon fason diferan.",
          "Atik la limite egzanp sa yo klèman: yo aplike sèlman nan sitiyasyon kote gen yon prè maj epi yo ka pa aplike nan kont ki gen pozisyon kout oswa opsyon. Yo pa fòmil jeneral pou tout konpayi, kont, sekirite oswa jiridiksyon. Akò kont lan ak kalkil aktyèl konpayi an se sa ki kontwole. Pa sipoze vann sekirite ki vo $6,000 ap satisfè apèl $6,000 lan; pa sipoze transfè sekirite bay sipli selon valè mache li san verifye kondisyon kay yo.",
          "FINRA avèti konpayi yo ka likide san yo pa voye apèl anvan, vann ase pou peye tout prè maj la olye sèlman defisi a, epi pa kite kliyan an chwazi ki byen y ap vann. Se poutèt sa, planifikasyon ak verifikasyon dirèk enpòtan. Yon nòt desizyon dwe bay sous apèl la, montan ak delè konpayi an bay, kalite depo ki elijib, efè estime yon lavant ak kesyon ki poko rezoud. Pa pwomèt yon aksyon ap anpeche likidasyon jiskaske konpayi an konfime kondisyon an satisfè.",
        ],
        examples: [{
          title: "Egzanp FINRA: apèl $6,000 ak pousantaj kay 40%",
          illustrative: true,
          steps: [
            "Repons lajan kach: atik la di depoze montan apèl la, selon enstriksyon konpayi an.",
            "Egzanp depo sekirite elijib: $6,000 ÷ (1 − 0.40) = $10,000 sekirite.",
            "Egzanp lavant sekirite: $6,000 ÷ 0.40 = $15,000 sekirite vann.",
            "Anvan sèvi ak fòmil sekirite yo, verifye gen prè maj epi pa gen pozisyon kout oswa opsyon ki tonbe nan eksepsyon yo.",
          ],
          conclusion: "Kalkil sa yo repwodui egzanp ansèyman FINRA; se pa enstriksyon pèsonèl ni fòmil inivèsèl.",
        }],
        tables: [{
          title: "Kesyon pou revize repons a apèl la",
          headers: ["Kesyon", "Prèv pou verifye"],
          rows: [
            ["Kisa ki lakòz apèl la?", "Nouvo tranzaksyon, chanjman valè mache oswa nouvo egzijans kay."],
            ["Kisa ki ka depoze?", "Règ aktyèl konpayi an pou lajan kach ak sekirite maj elijib."],
            ["Kisa ki ka likide?", "Akò, pozisyon, delè ak otorite konpayi an."],
            ["Ki kalkil ki aplikab?", "Kalite pwodwi, prè maj, pozisyon kout/opsyon ak metòd konpayi an."],
          ],
        }],
        exercise: "Ekri yon nòt ka kout ki separe reyalite verifye, sipozisyon ak kesyon pou koutye a. Pa rekòmande tranzaksyon ni envante delè.",
        references: [reference],
      },
      {
        title: "Rezime, tès konesans ak revizyon kont maj",
        learningObjectives: [
          "Rezime kijan apèl maj ka rive ak sa montan li pa garanti.",
          "Prepare yon lis verifikasyon pou konprann yon kont maj ak sous dokimante.",
          "Separe deklarasyon FINRA verifye ak detay kont ki poko konnen.",
        ],
        paragraphs: [
          "Pi bon fason pou konprann yon apèl maj se kòm yon mank kont yon egzijans kont aktyèl, pa sèlman kòm avi ki di yon pozisyon pèdi valè. FINRA idantifye twa deklanchè: tranzaksyon ki kreye defisi, ekite kont lan ki tonbe pi ba pase egzijans antretyen, ak konpayi an ki monte egzijans kay li. Fèy analiz la dwe montre ki done ki chanje. Sa ede separe pèt mache ak chanjman politik, epi esplike poukisa apèl la ka rive menm san tranzaksyon resan.",
          "Kòmanse revizyon an ak akò maj siyen an ak divilgasyon aktyèl la. Ekri definisyon ekite ak sipli antretyen konpayi an, frekans siveyans, sekirite oswa pwodwi ki gen egzijans espesyal, depo ki elijib ak sa akò a otorize konpayi an fè. FINRA di pratik siveyans yo varye epi avèti konpayi yo ka likide san avi davans oswa anvan yo voye apèl. Pa sipoze gen delè gras, kliyan chwazi byen y ap vann, oswa montan apèl la limite tout likidasyon.",
          "Apre sa, bati yon egzanp transparan ak done ki verifye sèlman. Montre valè byen, dèt, pousantaj antretyen, ekite kalkile, ekite obligatwa ak sipli ki rete. Teste bès pri separeman ak ogmantasyon egzijans. Si gen opsyon, pozisyon kout oswa pwodwi ki pa antre nan egzanp aksyon long senplifye a, sèvi ak metòd ofisyèl ki adapte a. Ekri done ki manke yo klèman. Yon bon kalkil ki sèvi ak move definisyon kont lan toujou bay yon rezilta ki twonpe.",
          "Atik FINRA a se enfòmasyon pou envestisè nan kontèks koutye ameriken; li te pibliye 4 jen 2026. Li pa konsèy finansye, legal oswa taks pèsonèl, epi li pa tabli egzijans pou lòt jiridiksyon oswa pwodwi. Règ ak politik konpayi ka chanje. Anvan aji sou yon apèl reyèl, kontakte koutye a atravè kanal ofisyèl verifye epi konsilte akò aktyèl la. Egzanp leson sa a imajinè; li pa di ki kantite prete ki apwopriye ni li pa rekòmande okenn sekirite.",
          "Dènye verifikasyon kalite a mande pou yon lòt moun ka repwodui rezònman an san devine. Dosye a dwe montre ki valè ki soti nan atik FINRA, ki pousantaj ki te envante pou egzèsis la, epi ki detay ki soti nan akò koutye a. Li dwe montre aritmetik la, fè diferans ant ekite ak sipli, epi nonmen kondisyon ki rann fòmil la pa aplikab. Si kondisyon sa yo pa konnen, mete limit la nan rezilta a. Klète sou limit se yon konpetans finansye, se pa feblès analiz la.",
        ],
        exercise: "Devwa: kreye yon lis verifikasyon yon paj pou kont maj ak kolòn pou sous. Make chak done verifye, sipoze oswa enkoni, epi eksplike yon limit fòmil ekite senplifye a.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "Nan egzanp senplifye aksyon long lan, kijan yo kalkile ekite kont lan?", options: ["Valè mache mwens prè maj la", "Pousantaj antretyen plis buying power", "Sipli maj divize pa pri sekirite a", "Depo orijinal la kèlkeswa valè aktyèl la"], answer: "Valè mache mwens prè maj la", explanation: "Se yon relasyon senplifye pou aksyon long; lòt balans, pozisyon ak metòd konpayi an ka chanje ekite reyèl kont lan." },
      { type: "multiple-choice", prompt: "Ki twa deklanchè atik FINRA site pou yon apèl maj?", options: ["Defisi nan tranzaksyon, bès ekite kont lan oswa ogmantasyon egzijans kay", "Dividann, divizyon aksyon oswa fini yon kou", "Ogmantasyon pri, depo lajan kach oswa frè pi ba", "Fèmti mache, deklarasyon taks oswa chanjman objektif"], answer: "Defisi nan tranzaksyon, bès ekite kont lan oswa ogmantasyon egzijans kay", explanation: "FINRA dekri defisi lè ouvri pozisyon, valè kont lan bese, oswa konpayi an ogmante egzijans antretyen pa li." },
      { type: "number", prompt: "Nan premye liy tablo imajinè a, ki sipli antretyen si ekite a $8,000 epi egzijans lan $6,000?", answer: 2000, explanation: "Sipli senplifye a se ekite mwens egzijans lan: $8,000 − $6,000 = $2,000." },
      { type: "true-false", prompt: "Apèl maj ka rive apre konpayi an monte egzijans kay la menm si valè mache a pa chanje.", answer: true, explanation: "Yon egzijans ki pi wo ka diminye oswa elimine sipli a san nouvo tranzaksyon oswa bès pri." },
      { type: "multiple-choice", prompt: "Kisa sipli antretyen reprezante nan leson sa a?", options: ["Ekite ki depase egzijans antretyen ki aplikab la", "Tout montan ki prete a", "Pèt maksimòm posib la", "Lajan kach garanti ki disponib pou retire"], answer: "Ekite ki depase egzijans antretyen ki aplikab la", explanation: "Se yon kousen dapre kalkil konpayi an, pa garanti ni nesesèman lajan kliyan an ka retire." },
      { type: "multiple-choice", prompt: "Poukisa pa dwe aplike fòmil aksyon long lan otomatikman sou pozisyon kout oswa opsyon?", options: ["Rezilta ak kalkil maj kont yo ka diferan", "Yo pa janm gen valè mache", "FINRA di yo pa ka lakòz apèl", "Yo elimine nesesite li akò kont lan"], answer: "Rezilta ak kalkil maj kont yo ka diferan", explanation: "FINRA avèti egzanp apèl maj yo ka pa aplike sou pozisyon kout oswa opsyon; règ pwodwi a enpòtan." },
      { type: "true-false", prompt: "FINRA di tout konpayi koutye siveye kont maj an tan reyèl.", answer: false, explanation: "Pratik yo varye: kèk konpayi siveye an tan reyèl, lòt yo ka kalkile nivo maj nan fen jounen an." },
      { type: "multiple-choice", prompt: "Nan egzanp FINRA a ak apèl $6,000 ak pousantaj kay 40%, ki valè depo sekirite egzanp lan bay?", options: ["$6,000", "$10,000", "$15,000", "$24,000"], answer: "$10,000", explanation: "Atik la kalkile $6,000 divize pa (1 − 0.40), sa bay $10,000, avèk limit li presize yo." },
      { type: "number", prompt: "Nan menm egzanp FINRA a, ki valè sekirite pou vann dapre $6,000 divize pa egzijans 40% lan?", answer: 15000, explanation: "$6,000 ÷ 0.40 = $15,000. FINRA limite egzanp sa a ak kèk sitiyasyon prè maj." },
      { type: "multiple-choice", prompt: "Ki pi bon sous pou pratik siveyans ak kondisyon likidasyon yon kont reyèl?", options: ["Akò maj aktyèl la ak konfimasyon dirèk nan men koutye verifye a", "Yon kalkilatris jeneral sou entènèt", "Yon ansyen ekran yon lòt kont", "Chif imajinè nan leson sa a"], answer: "Akò maj aktyèl la ak konfimasyon dirèk nan men koutye verifye a", explanation: "Egzijans ak siveyans varye selon konpayi, kont, pwodwi ak jiridiksyon; verifye kondisyon aktyèl yo." },
    ],
  },
  {
    language: "es",
    pages: [
      {
        title: "Capital de la cuenta, garantía y umbral de mantenimiento",
        learningObjectives: [
          "Distinguir el capital de la cuenta, el requisito de mantenimiento y el exceso de margen.",
          "Explicar por qué el margen disponible no equivale a efectivo ni a un límite de pérdidas.",
          "Identificar qué datos de la cuenta y del instrumento se deben verificar antes de interpretar una llamada.",
        ],
        paragraphs: [
          "Una cuenta de margen combina activos del cliente con crédito o valores prestados conforme a un acuerdo de corretaje. En una ilustración sencilla de acciones largas, el capital de la cuenta puede representarse como el valor de mercado actual de los valores menos el préstamo de margen. Es una relación simplificada: efectivo, posiciones cortas, opciones, cargos acumulados y cálculos propios de la firma pueden cambiar el capital informado. FINRA señala que las firmas pueden usar términos como capital de cuenta, patrimonio neto o valor de liquidación. Usa la definición de tu estado de cuenta y acuerdo vigentes, no supongas que todas las plataformas calculan igual.",
          "El requisito de mantenimiento es el capital mínimo que la firma exige para mantener abierta una posición o cuenta. No es el importe prestado, el depósito inicial ni una pérdida máxima garantizada. Si el capital cae por debajo del requisito aplicable, puede existir un déficit de mantenimiento. El exceso de margen, también llamado colchón, es el capital que supera el requisito según el cálculo de la firma. Un colchón positivo absorbe parte de un movimiento adverso, pero puede reducirse si caen los valores, cambia el requisito o cambia la composición de la cartera.",
          "Los requisitos iniciales y de mantenimiento responden preguntas diferentes. El inicial se aplica al abrir una posición o tomar un préstamo; el de mantenimiento se aplica mientras se conserva. El artículo de FINRA describe reglas estadounidenses para ciertas compras de acciones elegibles y explica que las firmas pueden imponer requisitos propios superiores a los mínimos regulatorios. Ese contexto es específico del corretaje en Estados Unidos; no constituye una regla universal para futuros, divisas, activos digitales, opciones, todas las cuentas o todos los países. Verifica los términos y reglas vigentes del producto concreto.",
          "La garantía da al prestamista derechos sobre activos según un acuerdo; no vuelve segura una posición apalancada. Una caída de precio puede reducir a la vez el valor de la garantía y el capital de la cuenta. La firma también puede cambiar el capital mínimo requerido para un valor o grupo de valores. Por eso, el efectivo depositado al inicio o una sola cifra de poder adquisitivo no bastan para medir la capacidad de riesgo. Un análisis útil registra la hora de valoración, el saldo del préstamo, el porcentaje de mantenimiento, la definición de capital de la firma y las posiciones o cargos excluidos.",
        ],
        definitions: [
          { term: "Capital de la cuenta", explanation: "Valor atribuido a la participación del cliente según el cálculo de la firma; suele relacionarse con activos menos obligaciones, pero la definición exacta puede variar." },
          { term: "Requisito de mantenimiento", explanation: "Capital mínimo que la firma exige para mantener una posición o cuenta conforme a las reglas y al acuerdo aplicables." },
          { term: "Exceso de margen", explanation: "Capital por encima del requisito de mantenimiento aplicable, según el método de la firma y las posiciones actuales." },
        ],
        exercise: "Con un estado de margen hipotético, identifica la definición de capital, el saldo del préstamo, el requisito de mantenimiento, la hora de valoración y los tipos de posición excluidos de un cálculo simple de activos menos préstamo.",
        references: [reference],
      },
      {
        title: "Cómo puede surgir un déficit de margen",
        learningObjectives: [
          "Describir los tres detonantes de llamadas de margen que identifica FINRA.",
          "Diferenciar cambios impulsados por el mercado de cambios en los requisitos de la firma.",
          "Explicar por qué los horarios de vigilancia y las soluciones dependen del acuerdo de corretaje.",
        ],
        paragraphs: [
          "El artículo educativo de FINRA agrupa los detonantes de una llamada de margen en tres mecanismos. Primero, una operación puede crear un déficit al abrirse si la cuenta no cumple el requisito inicial aplicable a la nueva posición. Segundo, el valor de los títulos puede bajar y reducir el capital de la cuenta por debajo del requisito de mantenimiento. Tercero, la firma puede elevar su requisito propio para un valor o grupo de posiciones. Este último mecanismo importa porque puede haber una llamada sin una operación nueva ni una caída de precios: cambió el colchón exigido.",
          "Un déficit impulsado por el mercado puede aparecer de varias maneras. Una posición larga puede perder valor mientras el préstamo sigue pendiente. Una posición concentrada puede explicar gran parte del cambio de capital. Una posición corta puede moverse en contra cuando sube el valor prestado; las opciones pueden tener valores no lineales y requisitos específicos de cuenta. Son ejemplos conceptuales, no un modelo completo de valoración. No apliques una ecuación simple de acciones largas a posiciones cortas, opciones u otros productos sin consultar las reglas del contrato y de la cuenta.",
          "Un requisito propio es una condición fijada por la firma que puede superar el mínimo regulatorio o de la bolsa. FINRA dice que las firmas pueden elevarlo, incluso para valores que consideran muy volátiles o expuestos a riesgos particulares, y quizá no tengan que avisar por escrito con anticipación. No trates un requisito histórico como algo fijo. La evidencia pertinente incluye el acuerdo vigente, los avisos de la firma, la pantalla de la cuenta y las reglas oficiales que correspondan al producto y la jurisdicción.",
          "La vigilancia también varía entre firmas. FINRA señala que algunas monitorean el margen en tiempo real y pueden bloquear operaciones que creen déficits intradía, mientras otras calculan los niveles al cierre. Un saldo de cierre quizá no muestre todos los eventos intradía ni la respuesta de la firma. No preguntes solo «¿Cuál es mi capital?», sino también cuándo se calcula, qué requisito se aplica y qué acciones permite el contrato. Lee la divulgación de margen y confirma con la firma cómo gestiona llamadas, plazos, depósitos elegibles y liquidaciones; no supongas que existe un período de gracia.",
        ],
        examples: [{
          title: "Tres vías distintas para una llamada",
          illustrative: true,
          steps: [
            "Déficit al operar: compara la nueva posición con el requisito inicial actual de la cuenta.",
            "Caída del valor: recalcula capital y exceso de mantenimiento con los valores actualizados.",
            "Aumento del requisito: mantén constantes el valor de mercado y el préstamo, y recalcula con el nuevo porcentaje propio.",
            "En cada vía, verifica el horario de supervisión y las medidas contractuales; no supongas un plazo universal.",
          ],
          conclusion: "Una llamada señala un déficit frente a un requisito; la causa, el momento y la solución dependen de la cuenta y la firma.",
        }],
        exercise: "Para cada uno de los tres detonantes, indica un dato que cambia y otro que podría permanecer igual. Explica por qué importa la diferencia.",
        references: [reference],
      },
      {
        title: "Cálculo guiado: capital, requisito y colchón",
        learningObjectives: [
          "Calcular capital simplificado y exceso de mantenimiento en un ejemplo de acciones largas.",
          "Recalcular el colchón tras una caída de precio o un cambio de requisito.",
          "Indicar los límites de un cálculo de margen simplificado.",
        ],
        paragraphs: [
          "Considera una cuenta ilustrativa con acciones elegibles por valor de $20,000 y un préstamo de margen de $12,000, sin otros activos, pasivos ni cargos para este ejemplo simplificado. El capital es $20,000 menos $12,000, es decir, $8,000. Si el requisito hipotético de mantenimiento equivale al 30% del valor de mercado actual, se requieren $6,000. El exceso es $8,000 menos $6,000, o $2,000. Son supuestos didácticos, no un requisito universal ni vigente para una cuenta real.",
          "Ahora supone que el valor de las acciones baja a $18,000 mientras el préstamo sigue en $12,000. El capital simplificado pasa a $6,000. Con una tasa de mantenimiento del 30%, el requisito es $5,400 y quedan $600 de exceso. Otra caída podría eliminar el colchón. El cálculo muestra que importan tanto el capital como el requisito: el primero cambia con el valor neto de la cuenta, mientras el segundo es un porcentaje aplicado a una base actual en este ejercicio.",
          "Mantén el valor de mercado en $18,000 y el préstamo en $12,000, pero cambia la tasa propia hipotética al 40%. El capital requerido pasa a $7,200. Con solo $6,000 de capital simplificado, hay un déficit de $1,200 aunque el valor de mercado no haya cambiado entre estos dos cálculos. Así funciona el mecanismo de cambio de requisito descrito por FINRA. Un colchón anterior no es una garantía permanente, y la concentración puede importar si la firma modifica el requisito de un valor.",
          "Una hoja auditable cita la fuente de cada dato y separa capital, capital requerido y exceso. Registra si la valoración es en tiempo real o al cierre, cómo trata la firma el efectivo y las posiciones cortas, y si se acumulan intereses o cargos. No redondees un colchón pequeño para que parezca seguro. No apliques este ejemplo de acciones largas a opciones, ventas en corto, futuros, divisas ni activos digitales: sus pagos y reglas de margen difieren. Si desconoces el método oficial de la cuenta, indica que faltan datos y solicita la documentación de la firma.",
        ],
        formulas: [{
          expression: "Capital simplificado = valor de mercado − préstamo de margen; exceso de mantenimiento = capital − (valor de mercado × tasa de mantenimiento)",
          explanation: "Úsala solo para la situación ilustrativa de acciones largas descrita. Las firmas pueden incluir otros saldos, posiciones, cargos y requisitos específicos.",
          variables: [
            { symbol: "valor de mercado", meaning: "Valor actual supuesto en el cálculo hipotético." },
            { symbol: "préstamo de margen", meaning: "Importe prestado que se supone pendiente en el ejemplo." },
            { symbol: "tasa de mantenimiento", meaning: "Porcentaje hipotético del ejercicio, no una regla universal." },
          ],
          workedCalculation: "Con valor de $18,000, préstamo de $12,000 y tasa hipotética del 30%: capital = $6,000; requisito = $5,400; exceso = $600.",
        }],
        tables: [{
          title: "Tabla ilustrativa de sensibilidad",
          headers: ["Valor de mercado", "Préstamo", "Tasa hipotética", "Capital", "Requisito", "Exceso / (déficit)"],
          rows: [
            ["$20,000", "$12,000", "30%", "$8,000", "$6,000", "$2,000"],
            ["$18,000", "$12,000", "30%", "$6,000", "$5,400", "$600"],
            ["$18,000", "$12,000", "40%", "$6,000", "$7,200", "($1,200)"],
          ],
        }],
        exercise: "Recalcula las dos primeras filas con un préstamo de $11,500. Muestra capital, capital requerido y exceso; identifica qué valores son supuestos.",
        references: [reference],
      },
      {
        title: "Laboratorio de caso: cambia un requisito propio",
        learningObjectives: [
          "Analizar una llamada causada por un cambio de requisito, no por una caída de precio.",
          "Comparar respuestas con efectivo, valores elegibles y ventas usando el ejemplo citado.",
          "Identificar casos en los que no deben usarse esas fórmulas.",
        ],
        paragraphs: [
          "Este laboratorio es un caso ilustrativo, no el registro de un inversionista real. La cuenta mantiene un valor cuyo precio no cambia durante el escenario. La firma eleva su requisito propio y el exceso de margen se convierte en déficit. La primera tarea es verificar el aviso y el contrato: qué valor está afectado, cuándo entra en vigor la tasa nueva, cómo calcula la firma la llamada y si existen posiciones cortas, opciones u otros productos que invaliden un ejemplo simple de acciones.",
          "El artículo de FINRA ofrece dos ejemplos aritméticos para una llamada propia de $6,000 con un requisito del 40%. En el contexto descrito, depositar valores elegibles requiere un valor de $10,000: la llamada dividida por uno menos la tasa, $6,000 ÷ (1 − 0.40). Vender un valor de la cuenta puede requerir una venta de $15,000: la llamada dividida por la tasa, $6,000 ÷ 0.40. Las cantidades difieren porque los ejemplos tratan de forma distinta la garantía depositada y la venta que reduce un préstamo de margen.",
          "El artículo limita expresamente esos ejemplos: se aplican solo cuando existe un préstamo de margen y quizá no se apliquen a cuentas con posiciones cortas u opciones. No son fórmulas generales para todas las firmas, cuentas, valores o jurisdicciones. Rigen el acuerdo y el cálculo vigente de la firma. No supongas que vender $6,000 en valores satisface una llamada de $6,000, ni que transferir valores aporta exceso dólar por dólar según su valor de mercado.",
          "FINRA también advierte que las firmas pueden liquidar sin emitir primero una llamada, vender suficiente para pagar todo el préstamo y no solo el déficit, y no permitir que el cliente elija qué valores vender. Por eso, importan la planificación anticipada y la confirmación directa. Un memorando debe indicar la fuente de la llamada, el importe y plazo comunicados, los depósitos elegibles, el efecto estimado de una venta y las preguntas pendientes. No prometas que una acción evitará la liquidación hasta que la firma confirme que se cumple el requisito.",
        ],
        examples: [{
          title: "Ejemplo de FINRA: llamada de $6,000 con tasa propia del 40%",
          illustrative: true,
          steps: [
            "Respuesta con efectivo: el artículo indica depositar el importe de la llamada, sujeto a las instrucciones de la firma.",
            "Ejemplo de depósito de valores elegibles: $6,000 ÷ (1 − 0.40) = $10,000 en valores.",
            "Ejemplo de venta de valores: $6,000 ÷ 0.40 = $15,000 en valor vendido.",
            "Antes de aplicar una fórmula, confirma que existe un préstamo de margen y que no aplican las exclusiones de posiciones cortas u opciones.",
          ],
          conclusion: "Los cálculos reproducen un ejemplo educativo de FINRA; no son instrucciones personales ni fórmulas universales.",
        }],
        tables: [{
          title: "Preguntas para revisar la respuesta a una llamada",
          headers: ["Pregunta", "Evidencia que se debe verificar"],
          rows: [
            ["¿Qué causó la llamada?", "Operación, cambio del valor de mercado o nuevo requisito propio."],
            ["¿Qué se puede depositar?", "Reglas vigentes de la firma para efectivo y valores elegibles."],
            ["¿Qué se puede liquidar?", "Contrato, posiciones, momento y facultades declaradas por la firma."],
            ["¿Qué cálculo corresponde?", "Producto, préstamo de margen, exposición corta/opciones y método de la firma."],
          ],
        }],
        exercise: "Redacta un memorando breve que separe hechos conocidos, supuestos y preguntas para la firma. No recomiendes una operación ni inventes un plazo.",
        references: [reference],
      },
      {
        title: "Síntesis, evaluación y revisión de una cuenta de margen",
        learningObjectives: [
          "Resumir cómo puede surgir una llamada de margen y qué no garantiza su importe.",
          "Preparar una lista documentada de verificación para entender una cuenta de margen.",
          "Separar afirmaciones verificadas de FINRA de datos desconocidos de una cuenta concreta.",
        ],
        paragraphs: [
          "Una llamada de margen se entiende mejor como un déficit frente a un requisito vigente de la cuenta, no simplemente como un aviso de que una posición perdió valor. FINRA identifica tres detonantes: una operación que crea un déficit, el capital que cae por debajo del requisito de mantenimiento y un aumento del requisito propio de la firma. La hoja de trabajo debe distinguir qué dato cambió. Así se separa una pérdida de mercado de un cambio de política y se explica por qué puede haber una llamada aunque no se haya operado recientemente.",
          "Empieza la revisión con el acuerdo de margen firmado y la divulgación vigente. Anota las definiciones de capital y exceso de mantenimiento de la firma, la frecuencia de supervisión, los valores o productos con requisitos especiales, los depósitos elegibles y las facultades que concede el acuerdo. FINRA dice que las prácticas varían y advierte que las firmas pueden liquidar sin aviso previo o antes de emitir una llamada. No supongas un período de gracia, que podrás escoger los activos vendidos o que el importe de la llamada limita la liquidación total.",
          "Después construye un ejemplo transparente con datos confirmados. Muestra valores de activos, obligaciones, tasa de mantenimiento, capital calculado, capital requerido y exceso restante. Prueba por separado una caída de precio y un aumento del requisito. Si la cuenta incluye opciones, posiciones cortas o productos fuera del ejemplo simplificado de acciones largas, detente y consulta el método oficial aplicable. Señala los datos desconocidos. Un cálculo correcto con una definición de cuenta equivocada sigue siendo engañoso.",
          "El artículo de FINRA es material educativo para inversionistas en el contexto de corretaje estadounidense y se publicó el 4 de junio de 2026. No es asesoramiento financiero, legal o fiscal personalizado ni establece requisitos para otras jurisdicciones o productos. Las reglas y políticas pueden cambiar. Antes de actuar ante una llamada real, contacta a la firma por un canal oficial verificado y consulta el acuerdo vigente. Los ejemplos de esta lección son hipotéticos; no determinan cuánto endeudamiento es apropiado ni recomiendan un valor.",
          "Una verificación final pregunta si otra persona puede reproducir el razonamiento sin adivinar. El registro debe mostrar qué datos proceden del artículo de FINRA, qué porcentajes se inventaron solo para el ejercicio y qué información debe consultarse en el contrato de corretaje. Debe mostrar las operaciones, distinguir capital de exceso y nombrar las condiciones que invalidan la fórmula. Si no se conocen esas condiciones, hay que calificar el resultado. Explicar límites forma parte de la competencia financiera, no es una debilidad del análisis.",
        ],
        exercise: "Tarea: crea una lista de verificación de una página para una cuenta de margen con una columna de fuentes. Marca cada dato como verificado, supuesto o desconocido y explica un límite de la fórmula simplificada.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "En la ilustración simplificada de acciones largas, ¿cómo se calcula el capital de la cuenta?", options: ["Valor de mercado menos el préstamo de margen", "Tasa de mantenimiento más poder adquisitivo", "Exceso de margen dividido por el precio", "Depósito original sin importar el valor actual"], answer: "Valor de mercado menos el préstamo de margen", explanation: "Es una relación simplificada para acciones largas; otros saldos, posiciones y métodos de la firma pueden cambiar el capital real." },
      { type: "multiple-choice", prompt: "¿Qué tres detonantes identifica el artículo citado de FINRA?", options: ["Déficit creado por una operación, caída del capital de la cuenta o aumento del requisito propio", "Dividendo, desdoblamiento o finalización de un curso", "Subida del precio, depósito de efectivo o comisión menor", "Cierre del mercado, declaración fiscal o cambio de objetivos"], answer: "Déficit creado por una operación, caída del capital de la cuenta o aumento del requisito propio", explanation: "FINRA describe déficit al abrir una posición, reducción del valor de la cuenta y aumento del requisito de mantenimiento de la firma." },
      { type: "number", prompt: "En la primera fila hipotética, ¿cuál es el exceso de mantenimiento si el capital es $8,000 y el requisito $6,000?", answer: 2000, explanation: "El exceso simplificado es capital menos requisito: $8,000 − $6,000 = $2,000." },
      { type: "true-false", prompt: "Puede haber una llamada después de que la firma aumente el requisito propio aunque el valor de mercado no cambie.", answer: true, explanation: "Un requisito mayor puede reducir o eliminar el exceso sin una nueva operación ni una caída del precio." },
      { type: "multiple-choice", prompt: "¿Qué representa el exceso de mantenimiento en esta lección?", options: ["Capital por encima del requisito de mantenimiento aplicable", "El importe total prestado", "La pérdida máxima posible", "Efectivo garantizado que se puede retirar"], answer: "Capital por encima del requisito de mantenimiento aplicable", explanation: "Es un colchón según el cálculo de la firma; no es una garantía ni necesariamente efectivo disponible para retirar." },
      { type: "multiple-choice", prompt: "¿Por qué no se debe aplicar automáticamente la fórmula simplificada de acciones largas a posiciones cortas u opciones?", options: ["Sus pagos y cálculos de margen pueden diferir", "Nunca tienen valor de mercado", "FINRA dice que no pueden generar llamadas", "Eliminan la necesidad de leer el acuerdo"], answer: "Sus pagos y cálculos de margen pueden diferir", explanation: "FINRA advierte que algunos ejemplos quizá no se apliquen a posiciones cortas u opciones; importan las reglas específicas del producto." },
      { type: "true-false", prompt: "FINRA dice que todas las firmas de corretaje supervisan las cuentas de margen en tiempo real.", answer: false, explanation: "La supervisión varía: algunas firmas monitorean en tiempo real y otras pueden calcular niveles al cierre." },
      { type: "multiple-choice", prompt: "En el ejemplo de FINRA de una llamada de $6,000 con tasa propia del 40%, ¿qué valor de títulos requiere su ejemplo de depósito?", options: ["$6,000", "$10,000", "$15,000", "$24,000"], answer: "$10,000", explanation: "El artículo calcula $6,000 dividido por (1 − 0.40), que da $10,000, sujeto a sus limitaciones." },
      { type: "number", prompt: "En el mismo ejemplo, ¿qué valor de títulos se calcula al dividir $6,000 por un requisito del 40% para una venta?", answer: 15000, explanation: "$6,000 ÷ 0.40 = $15,000. FINRA limita esta ilustración a ciertas situaciones de préstamo de margen." },
      { type: "multiple-choice", prompt: "¿Cuál es la fuente más segura para conocer la supervisión y liquidación de una cuenta real?", options: ["El acuerdo vigente y la confirmación directa de la firma verificada", "Una calculadora genérica en línea", "Una captura antigua de otra cuenta", "Los datos hipotéticos de esta lección"], answer: "El acuerdo vigente y la confirmación directa de la firma verificada", explanation: "Los requisitos y la supervisión varían según la firma, cuenta, producto y jurisdicción; hay que verificar los términos actuales." },
    ],
  },
  {
    language: "fr",
    pages: [
      {
        title: "Capitaux du compte, garantie et seuil de maintien",
        learningObjectives: [
          "Distinguer les capitaux du compte, l'exigence de maintien et l'excédent de marge.",
          "Expliquer pourquoi la marge disponible n'est ni de la trésorerie ni une limite de perte.",
          "Repérer les données du compte et de l'instrument à vérifier avant d'interpréter un appel.",
        ],
        paragraphs: [
          "Un compte sur marge associe les actifs du client à un crédit ou à des titres empruntés selon une convention de courtage. Dans l'illustration simple d'une position longue en actions, les capitaux du compte correspondent à la valeur de marché actuelle des titres moins le prêt sur marge. Cette relation est simplifiée : les liquidités, positions courtes, options, frais courus et calculs propres au courtier peuvent modifier les capitaux déclarés. La FINRA indique que les courtiers emploient parfois des termes tels que capitaux du compte, valeur nette ou valeur de liquidation. Consultez la définition de votre relevé et de votre convention en vigueur.",
          "L'exigence de maintien est le montant minimal de capitaux que le courtier exige pour conserver une position ou un compte ouvert. Ce n'est ni le montant emprunté, ni le dépôt initial, ni une perte maximale garantie. Si les capitaux passent sous l'exigence applicable, le compte peut présenter un déficit de maintien. L'excédent de marge, parfois appelé coussin, désigne les capitaux supérieurs à l'exigence selon le calcul du courtier. Un coussin positif peut absorber une partie d'un mouvement défavorable, mais il diminue lorsque les cours baissent, que l'exigence change ou que le portefeuille est modifié.",
          "Les exigences initiales et de maintien répondent à des questions différentes. L'exigence initiale s'applique à l'ouverture d'une position ou d'un emprunt; l'exigence de maintien s'applique pendant sa détention. L'article de la FINRA décrit les règles américaines relatives à certains achats d'actions admissibles et précise que les courtiers peuvent fixer des exigences internes supérieures aux minima réglementaires. Ce contexte concerne le courtage aux États-Unis. Il ne constitue pas une règle universelle pour les contrats à terme, le change, les actifs numériques, les options, tous les comptes ou tous les pays. Vérifiez les règles et conditions applicables à l'instrument concerné.",
          "Une garantie donne au prêteur des droits prévus par une convention; elle ne rend pas sûre une position financée par emprunt. Une baisse de cours peut réduire à la fois la valeur de la garantie et les capitaux du compte. Le courtier peut aussi modifier le niveau minimal exigé pour un titre ou un groupe de titres. Le dépôt initial ou une seule valeur de pouvoir d'achat ne suffit donc pas à mesurer la capacité de risque disponible. Une analyse utile consigne l'heure d'évaluation, le solde du prêt, le taux de maintien, la définition des capitaux retenue par le courtier ainsi que les positions ou frais exclus.",
        ],
        definitions: [
          { term: "Capitaux du compte", explanation: "Valeur attribuée à la participation du client selon le calcul du courtier; elle correspond souvent aux actifs moins les obligations, mais la définition exacte varie." },
          { term: "Exigence de maintien", explanation: "Montant minimal de capitaux exigé pour conserver une position ou un compte selon les règles et la convention applicables." },
          { term: "Excédent de marge", explanation: "Capitaux supérieurs à l'exigence de maintien applicable, selon la méthode du courtier et les positions actuelles." },
        ],
        exercise: "À partir d'un relevé de marge hypothétique, repérez la définition des capitaux, le solde du prêt, l'exigence de maintien, l'heure d'évaluation et les positions exclues d'un calcul simple actifs moins prêt.",
        references: [reference],
      },
      {
        title: "Comment un déficit de marge peut apparaître",
        learningObjectives: [
          "Décrire les trois déclencheurs d'appel de marge identifiés par la FINRA.",
          "Distinguer les variations du marché des changements d'exigence du courtier.",
          "Expliquer pourquoi le calendrier de contrôle et les recours dépendent de la convention.",
        ],
        paragraphs: [
          "L'article éducatif de la FINRA regroupe les déclencheurs d'un appel de marge en trois mécanismes. Premièrement, une opération peut créer un déficit dès son ouverture si le compte ne satisfait pas l'exigence initiale applicable à la nouvelle position. Deuxièmement, la valeur des titres peut baisser et réduire les capitaux sous l'exigence de maintien. Troisièmement, le courtier peut relever son exigence interne pour un titre ou un ensemble de positions. Ce dernier mécanisme est important : un appel peut survenir sans nouvelle opération ni baisse des cours, car le coussin exigé a changé.",
          "Un déficit lié au marché peut apparaître de plusieurs façons. Une position longue peut perdre de la valeur tandis que le prêt demeure dû. Une position concentrée peut contribuer fortement à la variation des capitaux. Une position courte évolue défavorablement si le titre emprunté monte; les options ont des valeurs non linéaires et des exigences propres au compte. Ces exemples sont conceptuels et ne constituent pas un modèle complet de valorisation. N'appliquez pas une équation simple d'actions longues aux positions courtes, aux options ou à d'autres produits sans vérifier les règles du contrat et du compte.",
          "Une exigence interne est fixée par le courtier et peut dépasser un minimum réglementaire ou boursier. La FINRA indique que les courtiers peuvent l'augmenter, notamment pour des titres jugés très volatils ou exposés à des risques particuliers, et qu'ils ne sont pas toujours tenus d'envoyer un avis écrit préalable. Une exigence historique n'est donc pas nécessairement permanente. Les éléments pertinents sont la convention actuelle, les avis du courtier, l'écran du compte et les règles officielles applicables au produit et à la juridiction.",
          "Les pratiques de surveillance varient également. La FINRA précise que certains courtiers contrôlent la marge en temps réel et peuvent bloquer des opérations créant un déficit intrajournalier, tandis que d'autres calculent les niveaux en fin de séance. Un solde de clôture ne révèle donc pas forcément tous les événements de la journée ni la réponse du courtier. Il faut demander quand les capitaux sont calculés, quelle exigence s'applique et quelles mesures la convention autorise. Lisez la notice de marge et vérifiez les délais, dépôts admissibles et règles de liquidation; ne présumez pas d'un délai de grâce.",
        ],
        examples: [{
          title: "Trois voies distinctes vers un appel",
          illustrative: true,
          steps: [
            "Déficit à l'ouverture : comparer la nouvelle position à l'exigence initiale actuelle du compte.",
            "Baisse de valeur : recalculer les capitaux et l'excédent de maintien avec les valeurs à jour.",
            "Hausse d'exigence : garder la valeur de marché et le prêt constants, puis recalculer avec le nouveau taux interne.",
            "Pour chaque voie, vérifier l'heure de contrôle et les recours contractuels; ne pas supposer de délai universel.",
          ],
          conclusion: "Un appel signale un déficit par rapport à une exigence; sa cause, son moment et son traitement dépendent du compte et du courtier.",
        }],
        exercise: "Pour chacun des trois déclencheurs, indiquez une donnée qui change et une donnée qui pourrait rester identique. Expliquez l'importance de la distinction.",
        references: [reference],
      },
      {
        title: "Calcul guidé : capitaux, exigence et coussin",
        learningObjectives: [
          "Calculer les capitaux simplifiés et l'excédent de maintien dans un exemple d'actions longues.",
          "Recalculer le coussin après une baisse de cours ou un changement d'exigence.",
          "Énoncer les limites d'un calcul de marge simplifié.",
        ],
        paragraphs: [
          "Considérez un compte hypothétique détenant des actions admissibles valant 20 000 $, avec un prêt sur marge de 12 000 $, sans autres actifs, dettes ni frais dans cet exemple simplifié. Les capitaux sont 20 000 $ moins 12 000 $, soit 8 000 $. Si l'exigence de maintien hypothétique est de 30 % de la valeur de marché actuelle, les capitaux requis sont de 6 000 $. L'excédent est de 8 000 $ moins 6 000 $, soit 2 000 $. Ces données servent à l'apprentissage; elles ne décrivent pas une exigence universelle ou actuelle pour un compte réel.",
          "Supposons ensuite que la valeur des actions baisse à 18 000 $ tandis que le prêt reste à 12 000 $. Les capitaux simplifiés deviennent 6 000 $. À un taux de maintien de 30 %, l'exigence devient 5 400 $, laissant 600 $ d'excédent. Une nouvelle baisse pourrait supprimer ce coussin. Le calcul montre que les capitaux et l'exigence comptent tous les deux : les premiers changent avec la valeur nette du compte, tandis que la seconde est un pourcentage appliqué à une base courante dans cet exercice.",
          "Gardez la valeur de marché à 18 000 $ et le prêt à 12 000 $, mais portez le taux interne hypothétique à 40 %. Les capitaux requis passent à 7 200 $. Avec seulement 6 000 $ de capitaux simplifiés, le déficit est de 1 200 $, même si la valeur de marché n'a pas changé entre ces deux calculs. C'est le mécanisme de hausse d'exigence décrit par la FINRA. Un coussin antérieur n'est pas une garantie permanente; la concentration peut compter si le courtier relève l'exigence d'un titre.",
          "Une feuille vérifiable cite chaque donnée et sépare capitaux, capitaux requis et excédent. Elle précise si l'évaluation est en temps réel ou en fin de journée, comment le courtier traite les liquidités et positions courtes, et si des intérêts ou frais s'accumulent. N'arrondissez pas un petit coussin pour le faire paraître sûr. N'appliquez pas cet exemple d'actions longues aux options, ventes à découvert, contrats à terme, devises ou actifs numériques : leurs paiements et règles de marge diffèrent. Si la méthode officielle du compte est inconnue, indiquez que les données manquent et demandez la documentation du courtier.",
        ],
        formulas: [{
          expression: "Capitaux simplifiés = valeur de marché − prêt sur marge; excédent de maintien = capitaux − (valeur de marché × taux de maintien)",
          explanation: "À utiliser uniquement pour la situation illustrative d'actions longues décrite. Un courtier réel peut inclure d'autres soldes, positions, frais et exigences propres au produit.",
          variables: [
            { symbol: "valeur de marché", meaning: "Valeur actuelle supposée dans le calcul hypothétique." },
            { symbol: "prêt sur marge", meaning: "Montant emprunté supposé encore dû dans l'exemple." },
            { symbol: "taux de maintien", meaning: "Pourcentage hypothétique de l'exercice, pas une règle universelle." },
          ],
          workedCalculation: "Avec une valeur de 18 000 $, un prêt de 12 000 $ et un taux hypothétique de 30 % : capitaux = 6 000 $; exigence = 5 400 $; excédent = 600 $.",
        }],
        tables: [{
          title: "Tableau illustratif de sensibilité",
          headers: ["Valeur de marché", "Prêt", "Taux hypothétique", "Capitaux", "Exigence", "Excédent / (déficit)"],
          rows: [
            ["20 000 $", "12 000 $", "30 %", "8 000 $", "6 000 $", "2 000 $"],
            ["18 000 $", "12 000 $", "30 %", "6 000 $", "5 400 $", "600 $"],
            ["18 000 $", "12 000 $", "40 %", "6 000 $", "7 200 $", "(1 200 $)"],
          ],
        }],
        exercise: "Recalculez les deux premières lignes avec un prêt de 11 500 $. Montrez les capitaux, les capitaux requis et l'excédent; identifiez les données supposées.",
        references: [reference],
      },
      {
        title: "Laboratoire de cas : une exigence interne change",
        learningObjectives: [
          "Analyser un appel provoqué par un changement d'exigence plutôt que par une baisse des cours.",
          "Comparer les réponses par liquidités, titres admissibles et ventes selon l'exemple cité.",
          "Repérer les situations où ces formules ne doivent pas être utilisées.",
        ],
        paragraphs: [
          "Ce laboratoire est un cas illustratif et non le dossier d'un investisseur réel. Le compte détient un titre dont la valeur ne change pas pendant le scénario. Le courtier relève son exigence interne, et l'excédent de marge devient un déficit. La première tâche consiste à vérifier l'avis et la convention : quel titre est concerné, quand le nouveau taux s'applique, comment le courtier calcule l'appel, et si des positions courtes, options ou autres produits rendent l'exemple simple d'actions inadapté.",
          "L'article de la FINRA donne deux exemples arithmétiques pour un appel interne de 6 000 $ avec une exigence de 40 %. Dans le contexte décrit, le dépôt de titres admissibles doit valoir 10 000 $, soit l'appel divisé par un moins le taux : 6 000 $ ÷ (1 − 0,40). La vente d'un titre du compte peut nécessiter une vente de 15 000 $, soit l'appel divisé par le taux : 6 000 $ ÷ 0,40. Les montants diffèrent parce que les exemples traitent différemment la garantie déposée et la vente qui réduit un prêt sur marge.",
          "L'article limite explicitement ces exemples : ils concernent uniquement des situations avec un prêt sur marge et peuvent ne pas s'appliquer aux comptes comprenant des positions courtes ou des options. Ce ne sont pas des formules générales pour tous les courtiers, comptes, titres ou pays. La convention et le calcul actuel du courtier prévalent. Ne supposez pas que vendre 6 000 $ de titres satisfait un appel de 6 000 $, ni qu'un transfert de titres procure un excédent égal à leur valeur de marché.",
          "La FINRA avertit également que les courtiers peuvent liquider sans avoir d'abord émis un appel, vendre assez pour rembourser tout le prêt plutôt que le seul déficit, et ne pas laisser le client choisir les titres vendus. La préparation et la confirmation directe sont donc importantes. Une note de décision indique la source de l'appel, le montant et le délai communiqués, les dépôts admissibles, l'effet estimé d'une vente et les questions restantes. Ne promettez pas qu'une mesure empêchera la liquidation tant que le courtier n'a pas confirmé que l'exigence est satisfaite.",
        ],
        examples: [{
          title: "Exemple FINRA : appel de 6 000 $ et taux interne de 40 %",
          illustrative: true,
          steps: [
            "Réponse en liquidités : l'article mentionne le dépôt du montant de l'appel, sous réserve des instructions du courtier.",
            "Exemple de dépôt de titres admissibles : 6 000 $ ÷ (1 − 0,40) = 10 000 $ de titres.",
            "Exemple de vente de titres : 6 000 $ ÷ 0,40 = 15 000 $ de valeur vendue.",
            "Avant d'appliquer une formule, confirmez l'existence d'un prêt sur marge et l'absence des exclusions relatives aux positions courtes ou options.",
          ],
          conclusion: "Ces calculs reproduisent un exemple pédagogique de la FINRA; ce ne sont ni des instructions personnelles ni des formules universelles.",
        }],
        tables: [{
          title: "Questions pour examiner la réponse à un appel",
          headers: ["Question", "Éléments à vérifier"],
          rows: [
            ["Quelle est la cause de l'appel ?", "Opération, variation de valeur de marché ou nouvelle exigence interne."],
            ["Que peut-on déposer ?", "Règles actuelles du courtier pour les liquidités et titres admissibles."],
            ["Que peut-on liquider ?", "Convention, positions, calendrier et pouvoirs déclarés du courtier."],
            ["Quel calcul s'applique ?", "Produit, prêt sur marge, exposition courte/options et méthode du courtier."],
          ],
        }],
        exercise: "Rédigez une courte note séparant faits connus, hypothèses et questions à poser au courtier. Ne recommandez pas d'opération et n'inventez pas de délai.",
        references: [reference],
      },
      {
        title: "Synthèse, évaluation et examen d'un compte sur marge",
        learningObjectives: [
          "Résumer comment un appel peut survenir et ce que son montant ne garantit pas.",
          "Préparer une liste de contrôle sourcée pour comprendre un compte sur marge.",
          "Distinguer les affirmations vérifiées de la FINRA des inconnues propres au compte.",
        ],
        paragraphs: [
          "Un appel de marge désigne mieux un déficit par rapport à une exigence actuelle du compte qu'un simple avis de perte sur une position. La FINRA identifie trois déclencheurs : une opération qui crée un déficit, les capitaux qui passent sous l'exigence de maintien et le relèvement d'une exigence interne. La feuille d'analyse doit préciser quelle donnée a changé. Cela aide à distinguer une perte de marché d'un changement de politique et à comprendre pourquoi un appel peut survenir sans opération récente.",
          "Commencez l'examen par la convention de marge signée et la divulgation en vigueur. Notez les définitions des capitaux et de l'excédent, la fréquence de surveillance, les titres ou produits soumis à des exigences particulières, les dépôts admissibles et les pouvoirs prévus par la convention. La FINRA dit que les pratiques varient et avertit que les courtiers peuvent liquider sans préavis ou avant d'émettre un appel. Ne supposez ni délai de grâce, ni choix des actifs vendus, ni plafonnement de la liquidation par le montant de l'appel.",
          "Construisez ensuite un exemple transparent à partir de données confirmées uniquement. Montrez les actifs, les obligations, le taux de maintien, les capitaux calculés, les capitaux requis et l'excédent restant. Testez séparément une baisse de cours et un relèvement d'exigence. Si le compte comprend des options, positions courtes ou produits hors de l'exemple simplifié d'actions longues, utilisez la méthode officielle appropriée. Signalez clairement les inconnues. Un calcul exact fondé sur une mauvaise définition du compte reste trompeur.",
          "L'article de la FINRA est une information destinée aux investisseurs dans le contexte du courtage américain; il a été publié le 4 juin 2026. Ce n'est pas un conseil financier, juridique ou fiscal individualisé et il ne fixe pas les exigences d'autres juridictions ou produits. Les règles et politiques peuvent changer. Avant d'agir sur un appel réel, contactez le courtier par un canal officiel vérifié et consultez la convention en vigueur. Les exemples de cette leçon sont hypothétiques et ne déterminent pas un niveau d'emprunt approprié ni ne recommandent un titre.",
          "Une dernière vérification de qualité demande si une autre personne peut reproduire le raisonnement sans deviner. Le dossier précise quelles valeurs proviennent de l'article de la FINRA, quels pourcentages ont été inventés pour l'exercice et quels détails doivent venir de la convention de courtage. Il présente le calcul, distingue capitaux et excédent et nomme les conditions qui invalident la formule. Si ces conditions sont inconnues, le résultat doit rester nuancé. Exposer les limites relève de la compétence financière, ce n'est pas une faiblesse de l'analyse.",
        ],
        exercise: "Travail à domicile : créez une liste de contrôle d'une page pour un compte sur marge avec une colonne de sources. Classez chaque donnée comme vérifiée, supposée ou inconnue, et expliquez une limite de la formule simplifiée.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "Dans l'illustration simplifiée d'actions longues, comment calcule-t-on les capitaux du compte ?", options: ["Valeur de marché moins le prêt sur marge", "Taux de maintien plus pouvoir d'achat", "Excédent de marge divisé par le cours", "Dépôt initial quelle que soit la valeur actuelle"], answer: "Valeur de marché moins le prêt sur marge", explanation: "C'est une relation simplifiée; d'autres soldes, positions et méthodes du courtier peuvent modifier les capitaux réels." },
      { type: "multiple-choice", prompt: "Quels sont les trois déclencheurs cités par l'article de la FINRA ?", options: ["Déficit créé par une opération, baisse des capitaux du compte ou hausse d'une exigence interne", "Dividende, fractionnement ou fin d'un cours", "Hausse des cours, dépôt de liquidités ou baisse des frais", "Clôture du marché, déclaration fiscale ou changement d'objectif"], answer: "Déficit créé par une opération, baisse des capitaux du compte ou hausse d'une exigence interne", explanation: "La FINRA décrit un déficit à l'ouverture, une diminution de la valeur du compte et le relèvement de l'exigence de maintien du courtier." },
      { type: "number", prompt: "Dans la première ligne hypothétique, quel est l'excédent si les capitaux sont de 8 000 $ et l'exigence de 6 000 $ ?", answer: 2000, explanation: "L'excédent simplifié est égal aux capitaux moins l'exigence : 8 000 $ − 6 000 $ = 2 000 $." },
      { type: "true-false", prompt: "Un appel peut suivre la hausse d'une exigence interne même si la valeur de marché n'a pas changé.", answer: true, explanation: "Une exigence plus élevée peut réduire ou supprimer l'excédent sans nouvelle opération ni baisse de cours." },
      { type: "multiple-choice", prompt: "Que désigne l'excédent de maintien dans cette leçon ?", options: ["Les capitaux au-dessus de l'exigence de maintien applicable", "Le montant total emprunté", "La perte maximale possible", "Des liquidités garanties et retirables"], answer: "Les capitaux au-dessus de l'exigence de maintien applicable", explanation: "C'est un coussin selon le calcul du courtier, pas une garantie ni nécessairement des liquidités disponibles." },
      { type: "multiple-choice", prompt: "Pourquoi ne faut-il pas appliquer automatiquement la formule des actions longues aux positions courtes ou options ?", options: ["Leurs paiements et calculs de marge peuvent différer", "Elles n'ont jamais de valeur de marché", "La FINRA dit qu'elles ne peuvent pas déclencher d'appel", "Elles dispensent de lire la convention"], answer: "Leurs paiements et calculs de marge peuvent différer", explanation: "La FINRA avertit que certains exemples peuvent ne pas s'appliquer aux positions courtes ou options; les règles du produit comptent." },
      { type: "true-false", prompt: "La FINRA affirme que tous les courtiers surveillent les comptes sur marge en temps réel.", answer: false, explanation: "Les pratiques varient : certains surveillent en temps réel, d'autres peuvent calculer les niveaux en fin de séance." },
      { type: "multiple-choice", prompt: "Dans l'exemple FINRA d'un appel de 6 000 $ à 40 %, quelle valeur de titres l'exemple de dépôt calcule-t-il ?", options: ["6 000 $", "10 000 $", "15 000 $", "24 000 $"], answer: "10 000 $", explanation: "L'article calcule 6 000 $ divisé par (1 − 0,40), soit 10 000 $, sous réserve des limites indiquées." },
      { type: "number", prompt: "Dans le même exemple, quelle valeur de titres faut-il vendre selon 6 000 $ divisé par une exigence de 40 % ?", answer: 15000, explanation: "6 000 $ ÷ 0,40 = 15 000 $. La FINRA limite cette illustration à certaines situations avec prêt sur marge." },
      { type: "multiple-choice", prompt: "Quelle est la meilleure source pour connaître la surveillance et la liquidation d'un compte réel ?", options: ["La convention en vigueur et une confirmation directe du courtier vérifié", "Un calculateur générique en ligne", "Une ancienne capture d'un autre compte", "Les chiffres hypothétiques de la leçon"], answer: "La convention en vigueur et une confirmation directe du courtier vérifié", explanation: "Exigences et surveillance varient selon le courtier, le compte, le produit et la juridiction; vérifiez les conditions actuelles." },
    ],
  },
  {
    language: "pt-BR",
    pages: [
      {
        title: "Patrimônio da conta, garantia e margem de manutenção",
        learningObjectives: [
          "Diferenciar patrimônio da conta, requisito de manutenção e excesso de margem.",
          "Explicar por que margem disponível não é dinheiro nem limite de perda.",
          "Identificar os dados da conta e do produto a verificar antes de interpretar uma chamada.",
        ],
        paragraphs: [
          "Uma conta de margem combina ativos do cliente com crédito ou títulos emprestados nos termos de um contrato de corretagem. Na ilustração simples de uma posição comprada em ações, o patrimônio da conta é o valor de mercado atual dos títulos menos o empréstimo de margem. Essa relação é simplificada: caixa, posições vendidas, opções, encargos acumulados e cálculos específicos da corretora podem alterar o patrimônio informado. A FINRA observa que corretoras podem usar termos como patrimônio da conta, valor líquido ou valor de liquidação. Consulte a definição no extrato e no contrato vigente.",
          "O requisito de manutenção é o patrimônio mínimo que a corretora exige para manter uma posição ou conta aberta. Não é o valor emprestado, o depósito inicial nem uma perda máxima garantida. Se o patrimônio cair abaixo do requisito aplicável, pode haver um déficit de manutenção. O excesso de margem, às vezes chamado de folga, é o patrimônio acima do requisito segundo o cálculo da corretora. Uma folga positiva pode absorver parte de um movimento adverso, mas diminui quando os preços caem, o requisito muda ou a carteira é alterada.",
          "Os requisitos inicial e de manutenção respondem a perguntas diferentes. O requisito inicial se aplica ao abrir uma posição ou tomar emprestado; o de manutenção vale enquanto a posição é mantida. O artigo da FINRA descreve regras dos Estados Unidos para certas compras elegíveis de ações e observa que corretoras podem estabelecer requisitos internos acima dos mínimos regulatórios. Esse contexto é de corretagem nos EUA. Não é uma regra universal para futuros, câmbio, criptoativos, opções, todas as contas ou todos os países. Verifique a regra e os termos aplicáveis ao produto em questão.",
          "Uma garantia dá ao credor direitos previstos em contrato; ela não torna segura uma posição financiada com empréstimo. Uma queda de preço pode reduzir tanto o valor da garantia quanto o patrimônio da conta. A corretora também pode alterar o nível mínimo exigido para um título ou grupo de títulos. Portanto, o depósito inicial ou um único número de poder de compra não mede sozinho a capacidade de risco disponível. Uma análise útil registra o horário da avaliação, o saldo do empréstimo, a taxa de manutenção, a definição de patrimônio usada pela corretora e as posições ou encargos excluídos.",
        ],
        definitions: [
          { term: "Patrimônio da conta", explanation: "Valor atribuído à participação do cliente pelo cálculo da corretora; frequentemente ativos menos obrigações, mas a definição exata varia." },
          { term: "Requisito de manutenção", explanation: "Patrimônio mínimo exigido para manter uma posição ou conta conforme as regras e o contrato aplicáveis." },
          { term: "Excesso de margem", explanation: "Patrimônio acima do requisito de manutenção aplicável segundo o método da corretora e as posições atuais." },
        ],
        exercise: "Em um extrato hipotético de margem, identifique a definição de patrimônio, saldo do empréstimo, requisito de manutenção, horário de avaliação e posições excluídas de um cálculo simples de ativos menos empréstimo.",
        references: [reference],
      },
      {
        title: "Como pode surgir um déficit de margem",
        learningObjectives: [
          "Descrever os três gatilhos de chamada de margem identificados pela FINRA.",
          "Diferenciar mudanças de mercado de alterações no requisito da corretora.",
          "Explicar por que o monitoramento e as opções de resposta dependem do contrato.",
        ],
        paragraphs: [
          "O artigo educacional da FINRA organiza os gatilhos de uma chamada de margem em três mecanismos. Primeiro, uma operação pode criar um déficit já na abertura se a conta não atender ao requisito inicial aplicável à nova posição. Segundo, o valor dos títulos pode cair e reduzir o patrimônio abaixo do requisito de manutenção. Terceiro, a corretora pode elevar seu requisito interno para um título ou conjunto de posições. Esse terceiro mecanismo importa: pode haver uma chamada sem nova operação ou queda nos preços, pois a folga exigida mudou.",
          "Um déficit relacionado ao mercado pode surgir de várias maneiras. Uma posição comprada pode perder valor enquanto o empréstimo continua devido. Uma posição concentrada pode contribuir bastante para a variação do patrimônio. Uma posição vendida pode se mover contra o investidor se o título emprestado subir; opções têm valores não lineares e requisitos próprios da conta. Esses exemplos são conceituais e não constituem um modelo completo de precificação. Não aplique uma equação simples de ações compradas a posições vendidas, opções ou outros produtos sem conferir as regras do contrato e da conta.",
          "Um requisito interno é definido pela corretora e pode superar um mínimo regulatório ou de bolsa. A FINRA informa que corretoras podem aumentá-lo, inclusive para títulos considerados muito voláteis ou com riscos específicos, e nem sempre precisam enviar aviso escrito prévio. Um requisito histórico, portanto, não é necessariamente permanente. As fontes relevantes são o contrato vigente, os avisos da corretora, a tela da conta e as regras oficiais aplicáveis ao produto e à jurisdição.",
          "As práticas de monitoramento também variam. A FINRA diz que algumas corretoras acompanham a margem em tempo real e podem bloquear operações que criem um déficit intradiário, enquanto outras calculam os níveis no fechamento do pregão. Um saldo de encerramento não revela necessariamente todos os eventos do dia nem a resposta da corretora. Pergunte quando o patrimônio é calculado, qual requisito se aplica e quais medidas o contrato permite. Leia a divulgação de margem e confira prazos, depósitos elegíveis e regras de liquidação; não presuma um período de carência.",
        ],
        examples: [{
          title: "Três caminhos diferentes para uma chamada",
          illustrative: true,
          steps: [
            "Déficit na abertura: compare a nova posição com o requisito inicial atual da conta.",
            "Queda de valor: recalcule patrimônio e excesso de manutenção com valores atualizados.",
            "Aumento do requisito: mantenha valor de mercado e empréstimo constantes e recalcule usando a nova taxa interna.",
            "Em cada caminho, confirme o horário de monitoramento e as opções contratuais; não presuma um prazo universal.",
          ],
          conclusion: "Uma chamada sinaliza déficit em relação a um requisito; causa, momento e tratamento dependem da conta e da corretora.",
        }],
        exercise: "Para cada gatilho, indique um dado que muda e outro que pode permanecer igual. Explique por que essa diferença importa.",
        references: [reference],
      },
      {
        title: "Cálculo guiado: patrimônio, requisito e folga",
        learningObjectives: [
          "Calcular patrimônio simplificado e excesso de manutenção em um exemplo de ações compradas.",
          "Recalcular a folga após uma queda de preço ou mudança do requisito.",
          "Declarar as limitações de um cálculo simplificado de margem.",
        ],
        paragraphs: [
          "Considere uma conta hipotética com ações elegíveis no valor de mercado de US$ 20.000 e empréstimo de margem de US$ 12.000, sem outros ativos, passivos ou encargos neste exemplo simplificado. O patrimônio é US$ 20.000 menos US$ 12.000, ou US$ 8.000. Se o requisito de manutenção hipotético for 30% do valor de mercado atual, o patrimônio exigido é US$ 6.000. O excesso é US$ 8.000 menos US$ 6.000, ou US$ 2.000. Esses valores são didáticos; não descrevem um requisito universal ou atual de uma conta real.",
          "Suponha que o valor das ações caia para US$ 18.000 enquanto o empréstimo permaneça em US$ 12.000. O patrimônio simplificado passa a US$ 6.000. Com uma taxa de manutenção de 30%, o requisito cai para US$ 5.400, restando US$ 600 de excesso. Outra queda pode eliminar essa folga. O cálculo mostra que patrimônio e requisito importam: o primeiro muda com o valor líquido da conta, enquanto o segundo é uma porcentagem aplicada à base atual neste exercício.",
          "Mantenha o valor de mercado em US$ 18.000 e o empréstimo em US$ 12.000, mas eleve a taxa interna hipotética para 40%. O patrimônio exigido passa a US$ 7.200. Com apenas US$ 6.000 de patrimônio simplificado, há um déficit de US$ 1.200, embora o valor de mercado não tenha mudado entre esses dois cálculos. Esse é o mecanismo de aumento do requisito descrito pela FINRA. Uma folga anterior não é garantia permanente; concentração pode importar se a corretora elevar o requisito de um título.",
          "Uma planilha verificável identifica cada dado e separa patrimônio, patrimônio exigido e excesso. Informa se a avaliação é em tempo real ou no fechamento, como a corretora trata caixa e posições vendidas e se juros ou encargos são acumulados. Não arredonde uma folga pequena para parecer segura. Não aplique este exemplo de ações compradas a opções, vendas a descoberto, futuros, câmbio ou criptoativos: pagamentos e regras de margem diferem. Se o método oficial da conta for desconhecido, registre a lacuna e peça a documentação à corretora.",
        ],
        formulas: [{
          expression: "Patrimônio simplificado = valor de mercado − empréstimo de margem; excesso de manutenção = patrimônio − (valor de mercado × taxa de manutenção)",
          explanation: "Use somente para a situação ilustrativa de ações compradas descrita. Uma corretora real pode incluir outros saldos, posições, encargos e requisitos específicos do produto.",
          variables: [
            { symbol: "valor de mercado", meaning: "Valor atual presumido neste cálculo hipotético." },
            { symbol: "empréstimo de margem", meaning: "Valor emprestado presumido ainda devido no exemplo." },
            { symbol: "taxa de manutenção", meaning: "Percentual hipotético do exercício, não uma regra universal." },
          ],
          workedCalculation: "Com valor de US$ 18.000, empréstimo de US$ 12.000 e taxa hipotética de 30%: patrimônio = US$ 6.000; requisito = US$ 5.400; excesso = US$ 600.",
        }],
        tables: [{
          title: "Tabela ilustrativa de sensibilidade",
          headers: ["Valor de mercado", "Empréstimo", "Taxa hipotética", "Patrimônio", "Requisito", "Excesso / (déficit)"],
          rows: [
            ["US$ 20.000", "US$ 12.000", "30%", "US$ 8.000", "US$ 6.000", "US$ 2.000"],
            ["US$ 18.000", "US$ 12.000", "30%", "US$ 6.000", "US$ 5.400", "US$ 600"],
            ["US$ 18.000", "US$ 12.000", "40%", "US$ 6.000", "US$ 7.200", "(US$ 1.200)"],
          ],
        }],
        exercise: "Recalcule as duas primeiras linhas com empréstimo de US$ 11.500. Mostre patrimônio, patrimônio exigido e excesso; identifique os dados presumidos.",
        references: [reference],
      },
      {
        title: "Laboratório de caso: mudança de requisito interno",
        learningObjectives: [
          "Analisar uma chamada causada por mudança de requisito, não por queda de preço.",
          "Comparar respostas por caixa, títulos elegíveis e vendas conforme o exemplo citado.",
          "Identificar situações em que essas fórmulas não devem ser usadas.",
        ],
        paragraphs: [
          "Este laboratório é um caso ilustrativo, não o registro de um investidor real. A conta detém um título cujo preço não muda durante o cenário. A corretora eleva seu requisito interno e o excesso de margem se torna um déficit. A primeira tarefa é verificar o aviso e o contrato: qual título está envolvido, quando a nova taxa entra em vigor, como a corretora calcula a chamada e se posições vendidas, opções ou outros produtos tornam inadequado o exemplo simples de ações.",
          "O artigo da FINRA apresenta dois exemplos aritméticos para uma chamada interna de US$ 6.000 com requisito de 40%. No contexto descrito, o depósito de títulos elegíveis deve valer US$ 10.000, isto é, a chamada dividida por um menos a taxa: US$ 6.000 ÷ (1 − 0,40). A venda de um título da conta pode exigir uma venda de US$ 15.000, a chamada dividida pela taxa: US$ 6.000 ÷ 0,40. Os montantes diferem porque os exemplos tratam de forma diferente a garantia depositada e a venda que reduz um empréstimo de margem.",
          "O artigo limita expressamente esses exemplos: aplicam-se apenas a situações com empréstimo de margem e podem não servir para contas com posições vendidas ou opções. Não são fórmulas gerais para todas as corretoras, contas, títulos ou países. O contrato e o cálculo atual da corretora são decisivos. Não presuma que vender US$ 6.000 em títulos resolve uma chamada de US$ 6.000 nem que transferir títulos cria excesso igual ao valor de mercado deles.",
          "A FINRA também alerta que corretoras podem liquidar sem emitir uma chamada antes, vender o suficiente para quitar todo o empréstimo em vez de apenas o déficit e não permitir que o cliente escolha quais títulos serão vendidos. Preparação e confirmação direta são importantes. Uma nota de decisão registra a fonte da chamada, o valor e prazo informados, depósitos elegíveis, efeito estimado de uma venda e perguntas pendentes. Não prometa que uma medida evitará a liquidação até a corretora confirmar que o requisito foi atendido.",
        ],
        examples: [{
          title: "Exemplo FINRA: chamada de US$ 6.000 e taxa interna de 40%",
          illustrative: true,
          steps: [
            "Resposta em caixa: o artigo menciona depositar o valor da chamada, sujeito às instruções da corretora.",
            "Exemplo de depósito de títulos elegíveis: US$ 6.000 ÷ (1 − 0,40) = US$ 10.000 em títulos.",
            "Exemplo de venda de títulos: US$ 6.000 ÷ 0,40 = US$ 15.000 em valor vendido.",
            "Antes de aplicar uma fórmula, confirme que há empréstimo de margem e que não se aplicam exclusões para posições vendidas ou opções.",
          ],
          conclusion: "Essas contas reproduzem um exemplo educacional da FINRA; não são instruções pessoais nem fórmulas universais.",
        }],
        tables: [{
          title: "Perguntas para analisar a resposta a uma chamada",
          headers: ["Pergunta", "O que verificar"],
          rows: [
            ["O que causou a chamada?", "Operação, mudança no valor de mercado ou novo requisito interno."],
            ["O que pode ser depositado?", "Regras atuais da corretora para caixa e títulos elegíveis."],
            ["O que pode ser liquidado?", "Contrato, posições, horário e poderes declarados da corretora."],
            ["Qual cálculo se aplica?", "Produto, empréstimo, exposição vendida/opções e método da corretora."],
          ],
        }],
        exercise: "Escreva uma breve nota separando fatos conhecidos, premissas e perguntas para a corretora. Não recomende operações nem invente um prazo.",
        references: [reference],
      },
      {
        title: "Síntese, avaliação e revisão de uma conta de margem",
        learningObjectives: [
          "Resumir como uma chamada pode surgir e o que seu valor não garante.",
          "Preparar uma lista de verificação com fontes para compreender uma conta de margem.",
          "Distinguir afirmações verificadas pela FINRA de detalhes desconhecidos da conta.",
        ],
        paragraphs: [
          "Uma chamada de margem é melhor entendida como um déficit em relação ao requisito atual da conta do que como um simples aviso de prejuízo de uma posição. A FINRA identifica três gatilhos: operação que cria déficit, patrimônio abaixo do requisito de manutenção e aumento de requisito interno. A planilha de análise deve mostrar qual dado mudou. Isso ajuda a distinguir uma perda de mercado de uma mudança de política e a compreender por que uma chamada pode surgir sem uma operação recente.",
          "Comece a revisão pelo contrato de margem assinado e pela divulgação vigente. Registre as definições de patrimônio e excesso, a frequência de monitoramento, títulos ou produtos com requisitos especiais, depósitos elegíveis e poderes previstos no contrato. A FINRA diz que as práticas variam e alerta que corretoras podem liquidar sem aviso prévio ou antes de emitir uma chamada. Não presuma prazo de carência, direito de escolher os ativos vendidos nem limite de liquidação ao valor da chamada.",
          "Em seguida, construa um exemplo transparente usando somente dados confirmados. Mostre ativos, obrigações, taxa de manutenção, patrimônio calculado, patrimônio exigido e excesso restante. Teste separadamente uma queda de preço e um aumento de requisito. Se a conta tiver opções, posições vendidas ou produtos fora do exemplo simplificado de ações compradas, use o método oficial apropriado. Sinalize claramente o que é desconhecido. Um cálculo correto aplicado à definição errada da conta ainda pode induzir ao erro.",
          "O artigo da FINRA é informação para investidores no contexto da corretagem dos Estados Unidos e foi publicado em 4 de junho de 2026. Não é aconselhamento financeiro, jurídico ou tributário individual e não define requisitos para outras jurisdições ou produtos. Regras e políticas podem mudar. Antes de agir em uma chamada real, contate a corretora por um canal oficial verificado e consulte o contrato vigente. Os exemplos desta lição são hipotéticos, não definem um nível adequado de empréstimo e não recomendam qualquer título.",
          "Uma verificação final de qualidade pergunta se outra pessoa consegue reproduzir o raciocínio sem adivinhar. O registro identifica quais valores vêm do artigo da FINRA, quais percentuais foram criados para o exercício e quais detalhes devem vir do contrato de corretagem. Ele mostra o cálculo, diferencia patrimônio de excesso e nomeia condições que invalidam a fórmula. Se essas condições forem desconhecidas, a conclusão deve permanecer qualificada. Explicitar limites é parte da competência financeira, não uma fraqueza da análise.",
        ],
        exercise: "Tarefa: crie uma lista de verificação de uma página para uma conta de margem, com uma coluna para fontes. Classifique cada dado como verificado, presumido ou desconhecido e explique uma limitação da fórmula simplificada.",
        references: [reference],
      },
    ],
    questions: [
      { type: "multiple-choice", prompt: "Na ilustração simplificada de ações compradas, como se calcula o patrimônio da conta?", options: ["Valor de mercado menos empréstimo de margem", "Taxa de manutenção mais poder de compra", "Excesso de margem dividido pelo preço", "Depósito inicial independentemente do valor atual"], answer: "Valor de mercado menos empréstimo de margem", explanation: "Esta é uma relação simplificada; outros saldos, posições e métodos da corretora podem mudar o patrimônio real." },
      { type: "multiple-choice", prompt: "Quais são os três gatilhos de chamada citados no artigo da FINRA?", options: ["Déficit criado por operação, queda do patrimônio da conta ou aumento de requisito interno", "Dividendo, desdobramento ou encerramento de curso", "Alta de preços, depósito de caixa ou redução de taxas", "Fechamento do mercado, declaração fiscal ou mudança de meta"], answer: "Déficit criado por operação, queda do patrimônio da conta ou aumento de requisito interno", explanation: "A FINRA descreve déficit na abertura, redução do valor da conta e aumento do requisito de manutenção da corretora." },
      { type: "number", prompt: "Na primeira linha hipotética, qual é o excesso se o patrimônio é US$ 8.000 e o requisito é US$ 6.000?", answer: 2000, explanation: "O excesso simplificado é patrimônio menos requisito: US$ 8.000 − US$ 6.000 = US$ 2.000." },
      { type: "true-false", prompt: "Uma chamada pode ocorrer após o aumento do requisito interno mesmo sem mudança no valor de mercado.", answer: true, explanation: "Um requisito mais alto pode reduzir ou eliminar o excesso sem nova operação ou queda de preço." },
      { type: "multiple-choice", prompt: "O que significa excesso de manutenção nesta lição?", options: ["Patrimônio acima do requisito de manutenção aplicável", "Valor total emprestado", "Perda máxima possível", "Caixa garantido disponível para saque"], answer: "Patrimônio acima do requisito de manutenção aplicável", explanation: "É uma folga segundo o cálculo da corretora, não uma garantia nem necessariamente caixa disponível para sacar." },
      { type: "multiple-choice", prompt: "Por que não se deve aplicar automaticamente a fórmula simplificada de ações compradas a posições vendidas ou opções?", options: ["Seus pagamentos e cálculos de margem podem ser diferentes", "Elas nunca têm valor de mercado", "A FINRA diz que não podem gerar chamadas", "Eliminam a necessidade de ler o contrato"], answer: "Seus pagamentos e cálculos de margem podem ser diferentes", explanation: "A FINRA alerta que alguns exemplos talvez não se apliquem a posições vendidas ou opções; as regras do produto importam." },
      { type: "true-false", prompt: "A FINRA afirma que todas as corretoras monitoram contas de margem em tempo real.", answer: false, explanation: "As práticas variam: algumas monitoram em tempo real, enquanto outras podem calcular níveis no fechamento." },
      { type: "multiple-choice", prompt: "No exemplo da FINRA de chamada de US$ 6.000 com taxa de 40%, qual valor de títulos resulta no exemplo de depósito?", options: ["US$ 6.000", "US$ 10.000", "US$ 15.000", "US$ 24.000"], answer: "US$ 10.000", explanation: "O artigo calcula US$ 6.000 dividido por (1 − 0,40), que resulta em US$ 10.000, sujeito às limitações citadas." },
      { type: "number", prompt: "No mesmo exemplo, qual valor de títulos é calculado dividindo US$ 6.000 por um requisito de 40% para uma venda?", answer: 15000, explanation: "US$ 6.000 ÷ 0,40 = US$ 15.000. A FINRA limita esta ilustração a certas situações com empréstimo de margem." },
      { type: "multiple-choice", prompt: "Qual é a fonte mais segura para conhecer o monitoramento e a liquidação de uma conta real?", options: ["Contrato vigente e confirmação direta da corretora verificada", "Calculadora genérica na internet", "Captura antiga de outra conta", "Números hipotéticos desta lição"], answer: "Contrato vigente e confirmação direta da corretora verificada", explanation: "Requisitos e monitoramento variam por corretora, conta, produto e jurisdição; confirme os termos atuais." },
    ],
  },
];

export const authoredTradingMarginCallTranslations = drafts.map((edition) => ({
  courseId: "trading-risk-management",
  lessonId: "trading-risk-and-position-sizing-chapter-1-lesson-2",
  language: edition.language,
  pages: edition.pages.map((page, index) => ({
    ...page,
    id: `trading-margin-call-page-${index + 1}-${edition.language}`,
    editorialStatus: "research_completed" as const,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: edition.questions.map((question, index) => ({
    ...question,
    id: `trading-risk-and-position-sizing-chapter-1-lesson-2-authored-${edition.language}-q${index + 1}`,
  })),
}));
