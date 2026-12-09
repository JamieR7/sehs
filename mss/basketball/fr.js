// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Basketball — mss/basketball/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Basketball',
  reflectionTitle: 'RÉFLEXION BASKETBALL',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏀 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour PowerPoint !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en basketball ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Basketball →',
    refCalloutSub: "L'essentiel des 5 axes avant de commencer.",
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
    readyRun2Text: "Tu dois terminer 2 manches pour compléter l'activité et débloquer ta Fiche Capture d'Écran pour PowerPoint.",
    startRun2Btn: 'Démarrer la Manche 2 →',
    openDiaryBtn: "📸 DERNIÈRE ÉTAPE : Complète 5 encadrés → Obtiens ta Capture d'Écran (PPT)",
    playAgainBtn: '🔄 Jouer une autre manche',
    sidelineScoutBtn: '👀 Observation 20s',
    reviewPlaybookBtn: '📖 Revoir le Guide Rapide',
    challengeBuddyBtn: '🔗 Défier un camarade',
    changeLensBtn: "Changer d'axe / chrono",
    namePlaceholder: 'Ton Prénom et Nom (ex. Alex M.)',
    diaryHeader: "🏀 Basketball — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: 'ex. Les tirs avec la planche utilisent les angles de réflexion en Maths, et le passe-et-va se transfère au Football et à l\'Unihockey...',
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
    skills: '1. Technique & Gestes (12)',
    tactics: '2. Tactique & Décisions (12)',
    rules_safety: '3. Règles, Sécurité & Fair-Play (12)',
    links: '4. Liens & Transferts (12)',
    history: '5. Histoire & Société (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🎯', title: 'Observateur Triple Menace', prompt: "Observe le match pendant 20 secondes : repère UN joueur qui attrape le ballon et se place en position Triple Menace avant de choisir entre tirer, passer ou dribbler." },
    { emoji: '🛡️', title: 'Détective Écran de Retard', prompt: "Observe le prochain tir : repère un défenseur qui pivote pour faire un ÉCRAN DE RETARD (box-out) afin de sécuriser l'espace du rebond !" },
    { emoji: '⚡', title: 'Compteur Passe-et-Va', prompt: "Regarde l'équipe qui attaque pendant 20 secondes : compte combien de joueurs passent le ballon puis COUPENT immédiatement vers le panier (Passe-et-Va) !" },
    { emoji: '🍪', title: 'Pause Posture & Fouetté du Poignet', prompt: "Tiens-toi droit sur le banc, relâche tes épaules et effectue 5 lents « fouettés du poignet » dans le vide (comme pour plonger la main dans le bocal) afin de te reconcentrer." }
  ],

  // 4. Quick Reference Playbook (Stylised 5-Card HTML)
  playbookHtml: `
    <!-- 1. Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏀</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Maîtriser le ballon</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Technique &amp; Gestes</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 Tir B.E.E.F.</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🖐️ Dribble du bout des doigts</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">⚡ Poitrine / Rebond / Au-dessus</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">👟 Lay-up &amp; Triple Menace</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Tir B.E.E.F. :</strong> <strong>B</strong>alance (équilibre, pieds largeur d'épaules), <strong>E</strong>yes (yeux sur l'arceau), <strong>E</strong>lbow (coude sous le ballon), <strong>F</strong>ollow-through (fouetté du poignet).</li>
        <li>• <strong>Dribble :</strong> Pousse avec le <strong>bout des doigts</strong> (sans taper avec la paume), garde le rebond à hauteur de taille et lève les yeux.</li>
        <li>• <strong>Tir en course (lay-up) :</strong> À droite = appuis Droite-Gauche, monte le genou droit et vise doucement le <strong>coin supérieur du carré de la planche</strong>.</li>
        <li>• <strong>Triple Menace &amp; Pivot :</strong> Prêt à tirer, passer ou dribbler — garde un <strong>pied de pivot</strong> ancré au sol pour tourner sans faire de marcher.</li>
      </ul>
    </div>

    <!-- 2. Tactics & Decision-Making -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Lire le terrain</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Tactique &amp; Décisions</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">↔️ Espacement</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">⚡ Passe-et-Va</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🛡️ Individuelle vs. Zone</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">📦 Écran de retard &amp; 2v1</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Espacement &amp; Passe-et-Va :</strong> Écarte-toi pour qu'un défenseur ne puisse pas couvrir deux attaquants ; passe puis coupe vers le panier.</li>
        <li>• <strong>Défense :</strong> En individuelle tu marques un joueur ; en zone tu protèges un espace. Reste bas, glisse latéralement et reste <strong>entre ton adversaire et le panier</strong>.</li>
        <li>• <strong>Écran de retard &amp; Contre-attaque :</strong> Pivote dos à ton adversaire pour sécuriser le rebond. En 2 contre 1, fixe le défenseur puis passe.</li>
      </ul>
    </div>

    <!-- 3. Rules, Safety & Fair Play -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🟨</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Connaître le sifflet</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Règles, Sécurité &amp; Fair-Play</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🚶 Marcher &amp; Reprise de dribble</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🔢 1 / 2 / 3 Points</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">📏 Ligne = SORTIE</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🤝 Sécurité &amp; Respect</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Violations :</strong> Courir sans dribbler = <strong>Marcher</strong>. Dribbler à deux mains ou reprendre un dribble après s'être arrêté = <strong>Reprise de dribble</strong>.</li>
        <li>• <strong>Points :</strong> Lancer franc = <strong>1 pt</strong> ; dans l'arc = <strong>2 pts</strong> ; derrière la ligne des 3 points = <strong>3 pts</strong>.</li>
        <li>• <strong>Sortie :</strong> Contrairement au football, dès que le ballon ou ton pied <strong>touche</strong> la ligne, c'est immédiatement <strong>DEHORS</strong>.</li>
        <li>• <strong>Sécurité &amp; Fair-Play :</strong> Lacets noués, bijoux retirés, ne pas taper les bras et annoncer ses propres fautes honnêtement en EPS.</li>
      </ul>
    </div>

    <!-- 4. Links & Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • L'EPS et les autres matières</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens &amp; Transferts</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">📐 Maths &amp; Angles</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🔬 Sciences en mouvement</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">⚽🏐 Transferts EPS</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>📐 Maths :</strong> Totaux de points (1, 2, 3), pourcentages de réussite (6/10 = <strong>60 %</strong>) et <strong>angles de réflexion</strong> sur la planche.</li>
        <li>• <strong>🔬 Sciences :</strong> La gravité crée une <strong>trajectoire parabolique</strong>, les semelles en caoutchouc augmentent les <strong>frottements</strong>, les <strong>quadriceps et mollets</strong> propulsent le saut et les <strong>triceps</strong> tendent le coude.</li>
        <li>• <strong>⚽🏐 Autres sports :</strong> Le passe-et-va se transfère au <strong>Football et à l'Unihockey</strong> ; la détente verticale se transfère au <strong>Volleyball</strong>.</li>
      </ul>
    </div>

    <!-- 5. History & Place in Society -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Des paniers de pêches au 3x3</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Histoire &amp; Société</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🍑 1891 Paniers de pêches</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🏅 1936 / 1960 / 1976</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇨🇭 FIBA à Mies</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Origines 1891 :</strong> Le <strong>Dr James Naismith</strong> a inventé le basketball en salle à Springfield (Massachusetts) avec un ballon de football et deux <strong>paniers de pêches</strong>.</li>
        <li>• <strong>Dates clés :</strong> <strong>Senda Berenson</strong> l'a adapté aux femmes en 1892 ; débuts olympiques : Hommes (<strong>1936</strong>), Basket fauteuil paralympique (<strong>1960</strong>), Femmes (<strong>1976</strong>), <strong>3x3</strong> (Tokyo 2020).</li>
        <li>• <strong>Lien suisse :</strong> Le siège mondial de la <strong>FIBA</strong> se trouve juste ici, à <strong>Mies en Suisse</strong> (près de Genève).</li>
      </ul>
    </div>
  `,

  // 5. All 60 Translated Questions (Keyed by ID, same option order & answer index)
  questions: {
    // --- 1. SKILLS & TECHNIQUE ---
    sk01: {
      badge: 'Repères Tir',
      prompt: 'Dans la méthode classique de tir « B.E.E.F. », que signifie la lettre « F » (Follow-through) ?',
      options: ['Fouetté du poignet (main dans le bocal)', 'Faire un sprint avant de tirer', 'Fermer les pieds l\'un contre l\'autre', 'Frapper le ballon à plat avec la paume'],
      tip: 'B = Balance (équilibre), E = Eyes (yeux), E = Elbow (coude sous le ballon), F = Follow-through (fouetté relâché du poignet) !',
      takeaway: 'dans la méthode B.E.E.F., le F correspond au fouetté relâché du poignet'
    },
    sk02: {
      badge: 'Choix Rapide',
      prompt: 'Quand tu dribbles au basketball, dois-tu pousser le ballon avec le BOUT DES DOIGTS ou le frapper avec la PAUME À PLAT ?',
      options: ['Pousser du bout des doigts', 'Frapper avec la paume à plat'],
      tip: 'Le bout des doigts offre un contrôle souple et précis, alors que taper avec la paume fait rebondir le ballon n\'importe où !',
      takeaway: 'dribbler avec le bout des doigts donne bien plus de contrôle que taper avec la paume'
    },
    sk03: {
      badge: 'Visée Planche',
      prompt: 'Regarde le schéma de la planche. Pour réussir un tir en course (lay-up) main droite avec la planche, quel point numéroté est la meilleure cible ?',
      options: ['Point 1', 'Point 2', 'Point 3', 'Aucun de ces points'],
      tip: 'Viser doucement le Point 1 (coin supérieur du carré intérieur de la planche) fait entrer le ballon proprement dans le panier !',
      takeaway: 'viser le coin supérieur du carré intérieur de la planche aide les lay-ups à rentrer proprement'
    },
    sk04: {
      badge: 'Choix Rapide',
      prompt: 'En dribblant sur le terrain, dois-tu LEVER LES YEUX pour observer tes coéquipiers ou garder les yeux collés au ballon ?',
      options: ['Lever les yeux pour observer', 'Garder les yeux sur le ballon'],
      tip: 'Lever la tête te permet de repérer les coéquipiers démarqués, les défenseurs et les couloirs de passe avant de te faire piéger !',
      takeaway: 'lever les yeux en dribblant permet de repérer les coéquipiers ouverts et les défenseurs'
    },
    sk05: {
      badge: 'Choix de Passe',
      prompt: 'Un grand défenseur se tient juste devant toi, les bras levés. Quelle passe est idéale pour transmettre le ballon à un coéquipier proche ?',
      options: ['Une passe à terre (rebond) vive', 'Une passe lente en cloche dans ses mains', 'Un lancer au-dessus de la tête d\'une main', 'Faire rouler le ballon avec le pied'],
      tip: 'Une passe à terre qui rebondit aux deux tiers de la distance passe facilement sous les bras levés du défenseur !',
      takeaway: 'une passe à terre vive permet de passer sous les bras levés d\'un défenseur'
    },
    sk06: {
      badge: 'Triple Menace',
      prompt: 'Quelles sont les TROIS options offensives disponibles quand tu tiens le ballon en position de « TRIPLE MENACE » ?',
      options: ['Tirer, passer ou dribbler', 'Sauter, glisser ou frapper au pied', 'Contrer, intercepter ou faire faute', 'Demander temps mort, sortir ou s\'asseoir'],
      tip: 'La triple menace tient le défenseur en alerte car tu es équilibré et prêt à tirer, passer ou dribbler immédiatement !',
      takeaway: 'la position triple menace te permet de tirer, passer ou dribbler immédiatement'
    },
    sk07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés de la technique de tir B.E.E.F.',
      options: ['Garder le coude rentré sous le ballon', 'Fixer les yeux sur l\'arceau', 'Se pencher en arrière sur un pied', 'Pousser le ballon avec les paumes à plat'],
      tip: 'Garder le coude aligné sous le ballon et fixer l\'arceau garantit une trajectoire droite et régulière !',
      takeaway: 'garder le coude sous le ballon et fixer l\'arceau sont des repères clés du tir B.E.E.F.'
    },
    sk08: {
      badge: 'Pivot',
      prompt: 'Quand tu arrêtes ton dribble et veux te détourner d\'un défenseur en PIVOTANT, que dois-tu faire avec ton pied de pivot ?',
      options: ['Le garder planté au sol', 'Sauter sur les deux pieds en même temps', 'Le faire glisser sur deux mètres', 'Le soulever avant de faire la passe'],
      tip: 'Ton pied de pivot agit comme un clou dans le sol : tu peux tourner à 360° sur l\'avant de ce pied sans faire de marcher !',
      takeaway: 'pivoter exige de garder un pied de pivot planté au sol tout en déplaçant l\'autre'
    },
    sk09: {
      badge: 'Appuis Lay-up',
      prompt: 'Sur un tir en course (lay-up) MAIN DROITE, quelle séquence d\'appuis te propulse proprement vers le Point 1 de la planche ?',
      options: ['Appui Droite, appui Gauche, impulsion Gauche', 'Appui Gauche, appui Droite, impulsion Droite', 'Sauter à deux pieds depuis le milieu', 'Faire quatre petits pas puis sauter'],
      tip: 'Droite-Gauche-Haut ! Prendre impulsion sur le pied gauche te permet de monter le genou droit vers le panier pour gagner en hauteur.',
      takeaway: 'un lay-up main droite utilise les appuis Droite-Gauche avec impulsion sur le pied gauche'
    },
    sk10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour réussir une PASSE POITRINE forte et précise.',
      options: ['Faire un pas vers la cible', 'Finir pouces vers le bas', 'Garder les coudes collés dans le dos', 'Lancer très haut vers le plafond'],
      tip: 'Avancer vers la cible donne de la puissance, et tourner les pouces vers le bas imprime un bon effet au ballon !',
      takeaway: 'une bonne passe poitrine combine un pas vers la cible et les pouces vers le bas'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur un bon DRIBBLE au basketball est FAUSSE ?',
      options: ['Faire rebondir le ballon au-dessus de la tête', 'Pousser avec le bout des doigts', 'Lever les yeux pour lire le jeu', 'Protéger le ballon avec le bras libre'],
      tip: 'Dribbler au-dessus de la tête facilite l\'interception : garde ton dribble autour de la hauteur de la taille !',
      takeaway: 'garder le dribble autour de la taille protège le ballon contre les interceptions'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la visée d\'un tir en course (lay-up) est FAUSSE ?',
      options: ['Viser le Point 2 sur le bord supérieur', 'Viser le Point 1 sur le carré intérieur', 'Poser le ballon doucement sur la planche', 'Monter le genou côté tir'],
      tip: 'Toucher le Point 2 (le bord tout en haut de la planche) renvoie le ballon hors du terrain : vise doucement le Point 1 !',
      takeaway: 'viser doucement le carré intérieur de la planche, et non le bord supérieur, rend le lay-up régulier'
    },

    // --- 2. TACTICS & DECISION-MAKING ---
    ta01: {
      badge: 'Espacement',
      prompt: 'Regarde le schéma du demi-terrain. Ton coéquipier (BALL) est marqué par deux défenseurs rouges (X). Quel point numéroté est le meilleur ESPACE LIBRE pour recevoir une passe facile ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Se placer derrière les deux défenseurs'],
      tip: 'Le Point 3 est grand ouvert sur l\'aile avec un couloir de passe propre, loin des deux défenseurs rouges !',
      takeaway: 'se démarquer dans un couloir libre sur l\'aile offre une solution facile au porteur'
    },
    ta02: {
      badge: 'Passe-et-Va',
      prompt: 'Dans un « PASSE-ET-VA » classique au basketball, que fais-tu immédiatement après avoir passé le ballon à un coéquipier ?',
      options: ['Couper vite vers le panier', 'Rester immobile et regarder', 'Revenir en marchant au milieu', 'Courir droit vers ton coéquipier'],
      tip: 'Passe puis coupe rapidement devant ton défenseur vers le panier pour recevoir une passe retour et finir en lay-up !',
      takeaway: 'le passe-et-va consiste à passer puis couper immédiatement vers le panier'
    },
    ta03: {
      badge: 'Choix Rapide',
      prompt: 'Quand tu défends sur un adversaire qui a le ballon, dois-tu rester ENTRE lui et le panier ?',
      options: ['Oui — rester côté panier', 'Non — rester derrière lui'],
      tip: 'Rester entre ton adversaire et le panier bloque son accès direct vers l\'arceau !',
      takeaway: 'bien défendre au basketball signifie rester entre son adversaire et le panier'
    },
    ta04: {
      badge: 'Rebond',
      prompt: 'Quand un tir rebondit sur l\'arceau, en quoi consiste le réflexe défensif appelé « ÉCRAN DE RETARD » (box-out) ?',
      options: ['Pivoter dos à l\'adversaire pour garder l\'espace', 'Sauter au hasard avant que le ballon retombe', 'Courir aussitôt à l\'autre bout', 'Fermer les yeux et espérer'],
      tip: 'Faire un écran de retard place ton corps entre ton adversaire et le panier pour capter le rebond tranquillement !',
      takeaway: 'l\'écran de retard (box-out) utilise ton corps pour bloquer l\'adversaire et prendre le rebond'
    },
    ta05: {
      badge: 'Systèmes Défensifs',
      prompt: 'Quelle est la principale différence entre la défense INDIVIDUELLE (homme-à-homme) et la défense de ZONE ?',
      options: ['Individuelle marque un joueur ; Zone protège un espace', 'Individuelle se joue à 10 ; Zone à 2', 'La zone autorise les plaquages', 'L\'individuelle ne sert qu\'à 3 points'],
      tip: 'En individuelle tu suis un adversaire précis ; en zone tu défends un secteur défini du terrain !',
      takeaway: 'la défense individuelle marque un joueur précis, tandis que la zone protège un espace du terrain'
    },
    ta06: {
      badge: 'Contre-Attaque 2v1',
      prompt: 'Tu pars en contre-attaque à 2 contre 1 avec un coéquipier. Le défenseur sort sur TOI. Quel est le choix le plus malin ?',
      options: ['Passer à ton coéquipier démarqué', 'Forcer un tir sur le défenseur', 'T\'arrêter et dribbler en arrière', 'Envoyer le ballon en touche'],
      tip: 'Fixe le défenseur sur toi, puis donne une passe propre à ton coéquipier libre pour un lay-up facile !',
      takeaway: 'en contre-attaque 2 contre 1, passer dès que le défenseur sort libère ton coéquipier'
    },
    ta07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bons réflexes pour aider un coéquipier qui a arrêté son dribble et se retrouve bloqué.',
      options: ['Se placer dans un couloir de passe libre', 'Appeler et montrer ses mains en cible', 'Rester caché derrière un défenseur', 'Se coller à un mètre de lui'],
      tip: 'Quand un coéquipier n\'a plus de dribble, démarque-toi vite dans un couloir libre en montrant tes mains !',
      takeaway: 'se placer dans un couloir libre et montrer ses mains aide un coéquipier bloqué'
    },
    ta08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes quand tu DÉFENDS au basketball.',
      options: ['Rester bas en position athlétique', 'Observer la taille (bassin) de l\'adversaire', 'Taper sur le ballon à chaque dribble', 'Tourner le dos au ballon'],
      tip: 'Rester bas permet de glisser vite, et regarder le bassin de l\'adversaire évite de tomber dans ses feintes de tête !',
      takeaway: 'rester bas et observer le bassin de l\'adversaire sont des réflexes défensifs clés'
    },
    ta09: {
      badge: 'Choix de Tir',
      prompt: 'Regarde les zones du demi-terrain. Si tu es tout seul près du panier en contre-attaque, quelle zone offre le tir à 2 points au plus haut pourcentage de réussite ?',
      options: ['Zone 1', 'Zone 2', 'Zone 3', 'Derrière la ligne de fond'],
      tip: 'La Zone 1 (dans la raquette tout près du panier) offre un lay-up à très haut pourcentage de réussite !',
      takeaway: 'la Zone 1 dans la raquette offre les tirs à 2 points les plus faciles comme le lay-up'
    },
    ta10: {
      badge: 'Attaquer une Zone',
      prompt: 'L\'équipe adverse regroupe ses 5 défenseurs dans la raquette en défense de ZONE serrée. Comment les obliger à s\'écarter ?',
      options: ['Faire circuler vite le ballon et tirer extérieur', 'Entasser les 5 attaquants dans la raquette', 'Ne plus faire aucune passe', 'Rester immobile au milieu'],
      tip: 'Des passes rapides autour de l\'arc et des tirs extérieurs obligent la zone à sortir, ouvrant des brèches à l\'intérieur !',
      takeaway: 'des passes rapides et des tirs extérieurs étirent une défense de zone serrée'
    },
    ta11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur un bon ESPACEMENT offensif est FAUSSE ?',
      options: ['Tout le monde doit s\'agglutiner près du ballon', 'S\'écarter sur les ailes et dans les coins', 'Couper dans les espaces après une passe', 'Étirer la défense sur tout le terrain'],
      tip: 'S\'agglutiner près du ballon permet à un seul défenseur de gêner deux attaquants : écarte toujours le jeu !',
      takeaway: 's\'écarter sur le terrain empêche un défenseur de couvrir deux attaquants à la fois'
    },
    ta12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle habitude défensive est MAUVAISE face à un dribbleur rapide ?',
      options: ['Croiser les pieds en se déplaçant', 'Glisser latéralement avec des appuis larges', 'Rester entre l\'adversaire et le panier', 'Lever une main pour gêner le tir'],
      tip: 'Croiser les pieds fait perdre l\'équilibre : utilise des pas chassés rapides avec une base large !',
      takeaway: 'glisser en pas chassés sans croiser les pieds garde l\'équilibre en défense'
    },

    // --- 3. RULES, SAFETY & FAIR PLAY ---
    ru01: {
      badge: 'Violations',
      prompt: 'Quelle violation est sifflée si un joueur marche ou court avec le ballon SANS dribbler ?',
      options: ['Marcher', 'Reprise de dribble', 'Règle des 3 secondes', 'Contre illégal (goaltending)'],
      tip: 'Faire des pas supplémentaires sans dribbler est un marcher : le ballon revient à l\'équipe adverse !',
      takeaway: 'marcher ou courir avec le ballon sans dribbler est une violation de marcher'
    },
    ru02: {
      badge: 'Violations',
      prompt: 'Si tu dribbles, t\'arrêtes en tenant le ballon à deux mains, puis recommences à dribbler, quelle violation commets-tu ?',
      options: ['Reprise de dribble (double dribble)', 'Marcher', 'Passage en force', 'Retour en zone'],
      tip: 'Une fois ton dribble arrêté, tu dois passer ou tirer : recommencer à dribbler est une reprise de dribble !',
      takeaway: 'reprendre un dribble après s\'être arrêté — ou dribbler à deux mains — est une reprise de dribble'
    },
    ru03: {
      badge: 'Zones de Points',
      prompt: 'Regarde le schéma du demi-terrain. Combien de points vaut un panier marqué si les pieds du tireur sont entièrement derrière l\'arc en Zone 3 ?',
      options: ['3 points', '2 points', '1 point', '4 points'],
      tip: 'Tout tir réussi depuis l\'extérieur de la ligne des 3 points (Zone 3) rapporte 3 points !',
      takeaway: 'un panier marqué derrière l\'arc des 3 points vaut 3 points'
    },
    ru04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité essentielles avant un match de basketball en gymnase.',
      options: ['Bien nouer ses lacets', 'Retirer bijoux et montres', 'Laisser les gourdes sur le terrain', 'Jouer avec des lacets défaits'],
      tip: 'Des lacets noués évitent les entorses et retirer les bijoux protège les doigts et visages au rebond !',
      takeaway: 'nouer ses lacets et retirer les bijoux sont des réflexes de sécurité essentiels au basketball'
    },
    ru05: {
      badge: 'Valeur des Points',
      prompt: 'Combien de points vaut un seul LANCER FRANC (accordé après une faute sur un tir) ?',
      options: ['1 point', '2 points', '3 points', '0 point'],
      tip: 'Chaque lancer franc réussi depuis la ligne des lancers francs vaut 1 point !',
      takeaway: 'chaque lancer franc réussi vaut 1 point'
    },
    ru06: {
      badge: 'Règle des Lignes',
      prompt: 'Contrairement au football, si le pied d\'un joueur tenant le ballon TOUCHE la ligne de touche au basketball, est-il HORS DU TERRAIN ?',
      options: ['Oui — toucher la ligne = SORTIE', 'Non — tout le ballon doit sortir'],
      tip: 'Grande différence avec le football ! Au basketball, les lignes font partie de l\'extérieur du terrain.',
      takeaway: 'au basketball, toucher la ligne avec le ballon ou le pied met immédiatement le ballon dehors'
    },
    ru07: {
      badge: 'Zones de Points',
      prompt: 'Regarde le schéma du demi-terrain. Un joueur réussit un tir en suspension depuis la Zone 2 (à l\'intérieur de l\'arc). Combien de points vaut-il ?',
      options: ['2 points', '3 points', '1 point', '5 points'],
      tip: 'Tout panier marqué à l\'intérieur de l\'arc des 3 points (Zone 1 ou Zone 2) vaut 2 points !',
      takeaway: 'tout panier marqué à l\'intérieur de l\'arc des 3 points vaut 2 points'
    },
    ru08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes façons de montrer du FAIR-PLAY lors d\'un match de basketball en EPS.',
      options: ['Annoncer ses propres fautes involontaires', 'Respecter le sifflet de l\'arbitre', 'Taper les poignets adverses au tir', 'Contester fort chaque décision'],
      tip: 'Reconnaître ses fautes et respecter l\'arbitre rendent les matchs d\'EPS agréables et équitables pour tous !',
      takeaway: 'annoncer ses fautes et respecter l\'arbitre montrent un vrai fair-play au basketball'
    },
    ru09: {
      badge: 'Fautes Personnelles',
      prompt: 'Un défenseur tend le bras et tape l\'avant-bras du tireur au lieu du ballon pendant un lay-up. Comment appelle-t-on cela ?',
      options: ['Une faute personnelle (sur tir)', 'Une interception propre', 'Un marcher', 'Une reprise de dribble'],
      tip: 'Le basketball est un sport d\'adresse à contact limité : frapper le bras ou le poignet d\'un adversaire est une faute personnelle !',
      takeaway: 'taper le bras ou le poignet d\'un adversaire est une faute personnelle'
    },
    ru10: {
      badge: 'Choix Rapide',
      prompt: 'Dribbler le ballon en le poussant avec les DEUX mains en même temps est-il une violation de REPRISE DE DRIBBLE ?',
      options: ['Oui — reprise de dribble illégale', 'Non — dribble à deux mains légal'],
      tip: 'On dribble d\'une seule main à la fois : faire rebondir le ballon à deux mains en même temps est une violation !',
      takeaway: 'dribbler avec les deux mains en même temps est une violation de reprise de dribble'
    },
    ru11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le SCORING au basketball est FAUSSE ?',
      options: ['Un lancer franc vaut 2 points', 'Un lancer franc vaut 1 point', 'Dans l\'arc, un panier vaut 2 points', 'Derrière l\'arc, un panier vaut 3 points'],
      tip: 'Un lancer franc vaut 1 point (pas 2) — même si on en tire souvent 2 après une faute sur un tir !',
      takeaway: 'un seul lancer franc vaut 1 point et non 2 points'
    },
    ru12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les RÈGLES du basketball est FAUSSE ?',
      options: ['Marcher sur la ligne de touche est EN JEU', 'Marcher sur la ligne de touche est DEHORS', 'Courir sans dribbler est un marcher', 'Pousser un tireur est une faute'],
      tip: 'Au basketball, la ligne est hors du terrain — contrairement au football où le ballon entier doit sortir !',
      takeaway: 'au basketball, poser le pied sur la ligne met le ballon dehors, contrairement au football'
    },

    // --- 4. LINKS & TRANSFER ---
    li01: {
      badge: 'Lien Maths',
      prompt: 'Ton équipe a réussi 4 paniers à 2 points, 1 tir à 3 points et 2 lancers francs. Quel est votre score total (Maths) ?',
      options: ['13 points', '7 points', '11 points', '15 points'],
      tip: '(4 × 2) + (1 × 3) + (2 × 1) = 8 + 3 + 2 = 13 points !',
      takeaway: 'le score au basketball utilise les Maths : (4×2) + (1×3) + (2×1) = 13 points'
    },
    li02: {
      badge: 'Lien Multi-Sports',
      prompt: 'Couper dans un espace libre après avoir passé (Passe-et-Va) se transfère directement du Basketball vers quelles autres unités d\'EPS ?',
      options: ['Football et Unihockey', '1500m solo et Lancer du poids', 'Poutre et Saut de cheval', 'Saut en hauteur et Longueur'],
      tip: 'Football, Unihockey et Basketball sont tous des jeux d\'invasion : le passe-et-va fonctionne dans chacun d\'eux !',
      takeaway: 'le passe-et-va se transfère directement du Basketball au Football et à l\'Unihockey'
    },
    li03: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi les chaussures de basketball ont-elles des semelles en caoutchouc adhérent sur un parquet lisse (Sciences) ?',
      options: ['Augmente les frottements pour freiner net', 'Supprime la gravité au saut', 'Fait rebondir le ballon plus haut', 'Réduit la résistance de l\'air'],
      tip: 'Le caoutchouc crée de forts frottements avec le sol pour pouvoir s\'arrêter, pivoter et repartir sans glisser !',
      takeaway: 'les semelles en caoutchouc augmentent les frottements pour s\'arrêter et pivoter sans glisser'
    },
    li04: {
      badge: 'Lien Multi-Sports',
      prompt: 'La détente verticale explosive pour prendre un rebond au Basketball se transfère-t-elle directement au contre et au smash en VOLLEYBALL ?',
      options: ['Oui — même détente verticale', 'Non — aucun lien'],
      tip: 'Le rebond au basketball et le smash/contre au volleyball reposent tous deux sur une détente verticale explosive !',
      takeaway: 'la détente verticale explosive se transfère directement entre le Basketball et le Volleyball'
    },
    li05: {
      badge: 'Lien Maths',
      prompt: 'Tu tires 10 lancers francs à l\'entraînement et en réussis 6. Quel est ton pourcentage de réussite (Maths) ?',
      options: ['60 %', '40 %', '16 %', '6 %'],
      tip: '6 divisé par 10 = 0,6, soit 60 % !',
      takeaway: 'réussir 6 lancers francs sur 10 correspond à 60 % de réussite'
    },
    li06: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu tires au panier, la GRAVITÉ incurve la trajectoire du ballon. Comment appelle-t-on cette courbe en Sciences et Maths ?',
      options: ['Un arc parabolique (parabole)', 'Une ligne droite au laser', 'Un rebond en zigzag', 'Un plan horizontal plat'],
      tip: 'Un arc parabolique plus haut offre un angle d\'entrée plus large dans l\'arceau, ce qui pardonne davantage !',
      takeaway: 'la gravité donne au tir de basketball une trajectoire en arc parabolique'
    },
    li07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX groupes musculaires des jambes qui propulsent ton saut vertical au rebond (Physiologie).',
      options: ['Quadriceps', 'Mollets', 'Biceps', 'Triceps'],
      tip: 'Les quadriceps tendent les genoux tandis que les mollets poussent sur la pointe des pieds pour décoller !',
      takeaway: 'les quadriceps et les mollets propulsent le saut vertical au rebond'
    },
    li08: {
      badge: 'Lien Maths',
      prompt: 'Viser le Point 1 de la planche pour un lay-up utilise quel principe de Géométrie (Maths) ?',
      options: ['Angle d\'incidence = angle de réflexion', 'Multiplier une fraction par zéro', 'Calculer le périmètre d\'un triangle', 'Tracer des verticales parallèles'],
      tip: 'L\'angle avec lequel le ballon touche la planche est égal à l\'angle auquel il rebondit vers l\'arceau !',
      takeaway: 'les tirs avec la planche utilisent la géométrie : angle d\'incidence = angle de réflexion'
    },
    li09: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu tends le coude lors du fouetté d\'un tir B.E.E.F., quel muscle à l\'ARRIÈRE du bras se contracte ?',
      options: ['Triceps', 'Biceps', 'Ischio-jambiers', 'Mollets'],
      tip: 'Le triceps (arrière du bras) étend le coude pour propulser ton tir et ta passe poitrine !',
      takeaway: 'le triceps à l\'arrière du bras se contracte pour tendre le coude lors du tir'
    },
    li10: {
      badge: 'Lien Maths',
      prompt: 'L\'équipe A marque 22 points (tous à 2 points). L\'équipe B réussit 8 tirs à 3 points. Qui gagne et de combien (Maths) ?',
      options: ['Équipe B de 2 points', 'Équipe A de 2 points', 'Égalité 22–22', 'Équipe B de 6 points'],
      tip: 'L\'équipe B marque 8 × 3 = 24 points et bat l\'équipe A (22 points) de 2 points !',
      takeaway: '8 tirs à 3 points donnent 24 points, battant 22 points de 2 points'
    },
    li11: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités du Panthers Fitness Challenge essentielles à un meneur qui esquive les défenseurs tout le match.',
      options: ['Agilité', 'Endurance cardiovasculaire', 'Apnée sous l\'eau', 'Équilibre statique sur les mains'],
      tip: 'L\'agilité permet de changer vite de direction en dribble, et l\'endurance de rester lucide pendant les 4 quart-temps !',
      takeaway: 'l\'agilité et l\'endurance cardiovasculaire sont essentielles au basketball'
    },
    li12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien entre Sciences/Maths et Basketball est FAUX ?',
      options: ['Les semelles en caoutchouc suppriment tout frottement', 'La gravité crée un arc parabolique', 'Quadriceps et mollets propulsent le saut', '6 tirs réussis sur 10 font 60 %'],
      tip: 'Les semelles en caoutchouc AUGMENTENT les frottements (elles ne les suppriment pas !) pour s\'arrêter sans glisser !',
      takeaway: 'les semelles en caoutchouc augmentent les frottements sur le parquet plutôt que de les supprimer'
    },

    // --- 5. HISTORY & PLACE IN SOCIETY ---
    hi01: {
      badge: 'Origines',
      prompt: 'Qui a inventé le basketball en décembre 1891 à Springfield (Massachusetts) pour faire bouger les élèves en salle l\'hiver ?',
      options: ['Dr James Naismith', 'Senda Berenson', 'Michael Jordan', 'Pierre de Coubertin'],
      tip: 'Le professeur d\'EPS canadien James Naismith a écrit 13 règles d\'origine et cloué deux paniers de pêches au balcon du gymnase !',
      takeaway: 'le Dr James Naismith a inventé le basketball en décembre 1891 à Springfield'
    },
    hi02: {
      badge: 'Matériel d\'Origine',
      prompt: 'Qu\'est-ce que le Dr James Naismith a cloué en hauteur comme tout premiers paniers en 1891 ?',
      options: ['Des paniers de pêches en bois', 'Des poubelles métalliques', 'Des filets de football', 'Des boîtes à chaussures'],
      tip: 'On jouait avec deux paniers de pêches en bois et un ballon de football — et il fallait sortir le ballon avec un manche à balai après chaque panier !',
      takeaway: 'les tout premiers paniers de basketball en 1891 étaient des paniers de pêches en bois'
    },
    hi03: {
      badge: 'Lien Suisse',
      prompt: 'Le siège mondial de la FIBA (Fédération Internationale de Basketball) se trouve-t-il juste ici en SUISSE (à Mies, près de Genève) ?',
      options: ['Oui — tout près de Genève !', 'Non — en Antarctique'],
      tip: 'La « Maison du Basketball » de la FIBA est à Mies en Suisse, à seulement quelques minutes du Collège du Léman !',
      takeaway: 'le siège mondial de la FIBA se trouve à Mies en Suisse, tout près de Genève'
    },
    hi04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons pour lesquelles le streetball rend le basketball si accessible dans le monde.',
      options: ['Demande juste un ballon et un panier', 'Terrains extérieurs gratuits dans beaucoup de villes', 'Exige des patinoires coûteuses', 'Nécessite 22 joueurs pour commencer'],
      tip: 'On peut jouer en 1v1, 3x3 ou 5v5 sur des terrains publics gratuits presque partout dans le monde avec un seul ballon !',
      takeaway: 'les terrains extérieurs gratuits et le peu de matériel rendent le basketball accessible partout'
    },
    hi05: {
      badge: 'Pionnières',
      prompt: 'Quelques mois après Naismith, qui a adapté le basketball pour les femmes au Smith College en 1892 ?',
      options: ['Senda Berenson', 'Billie Jean King', 'Nadia Comăneci', 'Kathrine Switzer'],
      tip: 'Senda Berenson est surnommée la « mère du basketball féminin » et figure au Hall of Fame !',
      takeaway: 'Senda Berenson a adapté le basketball pour les femmes en 1892 au Smith College'
    },
    hi06: {
      badge: 'Format Olympique',
      prompt: 'Quelle version rapide sur demi-terrain a fait ses débuts olympiques aux Jeux de Tokyo 2020 ?',
      options: ['Le Basketball 3x3', 'Le Basketball 10x10', 'Le Basketball sous-marin', 'Le Basketball à deux ballons'],
      tip: 'Le Basketball 3x3 apporte l\'énergie du streetball aux JO avec une horloge de tir de 12 secondes et un rythme effréné !',
      takeaway: 'le Basketball 3x3 a fait ses débuts olympiques aux Jeux de Tokyo 2020'
    },
    hi07: {
      badge: 'Racines Paralympiques',
      prompt: 'Le basketball en fauteuil roulant est un sport paralympique historique. En quelle année a-t-il débuté aux tout premiers Jeux Paralympiques de Rome ?',
      options: ['1960', '1996', '2012', '1924'],
      tip: 'Le basketball en fauteuil roulant est un sport phare des Jeux Paralympiques depuis leur création à Rome en 1960 !',
      takeaway: 'le basketball en fauteuil roulant est un sport paralympique depuis les tout premiers Jeux en 1960'
    },
    hi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX effets positifs du basketball sur les jeunes et les communautés.',
      options: ['Développe l\'esprit d\'équipe et la communication', 'Rassemble des quartiers et cultures variés', 'Empêche les gens de se rencontrer', 'Exige des clubs privés de luxe'],
      tip: 'Des gymnases scolaires aux parcs urbains, le basketball rassemble des joueurs très divers autour de l\'esprit d\'équipe !',
      takeaway: 'le basketball développe l\'esprit d\'équipe et rassemble des communautés diverses'
    },
    hi09: {
      badge: 'Chronologie Olympique',
      prompt: 'Le basketball masculin a débuté aux JO de Berlin en 1936. En quelle année le basketball FÉMININ a-t-il fait ses débuts olympiques ?',
      options: ['1976 (Montréal)', '1936 (Berlin)', '1900 (Paris)', '2008 (Pékin)'],
      tip: 'Le basketball féminin a rejoint le programme olympique 40 ans après les hommes, aux Jeux de Montréal en 1976 !',
      takeaway: 'le basketball masculin a débuté aux JO en 1936 et le féminin en 1976'
    },
    hi10: {
      badge: 'Anecdote 1891',
      prompt: 'Lors des tout premiers matchs en 1891, quel problème agaçant se produisait après chaque panier marqué ?',
      options: ['Il fallait ressortir le ballon avec une perche', 'Le ballon éclatait sur l\'arceau', 'Le match s\'arrêtait après 1 panier', 'La planche explosait'],
      tip: 'Les paniers de pêches avaient un fond plein ! Il a fallu plusieurs années avant de découper le fond.',
      takeaway: 'en 1891, il fallait ressortir le ballon des paniers de pêches fermés avec une perche'
    },
    hi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'HISTOIRE du basketball est FAUSSE ?',
      options: ['Il a été inventé dehors sur l\'herbe', 'James Naismith l\'a inventé en 1891', 'Senda Berenson l\'a adapté en 1892', 'Les premiers matchs utilisaient un ballon de football'],
      tip: 'Le basketball a été créé EN SALLE dans un gymnase pour occuper les élèves pendant les hivers froids du Massachusetts !',
      takeaway: 'le basketball a été inventé en salle pour l\'EPS hivernale, et non dehors sur l\'herbe'
    },
    hi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le basketball mondial est FAUSSE ?',
      options: ['Le basket fauteuil a débuté en 2020', 'Le siège de la FIBA est à Mies (Suisse)', 'Le 3x3 a débuté aux JO de Tokyo 2020', 'Le basket féminin a débuté aux JO en 1976'],
      tip: 'Le basketball en fauteuil roulant a débuté dès les premiers Jeux Paralympiques en 1960 (c\'est le 3x3 qui a débuté à Tokyo 2020) !',
      takeaway: 'le basket fauteuil a débuté aux Paralympiques de 1960, tandis que le 3x3 a débuté à Tokyo 2020'
    }
  }
};
