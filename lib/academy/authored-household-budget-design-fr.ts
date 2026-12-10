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
    title: "Un budget familial est un plan de décision, pas un jugement",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Définir un budget familial et le distinguer d’un relevé des transactions passées.",
      "Identifier les revenus, les factures, les dépenses variables, les coûts périodiques et les objectifs qu’un plan utilisable peut contenir.",
      "Énoncer les hypothèses et les limites d’une estimation budgétaire sans la considérer comme une règle universelle.",
    ],
    paragraphs: [
      "Un budget familial est un plan limité dans le temps qui consiste à comparer les revenus disponibles attendus aux usages prévus de l’argent. Il peut aider un foyer à déterminer quelles factures sont dues, combien mettre de côté pour des coûts qui ne reviennent pas chaque mois et si un objectif déclaré est réalisable compte tenu des informations disponibles. Un budget ne mesure pas la valeur morale d’une personne et ne rend pas les revenus prévisibles. Il s’agit d’un document décisionnel évolutif, à réviser dès que de nouvelles données apparaissent.",
      "Distinguez le plan d’un relevé des transactions. Un relevé bancaire, un reçu, un cahier de suivi des espèces ou une entrée dans un outil de suivi des dépenses décrit ce qui s’est déjà produit ; un budget décrit ce que le foyer prévoit et compte faire ensuite. Leur comparaison peut révéler un décalage temporel, un coût sous-estimé ou une modification des revenus. La trousse « Your Money, Your Goals » du CFPB comprend des outils pour suivre les revenus et les factures, prendre des décisions de dépenses et établir un budget de trésorerie. Ces outils soutiennent une démarche de planification ; ils ne prescrivent pas une répartition adaptée à tous les foyers.",
      "Un plan pratique peut recenser le revenu net disponible, les factures essentielles, les coûts variables, les remboursements de dettes, l’épargne ou d’autres objectifs, ainsi que les dépenses occasionnelles comme les fournitures scolaires, les frais annuels ou les réparations. Les catégories sont des étiquettes de travail, pas des jugements moraux : l’alimentation peut être nécessaire tout en restant une dépense modulable ; une facture fixe peut être renégociée ; un coût qualifié d’optionnel peut avoir de l’importance pour le bien-être du foyer. Inscrivez l’objectif et la date d’échéance en plus du montant lorsque ces détails influencent une décision.",
      "La première question porte sur la période couverte. Un budget mensuel est pratique pour les factures mensuelles, mais il peut masquer des cycles de paie hebdomadaires ou une facture due avant la prochaine paie. Un calendrier de trésorerie ajoute des dates et les soldes initiaux. Ces deux vues sont complémentaires : le total de la période vérifie si les revenus attendus couvrent les sorties prévues, tandis que le calendrier vérifie si l’argent sera disponible aux dates de paiement. Les membres du foyer peuvent également utiliser des comptes séparés, communs ou mixtes ; le plan doit représenter l’organisation effectivement utilisée.",
      "Les exemples de cette leçon utilisent des dollars uniquement pour rendre les calculs visibles. Ils sont illustratifs, et non des recommandations, des règles d’éligibilité ou des prévisions. Les impôts sur le revenu, les prestations publiques, les retenues salariales, les protections des consommateurs, l’accès aux services bancaires et les rythmes habituels de paiement varient selon les pays et les situations personnelles. Consultez les sources officielles locales pour ces détails. Si une information manque, identifiez les estimations comme telles et indiquez ce qui modifierait la conclusion, sans inventer une précision artificielle.",
    ],
    definitions: [
      { term: "Budget familial", explanation: "Un plan daté qui compare les revenus disponibles attendus aux factures, dépenses, réserves et objectifs prévus sur une période donnée." },
      { term: "Relevé des transactions", explanation: "Preuve d’un paiement ou d’un dépôt passé, comme un reçu ou une écriture bancaire ; ce n’est pas une prévision des flux futurs." },
      { term: "Trésorerie", explanation: "Le calendrier et le montant des entrées et sorties d’argent d’un foyer dans le temps." },
    ],
    tables: [{
      title: "Séparer les questions de planification",
      headers: ["Vue", "Question à laquelle elle répond", "Données habituelles"],
      rows: [
        ["Budget de période", "Les entrées attendues couvrent-elles les usages prévus sur la période choisie ?", "Fiches de paie, factures, estimations, réserves prévues"],
        ["Calendrier de trésorerie", "L’argent sera-t-il disponible à chaque date d’échéance ?", "Dates de paiement, dates de dépôt, solde initial"],
        ["Relevé des transactions", "Qu’est-ce qui est réellement entré ou sorti ?", "Reçus, relevés, journal d’espèces, confirmations de paiement"],
      ],
    }],
    exercise: "Choisissez un foyer fictif. Indiquez la période budgétaire, recensez quatre catégories à prendre en compte et nommez un document pouvant vérifier chaque montant attendu. Marquez séparément les estimations et les faits observés.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Construire le plan à partir du revenu utilisable et des obligations réelles",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguer le revenu net du revenu brut et expliquer pourquoi cette distinction compte pour la planification.",
      "Classer les coûts réguliers, variables et périodiques tout en indiquant les incertitudes.",
      "Utiliser des documents et un outil de suivi des dépenses pour améliorer les estimations, sans supposer que tous les foyers disposent des mêmes pièces.",
    ],
    paragraphs: [
      "Commencez par déterminer le montant et le calendrier de l’argent réellement utilisable pour les dépenses du foyer. Pour un salarié, le revenu brut est le montant avant les retenues ; le revenu net est le montant reçu après les retenues telles que les impôts ou les cotisations sociales. Si le budget utilise le revenu brut alors que les factures doivent être payées avec le revenu net, il surestime les liquidités disponibles. Le travail indépendant, les prestations, les envois d’argent, les revenus partagés et les revenus en espèces exigent des documents et des calendriers différents. Utilisez les données dont dispose le foyer et indiquez ce qu’elles ne montrent pas.",
      "Pour un revenu variable, séparez une base fiable des montants incertains. L’historique récent des dépôts peut aider à établir une fourchette, mais une courte période ne garantit pas que le mois suivant ressemblera au mois précédent. Un scénario prudent peut vérifier si les factures fixes restent payables lorsque le revenu variable est plus faible. Ne transformez pas un mois exceptionnel en revenu mensuel garanti. Si le foyer souhaite une seule valeur de planification, consignez la méthode et comparez-la aux dépôts réellement reçus.",
      "Classez les coûts selon leur fréquence et leur date. Les factures régulières reviennent selon un calendrier connu ; les coûts variables changent selon l’usage ou les choix ; les coûts périodiques arrivent moins souvent, par exemple une assurance annuelle, des frais scolaires saisonniers ou des travaux d’entretien. Ces étiquettes facilitent les estimations, mais ne sont pas des définitions économiques fixes. Un coût peut être à la fois nécessaire et variable. Pour chaque élément, notez le montant, la date d’échéance, le mode de paiement et la nature de la valeur : observée, cotée ou estimée.",
      "Un outil de suivi des dépenses peut rendre les estimations plus objectives. Notez la date, le montant et une description utile, puis regroupez les transactions avec le niveau de précision nécessaire à la décision. Un achat en espèces peut exiger une saisie écrite ; un relevé numérique peut ne pas préciser quel membre du foyer ou quel objectif concerne la charge. Ne recueillez ni identifiants bancaires, ni numéros complets de carte, ni données personnelles inutiles dans une feuille partagée. Le CFPB fournit un outil « Spending tracker » facultatif ; un foyer peut utiliser un équivalent local accessible.",
      "Ne convertissez un coût périodique connu en montant de planification qu’en indiquant la période sous-jacente. Si une cotisation annuelle est de 1 440 $, sa division par 12 donne une réserve moyenne de 120 $ par mois. Cela ne modifie pas la date d’échéance et ne signifie pas que 120 $ sont déjà épargnés. Le foyer doit décider où conserver la réserve, si les fonds sont disponibles et comment ajuster le plan si la facture change. Si l’échéance est proche et qu’il n’existe aucune réserve, cette moyenne mensuelle ne résout pas le besoin immédiat de trésorerie.",
    ],
    definitions: [
      { term: "Revenu brut", explanation: "Revenu avant les retenues qui réduisent le montant effectivement reçu ; sa signification dépend du régime de rémunération ou de revenu." },
      { term: "Revenu net disponible", explanation: "Argent reçu après les retenues pertinentes et disponible dans le plan de trésorerie du foyer." },
      { term: "Coût périodique", explanation: "Coût qui survient moins souvent que la période budgétaire ; son montant et sa date d’échéance doivent être estimés séparément." },
    ],
    formulas: [{
      expression: "Montant mensuel de planification d’un coût annuel régulier = coût annuel estimé ÷ 12",
      explanation: "Cette formule répartit une estimation annuelle sur douze périodes mensuelles de planification ; elle ne prouve ni que la réserve a été constituée ni que l’échéance est mensuelle.",
      variables: [
        { symbol: "coût annuel", meaning: "Le total attendu pour une période de douze mois nommée, fondé sur une facture, une cotation ou une estimation clairement identifiée." },
        { symbol: "12", meaning: "Le nombre de mois utilisé pour cette moyenne illustrative ; une autre période budgétaire exige une conversion différente." },
      ],
      workedCalculation: "Une cotisation annuelle illustrative de 1 440 $ correspond à une moyenne de 120 $ par mois pour la planification. Vérifiez le montant réel et la date d’échéance avant de vous fier à cette estimation.",
    }],
    tables: [{
      title: "Classer sans masquer l’incertitude",
      headers: ["Élément", "Étiquette utile", "Document à vérifier"],
      rows: [
        ["Chèque de paie net", "Entrée régulière", "Fiche de paie récente ou relevé de dépôt"],
        ["Dépôt saisonnier d’un travail indépendant", "Entrée variable", "Historique des dépôts et prochaine date attendue"],
        ["Facture mensuelle d’électricité", "Dépense régulière mais montant variable", "Factures récentes et date d’échéance"],
        ["Coût scolaire ou d’assurance annuel", "Coût périodique", "Facture antérieure, cotation actuelle ou avis officiel des frais"],
      ],
    }],
    exercise: "Pour un foyer fictif, classez une entrée régulière, une entrée variable, une facture récurrente et un coût périodique. Pour chacun, notez la source, le calendrier et l’incertitude.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker],
  },
  {
    id: "",
    title: "Exemple pratique : un excédent mensuel peut masquer un décalage temporel",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Calculer le solde d’une période à partir des entrées et sorties indiquées.",
      "Rapprocher un budget mensuel d’une séquence datée de trésorerie.",
      "Expliquer pourquoi un solde positif sur une période ne garantit pas que chaque paiement sera effectué à temps.",
    ],
    paragraphs: [
      "Prenons un foyer fictif dont le revenu net attendu est de 2 500 $ au cours d’un mois et dont 160 $ de revenu variable ont déjà été reçus. Les entrées du mois s’élèvent donc à 2 660 $. Le foyer estime ses sorties totales prévues à 2 620 $, ce qui comprend les factures régulières, les dépenses variables et une réserve mensuelle de 120 $ pour un coût annuel. Le calcul de la période est 2 660 $ − 2 620 $ = 40 $ restants. Cette marge estimée est faible et ne prouve pas que le foyer dispose d’une sécurité de 40 $.",
      "Ajoutons maintenant les dates. Supposons que le solde disponible initial est de 1 100 $. Le loyer de 900 $ est dû au jour 1, laissant 200 $. Un chèque de paie de 1 250 $ arrive au jour 5, portant le solde à 1 450 $. Les services publics et 300 $ de courses coûtent 460 $ au jour 7, laissant 990 $. Le dépôt variable de 160 $ arrive au jour 12, portant le solde à 1 150 $ ; le deuxième chèque de paie de 1 250 $ arrive au jour 15, portant le solde à 2 400 $. Les autres coûts prévus totalisent 1 260 $ et sont dus au jour 18, laissant 1 140 $. Le solde final est supérieur de 40 $ au solde initial, ce qui correspond aux totaux mensuels.",
      "La séquence temporelle est déterminante. Si le chèque de paie du jour 5 est retardé, le foyer peut subir une pénurie à court terme après le paiement du loyer, même si le budget complet du mois affiche un solde positif. Une date de paiement, de dépôt ou un solde initial différent des hypothèses modifierait le résultat. Un budget de trésorerie consigne donc les fonds initiaux, les entrées datées et les sorties datées dans l’ordre ; il ne considère pas un dépôt attendu comme déjà reçu.",
      "Ce calcul distingue aussi un fait observé d’un plan. Dans cet exemple, les 160 $ de revenu variable sont présentés comme reçus. Les autres montants de paie et dates d’échéance sont des hypothèses de l’exercice. Dans un budget réel, les bulletins de paie, les factures et les relevés bancaires aideraient à confirmer les montants et les dates, sous réserve de l’accès aux données et de la confidentialité. Si un montant est inconnu, présentez un scénario avec revenus plus faibles ou paiements retardés, plutôt que de considérer l’estimation comme certaine.",
      "Cet exemple ne recommande ni solde, ni montant de réserve, ni stratégie de paiement particuliers. Il montre une méthode : additionner les éléments de la période, puis tester la séquence. Un foyer peut choisir une autre période budgétaire, fréquence de paie, structure de catégories ou méthode de suivi. Si les obligations dépassent les revenus disponibles attendus ou si les dates ne coïncident pas, le calcul pose une question de planification ; il ne dit pas quelle facture devrait être ignorée ni quel produit financier utiliser.",
    ],
    formulas: [{
      expression: "Solde de période = solde initial + entrées datées − sorties datées",
      explanation: "Appliquez les opérations dans l’ordre des dates pour vérifier les liquidités à court terme ; un total de fin de période peut masquer un solde temporairement négatif.",
      variables: [
        { symbol: "solde initial", meaning: "Argent réellement disponible au début de la période de planification choisie." },
        { symbol: "entrées datées", meaning: "Dépôts ou autres recettes inscrits à la date où ils sont attendus ou confirmés, avec indication du statut." },
        { symbol: "sorties datées", meaning: "Paiements inscrits à la date d’échéance ou de transaction prévue." },
      ],
      workedCalculation: "Dans l’exemple, le solde final est de 1 140 $ à partir d’un solde initial de 1 100 $ : 1 100 $ + 2 660 $ d’entrées − 2 620 $ de sorties = 1 140 $.",
    }],
    examples: [{
      title: "Plan mensuel illustratif et vérification de la trésorerie",
      illustrative: true,
      steps: [
        "Indiquez un revenu net de 2 500 $ et un revenu variable reçu de 160 $ : les entrées totales sont de 2 660 $.",
        "Ajoutez les sorties prévues de 2 620 $, y compris la moyenne mensuelle de 120 $ pour un coût annuel.",
        "Calculez le solde de la période : 2 660 $ − 2 620 $ = 40 $.",
        "Appliquez les opérations datées au solde initial de 1 100 $ ; le solde final est de 1 140 $.",
        "Modifiez une date ou un montant de dépôt et recalculez avant de juger le plan réalisable.",
      ],
      conclusion: "Le total de la période et la séquence datée concordent sous les hypothèses indiquées ; aucun des deux ne garantit les revenus futurs ni le calendrier des paiements.",
    }],
    exercise: "Remplacez dans l’exemple le chèque de paie du jour 5 par 1 000 $ et recalculez le solde après chaque opération datée. Déterminez si le total de fin de période ou une date antérieure révèle le problème en premier.",
    references: [references.cfpbCashFlowBudget, references.cfpbToolkit],
  },
  {
    id: "",
    title: "Examiner les arbitrages, l’incertitude et les erreurs budgétaires courantes",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Identifier les erreurs courantes résultant du mélange des estimations, moyennes et transactions confirmées.",
      "Utiliser un scénario de revenus plus faibles ou de coûts plus élevés pour tester un plan sans le présenter comme une prévision.",
      "Protéger la vie privée du foyer tout en conservant les preuves nécessaires à sa révision.",
    ],
    paragraphs: [
      "Une erreur fréquente consiste à compter deux fois le même argent, par exemple en indiquant un chèque de paie comme revenu puis en considérant une limite de carte de crédit comme liquidité disponible. L’emprunt crée une obligation de remboursement ; ce n’est pas un revenu gagné. Une autre erreur consiste à déduire un coût périodique comme facture mensuelle puis une nouvelle fois comme facture annuelle séparée. Indiquez chaque montant et période afin que la même obligation n’apparaisse qu’une fois dans le total de la période, tandis que sa réserve et sa date d’échéance restent visibles dans le plan de trésorerie.",
      "Les moyennes sont utiles mais peuvent masquer les variations. Diviser un coût annuel par douze permet de le comparer aux revenus mensuels, mais le paiement réel peut être exigé en un seul mois. Faire la moyenne des revenus variables peut servir à construire un scénario, mais le montant peut ne pas arriver comme prévu. Conservez une base de référence, un cas à revenus plus faibles ou à paiement retardé, ainsi que les preuves correspondantes. Un scénario répond à « que se passerait-il si ces hypothèses se vérifiaient ? » ; ce n’est pas une prédiction.",
      "Les catégories budgétaires reflètent aussi les choix et le contexte local. Des règles comme des répartitions fixes en pourcentage ne sont ni des exigences universelles ni forcément adaptées aux revenus irréguliers, aux loyers élevés, aux responsabilités de soins, aux dettes ou aux prix locaux. Évitez de qualifier une dépense nécessaire de gaspillage ou de supposer qu’un foyer peut réduire une facture sans solution pratique. L’objectif est de rendre les arbitrages explicites, d’identifier les contraintes et de décider quelles informations ou quels soutiens sont nécessaires.",
      "La confidentialité et l’accès sont importants. Tous les foyers n’ont pas accès aux services bancaires en ligne, à des relevés stables, à un appareil privé ou à des comptes au nom d’une seule personne. Un cahier papier, un suivi par enveloppes d’espèces ou une revue orale peut convenir si le foyer le choisit. Ne demandez pas de mots de passe, de détails complets de cartes, de numéros de compte, de données sur l’immigration ou d’autres identifiants sensibles pour un exercice de classe. Si des relevés partagés sont utilisés, convenez de qui peut les consulter et supprimez les données inutiles à la décision.",
      "Lorsque les chiffres ne s’équilibrent pas, vérifiez d’abord l’arithmétique et la période. Puis identifiez les données confirmées, estimées ou manquantes. Une prochaine étape pratique peut consister à mettre à jour le montant d’une facture, à adapter la période de planification aux dates de revenu, à discuter d’une échéance avec le prestataire ou à consulter un service local qualifié. Cette leçon n’indique pas quelle obligation différer, ne recommande aucun emprunt et ne détermine aucune éligibilité à des prestations. Les règles locales et leurs conséquences diffèrent ; utilisez les informations officielles locales avant toute décision ayant des conséquences.",
    ],
    definitions: [
      { term: "Scénario", explanation: "Calcul conditionnel montrant à quoi ressemblerait un plan si les hypothèses indiquées se vérifiaient ; ce n’est pas une prévision." },
      { term: "Réserve", explanation: "Argent volontairement mis de côté pour un usage futur nommé ; une inscription budgétaire ne prouve pas que les fonds sont disponibles." },
      { term: "Solde disponible", explanation: "Argent qui peut effectivement être utilisé à un moment donné, sous réserve des transactions en attente, des retenues, de l’accès au compte et des règles du prestataire." },
    ],
    tables: [{
      title: "Erreur courante et vérification plus sûre",
      headers: ["Risque d’erreur", "Pourquoi elle induit en erreur", "Étape de vérification"],
      rows: [
        ["Considérer une limite de crédit comme revenu", "Elle ajoute des fonds empruntés sans afficher le remboursement", "Recenser séparément l’emprunt, ses conditions et son échéancier"],
        ["Utiliser une moyenne mensuelle comme montant à l’échéance", "La facture peut arriver sous forme d’un paiement plus élevé", "Noter la date d’échéance réelle et tester le solde avant celle-ci"],
        ["Traiter un revenu incertain comme garanti", "Un manque peut apparaître avant l’arrivée du dépôt", "Étiqueter l’estimation et tester un cas inférieur ou retardé"],
        ["Conserver plus de données bancaires que nécessaire", "Cela augmente les risques pour la confidentialité et la sécurité", "Utiliser dans les exercices des relevés minimaux, masqués ou fictifs"],
      ],
    }],
    examples: [{
      title: "Examen illustratif d’une réserve pour un coût annuel",
      illustrative: true,
      steps: [
        "Un foyer inscrit une cotisation annuelle estimée à 1 440 $ et un montant de planification mensuel de 120 $.",
        "La facture annuelle est exigible en un seul paiement ; la moyenne mensuelle ne prouve donc pas que 1 440 $ sont actuellement disponibles.",
        "Vérifiez la date d’échéance réelle, le montant et le solde épargné avant de qualifier la réserve de constituée.",
      ],
      conclusion: "Une provision de planification et l’argent déjà mis de côté sont deux faits différents.",
    }],
    exercise: "Relisez l’exemple pratique et écrivez deux hypothèses susceptibles d’être erronées. Pour chacune, indiquez la preuve à vérifier et un calcul à mettre à jour.",
    references: [references.cfpbToolkit, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
  {
    id: "",
    title: "Appliquer la méthode : élaborer, vérifier et expliquer un budget",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Préparer un petit budget et une vérification datée de trésorerie à partir de chiffres fictifs.",
      "Expliquer un résultat avec ses preuves, hypothèses et limites.",
      "Répondre aux questions de connaissances et identifier ce qui modifierait la conclusion.",
    ],
    paragraphs: [
      "Utilisez la méthode suivante pour un foyer fictif ou un scénario fourni par l’instructeur. Commencez par choisir une période de planification et un solde disponible initial. Puis indiquez les entrées de revenu net attendues, leurs dates et leur niveau de confiance. Ajoutez les factures, dépenses variables, remboursements de dettes et réserves pour les coûts périodiques, en indiquant à la fois le montant et la date d’échéance. Rapprochez les totaux par catégorie, puis appliquez les opérations datées dans l’ordre. Si une valeur est incertaine, créez un scénario alternatif clairement identifié plutôt que de choisir silencieusement le montant le plus favorable.",
      "Interprétez le résultat en deux parties. Le solde de la période indique si les entrées prévues couvrent les sorties indiquées sous les hypothèses retenues. Le solde daté le plus bas indique le moment où le plan offre le moins de marge de variation. Aucun de ces chiffres ne dit au foyer ce qu’il doit valoriser et ne garantit qu’un futur dépôt sera encaissé. Le plan peut devoir être modifié, complété par des informations supplémentaires ou accompagné d’un conseiller financier local de confiance. Ne considérez pas un solde négatif comme une faute morale.",
      "Utilisez les documents avec discernement. Une fiche de paie peut justifier une estimation du revenu net ; des factures récentes peuvent étayer les montants et dates d’échéance ; un outil de suivi des dépenses peut aider à identifier des tendances que le foyer souhaite examiner. Un reçu peut établir un achat unique, mais pas un montant mensuel récurrent. Lorsque les sources se contredisent, consignez l’écart et consultez la facture ou le relevé de compte actuel faisant autorité. Gardez l’exercice fictif et réduisez au minimum les informations personnelles.",
      "La trousse du CFPB propose des ressources distinctes pour suivre les revenus et les factures, les dépenses et les flux de trésorerie, tandis que le programme Money Smart de la FDIC offre des ressources d’éducation financière. Ces documents sont des aides pédagogiques, pas des substituts à des conseils locaux en droit, fiscalité, prestations ou conseil financier personnalisé. Ce cours les utilise comme sources pour les notions de planification ; il n’affirme pas qu’une fiche américaine s’applique automatiquement à tous les pays ou foyers.",
      "Avant de présenter une conclusion, écrivez une phrase pour les faits observés, les hypothèses, le calcul et la limite. Exemple : « Les factures fictives totalisent 2 620 $ et les entrées indiquées 2 660 $, laissant 40 $ pour le mois ; cela suppose que les deux chèques de paie arrivent aux dates indiquées, et un retard pourrait créer une pénurie à court terme. » Cette forme sépare l’arithmétique de la certitude et indique précisément quelle nouvelle preuve pourrait modifier l’analyse.",
    ],
    definitions: [
      { term: "Fait observé", explanation: "Valeur étayée par un document identifié ou une observation directe, dont la date et le champ d’application sont clairs." },
      { term: "Hypothèse", explanation: "Valeur ou condition utilisée dans un calcul qui n’a pas été confirmée pour le scénario." },
      { term: "Limite", explanation: "Frontière connue de ce que les données disponibles ou la méthode peuvent soutenir." },
    ],
    tables: [{
      title: "Une note budgétaire vérifiable",
      headers: ["Partie", "Ce qu’il faut écrire", "Exemple"],
      rows: [
        ["Fait", "Ce que confirme un document", "L’exercice indique 2 500 $ de revenu net et 160 $ de revenu variable reçu"],
        ["Hypothèse", "Ce qui est attendu mais non confirmé", "Les deux chèques de paie prévus arrivent aux dates indiquées"],
        ["Calcul", "La méthode et le résultat", "2 660 $ d’entrées − 2 620 $ de sorties prévues = 40 $"],
        ["Limite", "Ce qui pourrait modifier le résultat", "Un dépôt retardé ou une facture plus élevée modifie le solde daté"],
      ],
    }],
    exercise: "Créez un budget fictif d’un mois avec au moins trois entrées, cinq sorties et un coût périodique. Calculez le solde de la période, identifiez le solde daté le plus bas et rédigez les faits, hypothèses et limites. N’utilisez ni identifiants bancaires réels ni informations personnelles.",
    references: [references.cfpbToolkit, references.cfpbSpendingTracker, references.cfpbCashFlowBudget, references.fdicMoneySmart],
  },
];

const questions: Omit<LessonQuestion, "id">[] = [
  {
    type: "multiple-choice",
    prompt: "Quelle description correspond le mieux à un budget familial ?",
    options: [
      "Un plan daté comparant les revenus disponibles attendus aux usages prévus de l’argent",
      "Un relevé complet de toutes les transactions passées",
      "Une garantie que les revenus et les factures ne changeront pas",
      "Une règle universelle de pourcentage applicable à tous les foyers",
    ],
    answer: "Un plan daté comparant les revenus disponibles attendus aux usages prévus de l’argent",
    explanation: "Un budget est un plan évolutif tourné vers l’avenir. Les relevés montrent l’activité passée, et le plan doit être révisé lorsque de nouvelles données apparaissent.",
  },
  {
    type: "multiple-choice",
    prompt: "Pourquoi un budget de trésorerie doit-il généralement utiliser le revenu net plutôt que le revenu brut ?",
    options: [
      "Le revenu net est plus proche du montant reçu et disponible pour la planification du foyer",
      "Le revenu brut constitue toujours une dette du foyer",
      "Le revenu net garantit la date du prochain dépôt",
      "Le revenu brut ne comprend que les dépenses variables",
    ],
    answer: "Le revenu net est plus proche du montant reçu et disponible pour la planification du foyer",
    explanation: "Les retenues réduisent le revenu brut avant son versement. Le foyer doit néanmoins confirmer ses revenus et le calendrier de leurs dépôts.",
  },
  {
    type: "number",
    prompt: "Dans l’exemple pratique, les entrées mensuelles indiquées sont de 2 660 $ et les sorties prévues de 2 620 $. Quel est le solde de la période ?",
    answer: 40,
    explanation: "2 660 $ − 2 620 $ = 40 $ restants sous les hypothèses indiquées ; il ne s’agit pas d’une réserve de sécurité garantie.",
  },
  {
    type: "multiple-choice",
    prompt: "Un coût annuel de 1 440 $ est divisé par 12 pour la planification mensuelle. Que représentent les 120 $ obtenus ?",
    options: [
      "Un montant moyen mensuel de planification, sans preuve que 120 $ ont été épargnés",
      "Une facture nécessairement due chaque mois",
      "Une réduction garantie du coût annuel",
      "Un solde bancaire confirmé",
    ],
    answer: "Un montant moyen mensuel de planification, sans preuve que 120 $ ont été épargnés",
    explanation: "La division répartit l’estimation sur douze périodes de planification. La date d’échéance réelle, la facture et la réserve disponible doivent être vérifiées séparément.",
  },
  {
    type: "true-false",
    prompt: "Un solde mensuel positif prouve que toutes les factures pourront être payées à leur date d’échéance.",
    answer: false,
    explanation: "Le total mensuel peut être positif alors qu’une facture arrive avant les revenus. Une analyse datée de trésorerie permet de vérifier ce risque temporel.",
  },
  {
    type: "multiple-choice",
    prompt: "Quelle entrée ne doit pas être considérée comme un revenu gagné du foyer ?",
    options: [
      "Une limite de carte de crédit",
      "Un chèque de paie net confirmé",
      "Un paiement de prestation reçu",
      "Un dépôt en espèces confirmé",
    ],
    answer: "Une limite de carte de crédit",
    explanation: "Une limite de crédit est une capacité d’emprunt, pas un revenu ; tout emprunt crée une obligation dont les conditions doivent être examinées séparément.",
  },
  {
    type: "multiple-choice",
    prompt: "Un foyer reçoit des revenus variables et une facture est due avant le prochain dépôt prévu. Quelle démarche de planification est judicieuse ?",
    options: [
      "Étiqueter l’incertitude sur les revenus et tester un scénario de dépôt inférieur ou retardé",
      "Supposer que le meilleur mois historique se reproduira",
      "Considérer la limite de crédit comme un dépôt",
      "Ignorer la date de facture parce que le total de fin de mois est positif",
    ],
    answer: "Étiqueter l’incertitude sur les revenus et tester un scénario de dépôt inférieur ou retardé",
    explanation: "Un scénario rend les hypothèses explicites et montre comment le solde daté évolue, sans présenter ce scénario comme une prévision.",
  },
  {
    type: "short-answer",
    prompt: "Citez un document pouvant appuyer le montant attendu d’une facture et un détail qu’il peut ne pas établir.",
    answer: "Une facture récente peut appuyer le montant ; elle peut ne pas établir que la prochaine facture sera identique.",
    explanation: "Un document possède une date et un champ d’application définis. Les estimations doivent être mises à jour si le prix, l’usage ou la date d’échéance change.",
  },
  {
    type: "multiple-choice",
    prompt: "Quelle affirmation distingue correctement un fait observé d’une hypothèse ?",
    options: [
      "Un fait est appuyé par une preuve identifiée ; une hypothèse est utilisée mais pas encore confirmée",
      "Un fait est toujours une prévision ; une hypothèse est toujours un reçu",
      "Ils sont interchangeables dès lors que les calculs sont corrects",
      "Une hypothèse n’a pas besoin d’être étiquetée si elle semble plausible",
    ],
    answer: "Un fait est appuyé par une preuve identifiée ; une hypothèse est utilisée mais pas encore confirmée",
    explanation: "Indiquer le statut de la preuve permet à un lecteur d’évaluer l’incertitude et de voir quelles nouvelles informations pourraient modifier la conclusion.",
  },
  {
    type: "true-false",
    prompt: "Tous les foyers doivent utiliser la même répartition fixe en pourcentage pour le logement, l’épargne et les autres dépenses.",
    answer: false,
    explanation: "Les revenus, coûts, responsabilités, lieux de vie et objectifs des foyers diffèrent. Les règles de pourcentage ne sont pas des exigences universelles et ne remplacent pas un plan daté.",
  },
];

export const authoredHouseholdBudgetDesignFrLesson = {
  courseId: "financial-literacy-household-budget-design",
  lessonId,
  language: "fr" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-fr`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-fr-q${index + 1}`,
  })),
};
