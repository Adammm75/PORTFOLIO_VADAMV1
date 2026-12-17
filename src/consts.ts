import { SITE_URL } from '@/site.config'
import type { NavLink, Site, SocialLink, TechnologyGroups } from '@/types'

export const SITE: Site = {
  title: 'Mekkiou Adam',
  shortTitle: 'Adam',
  role: 'Développeur Full-Stack',
  description:
    "Développeur <em>full-stack</em> en Master MIAGE, avec un an d'alternance en développement et une alternance en cours comme Product Owner <em>IA &amp; Blockchain</em>. Je conçois des applications web complètes, de l'analyse des besoins jusqu'au déploiement, et je construis aussi des <em>pipelines de données</em> et des tableaux de bord décisionnels.",
  descriptionPlain:
    "Développeur full-stack en Master MIAGE. Applications web complètes de l'analyse des besoins au déploiement, pipelines de données et tableaux de bord décisionnels.",
  href: SITE_URL,
  author: 'Mekkiou Adam',
  locale: 'fr_FR',
  lang: 'fr',
  location: 'Paris, Île-de-France',
  email: 'adam.mekkiou@outlook.fr',
}

/**
 * Rotating job titles in the hero — the four profiles his CVs are written
 * for, so the site speaks to whichever one brought the visitor here.
 */
export const ROLES: string[] = [
  'Développeur Full-Stack',
  'Data Engineer',
  'Data Analyst',
  'Business Analyst',
]

export const NAV_LINKS: NavLink[] = [
  { href: '/#accueil', label: 'accueil', sectionId: 'accueil' },
  { href: '/#expertise', label: 'expertise', sectionId: 'expertise' },
  { href: '/#parcours', label: 'parcours', sectionId: 'parcours' },
  { href: '/projects', label: 'projets' },
  { href: '/#contact', label: 'contact', sectionId: 'contact' },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    href: 'https://www.linkedin.com/in/adam-m-b64021262/',
    label: 'LinkedIn',
    handle: 'adam-m',
  },
  {
    href: 'https://github.com/Adammm75',
    label: 'GitHub',
    handle: '@Adammm75',
  },
  {
    href: `mailto:${SITE.email}`,
    label: 'Email',
    handle: SITE.email,
  },
  {
    href: '/rss.xml',
    label: 'RSS',
    handle: 'Flux des projets',
  },
]

/** Downloadable documents, served from /public/static. */
export const DOCUMENTS = {
  cv: {
    href: '/static/cv/CV_Adam_Mekkiou_Developpeur_Full_Stack.pdf',
    label: 'Télécharger mon CV',
    fileName: 'CV_Adam_Mekkiou_Developpeur_Full_Stack.pdf',
  },
  recommendations: {
    href: '/static/Lettres_Recommandation_Mekkiou_Adam.pdf',
    label: 'Lettres de recommandation',
    fileName: 'Lettres_Recommandation_Mekkiou_Adam.pdf',
  },
} as const

/**
 * The CV is written for four roles; a recruiter can take the one that matches
 * the position they are hiring for.
 */
export const CV_VARIANTS: { label: string; href: string; fileName: string }[] = [
  {
    label: 'Développeur Full-Stack',
    href: '/static/cv/CV_Adam_Mekkiou_Developpeur_Full_Stack.pdf',
    fileName: 'CV_Adam_Mekkiou_Developpeur_Full_Stack.pdf',
  },
  {
    label: 'Data Engineer',
    href: '/static/cv/CV_Adam_Mekkiou_Data_Engineer.pdf',
    fileName: 'CV_Adam_Mekkiou_Data_Engineer.pdf',
  },
  {
    label: 'Data Analyst',
    href: '/static/cv/CV_Adam_Mekkiou_Data_Analyst.pdf',
    fileName: 'CV_Adam_Mekkiou_Data_Analyst.pdf',
  },
  {
    label: 'Business Analyst',
    href: '/static/cv/CV_Adam_Mekkiou_Business_Analyst.pdf',
    fileName: 'CV_Adam_Mekkiou_Business_Analyst.pdf',
  },
]

/** Headline figures shown under the hero. */
export const FACTS: { value: string; label: string }[] = [
  { value: 'Master MIAGE', label: 'SI fiables & intelligence des données' },
  { value: '2 ans', label: "d'alternance — IXI Groupe, La Française" },
  { value: 'CDI', label: 'disponible à partir de fin juin 2027' },
  { value: 'Paris 19e', label: 'Île-de-France · sur site & remote' },
]

export const EXPERTISE_AREAS: string[] = [
  'Applications web full-stack (Java Spring Boot, Next.js)',
  'Pipelines et entrepôts de données (Kafka, Databricks, ETL)',
  'Tableaux de bord décisionnels (Power BI, DAX)',
  'Analyse des besoins et cadrage fonctionnel (UML, BPMN, MoSCoW)',
  'Automatisation de workflows et agents IA (n8n, API LLM)',
]

/**
 * Technologies actually used across the experiences and projects listed on
 * this site — grouped for the marquee.
 */
export const technologies: TechnologyGroups = {
  Langages: [
    { text: 'Java', logo: 'si:openjdk' },
    { text: 'Python', logo: 'si:python' },
    { text: 'TypeScript', logo: 'si:typescript' },
    { text: 'JavaScript', logo: 'si:javascript' },
    { text: 'SQL', logo: 'lucide:database' },
    { text: 'PL/SQL', logo: 'si:oracle' },
    { text: 'PHP', logo: 'si:php' },
    { text: 'HTML', logo: 'si:html5' },
    { text: 'CSS', logo: 'si:css3' },
  ],
  'Back-end': [
    { text: 'Spring Boot', logo: 'si:springboot' },
    { text: 'Spring Security', logo: 'lucide:shield-check' },
    { text: 'Hibernate', logo: 'si:hibernate' },
    { text: 'Maven', logo: 'si:apachemaven' },
    { text: 'Gradle', logo: 'si:gradle' },
    { text: 'Symfony', logo: 'si:symfony' },
    { text: 'Thymeleaf', logo: 'si:thymeleaf' },
    { text: 'Node.js', logo: 'si:nodejs' },
    { text: 'API REST', logo: 'lucide:webhook' },
  ],
  'Front-end': [
    { text: 'React', logo: 'si:react' },
    { text: 'Next.js', logo: 'si:nextdotjs' },
    { text: 'Astro', logo: 'si:astro' },
    { text: 'Tailwind CSS', logo: 'si:tailwindcss' },
    { text: 'Prisma', logo: 'si:prisma' },
  ],
  'Data, BI & IA': [
    { text: 'Power BI', logo: 'lucide:bar-chart-3' },
    { text: 'Tableau', logo: 'si:tableau' },
    { text: 'Databricks', logo: 'si:databricks' },
    { text: 'PySpark', logo: 'si:apachespark' },
    { text: 'Snowflake', logo: 'si:snowflake' },
    { text: 'DuckDB', logo: 'si:duckdb' },
    { text: 'Pandas', logo: 'si:pandas' },
    { text: 'Scikit-learn', logo: 'si:scikitlearn' },
    { text: 'Jupyter', logo: 'si:jupyter' },
    { text: 'API Claude', logo: 'lucide:sparkles' },
  ],
  'Data engineering & cloud': [
    { text: 'Apache Kafka', logo: 'si:apachekafka' },
    { text: 'MinIO', logo: 'si:minio' },
    { text: 'Pentaho PDI', logo: 'lucide:workflow' },
    { text: 'Docker', logo: 'si:docker' },
    { text: 'AWS', logo: 'si:amazonwebservices' },
    { text: 'Azure', logo: 'lucide:cloud' },
    { text: 'Vercel', logo: 'si:vercel' },
    { text: 'Oracle', logo: 'si:oracle' },
    { text: 'PostgreSQL', logo: 'si:postgresql' },
    { text: 'MySQL', logo: 'si:mysql' },
    { text: 'MongoDB', logo: 'si:mongodb' },
  ],
  'Qualité & méthodes': [
    { text: 'JUnit', logo: 'si:junit5' },
    { text: 'Playwright', logo: 'lucide:test-tube' },
    { text: 'GitHub Actions', logo: 'si:githubactions' },
    { text: 'SonarQube', logo: 'si:sonarqube' },
    { text: 'Git', logo: 'si:git' },
    { text: 'Linux', logo: 'si:linux' },
    { text: 'Jira', logo: 'si:jira' },
    { text: 'Confluence', logo: 'si:confluence' },
    { text: 'n8n', logo: 'si:n8n' },
    { text: 'Power Automate', logo: 'lucide:workflow' },
    { text: 'Make', logo: 'si:make' },
    { text: 'UML / Merise', logo: 'lucide:git-branch' },
  ],
}
