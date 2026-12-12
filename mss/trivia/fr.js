// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Sports Trivia — mss/sports-trivia/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Culture Sportive',
  reflectionTitle: 'RÉFLEXION CULTURE SPORTIVE',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏆 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions de culture sportive sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Culture Sportive ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Culture Sportive →',
    refCalloutSub: "L'essentiel des 5 axes (stades, records, surnoms/maillots, règles insolites et trophées) avant de commencer.",
    clickToOpen: 'OUVRIR',
    startRunPrefix: 'DÉMARRER LA MANCHE',
    questionsLabel: '12 QUESTIONS',
    timerOpts: {
      20: { label: '20s', sub: 'Très confiant' },
      40: { label: '40s', sub: 'Assez confiant' },
      60: { label: '60s', sub: 'En progression' }
    },
    powerupsTitle: '⚡ Bonus Tactiques de Départ (1 de chaque)',
    powerupsRefill: '+1 Bonus aléatoire tous les 5 bonnes réponses !',
    runLabel: 'Manche',
    nextBtn: 'Suivant →',
    taptwoHelper: 'Sélectionne DEUX réponses — validation automatique au 2e clic !',
    coachTipPrefix: 'Conseil du Coach :',
    spotOn: 'Bien joué !',
    redeemed: 'Rattrapé !',
    timesUp: 'Temps écoulé !',
    missedIt: 'Raté !',
    readyRun2Title: 'Manche 1 terminée — Fais la Manche 2 pour finir !',
    readyRun2Text: "Tu dois terminer 2 manches pour compléter l'activité et débloquer ta Fiche Capture d'Écran pour ton journal itslearning.",
    startRun2Btn: 'Démarrer la Manche 2 →',
    openDiaryBtn: "📸 DERNIÈRE ÉTAPE : Complète 5 encadrés → Obtiens ta Capture d'Écran (itslearning)",
    playAgainBtn: '🔄 Jouer une autre manche',
    sidelineScoutBtn: '👀 Observation 20s',
    reviewPlaybookBtn: '📖 Revoir le Guide Rapide',
    challengeBuddyBtn: '🔗 Défier un camarade',
    changeLensBtn: "Changer d'axe / chrono",
    namePlaceholder: 'Ton Prénom et Nom (ex. Alex M.)',
    diaryHeader: "🏆 Culture Sportive — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Géographie) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La friction sur la glace au curling et le miroir solaire se relient aux Sciences, les villes hôtes et stades à la Géographie, et les scores 300/147/180 aux Maths...",
    requiredBadge: 'Obligatoire',
    doneBadge: '✓ Fait',
    closeBtn: 'Fermer',
    r1KnewTitle: '✅ Lors de ma première manche, je savais déjà que...',
    r1LearnedTitle: "💡 Lors de ma première manche, j'ai appris que...",
    r2KnewTitle: '🔄 Puis lors de ma deuxième manche, je savais que...',
    r2LearnedTitle: "🎯 Et lors de ma deuxième manche, j'ai appris que...",
    extraRunsPrefix: "🚀 J'ai ensuite fait",
    extraRunsMid: "manche(s) supplémentaire(s), et j'ai aussi appris que..."
  },

  // 2. Lens Labels
  topics: {
    all: 'Tous les 5 axes (60 Qs)',
    venues_cities: '1. Lieux Mythiques & Villes Hôtes (12)',
    records_numbers: '2. Records du Monde & Grands Chiffres (12)',
    athletes_jerseys: '3. Athlètes, Surnoms & Maillots (12)',
    quirky_rules: '4. Règles Insolites & Expressions (12)',
    trophies_traditions: '5. Trophées, Traditions & Sport Mondial (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🏆', title: 'Créateur de Surnom', prompt: "Observe la classe en action pendant 20 secondes : imagine un surnom sportif positif (comme « Le Maestro » ou « La Pulga ») pour un camarade !" },
    { emoji: '⏱️', title: 'Défi Pit-Stop 1,80 s', prompt: "Compte doucement « 1... 2 ! » dans ta tête : l'équipe McLaren de F1 a changé QUATRE pneus plus vite que ton décompte !" },
    { emoji: '🌍', title: 'Stade de Rêve', prompt: "Imagine-toi jouer dans un lieu mythique de ce quiz (Wimbledon, Camp Nou, Letzigrund ou Monaco) : quel sport choisirais-tu ?" },
    { emoji: '🤝', title: 'Esprit Schwingen', prompt: "Observe le cours pendant 20 secondes : repère UN beau geste de fair-play, comme en lutte suisse où le vainqueur essuie la sciure du dos de son adversaire !" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Iconic Venues & Host Cities -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏟️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Stades &amp; Villes</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Lieux Mythiques &amp; Villes Hôtes</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Lieux Célèbres :</strong> <strong>Wimbledon</strong> (gazon à Londres), <strong>Roland-Garros</strong> (terre battue à Paris), <strong>Camp Nou</strong> (Barcelone, plus grand stade d'Europe), <strong>Maracanã</strong> (Rio), <strong>St. Andrews</strong> (Écosse, berceau du golf), <strong>Letzigrund</strong> (Zurich), <strong>Madison Square Garden</strong> (NYC) et les rues de Monaco en F1.</li>
        <li>• <strong>Villes Hôtes :</strong> <strong>Pékin</strong> (1re ville JO d'été + hiver : 2008 &amp; 2022), <strong>USA/Canada/Mexique</strong> (Mondial 2026 à 48), <strong>Los Angeles 2028</strong> et <strong>Brisbane 2032</strong>.</li>
      </ul>
    </div>

    <!-- 2. World Records & Wild Numbers -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Chiffres Fous</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Records du Monde &amp; Grands Chiffres</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Records :</strong> Pit stop F1 le plus rapide = <strong>1,80 s</strong> (McLaren, 2023) ; plus long match de tennis = <strong>11 h 05</strong> (Isner–Mahut, 70–68) ; <strong>Mondo Duplantis</strong> = <strong>6,31 m</strong> à la perche (2026) ; <strong>Michael Phelps</strong> = 28 médailles JO (23 or) ; <strong>Wilt Chamberlain</strong> = 100 pts NBA ; <strong>Kelvin Kiptum</strong> = 2 h 00 min 35 s au marathon.</li>
        <li>• <strong>Repères :</strong> Bowling parfait = <strong>300</strong> ; Snooker max = <strong>147</strong> ; Fléchettes max = <strong>180</strong> ; Panier basket = <strong>3,05 m</strong> ; Penalty = <strong>11 m</strong> ; Marathon = <strong>42,195 km</strong> ; Tour de France = <strong>21 étapes</strong>.</li>
      </ul>
    </div>

    <!-- 3. Athletes, Nicknames & Jerseys -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">👕</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Légendes &amp; Couleurs</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Athlètes, Surnoms &amp; Maillots</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Maillots Mythiques :</strong> Tour de France <strong>Jaune</strong> (leader), <strong>à Pois</strong> (grimpeur), <strong>Vert</strong> (points/sprint), <strong>Blanc</strong> (meilleur jeune) ; <strong>Arc-en-Ciel UCI</strong> (Champion du Monde) ; Giro <strong>Rose (Maglia Rosa)</strong> ; Masters <strong>Veste Verte</strong>.</li>
        <li>• <strong>Légendes &amp; Surnoms :</strong> <strong>Michael Jordan</strong> (n° 23 « Air Jordan »), <strong>Wayne Gretzky</strong> (n° 99 « The Great One »), <strong>Lionel Messi</strong> (« La Pulga » = La Puce), <strong>Kobe Bryant</strong> (« Black Mamba »), <strong>Shohei Ohtani</strong> (50–50 MLB) et <strong>Léon Marchand</strong> (4 ors individuels à Paris 2024).</li>
      </ul>
    </div>

    <!-- 4. Quirky Rules & Weird Sport Terms -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🤪</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Insolite &amp; Jargon</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Règles Insolites &amp; Expressions</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Jargon &amp; Points :</strong> Bowling 3 strikes = <strong>Turkey</strong> ; Golf −1/−2/−3 = <strong>Birdie / Eagle / Albatros</strong> ; Cricket 0 = <strong>Duck</strong> (1re balle = <strong>Golden Duck</strong>) ; Essai Rugby = <strong>5 pts</strong> (pas de passe en avant) ; Touchdown NFL = <strong>6 pts</strong>.</li>
        <li>• <strong>Drapeaux, Glace &amp; Hybrides :</strong> F1 <strong>Damier</strong> (arrivée), <strong>Bleu</strong> (laisser passer un leader), <strong>Jaune</strong> (danger). Curling <strong>Maison &amp; Bouton</strong> (granit écossais de 20 kg ; balayer crée un film d'eau). Vrais hybrides : <strong>Chessboxing</strong>, <strong>Sepak Takraw</strong> &amp; <strong>Bossaball</strong> !</li>
      </ul>
    </div>

    <!-- 5. Trophies, Traditions & Global Sport -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏆</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Coupes &amp; Rituels</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Trophées, Traditions &amp; Sport Mondial</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Trophées &amp; Rituels :</strong> <strong>Coupe Stanley</strong> (noms gravés + 1 jour chacun) ; <strong>The Ashes</strong> (urne de ~10,5 cm) ; <strong>Ryder Cup</strong> (golf) &amp; <strong>Coupe Davis</strong> (tennis) ; Wimbledon en blanc &amp; fraises ; <strong>Haka</strong> des All Blacks ; <strong>Schwingen</strong> suisse (sciure &amp; taureau primé !).</li>
        <li>• <strong>Anecdotes :</strong> « Hat-trick » vient du <strong>Cricket (1858)</strong> ; les médailles d'or JO sont surtout en <strong>argent plaqué d'au moins 6 g d'or</strong> ; flamme allumée au soleil par miroir parabolique ; 4 nages individuel = <strong>Papillon → Dos → Brasse → Crawl</strong> (Relais commence par le Dos !).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    vc01: {
      badge: 'Lieu Mythique Tennis',
      prompt: 'Dans quelle ville se déroule WIMBLEDON — le plus célèbre tournoi de tennis sur gazon au monde — chaque été ?',
      options: ['Londres, Angleterre', 'Paris, France', 'New York, États-Unis', 'Melbourne, Australie'],
      tip: 'Wimbledon se joue sur les courts en gazon du All England Club, au sud-ouest de Londres !',
      takeaway: 'Wimbledon se déroule sur gazon à Londres, en Angleterre, chaque été'
    },
    vc02: {
      badge: 'Stades Célèbres',
      prompt: 'Quel stade légendaire situé à BARCELONE, en Espagne, est le plus grand stade de football d\'Europe ?',
      options: ['Le Camp Nou', 'Wembley Stadium', 'Old Trafford', 'San Siro'],
      tip: 'Le Camp Nou du FC Barcelone est le plus grand stade d\'Europe avec plus de 100 000 places !',
      takeaway: 'le Camp Nou à Barcelone est le plus grand stade de football d\'Europe'
    },
    vc03: {
      badge: 'Prochains JO',
      prompt: 'Quelle ville américaine accueillera les JEUX OLYMPIQUES D\'ÉTÉ 2028 (pour la troisième fois de son histoire) ?',
      options: ['Los Angeles, États-Unis', 'Chicago, États-Unis', 'Miami, États-Unis', 'Seattle, États-Unis'],
      tip: 'Après 1932 et 1984, Los Angeles accueillera les JO d\'été 2028 (avant Brisbane, Australie, en 2032) !',
      takeaway: 'Los Angeles accueillera les Jeux Olympiques d\'été 2028, suivie de Brisbane en 2032'
    },
    vc04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le célèbre GRAND PRIX DE MONACO (Formule 1) se court-il sur des RUES URBAINES étroites au bord du port plutôt que sur un circuit permanent ?',
      options: ['Oui — sur des rues urbaines', 'Non — sur un grand circuit ovale'],
      tip: 'Les F1 frôlent les rails à travers les rues étroites, le tunnel et le port de Monaco !',
      takeaway: 'le Grand Prix de Monaco de Formule 1 se court sur un circuit urbain étroit au bord du port'
    },
    vc05: {
      badge: 'Arrivée Cyclisme',
      prompt: 'Sur quelle célèbre avenue parisienne le TOUR DE FRANCE se termine-t-il traditionnellement (hors exception olympique 2024 à Nice) ?',
      options: ['Les Champs-Élysées', 'La Cinquième Avenue', 'Oxford Street', 'La Rue du Rhône'],
      tip: 'Le peloton boucle plusieurs tours sur les pavés des Champs-Élysées face à l\'Arc de Triomphe !',
      takeaway: 'le Tour de France s\'achève traditionnellement sur les Champs-Élysées à Paris'
    },
    vc06: {
      badge: 'Stades Suisses',
      prompt: 'En Suisse, quel célèbre stade de ZURICH accueille chaque été le prestigieux meeting d\'athlétisme « Weltklasse Zürich » (Diamond League) ?',
      options: ['Le stade du Letzigrund', 'Wembley Stadium', 'Le Maracanã', 'Le Madison Square Garden'],
      tip: 'Le Letzigrund de Zurich est l\'un des temples mondiaux de l\'athlétisme !',
      takeaway: 'le stade du Letzigrund à Zurich accueille chaque année le célèbre meeting d\'athlétisme Weltklasse'
    },
    vc07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX lieux sportifs mythiques correctement associés à leur sport.',
      options: ['Roland-Garros (Paris) — Tennis sur terre battue', 'Madison Square Garden (New York) — Basketball & Hockey sur glace', 'Wembley Stadium (Londres) — Ski alpin', 'St. Andrews (Écosse) — Patinage sur glace'],
      tip: 'Roland-Garros est le temple de la terre battue, le Madison Square Garden accueille Knicks & Rangers, et St. Andrews est le berceau du golf !',
      takeaway: 'Roland-Garros est célèbre pour le tennis sur terre battue et le Madison Square Garden pour le basket et le hockey'
    },
    vc08: {
      badge: 'Berceau du Golf',
      prompt: 'Quelle ville côtière historique d\'ÉCOSSE est connue dans le monde entier comme le « berceau du golf » (avec son célèbre Old Course) ?',
      options: ['St. Andrews', 'Édimbourg', 'Inverness', 'Aberdeen'],
      tip: 'On joue au golf sur les links balayés par le vent de St. Andrews en Écosse depuis plus de 600 ans !',
      takeaway: 'St. Andrews en Écosse est mondialement connue comme le berceau du golf'
    },
    vc09: {
      badge: 'Double Ville Hôte',
      prompt: 'Quelle ville est devenue la TOUTE PREMIÈRE de l\'histoire à accueillir à la fois les JO d\'été (2008) ET les JO d\'hiver (2022) ?',
      options: ['Pékin (Beijing), Chine', 'Paris, France', 'Tokyo, Japon', 'Londres, Royaume-Uni'],
      tip: 'Pékin a même transformé son célèbre « Water Cube » de natation de 2008 en « Ice Cube » pour le curling en 2022 !',
      takeaway: 'Pékin est devenue la première ville à accueillir les JO d\'été (2008) et les JO d\'hiver (2022)'
    },
    vc10: {
      badge: 'Ville Hôte 2032',
      prompt: 'En regardant le calendrier olympique, quelle ville australienne a été désignée pour accueillir les JEUX OLYMPIQUES D\'ÉTÉ 2032 ?',
      options: ['Brisbane', 'Sydney', 'Melbourne', 'Perth'],
      tip: 'Après Melbourne (1956) et Sydney (2000), Brisbane sera la troisième ville australienne hôte des JO en 2032 !',
      takeaway: 'Brisbane en Australie accueillera les Jeux Olympiques et Paralympiques d\'été 2032'
    },
    vc11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association stade-ville est FAUSSE ?',
      options: ['Stade Maracanã — Madrid, Espagne', 'Wembley Stadium — Londres, Angleterre', 'Stade de Genève — Genève, Suisse', 'Augusta National (The Masters) — Géorgie, États-Unis'],
      tip: 'Le légendaire Maracanã se trouve à RIO DE JANEIRO, au Brésil (Madrid abrite le Santiago Bernabéu) !',
      takeaway: 'le stade Maracanã se trouve à Rio de Janeiro au Brésil et non à Madrid'
    },
    vc12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la Coupe du Monde de football 2026 est FAUSSE ?',
      options: ['Elle a été organisée par un seul pays : le Brésil', 'Elle a été co-organisée par trois pays : États-Unis, Canada et Mexique', 'L\'Estadio Azteca de Mexico est devenu le premier stade à accueillir 3 matchs d\'ouverture', 'Elle s\'est élargie à 48 équipes nationales'],
      tip: 'Le Mondial 2026 a réuni 48 équipes à travers TROIS pays hôtes : États-Unis, Canada et Mexique !',
      takeaway: 'la Coupe du Monde 2026 à 48 équipes a été co-organisée par les États-Unis, le Canada et le Mexique'
    },
    rn01: {
      badge: 'En un Clin d\'Œil !',
      prompt: 'Une équipe de Formule 1 change les QUATRE pneus d\'une voiture en un éclair. Quel est le record du monde officiel du pit stop le plus rapide (McLaren, 2023) ?',
      options: ['1,80 seconde', '12,5 secondes', '30,0 secondes', '1 minute'],
      tip: 'Plus de 20 mécaniciens synchronisés au millimètre ont changé les 4 roues de Lando Norris en seulement 1,80 seconde !',
      takeaway: 'le record du monde du pit stop le plus rapide en Formule 1 est de 1,80 seconde (McLaren, 2023)'
    },
    rn02: {
      badge: 'Record de Médailles JO',
      prompt: 'Quel légendaire nageur américain détient le record absolu de médailles olympiques (28 au total, dont 23 en or) ?',
      options: ['Michael Phelps', 'Léon Marchand', 'Ian Thorpe', 'Adam Peaty'],
      tip: 'Michael Phelps a cumulé 28 médailles olympiques (23 or, 3 argent, 2 bronze) entre 2004 et 2016 !',
      takeaway: 'le nageur Michael Phelps détient le record olympique avec 28 médailles dont 23 titres en or'
    },
    rn03: {
      badge: 'Partie Parfaite (Bowling)',
      prompt: 'Au BOWLING (10 quilles), si tu réussis 12 strikes d\'affilée dans une même partie, quel est le score MAXIMUM parfait ?',
      options: ['300', '100', '180', '500'],
      tip: 'Réussir 12 strikes consécutifs donne le célèbre score parfait de 300 points !',
      takeaway: 'au bowling, 12 strikes consécutifs donnent le score parfait de 300 points'
    },
    rn04: {
      badge: 'Réflexe Rapide',
      prompt: 'L\'arceau d\'un panier de basketball officiel (NBA/FIBA) est-il fixé exactement à 3,05 mètres (10 pieds) du sol ?',
      options: ['Oui — 3,05 m (10 pieds)', 'Non — 5,00 mètres de haut'],
      tip: 'Depuis 1891, le panier officiel reste fixé à 3,05 mètres (10 pieds) du parquet !',
      takeaway: 'un panier de basketball officiel est fixé à 3,05 mètres (10 pieds) du sol'
    },
    rn05: {
      badge: 'Le Match Interminable',
      prompt: 'À Wimbledon 2010, John Isner a battu Nicolas Mahut 70–68 au 5e set lors du PLUS LONG match de tennis de l\'histoire. Combien de temps a-t-il duré sur 3 jours ?',
      options: ['11 heures et 5 minutes', '3 heures et 10 minutes', '24 heures d\'affilée', '1 heure et 45 minutes'],
      tip: '11 heures et 5 minutes, 183 jeux et 216 aces ! Wimbledon a ensuite introduit un tie-break au 5e set.',
      takeaway: 'le plus long match de tennis de l\'histoire (Isner–Mahut, Wimbledon 2010) a duré 11 heures et 5 minutes sur 3 jours'
    },
    rn06: {
      badge: 'Record Stratosphérique (2026)',
      prompt: 'Le Suédois Armand « Mondo » Duplantis repousse le record du monde du saut à la perche centimètre par centimètre ! Quelle hauteur folle a-t-il franchie en mars 2026 ?',
      options: ['6,31 mètres (plus haut qu\'une maison de 2 étages !)', '4,10 mètres', '9,50 mètres', '3,05 mètres'],
      tip: 'Mondo Duplantis a franchi 6,31 m à Uppsala en mars 2026 — son 15e record du monde !',
      takeaway: 'Armand « Mondo » Duplantis a établi un record du monde de 6,31 m au saut à la perche en mars 2026'
    },
    rn07: {
      badge: 'Record NBA',
      prompt: 'En 1962, Wilt Chamberlain a établi le record de points inscrits par un joueur NBA en UN SEUL match, toujours invaincu. Combien de points a-t-il marqués ?',
      options: ['100 points', '50 points', '65 points', '150 points'],
      tip: 'Wilt Chamberlain a inscrit 100 points en un match — Kobe Bryant s\'en est le plus approché avec 81 points en 2006 !',
      takeaway: 'Wilt Chamberlain détient le record NBA avec 100 points en un seul match (devant les 81 de Kobe Bryant)'
    },
    rn08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX scores mythiques « maximum / parfaits » dans le sport mondial.',
      options: ['147 — Break maximal au Snooker', '180 — Score maximal en 3 fléchettes aux Fléchettes (3× triple 20)', '99 — Score maximal d\'un set de Badminton', '50 — Score maximal d\'un jeu de Tennis'],
      tip: 'Au Snooker, le break parfait est 147 ; aux fléchettes, trois triples 20 donnent le fameux « ONE HUNDRED AND EIGHTY (180) » !',
      takeaway: '147 est le break maximal au snooker et 180 le score maximal en 3 fléchettes'
    },
    rn09: {
      badge: 'Chiffres du Tour',
      prompt: 'Combien d\'ÉTAPES compte le Tour de France masculin moderne — sur environ 3 300 à 3 500 km en trois semaines ?',
      options: ['21 étapes (plus 2 jours de repos)', '5 étapes', '10 étapes', '50 étapes'],
      tip: '21 étapes intenses réparties sur 23 jours avec seulement 2 journées de repos, à travers Alpes et Pyrénées !',
      takeaway: 'le Tour de France moderne compte 21 étapes (plus 2 jours de repos) sur environ 3 300 à 3 500 km'
    },
    rn10: {
      badge: 'Distance du Marathon',
      prompt: 'Pourquoi un MARATHON officiel mesure-t-il exactement 42,195 km au lieu d\'un chiffre rond comme 40 km ?',
      options: ['Allongé aux JO de Londres 1908 pour partir du château de Windsor et finir devant la loge royale !', 'C\'est la circonférence d\'Athènes', 'Un chronomètre s\'est cassé en 1920', '40 km était trop long'],
      tip: 'La distance exacte du parcours de Londres 1908 (42,195 km) est devenue la norme mondiale officielle en 1921 !',
      takeaway: 'les 42,195 km du marathon proviennent du tracé des JO de Londres 1908 entre le château de Windsor et la loge royale'
    },
    rn11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel chiffre célèbre du sport est FAUX ?',
      options: ['Le point de penalty en football est situé à 20 mètres de la ligne de but', 'Le point de penalty en football est à 11 mètres de la ligne de but', 'Un bassin olympique de natation mesure 50 mètres de long', 'Un parcours classique de golf comporte 18 trous'],
      tip: 'Le point de penalty est à 11 mètres (12 yards) — 20 mètres serait en dehors de la surface de réparation !',
      takeaway: 'le point de penalty en football se situe à 11 mètres de la ligne de but'
    },
    rn12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel fait sur les records du monde est FAUX ?',
      options: ['Aucun humain n\'a jamais couru un marathon en moins de 2 h 10', 'Kelvin Kiptum a établi le record officiel du marathon en 2 h 00 min 35 s (2023)', 'McLaren détient le record du pit stop F1 en 1,80 s (2023)', 'Isner et Mahut ont joué un match de tennis de 11 h 05'],
      tip: 'Kelvin Kiptum a couru en 2 h 00 min 35 s à Chicago en 2023 (et Eliud Kipchoge a même réalisé 1 h 59 min 40 s en démonstration) !',
      takeaway: 'Kelvin Kiptum a établi le record du monde officiel du marathon en 2 h 00 min 35 s en 2023'
    },
    aj01: {
      badge: 'Maillots Cyclisme',
      prompt: 'Observe les 3 maillots cyclistes. Quel numéro est porté par le LEADER DU CLASSEMENT GÉNÉRAL du Tour de France ?',
      options: ['Maillot 1 (jaune uni)', 'Maillot 2 (blanc à pois rouges)', 'Maillot 3 (blanc à bandes arc-en-ciel)', 'Aucun'],
      tip: 'Maillot 1 = Maillot Jaune (leader), Maillot 2 = Maillot à Pois (meilleur grimpeur), Maillot 3 = Maillot Arc-en-Ciel (Champion du Monde UCI) !',
      takeaway: 'le leader du classement général du Tour de France porte le célèbre Maillot Jaune'
    },
    aj02: {
      badge: 'Maillots Cyclisme',
      prompt: 'Observe les 3 maillots cyclistes. Quel numéro récompense le « MEILLEUR GRIMPEUR » (Roi/Reine de la Montagne) du Tour de France ?',
      options: ['Maillot 2 (blanc à pois rouges)', 'Maillot 1 (jaune uni)', 'Maillot 3 (bandes arc-en-ciel)', 'Un maillot noir'],
      tip: 'Le Maillot 2 (Maillot à Pois rouges) récompense le meilleur grimpeur des cols !',
      takeaway: 'le maillot blanc à pois rouges récompense le meilleur grimpeur du Tour de France'
    },
    aj03: {
      badge: 'Surnoms Célèbres',
      prompt: 'Quelle icône légendaire de la NBA était surnommée « AIR JORDAN » et portait le célèbre numéro 23 aux Chicago Bulls ?',
      options: ['Michael Jordan', 'Stephen Curry', 'Shaquille O\'Neal', 'Dirk Nowitzki'],
      tip: 'Michael Jordan a remporté 6 titres NBA avec les Chicago Bulls et inspiré le célèbre logo Jumpman !',
      takeaway: 'Michael Jordan (« Air Jordan ») portait le n° 23 et a gagné six titres NBA avec les Chicago Bulls'
    },
    aj04: {
      badge: 'Réflexe Rapide',
      prompt: 'La célèbre équipe nationale de rugby de Nouvelle-Zélande est-elle surnommée les « ALL BLACKS » ?',
      options: ['Oui — les All Blacks', 'Non — les All Greens'],
      tip: 'Les All Blacks jouent en tenue noire frappée de la fougère argentée et exécutent le Haka avant les matchs !',
      takeaway: 'l\'équipe nationale de rugby de Nouvelle-Zélande est surnommée les All Blacks'
    },
    aj05: {
      badge: 'Légende du Hockey',
      prompt: 'Quelle icône canadienne du hockey sur glace — surnommée « THE GREAT ONE » — a vu son numéro 99 retiré dans TOUTE la NHL ?',
      options: ['Wayne Gretzky', 'Sidney Crosby', 'Connor McDavid', 'Roman Josi'],
      tip: 'Wayne Gretzky compte tellement de passes décisives que même sans ses buts, il resterait meilleur pointeur de l\'histoire de la NHL !',
      takeaway: 'Wayne Gretzky (« The Great One ») a son numéro 99 retiré dans toute la NHL'
    },
    aj06: {
      badge: 'Surnoms Football',
      prompt: 'Le champion du monde argentin Lionel Messi est surnommé « LA PULGA » depuis ses débuts. Que signifie « La Pulga » en français ?',
      options: ['« La Puce » (petit, vif et insaisissable !)', '« Le Géant »', '« Le Mur »', '« Le Gardien »'],
      tip: '« La Pulga » signifie « La Puce », en référence à sa vivacité et à ses changements de direction fulgurants !',
      takeaway: 'le surnom « La Pulga » de Lionel Messi signifie « La Puce » en espagnol'
    },
    aj07: {
      badge: 'Maillot Arc-en-Ciel',
      prompt: 'Observe les 3 maillots cyclistes. Qui a le droit de porter le Maillot 3 (MAILLOT ARC-EN-CIEL UCI à 5 bandes colorées) pendant toute une année ?',
      options: ['Le Champion / la Championne du Monde UCI en titre', 'Le plus jeune coureur de la course', 'Le dernier du classement', 'Uniquement les coureurs italiens'],
      tip: 'Le vainqueur des Championnats du Monde UCI porte le prestigieux maillot arc-en-ciel durant toute la saison suivante !',
      takeaway: 'le maillot arc-en-ciel UCI est porté pendant toute une année par le champion du monde de cyclisme en titre'
    },
    aj08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vêtements mythiques de vainqueurs correctement associés à leur compétition.',
      options: ['La Veste Verte (Green Jacket) — Vainqueur du Masters de Golf', 'Le Maillot Rose (Maglia Rosa) — Leader du Tour d\'Italie (Giro)', 'Casque violet — Vainqueur de Wimbledon', 'Cape orange — Vainqueur de la Coupe du Monde'],
      tip: 'Le vainqueur du Masters d\'Augusta reçoit la célèbre Veste Verte, et le leader du Giro porte le Maillot Rose !',
      takeaway: 'le vainqueur du Masters reçoit la Veste Verte et le leader du Giro d\'Italia porte le Maillot Rose'
    },
    aj09: {
      badge: 'Phénomène Baseball',
      prompt: 'Quelle superstar japonaise du baseball a stupéfié le monde en brillant à la fois comme lanceur élite ET comme frappeur du club 50 home runs / 50 bases volées en MLB ?',
      options: ['Shohei Ohtani', 'Kei Nishikori', 'Yuzuru Hanyu', 'Naomi Osaka'],
      tip: 'Shohei Ohtani est devenu le premier joueur de l\'histoire de la MLB à réussir une saison à 50 home runs et 50 bases volées !',
      takeaway: 'le Japonais Shohei Ohtani brille à la fois comme lanceur et frappeur élite en MLB (premier membre du club 50–50)'
    },
    aj10: {
      badge: 'Phénomène Natation',
      prompt: 'Quelle superstar française de la natation a enflammé Paris 2024 en remportant QUATRE médailles d\'or individuelles en une seule édition (dont deux le même soir !) ?',
      options: ['Léon Marchand', 'Kylian Mbappé', 'Teddy Riner', 'Victor Wembanyama'],
      tip: 'Léon Marchand a remporté le 400 m 4 nages, le 200 m papillon, le 200 m brasse et le 200 m 4 nages à Paris 2024 !',
      takeaway: 'le nageur français Léon Marchand a remporté quatre médailles d\'or individuelles aux JO de Paris 2024'
    },
    aj11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association athlète-surnom est FAUSSE ?',
      options: ['Roger Federer — « The Black Mamba »', 'Kobe Bryant — « The Black Mamba »', 'LeBron James — « King James »', 'Wayne Gretzky — « The Great One »'],
      tip: '« The Black Mamba » était le surnom de Kobe Bryant — Roger Federer était surnommé « Le Maestro » !',
      takeaway: '« The Black Mamba » était le surnom de Kobe Bryant, tandis que Roger Federer était surnommé « Le Maestro »'
    },
    aj12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle signification de maillot cycliste est FAUSSE ?',
      options: ['Le Maillot Vert du Tour de France récompense le coureur le plus lent', 'Le Maillot Vert récompense le leader du classement par points / sprints', 'Le Maillot Blanc récompense le meilleur jeune (moins de 26 ans)', 'Le leader du Tour d\'Italie porte le Maillot Rose'],
      tip: 'Le Maillot Vert récompense le meilleur sprinteur — le dernier du classement général reçoit le surnom affectueux de « Lanterne Rouge » !',
      takeaway: 'le Maillot Vert récompense le leader par points/sprints, tandis que le dernier du Tour est surnommé la « Lanterne Rouge »'
    },
    qr01: {
      badge: 'Vocabulaire Bowling',
      prompt: 'Au BOWLING, quel nom d\'animal amusant donne-t-on à une série de TROIS strikes d\'affilée ?',
      options: ['Un « Turkey » (une dinde)', 'Un pingouin', 'Un kangourou', 'Un dauphin'],
      tip: 'Trois strikes de suite s\'appellent un « Turkey » (dinde), hérité des concours du XIXe siècle où l\'on gagnait une vraie dinde !',
      takeaway: 'réussir trois strikes consécutifs au bowling s\'appelle un « turkey »'
    },
    qr02: {
      badge: 'Oiseaux du Golf !',
      prompt: 'Au GOLF, jouer 1 coup sous le par est un « BIRDIE » et 2 sous le par un « EAGLE ». Quel grand oiseau marin désigne 3 coups sous le par ?',
      options: ['Un Albatros', 'Un Pigeon', 'Un Flamant rose', 'Une Autruche'],
      tip: 'Birdie (−1) → Eagle (−2) → Albatros (−3) — un coup extrêmement rare au golf !',
      takeaway: 'au golf, −1, −2 et −3 sous le par s\'appellent respectivement birdie, eagle et albatros'
    },
    qr03: {
      badge: 'Cible du Curling',
      prompt: 'Observe la cible de Curling (« la maison »). Comment s\'appelle le point central exact en Zone 3 ?',
      options: ['Le Bouton (The Button)', 'La Cuisine (Kitchen)', 'Le Tin', 'Le Point de Penalty'],
      tip: 'Les cercles forment « la maison » et le centre exact (Zone 3) est « le bouton » — les pierres les plus proches marquent !',
      takeaway: 'au curling, la cible s\'appelle la maison et son centre exact s\'appelle le bouton'
    },
    qr04: {
      badge: 'Réflexe Rapide',
      prompt: 'Observe les 3 drapeaux de sport automobile. Le Drapeau 1 (à damier noir et blanc) signale-t-il la FIN d\'une course de Formule 1 ?',
      options: ['Oui — Drapeau 1 = fin de course !', 'Non — Drapeau 1 = marche arrière'],
      tip: 'Drapeau 1 = Damier (arrivée), Drapeau 2 = Bleu (laisser passer un leader qui prend un tour), Drapeau 3 = Jaune (danger, ralentir) !',
      takeaway: 'le drapeau à damier noir et blanc indique la fin d\'une course automobile'
    },
    qr05: {
      badge: 'Jargon du Cricket',
      prompt: 'Au CRICKET, être éliminé sans marquer un seul point (0) s\'appelle un « DUCK » (canard). Comment appelle-t-on le fait d\'être éliminé dès la TOUTE PREMIÈRE BALLE ?',
      options: ['Un « Golden Duck » (canard en or)', 'Un poulet d\'argent', 'Un coup du chapeau', 'Un home run'],
      tip: '0 point = Duck (œuf de canard = 0) ; éliminé dès la 1re balle = Golden Duck !',
      takeaway: 'au cricket, sortir à 0 s\'appelle un « duck » et sortir dès la première balle un « golden duck »'
    },
    qr06: {
      badge: 'Drapeaux F1',
      prompt: 'Observe les 3 drapeaux de course automobile. Si un pilote de F1 voit le Drapeau 2 (BLEU uni), que DOIT-IL faire aussitôt ?',
      options: ['S\'écarter en sécurité pour laisser passer une voiture plus rapide qui lui prend un tour', 'Couper son moteur sur la piste', 'Faire des dérapages', 'Faire demi-tour'],
      tip: 'Le drapeau bleu avertit un pilote retardataire qu\'un leader plus rapide va lui prendre un tour !',
      takeaway: 'en Formule 1, le drapeau bleu oblige un pilote retardataire à laisser passer une voiture plus rapide'
    },
    qr07: {
      badge: 'Science du Curling',
      prompt: 'Pourquoi les joueurs de CURLING frottent-ils vigoureusement la glace devant une pierre de granit de 20 kg qui glisse ?',
      options: ['Le frottement crée un film d\'eau microscopique qui réduit la friction : la pierre glisse plus loin et plus droit', 'Pour nettoyer les caméras', 'Pour stopper net la pierre', 'Pour creuser des trous'],
      tip: 'Balayer réchauffe légèrement la glace et crée un film d\'eau minuscule qui permet d\'allonger et de diriger la trajectoire !',
      takeaway: 'balayer au curling crée un film d\'eau microscopique qui réduit les frottements et prolonge la glisse de la pierre'
    },
    qr08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX VRAIS sports insolites pratiqués en compétition dans le monde.',
      options: ['Le Chessboxing (rounds alternés d\'échecs et de boxe !)', 'Le Sepak Takraw (volleyball acrobatique au pied d\'Asie du Sud-Est)', 'Le Snowboard sous-marin', 'Le Ping-Pong en parachute'],
      tip: 'Le Chessboxing (victoire par échec et mat OU KO !) et le Sepak Takraw (volley acrobatique au pied) existent bel et bien !',
      takeaway: 'le Chessboxing et le Sepak Takraw (volleyball au pied) sont de véritables sports de compétition'
    },
    qr09: {
      badge: 'Valeurs des Points',
      prompt: 'Au RUGBY À XV, combien de points vaut un ESSAI — et combien vaut un TOUCHDOWN au FOOTBALL AMÉRICAIN (NFL) ?',
      options: ['Essai Rugby = 5 pts ; Touchdown NFL = 6 pts', 'Les deux valent 1 point', 'Essai Rugby = 10 pts ; Touchdown NFL = 2 pts', 'Essai Rugby = 6 pts ; Touchdown NFL = 5 pts'],
      tip: 'Essai en rugby = 5 pts (+2 transformation) ; Touchdown en NFL = 6 pts (+1 ou +2 transformation) !',
      takeaway: 'un essai au rugby à XV vaut 5 points et un touchdown en football américain vaut 6 points'
    },
    qr10: {
      badge: 'Sport Insolite',
      prompt: 'Qu\'est-ce que le BOSSABALL — sport spectaculaire mêlant Volleyball, Football et Gymnastique ?',
      options: ['Du volley/foot-volley joué sur un terrain gonflable géant avec des TRAMPOLINES intégrés !', 'Du basket sur patins à glace', 'Du golf avec une raquette de tennis', 'De la natation avec un ballon de foot'],
      tip: 'Au Bossaball, un trampoline est intégré de chaque côté du filet pour des smashs et retournés acrobatiques à 3 m de haut !',
      takeaway: 'le Bossaball mêle volleyball, football et gymnastique sur un terrain gonflable équipé de trampolines'
    },
    qr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation insolite sur le sport est FAUSSE ?',
      options: ['Les pierres de curling olympiques sont en plastique creux rempli de sable', 'Les pierres de curling olympiques sont taillées dans un granit écossais rare (Ailsa Craig)', 'En sport auto, le drapeau jaune (n° 3) impose prudence et interdiction de doubler', 'Marquer 3 buts dans un match de football s\'appelle un « coup du chapeau » (hat-trick)'],
      tip: 'Les vraies pierres de curling olympiques pèsent ~20 kg et viennent d\'un granit très rare d\'une île écossaise (Ailsa Craig) !',
      takeaway: 'les pierres de curling olympiques pèsent ~20 kg et sont taillées dans du granit écossais d\'Ailsa Craig'
    },
    qr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle sportive est FAUSSE ?',
      options: ['Au rugby, on a le droit de faire une passe EN AVANT à la main', 'Au rugby, les passes à la main doivent aller sur le côté ou en arrière', 'Au golf, un trou en un coup s\'appelle aussi un « Ace »', 'Au basketball, toucher l\'arceau lors d\'un dunk est autorisé'],
      tip: 'Au rugby, une passe à la main vers l\'avant est une faute (« en-avant ») : on avance en courant ou en tapant au pied !',
      takeaway: 'au rugby, toute passe à la main doit être effectuée vers l\'arrière ou sur le côté, jamais vers l\'avant'
    },
    tt01: {
      badge: 'Trophées Mythiques',
      prompt: 'Quel trophée légendaire de hockey sur glace (NHL) grave le nom de CHAQUE joueur vainqueur et offre à chacun une journée personnelle avec la coupe ?',
      options: ['La Coupe Stanley (Stanley Cup)', 'La Coupe du Monde FIFA', 'Le Plateau de Wimbledon', 'La Ryder Cup'],
      tip: 'Les champions ont mangé des céréales dedans, l\'ont emmenée au ski ou dans leur village suisse : la Stanley Cup a la tradition la plus cool du sport !',
      takeaway: 'la Coupe Stanley (NHL) grave le nom de chaque vainqueur et offre à chacun une journée personnelle avec le trophée'
    },
    tt02: {
      badge: 'Tradition Wimbledon',
      prompt: 'Quel célèbre CODE VESTIMENTAIRE strict s\'impose aux joueurs à Wimbledon — et quel dessert emblématique dégustent les spectateurs ?',
      options: ['Tenue presque entièrement BLANCHE ; fraises à la crème', 'Tenues fluo ; soupe chaude', 'Costumes noirs ; pop-corn', 'Pyjamas ; gaufres'],
      tip: 'La règle du blanc date du XIXe siècle, et plus de 140 000 barquettes de fraises à la crème sont servies chaque édition !',
      takeaway: 'Wimbledon impose une tenue quasi entièrement blanche et est célèbre pour ses fraises à la crème'
    },
    tt03: {
      badge: 'Tradition Suisse !',
      prompt: 'En lutte suisse traditionnelle (« SCHWINGEN ») dans un rond de SCIURE, quel prix vivant extraordinaire remporte le Roi de la lutte (« Schwingerkönig ») ?',
      options: ['Un TAUREAU primé (Muni) !', 'Une raquette en or', 'Un voilier de course', '1 000 ballons de basket'],
      tip: 'À la Fête fédérale de lutte suisse (ESAF), le Roi de la lutte repart avec un taureau décoré — une tradition emblématique en Suisse !',
      takeaway: 'en lutte suisse (Schwingen) sur sciure, le champion national remporte un taureau primé'
    },
    tt04: {
      badge: 'Réflexe Rapide',
      prompt: 'Avant chaque match, les All Blacks de Nouvelle-Zélande exécutent-ils le HAKA, un défi cérémoniel traditionnel maori ?',
      options: ['Oui — le Haka traditionnel maori', 'Non — ils chantent un opéra'],
      tip: 'Le Haka honore la culture maorie, soude l\'équipe et lance un défi respectueux et impressionnant à l\'adversaire !',
      takeaway: 'les All Blacks exécutent le Haka traditionnel maori avant chaque match'
    },
    tt05: {
      badge: 'Trophée Minuscule !',
      prompt: 'L\'une des plus grandes rivalités du sport (Angleterre contre Australie en Cricket) se dispute « THE ASHES ». Quelle est la taille réelle de cette urne en terre cuite ?',
      options: ['Environ 10 à 11 cm de haut (plus petite qu\'une gourde !)', '3 mètres de haut', 'Elle nécessite une grue', 'Large comme un but de foot'],
      tip: 'Haute d\'à peine 10,5 cm, la minuscule urne des Ashes est l\'un des trophées les plus disputés au monde !',
      takeaway: 'la célèbre urne des Ashes en cricket ne mesure qu\'environ 10 à 11 cm de haut'
    },
    tt06: {
      badge: 'Ordre du 4 Nages',
      prompt: 'Dans une course olympique de 4 NAGES INDIVIDUEL en natation, quel est l\'ordre exact des quatre nages ?',
      options: ['Papillon → Dos → Brasse → Nage libre (Crawl)', 'Crawl → Brasse → Dos → Papillon', 'Brasse → Crawl → Papillon → Dos', 'Chaque nageur choisit son ordre'],
      tip: 'Papillon, Dos, Brasse, Nage libre ! (Petite nuance : en relais 4×100 m 4 nages, le Dos part en 1er car le départ se fait dans l\'eau !)',
      takeaway: 'en 4 nages individuel, l\'ordre exact est Papillon → Dos → Brasse → Nage libre'
    },
    tt07: {
      badge: 'Flamme Olympique',
      prompt: 'Avant chaque édition des Jeux Olympiques, comment la FLAMME OLYMPIQUE est-elle officiellement allumée à Olympie en Grèce ?',
      options: ['Grâce aux rayons du soleil concentrés par un miroir parabolique', 'Avec une boîte d\'allumettes', 'Avec un four micro-ondes', 'Avec un allume-cigare'],
      tip: 'Un miroir parabolique concentre les rayons du soleil pour créer une flamme pure avant le grand relais !',
      takeaway: 'la flamme olympique est allumée à Olympie en concentrant les rayons du soleil avec un miroir parabolique'
    },
    tt08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX célèbres trophées par équipes correctement associés à leur sport.',
      options: ['Ryder Cup — Europe contre États-Unis (Golf)', 'Coupe Davis — Tennis masculin par équipes nationales', 'Coupe Stanley — Cricket', 'The Ashes — Hockey sur glace'],
      tip: 'La Ryder Cup oppose l\'Europe aux États-Unis en golf tous les 2 ans, et la Coupe Davis réunit les nations en tennis !',
      takeaway: 'la Ryder Cup oppose l\'Europe aux États-Unis en golf et la Coupe Davis est la compétition mondiale de tennis par équipes'
    },
    tt09: {
      badge: 'Origine du Hat-Trick',
      prompt: 'En football, un « HAT-TRICK » (coup du chapeau) désigne 3 buts dans un match. Quel sport a en réalité INVENTÉ ce terme en 1858 ?',
      options: ['Le Cricket (éliminer 3 batteurs en 3 balles de suite — récompensé par un chapeau !)', 'Le Hockey sur glace', 'Le Basketball', 'Le Rugby'],
      tip: 'En 1858, après 3 wickets en 3 balles de suite, les spectateurs ont offert un chapeau neuf au joueur de cricket H.H. Stephenson !',
      takeaway: 'le terme « hat-trick » vient du cricket en 1858, où 3 éliminations consécutives valaient un chapeau en récompense'
    },
    tt10: {
      badge: 'Secret des Médailles',
      prompt: 'Anecdote insolite : de quoi une MÉDAILLE D\'OR olympique moderne est-elle réellement composée à l\'intérieur ?',
      options: ['Majoritairement d\'ARGENT massif (≥ 92,5 %) recouvert d\'environ 6 grammes d\'or pur', '100 % d\'or pur massif', 'De plastique peint', 'De cuivre peint en jaune'],
      tip: 'Les dernières médailles en or massif datent de 1912 : aujourd\'hui elles sont en argent massif plaqué d\'au moins 6 g d\'or pur !',
      takeaway: 'les médailles d\'or olympiques modernes sont en argent massif plaqué d\'au moins 6 grammes d\'or pur'
    },
    tt11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les trophées et traditions sportives est FAUSSE ?',
      options: ['Le pays vainqueur garde définitivement l\'original en or massif de la Coupe du Monde FIFA', 'La FIFA conserve l\'original (à Zurich) et remet aux vainqueurs une réplique plaquée or', 'En lutte suisse (Schwingen), le vainqueur essuie la sciure du dos de son adversaire par respect', 'Au hockey sur glace, les fans jettent parfois leurs casquettes sur la glace après un hat-trick'],
      tip: 'La FIFA conserve l\'original en or 18 carats à Zurich et offre aux champions du monde une réplique plaquée or !',
      takeaway: 'la FIFA conserve l\'original du trophée de la Coupe du Monde à Zurich et remet une réplique aux vainqueurs'
    },
    tt12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le 4 nages individuel et le RELAIS 4 nages en natation est FAUSSE ?',
      options: ['Le 4 nages individuel et le relais 4 nages commencent tous deux par le Papillon', 'L\'individuel commence par le Papillon, mais le relais commence par le Dos', 'Le Dos part en premier en relais car son départ se fait dans l\'eau', 'Les deux épreuves se terminent par la Nage libre'],
      tip: 'Piège classique ! Individuel = Papillon → Dos → Brasse → Crawl, mais Relais = Dos → Brasse → Papillon → Crawl (départ dans l\'eau) !',
      takeaway: 'le relais 4 nages débute par le Dos (départ dans l\'eau), contrairement au 4 nages individuel qui débute par le Papillon'
    }
  }
};
