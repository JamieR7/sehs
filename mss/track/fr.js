// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Track & Field (CdL Mile & 1500m) — mss/track-field/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Athlétisme',
  reflectionTitle: 'RÉFLEXION ATHLÉTISME',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏃 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Athlétisme ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Athlétisme →',
    refCalloutSub: "L'essentiel des 5 axes (sprint/relais, CdL Mile & 1500 m, sauts/lancer, sécurité et sciences) avant de commencer.",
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
    diaryHeader: "🏃 Athlétisme — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La 3e loi de Newton et l'angle de 45° se relient aux Sciences, les temps au tour de 1500 m et 60 m vs 50 m (+20 %) aux Maths, et le 60 m/SLJ/1500 m au Panthers Challenge...",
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
    sprints_relays: '1. Sprint, Départs & Relais (12)',
    pacing_mile: '2. Allure, CdL Mile & 1500 m (12)',
    jumps_throws: '3. Longueur, Hauteur & Lancer de Balle (12)',
    safety_officiating: '4. Sécurité Lancers, Règles & Mesures (12)',
    science_world: '5. Sciences, Forme & Athlétisme Mondial (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🏃', title: 'Observateur de Bras', prompt: "Observe les sprinteurs pendant 20 secondes : repère UN camarade qui balance les bras pliés dans l'axe « joue-hanche » avec des épaules relâchées !" },
    { emoji: '⏱️', title: 'Détective d\'Allure', prompt: "Observe une course de demi-fond pendant 20 secondes : remarque qui part sur un rythme régulier au lieu de sprinter dès les 100 premiers mètres." },
    { emoji: '🏖️', title: 'Juge Saut en Longueur', prompt: "Regarde le bac à sable pendant 20 secondes : vérifie que les sauteurs prennent appel sur UN pied et basculent vers l'AVANT à la réception !" },
    { emoji: '🛡️', title: 'Responsable Sécurité Lancer', prompt: "Observe la zone de lancer de balle pendant 20 secondes : vérifie qu'on lance uniquement au signal et qu'on rapporte les balles à la main." }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Sprinting, Starts & Relay Handovers -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • 50 m/60 m &amp; Relais</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sprint, Départs &amp; Relais</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Technique de Sprint :</strong> Départ penché puis redressement progressif ; bras pliés à 90° dans l'axe <strong>joue-hanche</strong> ; appuis sur l'avant-pied ; visage/épaules relâchés ; rester dans son couloir et traverser la ligne à fond.</li>
        <li>• <strong>Sports Day CDL &amp; Relais :</strong> <strong>Séries 50 m (finale 60 m)</strong>. En 4×100 m, le receveur accélère tôt pour échanger de main à main dans la zone de 30 m (alternance Droite → Gauche, jamais lancer !).</li>
      </ul>
    </div>

    <!-- 2. Pacing, CdL Mile & 1500m -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⏱️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Gestion d'Allure</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Allure, CdL Mile &amp; 1500 m</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>CdL Mile vs 1500 m Centre Sportif :</strong> Le <strong>1500 m</strong> = <strong>3,75 tours</strong> sur piste synthétique plate de 400 m (ex. 6 min 00 = 1 min 36/tour). Le <strong>CdL Mile (~1 609 m)</strong> fait 109 m de plus avec <strong>vent, côtes et sol souple</strong> (absorbe la poussée).</li>
        <li>• <strong>Stratégie :</strong> Allure régulière ou léger <strong>negative split</strong> ; foulées plus courtes à effort constant en côte ; s'abriter face au vent de face.</li>
      </ul>
    </div>

    <!-- 3. Long Jump, High Jump & Ball Throw -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🏖️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Concours</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Longueur, Hauteur &amp; Lancer de Balle</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Saut en Longueur :</strong> Élan → Impulsion (1 pied, genou libre et bras vers le HAUT) → Suspension → Réception. Mesuré à la <strong>marque la plus proche</strong> — bascule toujours vers l'<strong>avant</strong> et sors par l'avant du bac !</li>
        <li>• <strong>Lancer de Balle &amp; Hauteur :</strong> Lancer = de profil, pied opposé devant, hanches → épaules, <strong>angle ~40°–45°</strong>. Hauteur = courbe en J, <strong>appel 1 pied</strong>, Fosbury Flop dorsal sur tapis épais.</li>
      </ul>
    </div>

    <!-- 4. Throwing Safety, Rules & Measuring -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Sécurité &amp; Règles</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sécurité Lancers, Règles &amp; Mesures</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sécurité Lancers :</strong> Lancer UNIQUEMENT au signal du prof ; attendre derrière la ligne ; ramasser TOUS ENSEMBLE au sifflet ; toujours <strong>rapporter les balles à la main</strong> (jamais relancer !).</li>
        <li>• <strong>Règles &amp; Mesures :</strong> Arrivée de course = passage du <strong>torse</strong> ; Longueur = 0,00 m à la marque la plus proche jusqu'au bord avant de la planche ; ratisser le sable ; regarder des deux côtés avant de traverser une piste.</li>
      </ul>
    </div>

    <!-- 5. Track Science, Fitness & World Athletics -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Physique, Panthers &amp; Stars</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sciences, Forme &amp; Athlétisme Mondial</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sciences &amp; Panthers :</strong> 50 m/60 m = anaérobie ; 1500 m/CdL Mile = surtout aérobie ; 3e loi de Newton à la poussée ; vitesse d'envol + angle ~45° au lancer ; lien direct avec Panthers <strong>60 m, Saut sans élan et 1500 m</strong>.</li>
        <li>• <strong>Monde de l'Athlé :</strong> <strong>Roger Bannister</strong> (1er sous les 4 min au Mile, 1954), <strong>Usain Bolt</strong> (9,58 s au 100 m, 2009), les Suissesses <strong>Mujinga &amp; Ditaji Kambundji</strong>, <strong>Faith Kipyegon</strong> et <strong>Mondo Duplantis</strong>.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    sr01: {
      badge: 'Sports Day CDL',
      prompt: 'Lors du Sports Day au Collège du Léman, quelle est la distance des séries de sprint — et celle de la FINALE ?',
      options: ['Séries de 50 m et finale de 60 m', 'Séries de 100 m et finale de 400 m', '20 m en séries et en finale', '800 m en séries et 1500 m en finale'],
      tip: 'Le Sports Day du CDL comprend des séries de 50 m, une finale de 60 m, le saut en longueur et le lancer de balle !',
      takeaway: 'au Sports Day du CDL, les séries de sprint font 50 m et la finale 60 m'
    },
    sr02: {
      badge: 'Action des Bras',
      prompt: 'En sprint à pleine vitesse, comment tes bras doivent-ils bouger pour te propulser vers l\'avant ?',
      options: ['Coudes à ~90°, balancement rapide dans l\'axe (« joue à hanche »)', 'Croiser les bras de gauche à droite devant la poitrine', 'Bras tendus le long du corps', 'Bras levés au-dessus de la tête'],
      tip: 'Un mouvement rapide des bras dans l\'axe (« joue à hanche ») stabilise le buste et accélère la fréquence de foulée !',
      takeaway: 'un balancement rapide des bras pliés à 90° dans l\'axe (« joue à hanche ») augmente la vitesse de sprint'
    },
    sr03: {
      badge: 'Appuis au Sol',
      prompt: 'Sur un sprint de 50 m ou 60 m, quelle partie du pied doit toucher la piste pour un appui vif et dynamique ?',
      options: ['L\'avant-pied (plante des pieds)', 'Le talon lourdement en premier', 'Le bord externe de la cheville', 'Pied totalement à plat en freinant'],
      tip: 'Courir sur l\'avant-pied réduit le temps de contact au sol et restitue mieux l\'énergie élastique !',
      takeaway: 'sprinter sur l\'avant-pied réduit le temps de contact au sol et améliore la vitesse'
    },
    sr04: {
      badge: 'Réflexe Rapide',
      prompt: 'Lors d\'un 50 m, 60 m ou 100 m, dois-tu rester dans TON couloir assigné jusqu\'après la ligne d\'arrivée ?',
      options: ['Oui — rester dans son couloir', 'Non — couper aussitôt au couloir 1'],
      tip: 'Empiéter sur le couloir voisin en sprint risque une collision et entraîne une disqualification !',
      takeaway: 'en sprint, chaque coureur doit rester dans son couloir jusqu\'après la ligne d\'arrivée'
    },
    sr05: {
      badge: 'Phase de Mise en Action',
      prompt: 'Durant les 10 à 20 premiers mètres d\'un sprint (mise en action), comment l\'inclinaison du corps doit-elle évoluer ?',
      options: ['Départ penché vers l\'avant, puis redressement progressif en posture haute', 'Se redresser tout droit dès le 1er appui', 'Rester courbé tête baissée sur les 60 m', 'Se pencher en arrière'],
      tip: 'L\'inclinaison avant au départ permet de pousser fort vers l\'arrière, puis on se redresse progressivement à pleine vitesse !',
      takeaway: 'au départ d\'un sprint, on part penché en avant avant de se redresser progressivement en posture haute'
    },
    sr06: {
      badge: 'Vitesse Relâchée',
      prompt: 'Pourquoi les entraîneurs demandent-ils de garder le visage, la mâchoire et les épaules RELÂCHÉS pendant une finale de 60 m ?',
      options: ['La crispation gaspille de l\'énergie et freine la fluidité de la foulée', 'Se relâcher oblige à trottiner', 'Serrer très fort les poings double la vitesse', 'Hausser les épaules allonge les jambes'],
      tip: 'Des muscles relâchés se contractent et enchaînent les foulées bien plus vite que des muscles crispés !',
      takeaway: 'garder visage et épaules relâchés en sprint permet aux muscles de travailler plus vite et plus efficacement'
    },
    sr07: {
      badge: 'Passage de Relais',
      prompt: 'Dans un relais 4×100 m, pourquoi le relayeur receveur commence-t-il à accélérer AVANT que son coéquipier n\'arrive à sa hauteur ?',
      options: ['Pour transmettre le témoin à pleine vitesse dans la zone de transmission de 30 m', 'Pour fuir son coéquipier', 'Parce qu\'il est interdit de s\'arrêter', 'Pour se reposer'],
      tip: 'Prendre de l\'élan avant la transmission permet au témoin de ne jamais ralentir dans la zone de 30 mètres !',
      takeaway: 'en relais, le receveur accélère tôt pour échanger le témoin à pleine vitesse dans la zone de transmission'
    },
    sr08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bons réflexes pour réussir ton meilleur temps au 50 m ou à la finale 60 m du Sports Day.',
      options: ['Sprinter à fond AU-DELÀ de la ligne d\'arrivée sans freiner avant', 'Monter les genoux et regarder droit devant vers l\'arrivée', 'Regarder ses adversaires sur le côté en pleine course', 'Freiner 3 mètres avant la ligne'],
      tip: 'Tourner la tête sur le côté casse l\'alignement : regarde droit devant et traverse la ligne à pleine vitesse !',
      takeaway: 'regarder droit devant et sprinter au-delà de la ligne d\'arrivée optimise le chrono'
    },
    sr09: {
      badge: 'Technique Relais',
      prompt: 'Dans un relais 4×100 m, pourquoi les équipes alternent-elles les mains (Coureur 1 main DROITE → Coureur 2 main GAUCHE → etc.) ?',
      options: ['Éviter de changer de main en plein sprint et garder une trajectoire fluide dans les virages', 'Parce que les gauchers sont interdits', 'Parce que le témoin est aimanté', 'Pour raccourcir la course'],
      tip: 'Droite → Gauche → Droite → Gauche évite de manipuler le témoin en pleine course et réduit le risque de chute !',
      takeaway: 'alterner les mains (Droite → Gauche → Droite → Gauche) en relais évite de changer de main à pleine vitesse'
    },
    sr10: {
      badge: 'Science du Faux Départ',
      prompt: 'En compétition World Athletics, les starting-blocks électroniques signalent un FAUX DÉPART si un coureur pousse en moins de 0,100 seconde après le coup de feu. Pourquoi ?',
      options: ['Le temps de réaction humain au son ne peut pas physiquement être inférieur à ~0,10 s (anticipation !)', 'Les blocs cassent en dessous de 0,10 s', 'Il faut attendre 1 seconde complète', 'Le son va moins vite qu\'un sprinteur'],
      tip: 'Les neurosciences montrent qu\'une réaction humaine au son prend au minimum ~0,100 s : plus vite signifie que le coureur a anticipé !',
      takeaway: 'un départ en moins de 0,100 s est un faux départ car la réaction humaine au son ne peut pas être plus rapide'
    },
    sr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la technique de SPRINT est FAUSSE ?',
      options: ['Croiser largement les bras devant la poitrine augmente la vitesse', 'Le mouvement des bras joue-hanche accélère la cadence des jambes', 'Se redresser progressivement aide l\'accélération', 'Relâcher mâchoire et épaules aide à tenir sa vitesse maximale'],
      tip: 'Croiser les bras fait pivoter le buste et fait perdre de l\'énergie — garde les bras strictement dans l\'axe de course !',
      takeaway: 'en sprint, les bras doivent rester dans l\'axe avant-arrière et ne jamais croiser devant la poitrine'
    },
    sr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le PASSAGE DE RELAIS est FAUSSE ?',
      options: ['On peut lancer le témoin vers l\'avant à son coéquipier', 'Le témoin doit être transmis de main à main dans la zone de 30 m', 'En transmission par le bas, on place le témoin vers le haut dans la paume', 'Si le témoin tombe, le coureur qui l\'a fait tomber doit le ramasser en sécurité'],
      tip: 'Lancer le témoin est strictement INTERDIT et entraîne la disqualification — la transmission se fait toujours de main à main !',
      takeaway: 'en relais, le témoin se transmet toujours de main à main dans la zone prévue et ne peut jamais être lancé'
    },
    pm01: {
      badge: 'CdL Mile vs 1500 m',
      prompt: 'Observe le schéma des 2 parcours. Quel panneau représente le CDL MILE (venteux, vallonné et sol souple) par rapport à la piste du centre sportif ?',
      options: ['Panneau 2', 'Panneau 1', 'Les deux sont identiques', 'Aucun panneau'],
      tip: 'Le Panneau 1 montre la piste synthétique plate du centre sportif (1500 m) ; le Panneau 2 montre le CdL Mile (vent, côtes et terrain souple) !',
      takeaway: 'le CdL Mile est venteux, vallonné et souple sous le pied, alors que le 1500 m se court sur piste synthétique plate'
    },
    pm02: {
      badge: 'Distance sur Piste',
      prompt: 'Une piste d\'athlétisme standard au centre sportif mesure 400 mètres par tour. Combien de tours fait une course de 1500 m ?',
      options: ['3,75 tours (3 tours ¾)', '2 tours', '5 tours', '10 tours'],
      tip: '400 m × 3,75 = 1500 m — le départ se fait donc 300 m avant le premier passage sur la ligne, soit 3 tours ¾ !',
      takeaway: 'un 1500 m représente 3,75 tours (3 tours ¾) sur une piste d\'athlétisme de 400 m'
    },
    pm03: {
      badge: 'Bases de l\'Allure',
      prompt: 'Que se passe-t-il généralement sur un 1500 m ou le CdL Mile si tu sprintes à 100 % dès les 200 premiers mètres ?',
      options: ['Fatigue précoce et gros ralentissement dans la seconde moitié', 'Tu restes frais et tu accélères à chaque tour', 'Cela garantit toujours un record personnel', 'Ton cœur reste au repos'],
      tip: 'Partir beaucoup trop vite épuise tes réserves tôt — une allure régulière et maîtrisée donne un bien meilleur chrono !',
      takeaway: 'partir trop vite sur 1500 m ou le CdL Mile provoque une fatigue précoce et un ralentissement important'
    },
    pm04: {
      badge: 'Réflexe Rapide',
      prompt: 'Un MILE (1 609 mètres) est-il légèrement PLUS LONG qu\'une course de 1500 m ?',
      options: ['Oui — 109 mètres de plus que 1500 m', 'Non — un mile fait moins de 1000 m'],
      tip: 'Un mile mesure 1 609 mètres, soit 109 mètres de plus que le 1500 m (un peu plus de 4 tours de piste de 400 m) !',
      takeaway: 'un mile (1 609 m) est 109 mètres plus long qu\'un 1500 m'
    },
    pm05: {
      badge: 'Stratégie en Côte',
      prompt: 'Dans les CÔTES du CdL Mile, quel est l\'ajustement technique et d\'allure le plus malin ?',
      options: ['Raccourcir la foulée, activer les bras et garder un effort constant', 'Faire d\'immenses bonds jusqu\'à l\'épuisement', 'S\'arrêter puis sprinter uniquement en descente', 'Bloquer sa respiration'],
      tip: 'Garde un EFFORT constant en côte : foulées plus courtes et dynamiques avec aide des bras pour franchir le sommet sans t\'épuiser !',
      takeaway: 'dans les côtes du CdL Mile, raccourcir la foulée et maintenir un effort régulier évite l\'épuisement'
    },
    pm06: {
      badge: 'Stratégie face au Vent',
      prompt: 'Face à un fort VENT DE FACE sur le CdL Mile, comment économiser intelligemment ton énergie ?',
      options: ['Se placer légèrement abrité derrière un coureur à ton allure et rester compact', 'Écarter grand les bras comme une voile', 'Sprinter deux fois plus fort face au vent', 'Regarder ses chaussures tout du long'],
      tip: 'S\'abriter derrière un coureur de même allure coupe la résistance de l\'air et garde de l\'énergie pour le final !',
      takeaway: 's\'abriter derrière un coureur à son allure face au vent réduit la résistance de l\'air et économise l\'énergie'
    },
    pm07: {
      badge: 'Negative Split',
      prompt: 'Que signifie courir en « NEGATIVE SPLIT » sur un 1500 m sur piste ?',
      options: ['Courir la deuxième moitié légèrement PLUS VITE que la première', 'Courir en arrière au dernier tour', 'Ralentir à chaque tour', 'S\'arrêter à mi-course'],
      tip: 'De nombreux records sont battus en allure régulière ou en negative split : départ maîtrisé et fin de course puissante !',
      takeaway: 'un negative split consiste à courir la deuxième moitié de la course légèrement plus vite que la première'
    },
    pm08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons pour lesquelles ton temps au 1500 m au centre sportif est généralement BIEN plus rapide qu\'au CdL Mile.',
      options: ['Le 1500 m est 109 m plus court et totalement plat', 'La piste synthétique ferme restitue l\'énergie contrairement au sol mou/vent/côtes', 'La piste du centre sportif descend tout du long', 'Le vélo est autorisé au centre sportif'],
      tip: 'Distance plus courte (1500 m vs 1609 m), parcours plat et piste synthétique dynamique expliquent l\'écart de chrono !',
      takeaway: 'le 1500 m au centre sportif est plus rapide que le CdL Mile grâce aux 109 m en moins, au plat et à la piste synthétique'
    },
    pm09: {
      badge: 'Calcul d\'Allure (Maths)',
      prompt: 'Ton objectif au centre sportif est de courir 1500 m (3,75 tours) en exactement 6 min 00 (360 s) à allure RÉGULIÈRE. Combien doit durer chaque tour de 400 m (Maths) ?',
      options: ['96 secondes (1 min 36 par tour)', '60 secondes (1 min 00 par tour)', '120 secondes (2 min 00 par tour)', '45 secondes par tour'],
      tip: '360 secondes ÷ 3,75 tours = 96 secondes (1 min 36) par tour de 400 m — soit 24 secondes aux 100 m !',
      takeaway: 'courir 1500 m en 6 min 00 à allure régulière correspond à des tours de 400 m en 1 min 36 (96 s)'
    },
    pm10: {
      badge: 'Biomécanique du Sol',
      prompt: 'Pourquoi courir sur l\'herbe SOUPLE du CdL Mile fatigue-t-il davantage les mollets que la piste ferme du centre sportif ?',
      options: ['Le sol mou se déforme sous le pied et absorbe une partie de l\'énergie de poussée', 'L\'herbe augmente la gravité', 'La piste synthétique aimante les chaussures', 'L\'herbe bloque l\'oxygène'],
      tip: 'Un sol mou absorbe une part de chaque impulsion (dissipation d\'énergie), demandant plus d\'effort aux mollets et chevilles !',
      takeaway: 'un sol souple absorbe une partie de l\'énergie de poussée et sollicite davantage les muscles des jambes'
    },
    pm11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la gestion d\'allure en demi-fond est FAUSSE ?',
      options: ['Partir à allure de sprint maximal sur les 300 premiers mètres d\'un 1500 m est optimal', 'Une allure régulière ou en léger negative split donne les meilleurs temps', 'Sur un parcours vallonné comme le CdL Mile, on gère à l\'EFFORT constant', 'Garder de l\'énergie pour accélérer sur les 200 derniers mètres est efficace'],
      tip: 'Partir à vitesse maximale dès le début provoque une fatigue précoce — la régularité et le contrôle paient toujours !',
      takeaway: 'gérer son allure régulièrement (ou à l\'effort constant en côte) est bien plus efficace qu\'un départ en sprint'
    },
    pm12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation comparant le CdL Mile et le 1500 m est FAUSSE ?',
      options: ['Les deux courses font exactement la même distance (1500 m)', 'Le CdL Mile fait ~1609 m, soit 109 m de plus que le 1500 m', 'Vent, côtes et sol mou rendent le CdL Mile plus tactique', 'La piste de 400 m facilite le contrôle des temps de passage'],
      tip: 'Un mile mesure 1 609 mètres (109 m de plus que le 1500 m), avec en plus le vent, le relief et le sol souple !',
      takeaway: 'le CdL Mile (1 609 m) est plus long de 109 m que le 1500 m et ajoute vent, côtes et sol souple'
    },
    jt01: {
      badge: 'Zones Saut en Longueur',
      prompt: 'Observe le schéma du saut en longueur. Quelle zone numérotée est la ZONE D\'APPEL VALABLE où ton pied doit pousser sans mordre ?',
      options: ['Zone 1 (sur ou avant la planche d\'appel)', 'Zone 2 (au-delà de la ligne de faute)', 'Zone 3 (dans le bac à sable)', 'N\'importe où dans le sable'],
      tip: 'La Zone 1 est la planche d\'appel valable — dépasser la Zone 2 (ligne de faute) annule le saut !',
      takeaway: 'en saut en longueur, l\'appel doit se faire sur ou avant la planche sans franchir la ligne de faute'
    },
    jt02: {
      badge: 'Sports Day CDL',
      prompt: 'Quelles TROIS épreuves composent le Sports Day du Collège au Collège du Léman ?',
      options: ['Lancer de balle, Saut en longueur & Sprint 50 m (finale 60 m)', 'Javelot, Perche & 10 000 m', 'Poids, Disque & Marteau', 'Natation, Cyclisme & Aviron'],
      tip: 'Le Sports Day du CDL réunit Lancer de balle, Saut en longueur et Sprint 50 m (finale 60 m) !',
      takeaway: 'le Sports Day du CDL comprend le lancer de balle, le saut en longueur et le sprint 50 m (finale 60 m)'
    },
    jt03: {
      badge: 'Position Lancer de Balle',
      prompt: 'Pour réussir un LANCER DE BALLE au Sports Day, comment ton corps doit-il être orienté au début du geste ?',
      options: ['De profil par rapport à la cible, en avançant le pied opposé', 'Complètement dos au terrain', 'Pieds joints face au terrain', 'Assis sur l\'herbe'],
      tip: 'Se placer de profil puis avancer le pied opposé permet de dérouler hanches, buste et bras pour lancer bien plus loin !',
      takeaway: 'un bon lancer de balle démarre de profil en avançant le pied opposé pour enchaîner rotation des hanches et du bras'
    },
    jt04: {
      badge: 'Réflexe Rapide',
      prompt: 'En SAUT EN HAUTEUR (Fosbury Flop sur gros tapis mousse), la course d\'élan suit-elle une COURBE EN « J » plutôt qu\'une ligne droite ?',
      options: ['Oui — une course d\'élan courbe en J', 'Non — tout droit face à la barre'],
      tip: 'La courbe en J oriente naturellement le corps pour passer dos à la barre en sécurité sur le tapis !',
      takeaway: 'en saut en hauteur (Fosbury Flop), la course d\'élan décrit une courbe en J'
    },
    jt05: {
      badge: 'Réception Longueur',
      prompt: 'En saut en longueur (Zone 3), tes talons touchent à 4,10 m mais tu poses la main en arrière dans le sable à 3,60 m. Quelle distance est mesurée ?',
      options: ['3,60 m (la marque la PLUS PROCHE de la planche d\'appel !)', '4,10 m (la marque la plus loin)', 'La moyenne (3,85 m)', '5,00 m'],
      tip: 'On mesure TOUJOURS la marque la plus proche de la planche — projette donc les bras et le buste vers l\'AVANT à la réception !',
      takeaway: 'en saut en longueur, on mesure à la marque la plus proche de la planche : il faut toujours basculer vers l\'avant'
    },
    jt06: {
      badge: 'Angle d\'Envol',
      prompt: 'Observe les 3 trajectoires de lancer de balle. Quel numéro (~40°–45°) donne la PLUS GRANDE distance horizontale ?',
      options: ['Arc 2 (angle moyen-haut ~45°)', 'Arc 1 (trop bas / tendu ~15°)', 'Arc 3 (trop vertical ~75°)', 'Les trois retombent exactement au même endroit'],
      tip: 'L\'Arc 1 retombe trop vite et l\'Arc 3 monte trop haut sans avancer — l\'Arc 2 (~40°–45°) maximise la portée !',
      takeaway: 'lâcher la balle autour de 40°–45° (Arc 2) optimise la distance horizontale du lancer'
    },
    jt07: {
      badge: 'Phases du Saut',
      prompt: 'Quelles sont les QUATRE phases dans l\'ordre d\'un saut en longueur réussi ?',
      options: ['1. Course d\'élan → 2. Impulsion → 3. Suspension (vol) → 4. Réception', '1. Réception → 2. Impulsion → 3. Marche → 4. Élan', '1. Lancer → 2. Attraper → 3. Tourner → 4. S\'asseoir', '1. S\'arrêter à la planche → 2. Sauter pieds joints'],
      tip: 'Course d\'élan rythmée, impulsion dynamique sur un pied, suspension équilibrée et réception groupée vers l\'avant !',
      takeaway: 'les quatre phases du saut en longueur sont Course d\'élan, Impulsion, Suspension et Réception'
    },
    jt08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX conseils clés pour réussir son impulsion sur la planche en longueur sans mordre.',
      options: ['Utiliser une marque d\'élan précise et regarder devant (pas ses pieds)', 'Arriver vite et de façon contrôlée pour pousser sur UN pied', 'Ralentir jusqu\'à marcher devant la planche', 'Sauter à deux pieds joints'],
      tip: 'Regarder la planche casse la vitesse et l\'impulsion — fais confiance à ta marque d\'élan et pousse haut sur UN pied !',
      takeaway: 'une marque d\'élan précise et le regard vers l\'avant permettent une impulsion rapide sur un pied sans mordre'
    },
    jt09: {
      badge: 'Mécanique d\'Impulsion',
      prompt: 'En saut en longueur, pourquoi faut-il projeter le GENOU LIBRE et les BRAS vivement VERS LE HAUT à l\'impulsion ?',
      options: ['Convertir la vitesse horizontale en hauteur et temps de vol', 'Retomber plus près de la planche', 'Freiner les bras en l\'air', 'Éviter d\'atteindre le sable'],
      tip: 'Un grand saut combine vitesse horizontale ET élévation verticale pour rester plus longtemps en suspension !',
      takeaway: 'projeter le genou libre et les bras vers le haut à l\'impulsion augmente la hauteur et le temps de suspension'
    },
    jt10: {
      badge: 'Physique de la Hauteur',
      prompt: 'En saut en hauteur, pourquoi s\'incline-t-on légèrement vers l\'INTÉRIEUR du virage lors de la courbe en J ?',
      options: ['À l\'impulsion, se redresser depuis cette inclinaison crée une rotation naturelle au-dessus de la barre', 'Pour regarder ses chaussures', 'Pour passer sous la barre', 'Pour freiner avant le saut'],
      tip: 'L\'inclinaison dans la courbe crée l\'élan rotatif qui bascule naturellement le corps dos à la barre à l\'impulsion !',
      takeaway: 's\'incliner vers l\'intérieur dans la courbe en J génère la rotation qui fait passer le corps au-dessus de la barre'
    },
    jt11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le SAUT EN LONGUEUR est FAUSSE ?',
      options: ['Après la réception, il faut ressortir du sable en marchant EN ARRIÈRE vers la planche', 'Il faut sortir du bac à sable par l\'AVANT', 'L\'appel se fait sur UN pied sans mordre la ligne', 'La mesure se prend à la marque la plus proche de la planche'],
      tip: 'Ressortir par l\'arrière laisse des traces plus proches de la planche (ou annule l\'essai) — sors TOUJOURS par l\'avant du bac !',
      takeaway: 'après un saut en longueur, il faut toujours sortir du bac à sable vers l\'avant et jamais vers la planche'
    },
    jt12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le LANCER DE BALLE et la HAUTEUR est FAUSSE ?',
      options: ['En saut en hauteur, on a le droit de prendre appel à DEUX pieds en même temps', 'En saut en hauteur, l\'appel doit obligatoirement se faire sur UN pied', 'Au lancer de balle, franchir la ligne de lancer est une faute', 'Au lancer, enchaîner rotation des hanches puis des épaules accélère le bras'],
      tip: 'En saut en hauteur, le règlement impose strictement un appel sur UN SEUL pied — un appel à deux pieds est faute !',
      takeaway: 'en saut en hauteur, l\'appel doit obligatoirement se faire sur un seul pied'
    },
    sf01: {
      badge: 'Sécurité Lancer #1',
      prompt: 'Même si on lance uniquement des balles en EPS, quelle est la RÈGLE D\'OR N° 1 de sécurité pour toute séance de lancer ?',
      options: ['Lancer UNIQUEMENT au signal du prof et ramasser TOUS ENSEMBLE au coup de sifflet', 'Courir chercher sa balle pendant que les autres lancent encore', 'Lancer vers ses camarades pour tester leurs réflexes', 'Regarder depuis la zone de chute'],
      tip: 'Un signal clair pour lancer, personne dans la zone tant que toutes les balles ne sont pas tombées et que le prof n\'a pas sifflé !',
      takeaway: 'aux lancers, on ne lance qu\'au signal du professeur et on ramasse tous ensemble après le feu vert'
    },
    sf02: {
      badge: 'Retour Sécurisé',
      prompt: 'Après avoir ramassé ta balle dans la zone de chute au coup de sifflet, comment dois-tu la ramener à la ligne de lancer ?',
      options: ['La porter à la main en revenant (ne JAMAIS la relancer vers le groupe !)', 'La lancer très fort vers les camarades qui attendent', 'La frapper au pied en l\'air', 'La laisser sur le terrain'],
      tip: 'Relancer les balles vers le groupe qui attend est très dangereux — on les rapporte toujours à la main !',
      takeaway: 'il faut toujours rapporter les balles à la main vers la ligne de lancer et ne jamais les relancer'
    },
    sf03: {
      badge: 'Entretien du Bac à Sable',
      prompt: 'Pourquoi RATISSE-t-on le bac à sable de saut en longueur avant et entre les sauts ?',
      options: ['Garder une réception souple et sûre, et bien voir la nouvelle marque à mesurer', 'Rendre le sable dur comme du béton', 'Allonger le bac de 2 mètres', 'Effacer la planche d\'appel'],
      tip: 'Un sable souple et ratissé amortit bien les réceptions et permet de lire précisément la marque du saut !',
      takeaway: 'ratisser le bac à sable assure une réception souple et permet de mesurer précisément chaque nouvel essai'
    },
    sf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Avant de traverser une piste d\'athlétisme active au centre sportif, dois-tu TOUJOURS regarder des deux côtés (surtout vers les sprinteurs) ?',
      options: ['Oui — regarder des deux côtés comme une route', 'Non — un sprinteur s\'arrête instantanément'],
      tip: 'Un sprinteur lancé à pleine vitesse ne peut pas s\'arrêter net : on traverse une piste avec la même vigilance qu\'une route !',
      takeaway: 'il faut toujours regarder des deux côtés avant de traverser une piste active'
    },
    sf05: {
      badge: 'Mesure Précise',
      prompt: 'Pour mesurer un saut en longueur au décamètre, où place-t-on le ZÉRO (0,00 m) du ruban ?',
      options: ['Sur la marque la plus proche dans le sable, tendu vers le bord avant de la planche', 'Au tout début de la course d\'élan', 'Tout au fond du bac à sable', 'Au niveau des épaules du sauteur'],
      tip: 'On place le 0,00 m sur la marque la plus proche dans le sable et on lit la mesure au bord avant de la planche !',
      takeaway: 'en longueur, on place le 0,00 m à la marque la plus proche dans le sable et on lit au bord avant de la planche'
    },
    sf06: {
      badge: 'Faute au Lancer',
      prompt: 'Au lancer de balle du Sports Day, tu réussis un lancer énorme, mais ton élan fait passer ton pied AU-DELÀ de la ligne de lancer. Quelle est la décision ?',
      options: ['Essai mordu (faute) — il faut rester derrière la ligne', 'Essai valable avec 1 m de bonus', 'On mesure depuis le pied avancé', '1re place automatique'],
      tip: 'Maîtrise ton équilibre en fin de geste pour rester derrière la ligne : mordre la ligne annule le lancer !',
      takeaway: 'au lancer de balle, marcher sur ou au-delà de la ligne pendant le lancer ou le freinage annule l\'essai'
    },
    sf07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité essentielles avant le saut en hauteur ou le lancer de balle en EPS.',
      options: ['Les lanceurs en attente restent bien DERRIÈRE la ligne de sécurité', 'Le tapis de hauteur est épais, bien placé et dégagé de tout objet dur', 'Les spectateurs s\'assoient dans la zone de chute', 'Chacun lance quand il veut sans attendre'],
      tip: 'Placer le groupe derrière la zone d\'attente et vérifier les tapis de hauteur évite tout accident !',
      takeaway: 'les élèves en attente restent derrière la ligne de sécurité et les tapis de hauteur doivent être dégagés'
    },
    sf08: {
      badge: 'Ligne d\'Arrivée',
      prompt: 'Dans une finale de 60 m très serrée au Sports Day, QUELLE partie du corps déclenche officiellement le passage de la ligne d\'arrivée ?',
      options: ['Le buste / torse (et NON la tête, les bras ou les mains !)', 'Le bout des doigts tendus', 'La pointe de la chaussure', 'Le sommet du crâne'],
      tip: 'C\'est pour cela que les sprinteurs « cassent » le buste en avant sur la ligne : seul le TORSE compte officiellement !',
      takeaway: 'en course, l\'arrivée est officiellement jugée au passage du torse (buste) sur la ligne'
    },
    sf09: {
      badge: 'Secteur de Lancer',
      prompt: 'Pourquoi les lancers (balle, javelot, poids) utilisent-ils un secteur en V délimité avec de larges zones tampons sur les côtés ?',
      options: ['Sécuriser les lancers déviés et délimiter clairement les essais valables', 'Faire rebondir la balle plus loin', 'Permettre aux coureurs de passer juste à côté', 'Obliger à lancer à la verticale'],
      tip: 'Le secteur en V et ses zones tampons protègent tout le monde des lancers déviés et indiquent la zone valide !',
      takeaway: 'le secteur en V avec zones tampons délimite les essais valables et sécurise les lancers déviés'
    },
    sf10: {
      badge: 'Règle de la Barre',
      prompt: 'En saut en hauteur, tu franchis la barre, elle vibre légèrement après un léger frôlement mais RESTE sur les taquets. L\'essai est-il réussi ?',
      options: ['Oui — tant que la barre reste sur les taquets, l\'essai est valable !', 'Non — le moindre frôlement est faute', 'Seulement avec un appel à deux pieds', 'Il faut ressauter aussitôt'],
      tip: 'Effleurer la barre est autorisé : l\'essai n\'est manqué que si la barre tombe des taquets !',
      takeaway: 'en saut en hauteur, frôler la barre reste valable tant qu\'elle ne tombe pas des taquets'
    },
    sf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de sécurité aux lancers est FAUSSE ?',
      options: ['Si ta balle tombe court, cours vite la chercher pendant que le voisin lance', 'Attendre que tous aient lancé et que le prof siffle le ramassage', 'Rapporter la balle à la main sans la relancer', 'Attendre bien derrière la ligne de lancer'],
      tip: 'Ne JAMAIS entrer dans la zone de chute tant que quelqu\'un lance encore — même une balle légère peut blesser un œil !',
      takeaway: 'il ne faut jamais entrer dans la zone de lancer tant que tous les essais ne sont pas terminés et signalés'
    },
    sf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle d\'arbitrage en athlétisme est FAUSSE ?',
      options: ['Tendre la main en premier au-dessus de la ligne fait gagner le sprint', 'C\'est le passage du torse sur la ligne qui juge l\'arrivée', 'Sur 1500 m, les coureurs se rabattent à la corde plutôt que de rester en couloir', 'En longueur, 3 essais mordus ne donnent aucune performance mesurée'],
      tip: 'Tendre le bras ne sert à rien — seul le torse (buste) compte pour franchir officiellement la ligne d\'arrivée !',
      takeaway: 'seul le torse — jamais une main tendue — détermine officiellement l\'arrivée d\'une course'
    },
    sw01: {
      badge: 'Filières Énergétiques',
      prompt: 'Un sprint de 50 m/60 m dure moins de 10 s, alors que le 1500 m et le CdL Mile durent 5 à 9 minutes. Quelle filière domine pour chaque effort ?',
      options: ['50 m/60 m = Anaérobie (puissance rapide) ; 1500 m/CdL Mile = Majoritairement Aérobie (oxygène)', 'Les deux sans oxygène', '50 m/60 m = Aérobie ; 1500 m = 100 % Anaérobie', 'Aucune filière musculaire'],
      tip: 'Les sprints courts mobilisent la filière anaérobie explosive, tandis que le 1500 m et le CdL Mile reposent surtout sur l\'endurance aérobie !',
      takeaway: 'le sprint 50/60 m mobilise la filière anaérobie, tandis que le 1500 m et le CdL Mile reposent surtout sur l\'aérobie'
    },
    sw02: {
      badge: 'Lien Panthers Challenge',
      prompt: 'Quelles TROIS épreuves du Panthers Fitness Challenge sont liées le PLUS directement à l\'Athlétisme ?',
      options: ['Sprint 60 m, Saut en longueur sans élan & Course de 1500 m', 'Slackline, Sit & Reach & Préhension uniquement', 'Planche et pompes uniquement', 'Aucune'],
      tip: 'Le Panthers Fitness Challenge évalue directement les piliers de l\'athlétisme : 60 m (vitesse), saut sans élan (puissance) et 1500 m (endurance) !',
      takeaway: 'le Panthers Fitness Challenge relie directement l\'athlétisme via le 60 m, le saut sans élan et le 1500 m'
    },
    sw03: {
      badge: 'Stars Suisses',
      prompt: 'Quelles célèbres sœurs sprinteuses suisses ont remporté des médailles européennes pour la Suisse sur 100 m/200 m et 100 m haies ?',
      options: ['Mujinga & Ditaji Kambundji', 'Serena & Venus Williams', 'Simone & Adria Biles', 'Tanja Hüberli & Nina Brunner'],
      tip: 'Mujinga Kambundji (championne du monde indoor du 60 m et d\'Europe du 200 m) et sa sœur Ditaji (100 m haies) font briller l\'athlétisme suisse !',
      takeaway: 'les sœurs suisses Mujinga et Ditaji Kambundji brillent au plus haut niveau en sprint et sur les haies'
    },
    sw04: {
      badge: 'Réflexe Rapide',
      prompt: 'La légende jamaïcaine Usain Bolt détient-elle toujours le record du monde masculin du 100 m en 9,58 secondes (établi à Berlin en 2009) ?',
      options: ['Oui — 9,58 secondes (2009)', 'Non — le record est de 15,00 secondes'],
      tip: 'Usain Bolt a couru en 9,58 s en 2009, atteignant une vitesse de pointe proche de 44,7 km/h !',
      takeaway: 'Usain Bolt a établi le record du monde du 100 m en 9,58 secondes en 2009'
    },
    sw05: {
      badge: '3e Loi de Newton',
      prompt: 'En Physique, comment la 3e LOI DE NEWTON (action-réaction) propulse-t-elle un sprinteur au départ ou un sauteur en longueur sur la planche ?',
      options: ['Pousser FORT vers le bas et l\'arrière dans la piste génère une réaction vers le haut et l\'avant', 'Poser le pied doucement crée plus de force', 'La gravité pousse vers l\'avant', 'La résistance de l\'air tire vers l\'arrivée'],
      tip: 'Plus tu pousses fort et vite contre la piste ferme, plus la force de réaction du sol te propulse vers l\'avant et le haut !',
      takeaway: 'selon la 3e loi de Newton, pousser fort vers le bas et l\'arrière contre la piste propulse le coureur vers l\'avant'
    },
    sw06: {
      badge: 'Physique du Lancer',
      prompt: 'Observe les arcs du lancer de balle. En plus de l\'angle (~40°–45°), quel AUTRE facteur a le PLUS GRAND impact sur la distance du lancer (Sciences) ?',
      options: ['La vitesse d\'envol (vitesse de la balle au lâcher)', 'La couleur de la balle', 'La marque des chaussettes', 'Fermer les yeux au lâcher'],
      tip: 'En physique des projectiles, la portée dépend du carré de la vitesse d\'envol : accélérer le bras grâce aux hanches gagne de nombreux mètres !',
      takeaway: 'la vitesse d\'envol combinée à un angle d\'environ 40°–45° détermine principalement la distance du lancer'
    },
    sw07: {
      badge: 'Mile Historique (1954)',
      prompt: 'En mai 1954 sur une piste en cendrée à Oxford, qui est devenu le PREMIER humain à passer sous la barre des 4 minutes au Mile (3 min 59 s 4) ?',
      options: ['Roger Bannister', 'Usain Bolt', 'Pierre de Coubertin', 'Jesse Owens'],
      tip: 'Roger Bannister a couru en 3 min 59 s 4 en 1954 aidé par deux lièvres — prouvant que cette barrière jugée impossible pouvait tomber !',
      takeaway: 'Roger Bannister a été le premier coureur sous les 4 minutes au Mile (3 min 59 s 4) en 1954'
    },
    sw08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités physiques ESSENTIELLES pour un sauteur en longueur.',
      options: ['Vitesse (course d\'élan rapide et maîtrisée)', 'Puissance explosive des jambes à l\'impulsion', 'Tenir une planche de 5 minutes uniquement', 'Force de préhension des mains uniquement'],
      tip: 'Le saut en longueur associe une vitesse maximale contrôlée sur l\'élan et une impulsion explosive sur la planche !',
      takeaway: 'le saut en longueur associe principalement vitesse sur l\'élan et puissance explosive à l\'impulsion'
    },
    sw09: {
      badge: 'Maths du Sports Day',
      prompt: 'Au Sports Day du CDL, les séries font 50 m et la finale 60 m. De quel POURCENTAGE la finale de 60 m est-elle plus longue que la série de 50 m (Maths) ?',
      options: ['20 % plus longue (10 m ÷ 50 m)', '10 % plus longue', '50 % plus longue', '5 % plus longue'],
      tip: '60 m − 50 m = 10 m de plus ; 10 ÷ 50 = 0,20 = 20 % plus longue — maintenir sa vitesse relâchée devient encore plus clé en finale !',
      takeaway: 'la finale de 60 m du Sports Day est 20 % plus longue que les séries de 50 m'
    },
    sw10: {
      badge: 'Calcul de Vitesse',
      prompt: 'Un collégien court son 50 m en 8,0 secondes. Quelle est sa vitesse moyenne en mètres par seconde (Vitesse = Distance ÷ Temps) ?',
      options: ['6,25 m/s', '4,0 m/s', '12,5 m/s', '400 m/s'],
      tip: 'Vitesse = 50 m ÷ 8,0 s = 6,25 m/s (soit 22,5 km/h de moyenne départ arrêté) !',
      takeaway: 'la vitesse moyenne est égale à la distance divisée par le temps (ex. 50 m ÷ 8,0 s = 6,25 m/s)'
    },
    sw11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation de Physique sur l\'athlétisme est FAUSSE ?',
      options: ['Lancer une balle presque à la verticale à 85° donne la plus grande distance horizontale', 'Un angle d\'environ 40°–45° équilibre hauteur et vitesse horizontale', 'Pousser plus fort dans la piste augmente la propulsion vers l\'avant (3e loi de Newton)', 'L\'herbe molle absorbe plus d\'énergie de poussée qu\'une piste synthétique'],
      tip: 'Lancer à 85° envoie la balle très haut mais très près au sol — vise environ 40°–45° pour lancer loin !',
      takeaway: 'lancer trop verticalement réduit la portée : un angle d\'environ 40°–45° maximise la distance au sol'
    },
    sw12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'athlétisme mondial est FAUSSE ?',
      options: ['Personne n\'a jamais couru un mile en moins de 4 minutes', 'Roger Bannister a battu la barre des 4 minutes au mile en 1954', 'La Kényane Faith Kipyegon détient les records du monde féminins du 1500 m et du Mile', 'Le Suédois Mondo Duplantis a dépassé 6,20 m au saut à la perche'],
      tip: 'Depuis Roger Bannister en 1954 (3 min 59 s 4), des milliers de coureurs ont franchi cette barre — le record masculin est de 3 min 43 s 13 !',
      takeaway: 'Roger Bannister a franchi les 4 minutes au Mile en 1954, et les stars actuelles incluent Faith Kipyegon et Mondo Duplantis'
    }
  }
};
