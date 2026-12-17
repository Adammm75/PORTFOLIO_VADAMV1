/**
 * Parcours content — experiences, formations and certifications.
 * Texts are kept verbatim from the previous version of the site.
 */

export type Experience = {
  id: number
  title: string
  company: string
  period: string
  location: string
  isCurrent: boolean
  achievements: string[]
  logo?: string
  /** Site, réseaux sociaux… affichés sous la fiche. */
  links?: { label: string; href: string }[]
}

export type Education = {
  id: number
  title: string
  school: string
  period: string
  location: string
  isSearching: boolean
  specialization: string
  link?: string
  logo?: string
}

export type Certification = {
  id: number
  title: string
  organization: string
  type: string
  link?: string
  logo?: string
}

export const parcours: {
  experience: Experience[]
  education: Education[]
  certifications: Certification[]
} = {
  experience: [
    {
      id: 1,
      title: "Apprenti Product Owner IA & Blockchain",
      company: "La Française (Crédit Mutuel Alliance Fédérale)",
      period: "Octobre 2025 - Octobre 2027",
      location: "Paris",
      isCurrent: true,
      achievements: [
        "Animation d'ateliers métiers (gestion d'actifs, innovation) pour recueillir et formaliser les besoins.",
        "Rédaction des user stories et des critères d'acceptation, priorisation du backlog dans Jira et documentation dans Confluence.",
        "Étude de cas d'usage Blockchain (tokenisation, stablecoins) et d'IA générative (LLM, NLP, machine learning, prompt engineering) pour optimiser les processus métiers.",
        "Benchmark FinTech : collecte et structuration des données de veille, synthèses et recommandations présentées en comité (métiers, IT, direction).",
        "Cartographie et modélisation des processus métiers (BPMN), puis automatisation des workflows en Python, Power Automate et n8n pour réduire les tâches manuelles.",
        "Recette fonctionnelle : cahier de recette, cas de test et recette utilisateur (UAT) menée avec les métiers."
      ],
      logo: "/static/logo-la-francaise.png"
    },
    {
      id: 4,
      title: "Fondateur - Code&Go",
      company: "Code&Go",
      period: "Depuis 2022",
      location: "Île-de-France",
      isCurrent: true,
      achievements: [
        "Création de mon activité de développement : sites internet, automatisations IA et applications mobiles pour des commerces et des TPE.",
        "Sites e-commerce, vitrines et plateformes de réservation livrés clés en main (Maïvana, BAAK Café, DAO Cleaning, B2D Conduite).",
        "Automatisations et intégrations d'API pour réduire les tâches manuelles des clients : devis en ligne, prise de rendez-vous, comptes rendus générés par IA.",
        "Accompagnement de bout en bout : recueil du besoin, conception, développement, mise en ligne, référencement local et suivi."
      ],
      logo: "/static/logo-code-and-go.png",
      links: [
        { label: "codeandgo.fr", href: "https://codeandgo.fr/" },
        { label: "LinkedIn", href: "https://www.linkedin.com/company/147021325/" }
      ]
    },
    {
      id: 2,
      title: "Apprenti Développeur Informatique",
      company: "IXI Groupe",
      period: "Septembre 2024 - Septembre 2025",
      location: "Paris",
      isCurrent: false,
      achievements: [
        "Développement d'une application web Java Spring Boot connectée à la base Azure SQL du réseau d'experts du groupe : requêtes SQL et affichage des informations des experts sur le web.",
        "Tests unitaires (JUnit) et développement de solutions Java pour automatiser les tâches des collaborateurs.",
        "Intégration de services tiers via API REST (Avensys, OneDrive) dans les processus internes.",
        "Extraction, transformation et analyse de données en SQL sur la base Azure SQL du réseau d'experts.",
        "Reporting Power BI : construction des tableaux de bord, suivi des KPI et prévisions.",
        "Recueil des besoins des collaborateurs et automatisation des processus (n8n, Make, Power Automate)."
      ],
      logo: "/static/logo-ixi-groupe.png"
    },
    {
      id: 3,
      title: "Stagiaire en Développement Informatique",
      company: "AM MOBILE",
      period: "Janvier 2024 - Février 2024",
      location: "Paris",
      isCurrent: false,
      achievements: [
        "Développement d'un site e-commerce dynamique sous WordPress, avec optimisation du référencement.",
        "Configuration et gestion de l'hébergement web, incluant la sécurité et les sauvegardes.",
        "Création d'une application de gestion des stocks et des approvisionnements en JavaFX, adossée à une base de données.",
        "Optimisation et maintenance des solutions mises en place pour garantir performance et fiabilité."
      ]
    }
  ],
  education: [
    {
      id: 1,
      title: "Master MIAGE - Systèmes d'Information Fiables et Intelligence des Données (Alternance)",
      school: "Université Paris Nanterre",
      period: "Septembre 2025 - Septembre 2027",
      location: "Nanterre",
      isSearching: false,
      specialization: "La formation Miage (Méthodes Informatiques Appliquées à la Gestion d'Entreprises) se situe par essence au carrefour de l'informatique et de la gestion d'entreprises. Le diplôme de Master Miage « Systèmes d'information fiables et intelligence des données » de l'Université Paris Nanterre propose une double compétence et vise la formation des futurs acteurs du développement des organisations capables d'accompagner et de piloter les évolutions de la stratégie des entreprises et des évolutions technologiques numériques. Il se prépare en deux années avec deux formats possibles d'organisation des études : classique avec un stage en entreprise en fin de chacune des deux années ou apprentissage avec alternance de périodes à l'université et de périodes en entreprise tout au long de chacune des deux années.",
      link: "https://formations.parisnanterre.fr/fr/formations-2024-2025/les-formations/master-lmd-05/methodes-informatiques-appliquees-a-la-gestion-des-entreprises-miage-master-JWQG2CKZ.html",
      logo: "/static/upn.jpg"
    },
    {
      id: 2,
      title: "Licence générale Informatique - parcours Développement IoT, IA, Big Data (Alternance)",
      school: "Cnam Paris",
      period: "Septembre 2024 - Juillet 2025",
      location: "Paris",
      isSearching: false,
      specialization: "Ce diplôme offre une formation générale couvrant les principaux domaines de l'informatique : développement, programmation, réseaux, multimédia, systèmes, architecture des machines, génie logiciel, recherche opérationnelle, systèmes d'informations, systèmes industriels. Le parcours suivi est orienté développement IoT, intelligence artificielle et Big Data.",
      link: "https://formation.cnam.fr/rechercher-par-discipline/licence-informatique-1085631.kjsp?RF=",
      logo: "/static/cnam.png"
    },
    {
      id: 3,
      title: "BTS Services Informatiques aux Organisations - option SLAM",
      school: "Lycée Le Rebours",
      period: "Septembre 2022 - Juin 2024",
      location: "Paris",
      isSearching: false,
      specialization: "Participer à la production et à la fourniture de services informatiques. Réaliser ou adapter des solutions d'infrastructures, assurer le fonctionnement optimal des équipements (SISR). Maîtriser les langages et outils informatiques (SLAM). Développer, adapter, maintenir des programmes et des solutions applicatives (SLAM).",
      link: "https://www.lerebours.fr/formation/enseignement-superieur/bts-services-informatique-aux-organisations-sio/",
      logo: "/static/Le-Rebours_logo.png"
    }
  ],
  certifications: [
    {
      id: 1,
      title: "Agents IA, API et LLM avec n8n",
      organization: "Udemy",
      type: "IA & automatisation",
      link: "https://www.udemy.com/certificate/UC-c3864151-7969-4e4a-83d8-ebd6e17c4739/"
    },
    {
      id: 2,
      title: "Python Essentials",
      organization: "Cisco Networking Academy",
      type: "Développement",
      link: "https://www.credly.com/badges/b476a0a2-7849-40ee-a957-af59f5bbbd89",
      logo: "/static/cisco.png"
    },
    {
      id: 3,
      title: "SecNumacadémie",
      organization: "ANSSI",
      type: "Cybersécurité",
      logo: "/static/logo-anssi.png"
    },
    {
      id: 4,
      title: "Introduction to Cybersecurity",
      organization: "Cisco Networking Academy",
      type: "Cybersécurité",
      logo: "/static/cisco.png"
    },
    {
      id: 5,
      title: "MOOC RGPD",
      organization: "CNIL",
      type: "Conformité & RGPD",
      logo: "/static/logo-cnil.png"
    }
  ]
}
