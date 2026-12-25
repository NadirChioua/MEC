import type { SeoLandingPage } from "./landing-pages";

/**
 * Language versions of the commercial landing pages, served under /nl, /en, /es and /ar.
 * Same facts as the French pages (nothing promised that the French site does not say),
 * written natively for each audience: Moroccan diaspora in Belgium and the Netherlands,
 * Spanish companies across the Strait, English-speaking investors, Arabic-speaking searchers.
 * Pages with the same `group` are linked together with hreflang.
 */
export const intlLandingPages: SeoLandingPage[] = [
  // ───────────────────────── NEDERLANDS (Vlaams register) ─────────────────────────
  {
    slug: "bedrijf-oprichten-marokko",
    group: "creation",
    locale: "nl",
    seoTitle: "Bedrijf oprichten in Marokko vanuit België of Nederland | MEC",
    eyebrow: "Oprichting en structuur",
    title: "Een bedrijf oprichten in Marokko, ook als je in Europa woont",
    description:
      "Een zaak starten in Marokko vanuit België of Nederland? MEC in Tanger zet je project stap voor stap op, documenteert je geld uit Europa en volgt je dossier op.",
    intro:
      "Een vennootschap oprichten in Marokko vanuit Antwerpen, Brussel of Rotterdam roept één vraag op: wie volgt je dossier daar echt op? Morocco Europe Consulting, advieskantoor voor financiën en boekhouding in Tanger, zet je project in de juiste volgorde: activiteit, vennoten, bestuur, budget en kalender. Voor akten werken we samen met de bevoegde notaris of advocaat. Je houdt één vaste contactpersoon, van het eerste gesprek tot de opstart.",
    imageSrc: "/images/generated/mec-morocco-europe-bridge.webp",
    imageAlt: "Begeleiding bij het oprichten van een bedrijf in Marokko vanuit Europa",
    outcomes: ["Eén vaste contactpersoon in Tanger", "Geld uit Europa correct gedocumenteerd", "Stappen en documenten vooraf gekend", "Notaris of advocaat voor de akten"],
    sections: [
      {
        title: "Je project voorbereiden vóór de eerste overschrijving",
        text: "Activiteit, vennoten, bestuur, budget, zetel en kalender bepalen de rechtsvorm en de volgorde van je dossier. We bekijken dat samen op afstand en leggen vast welke documenten je moet voorzien.",
        items: ["Activiteit en vennoten", "Rechtsvorm (bijvoorbeeld SARL of SARL AU)", "Opstartbudget", "Kalender van de formaliteiten"]
      },
      {
        title: "Geld uit Europa: elke overschrijving gedocumenteerd",
        text: "Bij een investering vanuit het buitenland is de traceerbaarheid van deviezen essentieel. Het circuit van de fondsen ligt vast vóór de eerste transfer (kapitaal, rekening-courant van de vennoot of een ander mechanisme) en alle bankbewijzen worden vanaf dag één bewaard.",
        items: ["Overschrijvingsopdrachten en creditberichten", "Bankattesten", "Afspraken tussen vennoten", "Latere verantwoording van inkomsten of een verkoop"]
      },
      {
        title: "Opvolging ter plaatse, zonder tussenpersonen te stapelen",
        text: "MEC stemt de informatie af tussen jou, de bank, de administratie en de juristen. Voor akten en juridisch advies werken we samen met de bevoegde notaris of advocaat. Na de oprichting kan de begeleiding doorlopen: boekhouding, aangiftes en rapportering."
      }
    ],
    process: [
      { title: "Eerste gesprek op afstand", text: "Je project, je vragen, je beperkingen." },
      { title: "Structuur", text: "Rechtsvorm, financiering, geldstromen en kalender." },
      { title: "Opvolging in Tanger", text: "Documenten, betrokkenen en formaliteiten." },
      { title: "Opstart", text: "Boekhouding, fiscaliteit, bank en dashboard." }
    ],
    faq: [
      { question: "Kan ik een bedrijf oprichten in Marokko zonder er te wonen?", answer: "Ja, dat komt vaak voor bij Marokkanen in het buitenland. Welke documenten en eventuele volmachten nodig zijn, hangt af van je situatie. We zetten ze op een rij bij de start en laten ze nakijken door de bevoegde professionals." },
      { question: "Hoe stuur ik het kapitaal vanuit België of Nederland?", answer: "Het circuit van de fondsen leggen we vast vóór de eerste overschrijving, en alles wordt gedocumenteerd: overschrijvingsopdrachten, creditberichten en bankattesten. Zo kan je de investering later altijd verantwoorden." },
      { question: "Vervangt MEC de notaris of de advocaat?", answer: "Nee. MEC neemt de financiële, boekhoudkundige en operationele kant op zich en werkt samen met de notaris of advocaat wanneer je dossier een akte of juridisch advies vraagt." },
      { question: "Moet ik naar Tanger komen?", answer: "Het eerste gesprek en een groot deel van de opvolging gebeuren op afstand. Ben je in Marokko, dan ontvangen we je op afspraak in het centrum van Tanger." }
    ],
    relatedServices: [],
    keywords: ["bedrijf oprichten Marokko", "vennootschap oprichten in Marokko", "zaak starten in Marokko vanuit België", "investeren in Marokko", "SARL oprichten Marokko"]
  },
  {
    slug: "vestiging-bedrijf-marokko",
    group: "implantation",
    locale: "nl",
    seoTitle: "Vestiging in Marokko: filiaal of bijkantoor oprichten | MEC Tanger",
    eyebrow: "Ontwikkeling Marokko-Europa",
    title: "Je bedrijf vestigen in Marokko: filiaal, bijkantoor of partnership",
    description:
      "MEC begeleidt Europese bedrijven bij de financiële, fiscale, boekhoudkundige en operationele voorbereiding van hun vestiging in Marokko, vanuit Tanger.",
    intro:
      "Een geslaagde vestiging verbindt de strategie van de groep met de Marokkaanse realiteit: structuur, financiering, geldstromen, fiscaliteit, bank, personeel en rapportering. Morocco Europe Consulting helpt Europese bedrijven die onderwerpen af te bakenen en de uitvoering in Marokko te coördineren.",
    imageSrc: "/images/generated/mec-hero-consulting-meeting.webp",
    imageAlt: "Vestiging van een Europees bedrijf in Marokko met begeleiding van MEC",
    outcomes: ["Vestigingsscenario's vergeleken", "Geldstromen Marokko-Europa in kaart", "Risico's en verplichtingen gekend", "Operationele roadmap"],
    sections: [
      {
        title: "Het juiste vestigingsmodel kiezen",
        text: "Een filiaal, een bijkantoor, een verbindingskantoor of een partnership dienen niet hetzelfde doel. De analyse houdt rekening met controle, aansprakelijkheid, lokale activiteit, facturatie, aanwervingen, financiering en groeiplannen."
      },
      {
        title: "Financiering en grensoverschrijdende stromen beveiligen",
        text: "Inbreng, leningen, intragroepsdiensten, dividenden en andere betalingen moeten gedocumenteerd zijn. Een overzicht van de geldstromen helpt de bancaire, boekhoudkundige, fiscale en reglementaire behandeling te anticiperen.",
        items: ["Kapitaal en rekening-courant", "Contracten en intragroepsfacturatie", "Thesaurie en bank", "Bewijzen van financiering in deviezen"]
      },
      {
        title: "De rapportering naar Europa opzetten",
        text: "Leg vóór de opstart het boekhoudplan, de afsluitfrequentie, de indicatoren, de verantwoordelijkheden en het rapportageformaat naar het hoofdkantoor vast. Die basis bepaalt hoe leesbaar de eerste maanden zijn."
      }
    ],
    process: [
      { title: "Haalbaarheid", text: "Doelen, activiteiten, beperkingen en scenario's." },
      { title: "Structurering", text: "Financiën, fiscaliteit, bank, bestuur en rapportering." },
      { title: "Installatie", text: "Kalender, dienstverleners, documenten en controles." },
      { title: "Opvolging", text: "Afsluiting, thesaurie, compliance en groeibeslissingen." }
    ],
    faq: [
      { question: "Hoe vestigt een Europees bedrijf zich in Marokko?", answer: "Er zijn verschillende opties, afhankelijk van de activiteit en de doelen. Een haalbaarheidsstudie vergelijkt structuur, bestuur, fiscaliteit, financiering, aanwervingen en reglementaire verplichtingen." },
      { question: "Waarom de geldstromen tussen moederbedrijf en Marokko documenteren?", answer: "Documentatie verduidelijkt de aard van de betalingen, hun boekhoudkundige en fiscale behandeling, de bankbewijzen en de verantwoordelijkheden tussen de entiteiten." },
      { question: "Ondersteunt MEC de rapportering naar het hoofdkantoor?", answer: "Ja. MEC kan de afsluiting, de dashboards en de financiële rapportering structureren, zodat de vereisten van de groep aansluiten op de cijfers van de Marokkaanse entiteit." }
    ],
    relatedServices: [],
    keywords: ["vestiging Marokko", "filiaal oprichten Marokko", "bijkantoor Marokko", "ondernemen in Marokko", "investeren in Marokko bedrijf"]
  },
  {
    slug: "boekhouder-tanger",
    group: "comptable",
    locale: "nl",
    seoTitle: "Boekhouder in Tanger: boekhouding, fiscaliteit en lonen | MEC",
    eyebrow: "Boekhouder in Tanger",
    title: "Boekhoudkantoor in Tanger voor bedrijven en investeerders",
    description:
      "MEC begeleidt bedrijven in Tanger met boekhouding, fiscaliteit, rapportering, loonadministratie, dashboards en financiële sturing.",
    intro:
      "Morocco Europe Consulting helpt bestuurders, kmo's, filialen en investeerders hun boekhouding betrouwbaar te maken, hun deadlines te halen en hun cijfers om te zetten in beslissingen. Ons team in Tanger volgt boekhouding, fiscaliteit en financiën op, helder en vertrouwelijk.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Boekhoudkantoor in Tanger voor het financieel beheer van bedrijven",
    outcomes: ["Rekeningen en deadlines onder controle", "Leesbare rapportering voor de directie", "Lokale contactpersoon in Tanger", "Afstemming Marokko-Europa"],
    sections: [
      {
        title: "Een boekhouding waar de directie iets aan heeft",
        text: "Naast het voeren van de boekhouding organiseren we de informatie zodat marge, thesaurie, afwijkingen en verplichtingen duidelijk zijn. De rapportering past bij de grootte van het bedrijf en het beslissingsritme van de bestuurder.",
        items: ["Boekhouding en nazicht", "Jaarrekening en fiscale aangifte", "Aangiftes en deadlinekalender", "Maandelijkse rapportering en dashboards"]
      },
      {
        title: "Voor kmo's, filialen en internationale projecten",
        text: "We werken voor Marokkaanse bedrijven en internationale structuren in Tanger. Opdrachten kunnen de opvolging van stromen met Europa, budgettering, kostenanalyse en afstemming met de juridische adviseurs van het bedrijf omvatten.",
        items: ["Kmo's en bestuurders", "Filialen van buitenlandse groepen", "Importeurs en exporteurs", "Bedrijven in oprichting of herstructurering"]
      },
      {
        title: "Tanger: lokaal dichtbij, internationaal bekeken",
        text: "Vanuit Tanger werken we vlot met bedrijven uit de regio Tanger-Tétouan-Al Hoceïma, met industriële en logistieke spelers en met investeerders die tussen Marokko en Europa actief zijn."
      }
    ],
    process: [
      { title: "Diagnose", text: "Organisatie, verplichtingen en prioriteiten." },
      { title: "Overnameplan", text: "Kalender, verantwoordelijkheden, documenten en rapportering." },
      { title: "Uitvoering", text: "Boekingen, controles, aangiftes en overleg met de directie." },
      { title: "Sturing", text: "Regelmatige analyse van cijfers, afwijkingen, risico's en acties." }
    ],
    faq: [
      { question: "Welke boekhouddiensten biedt MEC in Tanger aan?", answer: "Onder meer boekhouding en nazicht, jaarrekeningen, fiscale aangiftes, opvolging van deadlines, financiële rapportering en dashboards voor de directie." },
      { question: "Werken jullie met buitenlandse filialen?", answer: "Ja. MEC begeleidt Marokkaanse en internationale structuren, onder meer voor rapportering, geldstromen Marokko-Europa en administratieve, financiële en fiscale afstemming." },
      { question: "Kunnen we met een diagnose starten?", answer: "Ja. Een eerste gesprek bakent de opdracht af: beschikbare documenten, dringende punten en de juiste frequentie van opvolging." }
    ],
    relatedServices: [],
    keywords: ["boekhouder Tanger", "boekhoudkantoor Marokko", "boekhouding Marokko", "fiscaliteit Marokko bedrijf", "loonadministratie Marokko"]
  },

  // ───────────────────────── ENGLISH ─────────────────────────
  {
    slug: "company-formation-morocco",
    group: "creation",
    locale: "en",
    seoTitle: "Corporate Services & Company Formation in Morocco | MEC",
    eyebrow: "Corporate services and company formation",
    title: "Corporate services and company formation in Morocco",
    description:
      "Corporate services in Morocco: company formation, accounting, tax filings, payroll and administrative follow-up, run from Tangier with one point of contact.",
    intro:
      "Corporate services in Morocco cover everything a company needs to exist and stay compliant: forming the entity, keeping the books, filing taxes, running payroll and following the administrative calendar year after year. Morocco Europe Consulting handles the financial, accounting and administrative side from Tangier and works with the relevant notary or lawyer whenever a legal deed or opinion is required. Founders and foreign groups get one point of contact for the whole file, before and after incorporation.",
    imageSrc: "/images/generated/mec-strategy-meeting.webp",
    imageAlt: "Corporate services and company formation support in Morocco",
    outcomes: ["One contact for formation and compliance", "Project scoped before filing", "Accounting and tax ready at launch", "Administrative calendar followed every year"],
    sections: [
      {
        title: "What corporate services in Morocco include",
        text: "A company in Morocco has obligations from its first day: registrations, tax identifiers, social security affiliation, bookkeeping, periodic VAT and corporate tax filings, payroll and annual accounts. MEC groups these into one service so nothing depends on a founder remembering a deadline from abroad.",
        items: ["Company formation and structuring", "Bookkeeping and annual accounts", "Tax filings and tax calendar", "Payroll and social declarations", "Administrative and compliance follow-up"]
      },
      {
        title: "Company formation, structured from day one",
        text: "We start with the decisions that shape the company: activity, shareholders, governance, signing powers, funding and registered office. The legal form, often an SARL (Morocco's limited liability company), follows from those choices. When the file needs a deed or a legal opinion, the relevant notary or lawyer prepares it, and we keep the overall timeline.",
        items: ["Activity and shareholder structure", "Governance and signing powers", "Funding from abroad documented", "Timeline shared with every adviser"]
      },
      {
        title: "Incorporation services for founders abroad",
        text: "Many founders and parent companies set up a Moroccan entity without living in Morocco. We list the documents and any powers of attorney needed for your case during scoping, and have them checked by the professionals concerned. You follow the file remotely, with one contact in Tangier who knows each step."
      },
      {
        title: "Administrative and secretarial follow-up after incorporation",
        text: "Once the company is registered, the work becomes recurring: approving the annual accounts, keeping registrations and filings up to date, and meeting each tax and social deadline. MEC keeps that calendar, prepares the accounting and tax side, and coordinates with your lawyer or notary for any legal formality, so the company stays in good standing year after year.",
        items: ["Yearly compliance calendar", "Annual accounts prepared on time", "Filings kept up to date", "Legal formalities coordinated with your lawyer"]
      },
      {
        title: "Ready before the first invoice",
        text: "Banking, VAT, invoicing, contracts, payroll and reporting all need to be in place before you sell. MEC builds a launch checklist with you and sets up the accounting and reporting tools, so the first months are not spent catching up."
      },
      {
        title: "Why work with a firm in Tangier",
        text: "Tangier sits between Europe and Morocco, and much of our work involves cross-border companies: subsidiaries, importers, exporters and investors with a base in Europe. We read your figures with both sides in mind and report in a format your finance team abroad can use."
      }
    ],
    process: [
      { title: "Scoping", text: "Activity, shareholders, market, budget and timeline." },
      { title: "Structuring", text: "Governance, funding and organisation scenarios." },
      { title: "Formation", text: "Documents, advisers, formalities and tracking." },
      { title: "Ongoing services", text: "Accounting, tax, payroll and the yearly compliance calendar." }
    ],
    faq: [
      { question: "What are corporate services in Morocco?", answer: "They are the services a company needs to form and stay compliant: incorporation, bookkeeping, annual accounts, tax filings, payroll and administrative follow-up. MEC provides the financial, accounting and administrative side and works with notaries and lawyers for legal deeds." },
      { question: "Do you offer secretarial services in Morocco?", answer: "We keep the company's administrative and compliance calendar, prepare the accounting and tax side of each obligation, and coordinate with your lawyer or notary for legal formalities. Tell us what your group needs and we will confirm the scope during scoping." },
      { question: "Can a non-resident set up a company in Morocco?", answer: "Yes, it is a common situation. The exact documents and any powers of attorney depend on your case; we list them when scoping the project and have them checked by the relevant professionals." },
      { question: "What are the first decisions when forming a company in Morocco?", answer: "Clarify the activity, shareholders, governance, funding, registered office and timeline first. The legal form, often an SARL, should follow from these choices." },
      { question: "Does MEC replace a lawyer or a notary?", answer: "No. MEC handles the financial, accounting and administrative side and coordinates with licensed professionals for legal deeds and opinions." },
      { question: "Can you keep supporting us after incorporation?", answer: "Yes. Support continues with bookkeeping, tax filings, payroll, cash management, reporting and the yearly compliance calendar." }
    ],
    relatedServices: [],
    keywords: ["corporate services Morocco", "secretarial services Morocco", "company formation Morocco", "incorporation services Morocco", "set up a company in Morocco", "SARL Morocco"]
  },
  {
    slug: "set-up-business-morocco",
    group: "implantation",
    locale: "en",
    seoTitle: "Setting Up a Subsidiary or Branch in Morocco | MEC Tangier",
    eyebrow: "Morocco–Europe development",
    title: "Setting up your business in Morocco: subsidiary, branch or partnership",
    description:
      "MEC helps European companies and foreign investors prepare the financial, tax, accounting and operational side of their set-up in Morocco.",
    intro:
      "A successful set-up connects group strategy with Moroccan reality: structure, funding, cash flows, tax, banking, HR and reporting. Morocco Europe Consulting helps European companies frame these topics and coordinate their execution in Morocco, from Tangier.",
    imageSrc: "/images/generated/mec-hero-consulting-meeting.webp",
    imageAlt: "European company setting up in Morocco with MEC support",
    outcomes: ["Set-up scenarios compared", "Morocco–Europe flows mapped", "Risks and obligations identified", "Operational roadmap"],
    sections: [
      {
        title: "Choose the right set-up model",
        text: "A subsidiary, a branch, a liaison office or a partnership do not serve the same goals. The analysis covers control, liability, local activity, invoicing, hiring, funding and growth plans."
      },
      {
        title: "Secure funding and cross-border flows",
        text: "Capital contributions, loans, intra-group services, dividends and other payments must be documented. A map of the flows lets you anticipate their banking, accounting, tax and regulatory treatment.",
        items: ["Capital and shareholder current accounts", "Contracts and intra-group invoicing", "Treasury and banking", "Evidence of foreign-currency funding"]
      },
      {
        title: "Build reporting back to Europe",
        text: "Before launch, define the chart of accounts, closing frequency, KPIs, responsibilities and the reporting format for headquarters. These foundations decide how readable the first months will be."
      }
    ],
    process: [
      { title: "Feasibility", text: "Goals, activities, constraints and scenarios." },
      { title: "Structuring", text: "Finance, tax, banking, governance and reporting." },
      { title: "Set-up", text: "Timeline, providers, documents and controls." },
      { title: "Follow-up", text: "Closing, treasury, compliance and growth decisions." }
    ],
    faq: [
      { question: "How can a European company set up in Morocco?", answer: "Several options exist depending on the activity and goals. A feasibility study compares structure, governance, tax, funding, hiring and regulatory obligations." },
      { question: "Why document flows between the parent company and Morocco?", answer: "Documentation clarifies the nature of each payment, its accounting and tax treatment, the banking evidence and the responsibilities between entities." },
      { question: "Does MEC support reporting to headquarters?", answer: "Yes. MEC can structure closing, dashboards and financial reporting so group requirements connect with the Moroccan entity's figures." }
    ],
    relatedServices: [],
    keywords: ["set up business in Morocco", "subsidiary in Morocco", "branch office Morocco", "invest in Morocco", "doing business in Morocco"]
  },
  {
    slug: "accountant-tangier",
    group: "comptable",
    locale: "en",
    seoTitle: "Accounting & Bookkeeping Company in Morocco | MEC Tangier",
    eyebrow: "Accounting and bookkeeping",
    title: "Accounting and bookkeeping company in Morocco, based in Tangier",
    description:
      "Accounting and bookkeeping company in Morocco, based in Tangier: bookkeeping, annual accounts, VAT and tax filings, payroll and reporting for foreign companies.",
    intro:
      "Morocco Europe Consulting is an accounting and bookkeeping company for businesses operating in Morocco. From our office in Tangier, we keep the books under the Moroccan standard (CGNC), file VAT and corporate tax, run payroll and send management reporting in English or French, for SMEs, subsidiaries of foreign groups and investors anywhere in Morocco. You can work with us entirely remotely, with one dedicated contact.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Accounting and bookkeeping company in Morocco reviewing financial statements",
    outcomes: ["Accounts and deadlines under control", "Readable reporting for management", "Local point of contact in Tangier", "Morocco–Europe coordination"],
    sections: [
      {
        title: "Accounting that management can use",
        text: "Beyond bookkeeping, we organise the information to explain margin, cash, variances and commitments. Reporting is sized to the company and to the manager's decision rhythm.",
        items: ["Bookkeeping and review", "Annual accounts and tax return", "Filings and deadline calendar", "Monthly reporting and dashboards"]
      },
      {
        title: "For SMEs, subsidiaries and international projects",
        text: "We work with Moroccan companies and international structures based in Tangier. Assignments can include flows with Europe, budgeting, cost analysis and coordination with the company's legal advisers.",
        items: ["SMEs and managers", "Subsidiaries of foreign groups", "Importers and exporters", "Companies being formed or restructured"]
      },
      {
        title: "Tangier: local presence, international view",
        text: "Being in Tangier makes it easy to work with companies across the Tanger-Tétouan-Al Hoceïma region, industrial and logistics players, and investors operating between Morocco and Europe."
      },
      {
        title: "Bookkeeping services in Morocco: what is included",
        text: "Bookkeeping is the base of every other obligation. We record your purchases, sales, bank and payroll entries under the Moroccan chart of accounts (CGNC), reconcile the bank accounts every month and keep the supporting documents in order, so the year-end closing and the tax returns rest on figures that have already been checked.",
        items: ["Recording of purchases, sales and bank movements","Monthly bank reconciliation","Supplier and customer account follow-up","Organised supporting documents, paper or digital"]
      },
      {
        title: "Tax filings and deadlines handled with the accounts",
        text: "Accounting and tax are prepared together: VAT returns, corporate income tax instalments and annual return, withholding taxes and the annual financial statements. A shared calendar shows what is due, when, and who provides which document, so deadlines are anticipated rather than chased.",
        items: ["VAT returns","Corporate income tax (IS) instalments and annual return","Withholding tax follow-up","Annual financial statements"]
      },
      {
        title: "Payroll and social declarations",
        text: "For companies with employees, payroll is prepared every month with the related social and tax declarations. We check the consistency between payroll, accounting entries and payments, which is often where errors appear first.",
        items: ["Monthly payslips","Social security (CNSS) declarations","Income tax withheld on salaries","Payroll entries reconciled with the accounts"]
      },
      {
        title: "Working with a foreign parent company",
        text: "Subsidiaries of European groups need figures that make sense in Morocco and at group level. We keep the local accounts compliant and prepare the reporting package in the format the parent company expects, in English or French, with a clear link between local and group figures.",
        items: ["Monthly or quarterly reporting package","Intragroup invoicing and reconciliations","Reporting in English or French","One contact for the local and group teams"]
      },
      {
        title: "Changing accountant without losing time",
        text: "When a company changes accountant, we organise the handover: recovery of the files and ledgers, review of the open points, then a takeover plan with dates, so that no filing is missed during the transition."
      }
    ],
    process: [
      { title: "Diagnosis", text: "Your organisation, obligations and priorities." },
      { title: "Takeover plan", text: "Timeline, responsibilities, documents and reporting." },
      { title: "Execution", text: "Entries, controls, filings and management reviews." },
      { title: "Control", text: "Regular review of figures, variances, risks and actions." }
    ],
    faq: [
      { question: "What accounting services does MEC offer in Tangier?", answer: "Bookkeeping and review, annual accounts, tax returns, deadline tracking, financial reporting and management dashboards, among others." },
      { question: "Do you work with foreign subsidiaries?", answer: "Yes. MEC supports Moroccan and international structures, notably on reporting, Morocco–Europe flows and administrative, financial and tax coordination." },
      { question: "Can we start with a diagnosis?", answer: "Yes. A first conversation scopes the assignment: available documents, urgent points and the right follow-up frequency." },
      { question: "What is the difference between bookkeeping and accounting services?", answer: "Bookkeeping is the recording and reconciliation of transactions. Accounting services also cover the closing, the financial statements, the tax returns and the analysis of the figures. MEC can handle both or only the part you need." },
      { question: "Can a foreign company use an accounting firm in Morocco remotely?", answer: "Yes. Documents are exchanged digitally and reviews are held by video call. Our team also receives clients by appointment in central Tangier." },
      { question: "Which accounting standard is used in Morocco?", answer: "Moroccan companies keep their accounts under the Moroccan general accounting standard (CGNC). For subsidiaries, we also prepare the figures the parent company needs for its own reporting." },
      { question: "How is the monthly fee set?", answer: "It depends on the volume of transactions, the number of employees and the reporting expected. We propose a fee after a first review of your situation." }
    ],
    relatedServices: [],
    keywords: ["accounting services Morocco", "bookkeeping Morocco", "accounting company Morocco", "accountant Tangier", "accounting firm Tangier", "payroll Morocco"]
  },

  // ───────────────────────── ESPAÑOL ─────────────────────────
  {
    slug: "crear-empresa-marruecos",
    group: "creation",
    locale: "es",
    seoTitle: "Abrir empresa en Marruecos: constitución paso a paso | MEC",
    eyebrow: "Creación y estructuración",
    title: "Abrir una empresa en Marruecos: pasos, forma jurídica y acompañamiento",
    description:
      "Abrir una empresa en Marruecos desde España: forma jurídica, pasos de constitución, banco y contabilidad lista desde el inicio, con MEC en Tánger.",
    intro:
      "Abrir una empresa en Marruecos es un proyecto frecuente para empresarios y sociedades españolas, y Tánger está a una hora de ferry de la península. El reto no es solo presentar un expediente: hay que alinear actividad, socios, gobernanza, financiación, banco, fiscalidad y obligaciones sociales antes de empezar a facturar. Morocco Europe Consulting estructura esas decisiones, prepara el calendario y trabaja con el notario o el abogado competente cuando el expediente requiere un acto o un dictamen jurídico. Usted tiene un único interlocutor en Tánger durante todo el proceso.",
    imageSrc: "/images/generated/mec-strategy-meeting.webp",
    imageAlt: "Acompañamiento profesional para abrir una empresa en Marruecos",
    outcomes: ["Proyecto definido antes del depósito", "Financiación y flujos documentados", "Pasos de constitución en orden", "Contabilidad lista desde el inicio"],
    sections: [
      {
        title: "Qué forma jurídica elegir",
        text: "La forma más utilizada por pymes y emprendedores es la SARL, equivalente a la sociedad limitada española. Puede tener un socio único (SARL AU) o varios socios, hasta cincuenta. Desde la ley n.º 21-19 de 2019, la SARL ya no tiene capital mínimo legal: lo fijan libremente los socios. La forma adecuada depende de la actividad, del número de socios y de cómo se tomarán las decisiones, por eso la definimos antes de redactar los estatutos.",
        items: ["SARL o SARL AU", "Reparto del capital", "Poderes del gerente", "Reglas de decisión y de salida"]
      },
      {
        title: "Los pasos para constituir una empresa en Marruecos",
        text: "El recorrido suele empezar con el certificado negativo de la OMPIC, que reserva la denominación social. Siguen los estatutos, el depósito del capital, el registro, la inscripción en el registro mercantil, los identificadores fiscales (IF, ICE e impuesto profesional) y la afiliación a la CNSS, la seguridad social marroquí. Los documentos exactos dependen de cada situación y se confirman antes del depósito con el CRI o los organismos competentes.",
        items: ["Certificado negativo (OMPIC)", "Estatutos y capital", "Registro mercantil", "IF, ICE e impuesto profesional", "Afiliación a la CNSS"]
      },
      {
        title: "Abrir la empresa desde España",
        text: "Un socio que vive en España puede abrir una empresa en Marruecos. Los documentos y los posibles poderes notariales dependen de su situación; los enumeramos al definir el proyecto y los validamos con el notario o el abogado competente. Usted sigue el expediente a distancia y viaja solo cuando un trámite lo exige."
      },
      {
        title: "Convertir la idea en un expediente coherente",
        text: "Aclaramos la actividad, los socios, la gobernanza, el presupuesto y los flujos previstos con España. Esta base permite a los profesionales jurídicos y administrativos preparar un expediente acorde con el funcionamiento real de la empresa.",
        items: ["Modelo de negocio y presupuesto", "Gobernanza y poderes", "Necesidades de financiación", "Organización contable y fiscal"]
      },
      {
        title: "Preparar todo antes de la primera factura",
        text: "El banco, el IVA, la facturación, las nóminas, los contratos y el reporting deben estar listos antes de vender. MEC organiza una lista de verificación de lanzamiento y puede llevar la contabilidad y las declaraciones desde el primer mes."
      },
      {
        title: "Una coordinación multidisciplinar",
        text: "Cuando el expediente requiere un acto o un dictamen jurídico, trabajamos con el notario o el abogado competente. Cada tema se dirige al profesional adecuado, con un seguimiento global del proyecto y un calendario compartido."
      }
    ],
    process: [
      { title: "Definición del proyecto", text: "Actividad, socios, mercado, presupuesto y calendario." },
      { title: "Estructuración", text: "Forma jurídica, gobernanza, financiación y organización." },
      { title: "Constitución", text: "Denominación, estatutos, registro e identificadores." },
      { title: "Arranque", text: "Banco, contabilidad, fiscalidad, nóminas y cuadro de mando." }
    ],
    faq: [
      { question: "¿Puede un no residente abrir una empresa en Marruecos?", answer: "Sí, es una situación frecuente. Los documentos exactos y los posibles poderes dependen de cada caso; los enumeramos al definir el proyecto y los validamos con los profesionales competentes." },
      { question: "¿Cuál es el capital mínimo de una SARL en Marruecos?", answer: "Desde la ley n.º 21-19 de 2019, la SARL no tiene capital mínimo legal: lo fijan libremente los socios. Aun así, el importe debe ser coherente con las necesidades reales de arranque." },
      { question: "¿Cuáles son los pasos para constituir una empresa en Marruecos?", answer: "En general: certificado negativo, estatutos, depósito del capital, registro, registro mercantil, identificadores fiscales y afiliación a la CNSS. Los documentos exactos se confirman según cada expediente." },
      { question: "¿Cuánto tiempo se tarda en abrir una empresa?", answer: "Depende sobre todo de la preparación del expediente y de los documentos disponibles. Un proyecto bien definido avanza más rápido; fijamos un calendario realista desde la primera conversación." },
      { question: "¿MEC sustituye al abogado o al notario?", answer: "No. MEC se ocupa de los aspectos financieros, contables y operativos y coordina con los profesionales habilitados para los actos y dictámenes jurídicos." },
      { question: "¿Nos acompañan después de la creación?", answer: "Sí. El acompañamiento puede continuar con la contabilidad, las declaraciones, las nóminas, la tesorería y el reporting." }
    ],
    relatedServices: [],
    keywords: ["abrir empresa en Marruecos", "constitución de empresas en Marruecos", "crear empresa en Marruecos", "SARL Marruecos", "abrir empresa en Marruecos desde España"]
  },
  {
    slug: "implantacion-empresa-marruecos",
    group: "implantation",
    locale: "es",
    seoTitle: "Asesoría internacional en Marruecos: implantar su empresa | MEC",
    eyebrow: "Desarrollo Marruecos-Europa",
    title: "Implantar su empresa en Marruecos: filial, sucursal o alianza",
    description:
      "MEC acompaña a empresas europeas e inversores extranjeros en la preparación financiera, fiscal, contable y operativa de su implantación en Marruecos.",
    intro:
      "Una implantación exitosa conecta la estrategia del grupo con la realidad marroquí: estructura, financiación, flujos, fiscalidad, banco, recursos humanos y reporting. Morocco Europe Consulting ayuda a las empresas europeas a definir estos temas y a coordinar su ejecución en Marruecos, desde Tánger.",
    imageSrc: "/images/generated/mec-hero-consulting-meeting.webp",
    imageAlt: "Implantación de una empresa europea en Marruecos con el acompañamiento de MEC",
    outcomes: ["Escenarios de implantación comparados", "Flujos Marruecos-Europa identificados", "Riesgos y obligaciones claros", "Hoja de ruta operativa"],
    sections: [
      {
        title: "Elegir el modelo de implantación adecuado",
        text: "Una filial, una sucursal, una oficina de enlace o una alianza no responden a los mismos objetivos. El análisis integra control, responsabilidad, actividad local, facturación, contratación, financiación y perspectivas de crecimiento."
      },
      {
        title: "Asegurar la financiación y los flujos transfronterizos",
        text: "Aportaciones, préstamos, servicios intragrupo, dividendos y otros pagos deben documentarse. Un mapa de los flujos permite anticipar su tratamiento bancario, contable, fiscal y regulatorio.",
        items: ["Capital y cuentas corrientes de socios", "Contratos y facturación intragrupo", "Tesorería y banco", "Justificantes de financiación en divisas"]
      },
      {
        title: "Construir el reporting hacia Europa",
        text: "Antes del arranque, defina el plan contable, la frecuencia de cierre, los indicadores, las responsabilidades y el formato de reporting hacia la matriz. Estas bases determinan la claridad de los primeros meses."
      },
      {
        title: "Asesoría internacional para empresas españolas en Marruecos",
        text: "Las empresas que trabajan entre España y Marruecos necesitan un interlocutor que entienda los dos lados: contabilidad y fiscalidad marroquíes, reporting hacia la matriz y coordinación con asesores en España. MEC reúne estos temas en un solo equipo en Tánger, a pocos kilómetros del Estrecho.",
        items: ["Contabilidad y fiscalidad en Marruecos","Reporting hacia la matriz en España","Coordinación con asesores en España","Seguimiento en español o francés"]
      }
    ],
    process: [
      { title: "Viabilidad", text: "Objetivos, actividades, restricciones y escenarios." },
      { title: "Estructuración", text: "Finanzas, fiscalidad, banco, gobernanza y reporting." },
      { title: "Instalación", text: "Calendario, proveedores, documentos y controles." },
      { title: "Seguimiento", text: "Cierre, tesorería, cumplimiento y decisiones de crecimiento." }
    ],
    faq: [
      { question: "¿Cómo puede una empresa española implantarse en Marruecos?", answer: "Existen varias opciones según la actividad y los objetivos. Un estudio de viabilidad compara estructura, gobernanza, fiscalidad, financiación, contratación y obligaciones regulatorias." },
      { question: "¿Por qué documentar los flujos entre la matriz y Marruecos?", answer: "La documentación aclara la naturaleza de cada pago, su tratamiento contable y fiscal, los justificantes bancarios y las responsabilidades entre entidades." },
      { question: "¿MEC acompaña el reporting hacia la matriz?", answer: "Sí. MEC puede estructurar el cierre, los cuadros de mando y el reporting financiero para conectar las exigencias del grupo con las cifras de la entidad marroquí." },
      { question: "¿Ofrece MEC asesoría internacional en Marruecos?", answer: "Sí. MEC acompaña a empresas extranjeras, en particular españolas y europeas, en contabilidad, fiscalidad, implantación y reporting en Marruecos, desde Tánger." }
    ],
    relatedServices: [],
    keywords: ["implantación empresa Marruecos", "filial en Marruecos", "sucursal en Marruecos", "invertir en Marruecos empresa", "empresa española en Marruecos"]
  },
  {
    slug: "asesoria-contable-tanger",
    group: "comptable",
    locale: "es",
    seoTitle: "Asesoría contable y gestoría en Tánger, Marruecos | MEC",
    eyebrow: "Asesoría contable en Tánger",
    title: "Asesoría contable y gestoría en Marruecos, desde Tánger",
    description:
      "Asesoría y gestoría en Marruecos desde Tánger: contabilidad, cuentas anuales, declaraciones fiscales, nóminas y reporting para pymes y filiales.",
    intro:
      "¿Busca una asesoría o una gestoría en Marruecos que lleve su contabilidad, presente sus declaraciones a tiempo y le explique sus cifras? Morocco Europe Consulting es un despacho de contabilidad y asesoramiento con sede en Tánger. Acompañamos a directivos, pymes, filiales de grupos españoles y europeos e inversores en contabilidad, fiscalidad, nóminas y reporting, con un enfoque claro y confidencial y un único interlocutor.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Asesoría contable en Tánger para la gestión financiera de empresas",
    outcomes: ["Cuentas y plazos bajo control", "Reporting claro para la dirección", "Interlocutor local en Tánger", "Coordinación Marruecos-Europa"],
    sections: [
      {
        title: "Qué hace nuestra asesoría en Marruecos",
        text: "Lo que en España se encarga a una gestoría o a una asesoría, en Marruecos lo lleva un despacho contable, a menudo llamado fiduciaria. En MEC la misión cubre la contabilidad y su revisión, las cuentas anuales y la declaración fiscal, las declaraciones periódicas, las nóminas y el calendario de plazos, que seguimos por usted.",
        items: ["Contabilidad y revisión", "Cuentas anuales y declaración fiscal", "Declaraciones de IVA e impuesto de sociedades", "Nóminas y declaraciones sociales", "Calendario de plazos"]
      },
      {
        title: "Una contabilidad útil para la dirección",
        text: "Más allá de llevar las cuentas, organizamos la información para explicar el margen, la tesorería, las desviaciones y los compromisos. El reporting se adapta al tamaño de la empresa y al ritmo de decisión del directivo, con cuadros de mando que la dirección realmente utiliza.",
        items: ["Reporting mensual", "Cuadros de mando", "Seguimiento de tesorería", "Análisis de costes y márgenes"]
      },
      {
        title: "Fiscalidad de empresa en Marruecos",
        text: "La contabilidad y la fiscalidad van juntas. Preparamos las declaraciones a partir de cuentas correctas, seguimos los plazos y le avisamos con antelación de los puntos que requieren una decisión. Para las cuestiones jurídicas o las situaciones particulares, trabajamos con los asesores de la empresa, de modo que cada tema llegue al profesional adecuado."
      },
      {
        title: "Filiales y empresas con matriz en España",
        text: "Muchas empresas instaladas en Tánger dependen de una matriz en España o en otro país europeo. Preparamos la información en un formato que el equipo financiero de la matriz puede usar, seguimos los flujos con Europa y coordinamos con los asesores jurídicos y fiscales de la empresa.",
        items: ["Pymes y directivos", "Filiales de grupos extranjeros", "Importadores y exportadores", "Empresas en creación o reestructuración"]
      },
      {
        title: "Cambiar de asesoría sin perder el hilo",
        text: "Retomar un expediente contable exige método: inventario de documentos, saldos de apertura, plazos en curso y accesos a las plataformas. Preparamos con usted un plan de traspaso para que el cambio se haga sin retrasos en las declaraciones."
      },
      {
        title: "Cómo es el seguimiento en el día a día",
        text: "Usted nos envía los justificantes a lo largo del mes, nosotros los registramos y controlamos, y volvemos con las preguntas útiles antes de cada plazo. Una revisión periódica permite repasar cifras, desviaciones y decisiones sin esperar al cierre anual. Así los problemas se detectan cuando todavía hay margen para corregirlos."
      },
      {
        title: "Tánger: cercanía local, visión internacional",
        text: "Nuestra ubicación en Tánger facilita el trabajo con empresas de la región Tánger-Tetuán-Alhucemas, con actores industriales y logísticos y con inversores que operan entre Marruecos y Europa."
      }
    ],
    process: [
      { title: "Diagnóstico", text: "Organización, obligaciones y prioridades." },
      { title: "Plan de traspaso", text: "Calendario, responsabilidades, documentos y reporting." },
      { title: "Ejecución", text: "Registros, controles, declaraciones y revisiones con la dirección." },
      { title: "Control", text: "Revisión periódica de cifras, desviaciones, riesgos y acciones." }
    ],
    faq: [
      { question: "¿Qué servicios contables ofrece MEC en Tánger?", answer: "Entre otros, contabilidad y revisión, cuentas anuales, declaraciones fiscales, nóminas, seguimiento de plazos, reporting financiero y cuadros de mando para la dirección." },
      { question: "¿Existe la gestoría en Marruecos?", answer: "No con ese nombre. Las tareas que en España lleva una gestoría las asume en Marruecos un despacho contable o fiduciaria. Es lo que cubre la misión contable de MEC en Tánger." },
      { question: "¿Trabajan con filiales de empresas españolas?", answer: "Sí. MEC acompaña estructuras marroquíes e internacionales, en particular en reporting, flujos Marruecos-Europa y coordinación administrativa, financiera y fiscal." },
      { question: "¿Se puede cambiar de asesoría a mitad de año?", answer: "Sí. Preparamos un plan de traspaso con los documentos, los saldos, los plazos en curso y los accesos, para evitar retrasos en las declaraciones." },
      { question: "¿Qué documentos hacen falta para empezar?", answer: "En general: los últimos estados financieros, las declaraciones recientes, los extractos bancarios y los accesos necesarios. La lista exacta depende de su situación; la concretamos en la primera conversación." },
      { question: "¿Podemos empezar con un diagnóstico?", answer: "Sí. Una primera conversación permite definir el alcance: documentos disponibles, urgencias y la frecuencia de seguimiento adecuada." }
    ],
    relatedServices: [],
    keywords: ["asesoría contable Tánger", "gestoría en Marruecos", "asesoría en Marruecos", "contable en Tánger", "contabilidad Marruecos"]
  },

  // ───────────────────────── العربية ─────────────────────────
  {
    slug: "تأسيس-شركة-في-المغرب",
    group: "creation",
    locale: "ar",
    seoTitle: "تأسيس شركة في المغرب: مواكبة خطوة بخطوة | MEC طنجة",
    eyebrow: "التأسيس والهيكلة",
    title: "تأسيس شركة في المغرب بمنهجية واضحة",
    description:
      "حضّر لتأسيس شركتك في المغرب بخارطة طريق مالية ومحاسبية وجبائية وإدارية. مكتب MEC بطنجة يرتّب كل مرحلة وينسّق مع الموثق أو المحامي عند الحاجة.",
    intro:
      "يتطلب تأسيس شركة في المغرب الملاءمة بين النشاط والشركاء والحكامة والتمويل والبنك والجبايات والالتزامات الاجتماعية. يتولى مكتب Morocco Europe Consulting هيكلة هذه القرارات وإعداد الجدول الزمني، ويعمل مع الموثق أو المحامي المختص كلما تطلّب الملف عقدًا أو رأيًا قانونيًا. ويحتفظ المغاربة المقيمون بالخارج بمخاطَب واحد مخصّص في طنجة.",
    imageSrc: "/images/generated/mec-strategy-meeting.webp",
    imageAlt: "مواكبة مهنية لتأسيس شركة في المغرب",
    outcomes: ["مشروع مؤطَّر قبل الإيداع", "تمويل وتدفقات موثّقة", "جدول إداري واضح", "محاسبة جاهزة منذ الانطلاق"],
    sections: [
      {
        title: "تحويل الفكرة إلى ملف متماسك",
        text: "نوضّح النشاط والشركاء والحكامة والميزانية والتدفقات المرتقبة. وتُمكّن هذه القاعدة المتدخلين القانونيين والإداريين من إعداد ملف ينسجم مع الطريقة التي ستعمل بها الشركة فعليًا.",
        items: ["النموذج الاقتصادي والميزانية", "الحكامة والصلاحيات", "حاجيات التمويل", "التنظيم المحاسبي والجبائي"]
      },
      {
        title: "تحضير القرارات قبل أول فاتورة",
        text: "ينبغي الاستعداد مسبقًا للبنك والضريبة على القيمة المضافة والأجور والعقود والوثائق المثبتة والتقارير. يُعدّ MEC قائمة مراجعة للانطلاق ويواكب وضع أدوات التسيير."
      },
      {
        title: "تنسيق متعدد التخصصات",
        text: "عندما يتطلب الملف عقدًا أو رأيًا قانونيًا، نعمل مع الموثق أو المحامي المختص. يُوجَّه كل موضوع إلى المهني المناسب، مع تتبّع شامل للمشروع."
      }
    ],
    process: [
      { title: "تأطير المشروع", text: "النشاط والشركاء والسوق والميزانية والجدول الزمني." },
      { title: "الهيكلة", text: "سيناريوهات الحكامة والتمويل والتنظيم." },
      { title: "التنسيق", text: "الوثائق والمتدخلون والإجراءات وتتبّع المراحل." },
      { title: "الانطلاق", text: "المحاسبة والجبايات والأجور والخزينة ولوحة القيادة." }
    ],
    faq: [
      { question: "هل يمكن تأسيس شركة في المغرب دون الإقامة فيه؟", answer: "نعم، وهي حالة شائعة لدى المغاربة المقيمين بالخارج. تتوقف الوثائق المطلوبة والوكالات المحتملة على وضعيتك، ونحدّدها منذ تأطير المشروع ونتحقق منها مع المهنيين المختصين." },
      { question: "ما هي القرارات الأولى لتأسيس شركة في المغرب؟", answer: "يجب أولًا توضيح النشاط والشركاء والحكامة والتمويل والمقر والجدول الزمني، ثم يُختار الشكل القانوني (غالبًا الشركة ذات المسؤولية المحدودة SARL) بناءً على هذه العناصر." },
      { question: "هل يعوّض MEC الموثق أو المحامي؟", answer: "لا. يتولى MEC الجوانب المالية والمحاسبية والتشغيلية، وينسّق مع المهنيين المؤهلين بخصوص العقود والآراء القانونية." },
      { question: "هل تواكبون الشركة بعد التأسيس؟", answer: "نعم، يمكن أن تستمر المواكبة في المحاسبة والتصريحات والخزينة والتقارير وتتبّع النشاط." }
    ],
    relatedServices: [],
    keywords: ["تأسيس شركة في المغرب", "إنشاء شركة بالمغرب", "تأسيس شركة SARL", "الاستثمار في المغرب للمغاربة المقيمين بالخارج", "مواكبة إنشاء المقاولات"]
  },
  {
    slug: "توطين-شركة-أجنبية-في-المغرب",
    group: "implantation",
    locale: "ar",
    seoTitle: "توطين شركة أجنبية في المغرب: شركة تابعة أو فرع | MEC طنجة",
    eyebrow: "التنمية بين المغرب وأوروبا",
    title: "توطين شركة أجنبية في المغرب: شركة تابعة أو فرع أو شراكة",
    description:
      "يواكب MEC الشركات الأوروبية والمستثمرين الأجانب في الإعداد المالي والجبائي والمحاسبي والتشغيلي لاستقرارهم في المغرب.",
    intro:
      "يربط التوطين الناجح استراتيجية المجموعة بالواقع المغربي: الهيكلة والتمويل والتدفقات والجبايات والبنك والموارد البشرية والتقارير. ويساعد مكتب Morocco Europe Consulting الشركات الأوروبية على تأطير هذه المواضيع وتنسيق تنفيذها في المغرب انطلاقًا من طنجة.",
    imageSrc: "/images/generated/mec-hero-consulting-meeting.webp",
    imageAlt: "توطين شركة أوروبية في المغرب بمواكبة MEC",
    outcomes: ["سيناريوهات توطين مقارنة", "تدفقات المغرب-أوروبا مرصودة", "مخاطر والتزامات محدّدة", "خارطة طريق تشغيلية"],
    sections: [
      {
        title: "اختيار نموذج التوطين المناسب",
        text: "الشركة التابعة والفرع ومكتب الاتصال والشراكة لا تخدم الأهداف نفسها. ويأخذ التحليل بعين الاعتبار المراقبة والمسؤولية والنشاط المحلي والفوترة والتوظيف والتمويل وآفاق النمو."
      },
      {
        title: "تأمين التمويل والتدفقات العابرة للحدود",
        text: "يجب توثيق المساهمات والقروض والخدمات داخل المجموعة والأرباح الموزعة وباقي الأداءات. وتتيح خريطة التدفقات استباق معالجتها البنكية والمحاسبية والجبائية والتنظيمية.",
        items: ["الرأسمال والحسابات الجارية للشركاء", "العقود والفوترة داخل المجموعة", "الخزينة والبنك", "مستندات التمويل بالعملة الأجنبية"]
      },
      {
        title: "بناء التقارير الموجّهة إلى أوروبا",
        text: "قبل الانطلاق، حدّد المخطط المحاسبي ووتيرة الإقفال والمؤشرات والمسؤوليات وشكل التقارير الموجّهة إلى الشركة الأم. فهذه الأسس هي التي تحدد وضوح الأشهر الأولى."
      }
    ],
    process: [
      { title: "دراسة الجدوى", text: "الأهداف والأنشطة والقيود والسيناريوهات." },
      { title: "الهيكلة", text: "المالية والجبايات والبنك والحكامة والتقارير." },
      { title: "الاستقرار", text: "الجدول الزمني ومقدّمو الخدمات والوثائق والمراقبة." },
      { title: "التتبّع", text: "الإقفال والخزينة والامتثال وقرارات النمو." }
    ],
    faq: [
      { question: "كيف يمكن لشركة أوروبية أن تستقر في المغرب؟", answer: "توجد عدة خيارات حسب النشاط والأهداف. وتقارن دراسة الجدوى بين الهيكلة والحكامة والجبايات والتمويل والتوظيف والالتزامات التنظيمية." },
      { question: "لماذا يجب توثيق التدفقات بين الشركة الأم والمغرب؟", answer: "يوضّح التوثيق طبيعة كل أداء ومعالجته المحاسبية والجبائية والمستندات البنكية والمسؤوليات بين الكيانات." },
      { question: "هل يواكب MEC إعداد التقارير للشركة الأم؟", answer: "نعم. يمكن لـ MEC هيكلة الإقفال ولوحات القيادة والتقارير المالية لربط متطلبات المجموعة بأرقام الكيان المغربي." }
    ],
    relatedServices: [],
    keywords: ["توطين شركة في المغرب", "إحداث فرع لشركة أجنبية بالمغرب", "الاستثمار الأجنبي في المغرب", "شركة تابعة في المغرب"]
  },
  {
    slug: "مكتب-محاسبة-طنجة",
    group: "comptable",
    locale: "ar",
    seoTitle: "مكتب محاسبة في طنجة: محاسبة وجبايات وأجور | MEC",
    eyebrow: "مكتب محاسبة في طنجة",
    title: "مكتب محاسبة في طنجة للشركات والمستثمرين",
    description:
      "يواكب MEC الشركات في طنجة في مسك المحاسبة والجبايات والتقارير والأجور ولوحات القيادة والتدبير المالي.",
    intro:
      "يساعد مكتب Morocco Europe Consulting المسيّرين والمقاولات الصغرى والمتوسطة والشركات التابعة والمستثمرين على ضمان موثوقية محاسبتهم واحترام آجالهم وتحويل أرقامهم إلى قرارات. ويتولى فريقنا في طنجة التتبّع المحاسبي والجبائي والمالي بأسلوب واضح وسرّي.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "مكتب محاسبة في طنجة لتدبير مالية الشركات",
    outcomes: ["حسابات وآجال تحت السيطرة", "تقارير واضحة للإدارة", "مخاطَب محلي في طنجة", "تنسيق بين المغرب وأوروبا"],
    sections: [
      {
        title: "محاسبة تخدم قرارات الإدارة",
        text: "إلى جانب مسك الحسابات، ننظّم المعلومات لشرح الهامش والخزينة والفوارق والالتزامات. وتُكيَّف التقارير مع حجم المقاولة ووتيرة قرارات المسيّر.",
        items: ["مسك المحاسبة ومراجعتها", "القوائم التركيبية والإقرار الجبائي", "التصريحات وجدول الآجال", "تقارير شهرية ولوحات قيادة"]
      },
      {
        title: "للمقاولات والشركات التابعة والمشاريع الدولية",
        text: "نعمل مع مقاولات مغربية وهياكل دولية حاضرة في طنجة. وقد تشمل المهام تتبّع التدفقات مع أوروبا وإعداد الميزانيات وتحليل التكاليف والتنسيق مع المستشارين القانونيين للمقاولة.",
        items: ["المقاولات الصغرى والمتوسطة والمسيّرون", "الشركات التابعة لمجموعات أجنبية", "المستوردون والمصدّرون", "المقاولات قيد التأسيس أو إعادة الهيكلة"]
      },
      {
        title: "طنجة: قرب محلي ورؤية دولية",
        text: "يسهّل موقعنا في طنجة العمل مع مقاولات جهة طنجة-تطوان-الحسيمة والفاعلين الصناعيين واللوجستيين والمستثمرين الذين ينشطون بين المغرب وأوروبا."
      }
    ],
    process: [
      { title: "التشخيص", text: "التنظيم والالتزامات والأولويات." },
      { title: "خطة الاستلام", text: "الجدول الزمني والمسؤوليات والوثائق وطريقة التقارير." },
      { title: "التنفيذ", text: "التسجيلات والمراقبة والتصريحات والتواصل مع الإدارة." },
      { title: "القيادة", text: "مراجعة دورية للأرقام والفوارق والمخاطر والإجراءات." }
    ],
    faq: [
      { question: "ما هي الخدمات المحاسبية التي يقدمها MEC في طنجة؟", answer: "من بينها مسك المحاسبة ومراجعتها، والقوائم التركيبية، والإقرارات الجبائية، وتتبّع الآجال، والتقارير المالية، ولوحات القيادة للإدارة." },
      { question: "هل تعملون مع الشركات التابعة الأجنبية؟", answer: "نعم. يواكب MEC هياكل مغربية ودولية، خاصة في التقارير والتدفقات بين المغرب وأوروبا والتنسيق الإداري والمالي والجبائي." },
      { question: "هل يمكن البدء بتشخيص؟", answer: "نعم. يتيح لقاء أول تحديد نطاق المهمة والوثائق المتوفرة والنقاط المستعجلة ووتيرة التتبّع المناسبة." }
    ],
    relatedServices: [],
    keywords: ["مكتب محاسبة طنجة", "محاسب في طنجة", "مسك المحاسبة بالمغرب", "التصريحات الضريبية للشركات", "مكتب استشارة مالية طنجة"]
  },
  // ───────────────────────── Tax advisory (group "fiscal") ─────────────────────────
  {
    slug: "tax-advisory-morocco",
    group: "fiscal",
    locale: "en",
    seoTitle: "Tax Advisory & Compliance Services in Morocco | MEC Tangier",
    eyebrow: "Tax advisory and compliance",
    title: "Tax advisory and tax compliance services in Morocco",
    description:
      "VAT, corporate tax, withholding and Morocco–Europe flows: MEC in Tangier runs your company's tax calendar in Morocco and secures your filings.",
    intro:
      "Tax advisory for a company in Morocco covers three things: keeping the filing calendar (VAT, corporate income tax, salary income tax, withholding taxes), checking that each transaction is treated correctly, and anticipating the effects of each Finance Act. Morocco Europe Consulting, based in Tangier, prepares your returns, follows the e-filings and alerts you before every deadline, especially when your business works with Europe.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Tax compliance and filings for a company in Morocco",
    outcomes: ["Tax calendar under control", "Returns prepared and tracked", "Morocco–Europe flows analysed", "Alerts before deadlines"],
    sections: [
      {
        title: "The main taxes a company pays in Morocco",
        text: "A Moroccan company files several taxes, each with its own frequency and rules. The exact list depends on the activity, the turnover and the company's tax regime, so we set it with you at the first meeting, before building the calendar.",
        items: ["VAT: monthly or quarterly returns depending on the regime", "Corporate income tax: instalments and annual return", "Salary income tax, withheld through payroll", "Withholding taxes on certain payments", "Annual tax return and financial statements"]
      },
      {
        title: "A filing calendar kept all year round",
        text: "Every obligation has its date. We build your company's calendar, state who provides which document and when, prepare the returns and follow the e-filings on the tax administration's (DGI) online services. You are alerted before each deadline, not after it.",
        items: ["Shared deadline calendar", "Monthly list of documents to provide", "Review before e-filing", "Filing receipts kept on record"]
      },
      {
        title: "Tax compliance for foreign subsidiaries",
        text: "Subsidiaries of foreign groups face specific questions: intra-group invoicing and recharges, payments to the parent company or to non-resident providers, and the tax treaty that applies. We document these flows so that the Moroccan entity stays compliant and the group can explain its figures at headquarters.",
        items: ["Intra-group services and recharges", "Payments to non-residents", "Tax treaty review", "Documentation for group reporting"]
      },
      {
        title: "Flows with Europe, analysed before you invoice",
        text: "A company that invoices European clients does not face the same issues as a purely local business. The tax treaties Morocco has signed with France, Belgium, Spain or the Netherlands must be read against the real flows. We map contracts and payments, then have the applicable treatment validated."
      },
      {
        title: "Late filings and tax audits",
        text: "A late file is taken over in order: inventory of filed and missing returns, priorities, documents to gather, then a catch-up plan. If the tax administration audits the company or sends a request, we prepare the supporting documents, organise the replies and coordinate with a tax lawyer when the case requires it."
      },
      {
        title: "Each Finance Act, translated for your business",
        text: "Morocco's annual Finance Act changes part of the rules every year. We identify the measures that actually affect your business and adapt your forecasts and organisation."
      },
      {
        title: "Tax advisory or fiscal representation?",
        text: "Tax advisory is for companies established in Morocco. A foreign company that invoices Moroccan customers without a local establishment usually needs fiscal representation instead, which MEC also provides."
      }
    ],
    process: [
      { title: "Diagnosis", text: "Obligations, possible delays and risks." },
      { title: "Calendar", text: "Deadlines, owners and documents to provide." },
      { title: "Filings", text: "Preparation, review and e-filing." },
      { title: "Monitoring", text: "Finance Act updates and deadline alerts." }
    ],
    faq: [
      { question: "Which tax returns must a company file in Morocco?", answer: "Generally VAT, corporate income tax and its instalments, salary income tax, some withholding taxes and the annual tax return. The exact list and frequency depend on the company's activity and tax regime." },
      { question: "Is VAT filed monthly or quarterly in Morocco?", answer: "It depends on the company's regime, which is linked in particular to its turnover. We check your regime at the start of the assignment and build it into the calendar." },
      { question: "What does a tax compliance service include?", answer: "Building the filing calendar, preparing and reviewing the returns, e-filing them, keeping the receipts and alerting you before each deadline. MEC can also review specific transactions before you invoice." },
      { question: "Can you take over a file with late filings?", answer: "Yes. The diagnosis starts with an inventory of filed and missing returns, then we set up a catch-up plan with priorities and the documents needed." },
      { question: "Can you help with a tax audit?", answer: "Yes. We prepare the supporting documents, organise the replies to the tax administration and coordinate with a tax lawyer when needed." },
      { question: "Do you support companies invoicing in Europe?", answer: "Yes. We analyse contracts and flows with Europe, including VAT, withholding taxes and the application of tax treaties, then have the sensitive points validated." }
    ],
    relatedServices: [],
    keywords: ["tax advisory Morocco", "tax compliance Morocco", "tax services Morocco", "corporate tax Morocco", "VAT Morocco"]
  },
  {
    slug: "fiscaal-advies-marokko",
    group: "fiscal",
    locale: "nl",
    seoTitle: "Fiscaal advies in Marokko: btw, vennootschapsbelasting | MEC",
    eyebrow: "Bedrijfsfiscaliteit in Marokko",
    title: "Fiscaal advies en aangiftes voor bedrijven in Marokko",
    description:
      "Btw, vennootschapsbelasting, bronheffingen en stromen met Europa: MEC in Tanger beheert de fiscale kalender van je bedrijf in Marokko en je aangiftes.",
    intro:
      "Fiscaliteit in Marokko is meer dan op tijd aangifte doen. Het commerciële model en de fiscale behandeling moeten kloppen, zeker wanneer je bedrijf Europese klanten factureert, diensten uit het buitenland ontvangt of een niet-inwoner betaalt. Morocco Europe Consulting in Tanger plant je deadlines, bereidt je aangiftes voor en waarschuwt je vóór de belangrijke data.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Fiscale aangiftes van een bedrijf in Marokko",
    outcomes: ["Fiscale kalender onder controle", "Aangiftes voorbereid en opgevolgd", "Stromen Marokko-Europa geanalyseerd", "Alerts vóór de deadlines"],
    sections: [
      {
        title: "Een aangiftekalender die het hele jaar klopt",
        text: "Btw, vennootschapsbelasting, belasting op lonen, bronheffingen en de jaarlijkse fiscale aangifte hebben elk hun eigen ritme. We stellen de kalender van je bedrijf op, bereiden de aangiftes voor en volgen de elektronische aangiftes bij de Marokkaanse belastingadministratie (DGI) op.",
        items: ["Btw", "Vennootschapsbelasting", "Belasting op lonen en bronheffingen", "Jaarrekening en fiscale aangifte"]
      },
      {
        title: "Stromen met Europa, bekeken vóór je factureert",
        text: "Een bedrijf dat Europese klanten factureert, intragroepsdiensten ontvangt of een niet-inwoner betaalt, heeft andere aandachtspunten dan een louter lokale activiteit. De belastingverdragen van Marokko met België, Nederland, Frankrijk of Spanje moeten gelezen worden in het licht van de echte stromen. We brengen contracten en betalingen in kaart en laten de toepasselijke behandeling bevestigen.",
        items: ["Facturatie aan Europese klanten", "Intragroepsdiensten", "Betalingen aan niet-inwoners", "Belastingverdragen"]
      },
      {
        title: "Elke Marokkaanse financiewet, vertaald naar je bedrijf",
        text: "De jaarlijkse financiewet wijzigt telkens een deel van de regels. We bekijken welke maatregelen je activiteit echt raken en passen je prognoses en organisatie aan. Complexe fiscale keuzes worden afgetoetst aan je situatie, waar nodig met de bevoegde professionals."
      }
    ],
    process: [
      { title: "Diagnose", text: "Verplichtingen, eventuele achterstand en risico's." },
      { title: "Kalender", text: "Deadlines, verantwoordelijken en documenten." },
      { title: "Aangiftes", text: "Voorbereiding, controle en elektronische aangifte." },
      { title: "Opvolging", text: "Financiewet en alerts vóór de deadlines." }
    ],
    faq: [
      { question: "Welke fiscale aangiftes moet een vennootschap in Marokko indienen?", answer: "Meestal de btw, de vennootschapsbelasting en de voorschotten, de belasting op lonen, bepaalde bronheffingen en de jaarlijkse fiscale aangifte. De precieze lijst en frequentie hangen af van de activiteit en het belastingstelsel van het bedrijf." },
      { question: "Kunnen jullie een dossier met achterstand overnemen?", answer: "Ja. De diagnose begint met een overzicht van de ingediende en ontbrekende aangiftes, daarna volgt een inhaalplan met prioriteiten en de nodige documenten." },
      { question: "Begeleiden jullie bedrijven die in Europa factureren?", answer: "Ja. We analyseren contracten en stromen met Europa, onder meer btw, bronheffingen en de toepassing van belastingverdragen, en laten de gevoelige punten bevestigen." }
    ],
    relatedServices: [],
    keywords: ["fiscaal advies Marokko", "btw Marokko", "vennootschapsbelasting Marokko", "boekhouder Marokko belasting", "fiscaliteit Marokko bedrijf"]
  },
  {
    slug: "asesoria-fiscal-marruecos",
    group: "fiscal",
    locale: "es",
    seoTitle: "Asesoría fiscal en Marruecos: IVA, impuesto de sociedades | MEC",
    eyebrow: "Fiscalidad de empresas en Marruecos",
    title: "Asesoría fiscal y declaraciones para empresas en Marruecos",
    description:
      "IVA, impuesto de sociedades, retenciones y flujos con Europa: MEC, en Tánger, organiza el calendario fiscal de su empresa en Marruecos y sus declaraciones.",
    intro:
      "La fiscalidad de una empresa en Marruecos no se limita a declarar a tiempo. El modelo comercial y el tratamiento fiscal deben ser coherentes, sobre todo cuando la empresa factura a clientes europeos, recibe servicios del extranjero o paga a un no residente. Morocco Europe Consulting, con sede en Tánger, organiza sus plazos, prepara sus declaraciones y le avisa antes de las fechas clave.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Declaraciones fiscales de una empresa en Marruecos",
    outcomes: ["Calendario fiscal bajo control", "Declaraciones preparadas y seguidas", "Flujos Marruecos-Europa analizados", "Alertas antes de los plazos"],
    sections: [
      {
        title: "Un calendario de declaraciones al día todo el año",
        text: "IVA, impuesto sobre sociedades, impuesto sobre la renta de los asalariados, retenciones y declaración fiscal anual: cada obligación tiene su periodicidad. Elaboramos el calendario de su empresa, preparamos las declaraciones y seguimos las presentaciones telemáticas ante la administración tributaria marroquí (DGI).",
        items: ["IVA", "Impuesto sobre sociedades", "IR sobre salarios y retenciones", "Cuentas anuales y declaración fiscal"]
      },
      {
        title: "Los flujos con Europa, analizados antes de facturar",
        text: "Una sociedad que factura a clientes europeos, recibe servicios intragrupo o paga a un proveedor no residente no tiene los mismos retos que una actividad puramente local. Los convenios fiscales firmados por Marruecos con España, Francia, Bélgica o los Países Bajos deben leerse a la luz de los flujos reales. Mapeamos contratos y pagos y hacemos validar el tratamiento aplicable.",
        items: ["Facturación a clientes europeos", "Servicios intragrupo", "Pagos a no residentes", "Convenios fiscales"]
      },
      {
        title: "Cada Ley de Finanzas, traducida para su empresa",
        text: "La Ley de Finanzas anual modifica cada año parte de las reglas. Identificamos las medidas que afectan realmente a su actividad y adaptamos sus previsiones y su organización. Las decisiones fiscales complejas se validan según su situación, con los profesionales habilitados cuando es necesario."
      }
    ],
    process: [
      { title: "Diagnóstico", text: "Obligaciones, posibles retrasos y riesgos." },
      { title: "Calendario", text: "Plazos, responsables y documentos." },
      { title: "Declaraciones", text: "Preparación, control y presentación telemática." },
      { title: "Seguimiento", text: "Ley de Finanzas y alertas antes de los plazos." }
    ],
    faq: [
      { question: "¿Qué declaraciones fiscales debe presentar una sociedad en Marruecos?", answer: "Por lo general, el IVA, el impuesto sobre sociedades y sus pagos a cuenta, el impuesto sobre la renta de los asalariados, algunas retenciones y la declaración fiscal anual. La lista exacta y la periodicidad dependen de la actividad y del régimen de la empresa." },
      { question: "¿Pueden retomar un expediente con retrasos?", answer: "Sí. El diagnóstico empieza por el inventario de las declaraciones presentadas y pendientes; después establecemos un plan de regularización con prioridades y documentos." },
      { question: "¿Acompañan a empresas que facturan en Europa?", answer: "Sí. Analizamos los contratos y flujos con Europa, en particular el IVA, las retenciones y la aplicación de los convenios fiscales, y hacemos validar los puntos sensibles." }
    ],
    relatedServices: [],
    keywords: ["asesoría fiscal Marruecos", "IVA Marruecos", "impuesto de sociedades Marruecos", "asesoría internacional Marruecos", "fiscalidad empresa Marruecos"]
  },
  {
    slug: "استشارة-جبائية-في-المغرب",
    group: "fiscal",
    locale: "ar",
    seoTitle: "الاستشارة الجبائية في المغرب: الضريبة على القيمة المضافة والشركات | MEC",
    eyebrow: "جبايات المقاولات في المغرب",
    title: "الاستشارة الجبائية والتصريحات الضريبية للمقاولات في المغرب",
    description:
      "الضريبة على القيمة المضافة، الضريبة على الشركات، الاقتطاع من المنبع والتدفقات مع أوروبا: ينظّم مكتب MEC بطنجة الجدول الجبائي لمقاولتكم ويؤمّن تصريحاتكم.",
    intro:
      "لا تقتصر جبايات المقاولة في المغرب على التصريح في الآجال. فيجب أن يظل النموذج التجاري منسجمًا مع المعالجة الجبائية، خاصة عندما تفوتر المقاولة لزبناء أوروبيين أو تتلقى خدمات من الخارج أو تؤدي لغير مقيم. ينظّم مكتب Morocco Europe Consulting بطنجة آجالكم ويُعدّ تصريحاتكم وينبّهكم قبل التواريخ المهمة.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "التصريحات الجبائية لمقاولة في المغرب",
    outcomes: ["جدول جبائي تحت السيطرة", "تصريحات محضّرة ومتابَعة", "تدفقات المغرب-أوروبا محلَّلة", "تنبيهات قبل الآجال"],
    sections: [
      {
        title: "جدول تصريحات مضبوط طوال السنة",
        text: "لكل التزام وتيرته: الضريبة على القيمة المضافة، والضريبة على الشركات، والضريبة على دخل الأجراء، والاقتطاعات من المنبع، والإقرار الجبائي السنوي. نُعدّ جدول مقاولتكم ونحضّر التصريحات ونتابع الإيداع الإلكتروني لدى المديرية العامة للضرائب.",
        items: ["الضريبة على القيمة المضافة", "الضريبة على الشركات", "الضريبة على الأجور والاقتطاعات من المنبع", "القوائم التركيبية والإقرار الجبائي"]
      },
      {
        title: "التدفقات مع أوروبا تُحلَّل قبل الفوترة",
        text: "المقاولة التي تفوتر لزبناء أوروبيين أو تتلقى خدمات داخل المجموعة أو تؤدي لمورّد غير مقيم لا تواجه نفس الرهانات التي يواجهها نشاط محلي صرف. ويجب قراءة الاتفاقيات الجبائية التي وقّعها المغرب مع فرنسا وبلجيكا وإسبانيا وهولندا في ضوء التدفقات الفعلية. نرسم خريطة العقود والأداءات ثم نتحقق من المعالجة المطبقة.",
        items: ["الفوترة لزبناء أوروبيين", "الخدمات داخل المجموعة", "الأداءات لغير المقيمين", "الاتفاقيات الجبائية"]
      },
      {
        title: "كل قانون مالية مترجَم لمقاولتكم",
        text: "يغيّر قانون المالية كل سنة جزءًا من القواعد. نحدد التدابير التي تهم نشاطكم فعلًا ونكيّف توقعاتكم وتنظيمكم. ويُتحقق من الاختيارات الجبائية المعقدة حسب وضعيتكم، مع المهنيين المؤهلين عند الحاجة."
      }
    ],
    process: [
      { title: "التشخيص", text: "الالتزامات والتأخرات المحتملة والمخاطر." },
      { title: "الجدول الزمني", text: "الآجال والمسؤولون والوثائق المطلوبة." },
      { title: "التصريحات", text: "الإعداد والمراقبة والإيداع الإلكتروني." },
      { title: "اليقظة", text: "قانون المالية والتنبيهات قبل الآجال." }
    ],
    faq: [
      { question: "ما هي التصريحات الجبائية التي يجب على الشركة إيداعها في المغرب؟", answer: "عمومًا: الضريبة على القيمة المضافة، والضريبة على الشركات وتسبيقاتها، والضريبة على دخل الأجراء، وبعض الاقتطاعات من المنبع، والإقرار الجبائي السنوي. وتتوقف اللائحة الدقيقة والوتيرة على النشاط والنظام الجبائي للمقاولة." },
      { question: "هل يمكنكم استلام ملف متأخر؟", answer: "نعم. يبدأ التشخيص بجرد التصريحات المودعة والناقصة، ثم نضع خطة تسوية بالأولويات والوثائق اللازمة." },
      { question: "هل تواكبون المقاولات التي تفوتر في أوروبا؟", answer: "نعم. نحلل العقود والتدفقات مع أوروبا، خاصة الضريبة على القيمة المضافة والاقتطاعات من المنبع وتطبيق الاتفاقيات الجبائية، ثم نتحقق من النقاط الحساسة." }
    ],
    relatedServices: [],
    keywords: ["استشارة جبائية المغرب", "الضريبة على القيمة المضافة المغرب", "الضريبة على الشركات المغرب", "التصريحات الضريبية للشركات"]
  },
  // ───────────────────────── Fiscal representation (group "representation") ─────────────────────────
  {
    slug: "fiscal-representation-morocco",
    group: "representation",
    locale: "en",
    seoTitle: "Fiscal Representation in Morocco: VAT Representative | MEC",
    eyebrow: "Fiscal representation",
    title: "Fiscal representation in Morocco for foreign companies",
    description:
      "Foreign company with taxable operations in Morocco? MEC in Tangier checks your obligations and acts as your fiscal representative for VAT and returns.",
    intro:
      "A foreign company that makes VAT-taxable supplies in Morocco without a local establishment may be required to appoint a tax representative domiciled in Morocco and accredited with the tax administration. The representative files and pays VAT on the company's behalf. Morocco Europe Consulting, based in Tangier, first confirms whether your business is in scope, then acts as your fiscal representative with one dedicated contact.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Fiscal representation of a foreign company in Morocco",
    outcomes: ["Obligation confirmed before any step", "A representative domiciled in Morocco", "VAT filed and paid on time", "One point of contact in Tangier"],
    sections: [
      {
        title: "Who needs a fiscal representative in Morocco?",
        text: "The question arises as soon as a company with no establishment in Morocco invoices taxable operations to Moroccan customers: services, works, installations, licences or consulting. The place of performance, the type of customer, the length of the assignment and the tax treaty between Morocco and your country all change the answer. We start from your contracts and invoices and tell you, in writing, what applies.",
        items: ["Foreign service provider invoicing a Moroccan client", "European company performing works or an installation in Morocco", "Software or consulting firm with no local entity", "Company preparing a future establishment in Morocco"]
      },
      {
        title: "What your fiscal representative actually does",
        text: "Once accredited, the representative acts for your company with the Moroccan tax administration. MEC keeps the calendar, prepares the VAT returns, organises payments from your accounts and keeps the supporting documents. You are alerted before each deadline and receive regular updates.",
        items: ["Accreditation file with the tax administration", "VAT returns and payments", "Withholding tax follow-up", "Replies to tax administration requests", "Document retention"]
      },
      {
        title: "Working with your finance team abroad",
        text: "Your finance team keeps control of invoicing. Each month, MEC works from the invoices issued to Moroccan customers, prepares the VAT return and tells you the amount due and the deadline before filing. Filings and payment receipts are kept and shared with you, so your auditors in Europe can follow the Moroccan side without extra work."
      },
      {
        title: "What happens without a representative?",
        text: "Without a representative, your company loses control of its VAT in Morocco: VAT or withholding may fall on your Moroccan customer, which complicates pricing and invoicing. A long or repeated assignment can also create a permanent establishment, with further obligations. It is better to know before signing the contract."
      },
      {
        title: "Fiscal representative, branch or subsidiary?",
        text: "Fiscal representation suits a one-off or limited activity. Once the activity becomes regular, with staff, premises or recurring contracts, a branch or a subsidiary may fit better. We compare the three options from a tax, accounting and practical angle, then coordinate with the notary or lawyer if an entity has to be set up.",
        items: ["Fiscal representation: one-off assignment, no local entity", "Branch: lasting presence attached to the parent company", "Subsidiary: Moroccan company with its own accounts"]
      },
      {
        title: "Documents you need",
        text: "To check the obligation: your contracts or purchase orders, the invoices issued or planned and a description of the work performed in Morocco with its duration. For the appointment: the company's registration documents and the identity of its legal representative."
      },
    ],
    process: [
      { title: "Review", text: "Contracts, invoices, customers and place of performance in Morocco." },
      { title: "Accreditation", text: "Representative file with the tax administration." },
      { title: "Filings", text: "VAT, payments and a shared calendar." },
      { title: "Follow-up", text: "Alerts, replies to the administration and business changes." }
    ],
    faq: [
      { question: "What is a fiscal representative in Morocco?", answer: "A person or company domiciled in Morocco and accredited with the tax administration to meet the tax obligations of a non-resident company, in particular VAT returns and payments." },
      { question: "Does my foreign company need a fiscal representative?", answer: "If it makes VAT-taxable supplies in Morocco without an establishment there, it may be required to appoint one. MEC checks your situation from your contracts before any step." },
      { question: "What happens if I don't appoint one?", answer: "VAT or withholding may then fall on your Moroccan customer, and you lose control of your filings. The permanent establishment risk should also be checked." },
      { question: "Does fiscal representation create a permanent establishment?", answer: "No. It is a way to meet tax obligations. Whether you have a permanent establishment depends on your actual activity in Morocco and is reviewed separately." },
      { question: "Do I need to set up a company in Morocco?", answer: "Not for a one-off assignment. If the activity becomes long-term, we compare a branch, a subsidiary or a partnership with you." },
      { question: "Can everything be handled remotely?", answer: "Yes. Documents are exchanged online and reviews are held by video call. Our team can also meet you by appointment in Tangier." }
    ],
    relatedServices: [],
    keywords: ["fiscal representation Morocco", "fiscal representative Morocco", "tax representative Morocco", "VAT representative Morocco", "non-resident company VAT Morocco"]
  },
  {
    slug: "fiscale-vertegenwoordiging-marokko",
    group: "representation",
    locale: "nl",
    seoTitle: "Fiscale vertegenwoordiging in Marokko | MEC Tanger",
    eyebrow: "Fiscale vertegenwoordiging",
    title: "Fiscale vertegenwoordiging in Marokko voor buitenlandse bedrijven",
    description:
      "Buitenlands bedrijf met belastbare verrichtingen in Marokko? MEC in Tanger bekijkt je verplichtingen en treedt op als fiscaal vertegenwoordiger voor btw.",
    intro:
      "Een buitenlands bedrijf kan Marokkaanse klanten factureren, er een dienst leveren of er een contract uitvoeren zonder een lokale vennootschap op te richten. De Marokkaanse fiscale regels kunnen dan een fiscaal vertegenwoordiger met woonplaats in Marokko vereisen, vooral voor de btw. Morocco Europe Consulting kijkt eerst na of jouw situatie dat vraagt en neemt daarna de formaliteiten, aangiftes en opvolging op zich, met één vaste contactpersoon in Tanger.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Fiscale vertegenwoordiging van een buitenlands bedrijf in Marokko",
    outcomes: ["Verplichtingen eerst geanalyseerd", "Een vertegenwoordiger in Marokko", "Aangiftes en betalingen opgevolgd", "Eén contactpersoon in Tanger"],
    sections: [
      {
        title: "Weten of je een fiscaal vertegenwoordiger nodig hebt",
        text: "Dat hangt af van je verrichtingen in Marokko, je klanten, de duur van de opdracht en het al dan niet bestaan van een vaste inrichting. We analyseren je contracten en stromen en zeggen je duidelijk welke verplichtingen gelden, ook wat er gebeurt zonder vertegenwoordiger (bijvoorbeeld btw of een inhouding ten laste van je Marokkaanse klant).",
        items: ["Soort verrichtingen in Marokko", "Klanten en plaats van uitvoering", "Risico op vaste inrichting", "Toepasselijke belastingverdragen"]
      },
      {
        title: "Fiscale vertegenwoordiging van begin tot eind",
        text: "Is vertegenwoordiging nodig, dan bereidt MEC het dossier voor bij de belastingadministratie, bewaakt de kalender, stelt de btw-aangiftes op, organiseert de betalingen en bewaart de bewijsstukken. Je krijgt een regelmatige opvolging en alerts vóór elke deadline.",
        items: ["Erkenningsdossier bij de administratie", "Btw-aangiftes en betalingen", "Opvolging van bronheffingen", "Bewaring van bewijsstukken"]
      },
      {
        title: "Vooruitkijken: eenmalige opdracht of vestiging",
        text: "Groeit je activiteit in Marokko, dan komt de vraag naar een filiaal, een bijkantoor of een lokale partner. We vergelijken de scenario's met jou en stemmen waar nodig af met de bevoegde notaris of advocaat."
      }
    ],
    process: [
      { title: "Analyse", text: "Contracten, stromen, klanten en verplichtingen." },
      { title: "Aanstelling", text: "Vertegenwoordigingsdossier en formaliteiten." },
      { title: "Aangiftes", text: "Btw, betalingen en fiscale kalender." },
      { title: "Opvolging", text: "Rapportering, alerts en evolutie van de activiteit." }
    ],
    faq: [
      { question: "Wat is een fiscaal vertegenwoordiger in Marokko?", answer: "Een persoon met woonplaats in Marokko die een niet-ingezeten bedrijf aanstelt om bepaalde fiscale verplichtingen in zijn naam te vervullen, vooral voor de btw: aangiftes, betalingen en contact met de administratie." },
      { question: "Moet mijn buitenlands bedrijf een fiscaal vertegenwoordiger aanstellen?", answer: "Dat hangt af van je verrichtingen, je klanten en je aanwezigheid in Marokko. MEC bekijkt je situatie geval per geval vóór elke stap; de toepasselijke regels worden voor je dossier bevestigd." },
      { question: "Moet ik een vennootschap oprichten in Marokko?", answer: "Niet noodzakelijk. Een eenmalige opdracht kan zonder lokale vennootschap. Wordt de activiteit blijvend, dan vergelijken we de opties: filiaal, bijkantoor of partnership." },
      { question: "Kan alles op afstand?", answer: "Ja, het grootste deel van de opvolging gebeurt op afstand. Op afspraak ontvangen we je ook in het centrum van Tanger." }
    ],
    relatedServices: [],
    keywords: ["fiscale vertegenwoordiging Marokko", "fiscaal vertegenwoordiger Marokko", "btw Marokko buitenlands bedrijf", "niet-ingezeten bedrijf Marokko"]
  },
  {
    slug: "representante-fiscal-marruecos",
    group: "representation",
    locale: "es",
    seoTitle: "Representante fiscal en Marruecos para empresas no residentes | MEC",
    eyebrow: "Representante fiscal",
    title: "Representación fiscal en Marruecos para empresas extranjeras",
    description:
      "¿Empresa extranjera con operaciones sujetas a impuestos en Marruecos? MEC, en Tánger, revisa sus obligaciones y actúa como su representante fiscal.",
    intro:
      "Una empresa extranjera puede facturar a clientes marroquíes, prestar un servicio en Marruecos o ejecutar allí un contrato sin crear una sociedad local. La normativa fiscal marroquí puede exigir entonces la designación de un representante fiscal domiciliado en Marruecos, en particular para el IVA. Morocco Europe Consulting comprueba primero si su situación lo requiere y después se ocupa de los trámites, las declaraciones y el seguimiento, con un interlocutor dedicado en Tánger.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "Representación fiscal de una empresa extranjera en Marruecos",
    outcomes: ["Obligaciones analizadas antes de actuar", "Un representante domiciliado en Marruecos", "Declaraciones y pagos al día", "Un único interlocutor en Tánger"],
    sections: [
      {
        title: "Saber si debe designar un representante fiscal",
        text: "Depende de la naturaleza de sus operaciones en Marruecos, de sus clientes, de la duración de la misión y de la existencia o no de un establecimiento permanente. Analizamos sus contratos y flujos y le indicamos con claridad las obligaciones aplicables, incluidas las consecuencias de no tener representante (por ejemplo, un IVA o una retención a cargo de su cliente marroquí).",
        items: ["Naturaleza de las operaciones en Marruecos", "Clientes y lugar de ejecución", "Riesgo de establecimiento permanente", "Convenios fiscales aplicables"]
      },
      {
        title: "Una representación fiscal gestionada de principio a fin",
        text: "Cuando la representación es necesaria, MEC prepara el expediente ante la administración tributaria, controla el calendario, elabora las declaraciones de IVA, organiza los pagos y conserva los justificantes. Recibe un seguimiento regular y alertas antes de cada plazo.",
        items: ["Expediente de acreditación ante la administración", "Declaraciones y pagos de IVA", "Seguimiento de las retenciones", "Archivo de justificantes"]
      },
      {
        title: "Preparar el futuro: misión puntual o implantación",
        text: "Si su actividad en Marruecos crece, se plantea la opción de una filial, una sucursal o un socio local. Comparamos los escenarios con usted y coordinamos, cuando es necesario, con el notario o el abogado competente."
      }
    ],
    process: [
      { title: "Análisis", text: "Contratos, flujos, clientes y obligaciones." },
      { title: "Designación", text: "Expediente de representación y trámites." },
      { title: "Declaraciones", text: "IVA, pagos y calendario fiscal." },
      { title: "Seguimiento", text: "Reporting, alertas y evolución de la actividad." }
    ],
    faq: [
      { question: "¿Qué es un representante fiscal en Marruecos?", answer: "Una persona domiciliada en Marruecos designada por una empresa no residente para cumplir en su nombre determinadas obligaciones fiscales, en particular en materia de IVA: declaraciones, pagos y relación con la administración." },
      { question: "¿Mi empresa extranjera debe designar un representante fiscal?", answer: "Depende de sus operaciones, sus clientes y su presencia en Marruecos. MEC analiza su situación caso por caso antes de cualquier trámite; las normas aplicables se confirman según su expediente." },
      { question: "¿Es necesario crear una sociedad en Marruecos?", answer: "No necesariamente. Una misión puntual puede realizarse sin sociedad local. Si la actividad se vuelve duradera, comparamos las opciones: filial, sucursal o alianza." },
      { question: "¿Se puede gestionar todo a distancia?", answer: "Sí, la mayor parte del seguimiento se hace a distancia. Nuestro equipo también le recibe con cita previa en el centro de Tánger." }
    ],
    relatedServices: [],
    keywords: ["representante fiscal Marruecos", "representación fiscal Marruecos", "IVA no residente Marruecos", "empresa española Marruecos impuestos"]
  },
  {
    slug: "التمثيل-الجبائي-في-المغرب",
    group: "representation",
    locale: "ar",
    seoTitle: "التمثيل الجبائي في المغرب للشركات غير المقيمة | MEC طنجة",
    eyebrow: "التمثيل الجبائي",
    title: "التمثيل الجبائي في المغرب للشركات الأجنبية",
    description:
      "شركة أجنبية تقوم بعمليات خاضعة للضريبة في المغرب؟ يدرس مكتب MEC بطنجة التزاماتكم ويتولى تمثيلكم الجبائي في الضريبة على القيمة المضافة والتصريحات.",
    intro:
      "يمكن لشركة أجنبية أن تفوتر لزبناء مغاربة أو تقدّم خدمة في المغرب أو تنفّذ فيه عقدًا دون تأسيس شركة محلية. وقد تفرض القواعد الجبائية المغربية حينها تعيين ممثل جبائي مقيم في المغرب، خاصة بالنسبة للضريبة على القيمة المضافة. يتحقق مكتب Morocco Europe Consulting أولًا مما إذا كانت وضعيتكم تستلزم ذلك، ثم يتولى الإجراءات والتصريحات والتتبّع، مع مخاطَب مخصّص في طنجة.",
    imageSrc: "/images/sections/finance-table.webp",
    imageAlt: "التمثيل الجبائي لشركة أجنبية في المغرب",
    outcomes: ["تحليل الالتزامات قبل أي إجراء", "ممثل مقيم في المغرب", "تتبّع التصريحات والأداءات", "مخاطَب واحد في طنجة"],
    sections: [
      {
        title: "معرفة ما إذا كان عليكم تعيين ممثل جبائي",
        text: "يتوقف ذلك على طبيعة عملياتكم في المغرب وزبنائكم ومدة المهمة ووجود منشأة دائمة من عدمه. نحلل عقودكم وتدفقاتكم ونوضّح لكم الالتزامات المطبقة، بما في ذلك عواقب غياب الممثل (مثل ضريبة على القيمة المضافة أو اقتطاع على عاتق زبونكم المغربي).",
        items: ["طبيعة العمليات المنجزة في المغرب", "الزبناء ومكان التنفيذ", "خطر المنشأة الدائمة", "الاتفاقيات الجبائية المطبقة"]
      },
      {
        title: "تمثيل جبائي متكامل من البداية إلى النهاية",
        text: "عندما يكون التمثيل ضروريًا، يُعدّ MEC الملف لدى الإدارة الجبائية، ويضبط الجدول الزمني، ويُعدّ تصريحات الضريبة على القيمة المضافة، وينظّم الأداءات، ويحتفظ بالوثائق المثبتة. وتتوصلون بتتبّع منتظم وتنبيهات قبل كل أجل.",
        items: ["ملف الاعتماد لدى الإدارة", "تصريحات وأداءات الضريبة على القيمة المضافة", "تتبّع الاقتطاعات من المنبع", "أرشفة الوثائق المثبتة"]
      },
      {
        title: "التحضير للمرحلة المقبلة: مهمة ظرفية أو توطين",
        text: "إذا تطوّر نشاطكم في المغرب، يُطرح خيار الشركة التابعة أو الفرع أو الشريك المحلي. نقارن السيناريوهات معكم وننسّق عند الحاجة مع الموثق أو المحامي المختص."
      }
    ],
    process: [
      { title: "التحليل", text: "العقود والتدفقات والزبناء والالتزامات." },
      { title: "التعيين", text: "ملف التمثيل والإجراءات." },
      { title: "التصريحات", text: "الضريبة على القيمة المضافة والأداءات والجدول الجبائي." },
      { title: "التتبّع", text: "التقارير والتنبيهات وتطور النشاط." }
    ],
    faq: [
      { question: "ما هو الممثل الجبائي في المغرب؟", answer: "شخص مقيم في المغرب تعيّنه شركة غير مقيمة للقيام نيابة عنها ببعض الالتزامات الجبائية، خاصة المتعلقة بالضريبة على القيمة المضافة: التصريحات والأداءات والتواصل مع الإدارة." },
      { question: "هل يجب على شركتي الأجنبية تعيين ممثل جبائي؟", answer: "يتوقف ذلك على عملياتكم وزبنائكم وحضوركم في المغرب. يدرس MEC وضعيتكم حالة بحالة قبل أي إجراء، ويُتحقق من القواعد المطبقة حسب ملفكم." },
      { question: "هل يجب تأسيس شركة في المغرب؟", answer: "ليس بالضرورة. يمكن إنجاز مهمة ظرفية دون شركة محلية. وإذا أصبح النشاط دائمًا، نقارن معكم الخيارات: شركة تابعة أو فرع أو شراكة." },
      { question: "هل يمكن إنجاز كل شيء عن بُعد؟", answer: "نعم، يتم الجزء الأكبر من التتبّع عن بُعد. ويستقبلكم فريقنا أيضًا بموعد في وسط طنجة." }
    ],
    relatedServices: [],
    keywords: ["التمثيل الجبائي في المغرب", "ممثل جبائي المغرب", "الضريبة على القيمة المضافة لغير المقيمين", "شركة أجنبية الضرائب المغرب"]
  },

  // ───────────────────────── Transaction advisory (group "transaction") ─────────────────────────
  {
    slug: "transaction-advisory-morocco",
    group: "transaction",
    locale: "en",
    seoTitle: "Transaction Advisory & Due Diligence in Morocco | MEC",
    eyebrow: "Transaction advisory",
    title: "Transaction advisory and financial due diligence in Morocco",
    description:
      "Acquisition, stake or partnership in Morocco: MEC reviews the target's accounts, cash, tax and social risks to secure your decision and your negotiation.",
    intro:
      "Transaction advisory means checking, before you sign, what the company you are buying or investing in is really worth, then turning the findings into negotiation points. Morocco Europe Consulting performs financial, tax and social due diligence on companies in Morocco, focused on what changes the decision: quality of earnings, cash, debt, commitments and risks. Legal aspects are handled with the relevant lawyer or notary.",
    imageSrc: "/images/generated/mec-audit-compliance.webp",
    imageAlt: "Financial due diligence before an acquisition in Morocco",
    outcomes: ["Risks identified before signing", "Earnings and cash normalised", "Documented negotiation points", "A clear report for the decision"],
    sections: [
      {
        title: "Transaction advisory services we provide",
        text: "Each assignment starts from your project: full acquisition, equity stake, partnership or preparation of a sale. The scope is set at the start so that the report answers your decision, without unnecessary volume. For a buyer or investor, the review identifies what could change the price or the structure of the deal. For a seller, preparing the figures before opening a data room avoids surprises during negotiation and speeds up the buyer's review.",
        items: ["Buy-side financial due diligence", "Tax and social due diligence", "Independent review of a business plan", "Vendor preparation before a sale", "Review of a partner before a joint venture"]
      },
      {
        title: "What we review in a Moroccan target",
        text: "The work is based on the accounts, the tax returns and the management data of the company. We compare them with each other and with the bank statements, to check that reported results turn into cash and that obligations are recorded.",
        items: ["Financial statements and general ledger", "Tax returns and correspondence with the tax administration", "Payroll and social declarations", "Bank statements, debt and guarantees", "Main customer and supplier contracts, with the legal adviser"]
      },
      {
        title: "Due diligence focused on what matters",
        text: "We start from your questions: what do you want to buy, at what price, with which acceptable risks? The scope of the review follows from them.",
        items: ["Quality and recurrence of earnings", "Cash, working capital and net debt", "Off-balance-sheet commitments", "Tax and social risks"]
      },
      {
        title: "Findings turned into negotiation levers",
        text: "Each finding is quantified where possible and linked to a concrete consequence: price adjustment, warranty to include, condition precedent or issue to fix before signing. You get documented arguments to negotiate.",
        items: ["Adjustments and normalisation", "Points of attention for the contract", "Summary for the decision committee"]
      },
      {
        title: "Deliverables",
        text: "You receive a report that separates material findings from minor points, a summary for the decision committee and the list of negotiation points, each with its possible effect on the price or the contract."
      },
      {
        title: "Why a local team matters",
        text: "Reading Moroccan accounts, tax returns and social declarations requires knowing how they are prepared in practice. Being based in Tangier, MEC works on site with the target's teams when needed and reports to foreign buyers in English or French."
      },
      {
        title: "After the deal: integrate and manage",
        text: "A successful acquisition is also decided after signing. MEC can set up reporting to the buyer, monthly closing, dashboards and commitment tracking, in particular for European groups taking over a company in Morocco."
      }
    ],
    process: [
      { title: "Scoping", text: "Goals, scope, timeline and data access." },
      { title: "Review", text: "Accounts, cash, tax, social and commitments." },
      { title: "Reporting", text: "Quantified findings and negotiation points." },
      { title: "Integration", text: "Reporting, closing and management after signing." }
    ],
    faq: [
      { question: "What is transaction advisory?", answer: "Financial support around an acquisition, an equity investment or a sale: due diligence, business plan review, negotiation points and integration after signing." },
      { question: "What is financial due diligence?", answer: "An in-depth review of a company's accounts and financial position before a transaction: quality of earnings, cash, debt, commitments and risks. It secures the decision and the negotiation." },
      { question: "Is legal due diligence included?", answer: "MEC covers the financial, tax and social aspects. The legal side (contracts, ownership, litigation, deeds) is handled by the relevant lawyer or notary, with whom we coordinate the timeline and findings." },
      { question: "How long does due diligence take?", answer: "It depends on the scope, the size of the target and data availability. Precise scoping at the start allows a realistic timeline." },
      { question: "What documents are needed to start a due diligence in Morocco?", answer: "Usually the last financial statements and tax returns, the general ledger, bank statements, payroll records and the main contracts. The list is adjusted to the scope agreed at the start." },
      { question: "Can you work with the buyer's own advisers abroad?", answer: "Yes. We can coordinate with lawyers, auditors and advisers based in Europe and share findings in a format they can integrate into their own work." }
    ],
    relatedServices: [],
    keywords: ["transaction advisory Morocco", "due diligence Morocco", "financial due diligence Morocco", "acquisition Morocco company", "M&A advisory Morocco"]
  },
  {
    slug: "due-diligence-marokko",
    group: "transaction",
    locale: "nl",
    seoTitle: "Due diligence en transactieadvies in Marokko | MEC Tanger",
    eyebrow: "Transactieadvies",
    title: "Financiële due diligence en transactieadvies in Marokko",
    description:
      "Overname, participatie of partnership in Marokko: MEC analyseert rekeningen, thesaurie en fiscale en sociale risico's van het doelbedrijf vóór je beslissing.",
    intro:
      "Voor je een bedrijf overneemt, instapt in het kapitaal of samenwerkt met een Marokkaanse partner, moet je weten wat je echt koopt. Morocco Europe Consulting voert financiële due diligences uit, gericht op wat de beslissing verandert: kwaliteit van de resultaten, thesaurie, schulden, verplichtingen, fiscale en sociale risico's. Juridische aspecten worden behandeld met de bevoegde advocaat of notaris.",
    imageSrc: "/images/generated/mec-audit-compliance.webp",
    imageAlt: "Financiële due diligence vóór een overname in Marokko",
    outcomes: ["Risico's gekend vóór de ondertekening", "Resultaten en thesaurie genormaliseerd", "Gedocumenteerde onderhandelingspunten", "Een helder rapport voor de beslissing"],
    sections: [
      {
        title: "Een due diligence gericht op wat telt",
        text: "We vertrekken van jouw vragen: wat wil je kopen, tegen welke prijs, met welke aanvaardbare risico's? De scope van het onderzoek volgt daaruit, zodat je geen lijvig rapport krijgt dat de beslissing niet beantwoordt.",
        items: ["Kwaliteit en terugkerend karakter van de resultaten", "Thesaurie, werkkapitaal en nettoschuld", "Buitenbalansverplichtingen", "Fiscale en sociale risico's"]
      },
      {
        title: "Vaststellingen omgezet in onderhandelingshefbomen",
        text: "Elk punt wordt waar mogelijk becijferd en gekoppeld aan een concreet gevolg: prijsaanpassing, garantie, opschortende voorwaarde of punt dat vóór de ondertekening moet worden rechtgezet. Zo heb je onderbouwde argumenten om te onderhandelen.",
        items: ["Correcties en normalisering", "Review van het businessplan", "Aandachtspunten voor het contract", "Samenvatting voor het beslissingscomité"]
      },
      {
        title: "Na de transactie: integreren en sturen",
        text: "Een geslaagde overname speelt zich ook af na de ondertekening. MEC kan de rapportering naar de koper, de maandafsluiting, het dashboard en de opvolging van verplichtingen opzetten, zeker voor Europese groepen die een bedrijf in Marokko overnemen."
      }
    ],
    process: [
      { title: "Afbakening", text: "Doelen, scope, kalender en toegang tot gegevens." },
      { title: "Onderzoek", text: "Rekeningen, thesaurie, fiscaliteit, sociaal en verplichtingen." },
      { title: "Rapport", text: "Becijferde vaststellingen en onderhandelingspunten." },
      { title: "Integratie", text: "Rapportering, afsluiting en sturing na de ondertekening." }
    ],
    faq: [
      { question: "Wat is een financiële due diligence?", answer: "Een grondig onderzoek van de rekeningen en de financiële toestand van een bedrijf vóór een transactie: kwaliteit van de resultaten, thesaurie, schulden, verplichtingen en risico's. Het beveiligt de beslissing en de onderhandeling." },
      { question: "Is de juridische due diligence inbegrepen?", answer: "MEC behandelt de financiële, fiscale en sociale kant. Het juridische luik (contracten, eigendom, geschillen, akten) gebeurt door de bevoegde advocaat of notaris, met wie we kalender en vaststellingen afstemmen." },
      { question: "Hoe lang duurt een due diligence?", answer: "Dat hangt af van de scope, de omvang van het doelbedrijf en de beschikbaarheid van gegevens. Een nauwkeurige afbakening maakt een realistische kalender mogelijk." },
      { question: "Begeleiden jullie buitenlandse kopers?", answer: "Ja, onder meer Europese bedrijven die een vennootschap in Marokko overnemen of erin investeren, met een rapport afgestemd op hun rapporteringseisen." }
    ],
    relatedServices: [],
    keywords: ["due diligence Marokko", "transactieadvies Marokko", "bedrijf overnemen Marokko", "financiële due diligence"]
  },
  {
    slug: "due-diligence-marruecos",
    group: "transaction",
    locale: "es",
    seoTitle: "Due diligence y asesoría en transacciones en Marruecos | MEC",
    eyebrow: "Asesoría en transacciones",
    title: "Due diligence financiera y asesoría en transacciones en Marruecos",
    description:
      "Compra, participación o alianza en Marruecos: MEC analiza cuentas, tesorería y riesgos fiscales y sociales de la empresa objetivo antes de su decisión.",
    intro:
      "Antes de comprar una sociedad, entrar en su capital o asociarse con un socio marroquí, hay que saber qué se compra realmente. Morocco Europe Consulting realiza due diligences financieras centradas en lo que cambia la decisión: calidad de los resultados, tesorería, deuda, compromisos y riesgos fiscales y sociales. Los aspectos jurídicos se tratan con el abogado o el notario competente.",
    imageSrc: "/images/generated/mec-audit-compliance.webp",
    imageAlt: "Due diligence financiera antes de una adquisición en Marruecos",
    outcomes: ["Riesgos identificados antes de firmar", "Resultados y tesorería normalizados", "Puntos de negociación documentados", "Un informe claro para decidir"],
    sections: [
      {
        title: "Una due diligence centrada en lo importante",
        text: "Partimos de sus preguntas: ¿qué quiere comprar, a qué precio y con qué riesgos aceptables? El alcance de la revisión se deriva de ellas, para evitar un informe voluminoso que no responde a la decisión.",
        items: ["Calidad y recurrencia de los resultados", "Tesorería, fondo de maniobra y deuda neta", "Compromisos fuera de balance", "Riesgos fiscales y sociales"]
      },
      {
        title: "Hallazgos convertidos en palancas de negociación",
        text: "Cada punto se cuantifica cuando es posible y se vincula a una consecuencia concreta: ajuste de precio, garantía, condición suspensiva o punto que corregir antes de la firma. Dispone así de argumentos documentados para negociar.",
        items: ["Ajustes y normalización", "Revisión del plan de negocio", "Puntos de atención para el contrato", "Síntesis para el comité de decisión"]
      },
      {
        title: "Después de la operación: integrar y controlar",
        text: "Una adquisición exitosa también se juega después de la firma. MEC puede implantar el reporting hacia el comprador, el cierre mensual, el cuadro de mando y el seguimiento de compromisos, especialmente para grupos europeos que adquieren una sociedad en Marruecos."
      }
    ],
    process: [
      { title: "Definición", text: "Objetivos, alcance, calendario y acceso a los datos." },
      { title: "Revisión", text: "Cuentas, tesorería, fiscalidad, social y compromisos." },
      { title: "Informe", text: "Hallazgos cuantificados y puntos de negociación." },
      { title: "Integración", text: "Reporting, cierre y control tras la firma." }
    ],
    faq: [
      { question: "¿Qué es una due diligence financiera?", answer: "Una revisión en profundidad de las cuentas y la situación financiera de una empresa antes de una operación: calidad de los resultados, tesorería, deudas, compromisos y riesgos. Sirve para asegurar la decisión y la negociación." },
      { question: "¿Incluye la due diligence jurídica?", answer: "MEC trata los aspectos financieros, fiscales y sociales. El aspecto jurídico (contratos, propiedad, litigios, escrituras) lo lleva el abogado o el notario competente, con quien coordinamos el calendario y los hallazgos." },
      { question: "¿Cuánto dura una due diligence?", answer: "Depende del alcance, del tamaño de la sociedad objetivo y de la disponibilidad de los datos. Un encuadre preciso al inicio permite fijar un calendario realista." },
      { question: "¿Acompañan a compradores extranjeros?", answer: "Sí, en particular a empresas españolas y europeas que adquieren o invierten en una sociedad en Marruecos, con un informe adaptado a sus exigencias de reporting." }
    ],
    relatedServices: [],
    keywords: ["due diligence Marruecos", "asesoría en transacciones Marruecos", "comprar empresa en Marruecos", "due diligence financiera"]
  },
  {
    slug: "الفحص-النافي-للجهالة-في-المغرب",
    group: "transaction",
    locale: "ar",
    seoTitle: "الفحص النافي للجهالة والاستشارة في الصفقات بالمغرب | MEC",
    eyebrow: "الاستشارة في الصفقات",
    title: "الفحص المالي النافي للجهالة والاستشارة في الصفقات بالمغرب",
    description:
      "استحواذ أو مساهمة في رأسمال أو شراكة: يحلّل MEC حسابات الشركة المستهدفة في المغرب وخزينتها ومخاطرها الجبائية والاجتماعية لتأمين قراركم وتفاوضكم.",
    intro:
      "قبل شراء شركة أو الدخول في رأسمالها أو الشراكة مع مقاولة مغربية، يجب معرفة ما تشترونه فعلًا. ينجز مكتب Morocco Europe Consulting فحوصًا مالية نافية للجهالة تركّز على ما يغيّر القرار: جودة النتائج والخزينة والديون والالتزامات والمخاطر الجبائية والاجتماعية. وتُعالَج الجوانب القانونية مع المحامي أو الموثق المختص.",
    imageSrc: "/images/generated/mec-audit-compliance.webp",
    imageAlt: "فحص مالي نافٍ للجهالة قبل استحواذ في المغرب",
    outcomes: ["مخاطر محدّدة قبل التوقيع", "نتائج وخزينة معاد معالجتها", "نقاط تفاوض موثّقة", "تقرير واضح لاتخاذ القرار"],
    sections: [
      {
        title: "فحص يركّز على ما يهم",
        text: "ننطلق من أسئلتكم: ماذا تريدون شراءه، وبأي ثمن، وما المخاطر المقبولة؟ ومنها يُحدَّد نطاق الفحص، لتفادي تقرير ضخم لا يجيب عن القرار.",
        items: ["جودة النتائج وتكرارها", "الخزينة ورأس المال العامل وصافي الديون", "الالتزامات خارج الميزانية", "المخاطر الجبائية والاجتماعية"]
      },
      {
        title: "ملاحظات تتحول إلى أوراق تفاوض",
        text: "تُقدَّر كل ملاحظة بالأرقام كلما أمكن، وتُربط بنتيجة ملموسة: تعديل الثمن، أو ضمان يجب إدراجه، أو شرط واقف، أو نقطة يجب تصحيحها قبل التوقيع. وبذلك تتوفرون على حجج موثّقة للتفاوض.",
        items: ["إعادة المعالجة والتطبيع", "مراجعة مخطط الأعمال", "نقاط اليقظة في العقد", "خلاصة للجنة القرار"]
      },
      {
        title: "بعد الصفقة: الإدماج والقيادة",
        text: "يُحسم نجاح الاستحواذ أيضًا بعد التوقيع. يمكن لـ MEC إرساء التقارير الموجّهة إلى المشتري والإقفال الشهري ولوحة القيادة وتتبّع الالتزامات، خاصة بالنسبة للمجموعات الأوروبية التي تستحوذ على شركة في المغرب."
      }
    ],
    process: [
      { title: "التأطير", text: "الأهداف والنطاق والجدول الزمني والولوج إلى المعطيات." },
      { title: "الفحص", text: "الحسابات والخزينة والجبايات والجانب الاجتماعي والالتزامات." },
      { title: "التقرير", text: "ملاحظات مقدّرة بالأرقام ونقاط تفاوض." },
      { title: "الإدماج", text: "التقارير والإقفال والقيادة بعد التوقيع." }
    ],
    faq: [
      { question: "ما هو الفحص المالي النافي للجهالة؟", answer: "مراجعة معمّقة لحسابات المقاولة ووضعيتها المالية قبل صفقة: جودة النتائج والخزينة والديون والالتزامات والمخاطر. ويهدف إلى تأمين القرار والتفاوض." },
      { question: "هل يشمل الفحص الجانب القانوني؟", answer: "يتولى MEC الجوانب المالية والجبائية والاجتماعية، أما الجانب القانوني (العقود والملكية والنزاعات والعقود الرسمية) فيتولاه المحامي أو الموثق المختص، وننسّق معه الجدول الزمني والملاحظات." },
      { question: "كم تستغرق مدة الفحص؟", answer: "تتوقف على النطاق وحجم الشركة المستهدفة وتوفر المعطيات، ويتيح التأطير الدقيق منذ البداية وضع جدول زمني واقعي." },
      { question: "هل تواكبون المشترين الأجانب؟", answer: "نعم، خاصة الشركات الأوروبية التي تستحوذ على شركة في المغرب أو تستثمر فيها، مع تقرير ملائم لمتطلباتها في التقارير." }
    ],
    relatedServices: [],
    keywords: ["الفحص النافي للجهالة المغرب", "الاستشارة في الصفقات المغرب", "شراء شركة في المغرب", "due diligence المغرب"]
  },
  // ───────────────────────── Diaspora / founders abroad (group "mre") ─────────────────────────
  {
    slug: "investeren-in-marokko-vanuit-belgie-nederland",
    group: "mre",
    locale: "nl",
    seoTitle: "Investeren in Marokko vanuit België of Nederland | MEC Tanger",
    eyebrow: "Marokkanen in België en Nederland",
    title: "Investeren en ondernemen in Marokko als je in België of Nederland woont",
    description:
      "Woon je in België of Nederland en wil je een zaak starten in Marokko? MEC in Tanger zet je project op, documenteert je geld en volgt je dossier ter plaatse.",
    intro:
      "Een bedrijf starten in Marokko terwijl je in Europa woont, roept één vraag op: wie volgt mijn dossier daar echt op? Morocco Europe Consulting (MEC), een boekhoud- en financieel adviesbureau in Tanger, organiseert je project stap voor stap, documenteert de financiering die uit België of Nederland komt en werkt samen met de bevoegde notaris of advocaat wanneer er een akte nodig is. Je houdt één vaste contactpersoon, van het eerste gesprek tot de opstart.",
    imageSrc: "/images/generated/mec-morocco-europe-bridge.webp",
    imageAlt: "Begeleiding van Marokkanen in België en Nederland die in Marokko willen ondernemen",
    outcomes: ["Eén vaste contactpersoon in Tanger", "Geld uit Europa gedocumenteerd", "Stappen en documenten vooraf gekend", "Notaris of advocaat voor de akten"],
    sections: [
      {
        title: "Je project voorbereiden vóór je geld overschrijft",
        text: "Activiteit, vennoten, bestuur, budget, zetel en kalender bepalen de rechtsvorm en de opbouw van je dossier. We bekijken dat samen op afstand en leggen vast welke documenten je moet voorzien en in welke volgorde alles gebeurt.",
        items: ["Activiteit en vennoten", "Rechtsvorm die bij je project past", "Opstartbudget", "Kalender van de stappen"]
      },
      {
        title: "Het geld dat je vanuit Europa stuurt, documenteren",
        text: "Bij een investering vanuit het buitenland is de traceerbaarheid van deviezen essentieel. Het circuit van de fondsen ligt vast vóór de eerste overschrijving (kapitaal, rekening-courant of een ander mechanisme) en de bankbewijzen worden vanaf dag één bewaard.",
        items: ["Overschrijvingsopdrachten en creditberichten", "Bankattesten", "Afspraken tussen vennoten", "Latere verantwoording van inkomsten of verkoop"]
      },
      {
        title: "Opvolging ter plaatse, zonder tussenpersonen te stapelen",
        text: "MEC stemt de informatie af tussen jou, de bank, de administratie en de juristen. Na de oprichting kan de begeleiding doorlopen met boekhouding, aangiftes en rapportering, zodat je vanuit Europa altijd zicht houdt op je zaak."
      }
    ],
    process: [
      { title: "Eerste gesprek op afstand", text: "Je project, je vragen, je beperkingen." },
      { title: "Structuur", text: "Rechtsvorm, financiering, geldstromen en kalender." },
      { title: "Opvolging in Tanger", text: "Documenten, betrokkenen en formaliteiten." },
      { title: "Opstart", text: "Boekhouding, fiscaliteit, bank en dashboard." }
    ],
    faq: [
      { question: "Kan ik een vennootschap oprichten in Marokko zonder er te wonen?", answer: "Ja, dat komt vaak voor bij Marokkanen in het buitenland. De exacte documenten en eventuele volmachten hangen af van je situatie; we lijsten ze op bij de start en laten ze bevestigen door de bevoegde professionals." },
      { question: "Hoe stuur ik het kapitaal vanuit België of Nederland?", answer: "Het circuit van de fondsen leggen we vast vóór de eerste overschrijving en alles wordt gedocumenteerd: overschrijvingsopdrachten, creditberichten en bankattesten. Zo kan je de investering later altijd verantwoorden." },
      { question: "Vervangt MEC de notaris of de advocaat?", answer: "Nee. MEC neemt de financiële, boekhoudkundige en operationele kant op zich en werkt samen met de notaris of advocaat wanneer je dossier een akte of juridisch advies vraagt." },
      { question: "Moet ik naar Tanger komen?", answer: "Het eerste gesprek en een groot deel van de opvolging gebeuren op afstand. Ben je in Marokko, dan ontvangen we je op afspraak in het centrum van Tanger." }
    ],
    relatedServices: [],
    keywords: ["investeren in Marokko", "bedrijf starten in Marokko vanuit Nederland", "zaak starten in Marokko vanuit België", "Marokkaanse diaspora investeren", "MRE investeren Marokko"]
  },
  {
    slug: "start-business-in-morocco-from-abroad",
    group: "mre",
    locale: "en",
    seoTitle: "Start a Business in Morocco from Abroad (Moroccans Overseas) | MEC",
    eyebrow: "Founders living abroad",
    title: "Starting a business in Morocco while living abroad",
    description:
      "Living in Europe or the UK and planning a company in Morocco? MEC in Tangier structures the project, documents funds sent home and follows your file locally.",
    intro:
      "Setting up a company in Morocco from a distance raises one question: who really follows the file on site? Morocco Europe Consulting (MEC), an accounting and financial advisory firm in Tangier, organises the project step by step, documents funding coming from abroad and works with the relevant notary or lawyer when a legal deed is required. You keep one dedicated contact, from the first call to launch.",
    imageSrc: "/images/generated/mec-morocco-europe-bridge.webp",
    imageAlt: "Support for Moroccans abroad and foreign founders starting a business in Morocco",
    outcomes: ["One dedicated contact in Tangier", "Funds from abroad documented", "Steps and documents known upfront", "Notary or lawyer for legal deeds"],
    sections: [
      {
        title: "Prepare the project before sending any transfer",
        text: "Activity, shareholders, governance, budget, registered office and timeline determine the legal form and how the file is built. We clarify them with you remotely, then set the list of documents to gather and the order of the steps.",
        items: ["Activity and shareholders", "Legal form suited to the project", "Launch budget", "Timeline of formalities"]
      },
      {
        title: "Document the funds you send from abroad",
        text: "For an investment funded from abroad, foreign-currency traceability is central. The route of the funds is defined before the first transfer (share capital, shareholder current account or another mechanism), and bank evidence is kept from day one.",
        items: ["Transfer orders and credit advices", "Bank certificates", "Agreements between shareholders", "Future justification of income or a sale"]
      },
      {
        title: "Follow-up on the ground, without stacking intermediaries",
        text: "MEC coordinates information between you, the bank, the administration and legal professionals. After incorporation, support can continue with bookkeeping, filings and reporting, so you keep a clear view of your business from abroad."
      }
    ],
    process: [
      { title: "First call, remotely", text: "Your project, constraints and questions." },
      { title: "Structuring", text: "Legal form, funding, flows and timeline." },
      { title: "Coordination in Tangier", text: "Documents, stakeholders and formalities." },
      { title: "Launch", text: "Accounting, tax, banking and dashboard." }
    ],
    faq: [
      { question: "Can I set up a company in Morocco without living there?", answer: "Yes, it is common for Moroccans living abroad and foreign founders. The exact documents and any powers of attorney depend on your situation; we list them at the start and have them confirmed by the relevant professionals." },
      { question: "How do I send the share capital from abroad?", answer: "The route of the funds is defined before the first transfer and documented: transfer orders, credit advices and bank certificates. This makes it easier to justify the investment later." },
      { question: "Does MEC replace a notary or lawyer?", answer: "No. MEC handles the financial, accounting and operational side and coordinates with the notary or lawyer when the file requires a legal deed or opinion." },
      { question: "Do I need to travel to Tangier?", answer: "The first call and most of the follow-up are done remotely. When you are in Morocco, our team can meet you by appointment in central Tangier." }
    ],
    relatedServices: [],
    keywords: ["start a business in Morocco from abroad", "invest in Morocco from UK", "Moroccans abroad invest in Morocco", "open a company in Morocco as a foreigner", "Morocco diaspora investment"]
  },
  {
    slug: "invertir-en-marruecos-desde-espana",
    group: "mre",
    locale: "es",
    seoTitle: "Invertir en Marruecos desde España: crear su empresa | MEC Tánger",
    eyebrow: "Marroquíes residentes en España",
    title: "Invertir y emprender en Marruecos viviendo en España",
    description:
      "¿Vive en España y quiere crear su empresa en Marruecos? MEC, en Tánger, estructura el proyecto, documenta los fondos enviados y sigue su expediente.",
    intro:
      "Crear una empresa en Marruecos a distancia plantea una pregunta sencilla: ¿quién sigue realmente el expediente allí? Morocco Europe Consulting (MEC), asesoría contable y financiera en Tánger, organiza el proyecto paso a paso, documenta la financiación procedente de España y trabaja con el notario o el abogado competente cuando se necesita un acto jurídico. Usted conserva un interlocutor dedicado, desde la primera conversación hasta el arranque.",
    imageSrc: "/images/generated/mec-morocco-europe-bridge.webp",
    imageAlt: "Acompañamiento a marroquíes residentes en España para emprender en Marruecos",
    outcomes: ["Un interlocutor dedicado en Tánger", "Fondos desde Europa documentados", "Etapas y documentos conocidos de antemano", "Notario o abogado para los actos"],
    sections: [
      {
        title: "Preparar el proyecto antes de enviar una transferencia",
        text: "La actividad, los socios, la gobernanza, el presupuesto, el domicilio y el calendario determinan la forma jurídica y la organización del expediente. Lo aclaramos con usted a distancia y fijamos la lista de documentos y el orden de los trámites.",
        items: ["Actividad y socios", "Forma jurídica adaptada al proyecto", "Presupuesto de lanzamiento", "Calendario de trámites"]
      },
      {
        title: "Documentar los fondos enviados desde España",
        text: "En una inversión financiada desde el extranjero, la trazabilidad de las divisas es fundamental. El circuito de los fondos se define antes de la primera transferencia (capital, cuenta corriente de socio u otro mecanismo) y los justificantes bancarios se conservan desde el principio.",
        items: ["Órdenes de transferencia y avisos de abono", "Certificados bancarios", "Acuerdos entre socios", "Justificación futura de ingresos o de una venta"]
      },
      {
        title: "Seguimiento sobre el terreno, sin multiplicar intermediarios",
        text: "MEC coordina la información entre usted, el banco, la administración y los profesionales del derecho. Después de la creación, el acompañamiento puede continuar con la contabilidad, las declaraciones y el reporting."
      }
    ],
    process: [
      { title: "Primera conversación a distancia", text: "Su proyecto, sus limitaciones, sus preguntas." },
      { title: "Estructuración", text: "Forma jurídica, financiación, flujos y calendario." },
      { title: "Coordinación en Tánger", text: "Documentos, intervinientes y trámites." },
      { title: "Arranque", text: "Contabilidad, fiscalidad, banco y cuadro de mando." }
    ],
    faq: [
      { question: "¿Se puede crear una sociedad en Marruecos sin residir allí?", answer: "Sí, es habitual entre los marroquíes residentes en el extranjero. Los documentos exactos y los posibles poderes dependen de cada caso; los enumeramos al inicio y los validamos con los profesionales competentes." },
      { question: "¿Cómo envío el capital desde España?", answer: "El circuito de los fondos se define antes de la primera transferencia y se documenta: órdenes de transferencia, avisos de abono y certificados bancarios. Así resulta más fácil justificar la inversión después." },
      { question: "¿MEC sustituye al notario o al abogado?", answer: "No. MEC se ocupa de los aspectos financieros, contables y operativos y coordina con el notario o el abogado cuando el expediente requiere un acto o un dictamen jurídico." },
      { question: "¿Tengo que desplazarme a Tánger?", answer: "La primera conversación y gran parte del seguimiento se hacen a distancia. Cuando esté en Marruecos, nuestro equipo le recibe con cita previa en el centro de Tánger." }
    ],
    relatedServices: [],
    keywords: ["invertir en Marruecos desde España", "crear empresa en Marruecos desde España", "marroquíes residentes en España invertir", "abrir negocio en Marruecos"]
  },
  {
    slug: "الاستثمار-في-المغرب-للمغاربة-المقيمين-بالخارج",
    group: "mre",
    locale: "ar",
    seoTitle: "الاستثمار في المغرب للمغاربة المقيمين بالخارج: تأسيس شركتك | MEC",
    eyebrow: "مغاربة العالم",
    title: "الاستثمار وتأسيس شركة في المغرب للمغاربة المقيمين بالخارج",
    description:
      "تقيم في أوروبا وتريد تأسيس شركتك في المغرب؟ يهيكل مكتب MEC بطنجة مشروعك خطوة بخطوة، ويوثّق الأموال القادمة من الخارج، ويتابع ملفك في عين المكان.",
    intro:
      "تأسيس مقاولة في المغرب عن بُعد يطرح سؤالًا بسيطًا: من يتابع الملف فعلًا في عين المكان؟ ينظّم مكتب Morocco Europe Consulting (MEC)، وهو مكتب محاسبة واستشارة مالية بطنجة، مشروعكم خطوة بخطوة، ويوثّق التمويل القادم من أوروبا، ويعمل مع الموثق أو المحامي المختص عندما يتطلب الملف عقدًا قانونيًا. وتحتفظون بمخاطَب واحد مخصّص، من أول اتصال إلى انطلاق النشاط.",
    imageSrc: "/images/generated/mec-morocco-europe-bridge.webp",
    imageAlt: "مواكبة المغاربة المقيمين بالخارج لتأسيس شركة في المغرب",
    outcomes: ["مخاطَب مخصّص في طنجة", "أموال قادمة من أوروبا موثّقة", "مراحل ووثائق معروفة مسبقًا", "موثق أو محامٍ للعقود"],
    sections: [
      {
        title: "تحضير المشروع قبل إرسال أي تحويل",
        text: "النشاط والشركاء والحكامة والميزانية والمقر والجدول الزمني تحدد الشكل القانوني وتنظيم الملف. نوضّحها معكم عن بُعد، ثم نحدد لائحة الوثائق وترتيب الإجراءات.",
        items: ["النشاط والشركاء", "الشكل القانوني الملائم للمشروع", "ميزانية الانطلاق", "الجدول الزمني للإجراءات"]
      },
      {
        title: "توثيق الأموال المرسلة من أوروبا",
        text: "في استثمار ممول من الخارج، تُعدّ إمكانية تتبّع العملة الأجنبية مسألة أساسية. يُحدَّد مسار الأموال قبل أول تحويل (الرأسمال أو الحساب الجاري للشريك أو آلية أخرى)، ويُحتفظ بالمستندات البنكية منذ البداية.",
        items: ["أوامر التحويل وإشعارات الإيداع", "الشهادات البنكية", "الاتفاقيات بين الشركاء", "إثبات المداخيل أو التفويت مستقبلًا"]
      },
      {
        title: "تتبّع في عين المكان دون تعدد الوسطاء",
        text: "ينسّق MEC المعلومات بينكم وبين البنك والإدارة ورجال القانون. وبعد التأسيس، يمكن أن تستمر المواكبة في المحاسبة والتصريحات والتقارير، لتبقوا على اطلاع على مقاولتكم من الخارج."
      }
    ],
    process: [
      { title: "أول اتصال عن بُعد", text: "مشروعكم وإكراهاتكم وأسئلتكم." },
      { title: "الهيكلة", text: "الشكل القانوني والتمويل والتدفقات والجدول الزمني." },
      { title: "التنسيق في طنجة", text: "الوثائق والمتدخلون والإجراءات." },
      { title: "الانطلاق", text: "المحاسبة والجبايات والبنك ولوحة القيادة." }
    ],
    faq: [
      { question: "هل يمكن تأسيس شركة في المغرب دون الإقامة فيه؟", answer: "نعم، وهي حالة شائعة لدى المغاربة المقيمين بالخارج. تتوقف الوثائق المطلوبة والوكالات المحتملة على وضعيتكم، ونحددها منذ البداية ونتحقق منها مع المهنيين المختصين." },
      { question: "كيف أرسل الرأسمال من أوروبا؟", answer: "يُحدَّد مسار الأموال قبل أول تحويل ويُوثَّق: أوامر التحويل وإشعارات الإيداع والشهادات البنكية. وهذا يسهّل إثبات الاستثمار لاحقًا." },
      { question: "هل يعوّض MEC الموثق أو المحامي؟", answer: "لا. يتولى MEC الجوانب المالية والمحاسبية والتشغيلية، وينسّق مع الموثق أو المحامي عندما يتطلب الملف عقدًا أو رأيًا قانونيًا." },
      { question: "هل يجب أن أتنقل إلى طنجة؟", answer: "يتم أول اتصال وجزء كبير من التتبّع عن بُعد. وعندما تكونون في المغرب، يستقبلكم فريقنا بموعد في وسط طنجة." }
    ],
    relatedServices: [],
    keywords: ["الاستثمار في المغرب للمغاربة المقيمين بالخارج", "مغاربة العالم تأسيس شركة", "إنشاء مقاولة في المغرب من أوروبا", "استثمار الجالية المغربية"]
  }
];
