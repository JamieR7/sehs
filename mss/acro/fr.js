// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Sports Acro / Acrosport (G8) — mss/acro/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Acrosport (8e)',
  reflectionTitle: 'RÉFLEXION ACROSPORT',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🤸‍♂️ Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Acrosport ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide d\'Acrosport →',
    refCalloutSub: "L'essentiel des 5 axes (sécurité, pyramides, musique, collaboration et sciences) avant de commencer.",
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
    diaryHeader: "🤸‍♂️ Acrosport — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La base d'appui et la 3e loi de Newton se relient aux Sciences, le découpage de 4 pyramides sur 4 minutes aux Maths, et le gainage au Panthers Challenge...",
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
    roles_safety: "1. Rôles, Prises & Zones Sûres (12)",
    balances_pyramids: '2. Équilibres & Pyramides (12)',
    routines_artistry: '3. Création, Musique & Artistique (12)',
    trust_teamwork: '4. Communication & Collaboration (12)',
    science_world: "5. Sciences & Monde de l'Acro (12)"
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🛡️', title: "Contrôleur de Zones Sûres", prompt: "Observe les tapis pendant 20 secondes : vérifie que chaque voltigeur pose ses appuis uniquement sur les épaules ou le bassin — jamais au milieu du dos !" },
    { emoji: '⏱️', title: 'Juge des 3 Secondes', prompt: "Regarde un groupe monter une pyramide : compte silencieusement « 1... 2... 3 ! » pour vérifier le maintien avant la descente de haut en bas." },
    { emoji: '🎵', title: 'Détective de Transitions', prompt: "Observe une répétition : repère UNE transition créative (roulade, effet en canon ou pas synchronisé) qui relie deux figures avec fluidité." },
    { emoji: '🧘', title: 'Pause Gainage & Prises', prompt: "Tiens-toi droit sur le banc, engage ton gainage comme un porteur solide et vérifie la prise poignet-poignet sur tes propres avant-bras." }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Roles, Grips & Safe Weight-Bearing -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Sécurité d'Abord</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Rôles, Prises &amp; Zones d'Appui Sûres</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>3 Rôles Clés :</strong> <strong>Porteur (Base)</strong> = soutien solide au sol ; <strong>Voltigeur (Flyer)</strong> = en hauteur avec fort gainage ; <strong>Pareur (Spotter)</strong> = proche et concentré pour protéger tête, nuque et épaules.</li>
        <li>• <strong>Zones d'Appui Sûres :</strong> Appuyer UNIQUEMENT sur les colonnes osseuses — <strong>épaules</strong> (au-dessus des bras tendus) ou <strong>bassin</strong> (au-dessus des cuisses). <strong>JAMAIS</strong> au milieu du dos !</li>
        <li>• <strong>Prises &amp; Tenue :</strong> Prise <strong>poignet-poignet</strong> (jamais doigts seuls ni vêtements), pieds nus/chaussons antidérapants, sans bijoux.</li>
      </ul>
    </div>

    <!-- 2. Balances, Pyramids & Counter-Balances -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔺</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Maintien 3 Secondes</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Équilibres, Pyramides &amp; Contre-Équilibres</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Maintien de 3 secondes :</strong> Tenir chaque figure collective immobile <strong>3 secondes</strong> (la FIG retire −0,3 par seconde manquante !).</li>
        <li>• <strong>Contre-Tension vs Contre-Équilibre :</strong> <strong>Contre-Tension</strong> = tirer vers l'extérieur par les poignets ; <strong>Contre-Équilibre</strong> = pousser l'un contre l'autre vers l'intérieur.</li>
        <li>• <strong>Montage &amp; Démontage :</strong> Toujours monter <strong>de bas en haut</strong> et démonter <strong>de haut en bas</strong>. Bon gainage, tête haute, bras extérieurs levés et maintien calme de 3 secondes valent mieux qu'une tour instable !</li>
      </ul>
    </div>

    <!-- 3. Routine Design, Music & Artistry -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🎵</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Consignes 8e CDL</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Création, Musique &amp; Artistique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Exigences 8e :</strong> <strong>2 à 10 élèves</strong> par groupe, chanson non explicite de <strong>3 à 5 minutes</strong>, équilibres individuels et de groupe (<strong>chacun dans un équilibre de groupe</strong>), liaisons fluides et <strong>figure optionnelle au mini-tramp</strong>.</li>
        <li>• <strong>Note &amp; Artistique (FIG 2025–2028) :</strong> Évalué sur <strong>Performance, Participation &amp; Collaboration</strong>. Entrée naturelle, expression authentique, synchro, effets en canon et changements de formations sur la musique !</li>
      </ul>
    </div>

    <!-- 4. Communication, Trust & Collaboration -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🤝</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Signaux d'Équipe</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Communication, Confiance &amp; Collaboration</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Signaux Clairs :</strong> Toujours compter les montages/descentes (« Prêts ? 1, 2, 3 ! ») et respecter immédiatement tout appel « Stop / On descend ! ».</li>
        <li>• <strong>Répétitions Efficaces :</strong> Répartir les rôles selon les forces de chacun, répéter par séquences, filmer sur iPad pour vérifier les alignements et adapter en sécurité en cas d'absence.</li>
      </ul>
    </div>

    <!-- 5. Science Links & World of Acro -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Physique &amp; Monde FIG</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sciences &amp; Monde de l'Acrosport</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sciences &amp; Forme :</strong> Base large + centre de gravité bas = stabilité ; 3e loi de Newton en Contre-Tension ; liens directs avec <strong>Planche, Préhension, Sit &amp; Reach et Slackline</strong>.</li>
        <li>• <strong>Monde de l'Acro :</strong> 5 catégories FIG (Duos F/H/Mixte, Trio F, Quatuor H), notation <strong>Difficulté + Exécution + Artistique</strong>, sport phare des World Games &amp; <strong>Mondiaux FIG 2026 (Pesaro, Italie)</strong>, plus le Cirque du Soleil !</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    rs01: {
      badge: 'Zones d\'Appui Sûres',
      prompt: 'Observe le schéma du porteur en table. Quelle zone numérotée sur le dos est une ZONE INTERDITE où le voltigeur ne doit JAMAIS poser pied ou genou ?',
      options: ['Zone 2 (milieu du dos / lombaires)', 'Zone 1 (au-dessus des épaules/bras)', 'Zone 3 (au-dessus du bassin/cuisses)', 'Les trois zones sont sûres'],
      tip: 'Ne jamais appuyer sur la Zone 2 (le milieu de la colonne vertébrale) ! Les appuis se placent uniquement sur les colonnes osseuses : épaules (1) ou bassin (3).',
      takeaway: 'en Acrosport, le voltigeur ne pose jamais d\'appui au milieu du dos, uniquement sur les épaules ou le bassin'
    },
    rs02: {
      badge: 'Rôles en Acrosport',
      prompt: 'Observe le schéma d\'équipe. Quel numéro désigne le PAREUR (Spotter), chargé de protéger la tête, la nuque et les épaules du voltigeur ?',
      options: ['Rôle 3', 'Rôle 1', 'Rôle 2', 'Aucun pareur n\'est utile'],
      tip: 'Le Rôle 1 est le Porteur (Base), le Rôle 2 est le Voltigeur (Flyer) et le Rôle 3 est le Pareur (Spotter) qui sécurise !',
      takeaway: 'le rôle principal du pareur est de rester attentif pour protéger la tête, la nuque et les épaules du voltigeur'
    },
    rs03: {
      badge: 'Rôles en Acrosport',
      prompt: 'Observe le schéma d\'équipe. Quel numéro désigne le PORTEUR (Base), qui assure l\'appui principal au sol et la stabilité ?',
      options: ['Rôle 1', 'Rôle 2', 'Rôle 3', 'Aucun'],
      tip: 'Le Rôle 1 est le Porteur (Base) — il reste au contact du tapis pour soutenir et stabiliser la pyramide !',
      takeaway: 'le porteur reste au contact du tapis pour assurer un soutien solide et stable'
    },
    rs04: {
      badge: 'Réflexe Rapide',
      prompt: 'Dois-tu TOUJOURS pratiquer l\'Acrosport pieds nus (ou en chaussons antidérapants) plutôt qu\'en chaussettes glissantes ?',
      options: ['Oui — pieds nus / chaussons', 'Non — en chaussettes glissantes'],
      tip: 'Les pieds nus ou chaussons antidérapants empêchent le voltigeur de glisser sur les cuisses ou les épaules du porteur !',
      takeaway: 'travailler pieds nus ou en chaussons antidérapants évite les glissades dangereuses lors des portés'
    },
    rs05: {
      badge: 'Prises Sûres',
      prompt: 'Pour saisir un partenaire lors d\'un porté ou d\'une contre-tension, quelle prise est BEAUCOUP plus sûre que d\'accrocher seulement les doigts ?',
      options: ['Prise poignet-poignet (en bracelet)', 'Accrocher uniquement deux doigts', 'Attraper le tissu lâche du T-shirt', 'Croiser seulement les deux pouces'],
      tip: 'La prise poignet-poignet verrouille solidement les avant-bras ensemble et empêche les mains de glisser !',
      takeaway: 'la prise poignet-poignet est beaucoup plus sûre et solide que d\'accrocher les doigts ou les vêtements'
    },
    rs06: {
      badge: 'Choisis Deux',
      prompt: 'Observe le schéma du porteur en table. Sélectionne les DEUX zones d\'appui SÛRES pour le voltigeur.',
      options: ['Zone 1 (au-dessus des épaules / bras tendus)', 'Zone 3 (au-dessus du bassin / cuisses)', 'Zone 2 (milieu du dos / lombaires)', 'Sur la nuque du porteur'],
      tip: 'Les zones 1 (épaules) et 3 (bassin) se trouvent directement au-dessus des colonnes osseuses (bras et cuisses) !',
      takeaway: 'les zones d\'appui sûres sur un porteur en table sont directement au-dessus des épaules et du bassin'
    },
    rs07: {
      badge: 'Alignement du Porteur',
      prompt: 'Pour former une table solide à quatre pattes, comment doivent être alignés tes bras, tes cuisses et ton dos ?',
      options: ['Bras tendus sous les épaules, dos plat gainé', 'Coudes pliés, genoux écartés et ventre creusé', 'Mains tendues très loin devant comme un toboggan', 'Tête rentrée vers le sol avec le dos tout rond'],
      tip: 'Empile les articulations comme des pieds de table : poignets sous les épaules, genoux sous les hanches et dos plat gainé !',
      takeaway: 'un porteur en table empile poignets sous les épaules et genoux sous les hanches avec un dos plat gainé'
    },
    rs08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles clés pour un PAREUR (Rôle 3) pendant une pyramide d\'Acrosport.',
      options: ['Rester proche, mains prêtes près de la tête/des épaules', 'Rester concentré à 100 % sans tenir d\'objet', 'Se placer directement sous les pieds du voltigeur', 'Discuter avec un autre groupe'],
      tip: 'Le pareur reste proche, vigilant et mains libres près du haut du corps du voltigeur — jamais distrait ni coincé dessous !',
      takeaway: 'le pareur reste proche, totalement concentré et prêt à protéger le haut du corps du voltigeur'
    },
    rs09: {
      badge: 'Descentes Sûres',
      prompt: 'Comment un voltigeur doit-il descendre en sécurité des cuisses ou des épaules d\'un porteur à la fin d\'une figure ?',
      options: ['Descendre contrôlé avec aide, genoux fléchis', 'Sauter en arrière sans prévenir le porteur', 'Tomber sec sur les jambes tendues et bloquées', 'Pousser sur la tête du porteur pour sauter haut'],
      tip: 'Ne jamais sauter sans prévenir ! Communique, garde le contact avec le porteur ou le pareur et amortis genoux fléchis.',
      takeaway: 'une descente sûre est annoncée, contrôlée avec l\'aide du porteur ou pareur, et amortie genoux fléchis'
    },
    rs10: {
      badge: 'Technique Voltigeur',
      prompt: 'Pourquoi est-ce un mythe de croire qu\'un bon VOLTIGEUR doit simplement être la personne la plus légère du groupe ?',
      options: ['Un voltigeur doit avoir gainage et équilibre', 'Un voltigeur ne fait presque aucun effort musculaire', 'Un voltigeur doit rester mou comme une poupée de chiffon', 'Seuls les porteurs au sol ont besoin de gainage'],
      tip: 'Un voltigeur relâché paraît deux fois plus lourd ! Un gainage solide et un corps tendu rendent le porté stable et facile.',
      takeaway: 'un bon voltigeur s\'appuie sur le gainage, l\'équilibre et la maîtrise corporelle, pas seulement sur un poids léger'
    },
    rs11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de sécurité en Acrosport est FAUSSE ?',
      options: ['Un porteur en pont peut supporter un voltigeur debout', 'Retirer les bijoux et attacher les cheveux longs', 'Laisser un espace de sécurité entre les groupes', 'Un pareur ne peut pas être à la fois porteur principal et pareur'],
      tip: 'Un porteur en pont ou en position inversée ne doit JAMAIS supporter le poids d\'un voltigeur !',
      takeaway: 'un porteur en pont ou en position inversée ne doit jamais porter le poids d\'un voltigeur'
    },
    rs12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle habitude est DANGEREUSE lors du montage d\'une pyramide ?',
      options: ['Poser le pied lourdement au milieu du dos du porteur', 'Placer l\'appui en douceur sur les épaules ou le bassin', 'Monter lentement en communiquant clairement', 'Garder un pareur prêt à côté de la pyramide'],
      tip: 'Ne jamais poser le pied au milieu du dos — toujours monter en douceur sur les hanches ou les épaules !',
      takeaway: 'il ne faut jamais poser le pied au milieu du dos du porteur lors du montage'
    },
    bp01: {
      badge: 'Temps de Maintien',
      prompt: 'En Acrosport et en gymnastique acrobatique FIG, combien de secondes faut-il tenir une figure statique de GROUPE pour prouver sa maîtrise ?',
      options: ['3 secondes', '0,5 seconde', '30 secondes', 'Aucun maintien nécessaire'],
      tip: 'Tenir chaque pyramide immobile pendant 3 secondes nettes (« 1... 2... 3 ! ») prouve le contrôle et évite les pénalités !',
      takeaway: 'les figures statiques de groupe doivent être tenues immobiles pendant 3 secondes pour prouver la maîtrise'
    },
    bp02: {
      badge: 'Types de Forces',
      prompt: 'Observe le schéma à 2 panneaux. Quel numéro montre une CONTRE-TENSION (partenaires se tenant par les poignets et se penchant vers l\'extérieur en tirant) ?',
      options: ['Panneau 1', 'Panneau 2', 'Aucun panneau', 'Les deux panneaux'],
      tip: 'Le panneau 1 montre la Contre-Tension (traction vers l\'extérieur) ; le panneau 2 montre le Contre-Équilibre (poussée l\'un contre l\'autre) !',
      takeaway: 'la contre-tension utilise une force de traction lorsque les partenaires se penchent vers l\'extérieur en se tenant les poignets'
    },
    bp03: {
      badge: 'Types de Forces',
      prompt: 'Observe le schéma à 2 panneaux. Quel numéro montre un CONTRE-ÉQUILIBRE (partenaires s\'appuyant l\'un contre l\'autre en poussant vers l\'intérieur) ?',
      options: ['Panneau 2', 'Panneau 1', 'Aucun panneau', 'Uniquement un équilibre solo'],
      tip: 'Le panneau 2 montre le Contre-Équilibre — les partenaires appliquent une poussée égale vers l\'intérieur pour se stabiliser !',
      takeaway: 'le contre-équilibre repose sur une poussée égale vers l\'intérieur entre partenaires'
    },
    bp04: {
      badge: 'Réflexe Rapide',
      prompt: 'Pour construire une pyramide de groupe, faut-il la monter de BAS EN HAUT et la démonter de HAUT EN BAS ?',
      options: ['Oui — monter bas→haut, démonter haut→bas', 'Non — les porteurs partent en premier'],
      tip: 'Les porteurs se placent d\'abord, les voltigeurs montent en dernier ; au démontage, les voltigeurs descendent d\'abord pendant que les porteurs restent fixes !',
      takeaway: 'une pyramide se monte toujours de bas en haut et se démonte en sens inverse, de haut en bas'
    },
    bp05: {
      badge: 'Figures à Deux',
      prompt: 'Dans une PYRAMIDE EN PLANCHE (Plank Pyramid), le porteur est allongé sur le dos, genoux pliés et pieds à plat au sol. Où le voltigeur pose-t-il les mains ?',
      options: ['Sur les genoux ou tibias du porteur en planche', 'À plat directement sur le ventre du porteur', 'En équilibre sur le visage ou la tête du porteur', 'Croisées dans le bas de son propre dos'],
      tip: 'Dans la Plank Pyramid, les jambes pliées du porteur forment des piliers solides pour la planche tendue du voltigeur !',
      takeaway: 'dans une pyramide en planche, les genoux pliés du porteur forment des piliers stables pour la planche du voltigeur'
    },
    bp06: {
      badge: 'Hauteur Sûre',
      prompt: 'L\'illustration du cours montre une pyramide à 4 étages, mais en vrai cours d\'EPS, pourquoi limite-t-on la hauteur (généralement 2 niveaux) avec des pareurs ?',
      options: ['Limite les chutes & protège les porteurs', 'Les grandes pyramides sont invisibles en salle', 'La musique s\'arrête si on monte trop haut', 'Les pareurs ne peuvent compter au-delà de deux'],
      tip: 'Les dessins donnent des idées créatives, mais en EPS on reste sur des hauteurs sûres et parées pour protéger les dos et éviter les chutes !',
      takeaway: 'en EPS, on limite la hauteur des pyramides avec des pareurs pour éviter les chutes graves et la surcharge'
    },
    bp07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX figures d\'Acrosport accessibles, esthétiques et sûres pour le Collège.',
      options: ['Debout sur cuisses (Thigh Stand) avec pareur', 'ATR aidé au sol & Contre-tension en V', 'Tour de 4 personnes sans tapis', 'Salto les yeux bandés par-dessus 3 porteurs'],
      tip: 'Les appuis sur cuisses, ATR aidés, pyramides en planche et contre-tensions en V ont un superbe rendu tenus 3 secondes !',
      takeaway: 'les appuis sur cuisses, ATR aidés et contre-tensions offrent un beau rendu en toute sécurité'
    },
    bp08: {
      badge: 'Statique vs Dynamique',
      prompt: 'En gymnastique acrobatique (FIG), quelle est la différence entre un élément d\'ÉQUILIBRE (statique) et un élément DYNAMIQUE ?',
      options: ['Équilibre = maintien 3 s ; Dynamique = envol/catch', 'Équilibre = courir vite ; Dynamique = dormir au tapis', 'Équilibre = solo uniquement ; Dynamique = 10 élèves', 'Il n\'y a absolument aucune différence entre les deux'],
      tip: 'Les éléments statiques mettent en valeur la force, la souplesse et les maintiens de 3 secondes ; les éléments dynamiques incluent envols, rattrapages ou figures optionnelles au mini-tramp !',
      takeaway: 'les éléments statiques valorisent le maintien de 3 secondes tandis que les dynamiques impliquent un envol ou une impulsion'
    },
    bp09: {
      badge: 'Règle FIG 2025–2028',
      prompt: 'Dans le Code de Pointage FIG 2025–2028, quelle pénalité s\'applique si un groupe ne tient un équilibre de 3 secondes que 1 seconde ?',
      options: ['Pénalité de temps (−0,3/s = −0,6 pt)', 'Bonus de +1,0 point pour la rapidité', 'Aucune pénalité si la forme est propre', 'Disqualification immédiate de la compétition'],
      tip: 'Raccourcir un maintien de 3 secondes coûte −0,3 par seconde manquante en FIG — prends le temps de compter 3 secondes pleines !',
      takeaway: 'dans le Code FIG 2025–2028, chaque seconde manquante sur un maintien de 3 s entraîne une pénalité de −0,3'
    },
    bp10: {
      badge: 'Impact Visuel',
      prompt: 'Comment un groupe de 6 élèves peut-il rendre une pyramide basse et SÛRE vraiment impressionnante devant le jury du Gala ?',
      options: ['Gainage solide, tête haute, bras extérieurs levés & calme', 'Empiler les 6 élèves verticalement sur un seul porteur', 'Tourner le dos au public en bavardant pendant le maintien', 'Garder les genoux fléchis et descendre après une demi-seconde'],
      tip: 'Même une pyramide basse et sûre impressionne le Gala quand tout le monde montre un bon gainage, la tête haute (dos proprement cambré si adapté), les bras extérieurs levés et 3 secondes de calme immobile !',
      takeaway: 'un bon gainage, la tête haute, les bras extérieurs levés et un maintien calme de 3 secondes rendent une pyramide sûre impressionnante'
    },
    bp11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la Contre-Tension et le Contre-Équilibre est FAUSSE ?',
      options: ['La Contre-Tension consiste à pousser paume contre paume', 'La Contre-Tension utilise une traction vers l\'extérieur', 'Le Contre-Équilibre utilise une poussée vers l\'intérieur', 'Les deux exigent une force équilibrée des partenaires'],
      tip: 'Pousser paume contre paume est un CONTRE-ÉQUILIBRE — la Contre-Tension consiste à tirer vers l\'extérieur !',
      takeaway: 'pousser vers l\'intérieur est un contre-équilibre, tandis que tirer vers l\'extérieur est une contre-tension'
    },
    bp12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le démontage d\'une pyramide est FAUSSE ?',
      options: ['Les porteurs partent avant le voltigeur', 'Les voltigeurs descendent d\'abord, porteurs fixes', 'Chacun communique avant de casser l\'équilibre', 'Les pareurs restent vigilants jusqu\'au sol'],
      tip: 'Les porteurs ne doivent JAMAIS bouger tant que le voltigeur est encore en haut — rester solide jusqu\'au retour au sol !',
      takeaway: 'les porteurs doivent rester parfaitement fixes jusqu\'à ce que le voltigeur soit redescendu au sol'
    },
    ra01: {
      badge: 'Consignes 8e CDL',
      prompt: 'Selon les consignes d\'Acrosport Niveau 8, combien de personnes peuvent former un groupe et combien de temps dure la chanson ?',
      options: ['2 à 10 personnes ; chanson de 3 à 5 minutes', 'Seulement 2 personnes ; 30 secondes', 'Exactement 15 personnes ; 10 minutes', 'En solo uniquement ; sans musique'],
      tip: 'Les groupes comptent de 2 à 10 élèves sur une chanson non explicite de 3 à 5 minutes de votre choix !',
      takeaway: 'les groupes d\'Acrosport de 8e comptent 2 à 10 élèves sur une chanson non explicite de 3 à 5 minutes'
    },
    ra02: {
      badge: 'Choisis Deux',
      prompt: 'Selon les consignes d\'Acrosport 8e, sélectionne DEUX éléments obligatoires dans votre routine.',
      options: ['Équilibres individuels et de groupe (chacun dans un équilibre de groupe)', 'Mouvements reliés sur une chanson non explicite', 'Une chanson à paroles explicites', 'Au moins 5 saltos arrière chacun'],
      tip: 'L\'enchaînement doit inclure des équilibres individuels et de groupe (CHACUN dans une pyramide), des liaisons sur une chanson non explicite, plus une figure optionnelle au mini-tramp !',
      takeaway: 'la routine de 8e inclut obligatoirement équilibres individuels et de groupe (chacun impliqué) et mouvements sur musique appropriée'
    },
    ra03: {
      badge: 'Critères de Note',
      prompt: 'En Acrosport Niveau 8, quels TROIS piliers déterminent votre note finale ?',
      options: ['Performance, Participation & Collaboration', 'Vitesse de course, Taille & Marque de baskets', 'Uniquement celui qui fait le plus haut salto', 'Un contrôle écrit d\'orthographe en fin de cycle'],
      tip: 'Votre note reflète votre Performance, votre Participation et votre Collaboration tout au long du projet !',
      takeaway: 'la note d\'Acrosport de 8e repose sur la Performance, la Participation et la Collaboration'
    },
    ra04: {
      badge: 'Réflexe Rapide',
      prompt: 'Dans l\'enchaînement d\'Acrosport de 8e, inclure une figure au MINI-TRAMP est-il obligatoire ou OPTIONNEL ?',
      options: ['Optionnel — super bonus créatif', 'Obligatoire pour chaque élève'],
      tip: 'La figure au mini-tramp est OPTIONNELLE — ajoute-la seulement si elle enrichit ta chorégraphie en toute sécurité !',
      takeaway: 'inclure une figure au mini-tramp dans l\'enchaînement d\'Acrosport de 8e est optionnel'
    },
    ra05: {
      badge: 'Fluidité Chorégraphique',
      prompt: 'Comment un bon groupe relie-t-il une pyramide à la suivante au lieu de marcher maladroitement sur le tapis ?',
      options: ['Roulades, roues, effets en canon & pas dansés', 'S\'arrêter complètement pour discuter dix secondes', 'Courir au hasard en rond autour du tapis', 'Couper la musique entre chaque nouvelle figure'],
      tip: 'Des liaisons fluides — roulades synchronisées, roues, effets en canon ou pas dansés — transforment les figures en vrai spectacle !',
      takeaway: 'les transitions créatives (roulades, roues, effets en canon, pas rythmés) donnent de la fluidité à la routine'
    },
    ra06: {
      badge: 'Musicalité',
      prompt: 'Comment votre groupe peut-il utiliser la MUSIQUE (3 à 5 min) pour marquer les juges du Gala ?',
      options: ['Caler les pyramides sur le refrain & le tempo', 'Ignorer la musique comme un simple bruit de fond', 'Choisir un morceau avec des paroles explicites', 'Lancer deux musiques différentes en même temps'],
      tip: 'Synchroniser l\'apogée d\'une pyramide ou un saut collectif avec le refrain ou un temps fort musical crée un vrai effet « waouh » !',
      takeaway: 'caler les pyramides et mouvements synchronisés sur les temps forts et le rythme de la musique valorise l\'artistique'
    },
    ra07: {
      badge: 'Choisis Deux',
      prompt: 'Selon les critères artistiques FIG 2025–2028, sélectionne DEUX qualités de prestation qui séduisent les juges.',
      options: ['Unité & mouvements collectifs synchronisés', 'Entrée naturelle & expression constante', 'Marche militaire rigide & play-back exagéré', 'Laisser un coéquipier immobile sur le côté'],
      tip: 'Le Code FIG 2025–2028 valorise une entrée naturelle, une expression authentique, la synchronisation et l\'implication de tous !',
      takeaway: 'les critères artistiques FIG 2025–2028 récompensent l\'unité synchronisée, une entrée naturelle et une expression constante'
    },
    ra08: {
      badge: 'Outils Chorégraphiques',
      prompt: 'En chorégraphie, qu\'est-ce qu\'un effet en « CANON » (ou effet domino) dans un groupe de 6 élèves ?',
      options: ['Même mouvement enchaîné en vague décalée', 'Chacun fait un geste totalement différent au hasard', 'Rester figé en ligne droite sans bouger', 'Les six élèves quittent le tapis en même temps'],
      tip: 'Un canon — comme une vague de roues, de sauts ou de poses décalées d\'un temps — est très fluide et visuel !',
      takeaway: 'un canon enchaîne le même mouvement l\'un après l\'autre en vague rythmée pour un fort impact visuel'
    },
    ra09: {
      badge: 'Nouveauté FIG 2025–2028',
      prompt: 'Quelle règle du Code FIG 2025–2028 rejoint exactement notre règle CDL selon laquelle « chaque membre doit participer à un équilibre de groupe » ?',
      options: ['Tous les partenaires actifs dans les figures', 'Un partenaire peut rester assis tout le passage', 'Seul le plus grand porteur doit rester sur le tapis', 'Les pareurs sont interdits dans les routines en musique'],
      tip: 'Le CDL comme le Code FIG 2025–2028 exigent que TOUS les membres participent activement aux figures collectives !',
      takeaway: 'le CDL et le Code FIG 2025–2028 exigent l\'implication active de tous les membres dans les éléments de groupe'
    },
    ra10: {
      badge: 'Espace & Formations',
      prompt: 'Pourquoi les meilleures routines changent-elles de FORMATIONS (en V → diagonale → cercle → pyramide finale) sur une chanson de 3 à 5 min ?',
      options: ['Utilise tout l\'espace & captive le public', 'Embrouille ses propres coéquipiers en plein passage', 'Permet de raccourcir la durée de la musique', 'Évite d\'avoir à tenir les équilibres trois secondes'],
      tip: 'Varier les formations, les directions et les niveaux (bas, moyen, haut) rend une routine de 3–5 minutes dynamique et captivante !',
      takeaway: 'varier les formations, directions et niveaux exploite tout l\'espace et captive le public'
    },
    ra11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel choix de chanson ou de routine NE RESPECTE PAS les consignes de 8e ?',
      options: ['Une chanson de 45 secondes avec paroles explicites', 'Une chanson pop ou bande-son propre de 4 minutes', 'Un groupe de 6 élèves tous dans une pyramide', 'Ajouter un saut propre et optionnel au mini-tramp'],
      tip: 'La chanson doit durer entre 3 et 5 minutes et avoir des paroles strictement non explicites !',
      takeaway: 'la musique en Acrosport 8e doit durer 3 à 5 minutes et être strictement non explicite'
    },
    ra12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle habitude artistique est DÉCONSEILLÉE par le Code FIG 2025–2028 ?',
      options: ['Play-back exagéré & grimaces agressives', 'Mouvements synchronisés à travers tout le groupe', 'Entrée naturelle, confiante et final bien tenu', 'Chorégraphie accordée à l\'ambiance de la musique'],
      tip: 'Le Code FIG 2025–2028 déconseille les grimaces exagérées et le play-back — privilégiez une expression naturelle et l\'unité !',
      takeaway: 'le Code FIG 2025–2028 déconseille le play-back et les grimaces excessives au profit d\'une expression authentique'
    },
    ct01: {
      badge: 'Signaux Verbaux',
      prompt: 'Avant qu\'un voltigeur monte sur un porteur ou déclenche un porté, que doit TOUJOURS faire le groupe ?',
      options: ['Vérifier & compter (« Prêts ? 1, 2, 3 ! »)', 'Grimper soudainement pour faire une surprise', 'Rester totalement silencieux du début à la fin', 'Laisser chacun deviner quand il faut porter'],
      tip: 'Des signaux verbaux clairs (« Prêts ? 1, 2, 3, monte ! » et « On descend ! ») garantissent que porteurs et pareurs sont prêts !',
      takeaway: 'des signaux verbaux clairs et un décompte synchronisent les montages, maintiens et descentes en sécurité'
    },
    ct02: {
      badge: 'Réflexe Rapide',
      prompt: 'Si un porteur dit « Stop — j\'ai mal au poignet/dos, on descend ! », le voltigeur et le pareur doivent-ils immédiatement sécuriser la descente ?',
      options: ['Oui — arrêter et descendre aussitôt', 'Non — le forcer à tenir encore 10 secondes'],
      tip: 'La confiance repose sur le respect immédiat de tout signal d\'arrêt ou d\'inconfort !',
      takeaway: 'tout signal d\'arrêt ou de gêne d\'un porteur ou voltigeur doit être respecté immédiatement'
    },
    ct03: {
      badge: 'Collaboration',
      prompt: 'Dans un projet d\'Acrosport de 3 à 5 min jusqu\'à 10 élèves, comment un groupe collaboratif gère-t-il des niveaux variés ?',
      options: ['Adapter les rôles aux forces de chacun', 'Faire tout réaliser par les deux meilleurs gymnastes', 'Laisser les élèves moins à l\'aise hors du tapis', 'Se disputer jusqu\'à la fin du temps de répétition'],
      tip: 'Un bon groupe combine les talents (porteurs, voltigeurs, pareurs, danseurs, chorégraphes) pour que chacun ait un vrai rôle !',
      takeaway: 'une bonne collaboration adapte les rôles aux forces de chacun pour valoriser tout le groupe'
    },
    ct04: {
      badge: 'Confiance Progressive',
      prompt: 'Pourquoi les professeurs demandent-ils de maîtriser d\'abord des figures BASSES au sol avant de tenter des pyramides en hauteur ?',
      options: ['Construit confiance, prises & timing', 'Les pyramides hautes sont trop simples sur scène', 'Les tapis ne protègent que les figures très basses', 'Les figures au sol ne demandent aucun travail d\'équipe'],
      tip: 'Maîtriser d\'abord les figures basses et contre-tensions construit la confiance, le gainage et la synchronisation nécessaires !',
      takeaway: 'commencer par des figures basses développe la confiance, le gainage et le timing avant de monter plus haut'
    },
    ct05: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX méthodes efficaces pour répéter une routine d\'Acrosport de 3 à 5 min pendant les cours d\'EPS.',
      options: ['Planifier l\'ordre des figures et répéter partie par partie', 'Filmer un passage sur iPad pour vérifier alignements et espaces', 'Attendre les 5 dernières minutes avant le Gala pour choisir la musique', 'Ne jamais répéter les transitions entre pyramides'],
      tip: 'Découper la chanson par séquences et visionner un essai sur iPad permet de corriger très vite l\'alignement et les liaisons !',
      takeaway: 'planifier la routine par séquences et s\'auto-évaluer en vidéo sur iPad améliore rapidement le rendu'
    },
    ct06: {
      badge: 'Résolution de Conflit',
      prompt: 'Deux coéquipiers ne sont pas d\'accord sur la chanson ou la pyramide finale. Quelle est la démarche la plus collaborative ?',
      options: ['Tester en sécurité, puis voter ou combiner', 'Quitter le tapis et refuser de participer au groupe', 'Laisser celui qui crie le plus fort tout décider', 'Séparer toute l\'équipe en passages individuels'],
      tip: 'Tester les propositions en sécurité puis combiner ou voter maintient tout le monde impliqué et améliore la note de Collaboration !',
      takeaway: 'tester les idées en sécurité, écouter chacun et trouver un compromis renforce la collaboration'
    },
    ct07: {
      badge: 'Gestion d\'Erreur au Gala',
      prompt: 'Pendant votre passage devant les juges du Gala, un équilibre vacille et redescend 1 seconde trop tôt. Quelle est la meilleure réaction ?',
      options: ['Rester calme & enchaîner avec fluidité', 'Paniquer sur place et se disputer sur le tapis', 'Quitter le praticable en plein milieu du morceau', 'Couper la musique et accuser le voltigeur devant tous'],
      tip: 'Même les champions du monde ont parfois un déséquilibre ! Garder son calme, sourire et reprendre le rythme préserve la note artistique.',
      takeaway: 'si une figure vacille en représentation, garder son calme et enchaîner proprement protège la prestation'
    },
    ct08: {
      badge: 'Synchro Discrète',
      prompt: 'Comment un groupe reste-t-il parfaitement synchronisé sur 3 à 5 minutes sans crier les décomptes devant le public ?',
      options: ['Repères musicaux & comptes chuchotés', 'Regarder sa montre connectée en pleine pyramide', 'Crier « UN ! DEUX ! TROIS ! » à plein volume', 'Observer un autre groupe à l\'autre bout du gymnase'],
      tip: 'Caler les montages et descentes sur des repères précis de la musique avec des signaux discrets rend la prestation très pro !',
      takeaway: 's\'appuyer sur des repères musicaux et des signaux discrets assure une synchronisation fluide'
    },
    ct09: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX responsabilités qui rendent un duo Porteur–Voltigeur solide et fiable.',
      options: ['Le porteur gaine son tronc et confirme sa prise', 'Le voltigeur reste gainé et monte en douceur sans rebondir', 'Le voltigeur gigote pour tester le porteur', 'Le porteur ferme les yeux pendant le montage'],
      tip: 'Un porteur gainé + un voltigeur tonique qui monte sans à-coups assurent stabilité et confiance immédiates !',
      takeaway: 'un porteur gainé et un voltigeur tonique montant sans à-coups garantissent stabilité et confiance'
    },
    ct10: {
      badge: 'Plan B Sécurisé',
      prompt: 'Un coéquipier est absent le jour de l\'évaluation pour votre routine à 6. Quelle est la solution la plus intelligente et sûre ?',
      options: ['Adapter et simplifier en sécurité à l\'échauffement', 'Tenter exactement la même pyramide sans un porteur', 'Refuser complètement de passer le jour du Gala', 'Demander à un spectateur non formé de monter à froid'],
      tip: 'Ne jamais tenter une pyramide s\'il manque un porteur ou un pareur ! Adapter proprement à 5 montre maturité et esprit d\'équipe.',
      takeaway: 'en cas d\'absence d\'un coéquipier, il faut adapter les figures en sécurité plutôt que de manquer d\'un porteur ou pareur'
    },
    ct11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle attitude NUIT à votre note de Participation et Collaboration ?',
      options: ['Rester assis sur le banc pendant que le groupe répète', 'Proposer des idées constructives pour la chorégraphie', 'Parer attentivement ses camarades à chaque essai', 'Aider à installer et ranger les tapis'],
      tip: 'Rester passif pendant que les autres travaillent fait baisser la note de Participation et Collaboration !',
      takeaway: 's\'impliquer dans la création, la parade, les répétitions et le rangement valorise Participation et Collaboration'
    },
    ct12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les rôles en Acrosport est FAUSSE ?',
      options: ['Être pareur est un rôle secondaire sans importance', 'Chaque rôle (Porteur, Voltigeur, Pareur) est essentiel à la sécurité', 'On peut changer de rôle selon les figures de la routine', 'Le contact visuel et les repères améliorent le timing'],
      tip: 'Le rôle de pareur est capital : il protège les camarades et compte même comme rôle actif dans les règles FIG modernes !',
      takeaway: 'chaque rôle — Porteur, Voltigeur et Pareur — est essentiel à la sécurité et à la réussite de la routine'
    },
    sw01: {
      badge: 'Physique des Pyramides',
      prompt: 'Pourquoi une pyramide avec PLUS de porteurs en bas et MOINS de voltigeurs en haut est-elle beaucoup plus stable (Physique) ?',
      options: ['Base d\'appui large & centre de gravité bas', 'Diminue l\'attraction de la gravité dans la salle', 'Rend le volume de la musique beaucoup plus fort', 'Supprime la résistance de l\'air autour des tapis'],
      tip: 'Une base d\'appui large au sol garde le centre de gravité du groupe bas et stable — comme en architecture !',
      takeaway: 'plus de porteurs en bas élargit la base d\'appui et abaisse le centre de gravité, rendant la pyramide stable'
    },
    sw02: {
      badge: 'Lien Panthers Challenge',
      prompt: 'Quelle épreuve du Panthers Fitness Challenge entraîne exactement l\'endurance isométrique du tronc utile aux porteurs et voltigeurs ?',
      options: ['La Planche (gainage)', 'Course de 1500 m', 'Sprint de 60 m', 'Criss Cross'],
      tip: 'La Planche développe l\'endurance musculaire isométrique — idéale pour garder le dos parfaitement gainé dans une pyramide !',
      takeaway: 'la Planche (endurance isométrique) développe directement le gainage indispensable aux porteurs et voltigeurs'
    },
    sw03: {
      badge: 'Monde de l\'Acro',
      prompt: 'Quelle célèbre compagnie canadienne est mondialement connue pour mêler gymnastique acrobatique, musique, mise en scène et pyramides ?',
      options: ['Le Cirque du Soleil', 'La FIFA', 'La FIBA', 'Le Tour de France'],
      tip: 'Le Cirque du Soleil recrute de nombreux anciens champions de gymnastique acrobatique pour ses spectacles en musique !',
      takeaway: 'le Cirque du Soleil mêle gymnastique acrobatique, musique et narration avec d\'anciens champions'
    },
    sw04: {
      badge: 'Réflexe Rapide',
      prompt: 'Chez un porteur en table, les bras tendus et les cuisses alignées agissent-ils comme des COLONNES verticales d\'architecture qui transmettent la charge au sol (Sciences) ?',
      options: ['Oui — colonnes d\'appui verticales', 'Non — élastiques mous'],
      tip: 'Empiler les os à la verticale sous les épaules et les hanches transmet la charge directement au sol sans fragiliser les articulations !',
      takeaway: 'les bras tendus et cuisses verticales agissent comme des colonnes transmettant la charge en sécurité jusqu\'au sol'
    },
    sw05: {
      badge: 'Biomécanique',
      prompt: 'Dans une contre-tension (Panneau 1) où deux partenaires se penchent en arrière, pourquoi doivent-ils tirer avec une force ÉGALE (Physique) ?',
      options: ['Tractions égales & centre de gravité stable', 'Une seule personne tire pendant que l\'autre reste droite', 'La gravité cesse d\'agir également sur les partenaires', 'Des forces inégales rendent toujours l\'équilibre facile'],
      tip: 'Troisième loi de Newton en action ! Des forces de traction égales et opposées s\'équilibrent pour empêcher la chute.',
      takeaway: 'des forces de traction égales et opposées en contre-tension stabilisent les deux partenaires (3e loi de Newton)'
    },
    sw06: {
      badge: 'Sport International',
      prompt: 'Quelles catégories officielles existent en gymnastique acrobatique internationale (FIG) ?',
      options: ['Duo Femmes, Duo Hommes, Duo Mixte, Groupe Femmes, Groupe Hommes', 'Solo Femmes au sol, Solo Hommes au sol et Solo Mixte uniquement', 'Grandes équipes de 11 contre 11 avec un ballon sur grand terrain', 'Uniquement des Duos Mixtes et des équipes synchronisées de 10'],
      tip: 'La FIG organise 5 catégories officielles : Duo féminin, Duo masculin, Duo mixte, Trio féminin (3) et Quatuor masculin (4) !',
      takeaway: 'la gymnastique acrobatique FIG compte 5 catégories : Duos F/H/Mixte, Trio féminin (3) et Quatuor masculin (4)'
    },
    sw07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX autres qualités du Panthers Fitness Challenge (en plus de la Planche) très utiles en Acrosport.',
      options: ['Force de préhension (prises mains/poignets)', 'Souplesse (Sit & Reach) & Équilibre (Slackline)', 'Uniquement la VO₂ Max du Beep Test', 'Uniquement le sprint de 60 m'],
      tip: 'La force de préhension sécurise les prises, la souplesse ouvre les figures et l\'équilibre stabilise les voltigeurs !',
      takeaway: 'la force de préhension, la souplesse et l\'équilibre du Panthers Challenge soutiennent directement l\'Acrosport'
    },
    sw08: {
      badge: 'Mondiaux 2026',
      prompt: 'En septembre 2026, quelle ville côtière italienne a accueilli les 30e Championnats du Monde FIG de gymnastique acrobatique ?',
      options: ['Pesaro', 'Zurich', 'Sydney', 'Toronto'],
      tip: 'Pesaro (Italie) a accueilli les 30e Mondiaux de gymnastique acrobatique en septembre 2026 (et les Championnats d\'Europe en 2027) !',
      takeaway: 'Pesaro en Italie a accueilli les 30e Championnats du Monde FIG de gymnastique acrobatique en septembre 2026'
    },
    sw09: {
      badge: 'Maths & Musique',
      prompt: 'Votre chanson dure 4 minutes (240 secondes). Si vous placez 4 grandes pyramides régulièrement espacées, tous les combien de temps apparaît une pyramide (Maths) ?',
      options: ['Toutes les 60 secondes', 'Toutes les 10 secondes', 'Toutes les 4 minutes', 'Toutes les 15 secondes'],
      tip: '240 secondes ÷ 4 pyramides = 60 secondes par séquence — idéal pour alterner transitions et figures individuelles !',
      takeaway: 'répartir 4 grandes pyramides sur 4 minutes donne environ une pyramide par minute avec des transitions entre elles'
    },
    sw10: {
      badge: 'Notation FIG',
      prompt: 'En gymnastique acrobatique FIG, quelles TROIS notes se combinent (moins les pénalités) pour former le score final ?',
      options: ['Difficulté + Exécution + Artistique', 'Vitesse + Taille + Poids', 'Buts + Passes + Arrêts', 'Âge + Durée + Couleur du costume'],
      tip: 'La notation FIG associe Difficulté (les éléments), Exécution (la propreté technique) et Artistique (expression, synchro et musique) !',
      takeaway: 'la notation FIG en gymnastique acrobatique combine Difficulté, Exécution et Artistique moins les pénalités'
    },
    sw11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation physique sur l\'Acrosport est FAUSSE ?',
      options: ['Placer le poids au milieu de la colonne est le plus solide', 'Une base d\'appui plus large augmente la stabilité', 'Garder le centre de gravité au-dessus de la base évite la chute', 'Des os empilés verticalement supportent bien la compression'],
      tip: 'Le milieu du dos est une zone sans pilier dessous — y poser du poids fragilise la colonne. Toujours appuyer sur les épaules ou le bassin !',
      takeaway: 'le milieu de la colonne est une zone fragile sans appui vertical : les charges doivent reposer sur les épaules ou le bassin'
    },
    sw12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la gymnastique acrobatique dans le monde est FAUSSE ?',
      options: ['C\'est déjà une discipline des JO d\'été', 'C\'est un sport phare des Jeux Mondiaux et Mondiaux FIG', 'Pesaro, en Italie, a accueilli les Mondiaux 2026', 'Elle compte 5 catégories officielles en duo et groupe'],
      tip: 'La gymnastique acrobatique brille aux Jeux Mondiaux (World Games), aux Mondiaux FIG et aux JO de la Jeunesse, mais n\'est pas encore aux JO d\'été !',
      takeaway: 'la gymnastique acrobatique est un sport phare des Jeux Mondiaux et des Mondiaux FIG, mais pas encore des JO d\'été'
    }
  }
};
