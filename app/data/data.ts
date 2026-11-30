import { Project } from '@/app/models/project'
import { Contact } from '@/app/models/contact'
import { Station } from '@/app/models/career'
import { Skill } from '@/app/models/skill'
import { FocusArea, Profile } from '@/app/models/profile'

export const profile: Profile = {
  name: 'Denis Risken',
  role: 'Frontend-Entwickler',
  intro: 'Frontend-Entwicklung mit einem Auge für Design und UX.',
  about:
    'Ich entwickle moderne Web-Anwendungen, bei denen durchdachtes Design und sauberer Code eine starke User Experience bilden. Durch mein Studium der Computervisualistik und Design verbinde ich technische Entwicklung mit einem fundierten Verständnis für visuelle Gestaltung.',
  languages: [
    { label: 'Deutsch', level: 'sehr gut' },
    { label: 'Englisch', level: 'gut' },
  ],
  // Webentwicklung und UX/UI-Design sind die beruflichen Schwerpunkte; 3D-Design ist ein Hobby und steht deshalb hier.
  interests: [
    { id: 'gaming', label: 'Gaming', icon: 'gamepad' },
    { id: '3d', label: '3D-Design', icon: 'cube' },
    { id: 'music', label: 'Musik', icon: 'music' },
    { id: 'sport', label: 'Sport', icon: 'dumbbell' },
    { id: 'cooking', label: 'Kochen', icon: 'chef-hat' },
    { id: 'film', label: 'Serien & Filme', icon: 'clapperboard' },
  ],
}

export const focusAreas: FocusArea[] = [
  {
    id: 'development',
    label: 'Entwicklung',
    icon: 'code',
    file: 'about.component.ts',
    panelTitle: 'Entwicklung',
    points: ['Komponentenarchitektur', 'Responsive Interfaces', 'Performance', 'Accessibility'],
  },
  {
    id: 'design',
    label: 'UI/UX Design',
    icon: 'layers',
    file: 'about.fig',
    panelTitle: 'Gestaltung',
    points: [
      'Nutzerzentriertes Design',
      'Visuelle Gestaltung',
      'Responsive Layouts',
      'Interaktionsdesign',
    ],
  },
]

export const projects: Project[] = [
  {
    siteUrl: 'https://denrisk.github.io/fm-tech-book-club/',
    codeUrl: 'https://github.com/DenRisk/fm-tech-book-club',
    title: 'Tech Book Club',
    summary:
      'Responsive Landingpage für einen fiktiven Tech-Buchclub, mit Microinteractions in Framer Motion.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war eine moderne, responsive Landingpage für einen fiktiven Tech Book Club nach einer vorgegebenen Gestaltung.',
      'Der Fokus lag auf einem pixelgenauen Layout, voller Responsivität auf allen Geräten und sauberen Hover- und Fokuszuständen für alle interaktiven Elemente.',
      'Außerdem habe ich das Projekt genutzt, um mit Framer Motion zu experimentieren und mein Verständnis von Animationen und Microinteractions zu vertiefen. Weiche Übergänge und dezente Bewegungen machen die Seite lebendiger.',
    ],
    image: {
      src: '/images/projects/TechBookPreview.jpg',
      alt: 'Startseite des Tech Book Club mit Überschrift und Foto einer Lesegruppe',
    },
    techIcons: ['html', 'css', 'javascript', 'separator', 'react'],
    techFilter: ['all', 'javascript', 'react'],
    kind: 'landing',
    effort: 'medium',
  },
  {
    siteUrl: 'https://denrisk.github.io/fm-notes/',
    codeUrl: 'https://github.com/DenRisk/fm-notes',
    title: 'Note-taking Web App',
    summary:
      'Notizen-App mit CRUD, Tags, Archiv, Suche und Theme-Einstellungen, optimiert für die Tastaturbedienung.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war eine funktionale, responsive Notizen-App nach einer vorgegebenen Gestaltung.',
      'Ich habe das Projekt genutzt, um gezielt CRUD-Funktionen zu üben, also Notizen anlegen, lesen, bearbeiten und löschen. Dazu kommen Archivierung, Tags, Suche und Theme-Anpassung.',
      'Der Fokus lag auf einer klaren, barrierefreien Oberfläche mit flüssiger Tastaturnavigation, responsiven Layouts und deutlichen Hover- und Fokuszuständen.',
    ],
    image: {
      src: '/images/projects/NoteTakingApp.jpg',
      alt: 'Notizen-App mit Tag-Liste, Notizliste und geöffneter Notiz',
    },
    techIcons: ['html', 'css', 'typescript', 'separator', 'react'],
    techFilter: ['all', 'typescript', 'react'],
    kind: 'app',
    effort: 'large',
    featured: true,
  },
  {
    siteUrl: 'https://denrisk.github.io/dessert-list-with-signals/',
    codeUrl: 'https://github.com/DenRisk/dessert-list-with-signals',
    title: 'Product List with Cart',
    summary: 'Interaktive Produktliste mit reaktivem Warenkorb, umgesetzt mit Angular Signals.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war eine interaktive Produktliste mit funktionierendem Warenkorb: Produkte hinzufügen und entfernen, Mengen anpassen, Bestellungen bestätigen und den Warenkorb zurücksetzen.',
      'Der Fokus lag darauf, den UI-Zustand reaktiv über mehrere Komponenten hinweg zu verwalten und eine klare, intuitive Bedienung zu schaffen.',
      'Außerdem habe ich mit dem Projekt die neueste Angular-Version und Signals ausprobiert und meine Fähigkeiten im effizienten State-Management und bei reaktiven Interaktionen ausgebaut.',
    ],
    image: {
      src: '/images/projects/ProductListWithCartPreview.jpg',
      alt: 'Dessert-Produktliste mit Warenkorb in Angular',
    },
    techIcons: ['html', 'css', 'typescript', 'separator', 'angular'],
    techFilter: ['all', 'typescript', 'angular'],
    kind: 'app',
    effort: 'medium',
    featured: true,
  },
  {
    siteUrl: 'https://denrisk.github.io/skilled/',
    codeUrl: 'https://github.com/DenRisk/skilled',
    title: 'Skilled',
    summary: 'Pixelgenaue, vollständig responsive Landingpage für eine E-Learning-Plattform.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war eine vollständig responsive Landingpage, die der vorgegebenen Gestaltung möglichst genau entspricht.',
      'Im Mittelpunkt standen ein pixelgenaues Layout, das sich nahtlos an verschiedene Bildschirmgrößen anpasst, und einheitliche Hover- und Fokuszustände für alle interaktiven Elemente.',
      'Dabei habe ich geübt, ein statisches Design in sauberen, semantischen Code zu übersetzen, und meinen Ansatz für responsive Layouts und Barrierefreiheit weiterentwickelt.',
    ],
    image: {
      src: '/images/projects/Skilled.jpg',
      alt: 'Startseite der E-Learning-Plattform Skilled',
    },
    techIcons: ['html', 'sass', 'typescript', 'separator', 'react'],
    techFilter: ['all', 'typescript', 'react', 'scss'],
    kind: 'landing',
    effort: 'small',
  },
  {
    siteUrl: 'https://denrisk.github.io/workit/',
    codeUrl: 'https://github.com/DenRisk/workit',
    title: 'Workit',
    summary: 'Responsive Landingpage, möglichst genau nach einer Figma-Vorlage umgesetzt.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge mit Fokus auf einer responsiven, visuell exakten Landingpage. Die Aufgabe war, die Vorgabe so genau wie möglich nachzubauen und auf allen Geräten eine gute Nutzererfahrung zu bieten.',
      'Wichtige Aspekte waren ein flexibles Layout, interaktive Hover-Zustände und sauberer, barrierefreier Code.',
      'Außerdem habe ich mit der Challenge meine CSS-Architektur verfeinert und meinen Workflow beim Umsetzen von Figma-Designs in funktionale, responsive Oberflächen verbessert.',
    ],
    image: { src: '/images/projects/Workit.jpg', alt: 'Startseite der Workit-Landingpage' },
    techIcons: ['html', 'sass', 'typescript', 'separator', 'react'],
    techFilter: ['all', 'typescript', 'react', 'scss'],
    kind: 'landing',
    effort: 'small',
  },
  {
    siteUrl: 'https://denrisk.github.io/fm-character-counter/',
    codeUrl: 'https://github.com/DenRisk/fm-character-counter',
    title: 'Character Counter',
    summary: 'Textanalyse mit Zeichenlimit, Lesezeit und Buchstabenhäufigkeit.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war ein responsiver, barrierefreier Zeichenzähler mit detaillierter Textanalyse, möglichst nah an der vorgegebenen Gestaltung.',
      'Die Anwendung zählt Zeichen, Wörter und Sätze, erlaubt eigene Zeichenlimits und zeigt Lesezeit und Buchstabenhäufigkeit. Dazu kommen Theme-Auswahl, Tastaturnavigation und klare Warnungen beim Überschreiten des Limits.',
      'Der Schwerpunkt lag auf präziser Textverarbeitung, besserer Barrierefreiheit und meinem Ansatz für responsives UI-Design und State-Management.',
    ],
    image: {
      src: '/images/projects/CharacterCounter.jpg',
      alt: 'Character Counter mit Texteingabe und Statistik',
    },
    techIcons: ['html', 'css', 'typescript', 'separator', 'angular'],
    techFilter: ['all', 'typescript', 'angular'],
    kind: 'app',
    effort: 'medium',
    featured: true,
  },
  {
    siteUrl: 'https://denrisk.github.io/fm-conference-ticket-generator/',
    codeUrl: 'https://github.com/DenRisk/fm-conference-ticket-generator',
    title: 'Conference Ticket Generator',
    summary: 'Formular mit Echtzeit-Validierung, das ein persönliches Konferenzticket erzeugt.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war ein interaktiver, barrierefreier Ticket-Generator für eine Konferenz, möglichst nah an der vorgegebenen Gestaltung.',
      'Nutzer füllen ein Formular mit ihren Angaben aus, erhalten Validierungs-Feedback in Echtzeit und bekommen nach dem Absenden ein persönliches Ticket.',
      'Der Schwerpunkt lag auf präziser Verarbeitung der Eingaben und meinem Ansatz für responsives UI-Design und State-Management.',
    ],
    image: {
      src: '/images/projects/ConferenceTicketGenerator.jpg',
      alt: 'Formular des Conference Ticket Generators',
    },
    techIcons: ['html', 'css', 'typescript', 'separator', 'react', 'tailwind'],
    techFilter: ['all', 'typescript', 'react', 'tailwind'],
    kind: 'app',
    effort: 'small',
  },
  {
    siteUrl: 'https://denrisk.github.io/fm-browser-extensions/',
    codeUrl: 'https://github.com/DenRisk/fm-browser-extensions',
    title: 'Browser Extensions Manager',
    summary:
      'Verwaltung von Browser-Erweiterungen mit Filter, Schaltern und Dark Mode, umgesetzt mit Angular Signals.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war eine Übersicht, in der man Browser-Erweiterungen aktivieren, deaktivieren und entfernen kann, möglichst nah an der vorgegebenen Gestaltung.',
      'Die Liste lässt sich nach aktiven und inaktiven Erweiterungen filtern. Ein Theme-Schalter wechselt zwischen hellem und dunklem Design.',
      'Den Zustand verwalte ich mit Angular Signals: Die gefilterte Liste ist ein computed Signal und aktualisiert sich automatisch, sobald sich eine Erweiterung oder der Filter ändert. Gestaltet ist die Oberfläche mit Tailwind CSS.',
    ],
    image: {
      src: '/images/projects/BrowserExtensions.jpg',
      alt: 'Browser Extensions Manager mit Filter und Karten für einzelne Erweiterungen',
    },
    techIcons: ['html', 'css', 'typescript', 'separator', 'angular', 'tailwind'],
    techFilter: ['all', 'typescript', 'angular', 'tailwind'],
    kind: 'app',
    effort: 'small',
  },
  {
    siteUrl: 'https://denrisk.github.io/fm-finance-app/',
    codeUrl: 'https://github.com/DenRisk/fm-finance-app',
    title: 'Personal Finance App',
    summary:
      'Finanz-Dashboard mit Transaktionen, Budgets, Spartöpfen und wiederkehrenden Rechnungen, umgesetzt mit Next.js.',
    description: [
      'Entstanden im Rahmen einer Frontend Mentor Challenge. Ziel war eine Finanz-App mit fünf Bereichen, möglichst nah an der vorgegebenen Gestaltung.',
      'Transaktionen lassen sich durchsuchen, sortieren, nach Kategorie filtern und seitenweise durchblättern. Budgets und Spartöpfe kann man anlegen, bearbeiten und löschen. In Spartöpfe lässt sich Geld einzahlen oder abheben, der Kontostand passt sich dabei an.',
      'Die Daten lade ich mit TanStack Query und halte sie in einem React Context. Änderungen bleiben im Browser gespeichert. Dialoge und Menüs sind per Tastatur bedienbar, das Layout funktioniert vom Smartphone bis zum Desktop.',
    ],
    image: {
      src: '/images/projects/FinanceApp.jpg',
      alt: 'Übersicht der Finanz-App mit Kontostand, Spartöpfen, Budget-Diagramm und Transaktionen',
    },
    techIcons: ['html', 'typescript', 'separator', 'react', 'nextjs', 'tailwind'],
    techFilter: ['all', 'typescript', 'react', 'tailwind'],
    kind: 'app',
    effort: 'large',
    featured: true,
  },
  {
    siteUrl: 'https://denrisk.github.io/MyPortfolio/',
    codeUrl: 'https://github.com/DenRisk/MyPortfolio',
    title: 'Mein 3D-Raum',
    summary: 'Ein eigener Raum als 3D-Modell, in Blender gebaut und im Browser frei drehbar.',
    description: [
      'Ein Freizeitprojekt: Ich habe in Blender einen eigenen Raum modelliert, mit Schreibtisch, Regal, Pflanzen und Konsolenecke.',
      'Licht und Schatten sind in Texturen gebacken. So sieht der Raum im Browser aus wie gerendert und läuft trotzdem flüssig.',
      'Dargestellt wird das Modell mit Three.js über React Three Fiber. Man kann den Raum drehen und heranzoomen, die Kamera rahmt ihn beim Laden automatisch ein.',
    ],
    image: {
      src: '/images/projects/Room.jpg',
      alt: '3D-Modell eines Zimmers mit Schreibtisch, Gaming-Stuhl, Regal und Fernseher',
    },
    techIcons: ['javascript', 'separator', 'react', 'threejs', 'blender'],
    techFilter: ['all', 'javascript', 'react'],
    kind: 'scene',
    effort: 'large',
  },
]

export const stations: Station[] = [
  {
    id: 'abitur',
    kind: 'education',
    short: 'Abitur',
    title: 'Allgemeine Hochschulreife',
    org: 'Börde-Berufskolleg des Kreises Soest',
    start: '2013-09',
    end: '2016-06',
    highlights: ['Schwerpunkt Erziehungswissenschaften'],
    skills: [],
  },
  {
    id: 'fruehpaedagogik',
    kind: 'education',
    short: 'Frühpädagogik',
    title: 'Frühpädagogik',
    org: 'Fachhochschule Südwestfalen',
    place: 'Soest',
    start: '2016-09',
    end: '2017-08',
    highlights: ['Zwei Semester, danach der Wechsel zur Computervisualistik'],
    skills: [],
  },
  {
    id: 'bachelor',
    kind: 'education',
    short: 'Bachelor',
    title: 'Bachelor Computervisualistik und Design',
    org: 'Hochschule Hamm-Lippstadt',
    start: '2017-09',
    end: '2021-08',
    grade: '1,4',
    highlights: [
      'Benutzeroberflächen gestalten, erste Websites, CAD, Augmented und Virtual Reality',
    ],
    skills: ['ux'],
  },
  {
    id: 'praxissemester',
    kind: 'internship',
    short: 'Praxissemester',
    title: 'Praxissemester',
    org: 'adesso SE',
    place: 'Dortmund',
    months: 4,
    highlights: ['Während des Studiums'],
    skills: [],
  },
  {
    id: 'sybit',
    kind: 'work',
    short: 'Sybit',
    title: 'Frontend-Entwickler / Web Developer',
    org: 'Sybit GmbH',
    place: 'Bielefeld',
    start: '2021-09',
    end: '2026-05',
    highlights: [
      'Entwicklung und Umsetzung benutzerfreundlicher, responsiver Weboberflächen für B2B-Shops mit Angular',
      'Optimierung von Performance, Ladezeiten und SEO',
    ],
    skills: ['angular', 'typescript', 'sass', 'composable-storefront', 'seo', 'ux', 'figma'],
  },
  {
    id: 'swcode',
    kind: 'work',
    short: 'SWCode',
    title: 'Frontend-Entwickler / Web Developer',
    org: 'SWCode',
    place: 'Soest',
    start: '2026-06',
    end: 'present',
    highlights: [
      'Entwicklung einer webbasierten Smart-City-Anwendung für mobile Endgeräte mit Angular und Capacitor (iOS, Android, Web)',
      'Umsetzung und Weiterentwicklung von Designs',
      'KI-gestützte Entwicklung mit Claude Code',
    ],
    skills: ['angular', 'claude-code'],
  },
]

export const skills: Skill[] = [
  { id: 'angular', label: 'Angular', layer: 'code' },
  { id: 'typescript', label: 'TypeScript', layer: 'code' },
  { id: 'rxjs', label: 'RxJS', layer: 'code' },
  { id: 'react', label: 'React', layer: 'code' },
  { id: 'nextjs', label: 'Next.js', layer: 'code' },
  { id: 'tailwind', label: 'Tailwind CSS', layer: 'code' },
  { id: 'html', label: 'HTML', layer: 'code' },
  { id: 'css', label: 'CSS', layer: 'code' },
  { id: 'sass', label: 'Sass / SCSS', layer: 'code' },
  { id: 'javascript', label: 'JavaScript', layer: 'code' },
  { id: 'threejs', label: 'Three.js', layer: 'code' },
  { id: 'composable-storefront', label: 'Composable Storefront', layer: 'code' },
  { id: 'ux', label: 'UX/UI Design', layer: 'design' },
  { id: 'figma', label: 'Figma', layer: 'design' },
  { id: 'git', label: 'Git', layer: 'workflow' },
  { id: 'claude-code', label: 'Claude Code', layer: 'workflow' },
  { id: 'responsive', label: 'Responsive Design', layer: 'practice' },
  { id: 'performance', label: 'Performance', layer: 'practice' },
  { id: 'seo', label: 'SEO', layer: 'practice' },
  { id: 'accessibility', label: 'Barrierefreiheit', layer: 'practice' },
  { id: 'state-management', label: 'State-Management', layer: 'practice' },
  { id: 'blender', label: 'Blender', layer: 'workflow' },
]

export const contact: Contact = {
  email: 'Denis.R.95@hotmail.de',
  social: [
    { id: 'github', label: 'GitHub', url: 'https://github.com/DenRisk' },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/denis-niklas-risken-692b84214',
    },
  ],
  /** Web copy of the CV without the phone number (the original stays offline). */
  cvUrl: '/lebenslauf-denis-risken.pdf',
}

export const legalInformationNav = {
  items: [
    { title: 'Impressum', url: '/impressum' },
    { title: 'Datenschutz', url: '/dataprotection' },
  ],
}

export const mainNav = [
  { id: 'start', label: 'Home' },
  { id: 'ueber-mich', label: 'Über mich' },
  { id: 'projekte', label: 'Projekte' },
  { id: 'werdegang', label: 'Werdegang' },
  { id: 'kontakt', label: 'Kontakt' },
] as const
