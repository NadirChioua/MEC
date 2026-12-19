import type { HrefLang } from "@/lib/seo";
import { intlLandingPages } from "./landing-pages-intl";

export type SeoLandingPage = {
  slug: string;
  /** pages sharing a group are language versions of each other (hreflang) */
  group: string;
  /** page language, French by default */
  locale?: HrefLang;
  /** full <title>, without the site suffix (falls back to title) */
  seoTitle?: string;
  eyebrow: string;
  title: string;
  description: string;
  intro: string;
  imageSrc: string;
  imageAlt: string;
  outcomes: string[];
  sections: { title: string; text: string; items?: string[] }[];
  process: { title: string; text: string }[];
  faq: { question: string; answer: string }[];
  relatedServices: string[];
  keywords: string[];
};

export const seoLandingPages: SeoLandingPage[] = [
  {
    slug: "cabinet-comptable-tanger",
    group: "comptable",
    seoTitle: "Cabinet comptable à Tanger : fiduciaire et fiscalité | MEC",
    eyebrow: "Cabinet comptable à Tanger",
    title: "Cabinet comptable et fiduciaire à Tanger pour entreprises et investisseurs",
    description:
      "Cabinet comptable et fiduciaire à Tanger : tenue comptable, bilans, déclarations fiscales, paie et reporting pour PME, filiales et investisseurs.",
    intro:
      "Vous cherchez un comptable à Tanger qui tienne vos comptes à jour, respecte vos échéances fiscales et vous explique vos chiffres ? Morocco Europe Consulting est un cabinet comptable et de conseil basé à Tanger. Nous accompagnons dirigeants, PME, filiales de groupes étrangers et investisseurs dans la tenue comptable, la fiscalité, la paie et le reporting, avec une approche claire et confidentielle.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Cabinet comptable à Tanger pour la gestion financière des entreprises",
    outcomes: ["Comptes et échéances maîtrisés", "Reporting lisible pour la direction", "Interlocuteur local à Tanger", "Coordination Maroc-Europe"],
    sections: [
      {
        title: "Ce que fait notre cabinet comptable à Tanger",
        text: "Un cabinet comptable, ou fiduciaire comme on dit souvent au Maroc, prend en charge les obligations comptables, fiscales et sociales de l’entreprise. Chez MEC, la mission couvre la tenue et la révision des comptes, la préparation des bilans et des liasses fiscales, les déclarations périodiques et la paie, avec un calendrier d’échéances suivi pour vous.",
        items: ["Tenue et révision comptable", "Bilans et liasses fiscales", "Déclarations de TVA et d’IS", "Paie et déclarations sociales", "Calendrier d’échéances"]
      },
      {
        title: "Une comptabilité utile à la direction",
        text: "Au-delà de la tenue des comptes, nous organisons l’information pour expliquer la marge, la trésorerie, les écarts et les engagements. Le reporting est adapté à la taille de l’entreprise et au rythme de décision du dirigeant, avec des tableaux de bord que la direction lit réellement.",
        items: ["Reporting mensuel", "Tableaux de bord de direction", "Suivi de trésorerie", "Analyse des coûts et des marges"]
      },
      {
        title: "Fiscalité d’entreprise à Tanger",
        text: "La comptabilité et la fiscalité vont ensemble. Nous préparons les déclarations à partir de comptes justes, suivons les échéances et signalons à l’avance les points qui demandent une décision. Pour les questions juridiques ou les situations particulières, nous travaillons avec les conseils de l’entreprise."
      },
      {
        title: "PME, filiales et projets internationaux",
        text: "Nous intervenons auprès d’entreprises marocaines et de structures internationales présentes à Tanger. Les missions peuvent intégrer le suivi des flux avec l’Europe, la préparation budgétaire, l’analyse des coûts et un reporting au format attendu par une maison mère.",
        items: ["PME et dirigeants", "Filiales de groupes étrangers", "Importateurs et exportateurs", "Sociétés en création ou restructuration"]
      },
      {
        title: "Changer de comptable sans perdre le fil",
        text: "Reprendre un dossier comptable demande de la méthode : inventaire des pièces, reprise des soldes, échéances en cours et accès aux plateformes. Nous établissons un plan de reprise avec vous pour que le changement de cabinet se fasse sans retard de déclaration."
      },
      {
        title: "Comment se passe le suivi au quotidien",
        text: "Vous transmettez vos pièces au fil du mois, nous les enregistrons et les contrôlons, puis nous revenons vers vous avec les questions utiles avant chaque échéance. Un point régulier permet de revoir les chiffres, les écarts et les décisions à prendre, sans attendre la clôture annuelle pour découvrir un problème."
      },
      {
        title: "Tanger : proximité locale, lecture internationale",
        text: "Notre implantation à Tanger facilite les échanges avec les entreprises de la région Tanger-Tétouan-Al Hoceïma, les acteurs industriels et logistiques, ainsi qu’avec les investisseurs qui développent une activité entre le Maroc et l’Europe."
      }
    ],
    process: [
      { title: "Diagnostic", text: "Analyse de votre organisation, de vos obligations et de vos priorités." },
      { title: "Plan de reprise", text: "Calendrier, responsabilités, documents et méthode de reporting." },
      { title: "Mise en œuvre", text: "Production, contrôles, déclarations et échanges avec la direction." },
      { title: "Pilotage", text: "Revue régulière des chiffres, écarts, risques et actions." }
    ],
    faq: [
      { question: "Quels services comptables propose MEC à Tanger ?", answer: "MEC propose notamment tenue et révision comptable, bilans, liasses fiscales, déclarations, paie, suivi des échéances, reporting financier et tableaux de bord de direction." },
      { question: "Quelle différence entre un cabinet comptable et une fiduciaire ?", answer: "Au Maroc, le mot fiduciaire désigne couramment un cabinet qui prend en charge la comptabilité, la fiscalité et souvent la paie d’entreprises. C’est ce que couvre la mission comptable de MEC à Tanger." },
      { question: "Peut-on changer de comptable en cours d’année ?", answer: "Oui. Nous établissons un plan de reprise : pièces, soldes, échéances en cours et accès, pour éviter tout retard de déclaration pendant la transition." },
      { question: "Travaillez-vous avec les filiales étrangères ?", answer: "Oui. MEC accompagne des structures marocaines et internationales, notamment sur le reporting, les flux Maroc-Europe et la coordination administrative, financière et fiscale." },
      { question: "Quels documents faut-il pour commencer ?", answer: "En général : les derniers états financiers, les déclarations récentes, les relevés bancaires et les accès utiles. La liste exacte dépend de votre situation ; nous la précisons lors du premier échange." },
      { question: "Peut-on commencer par un diagnostic ?", answer: "Oui. Un premier échange permet de cadrer le périmètre, les documents disponibles, les urgences et la fréquence de suivi adaptée." }
    ],
    relatedServices: ["comptabilite", "gestion-entreprise", "conseil-financier"],
    keywords: ["cabinet comptable Tanger", "comptable Tanger", "fiduciaire Tanger", "comptabilité Tanger", "fiscalité entreprise Tanger", "tenue comptable Tanger"]
  },
  {
    slug: "creation-entreprise-maroc",
    group: "creation",
    seoTitle: "Création d’entreprise au Maroc : accompagnement de A à Z | MEC",
    eyebrow: "Création et structuration",
    title: "Création d’entreprise au Maroc : un accompagnement structuré",
    description:
      "Préparez la création de votre entreprise au Maroc avec un diagnostic financier, comptable, fiscal et administratif adapté à votre projet.",
    intro:
      "Créer une entreprise exige d’aligner activité, associés, gouvernance, financement, banque, fiscalité et obligations sociales. MEC structure ces décisions, prépare le calendrier et coordonne les informations nécessaires avec les professionnels juridiques et administratifs concernés.",
    imageSrc: "/images/generated/mec-strategy-meeting.webp",
    imageAlt: "Accompagnement professionnel à la création d’une entreprise au Maroc",
    outcomes: ["Projet cadré avant le dépôt", "Financement et flux documentés", "Calendrier administratif lisible", "Démarrage comptable anticipé"],
    sections: [
      { title: "Transformer l’idée en dossier cohérent", text: "Nous clarifions l’activité, les associés, la gouvernance, le budget et les flux attendus. Cette base permet aux intervenants juridiques et administratifs de préparer un dossier cohérent avec le fonctionnement réel de l’entreprise.", items: ["Modèle économique et budget", "Gouvernance et pouvoirs", "Besoins de financement", "Organisation comptable et fiscale"] },
      { title: "Préparer les décisions avant la première facture", text: "La banque, la TVA, la paie, les contrats, les justificatifs et le reporting doivent être anticipés. MEC organise une checklist de lancement et accompagne la mise en place des outils de gestion." },
      { title: "Une coordination pluridisciplinaire", text: "Lorsque le dossier nécessite un acte ou un avis juridique, nous travaillons avec le notaire ou l’avocat compétent. Chaque sujet est orienté vers le bon professionnel, avec un suivi global du projet." }
    ],
    process: [
      { title: "Cadrage du projet", text: "Activité, associés, marché, budget et calendrier." },
      { title: "Structuration", text: "Scénarios de gouvernance, financement et organisation." },
      { title: "Coordination", text: "Pièces, intervenants, formalités et suivi des étapes." },
      { title: "Démarrage", text: "Comptabilité, fiscalité, paie, trésorerie et tableau de bord." }
    ],
    faq: [
      { question: "Quelles sont les premières décisions pour créer une entreprise au Maroc ?", answer: "Il faut d’abord clarifier l’activité, les associés, la gouvernance, le financement, le siège et le calendrier. La forme juridique doit découler de ces éléments." },
      { question: "MEC remplace-t-il l’avocat ou le notaire ?", answer: "Non. MEC structure les dimensions financières, comptables et opérationnelles et coordonne, lorsque nécessaire, avec les professionnels habilités pour les actes et avis juridiques." },
      { question: "Pouvez-vous accompagner le démarrage après la création ?", answer: "Oui. L’accompagnement peut continuer avec la comptabilité, les déclarations, la trésorerie, le reporting et le pilotage de l’activité." }
    ],
    relatedServices: ["gestion-entreprise", "comptabilite", "accompagnement-personnalise"],
    keywords: ["création entreprise Maroc", "créer société Maroc", "accompagnement création société Maroc", "cabinet création entreprise Maroc"]
  },
  {
    slug: "implantation-entreprise-maroc",
    group: "implantation",
    seoTitle: "Implantation d’entreprise étrangère au Maroc (filiale, succursale) | MEC",
    eyebrow: "Développement Maroc-Europe",
    title: "Implantation d’une entreprise étrangère au Maroc",
    description:
      "Filiale, succursale ou bureau au Maroc : MEC prépare le volet financier, fiscal et comptable de votre implantation et coordonne les étapes depuis Tanger.",
    intro:
      "Une implantation réussie relie la stratégie du groupe à la réalité marocaine : structure, financement, flux, fiscalité, banque, ressources humaines et reporting. MEC aide les entreprises européennes à cadrer ces sujets et à coordonner leur mise en œuvre au Maroc.",
    imageSrc: "/images/generated/mec-morocco-europe-bridge.webp",
    imageAlt: "Implantation d’une entreprise européenne au Maroc avec accompagnement MEC",
    outcomes: ["Scénario d’implantation comparé", "Flux Maroc-Europe cartographiés", "Risques et obligations identifiés", "Feuille de route opérationnelle"],
    sections: [
      { title: "Choisir un modèle d’implantation adapté", text: "Filiale, succursale, bureau de liaison ou partenariat ne répondent pas aux mêmes objectifs. L’analyse doit intégrer contrôle, responsabilité, activité locale, facturation, recrutement, financement et perspectives de développement." },
      { title: "Sécuriser les financements et les flux transfrontaliers", text: "Les apports, prêts, services intragroupe, dividendes et autres paiements doivent être documentés. Une cartographie des flux permet d’anticiper les traitements bancaires, comptables, fiscaux et réglementaires.", items: ["Capital et comptes courants", "Contrats et facturation intragroupe", "Trésorerie et banque", "Justificatifs de financement en devises"] },
      { title: "Construire le dispositif de pilotage", text: "Avant le démarrage, définissez le plan comptable, la fréquence de clôture, les indicateurs, les responsabilités et le format de reporting vers l’Europe. La qualité de ces fondations détermine la lisibilité des premiers mois." }
    ],
    process: [
      { title: "Faisabilité", text: "Objectifs, activités, contraintes et scénarios." },
      { title: "Structuration", text: "Finance, fiscalité, banque, gouvernance et reporting." },
      { title: "Installation", text: "Calendrier, prestataires, documents et contrôles." },
      { title: "Suivi", text: "Clôture, trésorerie, conformité et décisions de croissance." }
    ],
    faq: [
      { question: "Comment une entreprise européenne peut-elle s’implanter au Maroc ?", answer: "Plusieurs options existent selon l’activité et les objectifs. Une étude de faisabilité doit comparer structure, gouvernance, fiscalité, financement, recrutement et obligations réglementaires." },
      { question: "Pourquoi documenter les flux entre la maison mère et le Maroc ?", answer: "La documentation clarifie la nature des paiements, leur traitement comptable et fiscal, les justificatifs bancaires et les responsabilités entre entités." },
      { question: "MEC accompagne-t-il le reporting vers l’Europe ?", answer: "Oui. MEC peut structurer la clôture, les tableaux de bord et le reporting financier afin de relier les exigences du groupe aux données de la structure marocaine." }
    ],
    relatedServices: ["implantation-internationale", "commerce-maroc-europe", "conseil-financier"],
    keywords: ["implantation entreprise Maroc", "entreprise étrangère Maroc", "investir au Maroc entreprise", "filiale Maroc", "conseil implantation Maroc"]
  },
  {
    slug: "creation-entreprise-maroc-mre",
    group: "mre",
    seoTitle: "Créer son entreprise au Maroc depuis l’Europe (MRE) | MEC Tanger",
    eyebrow: "MRE et investisseurs de la diaspora",
    title: "Créer son entreprise au Maroc quand on vit en Europe",
    description:
      "Vous vivez en France, en Belgique ou en Espagne ? MEC structure votre société au Maroc, documente les fonds venus d’Europe et suit le dossier depuis Tanger.",
    intro:
      "Créer une entreprise au Maroc à distance pose une question simple : qui suit réellement le dossier sur place ? Morocco Europe Consulting, cabinet financier et comptable basé à Tanger, organise le projet étape par étape, documente le financement venu d’Europe et travaille avec le notaire ou l’avocat compétent lorsque le dossier nécessite un acte juridique. Vous gardez un interlocuteur dédié, du premier échange au démarrage de l’activité.",
    imageSrc: "/images/generated/mec-morocco-europe-bridge.webp",
    imageAlt: "Accompagnement des Marocains résidant à l’étranger pour créer une entreprise au Maroc",
    outcomes: ["Un interlocuteur dédié à Tanger", "Fonds venus d’Europe documentés", "Étapes et pièces connues à l’avance", "Notaire ou avocat pour les actes"],
    sections: [
      {
        title: "Préparer le projet avant d’envoyer le moindre virement",
        text: "Activité, associés, gouvernance, budget, siège et calendrier : ces décisions déterminent la forme juridique et l’organisation du dossier. Nous les clarifions avec vous à distance, puis nous fixons la liste des pièces à réunir et l’ordre des démarches.",
        items: ["Activité et associés", "Forme juridique adaptée au projet", "Budget de lancement", "Calendrier des démarches"]
      },
      {
        title: "Documenter les fonds envoyés depuis l’Europe",
        text: "Pour un investissement financé depuis l’étranger, la traçabilité des devises est un sujet central. Le circuit des fonds est défini avant le premier transfert (capital, compte courant d’associé ou autre mécanisme), et les justificatifs bancaires sont conservés dès le départ.",
        items: ["Ordres de virement et avis de crédit", "Attestations bancaires", "Conventions entre associés", "Justification future des revenus ou d’une cession"]
      },
      {
        title: "Un suivi sur place, sans multiplier les intermédiaires",
        text: "MEC coordonne les informations entre vous, la banque, l’administration et les professionnels du droit. Lorsque le dossier nécessite un acte ou un avis juridique, nous travaillons avec le notaire ou l’avocat compétent. Après la création, l’accompagnement peut se poursuivre en comptabilité, déclarations et reporting."
      }
    ],
    process: [
      { title: "Premier échange à distance", text: "Votre projet, vos contraintes, vos questions." },
      { title: "Structuration", text: "Forme juridique, financement, flux et calendrier." },
      { title: "Coordination à Tanger", text: "Pièces, intervenants, formalités et suivi." },
      { title: "Démarrage", text: "Comptabilité, fiscalité, banque et tableau de bord." }
    ],
    faq: [
      { question: "Peut-on créer une société au Maroc sans y résider ?", answer: "Oui, c’est un cas fréquent pour les Marocains résidant à l’étranger. Les pièces exactes et les éventuelles procurations dépendent de la situation ; elles sont listées dès le cadrage du projet et validées avec les professionnels compétents." },
      { question: "Comment envoyer le capital depuis l’Europe ?", answer: "Le circuit des fonds doit être défini avant le premier virement et documenté : ordres de virement, avis de crédit et attestations bancaires. Cette discipline facilite la justification de l’investissement et le traitement futur des revenus." },
      { question: "MEC remplace-t-il le notaire ou l’avocat ?", answer: "Non. MEC structure les dimensions financières, comptables et opérationnelles et coordonne avec le notaire ou l’avocat lorsque le dossier nécessite un acte ou un avis juridique." },
      { question: "Faut-il se déplacer à Tanger ?", answer: "Le premier échange et une grande partie du suivi se font à distance. Notre équipe vous reçoit aussi sur rendez-vous au centre de Tanger lorsque vous êtes au Maroc." }
    ],
    relatedServices: ["implantation-internationale", "accompagnement-personnalise", "comptabilite"],
    keywords: ["création entreprise Maroc MRE", "MRE investir au Maroc", "créer une société au Maroc depuis la France", "créer une société au Maroc depuis la Belgique", "investir au Maroc depuis l’étranger"]
  },
  {
    slug: "creation-sarl-maroc",
    group: "sarl",
    seoTitle: "Création SARL et SARL AU au Maroc : étapes et capital | MEC",
    eyebrow: "Création de SARL et SARL AU",
    title: "Création d’une SARL ou SARL AU au Maroc : étapes, capital et accompagnement",
    description:
      "Créer ou ouvrir une SARL ou SARL AU au Maroc : choix de la structure, capital, étapes de création dans l’ordre et comptabilité prête dès le démarrage.",
    intro:
      "La création d’une SARL au Maroc est la voie la plus courante pour lancer une PME ou une activité indépendante. La SARL peut compter un associé unique (SARL AU, aussi écrite SARLAU) ou plusieurs associés, dans la limite de cinquante. Depuis la loi n° 21-19 de 2019, le capital minimum n’est plus imposé : il est fixé librement par les associés. Ouvrir une SARL se joue surtout sur l’ordre des décisions : activité, associés, gérance, capital, siège, puis formalités. MEC prépare ce cadrage, suit les étapes et met la comptabilité en place dès le premier mois.",
    imageSrc: "/images/generated/mec-strategy-meeting.webp",
    imageAlt: "Préparation du dossier de création d’une SARL au Maroc",
    outcomes: ["Structure choisie selon le projet", "Dossier cohérent avant dépôt", "Étapes suivies dans le bon ordre", "Comptabilité prête au démarrage"],
    sections: [
      {
        title: "SARL ou SARL AU : laquelle choisir ?",
        text: "La SARL AU convient à l’entrepreneur qui lance seul son activité : il garde le contrôle des décisions et peut ouvrir le capital plus tard. La SARL à plusieurs associés convient aux projets portés à deux ou plus, ou avec un investisseur. Dans les deux cas, le nombre d’associés, la répartition du capital, les pouvoirs du gérant et les règles de décision et de sortie se décident avant la rédaction des statuts.",
        items: ["Associé unique ou plusieurs associés", "Répartition du capital", "Pouvoirs du gérant", "Règles de décision et de sortie"]
      },
      {
        title: "Capital minimum d’une SARL au Maroc",
        text: "La loi n° 21-19 a supprimé le capital minimum légal de la SARL : les associés fixent librement son montant. Un capital trop faible peut toutefois gêner l’ouverture du compte bancaire, la relation avec les fournisseurs ou une demande de financement. Nous aidons à fixer un montant cohérent avec les besoins réels de démarrage et le budget des premiers mois."
      },
      {
        title: "Les étapes de création d’une société au Maroc",
        text: "Le parcours commence en général par le certificat négatif délivré par l’OMPIC, qui réserve la dénomination. Suivent les statuts, le dépôt et la libération du capital, l’enregistrement, l’immatriculation au registre du commerce, les identifiants fiscaux (IF, ICE, taxe professionnelle) et l’affiliation à la CNSS. Les pièces exactes varient selon la situation et doivent être confirmées avant dépôt, auprès du CRI ou des organismes compétents.",
        items: ["Certificat négatif (OMPIC)", "Statuts et capital", "Enregistrement et registre du commerce", "IF, ICE, taxe professionnelle", "Affiliation CNSS"]
      },
      {
        title: "Ouvrir une SARL depuis l’étranger",
        text: "Un associé qui vit en Europe peut créer sa SARL au Maroc. Les pièces à fournir et les éventuelles procurations dépendent de sa situation ; nous les listons dès le cadrage et les faisons vérifier par le notaire ou l’avocat compétent. L’associé suit le dossier à distance, avec un interlocuteur unique à Tanger."
      },
      {
        title: "Démarrer sans retard après l’immatriculation",
        text: "Banque, TVA, facturation, paie et reporting doivent être prêts avant la première facture. MEC organise une checklist de lancement et peut prendre en charge la comptabilité et les déclarations dès le premier mois. Pour les actes juridiques, nous travaillons avec le notaire ou l’avocat compétent."
      }
    ],
    process: [
      { title: "Cadrage", text: "Activité, associés, gérance, capital et siège." },
      { title: "Dossier", text: "Dénomination, statuts et pièces des associés." },
      { title: "Formalités", text: "Enregistrement, immatriculation et identifiants." },
      { title: "Démarrage", text: "Banque, comptabilité, TVA et paie." }
    ],
    faq: [
      { question: "Quel capital minimum pour une SARL au Maroc ?", answer: "Depuis la loi n° 21-19 de 2019, la SARL n’a plus de capital minimum légal : il est fixé librement par les associés. Le montant doit néanmoins rester cohérent avec les besoins réels de démarrage." },
      { question: "Quelle différence entre SARL et SARL AU ?", answer: "La SARL AU compte un seul associé, la SARL classique en compte plusieurs, jusqu’à cinquante. Le fonctionnement est proche ; les règles de décision et de sortie changent avec le nombre d’associés." },
      { question: "Quelles sont les étapes pour ouvrir une SARL au Maroc ?", answer: "En général : certificat négatif, statuts, dépôt du capital, enregistrement, registre du commerce, identifiants fiscaux et affiliation CNSS. Les pièces exactes se confirment selon le dossier." },
      { question: "Peut-on créer une SARL au Maroc en vivant à l’étranger ?", answer: "Oui. Les pièces et les éventuelles procurations dépendent de la situation de l’associé ; nous les listons au cadrage et les faisons vérifier par les professionnels compétents." },
      { question: "Combien de temps faut-il pour créer une SARL ?", answer: "Le délai dépend surtout de la préparation du dossier et des pièces disponibles. Un projet bien cadré avant le dépôt avance plus vite ; nous établissons un calendrier réaliste dès le premier échange." },
      { question: "MEC s’occupe-t-il aussi de la comptabilité après la création ?", answer: "Oui. L’accompagnement peut continuer avec la tenue comptable, les déclarations fiscales et sociales, la paie, la trésorerie et le reporting." }
    ],
    relatedServices: ["comptabilite", "gestion-entreprise", "accompagnement-personnalise"],
    keywords: ["création SARL Maroc", "création SARL AU", "ouvrir une SARL au Maroc", "capital minimum SARL Maroc", "étapes création société Maroc", "SARL au Maroc"]
  },
  {
    slug: "conseil-fiscal-tanger",
    group: "fiscal",
    seoTitle: "Conseil fiscal à Tanger : TVA, IS et déclarations | MEC",
    eyebrow: "Conseil fiscal",
    title: "Conseil fiscal et déclarations d’entreprise à Tanger",
    description:
      "TVA, IS, retenues à la source et flux avec l’Europe : MEC organise le calendrier fiscal de votre entreprise à Tanger et sécurise vos déclarations.",
    intro:
      "Un conseil fiscal d’entreprise au Maroc couvre trois choses : tenir le calendrier des déclarations (TVA, impôt sur les sociétés, impôt sur le revenu des salariés, retenues à la source), vérifier que chaque opération est traitée correctement, et anticiper les effets de la loi de finances. Morocco Europe Consulting, cabinet basé à Tanger, prépare vos déclarations, suit les télédéclarations et vous alerte avant chaque échéance, en particulier lorsque votre entreprise travaille avec l’Europe.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Suivi des déclarations fiscales d’une entreprise à Tanger",
    outcomes: ["Calendrier fiscal maîtrisé", "Déclarations préparées et suivies", "Flux Maroc-Europe analysés", "Alertes avant les échéances"],
    sections: [
      {
        title: "Les impôts d’une société au Maroc",
        text: "Une société marocaine déclare plusieurs impôts, chacun avec sa périodicité et ses règles. La liste exacte dépend de l’activité, du chiffre d’affaires et du régime de l’entreprise : nous la fixons avec vous dès le premier échange, avant de construire le calendrier.",
        items: ["TVA : déclarations mensuelles ou trimestrielles selon le régime", "Impôt sur les sociétés : acomptes et déclaration annuelle", "Impôt sur le revenu des salariés, retenu sur la paie", "Retenues à la source sur certains paiements", "Liasse fiscale et états de synthèse annuels"]
      },
      {
        title: "Un calendrier déclaratif tenu toute l’année",
        text: "Chaque obligation a sa date. Nous construisons le calendrier de votre entreprise, indiquons qui fournit quelle pièce et quand, préparons les déclarations et suivons les télédéclarations sur les services en ligne de la DGI. Vous êtes prévenu avant chaque échéance, pas après.",
        items: ["Calendrier partagé des échéances", "Liste des pièces à fournir chaque mois", "Contrôle avant télédéclaration", "Archivage des accusés de dépôt"]
      },
      {
        title: "Les flux avec l’Europe, analysés avant la facture",
        text: "Une société qui facture des clients européens, reçoit des services intragroupe ou paie un prestataire non résident ne présente pas les mêmes enjeux qu’une activité purement locale. Les conventions fiscales signées par le Maroc avec la France, la Belgique, l’Espagne ou les Pays-Bas doivent être lues au regard des flux réels. Nous cartographions contrats et paiements, puis faisons valider le traitement applicable.",
        items: ["Facturation de clients européens", "Services et refacturations intragroupe", "Paiements à des non-résidents", "Conventions fiscales"]
      },
      {
        title: "Déclarations en retard et contrôle fiscal",
        text: "Un dossier en retard se reprend dans l’ordre : inventaire des déclarations déposées et manquantes, priorités, pièces à réunir, puis plan de régularisation. En cas de contrôle ou de demande de l’administration, nous préparons les justificatifs, organisons les réponses et coordonnons avec l’avocat fiscaliste lorsque le dossier le demande."
      },
      {
        title: "Chaque loi de finances, traduite pour votre entreprise",
        text: "La loi de finances modifie chaque année une partie des règles. Nous identifions les mesures qui concernent réellement votre activité et adaptons vos prévisions et votre organisation. Les choix fiscaux complexes sont validés selon votre situation, avec les professionnels habilités lorsque c’est nécessaire."
      },
      {
        title: "Conseil fiscal ou représentation fiscale ?",
        text: "Le conseil fiscal s’adresse aux sociétés établies au Maroc. Une entreprise étrangère qui facture des clients marocains sans y être établie relève plutôt de la représentation fiscale, que MEC assure aussi."
      }
    ],
    process: [
      { title: "Diagnostic", text: "Obligations, retards éventuels et risques." },
      { title: "Calendrier", text: "Échéances, responsables et pièces à fournir." },
      { title: "Déclarations", text: "Préparation, contrôle et télédéclaration." },
      { title: "Veille", text: "Loi de finances et alertes avant échéance." }
    ],
    faq: [
      { question: "Quelles déclarations fiscales une société doit-elle déposer au Maroc ?", answer: "En général : la TVA, l’impôt sur les sociétés et ses acomptes, l’impôt sur le revenu des salariés, certaines retenues à la source et la liasse fiscale annuelle. La liste exacte et la périodicité dépendent de l’activité et du régime de l’entreprise." },
      { question: "La TVA se déclare-t-elle chaque mois ou chaque trimestre ?", answer: "Cela dépend du régime de l’entreprise, lié notamment à son chiffre d’affaires. Nous vérifions votre régime au démarrage de la mission et l’intégrons au calendrier." },
      { question: "Pouvez-vous reprendre un dossier en retard ?", answer: "Oui. Le diagnostic commence par l’inventaire des déclarations déposées et manquantes, puis nous établissons un plan de régularisation avec les priorités et les pièces nécessaires." },
      { question: "Accompagnez-vous les sociétés qui facturent en Europe ?", answer: "Oui. Nous analysons les contrats et les flux avec l’Europe, notamment la TVA, les retenues à la source et l’application des conventions fiscales, puis nous faisons valider les points sensibles." },
      { question: "Que faire en cas de contrôle fiscal ?", answer: "Réunir rapidement les justificatifs et répondre dans les délais. Nous préparons le dossier, organisons les réponses et coordonnons avec l’avocat fiscaliste si nécessaire." },
      { question: "Le conseil fiscal peut-il se faire à distance ?", answer: "Oui. Les pièces s’échangent en ligne et les points se font en visioconférence. Notre équipe vous reçoit aussi sur rendez-vous à Tanger." }
    ],
    relatedServices: ["comptabilite", "commerce-maroc-europe", "conseil-financier"],
    keywords: ["conseil fiscal Tanger", "fiscalité entreprise Maroc", "déclaration TVA Maroc", "impôt sur les sociétés Maroc", "fiscaliste Tanger"]
  },
  {
    slug: "representation-fiscale-maroc",
    group: "representation",
    seoTitle: "Représentation fiscale au Maroc : représentant TVA | MEC",
    eyebrow: "Représentation fiscale",
    title: "Représentation fiscale au Maroc pour les entreprises étrangères",
    description:
      "Société étrangère avec des opérations taxables au Maroc ? MEC, à Tanger, vérifie vos obligations et assure votre représentation fiscale (TVA, déclarations).",
    intro:
      "Une entreprise étrangère qui réalise au Maroc des opérations soumises à la TVA, sans y avoir d’établissement, peut être tenue de désigner un représentant fiscal domicilié au Maroc et accrédité auprès de l’administration fiscale. Ce représentant dépose les déclarations et paie la taxe pour son compte. Morocco Europe Consulting, cabinet basé à Tanger, vérifie d’abord si votre activité est concernée, puis assure la représentation avec un interlocuteur unique.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Représentation fiscale d’une entreprise étrangère au Maroc",
    outcomes: ["Obligation vérifiée avant toute démarche", "Un représentant domicilié au Maroc", "TVA déclarée et payée dans les délais", "Un interlocuteur unique à Tanger"],
    sections: [
      {
        title: "Qui doit désigner un représentant fiscal au Maroc ?",
        text: "La question se pose dès qu’une entreprise sans établissement au Maroc facture des opérations imposables à des clients marocains : prestations de services, travaux, installations, licences ou conseil. Le lieu d’exécution, la nature du client, la durée de la mission et les conventions fiscales entre le Maroc et votre pays changent la réponse. Nous partons de vos contrats et de vos factures pour vous dire, par écrit, ce qui s’applique.",
        items: ["Prestataire étranger qui facture un client marocain", "Entreprise européenne qui exécute un chantier ou une installation au Maroc", "Éditeur de logiciel ou cabinet de conseil sans structure locale", "Société qui prépare une future implantation au Maroc"]
      },
      {
        title: "Ce que fait concrètement votre représentant fiscal",
        text: "Une fois accrédité, le représentant agit pour le compte de votre entreprise auprès de l’administration fiscale marocaine. MEC tient le calendrier, prépare les déclarations de TVA, organise les paiements depuis vos comptes et conserve les justificatifs. Vous êtes prévenu avant chaque échéance et vous recevez un point régulier.",
        items: ["Dossier d’accréditation auprès de l’administration fiscale", "Déclarations et paiements de TVA", "Suivi des retenues à la source", "Réponses aux demandes de l’administration", "Archivage des pièces justificatives"]
      },
      {
        title: "Que se passe-t-il sans représentant ?",
        text: "Sans représentant, votre entreprise perd la maîtrise de sa TVA au Maroc : une TVA ou une retenue peut être mise à la charge de votre client marocain, ce qui complique la négociation des prix et la facturation. Une mission qui dure ou qui se répète peut aussi faire naître un établissement stable, avec d’autres obligations. Mieux vaut le savoir avant de signer le contrat."
      },
      {
        title: "Représentation fiscale, succursale ou filiale ?",
        text: "La représentation fiscale convient à une activité ponctuelle ou limitée. Dès que l’activité devient régulière, avec du personnel, des locaux ou des contrats récurrents, une succursale ou une filiale peut devenir plus adaptée. Nous comparons les trois options sur les plans fiscal, comptable et pratique, puis nous coordonnons avec le notaire ou l’avocat si une structure doit être créée.",
        items: ["Représentation fiscale : mission ponctuelle, pas de structure locale", "Succursale : présence durable rattachée à la maison mère", "Filiale : société de droit marocain avec sa propre comptabilité"]
      },
      {
        title: "Documents à préparer",
        text: "Pour vérifier l’obligation : vos contrats ou bons de commande, les factures émises ou prévues et une description des travaux réalisés au Maroc avec leur durée. Pour la désignation : les documents d’immatriculation de la société et l’identité de son représentant légal."
      },
    ],
    process: [
      { title: "Analyse", text: "Contrats, factures, clients et lieu d’exécution au Maroc." },
      { title: "Accréditation", text: "Dossier du représentant auprès de l’administration fiscale." },
      { title: "Déclarations", text: "TVA, paiements et calendrier partagé." },
      { title: "Suivi", text: "Alertes, réponses à l’administration et évolution de l’activité." }
    ],
    faq: [
      { question: "Qu’est-ce qu’un représentant fiscal au Maroc ?", answer: "C’est une personne ou une société domiciliée au Maroc, accréditée auprès de l’administration fiscale pour remplir les obligations fiscales d’une entreprise non résidente, notamment les déclarations et paiements de TVA." },
      { question: "Mon entreprise étrangère doit-elle désigner un représentant fiscal ?", answer: "Si elle réalise au Maroc des opérations soumises à la TVA sans y avoir d’établissement, elle peut être tenue d’en désigner un. MEC vérifie votre situation à partir de vos contrats avant toute démarche." },
      { question: "Que se passe-t-il si je n’en désigne pas ?", answer: "Une TVA ou une retenue peut alors être mise à la charge de votre client marocain, et vous perdez la maîtrise de vos déclarations. Le risque d’établissement stable doit aussi être vérifié." },
      { question: "La représentation fiscale crée-t-elle un établissement au Maroc ?", answer: "Non. Elle sert à remplir des obligations fiscales. L’existence d’un établissement stable dépend de votre activité réelle au Maroc et s’analyse à part." },
      { question: "Faut-il créer une société au Maroc ?", answer: "Pas pour une mission ponctuelle. Si l’activité devient durable, nous comparons avec vous la succursale, la filiale ou le partenariat." },
      { question: "Peut-on tout gérer à distance ?", answer: "Oui. Les documents s’échangent en ligne et les points se font en visioconférence. Notre équipe vous reçoit aussi sur rendez-vous à Tanger." }
    ],
    relatedServices: ["implantation-internationale", "commerce-maroc-europe", "comptabilite"],
    keywords: ["représentation fiscale Maroc", "représentant fiscal Maroc", "entreprise non résidente Maroc TVA", "TVA non résident Maroc", "représentant TVA Maroc"]
  },
  {
    slug: "due-diligence-maroc",
    group: "transaction",
    seoTitle: "Due diligence et conseil en transaction au Maroc | MEC",
    eyebrow: "Conseil en transaction",
    title: "Due diligence financière et conseil en transaction au Maroc",
    description:
      "Rachat, prise de participation ou partenariat au Maroc : MEC analyse comptes, trésorerie et risques fiscaux et sociaux de la cible avant votre décision.",
    intro:
      "Le conseil en transaction consiste à vérifier, avant de signer, ce que vaut vraiment la société que vous rachetez ou dans laquelle vous investissez, puis à transformer ces constats en points de négociation. Morocco Europe Consulting réalise des due diligences financières, fiscales et sociales sur des sociétés au Maroc, centrées sur ce qui change la décision : qualité des résultats, trésorerie, dettes, engagements et risques. Le volet juridique est traité avec l’avocat ou le notaire compétent.",
    imageSrc: "/images/generated/mec-audit-compliance.webp",
    imageAlt: "Due diligence financière avant une acquisition au Maroc",
    outcomes: ["Risques identifiés avant de signer", "Résultats et trésorerie retraités", "Points de négociation documentés", "Rapport clair pour la décision"],
    sections: [
      {
        title: "Nos missions de conseil en transaction",
        text: "Chaque mission part de votre projet : rachat total, prise de participation, partenariat ou préparation d’une cession. Le périmètre est fixé au départ pour que le rapport réponde à votre décision, sans volume inutile.",
        items: ["Due diligence financière côté acquéreur", "Due diligence fiscale et sociale", "Revue indépendante d’un plan d’affaires", "Préparation des chiffres avant une cession", "Revue d’un partenaire avant une coentreprise"]
      },
      {
        title: "Ce que nous examinons dans une société marocaine",
        text: "Le travail repose sur les comptes, les déclarations fiscales et les données de gestion de la société. Nous les rapprochons entre eux et avec les relevés bancaires, pour vérifier que les résultats déclarés se transforment en trésorerie et que les obligations sont bien enregistrées.",
        items: ["États de synthèse et grand livre", "Déclarations fiscales et échanges avec l’administration", "Paie et déclarations sociales", "Relevés bancaires, dettes et garanties", "Principaux contrats clients et fournisseurs, avec le conseil juridique"]
      },
      {
        title: "Une due diligence ciblée sur ce qui compte",
        text: "Nous commençons par vos questions : que voulez-vous acheter, à quel prix, avec quels risques acceptables ? Le périmètre de la revue en découle.",
        items: ["Qualité et récurrence des résultats", "Trésorerie, BFR et dette nette", "Engagements hors bilan", "Risques fiscaux et sociaux"]
      },
      {
        title: "Des constats transformés en leviers de négociation",
        text: "Chaque point relevé est chiffré lorsque c’est possible et relié à une conséquence concrète : ajustement de prix, garantie à prévoir, condition préalable ou point à corriger avant la signature. Vous disposez ainsi d’éléments documentés pour négocier.",
        items: ["Retraitements et normalisation", "Points de vigilance pour le contrat", "Synthèse pour le comité de décision"]
      },
      {
        title: "Livrables",
        text: "Vous recevez un rapport qui sépare les constats importants des points mineurs, une synthèse pour le comité de décision et la liste des points de négociation, avec pour chacun sa conséquence possible sur le prix ou sur le contrat."
      },
      {
        title: "Pourquoi une équipe locale compte",
        text: "Lire des comptes, des déclarations fiscales et sociales marocains suppose de savoir comment ils sont préparés en pratique. Basé à Tanger, MEC travaille sur place avec les équipes de la cible lorsque c’est nécessaire et rend compte aux acquéreurs étrangers en français ou en anglais."
      },
      {
        title: "Après la transaction : intégrer et piloter",
        text: "Une acquisition réussie se joue aussi après la signature. MEC peut mettre en place le reporting vers l’acquéreur, la clôture mensuelle, le tableau de bord et le suivi des engagements, en particulier pour les groupes européens qui reprennent une société au Maroc."
      }
    ],
    process: [
      { title: "Cadrage", text: "Objectifs, périmètre, calendrier et accès aux données." },
      { title: "Revue", text: "Comptes, trésorerie, fiscalité, social et engagements." },
      { title: "Restitution", text: "Constats chiffrés et points de négociation." },
      { title: "Intégration", text: "Reporting, clôture et pilotage après la signature." }
    ],
    faq: [
      { question: "Qu’est-ce que le conseil en transaction ?", answer: "C’est l’accompagnement financier d’un rachat, d’une prise de participation ou d’une cession : due diligence, revue du plan d’affaires, points de négociation et intégration après la signature." },
      { question: "Qu’est-ce qu’une due diligence financière ?", answer: "C’est une revue approfondie des comptes et de la situation financière d’une entreprise avant une transaction : qualité des résultats, trésorerie, dettes, engagements et risques. Elle sert à sécuriser la décision et la négociation." },
      { question: "La due diligence juridique est-elle incluse ?", answer: "MEC traite les volets financier, fiscal et social. Le volet juridique (contrats, propriété, litiges, actes) est confié à l’avocat ou au notaire compétent, avec lequel nous coordonnons le calendrier et les constats." },
      { question: "Combien de temps dure une due diligence ?", answer: "Cela dépend du périmètre, de la taille de la cible et de la disponibilité des données. Un cadrage précis au départ permet de fixer un calendrier réaliste." },
      { question: "Quels documents faut-il pour commencer ?", answer: "En général les derniers états de synthèse et déclarations fiscales, le grand livre, les relevés bancaires, les données de paie et les principaux contrats. La liste est ajustée au périmètre convenu." },
      { question: "Accompagnez-vous les acquéreurs étrangers ?", answer: "Oui, notamment les entreprises européennes qui reprennent ou prennent une participation dans une société au Maroc, avec un rapport adapté à leurs exigences de reporting." }
    ],
    relatedServices: ["audit-controle", "conseil-financier", "implantation-internationale"],
    keywords: ["conseil en transaction Maroc", "due diligence Maroc", "due diligence financière Maroc", "rachat entreprise Maroc", "transaction advisory Morocco"]
  }
];

export function getSeoLandingPage(slug: string) {
  return seoLandingPages.find((page) => page.slug === slug);
}

/** Every landing page, French and translated. */
export const allLandingPages: SeoLandingPage[] = [...seoLandingPages, ...intlLandingPages];

export const pageLocale = (page: SeoLandingPage): HrefLang => page.locale ?? "fr";

/** Site path of a landing page: French pages at the root, others under /{lang}/. */
export function landingPath(page: SeoLandingPage) {
  const lang = pageLocale(page);
  return lang === "fr" ? `/${page.slug}` : `/${lang}/${page.slug}`;
}

/** The other language versions of a page (same group), as site paths. */
export function landingAlternates(page: SeoLandingPage) {
  const out: Partial<Record<HrefLang, string>> = {};
  for (const other of allLandingPages) {
    if (other.group === page.group && other !== page) out[pageLocale(other)] = landingPath(other);
  }
  return out;
}

export function getLandingPage(lang: HrefLang, slug: string) {
  // non-Latin slugs (Arabic) can reach us percent-encoded
  let decoded = slug;
  try {
    decoded = decodeURIComponent(slug);
  } catch {}
  return allLandingPages.find((page) => pageLocale(page) === lang && page.slug === decoded);
}

export const landingPagesFor = (lang: HrefLang) => allLandingPages.filter((page) => pageLocale(page) === lang);
