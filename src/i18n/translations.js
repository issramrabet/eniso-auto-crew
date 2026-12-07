// All interface text lives here, in English and French.
//
//   • Add a string:   put the same key in BOTH `en` and `fr`.
//   • Use it:         const { t } = useLang();   →   t('nav.projects')
//   • With a number:  t('divisions.count.other', { n: 3 })   (replaces {n})
//
// Content that belongs to a data file (projects, board roles, news, FAQ…)
// is translated inside that file, as { en: '…', fr: '…' }.

export const translations = {
  en: {
    'meta.description':
      'ENISo AUTO-Crew — student technical club bridging automotive engineering theory and practice.',

    // Navigation
    'nav.skip': 'Skip to content',
    'nav.club': 'The Club',
    'nav.projects': 'Projects',
    'nav.board': 'The Board',
    'nav.news': 'News',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.join': 'Join The Grid',
    'nav.menu': 'Toggle menu',
    'nav.main': 'Main navigation',
    'lang.label': 'Language',
    'theme.toLight': 'Switch to light mode',
    'theme.toDark': 'Switch to dark mode',

    // Hero
    'hero.join': 'Join The Grid',
    'hero.projects': 'Explore Projects',
    'hero.scroll': 'Scroll',

    // About
    'about.title': 'ENISo AUTO-crew : Engineered for the Apex.',
    'about.text':
      'Founded in 2026, ENISo AUTO-Crew is a student technical club that bridges automotive engineering theory and practice. It develops members’ technical skills through training and workshops while pursuing a long-term automotive project for future generations.',
    'about.mission': 'Our mission',
    'about.missionText': 'Turn classroom theory into vehicles that run.',
    'about.method': 'Our method',
    'about.methodText': 'Mini-projects for juniors, prototypes for the whole crew.',
    'about.community': 'Our community',
    'about.communityText': 'Workshops, talks and competitions open to everyone.',
    'about.link': 'Meet the board behind it',
    'about.photoAlt': 'The ENISo AUTO-Crew team standing with arms crossed in a parking garage',

    // Hosted at ENISo
    'eniso.title': 'Hosted at ENISo',
    'eniso.text':
      'ENISo AUTO-Crew operates out of the National School of Engineers of Sousse, drawing on its labs, workshops, and engineering community to turn coursework into hands-on, road-tested projects. Located in the Sousse Technopole, this prestigious Tunisian institution provides a thriving ecosystem for innovation. It equips students with advanced skills in mechatronics, industrial electronics, and applied computer science.',

    // Divisions
    'divisions.title': 'Pick your division',
    'divisions.lead': 'You don’t need experience. Choose the field that excites you and start building.',
    'divisions.count.one': '{n} project',
    'divisions.count.other': '{n} projects',
    'divisions.see': 'See projects',

    // Projects
    'projects.title': 'Our projects',
    'projects.lead': 'Every junior member takes on a mini-project. These are the ones on the table this year.',
    'projects.filter': 'Filter projects by division',
    'projects.all': 'All',
    'projects.open': 'Open project',
    'projects.close': 'Close',
    'projects.soon': 'Demo coming soon',
    'projects.demo': 'Demo video',
    'projects.ctaTitle': 'Got a project idea?',
    'projects.ctaText': 'Bring it to the crew. We’ll help you build it.',

    // Board
    'board.title': 'Meet the board',
    'board.lead': 'Eleven members, one build sheet.',
    'board.ctaTitle': 'Want a seat on the grid?',
    'board.ctaText': 'Every ENISo student can apply.',

    // News
    'news.title': 'News and events',
    'news.lead': 'Talks, workshops and updates from the club.',
    'news.followTitle': 'Don’t miss the next one',
    'news.followText': 'Talks and workshops are announced on our Instagram and Facebook pages.',
    'news.followInstagram': 'Follow on Instagram',
    'news.followFacebook': 'Follow on Facebook',

    // Achievements
    'achievements.title': 'Competitions and achievements',
    'achievements.lead': 'Podiums, awards and the events the crew has entered.',

    // FAQ
    'faq.title': 'Questions',
    'faq.lead': 'The short answers to what new members ask first.',
    'faq.more': 'Something else?',
    'faq.contact': 'Write to us',

    // Join
    'join.title': 'Take a seat on the grid',
    'join.text': 'Four quick fields and you’re on the grid. Pick the divisions that catch your eye. You can always change your mind.',
    'join.firstName': 'First name',
    'join.lastName': 'Last name',
    'join.email': 'Email address',
    'join.filiere': 'Filière (e.g. Génie Mécanique)',
    'join.divisions': 'Divisions you’re curious about',
    'join.message': 'Why do you want to join? (optional)',
    'join.submit': 'Join the Crew',
    'join.sending': 'Submitting…',
    'join.sent': '✓ You’re in!',
    'join.invalid': 'Fill in all required fields to continue.',
    'join.badEmail': 'Enter a valid email address.',
    'join.error': 'Something went wrong. Check your connection and try again.',
    'join.configError': 'Form isn’t connected yet — set FORM_ENDPOINT in Join.jsx (see the comment at the top).',
    'join.ok': 'Welcome aboard — check your inbox soon.',

    // Contact
    'contact.titleA': 'Find',
    'contact.titleB': 'us on',
    'contact.blurb':
      'Curious about the club, a partnership, or joining a team? Reach out — we reply from the paddock, not a call center.',
    'contact.location': 'Sousse, Tunisia',

    // Reveal
    'reveal.title': 'Build. Innovate. Accelerate.',
    'reveal.subtitle': 'Get close. See what we’re building.',
    'reveal.emblemAlt': 'ENISo AUTO-Crew emblem',
    'reveal.carAlt': 'Covered car, ready to be unveiled',

    // Footer
    'footer.eniso': 'ENISo',
    'footer.legal': '© {year} ENISo AUTO-Crew. All rights reserved. Built by the crew, for the crew.',
    'footer.address': 'ENISo, Sousse Technopole, Tunisia',
  },

  fr: {
    'meta.description':
      'ENISo AUTO-Crew — club technique étudiant qui relie la théorie de l’ingénierie automobile à la pratique.',

    // Navigation
    'nav.skip': 'Aller au contenu',
    'nav.club': 'Le club',
    'nav.projects': 'Projets',
    'nav.board': 'Le bureau',
    'nav.news': 'Actualités',
    'nav.faq': 'FAQ',
    'nav.contact': 'Contact',
    'nav.join': 'Rejoindre l’équipe',
    'nav.menu': 'Ouvrir ou fermer le menu',
    'nav.main': 'Navigation principale',
    'lang.label': 'Langue',
    'theme.toLight': 'Passer en mode clair',
    'theme.toDark': 'Passer en mode sombre',

    // Hero
    'hero.join': 'Rejoindre l’équipe',
    'hero.projects': 'Découvrir nos projets',
    'hero.scroll': 'Défiler',

    // About
    'about.title': 'ENISo AUTO-Crew : conçus pour l’excellence.',
    'about.text':
      'Fondé en 2026, ENISo AUTO-Crew est un club technique étudiant qui relie la théorie de l’ingénierie automobile à la pratique. Il développe les compétences techniques de ses membres grâce à des formations et des ateliers, tout en menant un projet automobile à long terme pour les générations futures.',
    'about.mission': 'Notre mission',
    'about.missionText': 'Transformer la théorie en véhicules qui roulent.',
    'about.method': 'Notre méthode',
    'about.methodText': 'Des mini-projets pour les juniors, des prototypes pour toute l’équipe.',
    'about.community': 'Notre communauté',
    'about.communityText': 'Ateliers, conférences et compétitions ouverts à tous.',
    'about.link': 'Rencontrer le bureau',
    'about.photoAlt': 'L’équipe d’ENISo AUTO-Crew, bras croisés, dans un parking',

    // Hosted at ENISo
    'eniso.title': 'Hébergés à l’ENISo',
    'eniso.text':
      'ENISo AUTO-Crew est basé à l’École Nationale d’Ingénieurs de Sousse et s’appuie sur ses laboratoires, ses ateliers et sa communauté d’ingénieurs pour transformer les cours en projets concrets, testés sur le terrain. Situé au Technopôle de Sousse, ce prestigieux établissement tunisien offre un écosystème dynamique pour l’innovation. Il forme les étudiants à des compétences avancées en mécatronique, en électronique industrielle et en informatique appliquée.',

    // Divisions
    'divisions.title': 'Choisissez votre pôle',
    'divisions.lead': 'Aucune expérience requise. Choisissez le domaine qui vous passionne et lancez-vous.',
    'divisions.count.one': '{n} projet',
    'divisions.count.other': '{n} projets',
    'divisions.see': 'Voir les projets',

    // Projects
    'projects.title': 'Nos projets',
    'projects.lead': 'Chaque nouveau membre réalise un mini-projet. Voici ceux de cette année.',
    'projects.filter': 'Filtrer les projets par pôle',
    'projects.all': 'Tous',
    'projects.open': 'Ouvrir le projet',
    'projects.close': 'Fermer',
    'projects.soon': 'Démo bientôt disponible',
    'projects.demo': 'Vidéo de démonstration',
    'projects.ctaTitle': 'Une idée de projet ?',
    'projects.ctaText': 'Apportez-la à l’équipe. On vous aide à la construire.',

    // Board
    'board.title': 'Rencontrez le bureau',
    'board.lead': 'Onze membres, une seule feuille de route.',
    'board.ctaTitle': 'Une place sur la grille ?',
    'board.ctaText': 'Tout étudiant de l’ENISo peut candidater.',

    // News
    'news.title': 'Actualités et événements',
    'news.lead': 'Conférences, ateliers et nouvelles du club.',
    'news.followTitle': 'Ne ratez pas la prochaine',
    'news.followText': 'Nos conférences et ateliers sont annoncés sur nos pages Instagram et Facebook.',
    'news.followInstagram': 'Suivre sur Instagram',
    'news.followFacebook': 'Suivre sur Facebook',

    // Achievements
    'achievements.title': 'Compétitions et réalisations',
    'achievements.lead': 'Podiums, récompenses et événements auxquels l’équipe a participé.',

    // FAQ
    'faq.title': 'Questions fréquentes',
    'faq.lead': 'Les réponses courtes aux premières questions des nouveaux membres.',
    'faq.more': 'Une autre question ?',
    'faq.contact': 'Écrivez-nous',

    // Join
    'join.title': 'Prenez place sur la grille',
    'join.text': 'Quatre champs et vous êtes sur la grille. Choisissez les pôles qui vous attirent, vous pourrez toujours changer d’avis.',
    'join.firstName': 'Prénom',
    'join.lastName': 'Nom',
    'join.email': 'Adresse e-mail',
    'join.filiere': 'Filière (ex. Génie Mécanique)',
    'join.divisions': 'Pôles qui vous intéressent',
    'join.message': 'Pourquoi voulez-vous nous rejoindre ? (facultatif)',
    'join.submit': 'Rejoindre l’équipe',
    'join.sending': 'Envoi…',
    'join.sent': '✓ C’est envoyé !',
    'join.invalid': 'Remplissez tous les champs obligatoires pour continuer.',
    'join.badEmail': 'Saisissez une adresse e-mail valide.',
    'join.error': 'Une erreur est survenue. Vérifiez votre connexion et réessayez.',
    'join.configError': 'Le formulaire n’est pas encore connecté — définissez FORM_ENDPOINT dans Join.jsx (voir le commentaire en haut).',
    'join.ok': 'Bienvenue à bord ! Surveillez bientôt votre boîte mail.',

    // Contact
    'contact.titleA': 'Retrouvez-nous',
    'contact.titleB': 'sur',
    'contact.blurb':
      'Une question sur le club, un partenariat ou l’envie de rejoindre une équipe ? Écrivez-nous : nous répondons depuis le paddock, pas depuis un centre d’appels.',
    'contact.location': 'Sousse, Tunisie',

    // Reveal
    'reveal.title': 'Construire. Innover. Accélérer.',
    'reveal.subtitle': 'Approchez-vous. Découvrez ce que nous construisons.',
    'reveal.emblemAlt': 'Emblème d’ENISo AUTO-Crew',
    'reveal.carAlt': 'Voiture sous housse, prête à être dévoilée',

    // Footer
    'footer.eniso': 'ENISo',
    'footer.legal': '© {year} ENISo AUTO-Crew. Tous droits réservés. Conçu par l’équipe, pour l’équipe.',
    'footer.address': 'ENISo, Technopôle de Sousse, Tunisie',
  },
}
