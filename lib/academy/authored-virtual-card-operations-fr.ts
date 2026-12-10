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
    title:
      "Regulation (EU) 2015/751 on interchange fees for card-based payment transactions",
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
    title:
      "Une carte virtuelle est un identifiant de paiement, pas un réseau distinct",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Distinguer l’identifiant d’une carte virtuelle d’un réseau de cartes, d’un émetteur, d’un jeton de portefeuille et d’un compte marchand.",
      "Cartographier les organisations qui créent, administrent, acceptent et traitent une transaction par carte virtuelle.",
      "Déterminer qui détient le registre de référence avant d’attribuer la responsabilité d’un refus, d’une exposition de données ou d’un litige.",
    ],
    paragraphs: [
      "Une carte virtuelle est un identifiant de paiement par carte représenté et géré sous forme numérique plutôt que remis sous la forme d’une carte physique en plastique. Le mot « virtuelle » décrit la forme de l’identifiant ; il ne désigne pas un circuit de paiement distinct et ne garantit pas que la transaction soit plus sûre. Une carte virtuelle peut toujours emprunter les dispositifs d’acceptation des cartes impliquant un titulaire ou un employé, un programme ou une plateforme, un établissement émetteur, un processeur, un réseau de cartes, le marchand et l’acquéreur du marchand. Dans certains programmes, une seule entreprise remplit plusieurs rôles ; dans d’autres, ceux-ci sont répartis entre des prestataires liés par contrat.",
      "L’émetteur fournit le compte de carte ou l’identifiant de paiement et prend, ou délègue, les décisions d’autorisation relatives au compte. Un gestionnaire de programme peut configurer le produit, intégrer les titulaires de carte, attribuer des contrôles et fournir de l’assistance, mais son autorité réelle dépend de son accord avec l’émetteur et de la configuration technique. Un processeur assure des fonctions définies de messagerie, de gestion de compte ou de programme. Le réseau de cartes établit les règles de participation et fournit des services réseau. Le marchand accepte l’identifiant et soumet la transaction dans le cadre d’une relation d’acquisition. La partie dont la marque apparaît dans une application n’est pas nécessairement l’émetteur, le réseau, le dépositaire ni celle qui prend toutes les décisions.",
      "Les identifiants de carte virtuelle servent souvent aux achats professionnels, aux abonnements, aux dépenses des employés, aux achats et aux paiements ponctuels de fournisseurs. Les contrôles du produit peuvent comprendre des plafonds de montant, des restrictions par catégorie de marchand, par pays ou par canal, ou des budgets par titulaire. Ce sont des fonctions de configuration, et non des caractéristiques universelles de toute carte virtuelle. La documentation d’Issuing de Stripe décrit, par exemple, les cartes virtuelles créées avec son service Issuing et des contrôles de dépenses distincts. Cela documente une implémentation particulière ; ce n’est pas une règle selon laquelle chaque émetteur propose les mêmes paramètres ou le même comportement par défaut.",
      "Il faut aussi distinguer un numéro de carte virtuelle d’un jeton de paiement EMV. Une carte virtuelle peut utiliser un PAN émis pour un usage numérique ; un portefeuille tokenisé ou un parcours marchand peut utiliser un jeton de paiement EMV qui remplace un PAN et peut être limité à un marchand, un appareil ou un scénario de paiement. D’autres prestataires utilisent le mot « jeton » pour désigner leurs propres références. Demandez quel identifiant exact a été soumis et quelle spécification ou quel système le définit. Le périmètre PCI DSS dépend des données qu’une entité stocke, traite ou transmet, ou dont elle peut affecter la sécurité — et pas simplement du caractère virtuel de la carte.",
      "Lorsqu’une transaction échoue, établissez une cartographie des rôles avant de rédiger une conclusion. La réponse d’autorisation relève du parcours de décision côté émetteur ; le reçu du marchand décrit une opération au moment du paiement ; un événement du processeur décrit ce que ce système a reçu ; et un relevé de versement de l’acquéreur concerne le financement du marchand. Ces documents répondent à des questions différentes. Une enquête rigoureuse les relie à l’aide de références et d’horodatages autorisés, distingue les faits observés des suppositions et transmet toute question non résolue au participant qui détient le prochain registre de référence.",
    ],
    definitions: [
      {
        term: "Carte virtuelle",
        explanation:
          "Identifiant de paiement par carte émis pour un usage numérique ; ses contrôles et son cycle de vie dépendent de l’émetteur et du programme.",
      },
      {
        term: "Émetteur",
        explanation:
          "Établissement qui émet un identifiant de carte et assume les fonctions côté compte et côté autorisation qui lui incombent selon les dispositifs applicables.",
      },
      {
        term: "Gestionnaire de programme",
        explanation:
          "Prestataire qui peut assurer des fonctions liées au produit, à l’intégration, aux contrôles ou à l’assistance dans le cadre d’un accord précis avec l’émetteur ou le programme.",
      },
      {
        term: "Jeton de paiement EMV",
        explanation:
          "Valeur de paiement distincte qui remplace un PAN dans les transactions prises en charge et peut être limitée à un domaine d’utilisation défini.",
      },
    ],
    tables: [
      {
        title: "Des participants différents, des éléments de preuve différents",
        headers: [
          "Rôle",
          "Responsabilité habituelle",
          "Élément de preuve à demander",
        ],
        rows: [
          [
            "Émetteur",
            "Identifiant et autorisation côté compte",
            "Événement de l’émetteur, réponse d’autorisation, statut de l’identifiant",
          ],
          [
            "Gestionnaire de programme",
            "Configuration du programme et opérations liées aux titulaires",
            "Politique de contrôle, historique de configuration, dossier d’assistance",
          ],
          [
            "Processeur",
            "Traitement technique défini et transmission des événements",
            "Identifiants d’événement du processeur, horodatages, statut de transmission",
          ],
          [
            "Marchand / acquéreur",
            "Acceptation, capture, compensation et registres côté marchand",
            "Reçu du marchand, capture, compensation, éléments du litige",
          ],
        ],
      },
    ],
    exercise:
      "Choisissez un scénario d’achat par carte virtuelle. Dessinez séparément le parcours des messages et celui des fonds, indiquez chaque organisation uniquement si une source le justifie, puis citez un registre que chaque rôle peut confirmer de manière fiable.",
    references: [
      virtualCardReferences.euInterchange,
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Cycle de vie de l’identifiant et traitement sécurisé",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Retracer le cycle de vie d’une carte virtuelle, de sa création à sa suspension, son remplacement et sa clôture.",
      "Distinguer le statut du compte, celui de la carte et celui du jeton.",
      "Réduire l’exposition du PAN et des données d’authentification sensibles dans les opérations.",
    ],
    paragraphs: [
      "Le cycle de vie courant d’une carte virtuelle comprend l’inscription au programme, l’association à un titulaire, la création de l’identifiant, son activation ou sa mise à disposition, son utilisation pour les autorisations, sa suspension ou son remplacement, puis sa clôture. L’ordre des étapes et les contrôles disponibles varient selon l’émetteur. Certaines API créent une carte virtuelle immédiatement utilisable ; d’autres programmes exigent d’abord une vérification, une activation ou un examen des contrôles. Dans la conception opérationnelle, le dossier du titulaire, l’identifiant de la carte, le compte sous-jacent et tout jeton de réseau doivent être représentés comme des objets distincts, car le changement de statut de l’un ne met pas nécessairement à jour les autres.",
      "Un cycle de vie robuste consigne qui a demandé une action, quelle autorisation l’a permise, quand elle a pris effet et quels systèmes ont confirmé le changement. Dans les journaux courants, utilisez des identifiants d’objet non sensibles et des références masquées autorisées. Ne traitez jamais un numéro de carte comme un identifiant client durable. Un identifiant de remplacement peut avoir un PAN différent tout en conservant la même relation commerciale ; un jeton de portefeuille peut avoir un état de provisionnement distinct. Vérifiez les procédures de l’émetteur et du service de jetons avant de supposer que la clôture d’un objet désactive tous les identifiants qui lui sont associés.",
      "L’accès aux données constitue une limite de contrôle. Stripe recommande de limiter la consultation des détails non masqués d’une carte virtuelle aux parcours d’affichage pris en charge et conformes, tels que son Dashboard ou Issuing Elements ; sa documentation avertit que la récupération par API ou les exports nécessitent une protection appropriée du stockage et que toutes les méthodes d’affichage ne sont pas conformes à PCI DSS. Il s’agit d’un modèle de contrôle propre à une implémentation. Le PCI SSC présente PCI DSS comme une base de référence pour les entités qui stockent, traitent ou transmettent des données de titulaires de carte ou des données d’authentification sensibles, ainsi que pour celles qui peuvent affecter la sécurité de l’environnement de données des titulaires. Le fait qu’un produit soit virtuel ne crée pas, à lui seul, d’exemption.",
      "La tokenisation des paiements EMV constitue un autre cycle de vie ; ce n’est pas un synonyme de l’émission d’une carte virtuelle. EMVCo décrit le remplacement d’un PAN par un jeton distinct, qui peut être limité à un marchand, un appareil ou un scénario de paiement. Le provisionnement, la suspension et le remplacement du jeton dépendent du programme de jetons et de ses participants. Un marchand peut également utiliser un jeton propriétaire de coffre-fort qui ne représente un identifiant enregistré que dans son propre système. Les enquêteurs ne doivent pas déduire qu’un jeton EMV a été utilisé à partir d’une icône d’application, d’un numéro masqué ou du mot « jeton » dans le tableau de bord d’un fournisseur.",
      "Pour un guide opérationnel, définissez la source de référence pour chaque état : statut de la carte chez l’émetteur, statut du titulaire, statut du jeton, réponse d’autorisation et achèvement de la transaction. Consignez l’heure de l’événement et celle de sa réception par votre système, car des événements retardés ou dupliqués peuvent compliquer la chronologie. Limitez l’accès aux données de carte selon les rôles, surveillez les consultations et les changements de configuration et utilisez un environnement de test autorisé pour la formation. En cas d’incident de sécurité, préservez les éléments de preuve et suivez la procédure d’incident et de signalement de l’organisation au lieu de copier les données de carte dans des tickets généraux.",
    ],
    definitions: [
      {
        term: "État du cycle de vie de la carte",
        explanation:
          "Statut défini par le prestataire, par exemple en attente, active, suspendue, remplacée ou clôturée ; il faut consulter sa documentation pour en connaître le sens exact.",
      },
      {
        term: "PAN",
        explanation:
          "Numéro de compte principal associé à un compte de paiement par carte et protégé conformément aux exigences de sécurité des données applicables.",
      },
      {
        term: "Cycle de vie du jeton",
        explanation:
          "Provisionnement, utilisation, suspension, remplacement ou suppression d’un jeton par les participants responsables du programme de jetons concerné.",
      },
    ],
    tables: [
      {
        title: "Ne confondez pas les registres du cycle de vie",
        headers: [
          "Objet",
          "Exemple de question",
          "Élément de preuve faisant autorité",
        ],
        rows: [
          [
            "Titulaire",
            "Cette personne ou cet employé était-il autorisé à participer au programme ?",
            "Dossier d’intégration et d’accès approuvé",
          ],
          [
            "Carte virtuelle",
            "Cet identifiant était-il actif au moment de l’autorisation ?",
            "Registre de carte de l’émetteur et horodatage de prise d’effet",
          ],
          [
            "Jeton de paiement",
            "Un jeton a-t-il été soumis, et quels étaient son domaine et son statut ?",
            "Registre de l’émetteur ou du service de jetons",
          ],
          [
            "Transaction",
            "A-t-elle été autorisée, capturée ou contestée ?",
            "Registres d’événements de l’émetteur, du processeur, de l’acquéreur et du réseau",
          ],
        ],
      },
    ],
    exercise:
      "Rédigez une liste de contrôle du cycle de vie indiquant un responsable et une source de statut faisant autorité pour le titulaire, la carte, le jeton et la transaction. Repérez les cas où un événement de suspension peut être retardé ou ne pas être propagé.",
    references: [
      virtualCardReferences.stripeVirtualCards,
      virtualCardReferences.pciDss,
      virtualCardReferences.emvTokenization,
    ],
  },
  {
    id: "",
    title: "Contrôles d’autorisation, plafonds et calcul détaillé",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Expliquer comment les contrôles liés au marchand, à la zone géographique, au canal et au montant peuvent restreindre l’utilisation d’une carte.",
      "Calculer le budget restant selon une politique hypothétique explicitement définie.",
      "Repérer les limites qu’un contrôle ne garantit pas.",
    ],
    paragraphs: [
      "Les contrôles d’une carte virtuelle doivent traduire un objectif métier en une politique d’autorisation vérifiable. Une carte d’achat destinée à un fournisseur désigné peut nécessiter une restriction à ce fournisseur ou à ce marchand, une devise définie, un plafond, une date d’expiration et un responsable identifié. Une carte de dépenses pour un employé peut plutôt utiliser une allocation par catégorie, un budget quotidien ou mensuel, une liste de pays autorisés ou une règle liée à la présence de la carte. La règle la plus restrictive n’est pas automatiquement la meilleure : un code de catégorie trop étroit peut bloquer des achats légitimes, tandis qu’un plafond trop large peut permettre des dépenses imprévues. Choisissez les contrôles en fonction du risque et du processus, puis testez les approbations attendues comme les refus attendus.",
      "La documentation d’Issuing de Stripe donne un exemple concret de contrôles configurables : elle décrit les catégories de marchands autorisées ou bloquées, les pays, les identifiants de marchands dans le cadre d’une disponibilité limitée, les règles de présence de la carte et les plafonds de dépenses au niveau de la carte ou du titulaire. Elle indique aussi des détails d’implémentation, notamment des limites exprimées dans la devise de la carte, des intervalles calendaires commençant à minuit UTC et une agrégation des dépenses au mieux des possibilités, susceptible d’être retardée. Ces faits sont propres au produit Stripe et ne doivent pas être repris comme des règles universelles des réseaux de cartes. Pour un autre émetteur, consultez sa documentation actuelle sur l’API et le contrat.",
      "Calcul illustratif : une organisation fixe pour une carte virtuelle attribuée un budget hebdomadaire hypothétique de 300 unités. La carte totalise 240 unités de dépenses antérieures confirmées dans le même intervalle. Une nouvelle autorisation de 80 unités porterait le total à 320 ; une limite stricte devrait donc la rejeter si le contrôle de l’émetteur utilise le même intervalle, la même conversion de devise et la même définition des dépenses. La marge nominale restante est de 300 − 240 = 60 unités. Le résultat dépend néanmoins de ce que l’émetteur comptabilise, du calendrier des transactions, des annulations, des autorisations supplémentaires et de tout retard d’agrégation.",
      "Distinguez les contrôles d’autorisation des événements ultérieurs de la transaction. Un émetteur peut approuver une autorisation alors qu’une capture ultérieure, un pourboire, une livraison partielle ou un ajustement de compensation modifie le montant final. Stripe indique que des pourboires et frais supplémentaires peuvent être comptabilisés plus tard et dépasser une limite de dépenses. Une limite est donc un contrôle au moment de l’autorisation, et non une garantie que les dépenses finales réglées ne pourront jamais la dépasser. La surveillance et le rapprochement doivent comparer les montants autorisés, capturés, compensés et remboursés.",
      "Une politique de contrôle doit pouvoir être examinée : consignez l’objectif métier, le responsable, le montant et l’intervalle de la limite, la devise, le périmètre des marchands, les cas d’utilisation exclus, la date d’entrée en vigueur et l’approbation. Définissez ce qui se passe lors d’un changement de politique et la manière dont les transactions déjà en cours sont évaluées. N’inscrivez pas de clés secrètes, de PAN complets ni de CVC dans les tickets de configuration. Testez les changements de politique dans un environnement de test autorisé, observez l’événement d’autorisation et confirmez la sémantique du prestataire avant le déploiement. Un contrôle qu’on ne peut ni observer ni expliquer est difficile à auditer et risque d’entraîner à la fois une exposition à la fraude et des refus inutiles.",
    ],
    formulas: [
      {
        expression:
          "Marge nominale = limite de l’intervalle − dépenses confirmées dans cet intervalle",
        explanation:
          "Ce calcul n’est valable que si la limite et les dépenses utilisent la même devise, le même intervalle et la même méthode d’agrégation définie par le prestataire.",
        variables: [
          {
            symbol: "L",
            meaning: "La limite configurée pour l’intervalle concerné.",
          },
          {
            symbol: "S",
            meaning: "Les dépenses que l’émetteur impute à cette même limite.",
          },
        ],
        workedCalculation:
          "Pour L = 300 unités et S = 240 unités, la marge nominale est de 60 unités ; une autorisation de 80 unités dépasserait la politique hypothétique de 20 unités.",
      },
    ],
    tables: [
      {
        title: "Contrôle, objectif et risque résiduel",
        headers: ["Contrôle", "Utilité", "N’empêche pas à lui seul"],
        rows: [
          [
            "Plafond de montant et intervalle",
            "Limiter les dépenses prévues du programme",
            "Un ajustement tardif lors de la capture ou une agrégation incorrecte",
          ],
          [
            "Restriction de marchand/catégorie",
            "Limiter les marchands auprès desquels une autorisation est acceptée",
            "Une mauvaise classification, un compte compromis ou une erreur de politique",
          ],
          [
            "Restriction de pays/canal",
            "Réduire l’exposition aux contextes d’utilisation non autorisés",
            "Une défaillance de configuration chez l’émetteur ou le prestataire",
          ],
          [
            "Expiration et suspension",
            "Limiter la période pendant laquelle de nouvelles opérations sont possibles",
            "Les transactions déjà autorisées ou les états de jeton distincts",
          ],
        ],
      },
    ],
    exercise:
      "Avec la limite de 300 unités et les dépenses confirmées de 240 unités, calculez la marge nominale et déterminez comment traiter une demande de 80 unités. Énumérez ensuite trois détails à vérifier auprès du prestataire avant de prédire le résultat réel de l’autorisation.",
    references: [
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.stripeVirtualCards,
    ],
  },
  {
    id: "",
    title:
      "Étude de cas : compromission d’une carte fournisseur et transaction contestée",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Reconstituer un événement présumé d’utilisation abusive d’une carte virtuelle à partir des registres détenus par différents participants.",
      "Distinguer une autorisation d’une transaction capturée pouvant être admissible à une procédure de contestation.",
      "Préserver les éléments de preuve sans exposer de secrets de carte ni affirmer une responsabilité sans fondement.",
    ],
    paragraphs: [
      "Scénario illustratif : une entreprise crée une carte virtuelle assortie d’un budget mensuel pour un fournisseur de logiciels. Un employé signale une transaction inconnue et demande au service d’assistance d’« annuler le paiement par carte ». Ne concluez pas immédiatement que l’identifiant a été volé ou que la transaction peut être contestée. Déterminez d’abord si le registre concerne une autorisation, une capture, un remboursement ou une opération de compensation comptabilisée. Une autorisation en attente et une transaction achevée constituent des éléments différents, et les recours disponibles dépendent du statut, des règles de l’émetteur et du réseau, du droit local et du contrat du programme.",
      "Préservez l’identifiant de carte ou la référence masquée autorisée, les identifiants du titulaire et du programme, le montant, la devise, le libellé du marchand, son identifiant s’il est disponible, le canal, le pays, les horodatages, la réponse d’autorisation et la configuration de contrôle en vigueur à ce moment-là. Conservez intacts les identifiants d’événement de l’émetteur et du processeur. Ne placez pas de PAN complet, de CVC, de code à usage unique ni de clé API secrète dans un ticket d’incident ordinaire. Demandez à l’émetteur ou au prestataire du programme quel type d’identifiant a été soumis et si un jeton a été utilisé ; transmettez les éléments sensibles par leurs canaux autorisés.",
      "Comparez ensuite la demande à l’objectif approuvé et à la politique de contrôle. Le marchand était-il attendu ? Son libellé différait-il de la raison sociale du fournisseur ? Une règle de catégorie ou de pays était-elle active ? Le titulaire ou l’approbateur a-t-il modifié une limite peu avant l’événement ? Ce sont des questions d’enquête, pas des preuves d’un acte répréhensible. Utilisez la piste d’audit de configuration et le registre d’autorisation pertinent de l’émetteur, puis faites correspondre la référence de transaction aux éléments de capture et de compensation. Si l’opération n’a pas été capturée, la procédure de contestation n’est peut-être pas encore disponible.",
      "Les consignes de Stripe relatives aux litiges Issuing indiquent qu’une autorisation ne peut pas être contestée par cette procédure et qu’un litige peut être déposé après l’achèvement de l’autorisation et la capture de la transaction par l’entreprise acquéreuse. Elles décrivent aussi des exigences propres aux réseaux, des délais de fourniture des preuves et le rejet possible des dossiers invalides ou tardifs. Considérez ces indications comme le processus documenté par Stripe, et non comme un délai universel ou une règle de droit. L’émetteur ou le gestionnaire de programme responsable doit fournir la procédure applicable au produit de carte et à la juridiction concernés.",
      "Une note de dossier défendable sépare les faits confirmés des hypothèses : « Le registre de l’émetteur indique une autorisation de 82 unités à 14 h 02 UTC » est un fait si le registre le confirme ; « le compte du fournisseur a été compromis » reste une hypothèse tant que les éléments ne l’étayent pas. Si la transaction a été capturée, suivez rapidement la procédure de contestation de l’émetteur, joignez les éléments pertinents relatifs à la commande, à la livraison, aux accès et à la correspondance, et ne modifiez pas les journaux. Si seule l’autorisation existe, demandez au prestataire quelles options sont possibles pour l’annuler, la laisser expirer ou suspendre la carte. La conclusion doit préciser ce qui est connu, ce qui reste à vérifier, qui est responsable de l’étape suivante et quels éléments pourraient modifier l’analyse.",
    ],
    examples: [
      {
        title: "Séquence de collecte des éléments pour une opération inconnue",
        illustrative: true,
        steps: [
          "Gelez ou restreignez l’identifiant au moyen du contrôle autorisé du prestataire, tout en vérifiant l’effet sur les transactions déjà autorisées.",
          "Faites correspondre l’autorisation et la réponse de l’émetteur à l’événement du processeur au moyen d’identifiants et d’horodatages autorisés.",
          "Déterminez s’il existe des registres de capture et de compensation, puis comparez le montant à tout remboursement ou ajustement.",
          "Si la transaction est admissible, déposez la contestation selon la procédure actuelle de l’émetteur ou du programme et conservez la référence de soumission.",
        ],
        conclusion:
          "Une autorisation suspecte, une transaction capturée et une contestation aboutie sont trois états différents.",
      },
    ],
    exercise:
      "Rédigez un résumé d’incident comportant trois faits confirmés, trois hypothèses, les éléments nécessaires pour vérifier chacune d’elles et le prochain responsable. N’incluez aucun identifiant complet et ne concluez pas à une responsabilité.",
    references: [
      virtualCardReferences.stripeDisputes,
      virtualCardReferences.stripeSpendingControls,
      virtualCardReferences.pciDss,
    ],
  },
  {
    id: "",
    title: "Revue opérationnelle, glossaire et évaluation des connaissances",
    editorialStatus: "research_completed",
    learningObjectives: [
      "Résumer comment l’émission de cartes virtuelles, les contrôles, l’autorisation et le traitement des litiges s’articulent.",
      "S’appuyer sur les sources pour vérifier une conclusion relative aux opérations de cartes virtuelles.",
      "Expliquer pourquoi il faut vérifier la documentation des produits et les règles propres à chaque juridiction.",
    ],
    paragraphs: [
      "Un programme de cartes virtuelles est un dispositif de paiement encadré, et non un simple écran affichant un numéro. L’opérateur doit savoir qui émet l’identifiant, qui contrôle la configuration du programme, comment sont prises les décisions d’autorisation, quels processeurs reçoivent des données et quels registres prouvent la capture et le financement ultérieurs. Une répartition claire des responsabilités évite l’erreur fréquente qui consiste à demander à un prestataire de confirmer un fait que seul un autre participant peut établir.",
      "Les contrôles opérationnels les plus solides sont précis et observables. Définissez qui peut créer des cartes, l’objectif métier associé à chacune, son périmètre de marchands et de montants, ses règles d’expiration et de remplacement, ainsi que les personnes autorisées à la suspendre. Tenez un historique vérifiable des changements de politique et d’accès. Réduisez l’exposition des PAN et des données d’authentification sensibles ; utilisez des parcours d’affichage autorisés, des contrôles d’accès et des procédures d’incident. La tokenisation peut réduire la valeur des données de PAN exposées lorsque la conception du jeton et les restrictions de son domaine s’y prêtent, mais elle n’élimine pas la prise de contrôle de compte, la compromission d’appareil, la faiblesse des approbations, la fraude d’un marchand ni les interruptions de service d’un prestataire.",
      "Lors de l’examen d’une transaction, indiquez l’événement avant de lui attribuer une signification : autorisation, capture, compensation, remboursement, dépôt d’une contestation et résolution du litige sont des étapes distinctes. Vérifiez chaque affirmation auprès du détenteur du registre et préservez l’heure de l’événement, l’heure de réception, la devise, le montant et la référence. Les limites et les contrôles des marchands fonctionnent selon les définitions propres à l’émetteur ; ils ne garantissent pas automatiquement un plafond sur le montant final réglé. Les conditions de contestation et les délais de fourniture des preuves varient selon le réseau, le produit, le contrat et le droit applicable.",
      "Les documents Stripe cités sont des documents produit et illustrent une implémentation particulière de l’émission. EMVCo décrit le cadre et le concept de domaine d’utilisation des jetons de paiement EMV. Le PCI SSC décrit le public visé par PCI DSS et son objectif de base de référence. Le règlement (UE) 2015/751 établit des définitions et des règles statutaires dans son champ d’application juridique. Aucune de ces sources ne prouve à elle seule comment un autre prestataire a configuré une carte ni quelle obligation juridique s’applique à un client donné. Pour les décisions de production, confirmez la documentation actuelle de l’émetteur ou du programme et obtenez, si nécessaire, les conseils de professionnels compétents en conformité ou en droit.",
      "L’évaluation vise à démontrer votre raisonnement, et non à réciter un slogan. Une bonne réponse identifie l’identifiant et l’événement exacts, cite le registre qui l’étaye, nomme une limite et indique quels éléments pourraient invalider la conclusion. Si un paramètre propre au prestataire ou une règle juridictionnelle est inconnu, indiquez-le et demandez une documentation faisant autorité. Ne remplacez pas les preuves par l’assurance et ne présentez pas cette leçon comme un conseil financier, juridique ou de sécurité adapté à une situation individuelle.",
    ],
    definitions: [
      {
        term: "Autorisation",
        explanation:
          "Décision de l’émetteur à propos d’une demande soumise ; une approbation ne prouve pas à elle seule la capture, le règlement ou l’issue d’un litige.",
      },
      {
        term: "Capture",
        explanation:
          "Soumission d’achèvement par le marchand ou le processeur qui suit ou accompagne l’autorisation selon le parcours applicable.",
      },
      {
        term: "Heure de prise d’effet du contrôle",
        explanation:
          "Heure à laquelle il est établi qu’une politique ou un état d’identifiant s’applique ; elle doit être comparée à l’heure de l’événement de transaction.",
      },
      {
        term: "Détenteur du registre de preuve",
        explanation:
          "Participant dont le registre faisant autorité peut confirmer un événement ou un statut donné.",
      },
    ],
    tables: [
      {
        title: "Liste de vérification finale des éléments de preuve",
        headers: ["Question", "Élément de preuve", "Limite à préciser"],
        rows: [
          [
            "Quel identifiant a été utilisé ?",
            "Registre de l’émetteur ou du service de jetons",
            "Un numéro masqué seul peut ne pas révéler le type de jeton",
          ],
          [
            "Le contrôle était-il actif ?",
            "Configuration versionnée et horodatage de prise d’effet",
            "Le paramètre actuel peut différer de celui en vigueur au moment de l’événement",
          ],
          [
            "La transaction a-t-elle été achevée ?",
            "Registre de capture ou de compensation",
            "Une autorisation ne prouve pas une capture",
          ],
          [
            "Peut-elle être contestée ?",
            "Admissibilité selon l’émetteur ou le programme et procédure réseau actuelle",
            "Un exemple de prestataire n’est pas une règle juridique universelle",
          ],
        ],
      },
    ],
    exercise:
      "Choisissez une affirmation de l’étude de cas et formulez une conclusion réfutable : citez le registre à l’appui, nommez une explication alternative et indiquez quels éléments invalideraient votre conclusion.",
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
    prompt:
      "Qu’établit le terme « virtuelle » à propos d’une carte de paiement ?",
    options: [
      "L’identifiant est représenté et géré sous forme numérique plutôt que sous la forme d’une carte physique en plastique.",
      "L’identifiant utilise un réseau de paiement distinct.",
      "Chaque transaction est automatiquement tokenisée.",
      "L’émetteur ne participe pas à l’autorisation.",
    ],
    answer:
      "L’identifiant est représenté et géré sous forme numérique plutôt que sous la forme d’une carte physique en plastique.",
    explanation:
      "« Virtuelle » décrit la forme de l’identifiant. Cela ne crée pas un nouveau circuit et ne garantit ni la tokenisation ni l’absence de risque.",
  },
  {
    type: "multiple-choice",
    prompt:
      "Quel participant est le plus directement responsable de la décision d’autorisation côté compte ?",
    options: [
      "L’émetteur",
      "Le marchand",
      "L’employeur du titulaire de la carte",
      "La passerelle de paiement",
    ],
    answer: "L’émetteur",
    explanation:
      "L’émetteur assume les fonctions d’autorisation et de compte qui lui incombent, même si le parcours technique exact peut faire intervenir des processeurs.",
  },
  {
    type: "true-false",
    prompt: "Toute carte virtuelle est un jeton de paiement EMV.",
    answer: false,
    explanation:
      "Une carte virtuelle peut utiliser un PAN. Un jeton de paiement EMV est une valeur distincte qui remplace un PAN dans les transactions prises en charge.",
  },
  {
    type: "multiple-choice",
    prompt:
      "Quel élément de preuve confirme le mieux qu’une politique de dépenses au niveau du titulaire était active au moment de l’autorisation ?",
    options: [
      "La configuration versionnée du contrôle avec son horodatage de prise d’effet",
      "Une capture d’écran des seuls paramètres du jour",
      "Le logo du marchand",
      "Le visuel numérique de la carte",
    ],
    answer:
      "La configuration versionnée du contrôle avec son horodatage de prise d’effet",
    explanation:
      "Le paramètre actuel peut différer de la politique en vigueur au moment de l’événement ; consultez un historique de configuration vérifiable.",
  },
  {
    type: "number",
    prompt:
      "Un plafond hebdomadaire hypothétique est de 300 unités et les dépenses confirmées pour ce même intervalle sont de 240 unités. Quelle est la marge nominale ?",
    answer: 60,
    explanation:
      "300 − 240 = 60 unités, à condition d’utiliser la même devise, le même intervalle et la même méthode d’agrégation des dépenses définie par le prestataire.",
  },
  {
    type: "multiple-choice",
    prompt:
      "Pourquoi une limite d’autorisation de 300 unités ne garantit-elle pas toujours que les dépenses finales réglées resteront inférieures à 300 ?",
    options: [
      "Des ajustements ultérieurs à la capture, des pourboires, des frais ou des règles d’agrégation peuvent modifier le montant comptabilisé.",
      "Une limite d’autorisation s’applique toujours uniquement aux cartes physiques.",
      "Les contrôles des marchands ne sont jamais vérifiés.",
      "Tous les émetteurs ignorent la devise.",
    ],
    answer:
      "Des ajustements ultérieurs à la capture, des pourboires, des frais ou des règles d’agrégation peuvent modifier le montant comptabilisé.",
    explanation:
      "Les contrôles au moment de l’autorisation dépendent de la sémantique du prestataire et peuvent ne pas contraindre tous les ajustements ultérieurs de transaction.",
  },
  {
    type: "true-false",
    prompt:
      "Une autorisation en attente peut toujours être soumise comme contestation de transaction.",
    answer: false,
    explanation:
      "Les consignes Issuing de Stripe indiquent qu’une autorisation ne peut pas être contestée dans son parcours ; vérifiez la procédure du prestataire concerné.",
  },
  {
    type: "multiple-choice",
    prompt:
      "Quelle affirmation sur PCI DSS est étayée par la présentation du PCI SSC ?",
    options: [
      "Cette norme fournit une base de référence aux entités qui manipulent des données de compte de carte ou qui peuvent affecter l’environnement de données des titulaires.",
      "Les cartes virtuelles sont automatiquement exclues de son périmètre.",
      "Elle remplace les règles opérationnelles des émetteurs et des réseaux.",
      "Elle garantit qu’aucune fraude au paiement ne peut se produire.",
    ],
    answer:
      "Cette norme fournit une base de référence aux entités qui manipulent des données de compte de carte ou qui peuvent affecter l’environnement de données des titulaires.",
    explanation:
      "Le PCI SSC décrit l’objectif de base de référence et le public visé ; le périmètre dépend de l’environnement réel des données et de son évaluation.",
  },
  {
    type: "short-answer",
    prompt:
      "Citez deux états de transaction qui ne doivent pas être traités comme des synonymes lors de l’analyse d’un débit sur carte virtuelle.",
    answer: "autorisation et capture",
    explanation:
      "L’autorisation consigne une décision de l’émetteur ; la capture est une soumission ultérieure ou combinée d’achèvement. La compensation, le règlement, les remboursements et les litiges sont également distincts.",
  },
  {
    type: "multiple-choice",
    prompt:
      "Quelle est la meilleure réaction si le programme ne sait pas quel participant détient le registre de preuve d’un événement contesté ?",
    options: [
      "Consigner l’incertitude et interroger l’émetteur, le processeur, l’acquéreur ou le prestataire de jetons qui détient le registre faisant autorité.",
      "Deviner en fonction de la marque affichée dans l’application.",
      "Copier le numéro complet de la carte dans une conversation avec l’assistance.",
      "Supposer que la transaction est frauduleuse.",
    ],
    answer:
      "Consigner l’incertitude et interroger le participant qui détient le registre faisant autorité.",
    explanation:
      "Une enquête défendable distingue les faits confirmés des suppositions, réduit au minimum les données sensibles et adresse chaque question au détenteur du registre concerné.",
  },
];

export const authoredVirtualCardOperationsFrLesson = {
  courseId: "payments-virtual-cards",
  lessonId,
  language: "fr" as const,
  pages: pages.map((page, index) => ({
    ...page,
    id: `${lessonId}-authored-page-${index + 1}-fr`,
  })) as [LessonPage, LessonPage, LessonPage, LessonPage, LessonPage],
  questions: questions.map((question, index) => ({
    ...question,
    id: `${lessonId}-authored-q${index + 1}-fr`,
  })),
};
