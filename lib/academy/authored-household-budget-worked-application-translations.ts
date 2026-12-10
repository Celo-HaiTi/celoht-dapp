import type { CourseTranslationStatus } from "../../courses";
import type { LessonPage, LessonQuestion } from "./lessons.ts";

const courseId = "financial-literacy-household-budget-design";
const lessonId = "household-budget-design-chapter-1-lesson-3";
const toolkit = {
  id: "cfpb-your-money-your-goals-toolkit",
  title: "Your Money, Your Goals toolkit",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
  accessedAt: "2026-12-10",
};
const spendingTracker = {
  id: "cfpb-spending-tracker",
  title: "Spending tracker",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_spending_tracker_2018-11_ADA.pdf",
  accessedAt: "2026-12-10",
};
const cashFlowBudget = {
  id: "cfpb-creating-cash-flow-budget",
  title: "Creating a cash flow budget",
  publisher: "Consumer Financial Protection Bureau",
  url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
  accessedAt: "2026-12-10",
};
const moneySmart = {
  id: "fdic-money-smart",
  title: "Money Smart",
  publisher: "Federal Deposit Insurance Corporation",
  url: "https://www.fdic.gov/consumer-resource-center/money-smart",
  accessedAt: "2026-12-10",
};

type TranslatedLanguage = Exclude<CourseTranslationStatus, "en">;
type LessonPages = [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage];

function createTranslation(
  language: TranslatedLanguage,
  pages: LessonPages,
  questions: Omit<LessonQuestion, "id">[],
) {
  return {
    courseId,
    lessonId,
    language,
    pages: pages.map((page, index) => ({
      ...page,
      id: `${lessonId}-authored-page-${index + 1}-${language}`,
    })) as LessonPages,
    questions: questions.map((question, index) => ({
      ...question,
      id: `${lessonId}-authored-${language}-q${index + 1}`,
    })),
  };
}

export const authoredHouseholdBudgetWorkedApplicationHtLesson = createTranslation(
  "ht",
  [
    {
      id: "",
      title: "Defini ka a epi ranmase enfòmasyon ki itil",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Mete limit klè pou yon egzèsis bidjè kay ki dire yon mwa.",
        "Separe montan ki konfime ak estimasyon ak enfòmasyon ki poko konnen.",
        "Chwazi dosye ki soutni chak chif san ranmase done pèsonèl ki pa nesesè.",
      ],
      paragraphs: [
        "Egzanp sa a sèvi ak yon kay imajinè pou lòt moun ka verifye kalkil yo san yo pa ekspoze finans pèsonn. Kay la planifye pou yon mwa kalandriye, li kòmanse ak $180 lajan kach ki disponib pou egzèsis la, epi li espere de depo nèt $1,250 chak, dat yo konfime nan ka sa a. Chif sa yo se done pedagojik; yo pa dekri yon kay tipik, yo pa rekòmande yon nivo revni, epi yo pa konsèy finansye. Egzèsis la konsidere depo yo konfime sèlman pou dat li bay yo. Nan lavi reyèl, fich pey ka ede verifye montan nèt la, pandan orè travay oswa istwa depo ka ede verifye dat la.",
        "Anvan ou antre chif, defini sa bidjè a kouvri. Ka sa a mete lajan ki prevwa disponib pandan mwa a, depans kay ki make yo, yon ti rezèv pou depans peryodik ak yon kontribisyon nan yon objektif yo chwazi. Li pa mete rannman envestisman, ranbousman taks ki poko resevwa, limit kredi oswa kado ki poko konfime. Bagay sa yo pa gen menm nivo sètitid; pa trete yo an silans kòm revni ki pare pou depanse. Si yon kay reyèl sèvi ak kont pataje, avantaj sosyal, travay ki peye kach oswa revni iregilye, li ta dwe note sous la ak ensètitid la dapre yon metòd ki adapte ak sitiyasyon li.",
        "Zouti CFPB Your Money, Your Goals yo bay diferan fich pou swiv revni ak avantaj, depans, bòdwo ak koule lajan kach. Estrikti sa a itil pou ka a: yon dokiman ka soutni yon montan yo espere, tandiske yon lòt presize ki lè lajan an disponib oswa ki lè li dwe soti. Yon relevé labank ka montre yon depo ki te fèt, men li pa garanti pwochen depo a. Yon bòdwo resan ka soutni yon montan ak yon dat limit, men itilizasyon sezonye oswa yon plan ki chanje ka fè pwochen bòdwo a diferan. Chak eleman bezwen yon sous ak yon dat.",
        "Fich done egzanp lan gen lwaye, estimasyon pou sèvis piblik, telefòn ak entènèt, manje, transpò, gadri, peman dèt minimòm, rezèv pou depans peryodik ak kontribisyon objektif. Gen chif ki fiks nan senaryo a; lòt yo se estimasyon varyab ki soti nan yon dènye mwa imajinè. Fè diferans ant lefèt ke chif la ekri nan egzèsis la ak sipozisyon ke li pral repete. Si yon montan ensèten, kenbe ensètitid sa a vizib epi teste pita yon montan ki pi wo oswa pi ba. Di lè w awondi yon chif, olye w kache sa.",
        "Yon bon dosye ka a di tou sa li pa kapab etabli. Chif yo pa montre si kay la gen lòt obligasyon, si yon founisè ap dakò chanje dat limit, oswa si règ lokal bay yon konsekans presi pou peman anreta. Egzèsis la pa previzyon ni li pa chwazi pi bon priyorite pou yon fanmi reyèl. Li montre yon metòd transparan: defini peryòd la, note enfòmasyon ki disponib yo, make nivo prèv la, kalkile total yo epi idantifye lòt enfòmasyon ki ta ka chanje rezilta a. Pa mete nimewo kont, kalifikasyon oswa idantifyan pèsonèl nan fich klas la.",
      ],
      definitions: [
        { term: "Balans kòmansman ki disponib", explanation: "Lajan egzèsis la konsidere kòm aksesib lè peryòd planifikasyon an kòmanse, dapre sipozisyon ka a." },
        { term: "Enfòmasyon konfime", explanation: "Yon valè yon dosye idantifye soutni pou yon dat oswa evènman; sa pa garanti peryòd k ap vini yo." },
        { term: "Estimasyon", explanation: "Yon valè planifikasyon ki rete ensèten; yo dwe make l, verifye l oswa teste l nan yon lòt senaryo." },
      ],
      tables: [{
        title: "Done ka imajinè a",
        headers: ["Done", "Montan", "Nivo prèv nan egzèsis la"],
        rows: [
          ["Balans kòmansman ki disponib", "$180", "Valè yo bay nan ka a"],
          ["De depo nèt", "$1,250 chak", "Sipoze konfime pou dat yo endike"],
          ["Depans kay varyab", "Montan ki nan paj 3", "Estimasyon pou egzanp lan"],
          ["Lòt obligasyon ak objektif", "Montan ki nan paj 3", "Valè planifikasyon imajinè"],
        ],
      }],
      exercise: "Kreye yon ka bidjè kay imajinè. Ekri dat plan an, balans kòmansman, sous revni ak omwen senk depans. Make chak eleman kòm obsève, konfime pou yon dat, estime oswa enkoni.",
      references: [toolkit],
    },
    {
      id: "",
      title: "Klase depans yo epi konsève frekans yo",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Klase depans ka a selon fleksibilite, frekans ak dat limit.",
        "Pa pran yon estimasyon pa mwa pou yon tranzaksyon reyèl oswa yon balans ekonomi.",
        "Idantifye lè mwayèn pa mwa ak analiz koule lajan kach pa dat bay repons diferan.",
      ],
      paragraphs: [
        "Lis chak mwa a gen lwaye $900, estimasyon kouran $110, dlo $35, telefòn ak entènèt $70, estimasyon manje $420, transpò $160, gadri $250, peman dèt minimòm $90, rezèv pou depans peryodik $20 ak objektif $50. Klasifikasyon ede entèprete yo: lwaye ak dèt se angajman ki make; sèvis piblik ak manje ka varye; de dènye liy yo se alokasyon planifye, pa bòdwo ki deja peye. Kategori yo dekri egzanp lan; pa kopye yo kòm modèl pou yon kay reyèl.",
        "Note frekans lan apa ak montan an. Yon depans ki vini chak trimès oswa chak ane pa ta dwe disparèt nan plan chak mwa sèlman paske bòdwo a poko rive. Youn nan fason pou wè echèl li se separe yon estimasyon anyèl rezonab sou plizyè peryòd planifikasyon. Si frè anyèl imajinè a estime a $240, divize $240 pa 12 bay $20 pa mwa kòm kontribisyon mwayèn pou rezèv. Kalkil sa a pa konfime bòdwo a, pa pwouve lajan an deja sere, epi li pa etabli ke dat peman an tonbe egalman pandan ane a.",
        "Menm prekosyon an aplike pou revni. Yon kay ki resevwa lajan chak semèn oswa chak de semèn ka kalkile yon mwayèn pa mwa pou plan alontèm, men koule lajan kach yon mwa presi dwe sèvi ak dat ak montan peman yo atann toutbon. Chak mwa nan kalandriye a pa gen menm kantite peman chak semèn oswa chak de semèn. Pa miltipliye yon chèk pa yon kantite peryòd ou sipoze si sa kache kilè lajan an rive. Nan yon bidjè pa dat, antre depo a nan dat li prevwa epi kreye yon lòt senaryo si kantite oswa moman an pa sèten.",
        "Zouti CFPB yo gen yon fich pou swiv depans ak yon kalandriye bòdwo. Fich la ka ede konpare yon estimasyon varyab ak tranzaksyon ki obsève; kalandriye a kenbe dat limit yo vizib. Nan egzanp sa a, yo separe estimasyon manje $420 la an $200 ki planifye dizyèm jou a ak $220 vennkatriyèm jou a. Se yon chwa planifikasyon, se pa yon reklamasyon ke kay la depanse menm jan chak jou oswa kontwole tout acha. Rekonsilye depans reyèl yo ak resi, bòdwo oswa lòt dosye nan nivo detay ki itil epi ki respekte vi prive.",
        "Klasifikasyon pou kont li pa deside priyorite. Yon depans ka nesesè epi toujou varye; yon peman regilye ka fiks nan kontra men kondisyon li bezwen revizyon; yon kontribisyon pou yon objektif ka enpòtan anpil menm si dat li fleksib. Pa rele chwa yon moun gaspiyaj sèlman dapre non kategori a. Mande pito sa montan an kouvri, ki prèv ki soutni l, ki dat li dwe soti ak sa k ap pase si li chanje. Si repons lan depann de lwa, avantaj, kontra kreyansye oswa politik founisè, verifye enfòmasyon lokal ajou olye w sipoze egzanp dola ameriken sa a aplike.",
      ],
      definitions: [
        { term: "Frekans depans", explanation: "Chak kilè yon depans fèt oswa dwe peye, tankou chak semèn, chak mwa, chak trimès oswa chak ane." },
        { term: "Alokasyon pou depans peryodik", explanation: "Kontribisyon planifye pou yon depans ki mwens souvan; li diferan ak bòdwo aktyèl la ak balans rezèv ki deja egziste." },
        { term: "Estimasyon varyab", explanation: "Yon montan prevwa pou yon depans ki ka chanje selon itilizasyon, pri, dat oswa lòt kondisyon." },
      ],
      examples: [{
        title: "Konvèti yon estimasyon anyèl pou planifikasyon",
        illustrative: true,
        steps: [
          "Sipoze gen yon estimasyon imajinè $240 pou yon frè anyèl.",
          "Divize $240 pa 12 mwa pou jwenn yon mwayèn planifikasyon $20 pa mwa.",
          "Note dat limit yo espere a ak kantite lajan ki deja kenbe toutbon, si genyen.",
          "Mete estimasyon an ajou lè yon bòdwo resan oswa nouvo enfòmasyon disponib.",
        ],
        conclusion: "$20 la se yon kantite planifikasyon; li pa prèv frè a konfime oswa rezèv la deja akimile.",
      }],
      exercise: "Chwazi yon depans imajinè pa mwa ak youn pa ane. Note prèv, montan, frekans, dat limit ak nouvo enfòmasyon ki ta ka chanje estimasyon an.",
      references: [toolkit, spendingTracker],
    },
    {
      id: "",
      title: "Prepare epi rekonsilye plan pou yon mwa a",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Kalkile total depo ak depans planifye nan ka a.",
        "Rekonsilye alokasyon kategori yo san konte rezèv oswa objektif de fwa.",
        "Eksplike sa yon rès peryòd pozitif etabli ak sa li pa etabli.",
      ],
      paragraphs: [
        "De depo nèt mwa imajinè a bay $2,500: $1,250 plis $1,250. Depans chak mwa planifye yo se lwaye $900, kouran $110, dlo $35, telefòn ak entènèt $70, manje $420, transpò $160, gadri $250, peman dèt minimòm $90, rezèv peryodik $20 ak objektif $50. Ajoute chak liy yon sèl fwa: $900 + $110 + $35 + $70 + $420 + $160 + $250 + $90 + $20 + $50 = $2,105. $20 ak $50 yo antre kòm alokasyon volontè, menm si se pa bòdwo aktyèl.",
        "Rès planifye peryòd la, si n ap gade revni sèlman, se $2,500 mwens $2,105, sa vle di $395. Ajoute balans kòmansman $180 la pou jwenn yon montan senp nan fen mwa a ki egal $575, si tout depo ak depans yo fèt egzakteman jan yo planifye. Sa poko pwouve bidjè a ap mache: revizyon dat nan pwochen paj la montre kont lan ka tonbe anba zewo anvan kèk dat. Total peryòd la se yon verifikasyon, se pa ranplasman pou yon kalandriye koule lajan kach oswa revizyon prèv.",
        "Rekonsilyasyon vle di verifye kalkil ak estrikti kategori yo pou pa bliye, double konte oswa bay menm lajan an de objektif ki pa ka mache ansanm. Si kontribisyon rezèv $20 la konte kòm depans planifye, pa konte menm $20 sa a ankò kòm lajan lib. Si kontribisyon objektif $50 la se transfè nan ekonomi, presize si kont kote li ale a deja antre nan balans kòmansman an oswa si li rete andeyò kont depans lan. Transfè ant kont menm kay la pa toujou konsomasyon, men li chanje kote lajan an disponib. Dekri limit analiz la.",
        "Yon fòmil itil se: rès peryòd la egal lajan nèt ki espere antre mwens depans planifye; resous fen mwa estime yo egal balans kòmansman ki disponib plis rès sa a. Premye kalkil la se $2,500 − $2,105 = $395. Dezyèm lan se $180 + $395 = $575. Si yo peye yon depans ak balans kòmansman an, li toujou antre nan depans planifye peryòd la. Si yon depo se sèlman yon estimasyon, kalkil la dwe montre sipozisyon sa a epi li ka bezwen yon senaryo revni pi ba, olye yo trete rezilta a kòm garanti.",
        "Zouti CFPB pou bidjè koule lajan kach ede òganize revni ak bòdwo, men fich la pa valide chif yon moun antre. Rezilta kalkil la pa ka pi solid pase enfòmasyon ak limit analiz ki sèvi avè l yo. $395 la pa yon sib ekonomi inivèsèl, epi $575 la pa yon balans garanti. Anvan ou entèprete youn nan chif yo, verifye bòdwo ajou, konfime dat depo, gade si depans peryodik yo reyalis epi idantifye depans yo te kite deyò espre. Yon lòt moun ta dwe ka repete kalkil la dapre kategori ki anrejistre yo san li pa devine sa total yo genyen.",
      ],
      formulas: [{
        expression: "Rès peryòd la = lajan nèt ki espere antre − depans planifye",
        explanation: "Sèvi ak montan ki nan menm peryòd la epi konte chak alokasyon planifye yon sèl fwa.",
        variables: [
          { symbol: "lajan nèt ki espere antre", meaning: "Lajan ki sipoze vin disponib pandan peryòd la, dapre sipozisyon yo bay." },
          { symbol: "depans planifye", meaning: "Bòdwo, acha, kontribisyon rezèv ak objektif ki antre nan plan an." },
        ],
        workedCalculation: "$2,500 − $2,105 = $395; montan estime nan fen mwa ak balans kòmansman $180 la se $180 + $395 = $575.",
      }],
      tables: [{
        title: "Plan chak mwa imajinè ki rekonsilye",
        headers: ["Kategori", "Montan planifye"],
        rows: [
          ["Lwaye", "$900"],
          ["Kouran ak dlo", "$145"],
          ["Telefòn ak entènèt", "$70"],
          ["Manje ak transpò", "$580"],
          ["Gadri ak dèt minimòm", "$340"],
          ["Rezèv peryodik ak objektif", "$70"],
          ["Total depans planifye", "$2,105"],
        ],
      }],
      exercise: "Rekalkile total depans yo ak rès peryòd $395 la dapre tablo a. Apre sa, bese dezyèm depo a $100 epi bay nouvo rès la ak resous fen mwa estime yo.",
      references: [toolkit, cashFlowBudget],
    },
    {
      id: "",
      title: "Teste sekans koule lajan kach ki gen dat la",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Kalkile balans k ap kouri a nan lòd dat ak montan nan ka imajinè a.",
        "Jwenn balans ki pi ba a epi separe l ak total fen mwa a.",
        "Prezante opsyon kòm kesyon pou verifye, pa kòm solisyon garanti.",
      ],
      paragraphs: [
        "Kounye a, mete menm chif yo nan yon kalandriye. Kòmanse ak $180. Lwaye $900 la dwe premye jou a; sa kite yon balans kalkile negatif $720 anvan nenpòt depo. Premye depo nèt $1,250 la rive senkyèm jou a epi li fè balans lan $530. Kouran ak dlo ki totalize $145 pwograme uityèm jou a; balans lan vin $385. Premye pati manje $200 lan pwograme dizyèm jou a; balans lan vin $185. Gadri $250 la dwe douzyèm jou a, kidonk sekans lan rive negatif $65 anvan pwochen depo a.",
        "Dezyèm depo $1,250 la rive diznevyèm jou a, li fè balans lan $1,185. Transpò $160 ventyèm jou a kite $1,025; rès manje $220 vennkatriyèm jou a kite $805; minimòm dèt $90 vennsenkyèm jou a kite $715; telefòn ak entènèt $70 vennuityèm jou a kite $645; epi $70 ki planifye pou rezèv peryodik ak objektif kite $575. Montan kalkile nan fen mwa a matche ak total peryòd la, men sekans lan montre de balans negatif anvan sa: apre lwaye premye jou a ak apre gadri douzyèm jou a.",
        "Yon balans k ap kouri negatif montre sipozisyon dat plan an pa mache ak lajan ki nan kòmansman an ak dat depo yo. Sa pa prevwa si bank lan ap apwouve dekouvè oswa si yon peman ap rejte nan yon fason presi. Frè, pwosesis peman, wikenn, reta sou depo ak règ kont yo deyò egzanp senplifye sa a. Nan lavi reyèl, verifye balans aktyèl kont lan, lòd tranzaksyon yo poste, dat limit peman ak kondisyon founisè yo. Pa konte yon prè ki poko konfime kòm solisyon sèlman paske kalkil la bezwen yon lòt sous lajan.",
        "Kalandriye bòdwo ak zouti koule lajan kach CFPB yo fèt pou ede òganize dat limit ak lajan moun espere resevwa. Nan ka sa a, yon bon pwochen etap se idantifye sipozisyon egzak ki kreye mank yo: balans kòmansman, dat lwaye a, depo senkyèm jou a ak dat gadri a. Elèv la ta ka verifye si montan oswa dat yo kòrèk, si yon founisè gen yon aranjman, oswa si yon lòt priyorite kay la ka chanje san danje. Sa yo se kesyon, pa pwomès; disponiblite ak konsekans depann de founisè lokal ak kontra yo.",
        "Yon tès sansiblite ka montre ki kantite lajan ki ta nesesè kòm kousen dat dapre sipozisyon ka a. Mank premye jou a se $720; mank douzyèm jou a se $65 apre premye depo a ak depans ki te deja make. Montan sa yo pa sib rezèv rekòmande otomatikman; yo se diferans kalkile nan dat sa yo pou sekans imajinè sa a. Yon depo ki anreta t ap ogmante ekspozisyon an. Ekri senaryo a, prèv ki ta nesesè pou verifye l ak ensètitid ki rete. Analiz bidjè dwe rapòte rezilta ki pa alèz yo onètman olye li kache yo dèyè yon total fen mwa pozitif.",
      ],
      tables: [{
        title: "Balans k ap kouri dapre dat imajinè yo",
        headers: ["Dat ak tranzaksyon", "Chanjman", "Balans k ap kouri"],
        rows: [
          ["Balans kòmansman", "$180", "$180"],
          ["Lwaye premye jou", "−$900", "−$720"],
          ["Depo senkyèm jou", "+$1,250", "$530"],
          ["Sèvis piblik uityèm jou", "−$145", "$385"],
          ["Manje dizyèm jou", "−$200", "$185"],
          ["Gadri douzyèm jou", "−$250", "−$65"],
          ["Depo diznevyèm jou", "+$1,250", "$1,185"],
          ["Lòt depans ki rete sou lis la", "−$610", "$575"],
        ],
      }],
      examples: [{
        title: "Li pwen kote balans lan pi ba",
        illustrative: true,
        steps: [
          "Apre lwaye premye jou a, balans senplifye a se $180 − $900 = −$720.",
          "Apre premye depo a ak depans ki nan lis la rive dizyèm jou a, balans lan se $185.",
          "Apre gadri douzyèm jou a, balans lan se $185 − $250 = −$65.",
          "Depo ki vini pita a remonte balans lan, men li pa efase mank ki te genyen anvan.",
        ],
        conclusion: "Yon chif pozitif nan fen peryòd la pa fè mank ki te vini anvan yo disparèt.",
      }],
      exercise: "Rekalkile balans k ap kouri a jiska douzyèm jou a. Apre sa, teste yon reta twa jou pou premye depo a epi bay nouvo balans ki pi ba a; presize reta a se yon senaryo, se pa previzyon.",
      references: [toolkit, cashFlowBudget],
    },
    {
      id: "",
      title: "Eksplike rezilta a epi idantifye pwochen prèv yo",
      editorialStatus: "research_completed",
      learningObjectives: [
        "Ekri yon konklizyon bidjè ki separe enfòmasyon, sipozisyon, kalkil ak limit.",
        "Chwazi dosye ki nesesè pou amelyore plan imajinè a.",
        "Pa prezante yon egzanp edikatif kòm konsèy pèsonèl.",
      ],
      paragraphs: [
        "Yon konklizyon bidjè itil gen kat pati: enfòmasyon yo bay, sipozisyon yo, kalkil la ak limit li. Nan ka sa a, done yo se balans kòmansman $180, de depo yo espere ki totalize $2,500 ak depans planifye $2,105. Kalkil la bay rès peryòd $395 ak yon montan estime $575 nan fen mwa. Sekans dat la bay tou balans k ap kouri negatif apre lwaye premye jou a ak gadri douzyèm jou a. Sa yo se rezilta anba done egzanp lan, se pa rezilta kont ki garanti.",
        "Sipozisyon yo gen ladan de depo yo rive nan dat yo bay la, tout depans ki sou lis la konplè, estimasyon varyab yo reyalis, epi alokasyon $70 pou rezèv ak objektif fèt nan fen mwa a. Yon plan reyèl ta bezwen avi lwaye aktyèl la, bòdwo sèvis piblik, dat gadri a, enfòmasyon pey ajou ak nenpòt lòt obligasyon ki te manke. Si kay la sèvi ak plizyè kont, presize ki lajan ki antre nan analiz la epi si transfè se depans oswa alokasyon entèn. San detay sa yo, fich la pa pwouve kay la gen ase lajan aksesib chak jou.",
        "Pwochen aksyon an dwe adrese ensètitid ki pi enpòtan an. Si dat depo a ensèten, verifye orè a epi kalkile yon reta. Si kouran varye ak sezon, sèvi ak bòdwo resan ki koresponn ak peryòd la. Si montan oswa dat gadri a chanje, jwenn dènye deklarasyon an. Si estimasyon depans peryodik la pa gen sipò, idantifye dat bòdwo a ak kantite lajan ki kenbe toutbon. Ranmase prèv dwe rete nan mezi ki nesesè pou kesyon planifikasyon an; pa anrejistre modpas oswa lòt idantifyan sansib.",
        "Revize plan an apre tranzaksyon reyèl yo fèt. Konpare montan planifye ak montan ki fèt, men pa sipoze tout diferans gen menm kòz. Diferans nan manje ka soti nan pri, kantite oswa yon evènman espesyal; diferans nan depo ka soti nan dat oswa dediksyon. Korije enfòmasyon ki konsène a, rekalkile sekans dat la epi note sa ki poko klè. CFPB bay zouti edikatif pou swiv revni, depans, bòdwo ak koule lajan kach; FDIC Money Smart bay resous edikasyon finansye. Sa yo se zouti aprantisaj, pa ranplasman pou règ lokal, kontra founisè oswa konsèy pwofesyonèl pèsonalize.",
        "Dènye esplikasyon an dwe fasil pou yon moun ki pa t fè fich la konprann. Bay peryòd la, kalkil prensipal yo, jou balans lan pi ba a ak sipozisyon ki ta ka chanje l. Pa rele chif negatif yo dèt oswa frè sof si senaryo a etabli sa te rive toutbon. Pa pwomèt yon apèl bay founisè ap chanje dat limit ni yon pwodwi finansye ap apwopriye. Objektif aplikasyon an se pwodui analiz transparan lòt moun ka verifye ak yon lis kesyon swivan, pa preskri kijan yon kay reyèl dwe viv.",
      ],
      examples: [{
        title: "Konklizyon ka a ak limit li",
        illustrative: true,
        steps: [
          "Enfòmasyon: egzèsis la kòmanse ak $180, epi li bay $2,500 depo ak $2,105 depans planifye.",
          "Kalkil: rès peryòd la se $395 epi resous fen mwa estime yo se $575.",
          "Rezilta dat: sekans lan rive −$720 apre lwaye premye jou a ak −$65 apre gadri douzyèm jou a.",
          "Sipozisyon: depo yo rive nan dat yo make epi lis depans yo konplè.",
          "Limit: pwosesis kont reyèl, obligasyon ki manke ak kondisyon peman lokal yo pa etabli.",
        ],
        conclusion: "Total peryòd la pozitif, men dat ki nan ka a kreye mank bonè ki bezwen verifikasyon ak plis planifikasyon.",
      }],
      exercise: "Ekri yon konklizyon kat fraz pou ka a: yon fraz pou enfòmasyon, sipozisyon, kalkil ak limit. Site de dosye presi ki ta ka diminye ensètitid la.",
      references: [toolkit, spendingTracker, cashFlowBudget, moneySmart],
    },
  ] as LessonPages,
  [
    {
      type: "multiple-choice",
      prompt: "Ki chif ki se balans kòmansman ka imajinè a?",
      options: ["$180", "$395", "$575", "$2,105"],
      answer: "$180",
      explanation: "Ka a bay balans kòmansman $180. $395 se rès peryòd la epi $575 se montan estime nan fen mwa dapre sipozisyon yo.",
    },
    {
      type: "multiple-choice",
      prompt: "Kijan analiz la dwe trete estimasyon manje imajinè $420 la?",
      options: [
        "Kòm yon estimasyon pou konpare ak prèv reyèl",
        "Kòm yon montan garanti pou chak mwa",
        "Kòm revni paske li parèt nan bidjè a",
        "Kòm depans anyèl ki deja ekonomize",
      ],
      answer: "Kòm yon estimasyon pou konpare ak prèv reyèl",
      explanation: "Ka a make manje kòm varyab; revize depans reyèl ak dosye yo olye w sipoze estimasyon an ap repete egzakteman.",
    },
    {
      type: "number",
      prompt: "De depo nèt imajinè yo se $1,250 chak. Ki total la?",
      answer: 2500,
      explanation: "$1,250 + $1,250 = $2,500 depo yo espere pou mwa ka a.",
    },
    {
      type: "number",
      prompt: "Depo yo totalize $2,500 epi depans planifye yo $2,105. Ki rès peryòd la?",
      answer: 395,
      explanation: "$2,500 − $2,105 = $395 anvan yo ajoute balans kòmansman $180 la.",
    },
    {
      type: "number",
      prompt: "Ki montan fen mwa estime a lè w ajoute balans kòmansman $180 la ak rès peryòd $395 la?",
      answer: 575,
      explanation: "$180 + $395 = $575, si done ak dat ka a respekte sipozisyon yo.",
    },
    {
      type: "number",
      prompt: "Apre yo peye lwaye $900 la ak balans kòmansman $180 la premye jou a, ki balans k ap kouri?",
      answer: -720,
      explanation: "$180 − $900 = −$720 nan kalkil senplifye pa dat la; sa se rezilta senaryo a, se pa deklarasyon sou pwosesis bank reyèl.",
    },
    {
      type: "true-false",
      prompt: "Montan fen mwa estime $575 la pwouve tout bòdwo ka peye nan dat yo dwe a.",
      answer: false,
      explanation: "Sekans pa dat la bay balans negatif anvan depo yo; total fen mwa pou kont li pa pwouve peman alè posib.",
    },
    {
      type: "multiple-choice",
      prompt: "Kisa alokasyon chak mwa $20 pou frè anyèl imajinè $240 la reprezante?",
      options: [
        "Yon kontribisyon mwayèn pou planifikasyon, se pa prèv rezèv la egziste",
        "Yon frè konfime ki dwe peye chak mwa",
        "Yon balans kont garanti",
        "Yon rediksyon nan frè anyèl la",
      ],
      answer: "Yon kontribisyon mwayèn pou planifikasyon, se pa prèv rezèv la egziste",
      explanation: "$240 divize pa 12 bay $20, men yo dwe verifye bòdwo a, dat li ak montan ki kenbe toutbon apa.",
    },
    {
      type: "short-answer",
      prompt: "Bay yon dosye ki ta ka ede verifye yon depo kay la espere epi di sa li pa garanti.",
      answer: "Yon fich pey ka soutni montan nèt la; li pa garanti dat oswa montan pwochen depo a.",
      explanation: "Prèv gen limit ak dat. Yon dosye sou peman pase oswa pwograme pa elimine ensètitid nan lavni.",
    },
    {
      type: "multiple-choice",
      prompt: "Ki konklizyon ki dekri ka imajinè a pi byen?",
      options: [
        "Total peryòd la pozitif, men sekans pa dat la montre mank bonè ki bezwen verifikasyon",
        "Kay la garanti li pral peye frè dekouvè",
        "$575 fen mwa a disponib anvan premye depo a",
        "Egzanp lan pwouve tout kay bezwen menm rezèv la",
      ],
      answer: "Total peryòd la pozitif, men sekans pa dat la montre mank bonè ki bezwen verifikasyon",
      explanation: "Kalkil yo bay yon montan fen mwa estime ki pozitif ak balans tanporè negatif; rezilta reyèl depann de prèv ak kondisyon kont lan.",
    },
  ],
);
