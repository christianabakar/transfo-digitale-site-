import { Project, SkillCategory, Certification } from './types';

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
}

export const EXPERIENCES: Experience[] = [
  {
    role: "Chef de Projet IT Senior - Data & IA",
    company: "Orange Cote d'Ivoire",
    period: "Depuis Novembre 2022",
    location: "Abidjan, CI",
    description: "Pilotage strategique du portefeuille Data & IA avec responsabilite P&L sur 5M+ FCFA. Leadership de la transformation data-driven de l'entreprise.",
    achievements: [
      "Gestion portefeuille de 15+ projets Data & IA simultanes",
      "Pilotage temps reel de +180 000 points de vente",
      "Deploiement architecture Datamesh + Data Virtualisation",
      "Migration ETL SAPHIR : 0 interruption, +50% performance",
      "Systeme ML/LLM analyse rentabilite FTTH/4G pour CODIR",
      "ROI moyen de 250% sur projets IA livres"
    ]
  },
  {
    role: "Chef de Projet RAN QOS & Manager",
    company: "Telinno Consulting",
    period: "2018 - 2022",
    location: "Cote d'Ivoire & Senegal",
    description: "Management d'equipes multiculturelles avec gestion budgets multi-millions. Projets d'optimisation radio pour MTN, Orange Senegal.",
    achievements: [
      "Optimisation radio de +350 sites MTN Cote d'Ivoire",
      "Ajout cellules sur +300 sites Orange Senegal",
      "Gestion budgetaire P&L de 3M euros+ par an",
      "Management equipes distribuees internationales"
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Programme Transformation Data & IA",
    description: "Pilotage portefeuille strategique de 15+ projets Data/IA. Roadmap 3 ans avec alignement CODIR et gestion budget 5M+ FCFA.",
    tags: ["Portfolio Management", "Strategie Data", "P&L"],
    imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
    isFeatured: true
  },
  {
    id: 2,
    title: "PredictIQ - IA Predictive",
    description: "Reduction de 40% des ruptures de stock grace a des modeles ML (XGBoost). ROI de 2M FCFA/trimestre.",
    tags: ["IA", "Machine Learning", "Python"],
    imageUrl: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 3,
    title: "Architecture Datamesh Enterprise",
    description: "Deploiement architecture moderne avec Starburst/Trino et Iceberg. Gouvernance data pour conformite RGPD.",
    tags: ["Architecture", "Trino", "Gouvernance"],
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc51?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 4,
    title: "Migration ETL SAPHIR",
    description: "Migration 5 flux critiques ETL 24/7 sans interruption. Management equipe 15 developpeurs. +50% gain performance.",
    tags: ["ETL", "Talend", "Change Management"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 5,
    title: "Agent IA Autonome LLM",
    description: "Systeme scraping intelligent avec Llama 3.2 pour veille strategique. 100+ sites/jour avec synthese automatique.",
    tags: ["LLM", "Agent IA", "Ollama"],
    imageUrl: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
  },
  {
    id: 6,
    title: "Pilotage Business Performance",
    description: "Solution temps reel pour 180 000+ points de vente. Dashboards executifs CODIR avec KPIs strategiques.",
    tags: ["Real-time BI", "Executive Dashboard"],
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Gestion Portefeuille & Programme",
    skills: ["Portfolio Management", "PMO", "Roadmap Strategique", "MS Project", "Priorisation"],
    details: [
      "MANAGEMENT : Pilotage simultane de 15+ projets strategiques",
      "MANAGEMENT : Priorisation via matrice valeur/effort alignee objectifs business",
      "TECHNIQUE : Mise en place PMO avec outils MS Project Server, Jira Portfolio",
      "TECHNIQUE : Roadmap produit 12-36 mois avec planning strategique",
      "MANAGEMENT : Gouvernance multi-projets : comites directeurs, arbitrages",
      "TECHNIQUE : Outils PPM : Planview, MS Project, Jira Advanced Roadmaps",
      "MANAGEMENT : Allocation ressources optimisee sur portefeuille complet",
      "TECHNIQUE : Reporting automatise KPIs portfolio (SPI, CPI, ROI)"
    ]
  },
  {
    title: "IA & Machine Learning",
    skills: ["LLM Engineering", "MLOps", "Scikit-learn", "TensorFlow", "Gestion Projets IA"],
    details: [
      "TECHNIQUE : Machine Learning avec Scikit-learn, XGBoost, TensorFlow",
      "TECHNIQUE : LLM Engineering : Ollama, Llama 3.2, Gemma, GPT",
      "MANAGEMENT : Pilotage projets IA de la conception au deploiement",
      "TECHNIQUE : Agents IA Autonomes avec web scraping intelligent",
      "MANAGEMENT : Business cases IA : ROI, analyse couts-benefices",
      "TECHNIQUE : MLOps : deploiement modeles production avec monitoring",
      "MANAGEMENT : Formation equipes metier aux concepts IA/ML",
      "TECHNIQUE : Notebooks Jupyter, Google Colab, Python data science stack",
      "RESULTAT : Projet PredictIQ -40% ruptures stock, ROI 250%"
    ]
  },
  {
    title: "Data & Business Intelligence",
    skills: ["PowerBI Expert", "Tableau", "SQL Avance", "Talend", "Data Strategy"],
    details: [
      "TECHNIQUE : PowerBI Expert : DAX, Power Query, dashboards complexes",
      "TECHNIQUE : SQL avance : optimisation requetes, procedures stockees",
      "MANAGEMENT : Data Strategy : roadmap data 3 ans alignee business",
      "TECHNIQUE : Talend ETL : conception flux, transformations avancees",
      "MANAGEMENT : Dashboarding executif C-level avec KPIs strategiques",
      "TECHNIQUE : Tableau, Qlik Sense : visualisations interactives",
      "MANAGEMENT : Data Storytelling pour presentations CODIR/COMEX",
      "TECHNIQUE : Migration QlikView vers PowerBI (20+ rapports)",
      "MANAGEMENT : Formation utilisateurs metier aux outils BI"
    ]
  },
  {
    title: "Cloud & Architecture",
    skills: ["AWS Solutions Architect", "Azure", "Architecture Solutions", "Microservices"],
    details: [
      "TECHNIQUE : AWS Solutions Architect Associate : EC2, S3, RDS, Lambda",
      "TECHNIQUE : Azure : Services Data, Azure ML, Synapse Analytics",
      "MANAGEMENT : Architecture solutions pour projets complexes distribues",
      "TECHNIQUE : Microservices & API : conception REST/GraphQL",
      "MANAGEMENT : Choix strategiques Build vs Buy pour stack technique",
      "TECHNIQUE : Conteneurisation : Docker, Kubernetes (notions)",
      "MANAGEMENT : Gestion couts cloud (FinOps) et optimisation budgets",
      "TECHNIQUE : Infrastructure as Code : Terraform (notions)",
      "MANAGEMENT : Definition standards architecture entreprise"
    ]
  },
  {
    title: "Gestion Projet & Excellence Operationnelle",
    skills: ["PMP", "Agile/Scrum", "Lean Six Sigma", "Kaizen", "Process Optimization"],
    details: [
      "MANAGEMENT : Certification PMP : pilotage projets end-to-end",
      "MANAGEMENT : PMI-ACP : Scrum, Kanban, SAFe, agilite a l'echelle",
      "TECHNIQUE : Outils : Jira, Confluence, MS Project, Notion",
      "MANAGEMENT : Excellence operationnelle : Lean, Six Sigma, Kaizen",
      "TECHNIQUE : KPIs projet : SPI >0.9, CPI >1.1, velocity tracking",
      "MANAGEMENT : Optimisation processus : cartographie, identification gains",
      "TECHNIQUE : Automatisation reporting avec Power Automate, scripts Python",
      "MANAGEMENT : Amelioration continue : retrospectives, plan d'actions",
      "MANAGEMENT : Gestion budgets multi-millions avec P&L responsibility"
    ]
  },
  {
    title: "Transformation Digitale & Change",
    skills: ["Change Management", "Digital Strategy", "Conduite Changement", "Formation"],
    details: [
      "MANAGEMENT : Change Management : methodologies ADKAR, Kotter, Prosci",
      "MANAGEMENT : Conduite du changement : gestion resistances, communication",
      "TECHNIQUE : Outils collaboration : Teams, Slack, Miro, Notion",
      "MANAGEMENT : Digital Strategy : definition feuille route transformation",
      "TECHNIQUE : Plateformes no-code/low-code pour democratisation",
      "MANAGEMENT : Formation : 100+ personnes formees (95% taux adoption)",
      "TECHNIQUE : Design d'experiences utilisateur (UX) pour applications metier",
      "MANAGEMENT : Communication multi-canaux : newsletters, workshops, webinars",
      "MANAGEMENT : Mesure adoption : KPIs utilisation, satisfaction utilisateurs"
    ]
  },
  {
    title: "Innovation & Design Thinking",
    skills: ["Design Thinking", "MVP/POC", "Innovation Labs", "Test & Learn", "Ideation"],
    details: [
      "MANAGEMENT : Design Thinking : facilitation ateliers, ideation structuree",
      "MANAGEMENT : Innovation Labs : creation espaces experimentation",
      "TECHNIQUE : MVP/POC : prototypage rapide avec outils no-code",
      "MANAGEMENT : Methodologie Test & Learn : hypotheses, experimentation",
      "TECHNIQUE : Outils prototypage : Figma, Miro, Notion, Canva",
      "MANAGEMENT : Gestion portefeuille innovation : priorisation initiatives",
      "TECHNIQUE : A/B Testing : experimentation et mesure d'impact",
      "MANAGEMENT : Culture innovation : hackathons, challenges internes",
      "MANAGEMENT : Partenariats startups et ecosysteme innovation"
    ]
  },
  {
    title: "Leadership & Management Strategique",
    skills: ["Management Equipes", "Vision Strategique", "C-Suite Communication", "P&L"],
    details: [
      "MANAGEMENT : Management direct 5-15 chefs de projet",
      "MANAGEMENT : Management indirect 50-200+ collaborateurs",
      "MANAGEMENT : Equipes distribuees internationales et multiculturelles",
      "MANAGEMENT : Vision strategique : traduction vision C-Suite en actions",
      "MANAGEMENT : Communication C-Suite : presentations CEO, CFO, CODIR",
      "MANAGEMENT : P&L Responsibility : gestion budgets 5M+ euros",
      "MANAGEMENT : Talent Development : plans succession, coaching",
      "MANAGEMENT : Negociation strategique : fournisseurs, partenaires",
      "MANAGEMENT : Gestion parties prenantes : influence, coalition building"
    ]
  },
  {
    title: "Competences Transversales",
    skills: ["Strategic Thinking", "Problem Solving", "Adaptabilite", "Bilingue FR/EN"],
    details: [
      "SOFT SKILLS : Strategic Thinking : vision long-terme, anticipation",
      "SOFT SKILLS : Problem Solving analytique : resolution problemes complexes",
      "SOFT SKILLS : Adaptabilite : gestion environnements VUCA",
      "SOFT SKILLS : Executive Presence : credibilite, confiance, autorite",
      "SOFT SKILLS : Resilience : gestion pression, stress, crises multiples",
      "SOFT SKILLS : Political Savvy : navigation dynamics politiques",
      "SOFT SKILLS : Influence sans autorite : persuasion, storytelling",
      "SOFT SKILLS : Accountability : responsabilite resultats business",
      "SOFT SKILLS : Bilinguisme : Francais (natif), Anglais (professionnel)"
    ]
  }
];

export const CERTIFICATIONS: Certification[] = [
  { name: "PMP (Project Management Professional)", issuer: "PMI" },
  { name: "PMI-ACP (Agile Certified Practitioner)", issuer: "PMI" },
  { name: "PSM (Professional Scrum Master)", issuer: "Scrum.org" },
  { name: "AWS Solutions Architect Associate", issuer: "Amazon" },
  { name: "AWS Cloud Practitioner", issuer: "Amazon" }
];
