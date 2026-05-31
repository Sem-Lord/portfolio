export interface Experience {
  readonly period: string;
  readonly title: string;
  readonly company: string;
  readonly location: string;
  readonly current: boolean;
  readonly bullets: readonly string[];
  readonly stack: readonly string[];
}

export interface Skill {
  readonly name: string;
  readonly level: number; // 0-100
}

export interface SkillGroup {
  readonly category: string;
  readonly icon: string;
  readonly skills: readonly Skill[];
}

export interface Project {
  readonly name: string;
  readonly description: string;
  readonly tags: readonly string[];
  readonly icon: string;
}

export interface Education {
  readonly period: string;
  readonly degree: string;
  readonly school: string;
}

export interface Certificate {
  readonly title: string;
  readonly issuer: string;
  readonly url: string;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

export const EXPERIENCES: readonly Experience[] = [
  {
    period: 'Oct. 2021 — Présent',
    title: 'Développeur FullStack Java / Angular',
    company: 'Hub One — ADP',
    location: 'Paris, France',
    current: true,
    bullets: [
      'Développement de nouvelles fonctionnalités et maintenance sur 7 applications Web',
      'Création et sécurisation de plusieurs APIs REST',
      'Évolution et maintenance des bases de données SQL et NoSQL',
      'Architecture microservices sur l\'ensemble des projets',
      'Manipulation de flux de données avec Apache Kafka',
      'Intégration et déploiement continu avec Jenkins et GitLab CI/CD',
      'Implémentation de tests unitaires avec JUnit (approche TDD)',
      'Suivi qualité de code avec SonarQube',
      'Mise en place de Matomo Analytics pour le suivi UX',
      'Méthodologie Agile sur l\'ensemble des projets',
    ],
    stack: ['Java', 'Spring Boot', 'Angular', 'SQL Server', 'MongoDB', 'Kafka', 'Jenkins', 'GitLab', 'SonarQube', 'Okta'],
  },
  {
    period: 'Mars 2021 — Août 2021',
    title: 'Stagiaire Développeur Full-Stack DevOps',
    company: 'Dassault Systèmes',
    location: 'Vélizy-Villacoublay, France',
    current: false,
    bullets: [
      'Portage de code de Groovy vers Java',
      'Identification et analyse des processus de développement et déploiement',
      'Mise en place d\'un plan d\'automatisation détaillé',
      'Scripting natif et passage en virtualisation',
      'Choix et mise en œuvre de l\'orchestration de conteneurs (K3s)',
    ],
    stack: ['Java', 'Maven', 'Docker', 'K3s', 'ArgoCD', 'XML'],
  },
  {
    period: 'Juin 2020 — Juil. 2020',
    title: 'Stagiaire Développeur Back-end',
    company: 'Safe Life Data',
    location: 'France',
    current: false,
    bullets: [
      'Création d\'une interface dynamique pour le back-office',
      'Structuration et développement des fonctionnalités du back-office',
      'Mise en place et maintenance de la base de données',
      'Gestion du multilingue',
      'Architecture MVC, méthodologie SCRUM',
    ],
    stack: ['PHP', 'JavaScript', 'jQuery', 'Ajax', 'HTML', 'CSS', 'Bootstrap', 'MySQL'],
  },
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    category: 'Backend',
    icon: '⚙️',
    skills: [
      { name: 'Java', level: 85 },
      { name: 'Spring Boot', level: 85 },
      { name: 'Node.js', level: 65 },
      { name: 'PHP / Symfony', level: 60 },
      { name: 'Go', level: 50 },
    ],
  },
  {
    category: 'Frontend',
    icon: '🎨',
    skills: [
      { name: 'Angular', level: 85 },
      { name: 'TypeScript', level: 85 },
      { name: 'JavaScript', level: 80 },
      { name: 'React', level: 60 },
      { name: 'Vue.js', level: 55 },
    ],
  },
  {
    category: 'Données',
    icon: '🗄️',
    skills: [
      { name: 'SQL (MS SQL Server)', level: 75 },
      { name: 'MongoDB', level: 70 },
      { name: 'Apache Kafka', level: 65 },
    ],
  },
  {
    category: 'DevOps & Cloud',
    icon: '☁️',
    skills: [
      { name: 'Docker', level: 80 },
      { name: 'GitLab CI/CD', level: 75 },
      { name: 'Jenkins', level: 70 },
      { name: 'Kubernetes / K3s', level: 65 },
      { name: 'ArgoCD', level: 60 },
      { name: 'Ansible', level: 55 },
    ],
  },
];

export const PROJECTS: readonly Project[] = [
  {
    name: 'ENVIFY',
    description: 'Application qui auto-génère un fichier de configuration Linux à partir de paramètres définis par l\'utilisateur.',
    tags: ['CLI', 'Scripting', 'Linux', 'Configuration'],
    icon: '⚡',
  },
  {
    name: 'Gameland',
    description: 'Application mobile de gaming permettant aux joueurs de se retrouver et de partager leurs expériences.',
    tags: ['Mobile', 'React Native', 'Gaming'],
    icon: '🎮',
  },
  {
    name: 'SCPI Manager',
    description: 'Logiciel de gestion d\'une entreprise de SCPI (Société Civile de Placement Immobilier) — projet universitaire.',
    tags: ['Java', 'Spring Boot', 'SQL', 'Gestion'],
    icon: '🏢',
  },
];

export const EDUCATION: readonly Education[] = [
  {
    period: '2021 — 2023',
    degree: 'Mastère CTO & Tech Lead',
    school: 'HETIC',
  },
  {
    period: '2019 — 2021',
    degree: 'Bachelor Développement Web & Mobile',
    school: 'ECE TECH',
  },
];

export const CERTIFICATES: readonly Certificate[] = [
  {
    title: 'Optimisez votre déploiement avec Docker',
    issuer: 'OpenClassrooms',
    url: 'https://openclassrooms.com',
  },
  {
    title: 'Construisez un site web avec Symfony 4',
    issuer: 'OpenClassrooms',
    url: 'https://openclassrooms.com',
  },
  {
    title: 'Passez au Full Stack avec Node.js, Express et MongoDB',
    issuer: 'OpenClassrooms',
    url: 'https://openclassrooms.com',
  },
  {
    title: 'Construisez une interface utilisateur flexible et adaptative',
    issuer: 'OpenClassrooms',
    url: 'https://openclassrooms.com',
  },
  {
    title: 'Développez votre première application Android',
    issuer: 'OpenClassrooms',
    url: 'https://openclassrooms.com',
  },
];

export const NAV_LINKS = [
  { label: 'À propos',    anchor: 'about'      },
  { label: 'Expériences', anchor: 'experience' },
  { label: 'Compétences', anchor: 'skills'     },
  { label: 'Projets',     anchor: 'projects'   },
  { label: 'Formation',   anchor: 'education'  },
  { label: 'Contact',     anchor: 'contact'    },
] as const;
