// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Football — mss/football/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Football',
  reflectionTitle: 'RÉFLEXION FOOTBALL',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "⚽ Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en football ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Football →',
    refCalloutSub: "L'essentiel des 5 axes (technique, tactique, règles & sécurité, liens scolaires et histoire) avant de commencer.",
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
    diaryHeader: "⚽ Football — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les triangles de passe se relient à la géométrie en Maths, et se démarquer dans l'espace se transfère au Basketball et à l'Unihockey...",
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
    skills: '1. Technique & Maîtrise du Ballon (12)',
    tactics: '2. Tactique & Prise de Décision (12)',
    rules_safety: '3. Règles, Sécurité & Fair-Play (12)',
    links: '4. Liens Scolaires & Transferts (12)',
    history: '5. Histoire & Place dans la Société (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Détective d\'Espace', prompt: 'Observe le match pendant 20 secondes : repère UN joueur qui se déplace dans un espace libre SANS le ballon pour aider un coéquipier.' },
    { emoji: '👟', title: 'Compteur d\'Intérieur du Pied', prompt: 'Observe les 20 prochaines secondes de jeu : compte combien de passes utilisent l\'INTÉRIEUR du pied pour la précision !' },
    { emoji: '🛡️', title: 'Scout Côté But', prompt: 'Regarde l\'équipe qui défend pendant 20 secondes : repère un défenseur bien placé CÔTÉ BUT (entre l\'attaquant et son propre but).' },
    { emoji: '🌬️', title: 'Pause Posture & Souffle', prompt: 'Tiens-toi droit sur le banc, relâche les épaules vers l\'arrière et prends 4 grandes respirations lentes pour te recentrer.' }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚽</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Maîtriser le Ballon</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Technique &amp; Maîtrise du Ballon</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 Intérieur du Pied = Précision</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">💥 Lacets = Puissance</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🧲 Amortir le Contrôle</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">👀 Dribble Tête Levée</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🧤 Prise en « W » du Gardien</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Pied d'Appui Boussole :</strong> Place ton pied d'appui à côté du ballon, pointé droit vers ta cible.</li>
        <li>• <strong>Garder les Tirs Bas :</strong> Garde le genou et le buste <em>au-dessus</em> du ballon — te pencher en arrière l'envoie dans le ciel.</li>
        <li>• <strong>Amorti Doux :</strong> Relâche et recule légèrement le pied au contact pour poser le ballon près de toi.</li>
        <li>• <strong>Gardiens :</strong> Reste léger sur l'avant des pieds et forme un <strong>« W »</strong> avec pouces et index derrière les tirs hauts.</li>
      </ul>
    </div>

    <!-- 2. Tactics & Decision-Making -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Jouer Malin</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Tactique &amp; Prise de Décision</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🚫 Stop au Jeu en Grappe</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔺 Passe-et-Va &amp; Triangles</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">↔️ Renverser le Jeu</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🛡️ Côté But &amp; Temporiser</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Utiliser la Largeur :</strong> Écarte le jeu vers les lignes de touche pour étirer la défense et ouvrir l'axe.</li>
        <li>• <strong>Les Triangles Gagnent :</strong> Juste après ta passe, déplace-toi dans un couloir libre pour offrir 2 solutions au porteur.</li>
        <li>• <strong>Défense Intelligente :</strong> Reste entre l'attaquant et ton but (côté but), fléchi, et temporise au lieu de te jeter.</li>
      </ul>
    </div>

    <!-- 3. Rules, Safety & Fair Play -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🟨</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Connaître le Sifflet</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Règles, Sécurité &amp; Fair-Play</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🙌 Remises en Touche</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🚩 Corner vs Six Mètres</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">⚠️ Direct / Indirect / Penalty</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🤝 Sécurité &amp; Respect</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Ballon Hors du Jeu :</strong> Le ballon <em>entier</em> doit franchir la ligne. Touche = deux pieds au sol, deux mains par-dessus la tête.</li>
        <li>• <strong>Ligne de But :</strong> Dernier touché par un défenseur = <strong>Corner</strong> ; dernier touché par un attaquant = <strong>Six mètres</strong>.</li>
        <li>• <strong>Sécurité en EPS :</strong> Protège-tibias, lacets noués, zéro tacle glissé, sortir le ballon pour un blessé et respecter l'arbitre.</li>
      </ul>
    </div>

    <!-- 4. Links & Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • L'EPS &amp; les Autres Matières</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens Scolaires &amp; Transferts</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">📐 Maths sur le Terrain</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🔬 Sciences en Mouvement</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🏀 Transfert Jeux d'Invasion</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>📐 Maths :</strong> Triangles de passe = géométrie &amp; angles ; Points (3V / 1N / 0D) &amp; <strong>Différence de buts = Marqués − Encaissés</strong>.</li>
        <li>• <strong>🔬 Sciences :</strong> Gravité + résistance de l'air en vol, herbe mouillée = moins de frottements, <strong>quadriceps</strong> pour frapper, et la hausse du <strong>CO₂</strong> accélère la respiration pendant que le cœur livre l'<strong>O₂</strong>.</li>
        <li>• <strong>🏀 Autres Sports :</strong> Espace, triangles et défense côté but se transfèrent au <strong>Basketball, Unihockey, Benchball &amp; Flag Football</strong>.</li>
      </ul>
    </div>

    <!-- 5. History & Place in Society -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Le Jeu Universel</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Histoire &amp; Place dans la Société</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">📜 1863 &amp; Cuju Antique</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🏆 Coupe du Monde 1930 → Aujourd'hui</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">♿ Football pour Tous</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Racines Anciennes :</strong> Le <em>Cuju</em> est né en Chine il y a plus de 2 000 ans ; la FA anglaise a écrit les premières règles modernes en <strong>1863</strong>.</li>
        <li>• <strong>Coupe du Monde :</strong> Organisée et remportée par l'<strong>Uruguay en 1930</strong> (tous les 4 ans). La Coupe du Monde féminine bat des records d'audience.</li>
        <li>• <strong>Sport Inclusif :</strong> Très peu de matériel requis, plus <strong>Walking Football</strong>, <strong>Foot Amputés</strong> et <strong>Cécifoot</strong> paralympique (ballon à grelots !).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    sk01: {
      badge: 'Repère de Passe',
      prompt: 'Observe le schéma de la chaussure. Quelle zone numérotée donne la passe courte la PLUS PRÉCISE ?',
      options: ['Zone 1 — intérieur du pied', 'Zone 2 — dessus (lacets)', 'Zone 3 — semelle dessous', 'Le tout bout de la pointe'],
      tip: 'L\'intérieur du pied offre une surface large et plate qui rend les passes courtes précises et faciles à contrôler.',
      takeaway: 'utiliser l\'intérieur du pied donne la passe courte la plus précise'
    },
    sk02: {
      badge: 'Repère de Tir',
      prompt: 'Observe le schéma de la chaussure. Quelle zone est la meilleure pour frapper un TIR PUISSANT au but ?',
      options: ['Zone 2 — dessus (lacets)', 'Zone 1 — intérieur du pied', 'Zone 3 — semelle dessous', 'L\'arrière du talon'],
      tip: 'Frapper à travers le ballon avec le cou-de-pied (les lacets) génère beaucoup plus de puissance que l\'intérieur du pied.',
      takeaway: 'frapper avec le cou-de-pied (lacets) génère le plus de puissance au tir'
    },
    sk03: {
      badge: 'Réflexe Rapide',
      prompt: 'En dribblant face aux défenseurs, dois-tu garder les yeux collés au ballon ou LEVER LA TÊTE pour lire le terrain ?',
      options: ['Lever la tête pour lire', 'Yeux collés au ballon'],
      tip: 'Lever la tête te permet de repérer tes coéquipiers démarqués, les défenseurs et les espaces avant d\'être bloqué.',
      takeaway: 'lever la tête en dribblant permet de repérer ses coéquipiers et les espaces libres'
    },
    sk04: {
      badge: 'Réflexe Rapide',
      prompt: 'Pour une remise en touche réglementaire, les DEUX pieds doivent-ils rester au sol au moment de lâcher le ballon ?',
      options: ['Oui — les deux pieds au sol', 'Non — sauter pour la force'],
      tip: 'Décoller un pied pendant une touche est une faute de touche qui rend immédiatement le ballon à l\'adversaire.',
      takeaway: 'les deux pieds doivent rester en contact avec le sol lors d\'une remise en touche réglementaire'
    },
    sk05: {
      badge: 'Pied d\'Appui',
      prompt: 'Lors d\'une passe ou d\'un tir, où doit se placer ton pied d\'appui (le pied qui ne frappe pas) ?',
      options: ['À côté du ballon, vers la cible', 'Loin derrière le ballon, de côté', 'Directement posé sur le ballon', 'Croisé derrière ta jambe de tir'],
      tip: 'Ton pied d\'appui sert de boussole : place-le à côté du ballon, pointé droit vers ta cible.',
      takeaway: 'placer son pied d\'appui à côté du ballon en direction de la cible améliore la précision'
    },
    sk06: {
      badge: 'Contrôle du Ballon',
      prompt: 'Comment AMORTIR (contrôler) une passe rapide pour que le ballon reste tout près de tes pieds ?',
      options: ['Relâcher et reculer le pied au contact', 'Raidir la jambe et renvoyer fort', 'Sauter par-dessus le ballon qui arrive', 'L\'arrêter d\'abord avec les deux mains'],
      tip: 'Reculer légèrement le pied au contact absorbe la vitesse du ballon pour qu\'il se pose proprement devant toi.',
      takeaway: 'relâcher et reculer légèrement le pied au contact permet d\'amortir une passe rapide'
    },
    sk07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour bien DRIBBLER dans un petit espace.',
      options: ['Touches douces et proches du pied', 'Lever la tête pour lire le jeu', 'Pousser le ballon 10 m devant', 'Fixer uniquement ses chaussures'],
      tip: 'Des touches courtes gardent le ballon sous contrôle, et lever la tête t\'aide à choisir la meilleure trajectoire.',
      takeaway: 'un bon dribble combine des touches proches du pied et des coups d\'œil tête levée'
    },
    sk08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles techniques pour une REMISE EN TOUCHE réglementaire.',
      options: ['Deux mains derrière puis au-dessus', 'Les deux pieds restent au sol', 'Lancer d\'une main comme au baseball', 'Avancer de 2 mètres sur le terrain'],
      tip: 'Une touche réglementaire s\'effectue à deux mains depuis derrière la tête, avec les deux pieds au sol sur ou derrière la ligne.',
      takeaway: 'une touche réglementaire utilise les deux mains par-dessus la tête avec les deux pieds au sol'
    },
    sk09: {
      badge: 'Tirer Bas',
      prompt: 'Un joueur envoie sans cesse ses tirs au-dessus de la barre transversale. Quel ajustement simple aide à garder le tir BAS ?',
      options: ['Garder genou et buste au-dessus', 'Se pencher loin en arrière au tir', 'Frapper sous le ballon de la pointe', 'Fermer les yeux lors de la frappe'],
      tip: 'Se pencher en arrière fait monter le ballon — garder le genou et le buste au-dessus du ballon garde les tirs bas et cadrés.',
      takeaway: 'garder le genou et le buste au-dessus du ballon permet de frapper bas et cadré'
    },
    sk10: {
      badge: 'Gardien de But',
      prompt: 'Quand un gardien capte un tir haut à hauteur de poitrine ou de tête, quelle forme ses pouces et index doivent-ils dessiner ?',
      options: ['Un « W » derrière le ballon', 'Deux poings fermés côte à côte', 'Paumes tournées vers l\'extérieur', 'Doigts croisés serrés ensemble'],
      tip: 'La prise en « W » (pouces rapprochés, doigts écartés) crée une barrière sûre qui empêche le ballon de glisser entre les mains.',
      takeaway: 'le gardien forme un « W » avec les pouces et index derrière le ballon pour capter les tirs hauts'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la position d\'attente d\'un gardien est FAUSSE ?',
      options: ['Rester pieds à plat jambes tendues', 'Poids sur l\'avant des pieds', 'Genoux légèrement fléchis et prêts', 'Mains prêtes à hauteur de taille'],
      tip: 'Rester pieds à plat jambes tendues ralentit la détente — reste dynamique sur l\'avant des pieds !',
      takeaway: 'le gardien reste sur l\'avant des pieds genoux fléchis pour réagir et plonger rapidement'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la passe courte précise est FAUSSE ?',
      options: ['Piquer le ballon du bout de la pointe', 'Utiliser l\'intérieur du pied', 'Pointer son pied d\'appui vers la cible', 'Accompagner le geste vers la cible'],
      tip: 'Le pointu offre une toute petite zone de contact qui rend le ballon imprévisible — utilise l\'intérieur du pied !',
      takeaway: 'le tir ou la passe du bout du pied manque de précision comparé à l\'intérieur du pied'
    },
    ta01: {
      badge: 'Appels de Balle',
      prompt: 'Ton coéquipier (BALL) attaque vers la droite et deux défenseurs rouges (X) ferment l\'axe. Quel numéro est le meilleur ESPACE LIBRE pour recevoir une passe facile ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Derrière les deux défenseurs'],
      tip: 'Le Point 3 ouvre une ligne de passe propre et dégagée, loin des deux défenseurs rouges !',
      takeaway: 'se déplacer dans un couloir de passe dégagé offre une solution facile au porteur de balle'
    },
    ta02: {
      badge: 'Réflexe Rapide',
      prompt: 'Juste après avoir passé le ballon à un coéquipier, dois-tu RESTER IMMOBILE ou BOUGER dans un espace libre ?',
      options: ['Bouger dans un espace libre', 'Rester immobile et regarder'],
      tip: '« Passe et va » maintient l\'attaque vivante et offre aussitôt une nouvelle solution au porteur.',
      takeaway: 'passer puis se déplacer aussitôt dans l\'espace libre fait vivre l\'attaque'
    },
    ta03: {
      badge: 'Réflexe Rapide',
      prompt: 'Si le côté droit du terrain est bouché de joueurs, dois-tu RENVERSER LE JEU vers le côté gauche libre ?',
      options: ['Oui — renverser vers l\'espace', 'Non — forcer dans le trafic'],
      tip: 'Renverser le jeu éloigne le ballon de la zone encombrée vers un espace ouvert où ton équipe a du temps.',
      takeaway: 'renverser le jeu déplace le ballon loin des zones encombrées vers un côté libre'
    },
    ta04: {
      badge: 'Jouer Large',
      prompt: 'En quoi s\'écarter LARGE vers les lignes de touche aide-t-il ton équipe en attaque ?',
      options: ['Étire la défense & ouvre l\'axe', 'Rend le terrain beaucoup plus étroit', 'Regroupe tout le monde sur le ballon', 'Empêche les remises en touche'],
      tip: 'Utiliser la largeur étire les défenseurs et libère des intervalles au centre ou sur les ailes.',
      takeaway: 'jouer large étire les défenseurs adverses et crée des espaces au centre'
    },
    ta05: {
      badge: 'Triangles de Passe',
      prompt: 'Pourquoi les entraîneurs demandent-ils toujours de former des TRIANGLES DE PASSE autour du porteur ?',
      options: ['Donne 2 solutions au porteur', 'Aligne tous les joueurs en file', 'Oblige les défenseurs à rester au but', 'Empêche le ballon de sortir'],
      tip: 'Un triangle offre toujours au porteur au moins deux lignes de passe en angle, très difficiles à intercepter.',
      takeaway: 'former des triangles de passe offre au porteur de balle deux solutions en angle'
    },
    ta06: {
      badge: 'Défendre',
      prompt: 'Que signifie défendre « CÔTÉ BUT » (goal-side) au football ?',
      options: ['Rester entre l\'attaquant et ton but', 'Se placer dans le dos de l\'attaquant', 'Courir jusqu\'au poteau de corner', 'Attendre près de la ligne médiane'],
      tip: 'Être côté but signifie te placer entre ton adversaire et ton propre but pour lui barrer l\'accès direct.',
      takeaway: 'défendre côté but signifie rester placé entre l\'attaquant adverse et son propre but'
    },
    ta07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes façons de soutenir un coéquipier qui a le ballon.',
      options: ['Ouvrir une ligne de passe libre', 'Appeler clairement (« Ici ! » / « Gauche ! »)', 'Se cacher derrière un défenseur', 'Se coller à 1 mètre de lui'],
      tip: 'Un bon soutien = se placer dans une ligne de passe dégagée et communiquer pour que le porteur te voie.',
      takeaway: 'se démarquer dans un couloir libre et appeler clairement sont les meilleurs soutiens au porteur'
    },
    ta08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes quand ton équipe DÉFEND.',
      options: ['Rester côté but face à l\'adversaire', 'Temporiser en reculant de profil', 'Courir à 5 sur le porteur de balle', 'Tourner le dos au ballon'],
      tip: 'Le placement côté but et la temporisation gardent ta défense solide et bien organisée.',
      takeaway: 'une bonne défense repose sur le placement côté but et la temporisation patiente'
    },
    ta09: {
      badge: 'Défendre',
      prompt: 'Un attaquant dribble droit vers toi. Pourquoi TEMPORISER (fléchi et patient) est-il plus malin que de te jeter ?',
      options: ['Freine l\'attaquant & évite d\'être éliminé', 'Laisse l\'attaquant sprinter librement', 'Provoque forcément un coup franc', 'Oblige ton gardien à sortir du but'],
      tip: 'Si tu te jettes et que tu rates, l\'attaquant est passé ! Temporiser laisse le temps à tes coéquipiers de revenir.',
      takeaway: 'temporiser ralentit l\'attaquant et laisse le temps aux coéquipiers de se replacer plutôt que de se jeter'
    },
    ta10: {
      badge: 'Attaque en 2c1',
      prompt: 'Toi et un coéquipier partez en 2 contre 1 face à un défenseur. Le défenseur sort sur TOI. Quel est le choix le plus malin ?',
      options: ['Passer à ton coéquipier démarqué', 'Dribbler droit dans le défenseur', 'Envoyer le ballon en touche', 'T\'arrêter et attendre les autres'],
      tip: 'En 2c1, fixe le défenseur : dès qu\'il sort sur toi, ton coéquipier est libre pour une passe facile !',
      takeaway: 'en 2 contre 1, passer dès que le défenseur s\'engage sur soi libère le coéquipier démarqué'
    },
    ta11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'occupation de l\'espace en attaque est FAUSSE ?',
      options: ['Tout le monde doit s\'agglutiner au ballon', 'S\'écarter large pour étirer la défense', 'Former des triangles de passe propres', 'Renverser le jeu vers l\'aile ouverte'],
      tip: 'Jouer en « grappe » autour du ballon supprime les espaces et permet à un seul défenseur de bloquer tout le monde !',
      takeaway: 'éviter le jeu en grappe crée des espaces et de meilleures solutions de passe'
    },
    ta12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel choix tactique est MAUVAIS quand ton coéquipier est enfermé près de la ligne de touche ?',
      options: ['Courir loin vers la ligne de but opposée', 'Offrir une passe courte en soutien', 'Appeler en retrait (« derrière ! »)', 'Te placer en triangle dégagé'],
      tip: 'Un coéquipier pressé a besoin d\'une solution courte et sûre (latérale ou en retrait), pas d\'un partenaire caché à l\'autre bout !',
      takeaway: 'un coéquipier enfermé a besoin d\'un soutien proche en angle plutôt que de partenaires trop éloignés'
    },
    ru01: {
      badge: 'Remises en Jeu',
      prompt: 'Observe le schéma du terrain. Le ballon franchit entièrement la Ligne 1 (ligne de touche). Comment reprend le jeu ?',
      options: ['Remise en touche', 'Corner', 'Renvoi aux 6 mètres', 'Penalty'],
      tip: 'Quand le ballon franchit entièrement la ligne de touche, l\'équipe adverse reprend le jeu par une remise en touche.',
      takeaway: 'quand tout le ballon franchit la ligne de touche, le jeu reprend par une remise en touche'
    },
    ru02: {
      badge: 'Règle de la Main',
      prompt: 'Qui est le SEUL joueur autorisé à toucher le ballon avec les mains, et OÙ ?',
      options: ['Le gardien dans sa surface de réparation', 'Le capitaine partout sur le terrain', 'Les défenseurs dans le rond central', 'N\'importe qui lors d\'un corner'],
      tip: 'Seul le gardien de but peut jouer à la main, et uniquement à l\'intérieur de sa propre surface de réparation !',
      takeaway: 'seul le gardien peut utiliser ses mains, et uniquement dans sa surface de réparation'
    },
    ru03: {
      badge: 'Réflexe Rapide',
      prompt: 'Si un adversaire tombe blessé sur le terrain, sortir le ballon en touche est-il un geste de FAIR-PLAY ?',
      options: ['Oui — beau geste de fair-play', 'Non — continuer l\'attaque'],
      tip: 'Arrêter le jeu pour qu\'un joueur blessé soit soigné est l\'un des plus beaux gestes d\'esprit sportif au football.',
      takeaway: 'sortir le ballon pour un adversaire blessé est un grand geste de fair-play'
    },
    ru04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité à faire avant chaque match de football.',
      options: ['Porter des protège-tibias sous chaussettes', 'Attacher solidement ses lacets', 'Porter colliers et bagues amples', 'Sauter complètement l\'échauffement'],
      tip: 'Les protège-tibias protègent le tibia des chocs, et des lacets bien noués évitent les chutes !',
      takeaway: 'porter des protège-tibias et bien lacer ses chaussures sont des vérifications de sécurité essentielles'
    },
    ru05: {
      badge: 'Remises en Jeu',
      prompt: 'Observe le schéma du terrain. Un DÉFENSEUR envoie le ballon derrière sa propre Ligne 2 (ligne de but). Comment reprend le jeu ?',
      options: ['Corner pour les attaquants', 'Six mètres pour les défenseurs', 'Touche depuis le côté', 'Coup d\'envoi au centre'],
      tip: 'Dernier touché par un défenseur derrière sa ligne de but = Corner ! Dernier touché par un attaquant = Six mètres (goal kick).',
      takeaway: 'si un défenseur sort le ballon derrière sa propre ligne de but, les attaquants obtiennent un corner'
    },
    ru06: {
      badge: 'Remises en Jeu',
      prompt: 'Observe le schéma du terrain. Un ATTAQUANT tire à côté derrière la Ligne 2 (ligne de but). Comment reprend le jeu ?',
      options: ['Six mètres pour les défenseurs', 'Corner pour les attaquants', 'Touche depuis le coin', 'Coup franc à la ligne médiane'],
      tip: 'Quand un attaquant envoie le ballon derrière la ligne de but adverse sans marquer, le jeu reprend par un renvoi aux six mètres.',
      takeaway: 'quand un attaquant tire à côté derrière la ligne de but, le jeu reprend par un renvoi aux six mètres'
    },
    ru07: {
      badge: 'Sécurité en EPS',
      prompt: 'Pourquoi les TACLES GLISSÉS et les tacles semelle en avant sont-ils interdits en cours d\'EPS au Collège ?',
      options: ['Fort risque d\'entorse et de choc tibia', 'Ils rendent le match trop lent', 'Ils usent le ballon trop vite', 'Ils ne sont permis que sur herbe'],
      tip: 'Rester debout et jouer proprement le ballon évite les collisions dangereuses et les entorses de cheville.',
      takeaway: 'interdire les tacles glissés et semelle en avant évite les blessures aux chevilles et aux tibias en EPS'
    },
    ru08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons de montrer un grand FAIR-PLAY pendant un match d\'EPS.',
      options: ['Serrer la main à la fin du match', 'Respecter les décisions de l\'arbitre', 'Contester fort après chaque faute', 'Se moquer d\'un coéquipier qui rate'],
      tip: 'Respecter l\'arbitre, encourager ses partenaires et serrer la main après le match sont au cœur de l\'esprit sportif au CDL.',
      takeaway: 'respecter l\'arbitre et serrer la main en fin de match montrent un grand fair-play'
    },
    ru09: {
      badge: 'Bases du Hors-Jeu',
      prompt: 'Qu\'est-ce que la règle du HORS-JEU cherche à empêcher ?',
      options: ['Attendre seul derrière le dernier défenseur', 'Passer en retrait à son gardien', 'Dribbler deux milieux de terrain', 'Jouer vite une remise en touche'],
      tip: 'Le hors-jeu empêche les attaquants de camper devant le but adverse en attendant un long dégagement.',
      takeaway: 'la règle du hors-jeu empêche un attaquant d\'attendre derrière le dernier défenseur'
    },
    ru10: {
      badge: 'Réflexe Rapide',
      prompt: 'Au COUP D\'ENVOI au point central (Zone 3), peux-tu passer le ballon en arrière à un coéquipier ?',
      options: ['Oui — dans toute direction', 'Non — vers l\'avant uniquement'],
      tip: 'Les lois modernes du jeu autorisent de jouer le coup d\'envoi dans n\'importe quelle direction, y compris vers l\'arrière.',
      takeaway: 'un coup d\'envoi peut être joué dans n\'importe quelle direction, y compris vers l\'arrière'
    },
    ru11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le ballon qui sort « HORS DU JEU » en touche est FAUSSE ?',
      options: ['Il est sorti dès qu\'il effleure la ligne', 'Tout le ballon doit franchir la ligne', 'S\'il touche encore la ligne, il est en jeu', 'Le jeu reprend par une remise en touche'],
      tip: 'Règle classique ! Si UNE SEULE partie du ballon touche encore la ligne, il reste EN JEU. Le ballon ENTIER doit sortir !',
      takeaway: 'un ballon de football n\'est sorti que lorsque la totalité du ballon a franchi la ligne'
    },
    ru12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle action est INTERDITE (une faute) en football d\'EPS ?',
      options: ['Pousser un adversaire dans le dos', 'Passer avec l\'intérieur du pied', 'Temporiser de côté en défense', 'Appeler le ballon dans un espace'],
      tip: 'Pousser, faire un croche-pied ou retenir un adversaire est une faute — joue toujours le ballon proprement !',
      takeaway: 'pousser, faire un croche-pied ou retenir un adversaire est une faute ; il faut toujours jouer le ballon'
    },
    li01: {
      badge: 'Lien Inter-Sports',
      prompt: '« Se déplacer dans un espace libre après sa passe » est clé au football. Quels autres sports d\'EPS utilisent EXACTEMENT la même idée ?',
      options: ['Basketball, Unihockey & Benchball', 'Sprint 100 m & Saut en hauteur', 'Natation solo & Lancer du poids', 'Poutre de gym & Saut en longueur'],
      tip: 'Football, Basketball, Unihockey, Benchball et Flag Football sont tous des JEUX D\'INVASION : l\'espace et la passe s\'y transfèrent directement !',
      takeaway: 'se déplacer dans l\'espace libre se transfère directement au Basketball, à l\'Unihockey et au Benchball'
    },
    li02: {
      badge: 'Lien Inter-Sports',
      prompt: 'Rester « côté but » en défense au football se transfère directement vers quels autres sports d\'EPS au Collège ?',
      options: ['Unihockey & Basketball', 'Saut en longueur en athlétisme', 'Acrosport en gymnastique', 'Allure solo sur 1500 m'],
      tip: 'Dans tout jeu d\'invasion, rester entre ton adversaire et la cible (but ou panier) empêche les occasions faciles.',
      takeaway: 'défendre côté but se transfère vers tous les jeux d\'invasion comme l\'Unihockey et le Basketball'
    },
    li03: {
      badge: 'Réflexe Rapide',
      prompt: 'Pendant un match, ton RYTHME CARDIAQUE et ta RESPIRATION accélèrent pour évacuer le CO₂ et apporter de l\'O₂ aux muscles : VRAI ou FAUX ?',
      options: ['Vrai — évacue CO₂ & apporte O₂', 'Faux — économise l\'oxygène'],
      tip: 'Les muscles des jambes produisent plus de CO₂, ce qui pousse ton cerveau à accélérer la respiration pendant que le cœur pompe plus vite pour évacuer les déchets et livrer de l\'O₂.',
      takeaway: 'le rythme cardiaque et la respiration augmentent au football pour évacuer le CO₂ et apporter de l\'O₂'
    },
    li04: {
      badge: 'Réflexe Rapide',
      prompt: 'Former des « triangles de passe » au football se relie-t-il directement à la GÉOMÉTRIE (angles et formes) en Maths ?',
      options: ['Oui — angles et lignes', 'Non — aucun lien avec les Maths'],
      tip: 'Les triangles créent des angles de passe en diagonale autour des défenseurs — de la vraie géométrie sur le terrain !',
      takeaway: 'les triangles de passe relient la tactique d\'EPS aux angles et à la géométrie en Maths'
    },
    li05: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu frappes un ballon haut dans les airs, quelles DEUX forces agissent sur lui en vol (Sciences) ?',
      options: ['Gravité & résistance de l\'air', 'Magnétisme & électricité', 'Évaporation & fusion', 'Frottement & réaction du sol'],
      tip: 'La gravité attire le ballon vers le sol tandis que la résistance de l\'air (traînée) le freine.',
      takeaway: 'en vol, la gravité attire le ballon vers le bas et la résistance de l\'air le ralentit'
    },
    li06: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu tends la jambe pour frapper le ballon, quel muscle de l\'avant de la cuisse se contracte pour donner la puissance ?',
      options: ['Les quadriceps', 'Les biceps', 'Les deltoïdes', 'Les abdominaux'],
      tip: 'Tes quadriceps (avant de la cuisse) tendent le genou pour frapper le ballon, pendant que les ischio-jambiers se relâchent !',
      takeaway: 'les quadriceps (avant de la cuisse) se contractent pour tendre le genou lors d\'une frappe'
    },
    li07: {
      badge: 'Lien Maths',
      prompt: 'Ton équipe a marqué 8 buts et encaissé 5 buts. Quelle est votre DIFFÉRENCE DE BUTS (Maths) ?',
      options: ['+3 buts', '+13 buts', '−3 buts', '+5 buts'],
      tip: 'La différence de buts est : Buts marqués MOINS Buts encaissés, soit 8 − 5 = +3 buts !',
      takeaway: 'la différence de buts se calcule en soustrayant les buts encaissés aux buts marqués (8 − 5 = +3)'
    },
    li08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités physiques (du Panthers Fitness Challenge) qui aident un milieu de terrain à tenir tout le match et esquiver.',
      options: ['Endurance cardiovasculaire', 'Agilité', 'Retenir son souffle sous l\'eau', 'Équilibre statique en ATR'],
      tip: 'L\'endurance cardiovasculaire permet de courir tout le match, et l\'agilité permet de changer vite de direction !',
      takeaway: 'l\'endurance cardiovasculaire et l\'agilité sont deux qualités clés du Panthers Challenge pour le football'
    },
    li09: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi un ballon fuse-t-il beaucoup plus VITE sur une pelouse mouillée que sur de l\'herbe sèche (Sciences) ?',
      options: ['L\'eau réduit les frottements', 'L\'eau rend le ballon plus lourd', 'La gravité disparaît sous la pluie', 'Le ballon se transforme en glace'],
      tip: 'Une fine pellicule d\'eau diminue le frottement entre le ballon et l\'herbe, ce qui accélère les passes !',
      takeaway: 'un terrain mouillé réduit les frottements de surface, faisant fuser le ballon plus vite'
    },
    li10: {
      badge: 'Lien Maths',
      prompt: 'Dans un tournoi de classe (Victoire = 3 pts, Nul = 1 pt, Défaite = 0 pt), ton équipe a 2 victoires, 1 nul et 1 défaite. Total de points ?',
      options: ['7 points', '6 points', '4 points', '9 points'],
      tip: '(2 × 3) + (1 × 1) + (1 × 0) = 6 + 1 + 0 = 7 points !',
      takeaway: 'le classement au football utilise les Maths : 3 points pour une victoire, 1 pour un nul et 0 pour une défaite'
    },
    li11: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX muscles de la cuisse qui travaillent en paire quand tu armes ta jambe en arrière puis frappes le ballon.',
      options: ['Quadriceps', 'Ischio-jambiers', 'Biceps', 'Triceps'],
      tip: 'Les ischio-jambiers plient le genou à l\'armé ; les quadriceps tendent le genou pour frapper !',
      takeaway: 'les quadriceps et les ischio-jambiers travaillent en paire antagoniste pour armer et frapper'
    },
    li12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle compétence du Football NE SE TRANSFÈRE PAS directement à l\'Unihockey ?',
      options: ['Faire toutes ses passes au pied', 'Lever la tête pour lire le jeu', 'Créer des triangles de passe', 'Défendre côté but face au rival'],
      tip: 'En Unihockey on passe avec la crosse (même si l\'on peut contrôler le ballon du pied), tandis que lecture du jeu, triangles et défense se transfèrent à 100 % !',
      takeaway: 'lecture du jeu, triangles de passe et défense côté but se transfèrent du Football à l\'Unihockey'
    },
    hi01: {
      badge: 'Portée Mondiale',
      prompt: 'Pourquoi le football est-il le sport le plus pratiqué au monde, aussi bien dans les pays riches qu\'en développement ?',
      options: ['Demande très peu de matériel', 'Exige des patinoires coûteuses', 'Se joue uniquement en salle', 'Nécessite 30 joueurs par équipe'],
      tip: 'Il suffit d\'un ballon (ou de chaussettes roulées !) et de deux vestes en guise de buts — il est accessible partout.',
      takeaway: 'le football est le sport le plus populaire au monde notamment parce qu\'il exige très peu de matériel'
    },
    hi02: {
      badge: 'Réflexe Rapide',
      prompt: 'Tous les combien d\'années la Coupe du Monde de la FIFA (masculine et féminine) a-t-elle lieu ?',
      options: ['Tous les 4 ans', 'Chaque année'],
      tip: 'La Coupe du Monde masculine et la Coupe du Monde féminine se déroulent toutes deux tous les 4 ans.',
      takeaway: 'les Coupes du Monde masculine et féminine de la FIFA ont lieu tous les 4 ans'
    },
    hi03: {
      badge: 'Réflexe Rapide',
      prompt: 'La couverture TV et l\'affluence mondiale de la COUPE DU MONDE FÉMININE ont-elles explosé ces dernières années ?',
      options: ['Oui — affluences records', 'Non — arrêtée en 1999'],
      tip: 'La Coupe du Monde féminine rassemble désormais des milliards de téléspectateurs et inspire des millions de jeunes joueuses.',
      takeaway: 'la médiatisation et les affluences de la Coupe du Monde féminine atteignent des niveaux records'
    },
    hi04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX effets positifs du football sur les communautés locales et la société.',
      options: ['Rassemble des cultures variées', 'Crée des amitiés & l\'esprit d\'équipe', 'Empêche les gens de se rencontrer', 'Exige un équipement de luxe'],
      tip: 'Le football réunit des personnes au-delà des langues et cultures, renforçant lien social, esprit d\'équipe et fierté locale.',
      takeaway: 'le football rassemble des cultures diverses et renforce amitiés et esprit d\'équipe'
    },
    hi05: {
      badge: 'Origines',
      prompt: 'Dans quel pays les premières règles modernes officielles du football ont-elles été écrites par la Football Association (FA) en 1863 ?',
      options: ['Angleterre', 'Brésil', 'Uruguay', 'Chine'],
      tip: 'En 1863 à Londres, la FA rédigea les premières Lois du Jeu standardisées, séparant le football du rugby.',
      takeaway: 'les premières règles modernes officielles du football ont été rédigées en Angleterre par la FA en 1863'
    },
    hi06: {
      badge: 'Origine du Mot',
      prompt: 'D\'où vient à l\'origine le surnom « SOCCER » apparu en Grande-Bretagne au XIXe siècle ?',
      options: ['Abréviation d\'« Association » Football', 'Inspiré par des chaussettes en laine', 'Inventé à New York en 1990', 'Abréviation de « Scoring » Goals'],
      tip: 'Des étudiants ont abrégé « Association Football » en « Assoc » puis « Soccer » pour le distinguer du Rugby (« Rugger ») !',
      takeaway: 'le mot « soccer » vient de l\'abréviation d\'« Association Football » au XIXe siècle en Grande-Bretagne'
    },
    hi07: {
      badge: 'Sport Inclusif',
      prompt: 'Comment les athlètes de CÉCIFOOT (football paralympique pour déficients visuels) savent-ils où se trouve le ballon ?',
      options: ['Le ballon contient des grelots', 'Le ballon clignote en néon', 'Les joueurs se tiennent la main', 'Le ballon brille vert fluo'],
      tip: 'Le cécifoot (à 5) utilise un ballon sonore à grelots, des bandes latérales et un public silencieux pour entendre le jeu !',
      takeaway: 'le cécifoot paralympique utilise un ballon à grelots permettant aux joueurs de le repérer au son'
    },
    hi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX versions inclusives du football qui permettent à davantage de personnes de jouer.',
      options: ['Football en marchant (Walking Football)', 'Cécifoot & Football pour amputés', 'Football sans aucune passe', 'Ligue pro sans gardien'],
      tip: 'Des formats adaptés comme le Walking Football, le Cécifoot et le football pour amputés ouvrent le jeu à tous les âges et profils.',
      takeaway: 'des formats inclusifs comme le Walking Football, le Cécifoot et le foot amputés ouvrent le jeu à tous'
    },
    hi09: {
      badge: 'Racines Antiques',
      prompt: 'Il y a plus de 2 000 ans, un jeu de balle au pied appelé CUJU (reconnu par la FIFA comme la plus ancienne forme de football) se jouait en :',
      options: ['Chine', 'Australie', 'Canada', 'Islande'],
      tip: 'Le Cuju (« frapper le ballon du pied ») servait d\'entraînement physique militaire et de divertissement dans la Chine antique !',
      takeaway: 'le Cuju, pratiqué en Chine antique il y a plus de 2 000 ans, est la plus ancienne forme connue de football'
    },
    hi10: {
      badge: 'Coupe du Monde',
      prompt: 'Quel pays a organisé et remporté la toute première Coupe du Monde de la FIFA en 1930 ?',
      options: ['Uruguay', 'Angleterre', 'France', 'Japon'],
      tip: 'L\'Uruguay a accueilli la Coupe du Monde inaugurale en 1930 à Montevideo et battu l\'Argentine 4–2 en finale.',
      takeaway: 'l\'Uruguay a organisé et remporté la toute première Coupe du Monde de la FIFA en 1930'
    },
    hi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'histoire du football est FAUSSE ?',
      options: ['La 1re Coupe du Monde eut lieu en 1998', 'Les règles modernes débutent en 1863', 'Le Cuju était un jeu antique en Chine', '« Soccer » vient d\'Association Football'],
      tip: 'La première Coupe du Monde a eu lieu dès 1930 en Uruguay (la France a organisé et gagné l\'édition 1998) !',
      takeaway: 'la première Coupe du Monde de la FIFA s\'est tenue en 1930 en Uruguay, et non en 1998'
    },
    hi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Cécifoot paralympique (Blind Football) est FAUSSE ?',
      options: ['Le public crie fort pendant le jeu', 'On utilise un ballon avec des grelots', 'Des bandes latérales gardent le ballon', 'Les gardiens de but sont voyants'],
      tip: 'Les spectateurs doivent garder le SILENCE pendant le jeu au Cécifoot pour que les joueurs entendent le ballon et les guides !',
      takeaway: 'au cécifoot, le public reste silencieux pendant le jeu afin que les joueurs entendent le ballon sonore'
    }
  }
};
