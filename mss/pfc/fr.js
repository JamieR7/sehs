// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Components of Fitness & Panthers Challenge
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Qualités Physiques',
  reflectionTitle: 'RÉFLEXION QUALITÉS PHYSIQUES',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "💪 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance sur les qualités physiques ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide des Qualités Physiques →',
    refCalloutSub: "L'essentiel des 5 axes et du Panthers Fitness Challenge avant de commencer.",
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
    diaryHeader: "💪 Qualités Physiques — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La loi de Hick relie le temps de réaction aux Sciences et au poste de gardien en Football, et la corde à sauter combine endurance et coordination...",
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
    health_fitness: '1. Condition Physique & Santé (12)',
    skill_fitness: '2. Condition Physique & Habileté (12)',
    spectrum_hybrid: '3. Spectre & Zone Hybride (12)',
    protocols_safety: '4. Protocoles & Fair-Play (12)',
    panthers_app: '5. App Panthers & Liens Sportifs (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Observateur de Qualités', prompt: "Observe tes camarades pendant 20 secondes : repère UN mouvement et identifie s'il sollicite l'endurance/force (Santé) ou l'agilité/équilibre (Habileté)." },
    { emoji: '🧘', title: 'Contrôle Posture & Gainage', prompt: "Tiens-toi droit sur le banc comme si une crosse de hockey était posée sur ton dos — engage légèrement tes abdominaux et prends 4 respirations lentes." },
    { emoji: '⚡', title: 'Vigilance & Loi de Hick', prompt: "Observe l'activité pendant 20 secondes : remarque comment un joueur prend l'information tôt pour réduire ses choix et réagir plus vite (loi de Hick !)." },
    { emoji: '📱', title: 'Mémo App Panthers', prompt: "Révise mentalement les étapes de l'app Panthers : Connexion Microsoft scolaire → Power Apps → Lire les consignes → Submit → Validation dans Verification Requests !" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Health-Related Fitness -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">❤️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Moteur &amp; Structure</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Condition Physique Liée à la Santé</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🫀 Endurance Cardio</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">💪 Force &amp; Endurance Musculaire</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🧘 Souplesse &amp; Composition</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Endurance cardiovasculaire :</strong> Capacité du cœur et des poumons à fournir de l'oxygène en continu (<strong>1500 m, CdL Mile, Beep Test / VO₂ Max</strong>).</li>
        <li>• <strong>Force vs Endurance musculaire :</strong> Force = effort maximal unique (<strong>Préhension</strong>) ; Endurance = répétitions prolongées (<strong>Pompes, Burpees</strong>) ; <strong>Endurance isométrique</strong> = maintien immobile sans changer de longueur (<strong>Planche</strong> — vs concentrique et excentrique).</li>
        <li>• <strong>Souplesse &amp; Composition corporelle :</strong> Amplitude articulaire (<strong>Sit &amp; Reach</strong>) et proportions de muscle, graisse et os.</li>
      </ul>
    </div>

    <!-- 2. Skill-Related Fitness -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Comment Tu Bouges</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Condition Physique Liée à l'Habileté</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">💨 Vitesse (60 m) &amp; 💥 Puissance</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔀 Agilité (Criss Cross)</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">⚖️ Équilibre &amp; 🧠 Loi de Hick</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Vitesse &amp; Puissance :</strong> <strong>Sprint 60 m</strong> = accélération et vitesse max ; <strong>Saut en longueur sans élan</strong> = Puissance (Vitesse + Force).</li>
        <li>• <strong>Agilité &amp; Équilibre :</strong> <strong>Criss Cross</strong> = freiner, pivoter et réaccélérer ; <strong>Slackline</strong> = contrôle postural.</li>
        <li>• <strong>Temps de réaction &amp; Loi de Hick :</strong> Réponse cerveau-muscle en <strong>ms</strong> ; la <strong>loi de Hick</strong> montre que plus il y a de choix/stimuli, plus la réaction est longue.</li>
      </ul>
    </div>

    <!-- 3. The Fitness Spectrum & Hybrid Zone -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🔮</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Échelle Continue</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Le Spectre &amp; la Zone Hybride</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Échelle continue :</strong> Le moteur corporel (Santé) soutient le contrôle neuromusculaire (Habileté).</li>
        <li>• <strong>Santé pure :</strong> Planche &amp; Sit &amp; Reach • <strong>Habileté pure :</strong> Temps de réaction &amp; Équilibre.</li>
        <li>• <strong>Zone Hybride :</strong> <strong>Burpees</strong> (tendance Santé : cardio + coordination), <strong>Corde à sauter</strong> (Vrai Hybride 50/50), <strong>Sprint 60 m</strong> (tendance Habileté : vitesse neuromusculaire + force).</li>
      </ul>
    </div>

    <!-- 4. Test Protocols & Fair Play -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">📋</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Consignes &amp; Règles</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Protocoles des Tests &amp; Fair-Play</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Préhension &amp; Sit &amp; Reach :</strong> Préhension = bras tendu sans toucher le corps, <strong>3 s max</strong> ; Sit &amp; Reach = <strong>pieds nus, genoux tendus au sol, tenir 2 s</strong>.</li>
        <li>• <strong>Pompes &amp; Planche :</strong> Pompes = sur les orteils, corps droit, <strong>coudes à 90°</strong> ; Planche = dos droit comme une crosse de hockey.</li>
        <li>• <strong>Slackline, Criss Cross &amp; Saut :</strong> Slackline = 1er pas = 1 pt, <strong>pas de pas chassés</strong> ; Criss Cross = 30 s, toucher le centre, <strong>tourner à gauche/droite (jamais tout droit)</strong> ; Saut sans élan = mesure aux <strong>talons</strong>.</li>
        <li>• <strong>Beep Test, 1500 m &amp; Corde :</strong> Beep Test = navettes de 20 m, rattrapage autorisé, noter <code>Palier.Navette</code> ; 1500 m = <strong>3,75 tours</strong> ; Corde = 60 s, continuer le compte si on trébuche.</li>
      </ul>
    </div>

    <!-- 5. Panthers App & Sport Links -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">📱</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Power Apps &amp; Transferts</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Application Panthers &amp; Liens Sportifs</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Connexion &amp; Profil :</strong> Ouvrir <strong>Microsoft Power Apps</strong> avec le <strong>compte scolaire Microsoft</strong> (épingler via <code>...</code>). Remplir la <strong>page Profil (5 champs + Submit)</strong> et la mettre à jour chaque année.</li>
        <li>• <strong>Saisie &amp; Validation :</strong> 14 pages séparées (jusqu'à <strong>25 pts chacune</strong>) — lire les infos, cliquer sur <strong>Submit</strong> (n'efface pas les 13 autres), et faire valider par son binôme dans <strong>« Verification Requests »</strong>.</li>
        <li>• <strong>Suivi &amp; Sports :</strong> Historique jusqu'à <strong>6 ans</strong> (strictement privé). Liens avec boxeurs/marathoniens (endurance), grimpeurs/tennis/golf (préhension), skieurs de slalom (agilité) et gardiens/pongistes (temps de réaction).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    hf01: {
      badge: 'Moteur & Structure',
      prompt: 'En sciences du sport, la condition physique liée à la SANTÉ concerne les qualités « moteur et structure ». Quel défi teste la FORCE MUSCULAIRE (force maximale en un seul effort) ?',
      options: ['Force de préhension (dynamomètre)', 'Marche sur slackline', 'Criss Cross 30s', 'Test de réaction (loi de Hick)'],
      tip: 'La force musculaire est la force maximale qu\'un muscle peut produire en un seul effort — mesurée en serrant le dynamomètre !',
      takeaway: 'la force musculaire est la force maximale en un seul effort, mesurée par le test de préhension'
    },
    hf02: {
      badge: 'Cœur & Poumons',
      prompt: 'Quelle composante liée à la santé désigne la capacité du cœur et des poumons à fournir en continu de l\'oxygène aux muscles pendant le 1500 m, le CdL Mile et le test navette (Beep Test) ?',
      options: ['Endurance cardiovasculaire', 'Équilibre statique', 'Temps de réaction', 'Agilité'],
      tip: 'L\'endurance cardiovasculaire soutient les efforts prolongés comme le 1500 m, le CdL Mile et le Beep Test en apportant de l\'oxygène aux muscles !',
      takeaway: 'l\'endurance cardiovasculaire permet au cœur et aux poumons d\'alimenter les muscles en oxygène dans la durée'
    },
    hf03: {
      badge: 'Souplesse Articulaire',
      prompt: 'Quel défi du Panthers Fitness Challenge évalue la SOUPLESSE (la capacité des articulations à bouger librement sur toute leur amplitude) ?',
      options: ['Sit & Reach (flexion assise)', 'Sprint 60 m', 'Force de préhension', 'Saut en longueur sans élan'],
      tip: 'Le test Sit & Reach mesure en centimètres la souplesse des ischio-jambiers et du bas du dos !',
      takeaway: 'la souplesse permet aux articulations de bouger sur toute leur amplitude, mesurée par le test Sit & Reach'
    },
    hf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le test navette (Beep Test) permet-il d\'estimer ta VO₂ MAX (la capacité aérobie de ton corps à utiliser l\'oxygène à l\'effort) ?',
      options: ['Oui — estime la VO₂ Max', 'Non — mesure la vitesse des doigts'],
      tip: 'Le Beep Test évalue la VO₂ Max en montrant avec quelle efficacité ton corps utilise l\'oxygène quand l\'allure augmente !',
      takeaway: 'le Beep Test évalue la VO₂ Max en mesurant l\'efficacité avec laquelle le corps utilise l\'oxygène'
    },
    hf05: {
      badge: 'Force vs Endurance',
      prompt: 'Quelle est la différence clé entre la FORCE MUSCULAIRE (préhension) et l\'ENDURANCE MUSCULAIRE (pompes) ?',
      options: ['Force = 1 effort max ; Endurance = répétitions', 'Force = footing lent ; Endurance = 1 charge lourde', 'Ce sont exactement la même qualité', 'La force n\'utilise que les poumons'],
      tip: 'La force musculaire est la force maximale sur un seul effort ; l\'endurance musculaire est la capacité à répéter les contractions !',
      takeaway: 'la force musculaire est un effort maximal unique, alors que l\'endurance musculaire répète les contractions'
    },
    hf06: {
      badge: 'Contractions Musculaires',
      prompt: 'Observe le schéma des contractions. Quel panneau numéroté montre une contraction ISOMÉTRIQUE — où le muscle travaille sans changer de longueur (comme en gainage/planche) ?',
      options: ['Panneau 2', 'Panneau 1', 'Panneau 3', 'Aucun des panneaux'],
      tip: 'Le panneau 2 montre un maintien statique sans mouvement — une contraction isométrique ! Le 1 est concentrique et le 3 excentrique.',
      takeaway: 'une contraction isométrique (comme la planche) produit une tension sans modifier la longueur du muscle'
    },
    hf07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX épreuves du Panthers Fitness Challenge qui testent l\'ENDURANCE CARDIOVASCULAIRE.',
      options: ['Course de 1500 m', 'CdL Mile & Beep Test', 'Force de préhension', 'Slackline'],
      tip: 'Le 1500 m, le CdL Mile et le Beep Test sollicitent tous le cœur et les poumons pour apporter de l\'oxygène en continu !',
      takeaway: 'le 1500 m, le CdL Mile et le Beep Test mesurent tous l\'endurance cardiovasculaire'
    },
    hf08: {
      badge: 'Structure Corporelle',
      prompt: 'Avec l\'endurance cardiovasculaire, l\'endurance musculaire, la force musculaire et la souplesse, quelle est la CINQUIÈME composante liée à la santé ?',
      options: ['Composition corporelle', 'Temps de réaction', 'Équilibre statique', 'Coordination œil-main'],
      tip: 'La composition corporelle désigne les proportions de muscle, de graisse, d\'os et d\'autres tissus dans le corps !',
      takeaway: 'les cinq composantes liées à la santé sont l\'endurance cardiovasculaire, l\'endurance musculaire, la force, la souplesse et la composition corporelle'
    },
    hf09: {
      badge: 'Mécanique Musculaire',
      prompt: 'Observe le schéma des contractions. Lorsque tu abaisses lentement un poids (ou descends la poitrine lors d\'une pompe), quelle contraction du panneau 3 agit ?',
      options: ['Excentrique (allongement sous tension)', 'Concentrique (raccourcissement)', 'Isométrique (sans mouvement)', 'Cardiovasculaire'],
      tip: 'Le panneau 3 montre une contraction excentrique — le muscle s\'allonge en freinant la descente ! Le panneau 1 est concentrique.',
      takeaway: 'une contraction excentrique se produit lorsque le muscle s\'allonge lentement sous tension'
    },
    hf10: {
      badge: 'Santé & Prévention',
      prompt: 'Pourquoi un manque de souplesse des ischio-jambiers et du bas du dos au test Sit & Reach est-il important même hors gymnastique ?',
      options: ['Lié à une mauvaise posture et aux blessures', 'Cela ralentit le rythme cardiaque au repos', 'Cela améliore le temps de réaction en ms', 'Cela remplace l\'endurance cardiovasculaire'],
      tip: 'Des ischio-jambiers et lombaires raides tirent sur le bassin, favorisant une mauvaise posture et les blessures musculaires !',
      takeaway: 'le manque de souplesse au Sit & Reach est lié à une mauvaise posture et au risque de blessure'
    },
    hf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la condition physique liée à la SANTÉ est FAUSSE ?',
      options: ['La planche teste la puissance explosive', 'La préhension reflète la masse musculaire', 'Les burpees combinent endurance musculaire et cardio', 'Ces qualités forment le moteur et la structure'],
      tip: 'La planche teste l\'endurance musculaire ISOMÉTRIQUE (maintien immobile) — pas la puissance explosive !',
      takeaway: 'la planche évalue l\'endurance musculaire isométrique et non la puissance explosive'
    },
    hf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle qualité ne fait PAS partie des 5 composantes liées à la SANTÉ ?',
      options: ['L\'agilité', 'La composition corporelle', 'La souplesse', 'La force musculaire'],
      tip: 'L\'agilité est une qualité liée à l\'HABILETÉ (« comment tu bouges »), tandis que les trois autres sont liées à la santé !',
      takeaway: 'l\'agilité fait partie de la condition liée à l\'habileté et non des cinq composantes de santé'
    },
    sf01: {
      badge: 'Contrôle & Mouvement',
      prompt: 'La condition liée à l\'habileté concerne « comment tu bouges ». Quel défi Panthers teste l\'AGILITÉ (changer de direction rapidement et précisément) ?',
      options: ['Criss Cross (30 s)', 'Gainage (Planche)', 'Sit & Reach', 'Force de préhension'],
      tip: 'Le Criss Cross teste l\'agilité : freiner fort, pivoter à gauche ou à droite et réaccélérer entre les plots !',
      takeaway: 'l\'agilité est la capacité à changer rapidement et précisément de direction, testée par le Criss Cross'
    },
    sf02: {
      badge: 'Formule Explosive',
      prompt: 'Au saut en longueur sans élan, tu exploses vers l\'avant. Quelles deux qualités se combinent pour créer la PUISSANCE ?',
      options: ['Vitesse + Force', 'Souplesse + Équilibre', 'FC au repos + Sommeil', 'Taille + Pointure'],
      tip: 'Puissance = Vitesse + Force ! C\'est la capacité à produire une force maximale en un mouvement rapide et explosif.',
      takeaway: 'la puissance combine vitesse et force pour produire un effort maximal explosif'
    },
    sf03: {
      badge: 'Contrôle Postural',
      prompt: 'Quel défi Panthers évalue l\'ÉQUILIBRE (rester droit et maître de ses mouvements) ?',
      options: ['Slackline', 'Course de 1500 m', 'Pompes', 'Beep Test'],
      tip: 'Avancer pas à pas sur la slackline met à l\'épreuve ton équilibre dynamique et ton contrôle postural !',
      takeaway: 'l\'équilibre consiste à rester stable et maître de ses mouvements, testé sur la slackline'
    },
    sf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le sprint de 60 m est-il un test pur de VITESSE (accélération et vélocité maximale sur une distance donnée) ?',
      options: ['Oui — test pur de vitesse', 'Non — test de souplesse'],
      tip: 'Le sprint de 60 m mesure à quelle vitesse ton corps accélère et atteint sa vitesse maximale sur courte distance !',
      takeaway: 'le sprint de 60 m teste la vitesse, soit la capacité à se déplacer le plus vite possible'
    },
    sf05: {
      badge: 'Cerveau → Muscle',
      prompt: 'Dans le test de temps de réaction (mesuré en millisecondes, ms), qu\'est-ce que le TEMPS DE RÉACTION ?',
      options: ['La vitesse à laquelle le cerveau traite un signal et active les muscles', 'Le nombre de pompes en 60 s', 'La distance atteinte au-delà des orteils', 'Le nombre de tours au 1500 m'],
      tip: 'Le temps de réaction est le délai entre la perception d\'un signal et le début de la contraction musculaire !',
      takeaway: 'le temps de réaction mesure la rapidité avec laquelle le cerveau traite un stimulus et active les muscles'
    },
    sf06: {
      badge: 'Loi de Hick',
      prompt: 'Qu\'affirme la LOI DE HICK sur le temps de réaction dans le sport ?',
      options: ['Plus il y a de choix/stimuli, plus la réaction est longue', 'Plus il y a de choix, plus la réaction est rapide', 'Le temps de réaction ne change jamais', 'Seuls les grands gabarits réagissent vite'],
      tip: 'La loi de Hick explique l\'efficacité des feintes : offrir plusieurs options à un défenseur ralentit sa réaction !',
      takeaway: 'la loi de Hick établit que plus il y a de choix ou de stimuli à traiter, plus le temps de réaction s\'allonge'
    },
    sf07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX composantes de la condition physique liée à l\'HABILETÉ (« comment tu bouges »).',
      options: ['Coordination', 'Agilité', 'Composition corporelle', 'Endurance cardiovasculaire'],
      tip: 'La coordination et l\'agilité sont liées à l\'habileté ; la composition corporelle et l\'endurance cardiovasculaire sont liées à la santé !',
      takeaway: 'la coordination et l\'agilité sont des composantes de la condition physique liée à l\'habileté'
    },
    sf08: {
      badge: 'Synchronisation',
      prompt: 'Quelle composante liée à l\'habileté consiste à « faire fonctionner différentes parties du corps ensemble avec fluidité » (comme poignets et pieds à la corde à sauter) ?',
      options: ['Coordination', 'Endurance isométrique', 'Composition corporelle', 'Souplesse'],
      tip: 'La coordination synchronise les yeux, le cerveau, les mains et les pieds pour un geste fluide !',
      takeaway: 'la coordination consiste à synchroniser différentes parties du corps, comme les poignets et les pieds au saut à la corde'
    },
    sf09: {
      badge: 'Agilité vs Vitesse',
      prompt: 'Pourquoi le test Criss Cross (AGILITÉ) demande-t-il bien plus que de la simple VITESSE en ligne droite ?',
      options: ['Il exige de freiner, pivoter et réaccélérer', 'Il se court lentement pendant 15 minutes', 'On court uniquement en ligne droite', 'Il mesure la force de la main en kg'],
      tip: 'L\'agilité oblige le cerveau et les muscles à freiner fort, pivoter vite en gardant l\'équilibre, puis réaccélérer !',
      takeaway: 'l\'agilité associe vitesse et équilibre pour freiner, pivoter et réaccélérer rapidement'
    },
    sf10: {
      badge: 'Loi de Hick en EPS',
      prompt: 'Comment un attaquant utilise-t-il la LOI DE HICK face à un gardien lors d\'un penalty ou d\'un duel ?',
      options: ['En montrant plusieurs options pour ralentir le gardien', 'En courant au ralenti vers le but', 'En annonçant à voix haute où il tire', 'En fermant les yeux avant de frapper'],
      tip: 'En menaçant de tirer à gauche, à droite ou de lober, l\'attaquant multiplie les stimuli et retarde la réaction du gardien !',
      takeaway: 'un attaquant exploite la loi de Hick en offrant plusieurs options pour ralentir la réaction du gardien'
    },
    sf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la condition liée à l\'HABILETÉ est FAUSSE ?',
      options: ['La puissance est de l\'endurance pure sans vitesse', 'Le saut sans élan mesure la puissance des jambes', 'La slackline exige un contrôle d\'équilibre dynamique', 'Le 60 m mesure l\'accélération et la vitesse max'],
      tip: 'La puissance est tout l\'opposé d\'une endurance lente : c\'est l\'alliance explosive Vitesse + Force !',
      takeaway: 'la puissance est l\'association explosive de la vitesse et de la force, et non de l\'endurance lente'
    },
    sf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association épreuve-qualité est INCORRECTE ?',
      options: ['Test de la loi de Hick — Souplesse', 'Criss Cross — Agilité', 'Saut en longueur sans élan — Puissance', 'Slackline — Équilibre'],
      tip: 'Le test de la loi de Hick mesure le TEMPS DE RÉACTION en millisecondes — pas la souplesse !',
      takeaway: 'le test de la loi de Hick mesure le temps de réaction en millisecondes, tandis que le Sit & Reach mesure la souplesse'
    },
    sh01: {
      badge: 'Vrai Hybride',
      prompt: 'Dans le Panthers Fitness Challenge, quelle épreuve se situe au centre du spectre comme un VRAI HYBRIDE (50 % Santé + 50 % Habileté) ?',
      options: ['Corde à sauter (60 secondes)', 'Planche (gainage)', 'Sit & Reach', 'Test de réaction (loi de Hick)'],
      tip: 'La corde à sauter demande 50 % d\'endurance cardiovasculaire + 50 % de coordination poignets/pieds pour ne pas toucher la corde !',
      takeaway: 'la corde à sauter est une épreuve hybride 50/50 combinant endurance cardiovasculaire et coordination'
    },
    sh02: {
      badge: 'Positions sur le Spectre',
      prompt: 'Observe le spectre de la condition physique (Moteur Santé à gauche → Hybride au milieu → Contrôle Habileté à droite). Quelle position numérotée représente la SANTÉ PURE (Planche / Sit & Reach) ?',
      options: ['Position 1', 'Position 2', 'Position 3', 'Aucune position'],
      tip: 'La position 1 est à l\'extrémité Santé pure (« moteur et structure ») du spectre — là où se trouvent la planche et le Sit & Reach !',
      takeaway: 'la planche et le Sit & Reach se situent à l\'extrémité Santé pure du spectre de la condition physique'
    },
    sh03: {
      badge: 'Positions sur le Spectre',
      prompt: 'Observe le spectre de la condition physique. Quelle position numérotée représente l\'HABILETÉ PURE (Temps de réaction / Équilibre) ?',
      options: ['Position 3', 'Position 1', 'Position 2', 'Les trois positions'],
      tip: 'La position 3 est à l\'extrémité Habileté pure (« contrôle neuromusculaire ») — celle du temps de réaction et de l\'équilibre !',
      takeaway: 'le temps de réaction et l\'équilibre se situent à l\'extrémité Habileté pure du spectre'
    },
    sh04: {
      badge: 'Réflexe Rapide',
      prompt: 'En sciences du sport, la condition physique est-elle une séparation stricte NOIR OU BLANC, ou une ÉCHELLE CONTINUE où la santé soutient l\'habileté ?',
      options: ['Une échelle continue', 'Une séparation stricte noir ou blanc'],
      tip: 'Le mouvement humain s\'inscrit sur une échelle continue où le moteur corporel (Santé) soutient le contrôle neuromusculaire (Habileté) !',
      takeaway: 'la condition physique s\'inscrit sur une échelle continue où le moteur corporel soutient le contrôle neuromusculaire'
    },
    sh05: {
      badge: 'Tendance Santé',
      prompt: 'Sur le spectre de la condition physique, pourquoi les BURPEES sont-ils placés dans la zone hybride « Tendance Santé » ?',
      options: ['Forte demande cardio/musculaire + coordination des transitions', 'Aucune hausse cardiaque + équilibre statique pur', 'Teste uniquement la réaction des doigts', 'Aucun muscle n\'est sollicité'],
      tip: 'Les burpees sollicitent intensément le moteur cardio et musculaire tout en exigeant de la coordination entre le sol et le saut !',
      takeaway: 'les burpees penchent vers la Santé par leur forte demande cardio-musculaire associée à la coordination sol-saut'
    },
    sh06: {
      badge: 'Tendance Habileté',
      prompt: 'Pourquoi le SPRINT DE 60 M est-il classé dans la condition liée à l\'habileté (« Tendance Habileté ») plutôt qu\'en Santé pure ?',
      options: ['Piloté par la vitesse et la puissance neuromusculaire explosives', 'Il dure 30 minutes à allure lente', 'On reste immobile sur un pied', 'Il mesure uniquement la souplesse'],
      tip: 'Le sprint de 60 m repose sur une vitesse et une puissance neuromusculaires explosives, soutenues par la force musculaire !',
      takeaway: 'le sprint de 60 m penche vers l\'Habileté grâce à la vitesse et à la puissance neuromusculaires explosives'
    },
    sh07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités qui font de la CORDE À SAUTER (60 s) une véritable épreuve hybride 50/50.',
      options: ['Endurance cardiovasculaire', 'Coordination poignets & appuis', 'Force maximale de préhension', 'Souplesse statique assise'],
      tip: 'Sauter à la corde pendant 60 s exige de l\'endurance cardio-respiratoire ET de la coordination pour synchroniser la corde !',
      takeaway: 'la corde à sauter associe endurance cardiovasculaire et coordination poignets-pieds à 50/50'
    },
    sh08: {
      badge: 'Le Moteur Soutient l\'Habileté',
      prompt: 'Qu\'arrive-t-il à ta coordination et à ton agilité (HABILETÉ) en fin de match si ton endurance cardiovasculaire (SANTÉ) est faible ?',
      options: ['La fatigue dégrade les appuis et ralentit les choix', 'Ton agilité double automatiquement', 'Ton temps de réaction tombe à 0 ms', 'La fatigue n\'affecte jamais la technique'],
      tip: 'Le « moteur » Santé alimente le « contrôle » Habileté — quand on s\'épuise, la précision neuromusculaire chute !',
      takeaway: 'un bon moteur d\'endurance (Santé) évite que la fatigue dégrade la coordination et l\'agilité (Habileté)'
    },
    sh09: {
      badge: 'Ordre du Spectre',
      prompt: 'Quelle séquence classe ces 4 défis Panthers dans l\'ordre exact de la SANTÉ PURE (gauche) vers l\'HABILETÉ PURE (droite) ?',
      options: ['Planche → Burpees → Corde à sauter → Équilibre', 'Équilibre → Corde à sauter → Burpees → Planche', 'Corde à sauter → Planche → Équilibre → Burpees', 'Sprint 60 m → Planche → Réaction → Corde'],
      tip: 'De gauche à droite : Planche (Santé pure) → Burpees (Tendance Santé) → Corde à sauter (Vrai Hybride) → Équilibre (Habileté pure) !',
      takeaway: 'sur le spectre de la Santé vers l\'Habileté, l\'ordre est : Planche → Burpees → Corde à sauter → Équilibre'
    },
    sh10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX épreuves situées à l\'extrémité SANTÉ PURE (« moteur et structure ») du spectre.',
      options: ['Planche (gainage)', 'Sit & Reach', 'Slackline', 'Test de la loi de Hick'],
      tip: 'La planche (endurance isométrique) et le Sit & Reach (souplesse) se situent à l\'extrémité Santé pure du spectre !',
      takeaway: 'la planche et le Sit & Reach représentent l\'extrémité Santé pure du spectre'
    },
    sh11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le spectre de la condition physique est FAUSSE ?',
      options: ['Les burpees sont en Habileté pure sans cardio', 'La corde à sauter est un hybride 50/50', 'Le sprint 60 m penche vers l\'Habileté avec soutien de force', 'La condition physique est une échelle continue'],
      tip: 'Les burpees penchent vers la SANTÉ en raison de leur forte demande cardio et musculaire — pas en Habileté pure !',
      takeaway: 'les burpees se situent dans la zone hybride tendance Santé et non en Habileté pure'
    },
    sh12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le classement du SPRINT DE 60 M en Habileté est FAUSSE ?',
      options: ['Il ne demande aucune force musculaire', 'Il teste l\'accélération et la vitesse maximale', 'Il repose sur le contrôle neuromusculaire explosif', 'La force musculaire aide à pousser sur la piste'],
      tip: 'Même classé en Habileté, le sprint de 60 m s\'appuie sur la force musculaire (Santé) pour pousser explosivement sur la piste !',
      takeaway: 'le sprint de 60 m combine vitesse neuromusculaire et force musculaire pour pousser au départ'
    },
    pr01: {
      badge: 'Protocole Préhension',
      prompt: 'Au test de force de préhension, comment dois-tu tenir le dynamomètre en serrant au maximum pendant 3 secondes ?',
      options: ['Bras tendu le long du corps sans le toucher', 'Coude collé contre les côtes', 'Au-dessus de la tête à deux mains', 'Allongé sur le dos sur un tapis'],
      tip: 'Tiens-toi droit, bras tendu le long du corps sans toucher le buste, et serre au maximum pendant 3 secondes !',
      takeaway: 'au test de préhension, il faut se tenir droit, bras tendu sans toucher le corps pendant 3 secondes'
    },
    pr02: {
      badge: 'Règles Sit & Reach',
      prompt: 'Avant de te pencher lentement et de tenir 2 secondes sur la boîte Sit & Reach, quelles deux règles s\'appliquent ?',
      options: ['Enlever les chaussures & garder les genoux tendus au sol', 'Garder les baskets & plier les genoux', 'Faire 10 rebonds rapides sans tenir', 'Croiser une cheville sur l\'autre genou'],
      tip: 'Enlève tes chaussures, place les pieds à plat contre la boîte, garde les genoux verrouillés au sol et tiens 2 secondes !',
      takeaway: 'le Sit & Reach impose d\'enlever ses chaussures, de garder les genoux tendus au sol et de tenir 2 secondes'
    },
    pr03: {
      badge: 'Technique Pompes',
      prompt: 'Au test de pompes Panthers, jusqu\'où dois-tu descendre à chaque répétition et comment sont placés tes pieds ?',
      options: ['Sur les orteils, coudes à 90°, bras tendus en haut', 'Sur les genoux, demi-flexions', 'Sur les orteils sans plier les coudes', 'Maximum 5 répétitions par minute'],
      tip: 'Sur les orteils, mains largeur d\'épaules, corps gainé, coudes à 90° en bas puis bras complètement tendus en haut !',
      takeaway: 'les pompes Panthers se font sur les orteils, corps droit, coudes à 90° et extension complète des bras'
    },
    pr04: {
      badge: 'Réflexe Rapide',
      prompt: 'Au test de corde à sauter de 60 secondes, si tu te prends les pieds dans la corde, continues-tu à compter là où tu t\'es arrêté(e) ou repars-tu à zéro ?',
      options: ['Continuer à compter là où on s\'est arrêté', 'Repartir à zéro'],
      tip: 'Garde ton calme et continue de compter à partir de ton score — saute légèrement sur l\'avant-pied avec les poignets !',
      takeaway: 'si l\'on trébuche au test de corde à sauter de 60 s, on continue de compter là où l\'on s\'est arrêté'
    },
    pr05: {
      badge: 'Règles Criss Cross',
      prompt: 'Observe le schéma Criss Cross (1 = plot central, 2 = plots extérieurs, 3 = tout droit). Après avoir touché un plot extérieur et le plot central, quelle règle dois-tu respecter ?',
      options: ['Tourner à gauche ou à droite — ne pas aller tout droit', 'Toujours traverser tout droit (trajet 3)', 'Sauter à cloche-pied les yeux fermés', 'S\'arrêter 10 secondes'],
      tip: 'Après chaque retour au plot central, tu dois tourner à gauche ou à droite vers un autre plot — jamais tout droit !',
      takeaway: 'au Criss Cross (30 s), il faut toucher le plot central entre chaque plot extérieur et tourner à gauche ou à droite'
    },
    pr06: {
      badge: 'Règles Slackline',
      prompt: 'À la Slackline, décoller le pied arrière donne 1 point et chaque pas en avant ajoute 1 point. Quel mouvement est INTERDIT ?',
      options: ['Pas chassés latéraux ou aide d\'un camarade', 'Lever les bras au-dessus de la tête', 'Fixer un point immobile devant soi', 'Avancer pas à pas avec contrôle'],
      tip: 'Pas de pas chassés ni d\'aide d\'un camarade ! Fixe un point devant toi et place les bras au-dessus de la tête.',
      takeaway: 'sur la slackline, il faut marcher vers l\'avant sans pas chassés ni aide extérieure'
    },
    pr07: {
      badge: 'Mesure du Saut',
      prompt: 'Au saut en longueur sans élan, tu pars orteils derrière la ligne et atterris sur deux pieds sans reculer. Où ton binôme mesure-t-il ?',
      options: ['À l\'endroit où se posent tes TALONS', 'Au bout de tes doigts tendus', 'Au bout de tes orteils', 'À ton nez'],
      tip: 'On mesure toujours à l\'arrière des talons — et il faut atterrir sur deux pieds sans reculer ni tomber en arrière !',
      takeaway: 'le saut en longueur sans élan exige une réception sur deux pieds sans reculer et se mesure aux talons'
    },
    pr08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles du test navette (Beep Test sur 20 m).',
      options: ['Atteindre la ligne des 20 m avant le bip', 'Noter le dernier palier.navette réussi (ex. 8.2)', 'Sprinter à fond dès le palier 1 et attendre', 'S\'arrêter dès la toute première ligne manquée'],
      tip: 'Gère ton allure au début ! Si tu manques une ligne, tu peux utiliser plusieurs bips pour rattraper jusqu\'à l\'arrêt.',
      takeaway: 'au Beep Test, on court 20 m avant le bip, on peut rattraper un retard et on note le dernier palier.navette réussi'
    },
    pr09: {
      badge: 'Règles Planche',
      prompt: 'Imagine une crosse de hockey posée sur ton dos pendant la planche. Que se passe-t-il si tu lèves les fesses ou décolles un coude ?',
      options: ['La crosse tomberait — ton test s\'arrête !', 'Tu gagnes 10 secondes de bonus', 'Rien — tu peux te reposer sur un coude', 'Tu passes sur le dos'],
      tip: 'Garde le dos parfaitement droit comme si une crosse y était posée — lever les hanches ou un coude met fin au test !',
      takeaway: 'au test de la planche, lever les hanches ou un coude rompt l\'alignement et met fin à l\'épreuve'
    },
    pr10: {
      badge: 'Demi-Fond CDL',
      prompt: 'Combien de tours de piste représente le 1500 m, et en quoi le parcours du CdL Mile est-il différent ?',
      options: ['3,75 tours ; le CdL Mile est un cross avec une côte', '10 tours ; le CdL Mile se court à reculons', '1 tour ; le CdL Mile se court en gymnase', '2 tours ; le CdL Mile est un sprint de 60 m'],
      tip: '1500 m = 3,75 tours de piste ; le CdL Mile est un cross-country entre l\'annexe Concha et le portail avec une montée !',
      takeaway: 'le 1500 m fait 3,75 tours de piste, tandis que le CdL Mile est un parcours cross un peu plus long avec une côte'
    },
    pr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle consigne du Panthers Fitness Challenge est FAUSSE ?',
      options: ['Regarder le sol pendant le sprint de 60 m', 'Garder les coudes près du corps à la corde à sauter', 'Fixer un point immobile devant soi sur la slackline', 'Montrer son écran à son binôme pour le test de Hick'],
      tip: 'Pendant le sprint de 60 m, garde les yeux droit devant toi (pas vers le sol) et balance les bras dans l\'axe !',
      takeaway: 'pendant le sprint de 60 m, il faut regarder droit devant soi et non vers le sol'
    },
    pr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Beep Test est FAUSSE ?',
      options: ['Manquer une ligne élimine immédiatement', 'On peut utiliser plusieurs bips pour rattraper son retard', 'C\'est un test maximal conçu pour aller jusqu\'à l\'épuisement', 'Chaque navette mesure 20 mètres entre deux lignes'],
      tip: 'Dans le Beep Test Panthers, si tu manques une ligne, tu peux prendre autant de bips que nécessaire pour rattraper !',
      takeaway: 'au Beep Test Panthers, manquer une ligne n\'élimine pas tout de suite : on peut rattraper sur les bips suivants'
    },
    pa01: {
      badge: 'Accès à l\'App',
      prompt: 'Où se trouve l\'application Panthers Fitness Challenge sur ton iPad, et quel compte dois-tu utiliser pour te connecter ?',
      options: ['Dans Microsoft Power Apps avec le compte scolaire Microsoft', 'Sur l\'App Store avec un compte Gmail personnel', 'Sur Snapchat avec l\'e-mail d\'un parent', 'Dans la calculatrice sans connexion'],
      tip: 'Ouvre Microsoft Power Apps sur ton iPad et connecte-toi avec ton compte Microsoft de l\'école (jamais Gmail/Outlook personnel) !',
      takeaway: 'le Panthers Fitness Challenge s\'ouvre dans Microsoft Power Apps avec le compte Microsoft de l\'école'
    },
    pa02: {
      badge: 'Validation Binôme',
      prompt: 'Après qu\'un camarade t\'a observé et que tu as soumis ton score, où doit-il aller dans l\'application pour le valider ?',
      options: ['« Verification Requests » (Demandes de vérification)', '« Supprimer mon profil »', '« Réglages → Wi-Fi »', '« Avis App Store »'],
      tip: 'Très important ! Ton binôme doit ouvrir « Verification Requests » dans l\'application pour valider ton score en attente !',
      takeaway: 'pour valider le score d\'un camarade, il faut aller dans « Verification Requests » dans l\'application'
    },
    pa03: {
      badge: 'Système de Points',
      prompt: 'Combien de points peux-tu gagner sur CHACUN des 14 défis du Panthers Fitness Challenge une fois ton score validé ?',
      options: ['Jusqu\'à 25 points par défi', 'Jusqu\'à 1 000 points par défi', '1 seul point pour toute l\'année', 'Des points aléatoires à chaque connexion'],
      tip: 'Chacun des 14 défis rapporte jusqu\'à 25 points selon ton meilleur record validé !',
      takeaway: 'chacun des 14 défis Panthers rapporte jusqu\'à 25 points selon le meilleur record validé'
    },
    pa04: {
      badge: 'Réflexe Rapide',
      prompt: 'Après avoir saisi ton résultat et choisi un binôme sur la page d\'un défi, est-ce enregistré automatiquement ou faut-il appuyer sur SUBMIT ?',
      options: ['Il faut appuyer sur Submit', 'Enregistré automatiquement sans clic'],
      tip: 'Appuie toujours sur Submit ! Remplir les champs et menus déroulants ne suffit pas à sauvegarder ton score.',
      takeaway: 'remplir les champs sur la page d\'un défi ne sauvegarde pas automatiquement : il faut cliquer sur Submit'
    },
    pa05: {
      badge: 'Configuration Profil',
      prompt: 'Quelle est ta toute première étape dans l\'application Panthers, et que dois-tu faire en passant dans la classe supérieure l\'an prochain ?',
      options: ['Page Profil (5 champs + Submit) ; la mettre à jour l\'an prochain', 'Saisir les 14 défis d\'un coup ; créer un nouveau compte', 'Demander à un ami de se connecter ; supprimer l\'app', 'Ignorer la page Profil'],
      tip: 'Configure d\'abord ta page Profil (5 champs + Submit), puis reviens la mettre à jour chaque année sans créer de nouveau compte !',
      takeaway: 'il faut d\'abord remplir la page Profil (5 champs + Submit) puis la mettre à jour chaque année'
    },
    pa06: {
      badge: 'Raccourci iPad',
      prompt: 'Comment épingler le Panthers Fitness Challenge sur l\'écran d\'accueil de ton iPad pour l\'ouvrir comme une application classique ?',
      options: ['Appuyer sur les trois points (...) dans Power Apps', 'Faire une capture d\'écran comme fond d\'écran', 'La télécharger sur le PlayStation Store', 'Uniquement accessible sur PC de bureau'],
      tip: 'Appuie sur les trois points (...) à côté de l\'application dans Power Apps pour ajouter un raccourci sur l\'écran d\'accueil !',
      takeaway: 'on peut épingler l\'application sur l\'écran d\'accueil de l\'iPad via les trois points (...) dans Power Apps'
    },
    pa07: {
      badge: 'Liens Sportifs',
      prompt: 'Selon les fiches Panthers, quels athlètes dépendent fortement de l\'AGILITÉ (Criss Cross) pour slalomer ou dribbler des défenseurs ?',
      options: ['Basketteurs, footballeurs & skieurs de slalom', 'Nageurs de fond & joueurs d\'échecs', 'Haltérophiles & archers', 'Lanceurs de poids & golfeurs'],
      tip: 'Les basketteurs et footballeurs qui dribblent et les skieurs de slalom entre les piquets ont besoin d\'une grande agilité !',
      takeaway: 'les basketteurs, footballeurs et skieurs de slalom s\'appuient fortement sur l\'agilité'
    },
    pa08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX liens sportifs mis en avant sur les fiches Panthers Fitness Challenge.',
      options: ['Tennis de table & gardiens → Temps de réaction', 'Escalade, tennis & golf → Force de préhension', 'Marathoniens → Sprint 60 m uniquement', 'Surfeurs & poutre → 1500 m uniquement'],
      tip: 'Les gardiens et pongistes ont besoin d\'un temps de réaction éclair ; les grimpeurs, tennismen et golfeurs de force de préhension !',
      takeaway: 'le temps de réaction est clé pour les gardiens et le tennis de table, et la préhension pour l\'escalade, le tennis et le golf'
    },
    pa09: {
      badge: 'Suivi Pluriannuel',
      prompt: 'Sur combien d\'années d\'historique peux-tu « voyager dans le temps » via le menu d\'année, et quels dossiers peux-tu consulter ?',
      options: ['Jusqu\'à 6 ans ; uniquement tes propres résultats', '1 seule semaine ; tous les profils privés', 'Jusqu\'à 6 ans ; tu peux modifier les scores des amis', '1 seule année ; aucune comparaison possible'],
      tip: 'Tes résultats sont conservés année par année (jusqu\'à 6 ans) pour te comparer à toi-même, et tes données restent strictement privées !',
      takeaway: 'l\'application conserve jusqu\'à 6 ans d\'historique personnel et n\'affiche que tes propres résultats'
    },
    pa10: {
      badge: '14 Pages Séparées',
      prompt: 'Si tu as déjà enregistré les Pompes, le Sit & Reach et la Planche et que tu soumets le défi 4 (Sprint 60 m), qu\'advient-il de tes 3 premiers scores ?',
      options: ['Ils restent sauvegardés — seul le défi 4 est mis à jour', 'Les 13 autres défis sont effacés à zéro', 'Il faut ressaisir les 14 défis', 'Ta page Profil est supprimée'],
      tip: 'Chacun des 14 défis a sa propre page — soumettre un défi met uniquement à jour cette épreuve sans effacer les 13 autres !',
      takeaway: 'chaque défi possède sa propre page : en soumettre un n\'efface jamais les 13 autres résultats'
    },
    pa11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'utilisation de l\'application Panthers est FAUSSE ?',
      options: ['On peut se connecter avec un compte Gmail personnel', 'Il faut lire les infos du défi avant de saisir son score', 'La page d\'accueil utilise 2 menus déroulants', 'On peut vérifier à tout moment les défis restants'],
      tip: 'Tu DOIS te connecter avec ton compte Microsoft scolaire — un compte Gmail ou Outlook personnel ne fonctionne pas !',
      takeaway: 'il faut obligatoirement utiliser son compte Microsoft scolaire et non un compte Gmail personnel'
    },
    pa12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la validation par un binôme est FAUSSE ?',
      options: ['Les scores se valident tout seuls sans binôme', 'On choisit un binôme avant de cliquer sur Submit', 'Le binôme ouvre « Verification Requests » pour valider', 'Un meilleur record validé rapporte jusqu\'à 25 points'],
      tip: 'Le score reste en attente jusqu\'à ce que le binôme choisi ouvre « Verification Requests » dans l\'application et l\'approuve !',
      takeaway: 'un score reste en attente tant que le binôme choisi ne l\'a pas approuvé dans « Verification Requests »'
    }
  }
};
