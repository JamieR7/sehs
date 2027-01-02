// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Track & Field (CDL Mile) — mss/track/fr.js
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
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: "2. ⏱️ Quel est ton niveau de confiance en Athlétisme ? Choisis ton chrono :",
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide d\'Athlétisme →',
    refCalloutSub: "L'essentiel des 5 axes (sprints & relais, allure CDL Mile & 1500 m, sauts & lancers, sécurité et sciences) avant de commencer.",
    clickToOpen: 'OUVRIR',
    startRunPrefix: 'DÉMARRER LA MANCHE',
    questionsLabel: '10 QUESTIONS',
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
    lockedDiaryBtn: "🔒 Termine la Manche 2 pour débloquer ta Fiche Capture d'Écran (itslearning)",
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
    linksPlaceholder: "ex. La 3e loi de Newton et l'angle de 45° rejoignent les Sciences, les temps de tour du 1500 m rejoignent les Maths, et le 60 m/SLJ/1500 m le Panthers Challenge...",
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
    sprints_relays: '1. Sprints, Départs & Relais (12)',
    pacing_mile: '2. Allure, CDL Mile & 1500 m (12)',
    jumps_throws: '3. Longueur, Hauteur & Lancer (12)',
    safety_officiating: '4. Sécurité, Règles & Mesures (12)',
    science_world: '5. Sciences, Forme & Monde (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🏃', title: 'Scout des Bras', prompt: "Observe les sprinteurs pendant 20 secondes : repère UN camarade qui pompe ses bras pliés droit « joue-hanche » avec les épaules relâchées !" },
    { emoji: '⏱️', title: "Détective d'Allure", prompt: "Observe une course de demi-fond pendant 20 secondes : remarque qui démarre sur un rythme fluide au lieu de sprinter les 100 premiers mètres." },
    { emoji: '🏖️', title: 'Juge de Longueur', prompt: "Observe le sautoir en longueur pendant 20 secondes : vérifie que les sauteurs poussent sur UN pied à la planche et tombent vers l'AVANT !" },
    { emoji: '🛡️', title: 'Commissaire Sécurité Lancer', prompt: "Observe la zone de lancer pendant 20 secondes : vérifie que tout le monde lance uniquement au signal, attend derrière la ligne et rapporte les balles à la main." }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Sprinting, Starts & Relay Handovers -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • 50 m/60 m &amp; Relais</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sprints, Départs &amp; Relais</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Technique de Sprint :</strong> Départ bas penché → redressement progressif ; bras pliés à 90° dans l'axe <strong>joue-hanche</strong> ; appuis sur la plante des pieds ; visage/épaules relâchés ; rester dans son couloir et courir <strong>au-delà</strong> de la ligne.</li>
        <li>• <strong>Sports Day &amp; Relais sur Piste :</strong> Le Sports Day propose des <strong>séries de 50 m (finale 60 m)</strong> (pas de relais au Sports Day). En relais 4×100 m classique, le partant accélère tôt pour passer main à main dans la zone de 30 m (alternance Droite → Gauche ; jamais lancer !).</li>
      </ul>
    </div>

    <!-- 2. Pacing, CdL Mile & 1500m -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⏱️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Stratégie Demi-Fond</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Allure, CDL Mile &amp; 1500 m</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>CDL Mile vs 1500 m Centre Sportif :</strong> Le <strong>1500 m</strong> = <strong>3,75 tours</strong> sur piste synthétique plate de 400 m (temps réguliers, ex. 6:00 = 1:36/tour). Le <strong>CDL Mile (~1 609 m)</strong> fait 109 m de plus avec un tracé <strong>sinueux (virages), vallonné et souple sous les pieds</strong>.</li>
        <li>• <strong>Allure Intelligente :</strong> Vise une allure régulière ou un léger <strong>negative split</strong> ; raccourcis ta foulée et garde un effort constant dans les côtes et les virages serrés.</li>
      </ul>
    </div>

    <!-- 3. Long Jump, High Jump & Ball Throw -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🏖️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Technique Concours</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Longueur, Hauteur &amp; Lancer de Balle</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Saut en Longueur :</strong> <strong>Cours vite, saute haut !</strong> Élan → Impulsion (1 pied, genou libre et bras vers le HAUT) → Envol → Réception. Mesuré à la <strong>trace la plus proche</strong> — tombe toujours vers l'<strong>avant</strong> et sors vers l'avant !</li>
        <li>• <strong>Lancer de Balle &amp; Hauteur :</strong> Lancer = de profil, pied opposé devant, <strong>pointer haut</strong> avec le bras libre, <strong>démarrer par les hanches</strong> → fouetté des épaules, angle <strong>~40°–45°</strong>. Hauteur = courbe en J, <strong>impulsion sur 1 pied</strong>, Fosbury Flop sur gros tapis.</li>
      </ul>
    </div>

    <!-- 4. Throwing Safety, Rules & Measuring -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Sécurité &amp; Règles</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sécurité Lancer, Règles &amp; Mesures</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sécurité Lancer :</strong> Lancer UNIQUEMENT au signal du prof ; attendre derrière la ligne de sécurité ; ramasser UNIQUEMENT tous ensemble au sifflet ; toujours <strong>rapporter les balles à la main</strong> (jamais les relancer !).</li>
        <li>• <strong>Règles &amp; Mesures :</strong> Arrivée sprint = passage du <strong>torse</strong> ; Longueur (Sports Day) = mesurée depuis l'endroit où le pied quitte le sol dans la zone d'appel (bord arrière si derrière ; devant = essai nul) jusqu'à la trace la plus proche ; ratisser entre les sauts ; regarder des deux côtés pour traverser une piste.</li>
      </ul>
    </div>

    <!-- 5. Track Science, Fitness & World Athletics -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Physique, Panthers &amp; Icônes</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sciences, Forme &amp; Athlétisme Mondial</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sciences &amp; Liens Panthers :</strong> 50 m/60 m = anaérobie ; 1500 m/CDL Mile = surtout aérobie ; 3e loi de Newton pour la poussée ; vitesse de sortie + angle ~45° pour la portée ; liens directs Panthers <strong>60 m, Saut sans élan et 1500 m</strong>.</li>
        <li>• <strong>Athlétisme Mondial :</strong> <strong>Roger Bannister</strong> (1er mile sous 4:00, 1954), <strong>Usain Bolt</strong> (9,58 s au 100 m, Mondiaux de Berlin 2009), les Suissesses <strong>Mujinga &amp; Ditaji Kambundji</strong>, <strong>Faith Kipyegon</strong> et <strong>Mondo Duplantis</strong>.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    sr01: {
      badge: 'Sports Day CDL',
      prompt: 'Lors du Sports Day du Collège du Léman, quelle est la distance des séries de sprint — et celle de la FINALE ?',
      options: ['Séries de 50 m et finale de 60 m', 'Séries de 100 m et finale 400 m', 'Séries de 20 m et finale de 20 m', 'Séries de 800 m et finale 1500 m'],
      tip: 'Le Sports Day du CDL propose des séries de 50 m puis une finale de 60 m — avec le Saut en longueur et le Lancer de balle !',
      takeaway: 'au Sports Day du CDL, les séries de sprint font 50 m et la finale fait 60 m'
    },
    sr02: {
      badge: 'Action des Bras',
      prompt: 'En sprint à pleine vitesse, comment tes bras doivent-ils bouger pour te propulser vers l\'avant ?',
      options: ['Pliés ~90°, pompant joue-hanche', 'En croisant devant la poitrine', 'Pendant tout droit sur les côtés', 'Levés bien haut au-dessus tête'],
      tip: 'Pomper les bras pliés dans l\'axe « joue à hanche » garde ton buste droit et accélère la fréquence de tes jambes !',
      takeaway: 'un mouvement rapide des bras pliés à 90° dans l\'axe joue-hanche augmente la vitesse de sprint'
    },
    sr03: {
      badge: 'Appui au Sol',
      prompt: 'Sur un sprint de 50 m ou 60 m, quelle partie du pied doit toucher la piste pour un appui vif et dynamique ?',
      options: ['L\'avant-pied (plante des pieds)', 'Les talons à plat qui claquent', 'Les bords externes des chevilles', 'S\'arrêter pied plat à chaque pas'],
      tip: 'Courir sur la plante des pieds réduit le temps de contact au sol et agit comme un ressort dynamique !',
      takeaway: 'sprinter sur la plante des pieds réduit le temps de contact au sol pour accélérer plus vite'
    },
    sr04: {
      badge: 'Réflexe Rapide',
      prompt: 'Lors d\'un sprint de 50 m, 60 m ou 100 m, dois-tu rester dans TON propre couloir jusqu\'après la ligne d\'arrivée ?',
      options: ['Oui — rester dans son couloir', 'Non — rabattre couloir 1 direct'],
      tip: 'Sortir de son couloir en sprint risque de provoquer une collision et entraîne une disqualification !',
      takeaway: 'les sprinteurs doivent rester strictement dans leur couloir jusqu\'après la ligne d\'arrivée'
    },
    sr05: {
      badge: 'Phase de Mise en Action',
      prompt: 'Durant les 10 à 20 premiers mètres d\'un sprint (mise en action), comment l\'inclinaison de ton corps évolue-t-elle ?',
      options: ['Départ bas, puis redressement', 'Tout droit dès le premier appui', 'Rester penché regardant ses pieds', 'Se pencher en arrière pour freiner'],
      tip: 'Un buste bas incliné vers l\'avant dirige la poussée vers l\'arrière pour accélérer, avant de se redresser progressivement à pleine vitesse !',
      takeaway: 'en mise en action, on démarre penché vers l\'avant avant de se redresser progressivement'
    },
    sr06: {
      badge: 'Vitesse Relâchée',
      prompt: 'Pourquoi les entraîneurs demandent-ils de garder le visage, la mâchoire et les épaules RELÂCHÉS en finale de 60 m ?',
      options: ['La tension gaspille et ralentit', 'Se relâcher fait trottiner lent', 'Serrer les poings double vitesse', 'Hausser les épaules allonge pas'],
      tip: 'Regarde les sprinteurs olympiques au ralenti : des muscles relâchés se contractent et enchaînent beaucoup plus vite que des muscles crispés !',
      takeaway: 'garder le visage, la mâchoire et les épaules relâchés permet aux muscles de cycler plus vite en sprint'
    },
    sr07: {
      badge: 'Passage de Témoin',
      prompt: 'En relais 4×100 m, pourquoi le relayeur partant commence-t-il à accélérer AVANT que son coéquipier ne l\'atteigne ?',
      options: ['Pour passer le témoin à fond', 'Pour fuir son propre partenaire', 'Parce que rester immobile est faux', 'Pour se reposer avant le sprint'],
      tip: 'Égaliser les vitesses dans la zone de transmission de 30 m permet au témoin de filer sans jamais perdre d\'élan !',
      takeaway: 'le relayeur partant accélère tôt pour recevoir le témoin à pleine vitesse dans la zone de transmission'
    },
    sr08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX excellentes habitudes pour réussir ton meilleur chrono sur le 50 m ou 60 m du Sports Day.',
      options: ['Sprinter À FOND au-delà de la ligne', 'Monter les genoux & regarder droit', 'Regarder ses rivaux sur les côtés', 'Freiner 3 mètres avant l\'arrivée'],
      tip: 'Regarder sur le côté désaxe ta course et te ralentit — garde le regard fixe devant et cours à fond 2 mètres APRÈS la ligne !',
      takeaway: 'garder le regard droit devant et sprinter au-delà de la ligne d\'arrivée optimise son chrono'
    },
    sr09: {
      badge: 'Mécanique du Relais',
      prompt: 'En relais 4×100 m, pourquoi les équipes alternent-elles les mains (Coureur 1 main DROITE → Coureur 2 main GAUCHE → etc.) ?',
      options: ['Évite de changer de main en courant', 'Les gauchers ne sont pas autorisés', 'Le témoin est aimanté d\'un côté', 'Raccourcit la course de 50 mètres'],
      tip: 'Droite → Gauche → Droite → Gauche évite de perdre du temps ou de faire tomber le témoin en changeant de main à pleine vitesse !',
      takeaway: 'alterner les mains (Droite → Gauche) en relais 4×100 m évite de changer de main à pleine vitesse'
    },
    sr10: {
      badge: 'Science du Faux Départ',
      prompt: 'En championnat du monde, les starting-blocks détectent un FAUX DÉPART si un coureur réagit en moins de 0,100 seconde. Pourquoi ?',
      options: ['Réaction humaine impossible < 0,10 s', 'Les blocks cassent si trop rapide', 'Il faut attendre 1 seconde pleine', 'Le son va moins vite qu\'un coureur'],
      tip: 'Les neurosciences montrent que le temps de réaction auditif + musculaire humain prend au minimum ~0,100 s : plus vite signifie qu\'il a anticipé !',
      takeaway: 'un départ en moins de 0,100 s est un faux départ car la réaction auditive humaine ne peut être plus rapide'
    },
    sr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la technique de SPRINT est FAUSSE ?',
      options: ['Croiser les bras devant accélère', 'Pomper joue-hanche rythme jambes', 'Se redresser aide l\'accélération', 'Relâcher mâchoire aide la vitesse'],
      tip: 'Croiser les bras devant la poitrine fait vriller le buste et gaspille de l\'énergie — garde tes bras bien dans l\'axe avant-arrière !',
      takeaway: 'les bras doivent pomper droit devant-derrière, jamais en croisant la poitrine'
    },
    sr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les PASSAGES DE TÉMOIN en relais est FAUSSE ?',
      options: ['On peut lancer le témoin devant soi', 'Passage main à main dans la zone', 'Le témoin se place dans la paume', 'Si témoin tombe, on le ramasse sûr'],
      tip: 'Lancer le témoin est strictement INTERDIT et entraîne une disqualification immédiate — le passage doit se faire main à main !',
      takeaway: 'le témoin de relais doit toujours être transmis main à main dans la zone et jamais lancé'
    },
    pm01: {
      badge: 'CDL Mile vs 1500 m',
      prompt: 'Observe les 2 schémas de parcours. Quel numéro représente le CDL MILE (sinueux, vallonné et sur herbe souple) comparé au 1500 m sur piste ?',
      options: ['Schéma 2', 'Schéma 1', 'Les deux sont identiques', 'Aucun des deux'],
      tip: 'Le Schéma 1 est la piste synthétique plate du Centre Sportif (1500 m) ; le Schéma 2 est le CDL Mile — vallonné, sinueux et sur herbe souple !',
      takeaway: 'le CDL Mile est sinueux, vallonné et souple sous les pieds, alors que le 1500 m se court sur piste synthétique plate'
    },
    pm02: {
      badge: 'Distance sur Piste',
      prompt: 'Une piste d\'athlétisme standard au Centre Sportif mesure 400 m par tour. Combien de tours compte le 1500 m ?',
      options: ['3,75 tours (3¾ tours)', '2 tours', '5 tours', '10 tours'],
      tip: '400 m × 3,75 = 1500 m — on part donc 100 m devant la ligne d\'arrivée pour effectuer 3 tours et trois quarts !',
      takeaway: 'un 1500 m correspond à 3,75 (3¾) tours d\'une piste standard de 400 m'
    },
    pm03: {
      badge: 'Bases d\'Allure',
      prompt: 'Que se passe-t-il généralement sur un 1500 m ou le CDL Mile si tu sprintes les 200 premiers mètres à 100 % ?',
      options: ['Tu t\'effondres en seconde moitié', 'Tu restes frais et accélères tout', 'Cela garantit un record à coup sûr', 'Ton cœur reste à rythme de repos'],
      tip: 'Partir beaucoup trop vite vide tes réserves anaérobies dès le début — une allure régulière te mène bien plus vite à l\'arrivée !',
      takeaway: 'partir trop vite sur 1500 m ou le CDL Mile entraîne une grosse fatigue et un net ralentissement ensuite'
    },
    pm04: {
      badge: 'Réflexe Rapide',
      prompt: 'Un MILE (1 609 mètres) est-il légèrement PLUS LONG qu\'un 1500 m ?',
      options: ['Oui — 109 m de plus que 1500 m', 'Non — un mile fait moins de 1000 m'],
      tip: 'Un mile mesure 1 609 mètres — soit 109 m de plus que le 1500 m (un peu plus de 4 tours de piste de 400 m) !',
      takeaway: 'un mile (1 609 m) est 109 mètres plus long qu\'un 1500 m'
    },
    pm05: {
      badge: 'Stratégie en Côte',
      prompt: 'Dans les CÔTES du CDL Mile, quel est l\'ajustement d\'allure et de foulée le plus malin ?',
      options: ['Raccourcir la foulée & effort égal', 'Faire d\'immenses bonds en montée', 'S\'arrêter puis sprinter en descente', 'Retenir sa respiration jusqu\'en haut'],
      tip: 'Garde un EFFORT constant en montée : des pas plus courts et vifs avec les bras actifs te font passer la bosse sans te cramer !',
      takeaway: 'dans les côtes du CDL Mile, raccourcir la foulée et garder un effort constant évite de s\'épuiser'
    },
    pm06: {
      badge: 'Stratégie en Virages',
      prompt: 'Dans les virages serrés et le tracé sinueux du CDL Mile, quelle est la meilleure façon de garder ton rythme sans perdre d\'énergie ?',
      options: ['Raccourcir un peu & rester fluide', 'Sprinter large dans chaque virage', 'S\'arrêter net avant chaque tournant', 'Regarder ses chaussures en tournant'],
      tip: 'Raccourcir légèrement ta foulée dans les virages serrés sur herbe souple garde ton équilibre pour relancer proprement en sortie !',
      takeaway: 'raccourcir légèrement la foulée dans les virages sinueux du CDL Mile préserve l\'équilibre et la fluidité'
    },
    pm07: {
      badge: 'Negative Split',
      prompt: 'Que signifie courir en « NEGATIVE SPLIT » sur un 1500 m ?',
      options: ['2e moitié plus rapide que la 1re', 'Courir à reculons au dernier tour', 'Ralentir à chaque nouveau tour', 'S\'arrêter à mi-course pour souffler'],
      tip: 'De nombreux records du monde se courent en allure régulière ou en léger negative split — départ maîtrisé pour finir fort !',
      takeaway: 'un negative split consiste à courir la deuxième moitié de la course plus vite que la première'
    },
    pm08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons pour lesquelles ton temps au 1500 m sur piste est généralement BIEN plus rapide que ton temps au CDL Mile.',
      options: ['1500 m est 109 m plus court & plat', 'Piste ferme vs herbe, côtes & virages', 'La piste du Centre Sportif descend', 'Le vélo est autorisé sur la piste'],
      tip: 'Distance plus courte (1500 m vs 1609 m), zéro côte, virages réguliers et piste synthétique dynamique rendent le 1500 m bien plus rapide !',
      takeaway: 'le 1500 m sur piste est plus rapide que le CDL Mile car il est plus court de 109 m, plat et sur sol synthétique ferme'
    },
    pm09: {
      badge: 'Maths d\'Allure',
      prompt: 'Ton objectif au 1500 m (3,75 tours) est exactement 6:00 (360 secondes) à allure RÉGULIÈRE. Combien de temps par tour de 400 m (Maths) ?',
      options: ['96 secondes (1:36 par tour)', '60 secondes (1:00 par tour)', '120 secondes (2:00 par tour)', '45 secondes par tour'],
      tip: '360 secondes ÷ 3,75 tours = 96 secondes (1:36) par tour de 400 m — soit 24 secondes tous les 100 m !',
      takeaway: 'courir 1500 m en 6:00 à allure régulière demande 96 secondes (1:36) par tour de 400 m'
    },
    pm10: {
      badge: 'Biomécanique du Sol',
      prompt: 'Pourquoi courir sur l\'herbe SOUPLE du CDL Mile fatigue-t-il davantage les mollets que la piste synthétique ferme du Centre Sportif ?',
      options: ['Le sol mou absorbe la poussée', 'L\'herbe augmente la gravité', 'La piste attire tes chaussures', 'L\'herbe coupe l\'oxygène poumons'],
      tip: 'Un sol mou se déforme et absorbe une partie de chaque poussée, obligeant tes mollets, chevilles et muscles stabilisateurs à travailler plus !',
      takeaway: 'un sol souple absorbe une partie de l\'énergie de poussée et sollicite davantage les stabilisateurs des jambes'
    },
    pm11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la gestion d\'allure en demi-fond est FAUSSE ?',
      options: ['Sprinter 300 m à fond au départ paie', 'Une allure égale ou negative split paie', 'En côte, on gère à l\'effort constant', 'Garder du jus pour finir aide à doubler'],
      tip: 'Partir à allure de 60 m inonde tes muscles de fatigue dès le premier tour — une allure régulière ou en negative split gagne toujours !',
      takeaway: 'une allure régulière (ou à effort constant en côte) bat toujours un départ en sprint maximal'
    },
    pm12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation comparant le CDL Mile et le 1500 m du Centre Sportif est FAUSSE ?',
      options: ['Les deux font exactement 1500 m', 'Le CDL Mile fait ~1609 m (+109 m)', 'Côtes, virages & herbe corsent le Mile', 'La piste 400 m aide les temps de tour'],
      tip: 'Un mile fait 1 609 m — soit 109 m de plus que le 1500 m, en plus des côtes, des virages sinueux et de l\'herbe souple !',
      takeaway: 'le CDL Mile (1 609 m) est 109 m plus long que le 1500 m et ajoute côtes, virages et terrain souple'
    },
    jt01: {
      badge: 'Zones Longueur',
      prompt: 'Observe le schéma du Saut en longueur. Quelle zone numérotée est la ZONE D\'APPEL LÉGALE où ton pied doit pousser sans mordre ?',
      options: ['Zone 1 (planche d\'appel)', 'Zone 2 (bord de faute)', 'Zone 3 (fosse de sable)', 'N\'importe où dans le sable'],
      tip: 'La Zone 1 est la planche d\'appel légale — dépasser la Zone 2 (ligne de faute) annule le saut (essai mordu) !',
      takeaway: 'en saut en longueur, le pied d\'appel doit pousser sur ou derrière la planche sans franchir la ligne de faute'
    },
    jt02: {
      badge: 'Sports Day CDL',
      prompt: 'Quelles TROIS épreuves composent le Sports Day du Collège du Léman au Collège ?',
      options: ['Lancer balle, Longueur & 50/60 m', 'Javelot, Perche & 10 000 mètres', 'Poids, Disque & Lancer marteau', 'Natation, Cyclisme & Aviron'],
      tip: 'Chaque élève du CDL teste sa vitesse, sa détente et sa coordination sur le Lancer de balle, le Saut en longueur et le Sprint 50 m / 60 m !',
      takeaway: 'le Sports Day du CDL regroupe le Lancer de balle, le Saut en longueur et le Sprint 50 m (finale 60 m)'
    },
    jt03: {
      badge: 'Placement Lancer',
      prompt: 'Pour préparer un LANCER DE BALLE par-dessus l\'épaule au Sports Day, comment placer ton corps au départ ?',
      options: ['De profil, pied opposé devant', 'Complètement dos au terrain', 'Pieds collés face à la cible', 'Assis à plat sur l\'herbe'],
      tip: 'Se placer de profil, pointer haut avec le bras libre et lancer la rotation depuis les hanches crée un vrai fouetté jusqu\'au bras !',
      takeaway: 'un bon lancer de balle commence de profil, pied opposé devant, en lançant la rotation depuis les hanches'
    },
    jt04: {
      badge: 'Réflexe Rapide',
      prompt: 'Au Saut en hauteur (Fosbury Flop sur gros tapis), la course d\'élan suit-elle une COURBE EN « J » plutôt qu\'une ligne droite ?',
      options: ['Oui — courbe fluide en « J »', 'Non — courir droit sur la barre'],
      tip: 'Une courbe fluide en J place tes épaules pour te faire pivoter naturellement dos à la barre !',
      takeaway: 'le saut en hauteur en Fosbury Flop utilise une course d\'élan courbe en J pour franchir la barre de dos'
    },
    jt05: {
      badge: 'Réception Longueur',
      prompt: 'Au Saut en longueur (Zone 3), tes talons touchent à 4,10 m mais tu poses une main en arrière à 3,60 m. Quelle distance compte ?',
      options: ['3,60 m (trace la plus proche)', '4,10 m (trace la plus loin)', '3,85 m (la moyenne exacte)', '5,00 m (bonus d\'effort)'],
      tip: 'On mesure TOUJOURS à la trace LA PLUS PROCHE de la planche — bascule donc les bras et le corps vers l\'AVANT à la réception !',
      takeaway: 'le saut en longueur se mesure à la trace la plus proche de la planche, donc il faut toujours tomber vers l\'avant'
    },
    jt06: {
      badge: 'Angle d\'Envol',
      prompt: 'Observe les 3 trajectoires de lancer de balle. Quel arc numéroté (~40°–45°) donne la PLUS GRANDE distance horizontale ?',
      options: ['Arc 2 (angle moyen ~45°)', 'Arc 1 (trop bas ~15°)', 'Arc 3 (trop haut ~75°)', 'Les trois vont aussi loin'],
      tip: 'L\'Arc 1 retombe trop tôt et l\'Arc 3 monte trop à la verticale — l\'Arc 2 (~40°–45°) équilibre hauteur et portée pour la distance maximale !',
      takeaway: 'lâcher la balle autour de 40°–45° (Arc 2) maximise la distance horizontale au lancer'
    },
    jt07: {
      badge: 'Phases Longueur',
      prompt: 'Quelles sont les QUATRE phases dans l\'ordre d\'un Saut en longueur propre ?',
      options: ['1. Élan → 2. Impulsion → 3. Envol → 4. Réception', '1. Réception → 2. Impulsion → 3. Marche → 4. Élan', '1. Lancer → 2. Attraper → 3. Pivot → 4. Assis', '1. Arrêt planche → 2. Saut deux pieds'],
      tip: 'Cours vite et juste sur l\'Élan, pousse fort sur 1 pied à l\'Impulsion (cours vite, saute haut !), tiens grand en Envol et tombe vers l\'avant !',
      takeaway: 'les quatre phases du saut en longueur sont l\'Élan, l\'Impulsion, l\'Envol et la Réception'
    },
    jt08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour frapper la planche de Saut en longueur avec précision sans mordre.',
      options: ['Mesurer ses marques & regarder loin', 'Pousser vite et fort sur UN pied', 'Ralentir en marchant avant planche', 'Sauter des DEUX pieds joints'],
      tip: 'Regarder la planche fait piétiner et perdre de la hauteur — fais confiance à ta marque d\'élan et pousse fort sur UN pied !',
      takeaway: 'mesurer sa marque d\'élan et regarder devant permet d\'attaquer la planche vite sur un pied sans mordre'
    },
    jt09: {
      badge: 'Impulsion Longueur',
      prompt: 'Au Saut en longueur, pourquoi lancer le GENOU LIBRE et les BRAS fort vers le HAUT à l\'impulsion au lieu de sauter rasant ?',
      options: ['Change la vitesse en hauteur & vol', 'Fait atterrir plus près planche', 'Freine tes deux bras dans les airs', 'Empêche d\'atteindre le sable'],
      tip: 'Cours vite, saute haut ! Il faut à la fois vitesse horizontale ET élévation verticale pour rester en l\'air et voler loin !',
      takeaway: 'lancer le genou libre et les bras vers le haut à l\'impulsion transforme la vitesse en hauteur et temps de vol'
    },
    jt10: {
      badge: 'Physique Hauteur',
      prompt: 'Au Saut en hauteur, pourquoi t\'inclines-tu légèrement vers l\'INTÉRIEUR (loin de la barre) pendant le virage en J ?',
      options: ['Se redresser pivote sur la barre', 'Pour mieux regarder ses chaussures', 'Pour passer directement dessous', 'Pour freiner avant de sauter'],
      tip: 'S\'incliner dans la courbe prépare la rotation : quand ton pied d\'appel pousse vers le haut, ton corps bascule naturellement dos à la barre !',
      takeaway: 's\'incliner vers l\'intérieur dans la courbe en J crée la rotation naturelle pour franchir la barre de dos'
    },
    jt11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle ou consigne de Saut en longueur est FAUSSE ?',
      options: ['Sortir du sable en reculant vers planche', 'Sortir de la fosse en marchant devant', 'Impulsion sur UN pied avant la faute', 'Mesure à la trace la plus proche'],
      tip: 'Reculer dans le sable laisse des traces plus proches de la planche — ce qui gâche ton saut ou l\'annule ! Sors toujours vers l\'AVANT.',
      takeaway: 'après la réception en longueur, il faut toujours sortir du sable vers l\'avant et jamais en reculant'
    },
    jt12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Lancer de balle et le Saut en hauteur est FAUSSE ?',
      options: ['En Hauteur, on peut sauter à 2 pieds', 'En Hauteur, impulsion sur UN pied', 'Mordre la ligne au lancer est faute', 'Hanches puis épaules créent fouetté'],
      tip: 'Le règlement officiel du Saut en hauteur impose une impulsion sur UN SEUL pied — sauter à deux pieds est un essai nul !',
      takeaway: 'le saut en hauteur impose strictement une impulsion sur un seul pied'
    },
    sf01: {
      badge: 'Sécurité Lancer #1',
      prompt: 'Même avec des balles souples ou vortex en EPS, quelle est la RÈGLE D\'OR N° 1 de toute séance de lancer ?',
      options: ['Lancer au signal ; ramasser ensemble', 'Courir chercher pendant les lancers', 'Lancer vers ses amis pour tester', 'Attendre au milieu de la zone'],
      tip: 'Un signal clair pour lancer, zéro entrée dans la zone tant que TOUTES les balles ne sont pas au sol et que le prof n\'a pas sifflé !',
      takeaway: 'en lancer, on lance uniquement au signal et on ramasse tous ensemble au coup de sifflet'
    },
    sf02: {
      badge: 'Rapporter les Balles',
      prompt: 'Après avoir ramassé ta balle dans le secteur au coup de sifflet, comment la rapporter à la ligne de lancer ?',
      options: ['La porter en marchant / trottinant', 'La relancer fort vers le groupe', 'La shooter très haut en l\'air', 'La laisser sur le terrain'],
      tip: 'Relancer des balles vers des camarades en attente cause des blessures aux yeux et à la tête — rapporte-les toujours à la main !',
      takeaway: 'il faut toujours rapporter les balles à la main jusqu\'à la ligne sans jamais les relancer vers le groupe'
    },
    sf03: {
      badge: 'Entretien Fosse',
      prompt: 'Pourquoi RATISSE-T-ON le sable du Saut en longueur entre les sauts ?',
      options: ['Amortit bien & montre trace nette', 'Rend le sable dur comme du béton', 'Allonge la fosse de 2 mètres', 'Cache l\'endroit où chacun atterrit'],
      tip: 'Un sable souple et ratissé protège tes réceptions ET laisse une empreinte nette pour mesurer précisément au Sports Day !',
      takeaway: 'ratisser le sable du saut en longueur amortit les réceptions et rend chaque marque nette à mesurer'
    },
    sf04: {
      badge: 'Réflexe Rapide',
      prompt: 'En traversant une piste d\'athlétisme active au Centre Sportif, dois-tu TOUJOURS regarder des deux côtés avant de passer ?',
      options: ['Oui — regarder comme une route', 'Non — un sprinteur s\'arrête net'],
      tip: 'Un sprinteur à pleine vitesse ne peut pas s\'arrêter net — traverse une piste active avec la même vigilance qu\'une route !',
      takeaway: 'il faut toujours regarder des deux côtés avant de traverser une piste active car les sprinteurs ne peuvent pas s\'arrêter net'
    },
    sf05: {
      badge: 'Mesure Précise',
      prompt: 'Pour mesurer un Saut en longueur au décamètre, où place-t-on le ZÉRO (0,00 m) du ruban ?',
      options: ['Sur la trace la plus proche sable', 'Tout au début de l\'élan de 20 m', 'Contre le mur au fond de la fosse', 'Sur l\'épaule avant du sauteur'],
      tip: 'Tiens le 0,00 m sur la marque la plus proche dans le sable et lis la distance au bord avant de la planche d\'appel (le bord le plus proche du sable) !',
      takeaway: 'le saut en longueur se mesure en plaçant 0,00 m sur la trace la plus proche dans le sable jusqu\'au bord avant de la planche (côté sable)'
    },
    sf06: {
      badge: 'Faute de Lancer',
      prompt: 'Au Lancer de balle du Sports Day, tu réussis un super lancer, mais ton élan fait passer ton pied AU-DELÀ de la ligne. Décision ?',
      options: ['Essai nul (mordu)', 'Valide + 1 m bonus', 'Mesuré depuis pied', '1re place d\'office'],
      tip: 'Contrôle ta fin de geste et freine derrière la ligne — marcher sur ou dépasser la ligne rend l\'essai nul !',
      takeaway: 'au lancer de balle, marcher sur ou franchir la ligne de lancer annule l\'essai'
    },
    sf07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité essentielles avant le Saut en hauteur ou le Lancer de balle en EPS.',
      options: ['Lanceurs en attente loin DERRIÈRE ligne', 'Tapis de Hauteur épais, plat & dégagé', 'Spectateurs assis dans le secteur', 'Lancer librement sans attendre signal'],
      tip: 'Garder le groupe en attente derrière la ligne et vérifier les tapis avant le premier saut protège toute la classe !',
      takeaway: 'les lanceurs en attente doivent rester derrière la ligne de sécurité et les tapis de hauteur doivent être dégagés'
    },
    sf08: {
      badge: 'Ligne d\'Arrivée',
      prompt: 'Lors d\'une finale de 60 m très serrée, QUELLE partie du corps franchit officiellement la ligne d\'arrivée en premier pour gagner ?',
      options: ['Le buste (torse)', 'Le bout des doigts', 'La pointe du pied', 'Le haut de la tête'],
      tip: 'C\'est pour cela que les sprinteurs « cassent » le buste sur la ligne ; seul le TORSE compte officiellement !',
      takeaway: 'en course, l\'arrivée est officiellement jugée au passage du buste (torse) sur la ligne'
    },
    sf09: {
      badge: 'Secteur de Lancer',
      prompt: 'Pourquoi les lancers (balle, javelot, poids) utilisent-ils un secteur tracé en V avec de larges zones tampons sur les côtés ?',
      options: ['Sécurise les écarts & fixe limites', 'Fait rebondir la balle plus loin', 'Permet de courir juste à côté', 'Oblige à lancer droit en l\'air'],
      tip: 'Le secteur en V délimite les essais valides ET tient spectateurs et autres classes loin de tout lancer dévié !',
      takeaway: 'le secteur en V avec zones tampons délimite les essais valides et protège chacun des lancers déviés'
    },
    sf10: {
      badge: 'Barre qui Tremble',
      prompt: 'Au Saut en hauteur, tu franchis la barre, retombes sur le tapis et la barre tremble légèrement en restant sur ses taquets. Essai valide ?',
      options: ['Oui — valide si la barre reste', 'Non — tout contact est faute', 'Seulement sur saut à 2 pieds', 'Il faut recommencer tout de suite'],
      tip: 'Tu as le droit d\'effleurer la barre ! L\'essai n\'est manqué (« X ») que si la barre tombe réellement des taquets.',
      takeaway: 'en saut en hauteur, effleurer la barre reste valide tant qu\'elle demeure sur ses taquets'
    },
    sf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de sécurité au lancer est FAUSSE ?',
      options: ['Aller chercher ta balle pendant tirs', 'Attendre tous les lancers & sifflet', 'Rapporter les balles à la main', 'Attendre bien derrière la ligne'],
      tip: 'N\'entre JAMAIS dans le secteur tant que quelqu\'un lance encore — même une balle souple lancée fort peut blesser un œil !',
      takeaway: 'il ne faut jamais entrer dans le secteur de lancer avant le signal collectif de ramassage'
    },
    sf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle d\'arbitrage en athlétisme est FAUSSE ?',
      options: ['Tendre la main devant gagne un sprint', 'Le torse décide l\'arrivée en sprint', 'Sur 1500 m, on se rabat à la corde', '3 essais mordus = aucune marque'],
      tip: 'Tendre le bras ne compte PAS — seul le passage du torse (buste) sur la ligne d\'arrivée décide du vainqueur !',
      takeaway: 'seul le torse — jamais une main tendue — détermine officiellement l\'arrivée d\'une course'
    },
    sw01: {
      badge: 'Filières Énergétiques',
      prompt: 'Un sprint de 50 m/60 m dure moins de 10 s, tandis que le 1500 m et le CDL Mile durent 5 à 9 minutes. Quelle filière domine chaque effort ?',
      options: ['50/60 m = Anaérobie ; 1500 m = Aérobie', 'Les deux se font sans oxygène', '50/60 m = Aérobie ; 1500 m = Anaérobie', 'Aucun n\'utilise d\'énergie musculaire'],
      tip: 'Les sprints courts brûlent l\'énergie anaérobie explosive sans attendre l\'oxygène, tandis que le 1500 m et le CDL Mile reposent surtout sur l\'aérobie !',
      takeaway: 'les sprints de 50 m/60 m utilisent la filière anaérobie, alors que le 1500 m et le CDL Mile reposent surtout sur l\'aérobie'
    },
    sw02: {
      badge: 'Lien Panthers Challenge',
      prompt: 'Quelles TROIS épreuves du Panthers Fitness Challenge sont le PLUS directement liées à l\'athlétisme ?',
      options: ['Sprint 60 m, Saut sans élan & 1500 m', 'Slackline, Souplesse & Grip seuls', 'Gainage (Plank) & Pompes seuls', 'Aucune de ces épreuves'],
      tip: 'Le Panthers Fitness Challenge teste directement tes 3 piliers d\'athlétisme : 60 m (vitesse), Saut sans élan (puissance) et 1500 m (endurance) !',
      takeaway: 'le Panthers Fitness Challenge relie directement l\'athlétisme via le 60 m, le saut sans élan et le 1500 m'
    },
    sw03: {
      badge: 'Stars Suisses',
      prompt: 'Quelles célèbres sœurs sprinteuses suisses ont remporté des médailles européennes pour la Suisse sur 100 m/200 m et 100 m haies ?',
      options: ['Mujinga & Ditaji Kambundji', 'Serena & Venus Williams', 'Simone & Adria Biles', 'Tanja Hüberli & Nina Brunner'],
      tip: 'Mujinga Kambundji (championne du monde 60 m en salle & d\'Europe 200 m) et sa sœur Ditaji Kambundji (100 m haies) sont des icônes suisses !',
      takeaway: 'les sœurs suisses Mujinga et Ditaji Kambundji sont des stars internationales du sprint et des haies'
    },
    sw04: {
      badge: 'Réflexe Rapide',
      prompt: 'La légende jamaïcaine Usain Bolt détient-elle toujours le record du monde du 100 m masculin en 9,58 secondes (établi à Berlin en 2009) ?',
      options: ['Oui, 9,58 secondes (2009)', 'Non, le record est 15,00 secondes'],
      tip: 'Oui ! Usain Bolt a couru 9,58 s aux Championnats du monde de Berlin en 2009 (un an après ses 9,69 s aux JO de Pékin 2008) — à plus de 37,5 km/h de moyenne !',
      takeaway: 'Usain Bolt a établi le record du monde du 100 m en 9,58 secondes aux Mondiaux de Berlin en 2009'
    },
    sw05: {
      badge: '3e Loi de Newton',
      prompt: 'En Physique, comment la 3e LOI DE NEWTON (« action = réaction égale et opposée ») propulse-t-elle un sprinteur ou un sauteur en longueur ?',
      options: ['Pousser fort sol → sol te propulse', 'Effleurer le sol crée une poussée', 'La gravité pousse à l\'horizontale', 'L\'air te tire vers la ligne finale'],
      tip: 'Plus tu pousses fort et vite vers le bas et l\'arrière dans la piste ferme, plus la réaction du sol te propulse puissamment vers l\'avant !',
      takeaway: 'la 3e loi de Newton explique le sprint et le saut : pousser fort vers le bas et l\'arrière propulse vers l\'avant et le haut'
    },
    sw06: {
      badge: 'Physique du Lancer',
      prompt: 'Observe les arcs du Lancer de balle. En plus de l\'angle (~40°–45°), quel AUTRE facteur a le PLUS GRAND impact sur la distance (Sciences) ?',
      options: ['La vitesse au lâcher de balle', 'La couleur vive de la balle', 'La marque de tes chaussettes', 'Fermer les yeux au lâcher'],
      tip: 'En physique des projectiles, la portée varie avec le CARRÉ de la vitesse de sortie — un fouetté rapide hanches-épaules-bras ajoute des mètres !',
      takeaway: 'la vitesse au lâcher, combinée à un angle d\'environ 40°–45°, a le plus grand impact sur la distance du lancer'
    },
    sw07: {
      badge: 'Mile Historique (1954)',
      prompt: 'En mai 1954 sur une piste en cendrée à Oxford, qui est devenu le PREMIER humain de l\'histoire à courir le Mile sous les 4 minutes (3:59.4) ?',
      options: ['Roger Bannister', 'Usain Bolt', 'Pierre de Coubertin', 'Jesse Owens'],
      tip: 'L\'étudiant en médecine Roger Bannister a couru 3:59.4 en 1954 aidé par ses lièvres Chris Brasher et Chris Chataway — brisant une barrière mythique !',
      takeaway: 'Roger Bannister a été le premier humain à courir le mile sous les 4 minutes (3:59.4) en 1954'
    },
    sw08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités physiques essentielles pour un sauteur en longueur.',
      options: ['Vitesse (élan rapide et maîtrisé)', 'Puissance explosive des jambes', 'Tenir 5 minutes de gainage seul', 'Force de préhension des doigts'],
      tip: 'Le Saut en longueur combine une Vitesse d\'élan maximale maîtrisée avec une Puissance explosive des jambes sur la planche !',
      takeaway: 'le saut en longueur repose surtout sur la vitesse d\'élan et la puissance explosive des jambes à l\'impulsion'
    },
    sw09: {
      badge: 'Maths Sports Day',
      prompt: 'Au Sports Day du CDL, les séries font 50 m et la finale fait 60 m. De quel POURCENTAGE la finale de 60 m est-elle plus longue que le 50 m (Maths) ?',
      options: ['20 % plus longue', '10 % plus longue', '50 % plus longue', '5 % plus longue'],
      tip: '60 m − 50 m = 10 m de plus ; 10 ÷ 50 = 0,20 = 20 % plus longue — maintenir une vitesse relâchée compte donc encore plus en finale !',
      takeaway: 'la finale de 60 m du Sports Day est 20 % plus longue que les séries de 50 m'
    },
    sw10: {
      badge: 'Calcul de Vitesse',
      prompt: 'Un collégien court sa série de 50 m en 8,0 secondes. Quelle est sa vitesse moyenne en mètres par seconde (Vitesse = Distance ÷ Temps) ?',
      options: ['6,25 m/s', '4,0 m/s', '12,5 m/s', '400 m/s'],
      tip: 'Vitesse = 50 m ÷ 8,0 s = 6,25 mètres par seconde (soit 22,5 km/h de moyenne départ arrêté) !',
      takeaway: 'la vitesse moyenne est égale à la distance divisée par le temps (ex. 50 m ÷ 8,0 s = 6,25 m/s)'
    },
    sw11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation de Physique sur l\'athlétisme est FAUSSE ?',
      options: ['Lancer à 85° donne la plus loin', 'Un angle ~40°–45° optimise portée', 'Pousser fort sol accélère (Newton)', 'L\'herbe absorbe plus que la piste'],
      tip: 'Lancer à 85° envoie la balle très haut mais presque pas loin devant — vise ~40°–45° pour maximiser la distance !',
      takeaway: 'lancer trop verticalement gaspille la distance ; environ 40°–45° maximise la portée horizontale'
    },
    sw12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'athlétisme mondial est FAUSSE ?',
      options: ['Personne n\'a couru le Mile < 4 min', 'Roger Bannister l\'a fait en 1954', 'Faith Kipyegon brille sur 1500/Mile', 'Mondo Duplantis saute > 6,20 m'],
      tip: 'Depuis Roger Bannister en 1954 (3:59.4), des milliers d\'athlètes sont passés sous les 4 minutes — et le record masculin est de 3:43.13 !',
      takeaway: 'Roger Bannister a franchi la barrière des 4 minutes au mile en 1954, suivi aujourd\'hui par des icônes comme Faith Kipyegon et Mondo Duplantis'
    }
  }
};
