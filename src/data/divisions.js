// The four technical divisions (from the club-site). `id` is used by projects.js.
export const divisions = [
  {
    id: 'embedded',
    short: { en: 'Embedded', fr: 'Embarqué' },
    name: { en: 'Embedded and electronics', fr: 'Embarqué et électronique' },
    desc: {
      en: 'Microcontrollers, CAN and LIN buses, sensors and battery systems.',
      fr: 'Microcontrôleurs, bus CAN et LIN, capteurs et batteries.',
    },
  },
  {
    id: 'mechanical',
    short: { en: 'Mechanical', fr: 'Mécanique' },
    name: { en: 'Mechanical design', fr: 'Conception mécanique' },
    desc: {
      en: 'CAD, assemblies, gears and finite-element studies.',
      fr: 'CAO, assemblages, engrenages et calcul par éléments finis.',
    },
  },
  {
    id: 'simulation',
    short: { en: 'Simulation', fr: 'Simulation' },
    name: { en: 'Simulation and modelling', fr: 'Simulation et modélisation' },
    desc: {
      en: 'Vehicle dynamics and ride models in MATLAB and Simulink.',
      fr: 'Dynamique du véhicule et modèles de suspension avec MATLAB et Simulink.',
    },
  },
  {
    id: 'software',
    short: { en: 'Software & AI', fr: 'Logiciel & IA' },
    name: { en: 'Software, AI and web', fr: 'Logiciel, IA et web' },
    desc: {
      en: 'Computer vision, dashboards and the club’s web platform.',
      fr: 'Vision par ordinateur, tableaux de bord et plateforme web du club.',
    },
  },
]
