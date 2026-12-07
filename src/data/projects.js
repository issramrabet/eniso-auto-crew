// ─────────────────────────────────────────────────────────────────────────────
//  PROJECTS
//
//  To add a picture or video demo to a project, drop files in its folder:
//
//      src/assets/projects/<slug>/cover.jpg     ← picture shown on the card
//      src/assets/projects/<slug>/demo.mp4      ← video shown when the card is opened
//
//  That's it — the site finds them automatically (no code to edit).
//  Accepted: cover.jpg / .png / .webp   and   demo.mp4 / .webm
//  See src/assets/projects/README.md for details.
//
//  Optional extras per project:
//    youtube: 'VIDEO_ID'        → embeds a YouTube video instead of a local file
//    details: { en, fr }        → longer text shown in the popup (defaults to `summary`)
// ─────────────────────────────────────────────────────────────────────────────

export const projects = [
  {
    slug: 'smart-vehicle-dashboard',
    division: 'software',
    title: { en: 'Smart Vehicle Dashboard', fr: 'Tableau de bord intelligent' },
    // TODO: check this description and add the tools you used.
    summary: {
      en: 'A digital instrument cluster that shows speed and vehicle status on a live display.',
      fr: 'Un tableau de bord numérique qui affiche la vitesse et l’état du véhicule en temps réel.',
    },
    tools: [],
  },
  {
    slug: 'traffic-sign-detection',
    division: 'software',
    title: { en: 'Traffic Sign Detection', fr: 'Détection de panneaux routiers' },
    summary: {
      en: 'Real-time sign detection with class and confidence on a live camera feed.',
      fr: 'Détection de panneaux en temps réel avec classe et confiance sur le flux caméra.',
    },
    tools: ['Python', 'YOLO'],
  },
  {
    slug: 'micromouse-robot',
    division: 'embedded',
    title: { en: 'Micromouse Robot', fr: 'Robot Micromouse' },
    summary: {
      en: 'A small robot that explores a maze on its own using ultrasonic sensors.',
      fr: 'Un petit robot qui explore un labyrinthe seul grâce à des capteurs ultrasons.',
    },
    tools: ['ESP32'],
  },
  {
    slug: 'smart-wiper-controller',
    division: 'embedded',
    title: { en: 'Smart Wiper Controller', fr: 'Contrôleur d’essuie-glaces intelligent' },
    summary: {
      en: 'Two boards talk over a LIN bus to run wipers in manual and rain-sensing modes.',
      fr: 'Deux cartes dialoguent sur un bus LIN pour piloter les essuie-glaces en mode manuel ou automatique.',
    },
    tools: ['Arduino', 'LIN'],
  },
  {
    slug: 'cad-fundamentals',
    division: 'mechanical',
    title: { en: 'CAD Fundamentals', fr: 'Fondamentaux de la CAO' },
    // TODO: check this description and add the tools you used.
    summary: {
      en: 'The first steps in 3D design: sketches, parts and assemblies, the base every mechanical project builds on.',
      fr: 'Les premiers pas en conception 3D : esquisses, pièces et assemblages, la base de tout projet mécanique.',
    },
    tools: [],
  },
  {
    slug: 'open-differential-gear-model',
    division: 'mechanical',
    title: { en: 'Open Differential Gear Model', fr: 'Modèle de différentiel ouvert' },
    summary: {
      en: 'A full bevel-gear differential with a motion study of the inside-wheel effect.',
      fr: 'Un différentiel à engrenages coniques complet, avec étude du mouvement en virage.',
    },
    tools: ['SolidWorks'],
  },
  {
    slug: 'quarter-car-ride-model',
    division: 'simulation',
    title: { en: 'Quarter-Car Ride Model', fr: 'Modèle de suspension quart de véhicule' },
    summary: {
      en: 'Simulates a car over a bump to balance comfort and road holding.',
      fr: 'Simule le passage d’un dos d’âne pour équilibrer confort et tenue de route.',
    },
    tools: ['MATLAB', 'Simulink'],
  },
  {
    slug: 'battery-management-system',
    division: 'embedded',
    title: { en: 'Battery Management System', fr: 'Système de gestion de batterie' },
    summary: {
      en: 'Reads battery voltage, current and temperature and broadcasts them on a CAN bus.',
      fr: 'Lit la tension, le courant et la température de la batterie et les diffuse sur un bus CAN.',
    },
    tools: ['ESP32', 'CAN'],
  },
]
