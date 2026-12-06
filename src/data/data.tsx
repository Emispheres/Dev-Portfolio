import { ArrowDownTrayIcon, CalendarIcon, FlagIcon, MapIcon } from '@heroicons/react/24/outline';
import { BookOpenIcon, CircleStackIcon, CodeBracketIcon, EnvelopeIcon, WrenchScrewdriverIcon } from '@heroicons/react/24/solid';
import heroImage from '../images/brandon.jpg';
import porfolioImage1 from '../images/portfolio/FabLabV2.PNG';
import porfolioImage2 from '../images/portfolio/WhatSonV2.PNG';
/*import porfolioImage3 from '../images/portfolio/portfolio-3.jpg';*/
import porfolioImage4 from '../images/portfolio/DevPortfolio.png';
import porfolioImage5 from '../images/portfolio/Ron.jpg';
import porfolioImage6 from '../images/portfolio/Meteo.PNG';
import porfolioImageRecettes from '../images/portfolio/NosRecettes.jpg';
import porfolioImageAlliance from '../images/starwars.png';
// TODO : remplacer ces images temporaires par de vraies captures d'écran
import porfolioImageKidGames from '../images/portfolio/KidGames.png';
import porfolioImageEcole from '../images/portfolio/portfolio-7.jpg';
import porfolioImageBanque from '../images/portfolio/portfolio-9.jpg';
/*import porfolioImage6 from '../images/portfolio/portfolio-6.jpg';
import porfolioImage7 from '../images/portfolio/portfolio-7.jpg';
import porfolioImage8 from '../images/portfolio/portfolio-8.jpg';
import porfolioImage9 from '../images/portfolio/portfolio-9.jpg';
import porfolioImage10 from '../images/portfolio/portfolio-10.jpg';
import porfolioImage11 from '../images/portfolio/portfolio-11.jpg';*/

/*import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import StackOverflowIcon from '../components/Icon/StackOverflowIcon';
import TwitterIcon from '../components/Icon/TwitterIcon';*/

import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: "Portfolio Concepteur Développeur d'Applications",
  description: "Portfolio - Concepteur Développeur d'Applications - Émile Dzawa",
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'Profil',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'expériences',
  Skills: 'compétences',
  Stats: 'stats',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: ( "Bienvenue sur mon Portfolio !"),
  description: (
    <div className="space-y-3" style={{fontFamily: 'Roboto, sans-serif'}}>
        <p className="mx-auto 2xl:text-2xl max-w-6xl text-base leading-relaxed text-stone-100 sm:text-lg lg:text-xl">
          Je suis <strong className="font-semibold text-white">Émile Dzawa-Pathas</strong>, <strong className="font-semibold text-white">concepteur et développeur d'applications</strong>.
          <br></br>Je conçois, développe et maintiens des applications web et logicielles, du back-end <strong className="font-semibold text-white">Java / Spring Boot</strong> au front-end <strong className="font-semibold text-white">Angular, React et Next.js</strong>.
          À la recherche d'un <strong className="font-semibold text-white">stage</strong> à Toulouse et ses environs.
        </p>
    </div>
  ),
  actions: [
    {
      href: '/assets/resume.pdf',
      text: 'Télécharger mon CV',
      Icon: ArrowDownTrayIcon,
      color: 'bg-blue-700/60 border border-blue-500/50',
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Formulaire de Contact',
      Icon: EnvelopeIcon,
      color: 'bg-orange-600/60 border border-orange-500/75',
    },
  ],
};

/**
 * Skills Icons section
 */
export const skillsIcons = [
  { icon: BookOpenIcon, label: 'Langages', hoverColor: 'hover:text-red-500/75' },
  { icon: CodeBracketIcon, label: 'Front-end', hoverColor: 'hover:text-blue-500/75' },
  { icon: CircleStackIcon, label: 'Back-end & BDD', hoverColor: 'hover:text-green-500/75' },
  { icon: WrenchScrewdriverIcon, label: 'Outils & Technologies', hoverColor: 'hover:text-pink-400/75' },
];

/**
 * About section
 */
export const aboutData: About = {

  description: `Actuellement en formation de Concepteur Développeur d'Application, je suis passionné par la création de solutions logicielles et l'ingénierie informatique. 
Fort d'un BTS Systèmes Numériques (option Informatique et Réseaux), j'ai récemment renforcé mes compétences web à travers la réalisation de projets modernes utilisant Next.js, React et TailwindCSS.

Aujourd'hui, je me concentre sur l'acquisition de compétences techniques avancées pour concevoir des applications robustes. 
J'approfondis activement l'algorithmie, la gestion des bases de données et la programmation orientée objet, notamment à travers l'étude approfondie de langages exigeants tels que Java, C et C++. Mon but est de comprendre la structure profonde des programmes et les interactions systèmes.

D'un naturel curieux, persévérant et autonome, je sais m'adapter rapidement à des environnements techniques que je découvre. Que ce soit pour travailler en totale autonomie ou collaborer en équipe, j'aime relever de nouveaux défis, apprendre continuellement et m'appuyer sur les retours constructifs pour faire évoluer mes pratiques de développement.`,

  aboutItems: [
    { label: 'Localisation', text: 'France, Lespinasse', Icon: MapIcon },
    { label: 'Âge', text: '25', Icon: CalendarIcon },
    { label: 'Nationalité', text: 'Français', Icon: FlagIcon },
  ],
  softSkills: [
    { title: 'Apprentissage continu' },
    { title: 'Collaboration',},
    { title: 'Esprit d\'équipe & réactif' },
    { title: 'Autonomie' },

  ],
};

/**
 * Skills section
 */

/** URL de base des logos officiels Devicon (CDN jsDelivr) */
const devicon = (path: string): string => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}`;

export const skills: SkillGroup[] = [

  {
    name: 'Langages de programmation',
    description: 'Langages étudiés et pratiqués, utilisables aussi bien côté front que back (JavaScript, TypeScript) ou pour la programmation système et applicative.',
    Icon: BookOpenIcon,
    iconColor: 'text-red-500',
    iconPosition: 'right',
    skills: [
      { name: 'C', logo: devicon('c/c-original.svg') },
      { name: 'C++', logo: devicon('cplusplus/cplusplus-original.svg') },
      { name: 'Java', logo: devicon('java/java-original.svg') },
      { name: 'Python', logo: devicon('python/python-original.svg') },
      { name: 'JavaScript', logo: devicon('javascript/javascript-original.svg') },
      { name: 'TypeScript', logo: devicon('typescript/typescript-original.svg') },
      { name: 'Kotlin', logo: devicon('kotlin/kotlin-original.svg') },
    ],
  },
  {
    name: 'Développement frontend',
    description: 'Création d\'interfaces web et mobiles : intégration, frameworks et développement Android.',
    Icon: CodeBracketIcon,
    iconColor: 'text-blue-500',
    iconPosition: 'left',
    skills: [
      { name: 'HTML', logo: devicon('html5/html5-original.svg') },
      { name: 'CSS', logo: devicon('css3/css3-original.svg') },
      { name: 'TailwindCSS', logo: devicon('tailwindcss/tailwindcss-original.svg') },
      { name: 'React', logo: devicon('react/react-original.svg') },
      { name: 'Next.js', logo: devicon('nextjs/nextjs-original.svg') },
      { name: 'Angular', logo: devicon('angularjs/angularjs-original.svg') },
      { name: 'JavaScript', logo: devicon('javascript/javascript-original.svg') },
      { name: 'Chart.js', logo: devicon('chartjs/chartjs-original.svg') },
      { name: 'TypeScript', logo: devicon('typescript/typescript-original.svg') },
    ],
  },
  {
    name: 'Développement backend & Bases de données',
    description: 'Conception de serveurs et gestion de bases de données relationnelles (MySQL) et non relationnelles (MongoDB).',
    Icon: CircleStackIcon,
    iconColor: 'text-green-500',
    iconPosition: 'right',
    skills: [
      { name: 'Node.js', logo: devicon('nodejs/nodejs-original.svg') },
      { name: 'MySQL', logo: devicon('mysql/mysql-original.svg') },
      { name: 'MariaDB', logo: devicon('mariadb/mariadb-original.svg') },
      { name: 'MongoDB', logo: devicon('mongodb/mongodb-original.svg') },
      { name: 'Jakarta EE', logo: devicon('java/java-original.svg') },
      { name: 'Spring Boot', logo: devicon('spring/spring-original.svg') },
    ],
  },
  {
    Icon: WrenchScrewdriverIcon,
    iconPosition: 'left',
    name: 'Outils & Technologies',
    description: "Outils de développement, gestion de version et méthodologies de gestion de projet.",
    iconColor: 'text-pink-400',
    skills: [
      { name: 'Git / GitHub', logo: devicon('git/git-original.svg') },
      { name: 'GitLab', logo: devicon('gitlab/gitlab-original.svg') },
      { name: 'Docker', logo: devicon('docker/docker-original.svg') },
      { name: 'VS Code', logo: devicon('vscode/vscode-original.svg') },
      { name: 'Linux', logo: devicon('linux/linux-original.svg') },
      { name: 'Windows', logo: devicon('windows11/windows11-original.svg') },
      { name: 'Netbeans', logo: devicon('netbeans/netbeans-original.svg') },
      { name: 'Yarn', logo: devicon('yarn/yarn-original.svg') },
      { name: 'NPM', logo: devicon('npm/npm-original-wordmark.svg') },
      { name: 'Vercel', logo: devicon('vercel/vercel-original.svg') },
      { name: 'GitHub Copilot', logo: devicon('github/github-original.svg') },
      { name: 'Figma', logo: devicon('figma/figma-original.svg') },
      { name: 'Modélisation (UML, Merise)'},
      { name: 'Méthodologie Agile (Scrum)'},
      { name: 'Arduino', logo: devicon('arduino/arduino-original.svg') },
      { name: 'Raspberry Pi', logo: devicon('raspberrypi/raspberrypi-original.svg') },
      
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Robot Fouineur',
    shortDescription: 'Robot autonome de récupération de données environnementales. Le but de ce projet était de concevoir un robot contrôler par application mobile, capable de se déplacer de manière autonome dans des environnements inaccessible tout en collectant des données sur la température et l\'humidité ambiantes à l\'aide de capteurs et d\'une caméra intégrés.',
    stack: ['2018 | Formation', 'Arduino', 'C++', 'Capteurs Température/Humidité', 'Communication Bluetooth', 'Mit App inventor'],
    description: `- Projet Arduino de récupération et traitement de données environnementales
- Robot autonome équipé de capteurs de température et d'humidité
- Transmission des données du robot Arduino vers application mobile
- Traitement et stockage des données captées
- Interface de visualisation des mesures en temps réel
- Caméra embarquée pour navigation autonome
- Démonstration vidéo de l'application complète disponible
- Intégration de données capteurs
- Travail en équipe`,
    buttons: [{label: 'Voir la démo', videoUrl: '/video/video-demo.mp4'}],
    image: porfolioImage5,
  },
  {
    title: `What's On`,
    shortDescription: 'Application web mobile centralisant des informations utiles pour étudiants du DUT de Blagnac.',
    stack: ['2019 | Formation', 'HTML', 'CSS', 'JavaScript', 'Font Awesome', 'API REST',],
    description: `- Météo, horaires tram T1, agenda événements
- Projet collaboratif en gestion de projet
- Mode sombre avec détection préférences système (variables CSS)
- Intégration Open-Meteo (HTTPS, temps réel)
- JavaScript vanilla avec navigation fluide`,
    buttons: [{label: 'Voir le site', url: 'https://emispheres.github.io/Whatson/'}],
    image: porfolioImage2,
  },
  {
    title: 'TRS FabLab',
    shortDescription: "Application web de suivi et d'analyse de la production d'imprimantes 3D. Le projet n'a jamais été terminé mais une version fonctionnelle est disponible en ligne.",
    stack: ['2022 | Formation', 'HTML', 'CSS', 'JavaScript', 'GraphQL', 'Chart.js', 'PHP', 'MySQL'],
    description: `- Suivi en temps réel des conditions de production (température, hygrométrie) avec alertes.
- Visualisation de la production par ordre de fabrication et estimation des coûts.
- Affichage du TRS (Taux de Rendement Synthétique) par imprimante.
- Gestion des utilisateurs (invité, utilisateur, administrateur).
- Développement frontend et intégration de données capteurs
- Rédaction de cahier des charges et création de maquettes
- Travail en équipe
- Projet Agile avec gestion des tâches avec TimePerformance`,
    buttons: [{label: 'Voir le site', url: 'https://emispheres.github.io/TRS-FabLab/'}],
    image: porfolioImage1,
  },
  {
    title: 'Mon Portfolio',
    shortDescription: 'Site sur lequel vous êtes actuellement ! 😊',
    stack: ['2025 | Personnel', 'Next.js', 'React', 'TypeScript', 'TailwindCSS', 'GraphQL'],
    description: `- Portfolio personnel présentant mon parcours, mes compétences et mes projets
- Présentation de mes projets, formations et expériences professionnelles
- Design avec TailwindCSS
- Intégration de GraphQL pour l'affichage des projets
- Section de contact fonctionnelle
- Mise en avant des compétences techniques en frontend`,
    image: porfolioImage4,
  },
  {
    title: 'Appli École (C)',
    shortDescription: "Application console de gestion des élèves d'une école primaire, développée en C par équipe. Elle affecte chaque élève à sa classe selon sa date de naissance.",
    stack: ['2026 | Formation', 'C', 'Makefile', 'Fichiers texte / binaires', 'Travail en équipe'],
    description: `- Saisie d'un élève et affectation automatique à une classe (CP à CM2) selon sa date de naissance
- Affichage et modification des informations d'un élève, affichage d'une classe ou de l'école entière
- Recherche d'un élève par nom et prénom dans l'école ou dans une classe donnée
- Inscription d'un élève absent de l'école et ouverture de classes
- Sauvegarde et chargement des données de l'école en fichier texte ou binaire
- Programme modulaire (école, classe, élève, gestion de fichiers) compilé avec un Makefile
- Structures de données et menus de navigation conçus en équipe`,
    buttons: [{label: 'Voir le code', url: 'https://github.com/Emispheres/Appli-Ecole-C'}],
    image: porfolioImageEcole,
  },
  {
    title: 'Appli Banque (C++)',
    shortDescription: "Modélisation orientée objet en C++ d'une application bancaire pour employés de banque : clients, comptes courants et comptes d'épargne. Projet de formation resté inachevé.",
    stack: ['2026 | Formation', 'C++', 'POO', 'Héritage / Polymorphisme', 'Surcharge d\'opérateurs', 'Makefile'],
    description: `- Hiérarchie de classes : Compte (abstraite), CompteCourant, Epargne, LivretA et PEL
- Gestion des clients et de leurs comptes, historique des transactions
- Dépôts, retraits et virements entre comptes
- Règles métier : découvert autorisé et frais bancaires, taux d'intérêt et plafond du Livret A, versement annuel et durée du PEL
- Règle des cinq (constructeurs par copie et par déplacement, affectations, destructeur)
- Surcharge des opérateurs d'entrée / sortie, sauvegarde et chargement de la banque dans un fichier
- Projet modulaire avec Makefile
- Seule la partie conception (fichiers d'en-tête) est présente dans le projet`,
    buttons: [{label: 'Voir le code', url: 'https://github.com/Emispheres/Appli-Banque-CPP'}],
    image: porfolioImageBanque,
  },
  {
    title: `API Meteo`,
    shortDescription: 'Site web fait pour consulter la météo partout en france. Ainsi que la fête et les Saints du jour.',
    stack: ['2026 | Formation', 'HTML', 'CSS', 'JavaScript',],
    description: `- Intégration de l'API Open-Meteo pour récupérer les données météorologiques en temps réel. 
    Intégration de l'API Calendrier pour récupérer les fêtes et saints du jour.
- Projet individuel 
- Page de contact avec formulaire de contact 
- JavaScript vanilla`,
    buttons: [{label: 'Voir le site', url: 'https://emispheres.github.io/SiteMeteo/'}],
    image: porfolioImage6,
  },
  {
    title: 'Kid Games',
    shortDescription: "Programme multi-jeux pour jeunes enfants : ardoise magique, exercices de calcul et jeu de questions-réponses. Application de bureau Java Swing développée en équipe.",
    stack: ['2026 | Formation', 'Java', 'Swing', 'MariaDB', 'JDBC', 'Maven', 'Git / GitLab'],
    description: `- Interface graphique unique à onglets : Dessin, Calcul, Question et Administration
- Ardoise magique avec barre d'outils (effacement, choix de la couleur)
- Calculs générés dynamiquement avec deux niveaux de difficulté (additions, soustractions, multiplications)
- Questions tirées au hasard dans une base de données MariaDB, réponses acceptées quelle que soit la casse ou les accents
- Onglet d'administration masqué, accessible par mot de passe, pour ajouter ou modifier des questions
- Mot de passe administrateur jamais stocké en clair (hachage PBKDF2)
- Architecture en packages : entités, DAO, connexion à la base, interface graphique
- Plan de développement et gestion de projet en équipe avec Git et GitLab`,
    buttons: [{label: 'Voir le code', url: 'https://github.com/Emispheres/KidGames'}],
    image: porfolioImageKidGames,
  },
  {
    title: 'NosRecettes',
    shortDescription: 'Site communautaire de recettes de cuisine avec système de vote et de modération. Application web Java (Jakarta EE) développée en équipe, avec base de données MariaDB.',
    stack: ['2026 | Formation', 'Java', 'Jakarta EE', 'Servlets', 'JSP / JSTL', 'MariaDB', 'Maven', 'Git / GitLab'],
    description: `- Inscription, connexion et déconnexion avec rôles utilisateur et administrateur
- Dépôt de recettes (titre, ingrédients, difficulté de 1 à 5, description) et page de détail
- Votes positifs / négatifs (un vote par recette et par utilisateur, pendant 30 jours) avec score en pourcentage
- Commentaires, signalement par les visiteurs puis validation ou suppression par l'administrateur
- Accueil avec le top 3 des 30 derniers jours et les 10 recettes les plus récentes
- Espace administrateur : gestion des recettes, des commentaires signalés et des comptes (désactivation, réactivation, suppression)
- Architecture en couches : entités, DAO (DAOFactory), servlets, formulaires avec validation (Hibernate Validator), filtres de connexion et d'encodage UTF-8
- Mots de passe hachés, accès aux pages protégé par filtre
- Conception de la base de données (MCD) et de la maquette
- Travail en équipe avec branches Git sur GitLab`,
    buttons: [{label: 'Voir le code', url: 'https://github.com/Emispheres/NosRecettes'}],
    image: porfolioImageRecettes,
  },
  {
    title: 'Alliance Rebelle',
    shortDescription: "Projet de formation en équipe, sur le thème de Star Wars : une application web pour gérer les pilotes, les vaisseaux et les missions d'une armée imaginaire (l'Alliance rebelle). Développée en Java avec Spring Boot.",
    stack: ['2026 | Formation', 'Java 21', 'Spring Boot', 'Spring MVC', 'Thymeleaf', 'Spring Data JPA', 'MariaDB', 'Docker', 'Maven', 'JUnit', 'Git / GitLab'],
    description: `- Le sujet : remplacer les tableaux de suivi papier d'une organisation par une application web (inscriptions, flotte, missions)
- Fiches des pilotes : inscription, état de santé, heures de vol, et promotion automatique selon l'expérience acquise
- Gestion des vaisseaux : ajout, modèles, et état (opérationnel, en réparation ou détruit)
- Création d'une mission : on choisit un équipage et des vaisseaux, mais seuls ceux qui sont disponibles peuvent être sélectionnés
- Fin de mission : enregistrement du résultat, des heures de vol et de l'état des pilotes et des vaisseaux
- Formulaires avec contrôle des données saisies et messages d'erreur clairs
- Base de données MariaDB lancée avec Docker, avec une base locale plus légère pour développer
- Tests automatisés sur les règles de gestion
- Travail à 3 avec Git et GitLab`,
    image: porfolioImageAlliance,
  },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: '2026 - 2027',
    location: 'LDNR',
    title: 'Concepteur Développeur d\'Applications',
    content: (
      <ul style={{ fontFamily: '"Roboto", sans-serif' }}>
        <li>Titre RNCP de niveau 6 (Bac+3), formation par projets fil rouge</li>
        <li>Solidification des différents langages de programmation acquis les années précédentes</li>
        <li>Java en couches : Jakarta EE (servlets, JSP), puis Spring Boot</li>
        <li>Analyse du besoin, UML, Merise et design patterns avant de coder</li>
        <li>Projets en équipe avec Git et GitLab ; Android (Kotlin) et sécurité au programme</li>
      </ul>
    ),
  },
  {
    date: '2020 - 2022',
    location: 'Lycée International Victor Hugo',
    title: 'BTS Système numériques - informatique et réseaux ',
    content: (
      <ul style={{ fontFamily: '"Roboto", sans-serif' }}>
        <li> Mise en place, configuration et maintenance de systèmes informatiques et réseaux.</li>
        <li> Compétences en administration de réseaux (LAN, routage, VLAN).</li>
        <li> Gestion de systèmes Windows et Linux. </li>
        <li> Programmation en Python, C, C++, HTML/CSS et JavaScript.</li>
      </ul>
    ),
  },
  {
    date: '2019 - 2020',
    location: 'IUT - Blagnac',
    title: 'DUT Informatique ',
    content: (
      <ul style={{ fontFamily: '"Roboto", sans-serif' }}>
        <li>Conception, développement et maintenance d’applications informatiques.</li>
        <li>Compétences en algorithmique, bases de données, réseaux et systèmes.</li>
        <li>Programmation en Java, Python, C, SQL, HTML/CSS et JavaScript.</li>
        <li>Travail en équipe et gestion de projets logiciels.</li>
      </ul>
    ),
  },
  {
    date: '2016 - 2019',
    location: 'Lycée Polyvalent Déodat de Séverac',
    title: "Bac STI2D spécialité Système d'information et numérique ",
    content: (
      <ul style={{ fontFamily: '"Roboto", sans-serif' }}>
        <li>Découverte et mise en œuvre de systèmes informatiques et électroniques.</li>
        <li>Apprentissage des bases de la programmation et des réseaux.</li>
        <li>Réalisation de projets intégrant matériel, capteurs et interfaces logicielles.</li>
        <li>Utilisation d’outils de modélisation et d’analyse de signaux.</li>
      </ul>
    ),
  },
];

export const experience: TimelineItem[] = [
  {
    date: '2022 - 2024',
    title: "Recherche d'alternance et projets personnels",
    content: (
      <ul style={{ fontFamily: '"Roboto", sans-serif' }}>
        <li>Recherche d'alternance et création de divers projets informatiques en parallèle afin de préserver mes compétences en numérique</li>
        <li>Création d'un portfolio personnel pour présenter mes compétences et projets</li>
        <li>Révision des projets existants des années précédentes</li>
      </ul>
    ),
  },
  /*{
    date: '2021 -  2022',
    location: 'Lycée International Victor Hugo',
    title: "Projet de fin d'année",
    content: (
      <ul style={{fontFamily: '"Roboto", sans-serif'}}>
        <li>Création de site web avec base de données afin de suivre l'utilisation et l'état d'imprimantes 3D dans un
        FabLab.</li>
        <li>Création de maquettes et d'un cahier des charges.</li>
        <li>Récupération des données de capteurs de température et d'humidité dans le FabLab vers le serveur. Affichage de
        ces données sur site web.</li>
        <li>Gestion de projet avec TimePerformance.</li>
      </ul>
    ),
  },*/
  {
    date: '2021',
    location: 'Maintronic',
    title: "Stagiaire en maintenance d'appareil électronique",
    content: (
      <ul style={{ fontFamily: '"Roboto", sans-serif' }}>
        <li>Prise en charge et réparation d'imprimante à jet d'encre EPSON pour clients particulier et professionnels.</li>
        <li>Accueil des clients en agence.</li>
        <li>Changement d'OS de Windows à Linux.</li>
        <li>Remplacement de composant de PC portable.</li>
      </ul>
    ),
  },
];

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: 'Entrez en contact.',
  description: (
    <div>
      {/*Actuellement à la recherche d'un nouvel emploi, je suis intéressée par les métiers support, de réseaux et de développement web.*/}
      <p>Dans le cadre de ma formation de Concepteur Développeur d'Application, je suis activement à la recherche d'un stage (non rémunéré) de 300 heures débutant le 2 février.</p>
      <p>La date de commencement exacte est flexible et s'adaptera aux disponibilités de votre entreprise.</p>
      <p>N'hésitez pas à me contacter via le formulaire ou par mail. Je vous répondrai dans les plus brefs délais. Merci pour votre intérêt et votre temps.</p>
    </div>
  ),
  items: [
    {
      type: ContactType.Email,
      text: 'DzawaEmile@gmail.com',
      href: 'mailto:DzawaEmile@gmail.com',
    },
    {
      type: ContactType.LinkedIn,
      text: 'Mon LinkedIn',
      href: 'https://www.linkedin.com/in/emiledzawa/',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  /*{label: 'Github', Icon: GithubIcon, href: 'https://github.com/tbakerx'},
  {label: 'Stack Overflow', Icon: StackOverflowIcon, href: 'https://stackoverflow.com/users/8553186/tim-baker'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/timbakerx/'},
  {label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/reactresume/'},
  {label: 'Twitter', Icon: TwitterIcon, href: 'https://twitter.com/TimBakerx'},*/
];
