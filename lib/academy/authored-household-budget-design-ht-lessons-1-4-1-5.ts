import type { LessonPage, LessonQuestion } from "./lessons.ts";

const references = {
  cfpbToolkit: {
    id: "cfpb-your-money-your-goals-toolkit",
    title: "Your Money, Your Goals toolkit",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://www.consumerfinance.gov/consumer-tools/educator-tools/your-money-your-goals/toolkit/",
    accessedAt: "2026-12-10",
  },
  cfpbCashFlowBudget: {
    id: "cfpb-creating-cash-flow-budget",
    title: "Creating a cash flow budget",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_cash_flow_budget_tool_2018-11_ADA.pdf",
    accessedAt: "2026-12-10",
  },
  cfpbBillCalendar: {
    id: "cfpb-bill-calendar",
    title: "Bill calendar",
    publisher: "Consumer Financial Protection Bureau",
    url: "https://files.consumerfinance.gov/f/documents/cfpb_your-money-your-goals_bill_calendar_tool_2018-11_ADA.pdf",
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

const practicalExerciseLessonId = "household-budget-design-chapter-1-lesson-4";

const practicalExercisePages: LessonPage[] = [
  {
    id: "",
    title: "Mete defi koule lajan kach la",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Tradui yon ti senaryo kay nan yon egzèsis planifikasyon ki gen dat.",
      "Idantifye desizyon espesifik egzèsis la ta dwe ede elèv la pran.",
      "Sèvi ak done imajinè epi pwoteje enfòmasyon pèsonèl pandan pratike.",
    ],
    paragraphs: [
      "Egzèsis pratik sa a mande elèv la pou idantifye yon pwoblèm moman, san yo pa konfonn li ak total pou fen mwa a. Sèvi ak yon kay imajinè ki gen $250 disponib nan kòmansman mwa a. Kay la prevwa resevwa $1,100 nan jou 4 ak $950 nan jou 18, depi li se revni nèt. Lis depans yo se lwaye $850 nan jou 1, elektrisite $160 nan jou 6, makèt $350 pataje nan jou 8 ak 22, gadri $220 nan jou 15, peman dèt minimòm $90 nan jou 20, transpò $120 nan jou 22, ak sèvis telefòn $60 nan jou 25.",
      "Desizyon pou aprann nan se pa “Ki depans ki move?” Men se: “Èske plan sa a gen ase lajan nan chak dat limit dapre sipozisyon yo, epi ki enfòmasyon oswa ki opsyon pou verifye?” Apwòch sa a kenbe analiz la objektif epi evite jijman. Yon bidjè ka gen yon total pozitif men li ka toujou gen yon mank pou yon kout peryòd; yon kalandriye ka sanble mache men kite kèk depans. Elèv la dwe montre aritmetik la ak sa aritmetik la pa ka etabli.",
      "Zouti CFPB Your Money, Your Goals la ofri fason pou swiv revni ak bòdwo, epi pou kreye yon bidjè koule lajan kach. Pou aktivite sa a, sèvi ak menm separasyon pratik la: ekri chak montan, dat ak nivo prèv la anvan kalkil la. Trete montan senaryo yo kòm done imajinè pwofesè a bay, se pa pri tipik. Nan yon ka reyèl, yon fich peman, yon bòdwo aktyèl ak yon kalandriye bòdwo ta ka soutni diferan pati nan plan an, men yo toujou ta kite ensètitid sou peryòd apre a oswa moman yo poste yon tranzaksyon.",
      "Fikse limit la anvan ou kòmanse. Egzèsis la kouvri yon mwa epi li itilize sèlman lajan kòmansman, depo ak depans yo lis yo. Li pa mete frè, taks anplis chak figi nèt yo bay, lòt obligasyon kay, blokaj kont oswa règ lokal espesifik. Elèv la pa dwe an silans ajoute yon dekouvè, yon kat kredi oswa yon revni ki poko verifye pou fè sekans lan sanble balanse. Si yo pale sou yon opsyon konsa, make l apa epi verifye kondisyon, pri ak risk li anvan yo trete l tankou lajan ki disponib.",
      "Sèvi ak valè sou papye oswa yon fich travay nan klas; pa mande elèv yo revele pwòp revni, dèt, balans kont oswa aranjman fanmi yo. Si yon elèv vle konekte egzanp lan ak yon pwoblèm pèsonèl, kite l chwazi sa pou l pataje epi pa rasanble modpas oswa idantifyan. Yon egzèsis an klas pa ka di si yon moun kalifye pou yon avantaj, si yon founisè dwe chanje yon dat limit, oswa ki konsekans legal la. Objektif la se pratike yon metòd repetitif epi prepare kesyon pi bon pou sous lokal ki serye oswa sipò ki kalifye.",
    ],
    definitions: [
      { term: "Defi koule lajan kach", explanation: "Yon egzèsis ki gen dat pou teste si lajan moun prevwa disponib la kouvri itilizasyon yo planifye lè chak bagay fèt." },
      { term: "Kesyon desizyon", explanation: "Kesyon pratik espesifik yon analiz vle reponn, epi ki fèt anvan kalkil yo." },
      { term: "Limit", explanation: "Peryòd la, done yo ak sa yo eskli ki defini sa yon kalkil bidjè fè ak sa li pa fè." },
    ],
    tables: [{
      title: "Done pratik imajinè",
      headers: ["Dat", "Evènman", "Montan"],
      rows: [
        ["Kòmansman", "Lajan kòmansman ki disponib", "$250"],
        ["Jou 1", "Lwaye dwe", "−$850"],
        ["Jou 4", "Depo revni nèt", "+$1,100"],
        ["Jou 6", "Elektrisite dwe", "−$160"],
        ["Jou 8 ak 22", "Makèt, pataje egalman", "−$175 chak"],
        ["Jou 15", "Gadri dwe", "−$220"],
        ["Jou 18", "Depo revni nèt", "+$950"],
        ["Jou 20, 22, 25", "Dèt, transpò, telefòn", "−$90, −$120, −$60"],
      ],
    }],
    exercise: "Anvan ou kalkile, ekri kesyon desizyon an, dat yo kouvri yo, montan kòmansman an, evènman revni yo, depans yo lis yo, ak twa bagay senaryo a pa etabli.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Bati baz la epi verifye aritmetik la",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Kalkile total lajan k ap antre ak depans yo planifye nan senaryo a.",
      "Konstwi yon balans k ap mache nan lòd dat apati montan kòmansman an.",
      "Verifye depans pataje ak repete yo konte yon sèl fwa.",
    ],
    paragraphs: [
      "Kòmanse ak total pou tout peryòd la. De depo yo egal $1,100 plis $950, oswa $2,050. Depans planifye yo total $1,850: lwaye $850, elektrisite $160, makèt $350, gadri $220, peman dèt minimòm $90, transpò $120 ak telefòn $60. Lè w retire depans yo nan revni a, gen yon rès pozitif $200 pou peryòd la. Ajoute $250 kòmansman an pou estime $450 nan fen mwa a sèlman si tout done yo lis yo konplè epi chak dat ak montan kenbe. Rezilta sa a poko montre si lajan an disponib lè lwaye oswa gadri dwe peye.",
      "Kounye a kalkile nan lòd dat yo. Kòmanse ak $250. Nan jou 1, retire $850 lwaye epi ou rive negatif $600. Ajoute $1,100 nan jou 4 pou ou rive $500. Retire $160 elektrisite nan jou 6 pou ou rive $340. Retire premye alokasyon makèt $175 nan jou 8 pou ou rive $165. Retire $220 gadri nan jou 15 pou ou rive negatif $55. Dezyèm depo $950 nan jou 18 pote balans lan a $895; lòt depans yo mennen sekans lan nan menm figi $450 pou fen mwa a.",
      "Baz la gen de pwen negatif: imedyatman apre lwaye nan jou 1 ak apre gadri nan jou 15. Kantite ki pi ba a se negatif $600 apre lwaye, pa paske kalkil mansyèl la pa bon, men paske moman ak balans kòmansman an pa kowòdone. Nan yon kont reyèl, yon figi negatif nan modèl la pa pwouve yon tranzaksyon ta apwouve, rejte oswa peye yon frè. Egzèsis la espre kite pwosesis ak kondisyon kont yo deyò. Elèv la dwe make li kòm yon mank prevwa, epi jwenn prèv ki nesesè anvan li dekri yon rezilta reyèl.",
      "Rekonsilye depans yo anvan ou tire yon konklizyon. Makèt yo se $350 paske yo mete $175 nan tou de antre yo; pa retire $350 epi apre sa retire tou de antre $175 yo ankò. Montan dèt la se minimòm yo di a sèlman, se pa nesesèman tout balans la oswa pri a pou prete lajan. De depo yo se montan revni nèt ka a bay, kidonk pa ajoute salè brit sou tèt yo. Depo nan ekonomi oswa kont entèn yo ta bezwen yon règ limit klè pou anpeche yo konte menm lajan an kòm yon depans ak tankou yon kantite lajan ki rete disponib.",
      "Resous CFPB sou bidjè koule lajan kach la bay yon fason ki òganize pou reflechi sou montan ak dat, men moun ki ranpli fich la responsab pou verifye done yo. Yon kalkil ta dwe repwodiktib pou yon lòt moun: montre montan kòmansman an, chak adisyon ak soustraksyon ki gen dat, ak balans final la. Si yon elèv jwenn yon lòt rezilta, konpare lòd tranzaksyon yo epi verifye si yon atik manke oswa konte de fwa. Verifye chak etap sa a pi itil pase chanje chif yo jiskaske rezilta a sanble pi atiran.",
    ],
    formulas: [{
      expression: "Balans k ap mache nan yon dat = balans anvan an + lajan k ap antre ki gen dat − lajan k ap soti ki gen dat",
      explanation: "Aplike chak evènman yon sèl fwa nan lòd kwonolojik epi make sipozisyon yo lè plizyè evènman genyen menm dat.",
      variables: [
        { symbol: "balans anvan", meaning: "Montan ki rete just anvan evènman ki gen dat la." },
        { symbol: "lajan k ap antre ki gen dat", meaning: "Lajan yo sipoze vin disponib nan dat sa a." },
        { symbol: "lajan k ap soti ki gen dat", meaning: "Peman oswa alokasyon yo mete sou dat sa a." },
      ],
      workedCalculation: "Kòmanse $250; lwaye jou 1 −$850 bay −$600; depo jou 4 +$1,100 bay $500.",
    }],
    tables: [{
      title: "Total baz yo",
      headers: ["Kalkil", "Rezilta"],
      rows: [
        ["Depo: $1,100 + $950", "$2,050"],
        ["Depans: $850 + $160 + $350 + $220 + $90 + $120 + $60", "$1,850"],
        ["Rès peryòd: $2,050 − $1,850", "$200"],
        ["Montan final estime: $250 + $200", "$450"],
        ["Pi ba balans ki gen dat nan baz la", "−$600 apre lwaye jou 1"],
      ],
    }],
    exercise: "Kalkile balans k ap mache a jiska jou 15. Montre chak etap epi sèkle kantite ki pi ba a; apre sa, verifye montan fen mwa a ak sekans ki gen dat la ak fòmil total peryòd la.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Konpare senaryo san sipoze yon solisyon",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Mode yon chanjman nan lajan kòmansman oswa moman yon depo.",
      "Fè diferans ant rezilta yon senaryo ak yon rezilta ki pwomèt oswa ki prevwa.",
      "Konpare opsyon yo pa montan, dat, prèv ak konsekans posib.",
    ],
    paragraphs: [
      "Yon senaryo chanje yon done yo bay pandan li kite rès ka a vizib. Premye tès: ajoute $600 disponib nan kòmansman. Montan kòmansman an vin $850; apre lwaye $850 nan jou 1, balans lan vin zewo olye pou l negatif $600. Rès evènman baz yo rete ki pa negatif, epi estimasyon fen mwa a vin $1,050. Sa se aritmetik, se pa yon rekòmandasyon pou yon kay kenbe egzakteman $600, ni prèv montan an disponib. Li montre mank premye a sijè a kijan lajan kòmansman an.",
      "Apre sa teste yon lòt ka: premye depo $1,100 la rive nan jou 8 olye pou l rive jou 4. Apre lwaye ak elektrisite, sekans lan se $250 − $850 − $160, oswa negatif $760, anvan depo a rive. Si depo a rive epi premye $175 makèt la peye nan jou 8, rezilta k ap mache a vin $165. Peman gadri a toujou mete negatif $55 anvan dezyèm depo a. Senaryo reta a fè pi ba balans lan pi grav, menm si menm total revni a fini rive.",
      "Konpare senaryo yo ak menm mezi: pi ba balans ki gen dat, montan final, sipozisyon ki chanje ak depans ki poko rezoud. Senaryo lajan kòmansman ak senaryo depo anreta pa prevwa ki evènman ap rive. Si de evènman ka fèt ansanm, teste ka konbine a apa olye ou sipoze efè yo anile youn lòt. Yon bon tès estrès se yon ka posib yo dekri klè; se pa yon ka yo chwazi sèlman paske li bay yon repons fasil. Elèv la dwe mande tou si lajan yo sipoze yo ta vrèman disponib apre lòt obligasyon.",
      "Trete ajisteman posib yo kòm kesyon pou verifye. Èske yo ka akòde pou chanje yon dat limit? Èske orè depo a aktyèl? Èske gen yon fason san risk pou ajiste moman yon acha fleksib? Èske yon rezèv disponib san li pa mete yon lòt bòdwo esansyèl an danje? Yon founisè ka bay yon aranjman oswa li ka pa, epi yon demann pou chanje dat ka gen kondisyon. Prete lajan ka kreye frè oswa obligasyon pou remèt li, epi li pa menm ak revni. Egzèsis la pa di elèv la ki pwodui pou chwazi, ni li pa pwomèt yon opsyon ap rezoud mank la.",
      "Zouti CFPB la gen resous pou swiv revni, bòdwo ak koule lajan kach, epi sa ka ede òganize prèv dèyè opsyon sa yo. Sèvi ak yon sous ki mache ak kesyon an: yon orè peman aktyèl pou dat depo, yon bòdwo pou montan limit la, ak kondisyon alekri founisè a pou yon akò. Si règ ki enpòtan an konsène avantaj, dèt, lojman oswa dwa konsomatè, kontakte otorite lokal aktyèl yo oswa yon konseye ki kalifye. Pa trete yon fich edikasyon Etazini kòm yon deklarasyon sou règleman nan yon lòt jiridiksyon.",
    ],
    examples: [{
      title: "Konpare chanjman youn pa youn",
      illustrative: true,
      steps: [
        "Baz: lajan kòmansman $250; pi ba balans −$600 apre lwaye; fen mwa estime $450.",
        "Senaryo lajan kòmansman: ajoute $600; balans jou 1 apre lwaye vin zewo epi fen mwa estime vin $1,050.",
        "Senaryo depo anreta: deplase premye depo $1,100 nan jou 8 olye pou jou 4; pi ba balans vin −$760 apre elektrisite jou 6.",
        "Kenbe tout lòt done yo fiks epi make chak chanjman kòm yon senaryo, pa kòm yon prediksyon.",
      ],
      conclusion: "Yon senaryo izole sansiblite; li pa etabli ke lajan oswa aranjman ki chanje yo ap fèt.",
    }],
    exercise: "Konpare baz la ak swa senaryo lajan kòmansman $600 anplis oswa senaryo depo anreta a. Rapòte pi ba balans lan, estimasyon final la, sipozisyon ki chanje ak yon dosye ki ta ka verifye l.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Konstwi yon fich pratik pou aksyon",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Konvèti yon mank kalkile an yon ti lis pwochen etap yo ka verifye.",
      "Separe kesyon moman imedya ak kesyon pri pou yon peryòd pi long.",
      "Dokimante ensètitid, responsab ak dat revizyon pou chak aksyon yo pwopoze.",
    ],
    paragraphs: [
      "Yon fich aksyon pa yon lis lòd pou kay la; se yon dosye kesyon ak desizyon. Pou chak mank, note dat la, montan an, prèv la ak sa ki dwe konfime. Nan baz la, premye mank la konekte ak lwaye $850 ki dwe nan jou 1 ak $250 nan kòmansman. Dezyèm lan rive lè gadri dwe nan jou 15 apre premye depo ak lòt depans yo. Sa se diferan moman. Yon ajisteman nan fen mwa la ka pa adrese tou de yo si li rive apre premye dat limit la.",
      "Gwoupe pwochen etap yo selon done yo adrese. Pou verifye lajan ki disponib, tcheke balans kòmansman an ak nenpòt tranzaksyon k ap tann. Pou verifye revni, tcheke montan revni nèt ak moman peman an ta dwe poste. Pou verifye yon bòdwo, konsilte avi aktyèl la ak dat limit li. Pou gade si moman an ka chanje, mande founisè a ki opsyon li genyen epi jwenn kondisyon yo anvan ou konte sou yo. Pou revize yon estimasyon fleksib, konpare l ak dosye resan epi konsidere bezwen ak limit kay la. Fich la pa dwe rele yon opsyon “disponib” jiskaske li pa verifye.",
      "Bay chak aksyon yon responsab ak yon dat revizyon sèlman lè sa apwopriye epi san danje. Yon kay ka chwazi revize kalandriye koule lajan kach li chak semèn, oswa pi bonè si revni oswa yon dat limit chanje. Pa mande yon sèl moun revele enfòmasyon prive devan tout klas la oswa yon lòt kay. Si diskisyon an enplike fòse, menas oswa danje pou sekirite pèsonèl, sispann egzèsis an nan klas epi dirije moun nan nan yon sipò prive ki kalifye. Yon fich finans pa ka regle abi, ni garanti pwoteksyon.",
      "Kenbe yon ajisteman apa de yon rezilta. “Mande si dat limit la ka deplase” se yon kesyon; “dat limit la chanje” se yon rezilta konfime sèlman apre founisè a dakò. “Mete $600 sou kote” se yon senaryo posib; se pa prèv kay la gen $600 disponib kounye a. “Redui yon depans” bezwen yon montan espesifik ak yon tès sou konsekans reyalis la, pa yon konsèy vag pou pase mwens lajan. Diferans sa a evite yon plan vin twò optimis gras ak chanjman yo poko verifye.",
      "Apre nouvo prèv rive, mete fich la ajou epi rekalkile chak dat ki afekte, pa sèlman total fen mwa a. Si depo a konfime li ap rive twa jou pi ta, pwen ki pi ba nan jou 6 la chanje; si dat gadri a chanje, sekans mitan mwa a chanje. Kenbe ansyen sipozisyon yo pou kay la ka wè sa ki te chanje ak poukisa. Zouti CFPB bay èd pou bidjè ak swiv pou edikasyon, pandan y ap FDIC Money Smart ofri resous aprantisaj finansye; ni youn ni lòt pa ranplase règ lokal, akò founisè oswa konsèy pèsonèl yon pwofesyonèl.",
    ],
    tables: [{
      title: "Jaden fich aksyon",
      headers: ["Jaden", "Sa pou ekri", "Egzanp nan ka a"],
      rows: [
        ["Mank", "Dat ak montan kalkile", "Jou 1; prevwa −$600 apre lwaye"],
        ["Prèv", "Dosye ki ka verifye done a", "Avi lwaye aktyèl ak balans kont k ap ouvri"],
        ["Kesyon", "Sa ki bezwen verifye", "Èske dat depo a lis la aktyèl?"],
        ["Estati", "Poko verifye, verifye oswa pa disponib", "Pa make yon chanjman dat limit verifye anvan akò a"],
        ["Revizyon", "Lè pou mete kalkil la ajou", "Apre ou resevwa yon bòdwo oswa orè depo aktyèl"],
      ],
    }],
    examples: [{
      title: "Konvèti yon mank an kesyon",
      illustrative: true,
      steps: [
        "Done ka yo obsève: $250 disponib nan kòmansman; lwaye $850 lis pou jou 1.",
        "Rezilta kalkile: balans senp la apre lwaye se −$600.",
        "Prèv pou verifye: balans kòmansman reyèl la, tranzaksyon k ap tann, ak avi lwaye aktyèl la.",
        "Pwochen kesyon: ki lajan ki verifye oswa ki akò sou moman, si genyen, ki egziste anvan peman an?",
      ],
      conclusion: "Yon kesyon vin yon aksyon sèlman apre prèv ki enpòtan oswa akò a verifye.",
    }],
    exercise: "Ranpli yon liy fich pou chak balans negatif nan baz la. Pou chak, nonmen yon dosye pou verifye epi fòme pwochen etap la kòm yon kesyon yo ka verifye olye li se yon solisyon garanti.",
    references: [references.cfpbToolkit, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Prezante egzèsis la epi verifye rezònman an",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Prezante rezilta yon senaryo ak aritmetik ak sipozisyon yon lòt elèv ka verifye.",
      "Sèvi ak kòmantè pou jwenn bagay ki manke oswa erè nan lòd dat yo san fè elèv la wont.",
      "Idantifye sa egzèsis la pa ka etabli sou yon kay reyèl.",
    ],
    paragraphs: [
      "Yon prezantasyon klè ta dwe rantre sou yon paj epi kite yon dezyèm moun repwodui rezilta prensipal la. Mete peryòd planifikasyon an, balans kòmansman an, revni ak depans ki gen dat, total peryòd la, pi ba balans k ap mache a, ak estimasyon montan final la. Ajoute yon senaryo epi lis egzakteman ki done ki te chanje. Pou baz imajinè a, yon rapò kout ta di lajan k ap antre yo lis yo total $2,050 ak depans yo total $1,850, sa kite $200 anvan $250 nan kòmansman. Estimasyon final la se $450, men balans k ap mache a rive negatif $600 apre lwaye nan jou 1.",
      "Revizyon kout zanmi ta dwe verifye metòd la, se pa jij moun nan. Mande si chak evènman parèt yon sèl fwa, si revni a se revni nèt, si $175 makèt yo sanble bay $350, epi si montan kòmansman an aplike anvan premye bòdwo a. Si de peman gen menm dat, make lòd yo sipoze a oswa kalkile yon seri si lòd la pa konnen. Yon koreksyon ta dwe idantifye liy ak aritmetik ki te chanje. Evite kòmantè tankou “ou ta dwe konnen”; erè bidjè souvan soti nan dosye ki pa konplè oswa sipozisyon, se pa nan yon defo karaktè.",
      "Yon konklizyon itil montre sa yo konnen, sa ki rete sipoze, sa modèl la kalkile ak ki prèv ki manke. Nan ka a, dat ak valè yo bay yo pwodwi balans entèmedyè negatif anba sekans senp la. Egzèsis la pa etabli moman tranzaksyon reyèl la poste, si yon dekouvè apwouve, frè kont, lòt obligasyon, fleksibilite founisè oswa lwa lokal. Kidonk li pa ka di sa yon kay reyèl ap viv oswa ki ajisteman pèsonèl ki pi bon. Yon elèv responsab fè limit sa yo parèt olye li transfòme yon kalkil imajinè an konsèy.",
      "Reaksyon kapab verifye tou si pwochen etap pwopoze a koresponn ak mank la. Yon sipli nan fen mwa pa rezoud moman jou 1 a sof si lajan antre oswa obligasyon an chanje anvan. Yo dwe verifye yon chanjman dat limit posib anvan yo antre l kòm yon reyalite. Yon kontribisyon rezèv ede sèlman si yo ka akimile l epi sèvi ak l san li pa kreye yon mank ki pi grav yon lòt kote. Si plan an toujou montre yon mank apre verifye, pwochen travay la ka konsilte yon èd lokal ki kalifye, pa envante yon sous revni oswa kite yon depans esansyèl deyò.",
      "Materyèl CFPB ak FDIC yo siten nan leson sa a se resous edikasyon Etazini. Elèv nan lòt peyi ka toujou pratike metòd aritmetik ak dokimantasyon an, men yo dwe ranplase sipozisyon jiridiksyon yo ak enfòmasyon lokal ki serye. Objektif aktivite a se kite elèv la ak yon fich ki transparan, yon ti lis prèv pou jwenn, ak yon deskripsyon rezonab ensètitid la. Yon bon repons pa bezwen pwodwi yon bidjè ki san defo. Li dwe fè limit yo vizib epi sipòte yon pwochen konvèsasyon ki pi sekirize ak ki gen plis enfòmasyon.",
    ],
    examples: [{
      title: "Lis verifye yon revizyon parèl",
      illustrative: true,
      steps: [
        "Èske yon lòt elèv ka repwodui total peryòd yo apati done yo lis yo?",
        "Èske sekans dat la mete chak depo ak depans yon sèl fwa?",
        "Èske estimasyon ak chanjman posib yo poko verifye make klèman?",
        "Èske konklizyon an fè diferans ant montan fen mwa ak pi ba balans k ap mache a?",
        "Èske elèv la eksplike sa egzèsis imajinè a pa ka etabli?",
      ],
      conclusion: "Revizyon an verifye prèv ak rezònman, se pa valè kay la oswa karaktè elèv la.",
    }],
    exercise: "Prezante baz la ak yon senaryo nan yon rapò kout. Mande yon parèl verifye aritmetik la epi lis yon limit; revize rapò a san ajoute done ki pa soutni.",
    references: [references.cfpbToolkit, references.fdicMoneySmart],
  },
];

const practicalExerciseQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Ki kesyon desizyon prensipal nan defi koule lajan kach la?",
    options: [
      "Si lajan yo kouvri itilizasyon yo planifye nan dat limit yo dapre sipozisyon yo",
      "Ki moun nan kay la merite pase plis lajan",
      "Si yo ka elimine tout depans",
      "Si yo dwe konte limit yon kat kredi kòm revni",
    ],
    answer: "Si lajan yo kouvri itilizasyon yo planifye nan dat limit yo dapre sipozisyon yo",
    explanation: "Egzèsis la teste disponiblite ki gen dat epi mande ki done oswa opsyon pou verifye; li pa yon jijman sou moun.",
  },
  {
    type: "number",
    prompt: "Depo imajinè yo se $1,100 ak $950. Ki total revni yo prevwa pou peryòd la?",
    answer: 2050,
    explanation: "$1,100 + $950 = $2,050 nan depo revni nèt yo bay yo.",
  },
  {
    type: "number",
    prompt: "Depans imajinè yo lis yo total $1,850. Ki rès peryòd la apre $2,050 revni?",
    answer: 200,
    explanation: "$2,050 − $1,850 = $200 anvan yo ajoute balans kòmansman an.",
  },
  {
    type: "number",
    prompt: "Apre w retire lwaye $850 nan $250 disponib nan kòmansman nan jou 1, ki balans k ap mache a?",
    answer: -600,
    explanation: "$250 − $850 = −$600 nan sekans senp modèl la.",
  },
  {
    type: "true-false",
    prompt: "Yon montan $450 estime pou fen mwa a pwouve kay la gen lajan pou lwaye jou 1.",
    answer: false,
    explanation: "Sekans dat la rive negatif $600 apre lwaye; yon rès ki rive pita pa deplase revni pita a tounen nan tan.",
  },
  {
    type: "multiple-choice",
    prompt: "Kisa ki rive nan senaryo ki ajoute $600 nan lajan kòmansman an?",
    options: [
      "Balans lwaye jou 1 la vin zewo anba sipozisyon yo pa chanje",
      "Revni kay la ogmante $600 pou tout tan",
      "Dat bòdwo yo otomatikman chanje",
      "Senaryo a pwouve kay la genyen montan sa a",
    ],
    answer: "Balans lwaye jou 1 la vin zewo anba sipozisyon yo pa chanje",
    explanation: "Lajan kòmansman an vin $850, epi lwaye $850 kite zewo; sa se yon kalkil ipotetik, se pa prèv lajan an egziste.",
  },
  {
    type: "multiple-choice",
    prompt: "Si premye depo $1,100 la deplase soti jou 4 pou rive jou 8, ki pi ba balans ki gen dat anvan li rive?",
    options: ["−$760 apre elektrisite jou 6", "−$600 apre lwaye jou 1", "$165 apre makèt", "$450 nan fen mwa"],
    answer: "−$760 apre elektrisite jou 6",
    explanation: "$250 − $850 − $160 = −$760 anvan depo ki anreta a.",
  },
  {
    type: "short-answer",
    prompt: "Nonmen yon dosye ki ka verifye yon dat limit epi eksplike poukisa li enpòtan.",
    answer: "Yon bòdwo resan oswa avi lwaye ka verifye dat limit la; dat la detèmine ki lè balans k ap mache a dwe kouvri peman an.",
    explanation: "Yon kalkil koule lajan kach ki gen dat depann de ki lè obligasyon yo fèt toutbon, se pa sèlman total mansyèl yo.",
  },
  {
    type: "true-false",
    prompt: "Yo dwe antre yon akò founisè posib kòm konfime anvan founisè a dakò.",
    answer: false,
    explanation: "Yon chanjman yo pwopoze se sèlman yon kesyon oswa yon senaryo jiskaske founisè a konfime kondisyon yo.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki se pi bon fason pou revize yon fich travay yon elèv?",
    options: [
      "Verifye aritmetik, dat, sipozisyon ak limit yo san fè elèv la wont",
      "Klasifye chwa kay la kòm responsab oswa irèsponsab",
      "Ajoute revni ki poko verifye pou fè balans final la pozitif",
      "Pa konsidere lòd tranzaksyon yo lè gen dat",
    ],
    answer: "Verifye aritmetik, dat, sipozisyon ak limit yo san fè elèv la wont",
    explanation: "Revizyon an dwe fè kalkil la repwodiktib epi montre ensètitid la; li pa dwe jij moun nan oswa envante done.",
  },
];

export const authoredHouseholdBudgetPracticalExerciseHtLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: practicalExerciseLessonId,
  language: "ht" as const,
  pages: practicalExercisePages.map((page, index) => ({
    ...page,
    id: `${practicalExerciseLessonId}-authored-page-${index + 1}-ht`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: practicalExerciseQuestions.map((question, index) => ({
    ...question,
    id: `${practicalExerciseLessonId}-authored-ht-q${index + 1}`,
  })),
};

const knowledgeCheckLessonId = "household-budget-design-chapter-1-lesson-5";

const knowledgeCheckPages: LessonPage[] = [
  {
    id: "",
    title: "Li ka kay ki entegre a",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Idantifye prèv, sipozisyon ak limit nan yon ka bidjè ki entegre.",
      "Sèvi ak yon sèl seri done imajinè toujou menm jan nan total ak dat yo.",
      "Fè diferans ant yon senaryo evalyasyon ak yon gid pou yon kay reyèl.",
    ],
    paragraphs: [
      "Dènye leson nan chapit sa a se yon tès konesans ki entegre. Li ka a anvan ou kalkile: yon kay imajinè kòmanse mwa a ak $420 disponib epi prevwa resevwa $1,450 nan depo revni nèt jou 8 ak $1,250 nan jou 22. Depans yo lis yo se lwaye $1,050 nan jou 1, manje $500 pataje $250 nan jou 5 ak 19, transpò $180 pataje $90 nan jou 7 ak 21, sèvis piblik $180 nan jou 10, gadri $300 nan jou 15, peman dèt minimòm $140 nan jou 25, yon kontribisyon rezèv pou depans anyèl $40 nan jou 25, ak yon kontribisyon pou yon objektif $100 nan jou 28.",
      "Trete chif yo kòm reyalite yo bay nan yon egzèsis imajinè, se pa pri tipik oswa konsèy. Leson an pa etabli si depans yo konplè, si depo yo ap rive, si kay la gen yon lòt kont, oswa ki lwa lokal ak kondisyon founisè ki aplike. Li mande elèv la montre kalkil la sou baz sipozisyon klè epi idantifye ki prèv ta ka chanje l. Si yon nimewo sanble dwòl, pa ranplase l an silans. Ekri enkyetid la, fini ka yo di a, epi eksplike ki konklizyon depann de valè konteste a.",
      "Zouti CFPB Your Money, Your Goals la òganize resous edikasyon pou swiv revni, depans, bòdwo, koule lajan kach, ekonomi ak objektif. Ka sa a konbine pwen de vi sa yo: li gen montan, dat, depans varyab, planifikasyon depans peryodik ak yon objektif chwazi. Pwogram FDIC Money Smart bay tou resous pou aprann jesyon lajan. Sous sa yo ede yon metòd edikasyon; yo pa sètifye valè imajinè yo, pa pwomèt yon rezilta, epi yo pa ranplase konsèy finansye, taks, avantaj oswa legal lokal.",
      "Anvan ou kòmanse, make peryòd planifikasyon an epi si chak montan se yon antre lajan, yon peman obligatwa, yon estimasyon varyab oswa yon alokasyon volontè. De depo yo dwe trete kòm montan revni nèt. Manje ak transpò pataje sou dat yo. Kontribisyon rezèv $40 pou depans anyèl ak objektif $100 yo se itilizasyon planifye pou egzèsis la, se pa prèv lajan an deja ekonomik. $420 kòmansman an konte yon sèl fwa. Si yon elèv trete ekonomi nan yon lòt kont yon lòt fason, li dwe eksplike limit kont lan epi aplike li ansanm.",
      "Pa sèvi ak deklarasyon pèsonèl, foto ekran kont, modpas oswa idantifyan pou fini tès konesans sa a. Si yon kay reyèl bezwen yon bidjè, li ka ranplase done imajinè yo ak dosye aktyèl an prive epi sèvi ak gid lokal yo fè konfyans. Evalyasyon an teste si elèv la ka li limit, klase done yo, kalkile total yo, swiv dat yo epi eksplike limit li. Li pa bay nòt sou valè kay la, ni detèmine si yon moun reyèl jere lajan kòrèkteman. Yon bon repons ka ladan ensètitid lè enfòmasyon yo bay yo pa jistifye sètitid.",
    ],
    definitions: [
      { term: "Fakt nan ka a", explanation: "Yon valè yo bay klèman nan senaryo imajinè a epi elèv la itilize kòm li se li pou egzèsis la." },
      { term: "Sipozisyon senaryo", explanation: "Yon kondisyon kalkil la trete kòm reyèl, tankou yon depo ki rive nan dat li bay la." },
      { term: "Limit kont", explanation: "Règ ki fè konnen ki balans oswa ki kont yo enkli kòm resous disponib nan yon kalkil presi." },
    ],
    tables: [{
      title: "Done ka entegre yo",
      headers: ["Atik", "Montan", "Dat oswa tretman"],
      rows: [
        ["Lajan kòmansman ki disponib", "$420", "Kòmansman mwa a"],
        ["Depo revni nèt", "$1,450 ak $1,250", "Jou 8 ak 22"],
        ["Lwaye, sèvis piblik, gadri, dèt", "$1,050, $180, $300, $140", "Jou 1, 10, 15 ak 25"],
        ["Manje ak transpò", "$500 ak $180", "Pataje sou de dat chak"],
        ["Rezèv depans anyèl ak objektif", "$40 ak $100", "Alokasyon planifye"],
      ],
    }],
    exercise: "Souliye reyalite ka yo, sèkle sipozisyon yo, epi lis twa bagay done yo pa etabli. Pa kòmanse lè ou ajoute yon nouvo sous lajan ki pa nan lis la.",
    references: [references.cfpbToolkit, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Kalkile plan peryòd la ak alokasyon yo",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Kalkile total lajan k ap antre ak itilizasyon yo planifye nan ka entegre a.",
      "Konsilye yon rès peryòd pozitif ak balans kòmansman an.",
      "Eksplike poukisa yon rezèv oswa objektif planifye pa otomatikman yon ekonomi verifye.",
    ],
    paragraphs: [
      "Premye, total de depo revni nèt yo: $1,450 plis $1,250 egal $2,700 pou mwa a. Apre sa, total itilizasyon yo lis yo: lwaye $1,050, manje $500, transpò $180, sèvis piblik $180, gadri $300, peman dèt minimòm $140, rezèv depans anyèl $40, ak kontribisyon objektif $100. Lè w ajoute chak atik yon sèl fwa, sa bay $2,490. Rès peryòd la ap soti nan revni a se $2,700 mwens $2,490, oswa $210. Total sa yo itilize tout done ka yo, ladan de alokasyon planifye yo; si yo kite youn oubyen lòt la, kesyon yo ap reponn an chanje.",
      "Ajoute $420 balans kòmansman nan $210 rès la pou jwenn yon estimasyon $630 nan fen mwa a. Aritmetik sa a sipoze tou de depo yo rive nan montan yo te bay yo, lis depans yo konplè, pa gen lòt tranzaksyon ki pa lis, epi chak alokasyon planifye trete kòm yon soti nan kont yo ap modelize a. Li se yon estimasyon nan ka imajinè a, se pa yon previzyon balans yon kont reyèl. Yo toujou dwe verifye sekans dat la paske lajan nan fen mwa a pa ka sèvi pou peye yon bòdwo ki vini pi bonè.",
      "Kontribisyon rezèv mansyèl $40 a gen yon valè planifikasyon $480 sou yon baz anyèl si moun nan fè menm kontribisyon an pandan douz peryòd epi li pa retire lajan. Miltiplikasyon sa a pa pwouve yon frè espesifik ap $480, kay la ap kontribye chak mwa, oswa yon kont rezèv apa genyen $480. Kontribisyon objektif $100 la tou se yon alokasyon yo vle fè, se pa prèv yo te fini objektif la. Separe montan plan ak balans ak peman yo obsève.",
      "Yon revizyon kategori ka anpeche konte de fwa. Manje se $500 nan total, e li deja pataje an $250 pou chak dat; pa ajoute $500 epi apre sa ajoute ankò de depans $250. Balans kòmansman an se yon resous nan kòmansman, se pa nouvo revni mansyèl. Si yon transfè ekonomi rete disponib epi li nan limit kont yo chwazi, eksplike si li se yon transfè entèn oswa yon lajan ki pa disponib. Sèvi ak yon sèl règ ki estab pou anpeche menm dòla a sanble yon depans ak yon lajan ki toujou disponib.",
      "Zouti CFPB la lis resous pou desizyon sou depans, swiv revni ak bòdwo, plan ekonomi ak bidjè koule lajan kach. Yon elèv ka sèvi ak estrikti sa a pou kenbe kategori yo ki ka verifye: montan sous la, dat la, klasifikasyon an ak si li se yon estimasyon oswa yon alokasyon planifye. Yon parèl ta dwe ka repwodui rezilta a. Si yon lòt elèv jwenn yon total diferan, konpare lis depans la liy pa liy epi idantifye sipozisyon espesifik ki diferan. Pa ajiste chif yo sèlman pou fè repons lan sanble pi konfòtab.",
    ],
    formulas: [{
      expression: "Resous estime nan fen mwa = lajan kòmansman disponib + lajan k ap antre nèt − itilizasyon yo planifye",
      explanation: "Kalkil total peryòd sa a pa montre si yo ka fè chak peman nan dat limit li.",
      variables: [
        { symbol: "lajan kòmansman disponib", meaning: "Balans ki enkli nan kòmansman peryòd la." },
        { symbol: "lajan k ap antre nèt", meaning: "Depo yo di ap disponib pandan peryòd la." },
        { symbol: "itilizasyon yo planifye", meaning: "Tout depans ak alokasyon yo lis yo, konte yon sèl fwa." },
      ],
      workedCalculation: "$420 + $2,700 − $2,490 = $630 estime nan fen mwa a dapre sipozisyon ka yo.",
    }],
    tables: [{
      title: "Konsilyasyon total peryòd la",
      headers: ["Kalkil", "Montan"],
      rows: [
        ["Depo: $1,450 + $1,250", "$2,700"],
        ["Tout itilizasyon planifye konte yon sèl fwa", "$2,490"],
        ["Rès peryòd: $2,700 − $2,490", "$210"],
        ["Fen estime: $420 + $210", "$630"],
      ],
    }],
    exercise: "Kalkile ankò tout itilizasyon yo planifye nan ka a. Montre rès peryòd la ak montan final estime a; apre sa eksplike poukisa kontribisyon rezèv $40 la pa prèv yon balans $480 nan yon kont.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Tcheke dat yo epi teste yon chanjman",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Jwenn pi ba balans k ap mache nan sekans ki gen dat ka a.",
      "Fè diferans ant yon rès peryòd pozitif ak likidite bonè nan mwa a.",
      "Teste yon done ki chanje san reprezante l kòm yon prediksyon.",
    ],
    paragraphs: [
      "Kòmanse sekans ki gen dat la ak $420. Lwaye $1,050 nan jou 1 fè balans lan desann negatif $630. Manje $250 nan jou 5 fè l desann negatif $880. Transpò $90 nan jou 7 fè l desann negatif $970. Premye depo $1,450 rive nan jou 8 epi monte balans lan $480. Sèvis piblik $180 nan jou 10 kite $300, epi gadri $300 nan jou 15 kite zewo. Balans entèmedyè sa yo diferan ak estimasyon $630 nan fen mwa a paske dezyèm depo a rive pita.",
      "Kontinye ka a: manje $250 nan jou 19 kite negatif $250; transpò $90 nan jou 21 kite negatif $340; depo $1,250 nan jou 22 pote $910. Peman dèt minimòm $140 ak kontribisyon rezèv $40 nan jou 25 kite $730. Kontribisyon objektif $100 nan jou 28 kite $630. Dapre lòd yo di a, pi ba balans modèl la se negatif $970 apre transpò jou 7. Lòd dat la se yon sipozisyon epi yo ta dwe make l si evènman yo pataje menm dat.",
      "Yon balans modèl negatif montre yon dezakò ant lajan kòmansman, dat ak itilizasyon yo lis yo. Li pa pwouve yon labank ap apwouve yon tranzaksyon, mande yon frè espesifik oswa poste evènman yo nan lòd modèl la itilize. Règ kont reyèl yo, blokaj, tranzaksyon k ap tann ak pwosesis peman yo deyò ka a. Zouti CFPB pou kalandriye bòdwo ak koule lajan kach ede òganize kesyon moman, men se sèlman dosye kont ak kondisyon aktyèl yo ka di sa ki ta fèt nan yon kont espesifik. Prezante kalkil la kòm yon senaryo, se pa kòm yon deklarasyon sou kont yon moun reyèl.",
      "Teste yon done ki chanje: bese depo jou 8 la $100 epi kenbe tout lòt valè yo fiks. Lajan k ap antre yo desann de $2,700 pou $2,600; itilizasyon planifye yo rete $2,490, kidonk rès peryòd la vin $110 epi estimasyon fen mwa a vin $530. Pi ba pwen jou 7 la rete negatif $970 paske li fèt anvan depo ki bese a. Apre premye depo a ak sèvis piblik jou 10, balans lan se $200; gadri jou 15 ap fè l desann negatif $100. Senaryo a montre tou de yon total ki chanje ak yon mank pita, pa sèlman yon nimewo rezime.",
      "Make chak senaryo klèman. Yon depo pi ba pa otomatikman yon previzyon, epi yon lòt dat limit pa yon akò ki konfime. Si yon elèv vle teste yon chanjman dat, kenbe baz orijinal la epi ekri ki prèv ta etabli nouvo dat la. Si plizyè sipozisyon chanje ansanm, idantifye chak youn pou rezilta a ka fasil pou eksplike. Yon bon tès estrès mande ki konklizyon li sansib a; isit la, yon depo pi ba chanje estimasyon final la, pandan lwaye bonè ak pwen jou 7 mande lajan anvan premye depo a.",
    ],
    examples: [{
      title: "Konparezon baz ak depo ki bese",
      illustrative: true,
      steps: [
        "Baz: total depo $2,700, itilizasyon planifye $2,490, estimasyon final $630.",
        "Balans k ap mache a rive −$970 apre transpò jou 7, anvan premye depo a.",
        "Ka depo bese: premye depo a $100 pi ba, kidonk lajan k ap antre se $2,600.",
        "Rès revize a se $110 ak estimasyon final la se $530; pi ba pwen jou 7 la pa chanje.",
        "Apre gadri jou 15, senaryo depo bese a rive −$100.",
      ],
      conclusion: "Total peryòd ak pi ba balans ki gen dat yo reponn yon fason diferan lè yon done chanje.",
    }],
    exercise: "Rekreye balans k ap mache a jiska jou 10. Apre sa bese depo jou 8 la $100 epi kalkile estimasyon final revize ak balans jou 15.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Evalye chwa yo ak prèv ak konpwomi",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Konpare posib repons pou yon mank modèl san sipoze yo disponib.",
      "Fè diferans ant yon ajisteman moman ak yon chanjman nan depans total oswa revni.",
      "Idantifye prèv ki nesesè anvan yo chanje plan baz la.",
    ],
    paragraphs: [
      "Ka a montre yon gwo mank bonè ak yon estimasyon pozitif nan fen mwa a. Pa so soti rezilta a pou yon sèl konsèy. Premye idantifye sa ki ka verifye: lajan kòmansman, montan ak dat lwaye, orè depo ak si lis depans yo konplè. Yon plan revize sèlman bon jan yo te verifye dosye dèyè l. Si yon montan pa bon, korije l ak prèv epi kalkile ankò. Si tout montan yo kòrèk, kay la toujou dwe konsidere opsyon ki adapte ak sitiyasyon li ak règ lokal.",
      "Opsyon posib yo touche diferan pati nan modèl la. Yon rezèv kòmansman ki konfime chanje balans kòmansman an; li pa chanje revni oswa total lwaye a. Yon akò sou dat limit chanje moman; li pa nesesèman redwi montan yo dwe. Yon pri pi ba chanje depans planifye yo, men kay la dwe gade si chanjman an posib ak sa li afekte. Yon revni adisyonèl chanje plan an sèlman lè montan li ak dat li byen soutni. Prete lajan kreye yon lòt obligasyon epi li ka enplike yon pri; li pa yon kategori revni òdinè.",
      "Konpare altènatif yo ak menm mezi: pi ba balans ki gen dat, estimasyon final, priyorite ki afekte, prèv ki mande ak ensètitid ki rete. Sipoze yon elèv pwopoze deplase dat lwaye jou 1 la. Li ta dwe sèlman modele kòm yon ipotèz jiskaske founisè a konfime kondisyon yo. Menm si li konfime, yo dwe rekalkile sekans tout mwa a pou wè si yon lòt peman vin an mank. Yon chanjman ki rezoud yon dat ka kreye yon pwoblèm pita, epi yon total ki bon pa pwouve plan revize a apwopriye.",
      "Zouti CFPB la bay resous pou mete bòdwo an priyorite ak amelyore koule lajan kach, men leson sa a pa transfòme resous sa yo an yon klasman universèl ni li pa pwomèt yon kreyansye oswa founisè ap bay yon akomodasyon. Chwa ka depann de responsablite kay, sekirite, kondisyon kontra, avantaj, kote ak aksè ak lòt altènatif. Elèv yo ta dwe dekri konsekans yo epi konpare opsyon reyalis san fè kay la wont. Si yon bidjè reyèl toujou pa posib, yon konseye finansye lokal ki kalifye oswa yon ajans piblik kapab eksplike resous ki disponib.",
      "Yon rekòmandasyon ki disipline se kondisyonèl ak limite: “Si dat depo a verifye kòm jou 8, sekans la toujou rive negatif $970 anvan depo a; jwenn enfòmasyon aktyèl sou lwaye ak kont lan epi konpare sèlman opsyon yo verifye.” Sa pi fò pase “deplase yon bòdwo” oswa “pase mwens lajan”, paske li nonmen kalkil ak diferans prèv yo san envante yon solisyon. Nan yon kontèks reyèl, pa pataje done finansye prive yon lòt moun oswa enskri l pou yon pwodui kòm yon pati egzèsis an klas.",
    ],
    tables: [{
      title: "Konpare posib repons",
      headers: ["Posib repons", "Sa li chanje", "Sa yo dwe verifye"],
      rows: [
        ["Konfime balans kòmansman an", "Montan resous kòmansman an", "Balans aktyèl aksesib ak aktivite k ap tann"],
        ["Mande sou yon opsyon dat limit", "Moman posib yon peman", "Akò founisè ak nenpòt kondisyon"],
        ["Revize yon estimasyon varyab", "Montan depans planifye posib", "Bòdwo resan, bezwen reyèl ak altènatif posib"],
        ["Teste yon senaryo depo", "Montan oswa dat yon antre lajan", "Enfòmasyon aktyèl sou peman; senaryo a rete ensèten"],
      ],
    }],
    examples: [{
      title: "Tcheke yon pwopozisyon chanjman dat",
      illustrative: true,
      steps: [
        "Yon elèv pwopoze mande si yo ka chanje dat lwaye jou 1 la.",
        "Ekri pwopozisyon an kòm poko verifye epi kenbe dat lwaye orijinal la nan baz la.",
        "Si yon founisè konfime yon nouvo dat ak kondisyon, kreye yon senaryo apa ak prèv sa a.",
        "Rekalkile chak balans ki gen dat pou verifye si chanjman an deplase oswa kreye yon mank.",
      ],
      conclusion: "Yon ajisteman posib pa yon solisyon disponib jiskaske kondisyon li yo verifye.",
    }],
    exercise:     "Chwazi de posib repons pou ka a. Pou chak, di ki done li chanje, ki dosye oswa akò li bezwen, epi si li afekte moman, pri total oswa tou de.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget],
  },
  {
    id: "",
    title: "Ekri konklizyon final ka a",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Rezime ka a ak reyalite, kalkil, rezilta ki gen dat ak limit.",
      "Sèvi ak kritè evalyasyon an pou verifye prèv ak aritmetik.",
      "Reflechi sou sa ka a anseye san konvèti l an konsèy pèsonèl.",
    ],
    paragraphs: [
      "Yon bon repons kout pou ka chapit sa a ka gen ladan rezon prensipal la. Di kay imajinè a kòmanse ak $420 epi li lis $2,700 nan depo ak $2,490 nan itilizasyon planifye. Rès peryòd la se $210 epi montan final estime a se $630 anba sipozisyon ka yo. Apre sa rapòte balans ki gen dat la rive negatif $970 apre transpò jou 7, anvan depo jou 8 la. Yon konklizyon ki di sèlman $630 final la kite pi enpòtan rezilta moman an deyò.",
      "Apre sa idantifye sipozisyon ak limit yo. Kalkil la sipoze tou de depo yo rive jan yo bay yo, tout depans yo enkli, dat ak montan yo kòrèk, epi pa gen tranzaksyon ki chanje sekans k ap mache a. Ka a pa etabli pwosesis kont reyèl, frè, fleksibilite founisè, obligasyon kay yo kite deyò oswa lwa lokal. Alokasyon rezèv $40 mansyèl la pa menm ak yon balans ekonomi ki verifye. Kontribisyon objektif $100 la tou se yon antre plan, se pa prèv objektif la fini atenn. Distenksyon sa yo kenbe konklizyon an nan limit sa prèv la sipòte.",
      "Sèvi ak yon kritè senp pou revize pwòp repons ou: Èske yo konte tout uit kategori depans yo yon sèl fwa? Èske lajan k ap antre yo total $2,700? Èske rès peryòd la egal $210? Èske sekans dat la idantifye pi ba balans anvan premye depo a? Èske senaryo depo ki bese a make kòm yon senaryo? Èske repons lan nonmen omwen yon sous oswa dosye pou verifye? Yon repons nimewo san sipozisyon li yo ka enkonplè menm si aritmetik la kòrèk; yon repons reflechi dwe fè metòd li repwodiktib.",
      "Refleksyon ta dwe konsantre sou modèl la, pa sou blame. Mande ki done ki gen plis efè sou konklizyon an, ki dosye ki ta pi itil apre sa, epi sa w apèsi total peryòd la kache. Yon elèv ka remake balans kòmansman ak dat lwaye a domine pi ba pwen bonè a, pandan yon depo ki vini pita afekte estimasyon final la. Rezilta sa a pa dikte chwa yon kay. Li ede ankadre yon konvèsasyon sou moman ak prèv. Si senaryo a sanble enkyetan, sispann aktivite a epi kenbe l imajinè olye fòse elèv yo revele sitiyasyon pèsonèl.",
      "Zouti CFPB ak paj FDIC Money Smart yo se sous edikasyon, se pa yon ranplasman pou revizyon yon pwofesyonèl oswa gid lokal aktyèl. ChatGPT ka ede òganize yon kesyon rechèch oswa eksplike yon kalkil, men li pa yon otorite prensipal epi yo dwe verifye sa li pwodui ak sous yo site yo. Chapit la sèlman konplè kòm yon egzèsis aprantisaj lè elèv la ka repwodui total yo, eksplike mank moman an epi di sa ki rete enkoni. Pa gen paj ki akademikman revize oswa pibliye sèlman paske yon brouyon asistans IA te pase yon tès kantite mo.",
    ],
    examples: [{
      title: "Modèl konklizyon final",
      illustrative: true,
      steps: [
        "Reyalite: lajan kòmansman se $420, depo yo se $2,700, ak itilizasyon planifye yo se $2,490.",
        "Kalkil: rès peryòd la se $210 ak fen mwa estime a se $630.",
        "Rezilta ki gen dat: modèl la rive −$970 apre transpò jou 7 anvan premye depo a.",
        "Sipozisyon: dat, montan ak konpletite depans yo lis yo trete jan yo di yo.",
        "Limit: kondisyon kont reyèl, obligasyon kite deyò ak akò founisè pa etabli.",
      ],
      conclusion: "Total peryòd la pozitif, men dat yo bay yo pwodwi yon gwo mank modèl bonè ki mande verifye.",
    }],
    exercise:     "Ekri yon konklizyon senk pati: reyalite, kalkil, pi ba balans ki gen dat, sipozisyon ak limit. Sèvi ak kritè a pou verifye l, epi nonmen yon prèv ki ta ka chanje analiz la.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const knowledgeCheckQuestions: Omit<LessonQuestion, "id">[] = [
  {
    type: "number",
    prompt: "Ki total de depo revni nèt yo nan ka imajinè a?",
    answer: 2700,
    explanation: "$1,450 + $1,250 = $2,700 pou mwa yo bay la.",
  },
  {
    type: "number",
    prompt: "Ki total uit itilizasyon planifye yo lis yo?",
    answer: 2490,
    explanation: "$1,050 + $500 + $180 + $180 + $300 + $140 + $40 + $100 = $2,490.",
  },
  {
    type: "number",
    prompt: "Ki rès peryòd la apre w retire $2,490 itilizasyon planifye nan $2,700 depo?",
    answer: 210,
    explanation: "$2,700 − $2,490 = $210 anvan yo ajoute balans kòmansman an.",
  },
  {
    type: "number",
    prompt: "Ki kantite estime pou fen mwa a apre w ajoute $420 kòmansman nan $210 rès la?",
    answer: 630,
    explanation: "$420 + $210 = $630 dapre sipozisyon ka yo.",
  },
  {
    type: "number",
    prompt: "Apre w retire lwaye $1,050 nan $420 kòmansman nan jou 1, ki balans k ap mache a?",
    answer: -630,
    explanation: "$420 − $1,050 = −$630 nan senaryo senp la.",
  },
  {
    type: "number",
    prompt: "Apre transpò jou 7 la, ki pi ba balans baz k ap mache a anvan premye depo a?",
    answer: -970,
    explanation: "Soti $420, retire lwaye $1,050, manje $250 ak transpò $90: $420 − $1,050 − $250 − $90 = −$970.",
  },
  {
    type: "number",
    prompt: "Si depo jou 8 la $100 pi ba, ki nouvo estimasyon pou fen mwa a?",
    answer: 530,
    explanation: "Total depo a desann $2,600; $420 + $2,600 − $2,490 = $530.",
  },
  {
    type: "number",
    prompt: "Si yo aloke $40 chak mwa pandan douz mwa san retire lajan, ki kantite yo planifye nan total?",
    answer: 480,
    explanation: "$40 × 12 = $480 yo planifye, avèk sipozisyon yo fè chak kontribisyon epi pa retire lajan; sa pa prèv yon balans reyèl.",
  },
  {
    type: "true-false",
    prompt: "Yon estimasyon pozitif $630 pou fen mwa a pwouve kay la ka kouvri lwaye jou 1.",
    answer: false,
    explanation: "Sekans ki gen dat la rive negatif $630 imedyatman apre lwaye jou 1, kidonk total pita a pa etabli disponiblite bonè.",
  },
  {
    type: "multiple-choice",
    prompt: "Ki konklizyon final ki pi byen soutni pa ka a?",
    options: [
      "Total peryòd la pozitif, men dat yo montre yon mank modèl bonè ki bezwen verifye",
      "Kay la garanti ap fè yon frè labank espesifik",
      "Rezèv $40 la se ekonomi ki deja verifye",
      "Ka a pwouve chak kay bezwen menm balans kòmansman",
    ],
    answer: "Total peryòd la pozitif, men dat yo montre yon mank modèl bonè ki bezwen verifye",
    explanation: "Konklizyon sa a rapòte total la ak rezilta ki gen dat la san li pa fè deklarasyon ki pa soutni oswa konsèy inivèsèl.",
  },
];

export const authoredHouseholdBudgetKnowledgeCheckHtLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId: knowledgeCheckLessonId,
  language: "ht" as const,
  pages: knowledgeCheckPages.map((page, index) => ({
    ...page,
    id: `${knowledgeCheckLessonId}-authored-page-${index + 1}-ht`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: knowledgeCheckQuestions.map((question, index) => ({
    ...question,
    id: `${knowledgeCheckLessonId}-authored-ht-q${index + 1}`,
  })),
};
