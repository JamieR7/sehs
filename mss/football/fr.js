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
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour PowerPoint !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en football ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Football →',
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
    diaryHeader: "⚽ Football — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les triangles de passes se relient aux angles en Maths, et le démarquage se transfère au Basketball et à l'Unihockey...",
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
    { emoji: '👀', title: "Détective d'Espaces", prompt: "Observe le match pendant 20 secondes : repère UN joueur qui se déplace dans un espace libre SANS le ballon pour aider un coéquipier." },
    { emoji: '👟', title: 'Compteur Plat du Pied', prompt: "Observe les 20 prochaines secondes de jeu : compte combien de passes utilisent l'INTÉRIEUR (plat) du pied pour la précision !" },
    { emoji: '🛡️', title: 'Observateur Côté But', prompt: "Regarde l'équipe qui défend pendant 20 secondes : repère un défenseur qui reste CÔTÉ BUT (entre l'attaquant et son propre but)." },
    { emoji: '🌬️', title: 'Pause Posture sur le Banc', prompt: "Tiens-toi droit sur le banc, relâche tes épaules vers l'arrière et prends 4 grandes respirations lentes pour te reconcentrer." }
  ],

  // 4. Quick Reference Playbook (Stylised 5-Card HTML)
  playbookHtml: `
    <!-- 1. Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚽</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Maîtriser le ballon</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Technique &amp; Gestes</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 Plat du pied = Précision</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">💥 Cou-de-pied = Puissance</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🧲 Contrôle amorti</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">👀 Dribble tête levée</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🧤 Prise en « W »</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Pied d'appui boussole :</strong> Place ton pied d'appui à côté du ballon, pointé droit vers ta cible.</li>
        <li>• <strong>Tirer bas :</strong> Garde le genou et le buste <em>au-dessus</em> du ballon — se pencher en arrière envoie le tir au-dessus.</li>
        <li>• <strong>Premier contrôle souple :</strong> Relâche et recule légèrement le pied au contact pour amortir le ballon.</li>
        <li>• <strong>Gardiens :</strong> Reste léger sur la pointe des pieds et forme un <strong>« W »</strong> avec les pouces et index derrière les tirs hauts.</li>
      </ul>
    </div>

    <!-- 2. Tactics & Decision-Making -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Jouer plus malin</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Tactique &amp; Décisions</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🚫 Éviter la grappe</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔺 Passe, bouge &amp; triangles</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">↔️ Renverser le jeu</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🛡️ Côté but &amp; cadrer</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Utiliser la largeur :</strong> Écarte-toi vers les lignes de touche pour étirer la défense et ouvrir l'axe.</li>
        <li>• <strong>Les triangles gagnent :</strong> Juste après ta passe, bouge dans un couloir libre pour offrir 2 solutions au porteur.</li>
        <li>• <strong>Défendre malin :</strong> Reste entre l'attaquant et ton but (côté but), reste bas et cadre pour ralentir au lieu de te jeter.</li>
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
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🙌 Touches</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🚩 Corner vs. Six mètres</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">⚠️ Hors-jeu &amp; Fautes</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🤝 Sécurité &amp; Respect</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Ballon sorti :</strong> Le ballon <em>entier</em> doit franchir la ligne. Touche = deux pieds au sol, deux mains au-dessus de la tête.</li>
        <li>• <strong>Ligne de but :</strong> Touché en dernier par un défenseur = <strong>Corner</strong> ; par un attaquant = <strong>Six mètres (coup de pied de but)</strong>.</li>
        <li>• <strong>Sécurité en EPS :</strong> Protège-tibias, lacets noués, zéro tacle glissé, sortir le ballon si quelqu'un se blesse et respecter l'arbitre.</li>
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
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">📐 Maths sur le terrain</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🔬 Sciences en mouvement</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🏀 Transferts Jeux d'Invasion</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>📐 Maths :</strong> Triangles de passes = géométrie et angles ; classement (3V / 1N / 0D) et <strong>Différence de buts = Marqués − Encaissés</strong>.</li>
        <li>• <strong>🔬 Sciences :</strong> Gravité et résistance de l'air agissent en vol, l'herbe mouillée réduit les frottements, les <strong>quadriceps</strong> tendent le genou pour frapper, et la hausse du <strong>CO₂</strong> accélère la respiration pendant que le cœur apporte l'<strong>O₂</strong>.</li>
        <li>• <strong>🏀 Autres sports :</strong> Espaces, triangles et défense côté but se transfèrent au <strong>Basketball, Unihockey, Benchball &amp; Flag Football</strong>.</li>
      </ul>
    </div>

    <!-- 5. History & Place in Society -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Le Sport Universel</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Histoire &amp; Société</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">📜 1863 &amp; Cuju ancien</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🏆 Coupe du Monde 1930 → Aujourd'hui</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">♿ Football pour Tous</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Racines anciennes :</strong> Le <em>Cuju</em> est né en Chine il y a plus de 2 000 ans ; la FA anglaise a écrit les premières règles modernes en <strong>1863</strong>.</li>
        <li>• <strong>Coupe du Monde :</strong> Première édition accueillie et gagnée par l'<strong>Uruguay en 1930</strong> (tous les 4 ans). La Coupe du Monde féminine bat des records d'audience.</li>
        <li>• <strong>Sport inclusif :</strong> Peu de matériel nécessaire, plus le <strong>Football en marchant</strong>, le <strong>Football pour amputés</strong> et le <strong>Cécifoot</strong> paralympique (ballon à grelots !).</li>
      </ul>
    </div>
  `,

  // 5. All 60 Translated Questions (Keyed by ID, same option order & answer index)
  questions: {
    // --- 1. SKILLS & TECHNIQUE ---
    sk01: {
      badge: 'Repère Passe',
      prompt: 'Regarde le schéma de la chaussure. Quelle zone numérotée donne la passe courte la plus PRÉCISE ?',
      options: ['Zone 1 — intérieur (plat) du pied', 'Zone 2 — dessus des lacets (cou-de-pied)', 'Zone 3 — dessous de la semelle', 'Le bout de la pointe du pied'],
      tip: "L'intérieur du pied offre une surface large et plate qui rend les passes courtes précises et faciles à contrôler.",
      takeaway: "utiliser l'intérieur (plat) du pied donne la passe courte la plus précise"
    },
    sk02: {
      badge: 'Repère Tir',
      prompt: 'Regarde le schéma de la chaussure. Quelle zone est idéale pour frapper un tir PUISSANT au but ?',
      options: ['Zone 2 — dessus des lacets (cou-de-pied)', 'Zone 1 — intérieur du pied', 'Zone 3 — dessous de la semelle', 'L\'arrière du talon'],
      tip: 'Frapper le ballon avec les lacets (cou-de-pied) génère beaucoup plus de puissance que le plat du pied.',
      takeaway: 'frapper avec les lacets (cou-de-pied) génère le plus de puissance au tir'
    },
    sk03: {
      badge: 'Choix Rapide',
      prompt: 'En dribblant devant des défenseurs, dois-tu garder les yeux collés au ballon ou LEVER LA TÊTE pour observer le terrain ?',
      options: ['Lever la tête pour observer', 'Garder les yeux collés au ballon'],
      tip: 'Lever la tête te permet de repérer les coéquipiers démarqués, les défenseurs et les espaces avant de te faire piéger.',
      takeaway: 'lever la tête en dribblant permet de repérer ses coéquipiers et les espaces'
    },
    sk04: {
      badge: 'Choix Rapide',
      prompt: 'Pour une remise en jeu (touche) réglementaire, les DEUX pieds doivent-ils rester au sol au moment de lâcher le ballon ?',
      options: ['Oui — les deux pieds au sol', 'Non — sauter pour plus de force'],
      tip: 'Décoller un pied pendant une touche est une faute de touche qui rend le ballon à l\'équipe adverse.',
      takeaway: 'les deux pieds doivent rester au sol lors d\'une touche réglementaire'
    },
    sk05: {
      badge: "Pied d'Appui",
      prompt: 'Quand tu fais une passe ou un tir, où doit se placer ton pied d\'appui (celui qui ne frappe pas) ?',
      options: ['À côté du ballon, pointé vers la cible', 'Loin derrière le ballon, de travers', 'Directement sur le ballon', 'Croisé derrière la jambe de frappe'],
      tip: 'Ton pied d\'appui agit comme une boussole : place-le à côté du ballon en pointant droit vers ta cible.',
      takeaway: "placer son pied d'appui à côté du ballon en pointant vers la cible améliore la précision"
    },
    sk06: {
      badge: 'Contrôle',
      prompt: 'Comment AMORTIR (contrôler) une passe rapide pour que le ballon reste près de tes pieds ?',
      options: ['Relâcher et reculer le pied au contact', 'Raidir la jambe et frapper fort', 'Sauter par-dessus le ballon', 'L\'arrêter d\'abord avec les mains'],
      tip: 'Reculer légèrement le pied au contact absorbe la vitesse du ballon pour qu\'il se pose proprement à tes pieds.',
      takeaway: 'relâcher et reculer légèrement le pied au contact permet d\'amortir une passe rapide'
    },
    sk07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour bien DRIBBLER dans des espaces réduits.',
      options: ['Faire des touches douces et proches', 'Lever la tête pour lire le jeu', 'Pousser le ballon à 10 mètres devant', 'Regarder uniquement ses chaussures'],
      tip: 'Des touches proches gardent le ballon sous contrôle, et lever la tête t\'aide à choisir le bon chemin.',
      takeaway: 'bien dribbler combine des touches proches et le fait de lever la tête pour lire le jeu'
    },
    sk08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles techniques pour réussir une TOUCHE légale.',
      options: ['Deux mains derrière et au-dessus de la tête', 'Les deux pieds restent au sol', 'Lancer d\'une seule main', 'Avancer de 2 mètres sur le terrain'],
      tip: 'Une touche légale se fait à deux mains par-dessus la tête, avec les deux pieds au sol sur ou derrière la ligne.',
      takeaway: 'une touche légale se fait à deux mains au-dessus de la tête avec les deux pieds au sol'
    },
    sk09: {
      badge: 'Tirer Bas',
      prompt: 'Un joueur envoie sans cesse ses tirs au-dessus de la barre transversale. Quel ajustement simple aide à garder les tirs BAS ?',
      options: ['Garder le genou et le buste au-dessus du ballon', 'Se pencher loin en arrière en frappant', 'Frapper sous le ballon de la pointe', 'Fermer les yeux au contact'],
      tip: 'Se pencher en arrière fait monter le ballon : garder le genou et le buste au-dessus garde la frappe basse et cadrée.',
      takeaway: 'garder le genou et le buste au-dessus du ballon aide à garder les tirs bas et cadrés'
    },
    sk10: {
      badge: 'Gardien de But',
      prompt: 'Quand un gardien capte un tir haut (poitrine ou tête), quelle forme ses pouces et index doivent-ils dessiner ?',
      options: ['Un « W » derrière le ballon', 'Deux poings fermés côte à côte', 'Paumes tournées vers l\'extérieur', 'Doigts croisés très serrés'],
      tip: 'La prise en « W » (pouces proches, doigts écartés) crée une barrière sûre pour que le ballon ne glisse pas.',
      takeaway: 'les gardiens forment un « W » derrière le ballon pour capter les tirs hauts en sécurité'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la posture d\'attente d\'un gardien est FAUSSE ?',
      options: ['Rester à plat sur les talons, jambes tendues', 'Mettre le poids sur l\'avant des pieds', 'Garder les genoux légèrement fléchis', 'Garder les mains prêtes à hauteur de taille'],
      tip: 'Rester à plat jambes tendues ralentit le plongeon : reste léger sur l\'avant des pieds !',
      takeaway: 'les gardiens restent sur l\'avant des pieds, genoux fléchis, pour réagir vite'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur une passe courte précise est FAUSSE ?',
      options: ['Frapper le ballon du bout de la pointe (pointu)', 'Utiliser l\'intérieur du pied', 'Pointer le pied d\'appui vers la cible', 'Accompagner le geste vers la cible'],
      tip: 'Le pointu offre une zone de contact minuscule et imprécise : utilise l\'intérieur du pied !',
      takeaway: 'le pointu rend les passes imprécises, alors que le plat du pied assure la précision'
    },

    // --- 2. TACTICS & DECISION-MAKING ---
    ta01: {
      badge: 'Démarquage',
      prompt: 'Ton coéquipier (BALL) attaque vers la droite, et deux défenseurs rouges (X) bloquent le milieu. Quel point numéroté est le meilleur ESPACE LIBRE pour recevoir une passe facile ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Derrière les défenseurs rouges'],
      tip: 'Le Point 3 offre à ton coéquipier un couloir de passe propre et dégagé, loin des deux défenseurs rouges !',
      takeaway: 'se démarquer dans un couloir libre loin des défenseurs offre une solution facile au porteur'
    },
    ta02: {
      badge: 'Choix Rapide',
      prompt: 'Juste après avoir passé le ballon à un coéquipier, dois-tu RESTER IMMOBILE ou BOUGER dans un espace libre ?',
      options: ['Bouger dans un espace libre', 'Rester immobile et regarder'],
      tip: '« Passe et va » fait vivre l\'attaque et offre aussitôt une solution de retour à ton coéquipier.',
      takeaway: 'passer et se déplacer dans un espace libre maintient l\'attaque dynamique'
    },
    ta03: {
      badge: 'Choix Rapide',
      prompt: 'Si le côté droit du terrain est saturé de joueurs, dois-tu RENVERSER LE JEU vers le côté gauche libre ?',
      options: ['Oui — renverser vers l\'espace', 'Non — forcer dans la foule'],
      tip: 'Renverser le jeu sort le ballon de la zone encombrée pour donner temps et espace à ton équipe.',
      takeaway: 'renverser le jeu déplace le ballon loin de la foule vers un espace libre'
    },
    ta04: {
      badge: 'Utiliser la Largeur',
      prompt: 'Comment s\'écarter en LARGEUR vers les lignes de touche aide-t-il ton équipe en attaque ?',
      options: ['Étire la défense et ouvre des brèches au centre', 'Rend le terrain beaucoup plus étroit', 'Regroupe tout le monde près du ballon', 'Empêche les touches d\'arriver'],
      tip: 'Utiliser la largeur écarte les défenseurs, ouvrant des espaces dans l\'axe ou sur les ailes.',
      takeaway: 'utiliser la largeur étire les défenseurs et ouvre des espaces au centre'
    },
    ta05: {
      badge: 'Triangles de Passes',
      prompt: 'Pourquoi les entraîneurs demandent-ils toujours de former des TRIANGLES DE PASSES autour du porteur de ballon ?',
      options: ['Donne 2 options de passe au porteur', 'Aligne tous les joueurs sur une droite', 'Oblige les défenseurs à rester dans le but', 'Empêche le ballon de sortir'],
      tip: 'Un triangle donne au porteur au moins deux angles de passe différents, bien plus difficiles à défendre.',
      takeaway: 'former des triangles de passes donne deux solutions en angle au porteur'
    },
    ta06: {
      badge: 'Défense',
      prompt: 'Que signifie défendre « CÔTÉ BUT » (goal-side) au football ?',
      options: ['Rester entre l\'attaquant et son propre but', 'Rester derrière le dos de l\'attaquant', 'Poursuivre le ballon dans le coin', 'Attendre sur la ligne médiane'],
      tip: 'Être côté but signifie se placer entre son adversaire et son propre but pour lui barrer la route directe.',
      takeaway: "défendre côté but signifie rester entre l'attaquant et son propre but"
    },
    ta07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons intelligentes de soutenir un coéquipier qui a le ballon.',
      options: ['Se placer dans un couloir de passe libre', 'Appeler clairement (« Ici ! » / « À gauche ! »)', 'Rester caché derrière un défenseur', 'Se coller à moins d\'un mètre de lui'],
      tip: 'Bien soutenir = trouver un couloir dégagé et communiquer pour que ton coéquipier te repère.',
      takeaway: 'se placer dans un couloir libre et appeler clairement sont les meilleurs soutiens'
    },
    ta08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes quand ton équipe DÉFEND.',
      options: ['Rester côté but face à son adversaire', 'Cadrer en pas chassés pour ralentir', 'Courir à 5 sur le ballon', 'Tourner le dos au ballon'],
      tip: 'Le placement côté but et un cadrage patient gardent ta défense solide et organisée.',
      takeaway: 'bien défendre repose sur le placement côté but et un cadrage patient'
    },
    ta09: {
      badge: 'Défense',
      prompt: 'Un attaquant dribble droit vers toi. Pourquoi CADRER (rester bas et ralentir) est-il plus malin que de se jeter ?',
      options: ['Ralentit l\'attaquant et évite de se faire éliminer', 'Laisse l\'attaquant sprinter devant toi', 'Provoque forcément un coup franc', 'Force ton gardien à quitter le but'],
      tip: 'Si tu te jettes et rates, l\'attaquant est passé ! Cadrer laisse le temps à tes coéquipiers de revenir.',
      takeaway: "cadrer ralentit l'attaquant et laisse le temps aux coéquipiers de revenir au lieu de se jeter"
    },
    ta10: {
      badge: 'Attaque 2v1',
      prompt: 'Tu pars en 2 contre 1 face à un seul défenseur. Il sort vers TOI. Quel est le meilleur choix ?',
      options: ['Passer à ton coéquipier démarqué', 'Dribbler droit dans le défenseur', 'Envoyer le ballon en touche', 'T\'arrêter et attendre d\'autres défenseurs'],
      tip: 'En 2 contre 1, fixe le défenseur : dès qu\'il sort sur toi, ton coéquipier est tout seul !',
      takeaway: 'en 2 contre 1, passer dès que le défenseur sort libère ton coéquipier'
    },
    ta11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur un bon espacement offensif est FAUSSE ?',
      options: ['Tout le monde doit s\'agglutiner autour du ballon', 'S\'écarter en largeur pour étirer la défense', 'Former des triangles de passes', 'Renverser le jeu vers l\'aile libre'],
      tip: 'Le jeu en « grappe » supprime tout espace et permet à un seul défenseur de bloquer tout le monde !',
      takeaway: 'éviter le jeu en grappe crée de l\'espace et de meilleures solutions de passe'
    },
    ta12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel choix tactique est MAUVAIS quand ton coéquipier est coincé près de la ligne de touche ?',
      options: ['Courir très loin vers la ligne de but opposée', 'Offrir une passe courte en diagonale', 'Appeler « en retrait ! » pour une passe arrière', 'Se placer dans un triangle libre'],
      tip: 'Un coéquipier coincé a besoin d\'une solution proche et sûre (latérale ou en retrait), pas de quelqu\'un loin devant !',
      takeaway: 'un coéquipier coincé a besoin d\'un soutien proche en angle plutôt que de joueurs trop éloignés'
    },

    // --- 3. RULES, SAFETY & FAIR PLAY ---
    ru01: {
      badge: 'Remises en Jeu',
      prompt: 'Regarde le schéma du terrain. Le ballon franchit entièrement la Ligne 1 (ligne de touche). Comment le jeu reprend-il ?',
      options: ['Remise en jeu (touche)', 'Corner', 'Six mètres (coup de pied de but)', 'Penalty'],
      tip: 'Quand le ballon entier franchit la ligne de touche, l\'autre équipe reprend par une touche à la main.',
      takeaway: 'quand le ballon entier franchit la ligne de touche, le jeu reprend par une touche'
    },
    ru02: {
      badge: 'Règle de la Main',
      prompt: 'Qui est le SEUL joueur autorisé à toucher le ballon avec les mains, et OÙ ?',
      options: ['Le gardien dans sa surface de réparation', 'Le capitaine partout sur le terrain', 'Les défenseurs dans le rond central', 'Tout joueur lors d\'un corner'],
      tip: 'Seul le gardien de but peut utiliser ses mains, et uniquement dans sa propre surface de réparation !',
      takeaway: 'seul le gardien peut utiliser ses mains, et uniquement dans sa propre surface de réparation'
    },
    ru03: {
      badge: 'Choix Rapide',
      prompt: 'Si un joueur adverse tombe blessé, sortir le ballon volontairement est-il un bon geste de FAIR-PLAY ?',
      options: ['Oui — excellent fair-play', 'Non — continuer à attaquer'],
      tip: 'Arrêter le jeu pour qu\'un adversaire blessé soit soigné est l\'un des plus beaux gestes d\'esprit sportif.',
      takeaway: 'sortir le ballon pour un adversaire blessé est un grand geste de fair-play'
    },
    ru04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité à faire avant un match de football.',
      options: ['Mettre des protège-tibias sous les chaussettes', 'Bien nouer ses lacets', 'Porter colliers et bagues', 'Sauter complètement l\'échauffement'],
      tip: 'Les protège-tibias protègent le tibia des chocs, et des lacets bien noués évitent les chutes !',
      takeaway: 'porter des protège-tibias et bien nouer ses lacets sont des réflexes de sécurité essentiels'
    },
    ru05: {
      badge: 'Remises en Jeu',
      prompt: 'Regarde le schéma du terrain. Un DÉFENSEUR envoie le ballon derrière sa propre Ligne 2 (ligne de but). Comment le jeu reprend-il ?',
      options: ['Corner pour les attaquants', 'Six mètres pour les défenseurs', 'Touche sur le côté', 'Coup d\'envoi au centre'],
      tip: 'Touché en dernier par un défenseur derrière sa ligne de but = Corner ! Par un attaquant = Six mètres.',
      takeaway: 'si un défenseur sort le ballon derrière sa ligne de but, les attaquants obtiennent un corner'
    },
    ru06: {
      badge: 'Remises en Jeu',
      prompt: 'Regarde le schéma du terrain. Un ATTAQUANT tire à côté derrière la Ligne 2 (ligne de but). Comment le jeu reprend-il ?',
      options: ['Six mètres pour les défenseurs', 'Corner pour les attaquants', 'Touche depuis le coin', 'Coup franc au milieu'],
      tip: 'Quand un attaquant envoie le ballon derrière la ligne de but adverse sans marquer, c\'est un six mètres.',
      takeaway: 'quand un attaquant tire à côté derrière la ligne de but, le jeu reprend par un six mètres'
    },
    ru07: {
      badge: 'Sécurité en EPS',
      prompt: 'Pourquoi les TACLES GLISSÉS et les tacles semelle en avant sont-ils interdits en cours d\'EPS ?',
      options: ['Risque élevé de blessures aux chevilles et tibias', 'Ils rendent le match trop lent', 'Ils usent le ballon trop vite', 'Ils ne sont permis que sur herbe'],
      tip: 'Rester debout et jouer le ballon proprement protège tout le monde des entorses et collisions.',
      takeaway: 'éviter les tacles glissés et semelle en avant prévient les blessures aux chevilles et tibias'
    },
    ru08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons de montrer un bon FAIR-PLAY en match de football d\'EPS.',
      options: ['Serrer la main après le match', 'Respecter les décisions de l\'arbitre', 'Contester fort après chaque faute', 'Se moquer d\'un coéquipier qui rate'],
      tip: 'Respecter l\'arbitre, encourager son équipe et serrer la main à la fin sont des valeurs clés en EPS.',
      takeaway: 'respecter l\'arbitre et serrer la main après le match montrent un vrai fair-play'
    },
    ru09: {
      badge: 'Bases du Hors-Jeu',
      prompt: 'En termes simples au collège, qu\'est-ce que la règle du HORS-JEU cherche à empêcher ?',
      options: ['Camper devant le but derrière le dernier défenseur', 'Passer en arrière à son gardien', 'Dribbler deux milieux de terrain', 'Jouer une touche rapidement'],
      tip: 'Le hors-jeu empêche les attaquants d\'attendre tout seuls devant le but adverse pour un long dégagement.',
      takeaway: 'la règle du hors-jeu empêche de camper devant le but derrière le dernier défenseur'
    },
    ru10: {
      badge: 'Choix Rapide',
      prompt: 'Sur un COUP D\'ENVOI au point central (Zone 3), peux-tu passer le ballon en arrière à un coéquipier ?',
      options: ['Oui — dans toute direction', 'Non — vers l\'avant uniquement'],
      tip: 'Les règles modernes autorisent de jouer le coup d\'envoi dans n\'importe quelle direction, y compris en arrière.',
      takeaway: 'un coup d\'envoi peut être joué dans n\'importe quelle direction, y compris en arrière'
    },
    ru11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le ballon « SORTI » en touche est FAUSSE ?',
      options: ['Il est dehors dès qu\'il touche la ligne', 'Le ballon ENTIER doit franchir la ligne', 'S\'il mord encore la ligne, il est en jeu', 'Le jeu reprend par une touche'],
      tip: 'Règle classique du football ! Si une partie du ballon touche encore la ligne, il est EN JEU. Le ballon ENTIER doit sortir !',
      takeaway: 'au football, le ballon n\'est dehors que lorsque le ballon entier a franchi la ligne'
    },
    ru12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle action est ILLÉGALE (une faute) au football d\'EPS ?',
      options: ['Pousser un adversaire dans le dos', 'Passer de l\'intérieur du pied', 'Cadrer latéralement en défense', 'Demander le ballon dans un espace'],
      tip: 'Pousser, faire un croche-pied ou retenir un adversaire est une faute : joue toujours le ballon proprement !',
      takeaway: 'pousser, faire un croche-pied ou retenir un adversaire est une faute'
    },

    // --- 4. LINKS & TRANSFER ---
    li01: {
      badge: 'Lien Multi-Sports',
      prompt: '« Se démarquer dans un espace libre après une passe » est clé au football. Quels autres sports d\'EPS utilisent EXACTEMENT cette idée ?',
      options: ['Basketball, Unihockey et Benchball', '100m sprint et Saut en hauteur', 'Natation solo et Lancer du poids', 'Poutre et Saut en longueur'],
      tip: 'Football, Basketball, Unihockey, Benchball et Flag Football sont tous des JEUX D\'INVASION : le démarquage se transfère partout !',
      takeaway: 'se démarquer dans un espace libre se transfère au Basketball, à l\'Unihockey et au Benchball'
    },
    li02: {
      badge: 'Lien Multi-Sports',
      prompt: 'Défendre « côté but » au football se transfère directement vers quelles autres unités d\'EPS ?',
      options: ['Unihockey et Basketball', 'Saut en longueur en athlétisme', 'Acrosport en gymnastique', '1500m individuel'],
      tip: 'Dans tout jeu d\'invasion, rester entre ton adversaire et la cible bloque les occasions faciles.',
      takeaway: 'la défense côté but se transfère à tous les jeux d\'invasion comme l\'Unihockey et le Basketball'
    },
    li03: {
      badge: 'Choix Rapide',
      prompt: 'En match de football, ta FRÉQUENCE CARDIAQUE et ta RESPIRATION augmentent pour évacuer le CO₂ qui monte et apporter de l\'O₂ frais aux muscles : VRAI ou FAUX ?',
      options: ['Vrai — évacue le CO₂ et apporte l\'O₂', 'Faux — économise l\'oxygène'],
      tip: 'Les muscles des jambes produisent plus de CO₂, ce qui accélère ta respiration pendant que ton cœur pompe de l\'oxygène frais.',
      takeaway: 'la fréquence cardiaque et la respiration montent au football pour évacuer le CO₂ et apporter de l\'O₂'
    },
    li04: {
      badge: 'Choix Rapide',
      prompt: 'Utiliser des « triangles de passes » au football se relie-t-il directement à la GÉOMÉTRIE (angles et formes) en Maths ?',
      options: ['Oui — angles et lignes de passe', 'Non — aucun lien avec les Maths'],
      tip: 'Les triangles créent des angles de passe diagonaux autour des défenseurs : de la géométrie en direct sur le terrain !',
      takeaway: 'les triangles de passes relient la tactique d\'EPS aux angles et à la géométrie en Maths'
    },
    li05: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu frappes un ballon haut dans les airs, quelles DEUX forces agissent sur lui en vol (Sciences) ?',
      options: ['Gravité et résistance de l\'air', 'Magnétisme et électricité', 'Évaporation et fusion', 'Friction et réaction du sol'],
      tip: 'La gravité ramène le ballon vers le terrain tandis que la résistance de l\'air (traînée) le freine.',
      takeaway: 'la gravité attire le ballon vers le sol tandis que la résistance de l\'air le ralentit en vol'
    },
    li06: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu tends la jambe pour frapper un ballon de football, quel muscle à l\'avant de la cuisse se contracte ?',
      options: ['Quadriceps', 'Biceps', 'Deltoïdes', 'Abdominaux'],
      tip: 'Les quadriceps (avant de la cuisse) tendent le genou pour frapper le ballon, pendant que les ischio-jambiers se relâchent !',
      takeaway: 'les quadriceps (avant de la cuisse) se contractent pour tendre le genou lors d\'une frappe'
    },
    li07: {
      badge: 'Lien Maths',
      prompt: 'Ton équipe a marqué 8 buts et en a encaissé 5. Quelle est ta DIFFÉRENCE DE BUTS (Maths) ?',
      options: ['+3 buts', '+13 buts', '-3 buts', '+5 buts'],
      tip: 'La différence de buts = Buts marqués MOINS Buts encaissés : 8 − 5 = +3 buts !',
      takeaway: 'la différence de buts se calcule en soustrayant les buts encaissés des buts marqués (8 − 5 = +3)'
    },
    li08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités physiques (Panthers Fitness Challenge) qui aident un milieu de terrain à tenir tout le match et esquiver les adversaires.',
      options: ['Endurance cardiovasculaire', 'Agilité', 'Apnée sous l\'eau', 'Équilibre statique sur les mains'],
      tip: 'L\'endurance permet de courir tout le match, et l\'agilité de changer vite de direction !',
      takeaway: 'l\'endurance cardiovasculaire et l\'agilité sont des qualités clés pour le football'
    },
    li09: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi un ballon de football fuse-t-il beaucoup plus VITE sur une pelouse mouillée que sur de l\'herbe sèche (Sciences) ?',
      options: ['L\'eau réduit les frottements de surface', 'L\'eau rend le ballon plus lourd', 'La gravité s\'arrête sous la pluie', 'Le ballon devient de la glace'],
      tip: 'Une fine couche d\'eau diminue les frottements entre le ballon et l\'herbe, donc les passes glissent plus vite !',
      takeaway: 'un terrain mouillé réduit les frottements de surface et fait fuser le ballon plus vite'
    },
    li10: {
      badge: 'Lien Maths',
      prompt: 'Dans un tournoi (Victoire = 3 pts, Nul = 1 pt, Défaite = 0 pt), ton équipe a 2 victoires, 1 nul et 1 défaite. Total ?',
      options: ['7 points', '6 points', '4 points', '9 points'],
      tip: '(2 × 3) + (1 × 1) + (1 × 0) = 6 + 1 + 0 = 7 points !',
      takeaway: 'le classement au football utilise les Maths : 3 pts par victoire, 1 par nul, 0 par défaite'
    },
    li11: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX muscles de la cuisse qui travaillent par paire quand tu armes ta jambe puis frappes le ballon.',
      options: ['Quadriceps', 'Ischio-jambiers', 'Biceps', 'Triceps'],
      tip: 'Les ischio-jambiers fléchissent le genou en armant la jambe ; les quadriceps tendent le genou pour frapper !',
      takeaway: 'les quadriceps et les ischio-jambiers travaillent en paire pour armer et frapper le ballon'
    },
    li12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle compétence du Football NE SE TRANSFÈRE PAS directement à l\'Unihockey ?',
      options: ['Faire des passes au pied à chaque fois', 'Lire le jeu tête levée', 'Créer des triangles de passes', 'Défendre côté but'],
      tip: 'En Unihockey on passe à la crosse (même si on peut bloquer du pied), alors que la vision, les triangles et la défense se transfèrent !',
      takeaway: 'la vision, les triangles et la défense côté but se transfèrent du Football à l\'Unihockey'
    },

    // --- 5. HISTORY & PLACE IN SOCIETY ---
    hi01: {
      badge: 'Portée Mondiale',
      prompt: 'Pourquoi le football est-il le sport le plus pratiqué au monde, aussi bien dans les pays riches qu\'en développement ?',
      options: ['Demande très peu de matériel et d\'espace', 'Exige des patinoires coûteuses', 'Se joue uniquement en salle', 'Nécessite 30 joueurs par équipe'],
      tip: 'Il suffit d\'un ballon et de deux vestes pour les buts — ce qui le rend accessible partout dans le monde.',
      takeaway: 'le football est le sport le plus populaire au monde en partie car il demande très peu de matériel'
    },
    hi02: {
      badge: 'Choix Rapide',
      prompt: 'À quelle fréquence la Coupe du Monde de la FIFA (masculine et féminine) a-t-elle lieu ?',
      options: ['Tous les 4 ans', 'Chaque année'],
      tip: 'Les Coupes du Monde masculine et féminine de la FIFA ont lieu tous les 4 ans.',
      takeaway: 'les Coupes du Monde masculine et féminine de la FIFA ont lieu tous les 4 ans'
    },
    hi03: {
      badge: 'Choix Rapide',
      prompt: 'L\'audience mondiale et le public de la COUPE DU MONDE FÉMININE de la FIFA ont-ils fortement augmenté ces dernières années ?',
      options: ['Oui — affluences records', 'Non — arrêtée en 1999'],
      tip: 'La Coupe du Monde féminine rassemble aujourd\'hui des milliards de spectateurs et inspire des millions de jeunes.',
      takeaway: 'l\'audience et les affluences de la Coupe du Monde féminine ont atteint des niveaux records'
    },
    hi04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX effets positifs du football sur les communautés locales et la société.',
      options: ['Rassemble des cultures diverses', 'Développe amitiés et esprit d\'équipe', 'Empêche les gens de se rencontrer', 'Exige un matériel de luxe'],
      tip: 'Le football unit les gens au-delà des langues et des cultures autour du lien social et de l\'esprit d\'équipe.',
      takeaway: 'le football rassemble des cultures diverses et renforce les amitiés et l\'esprit d\'équipe'
    },
    hi05: {
      badge: 'Origines',
      prompt: 'Dans quel pays les premières règles modernes officielles du football ont-elles été écrites par The Football Association (The FA) en 1863 ?',
      options: ['Angleterre', 'Brésil', 'Uruguay', 'Chine'],
      tip: 'En 1863 à Londres, The FA a rédigé les premières Lois du Jeu standardisées, séparant le football du rugby.',
      takeaway: 'les premières règles modernes du football ont été écrites en Angleterre par The FA en 1863'
    },
    hi06: {
      badge: 'Origine du Mot',
      prompt: 'D\'où vient à l\'origine le surnom anglais « SOCCER » dans la Grande-Bretagne du XIXe siècle ?',
      options: ['Abréviation de « Association » Football', 'Vient des chaussettes en laine (socks)', 'Inventé à New York en 1990', 'Abréviation de « Scoring » Goals'],
      tip: 'Les étudiants ont abrégé « Association Football » en « Assoc » puis « Soccer » pour le distinguer du Rugby (« Rugger ») !',
      takeaway: 'le mot « soccer » vient de l\'abréviation d\'« Association Football » au XIXe siècle en Grande-Bretagne'
    },
    hi07: {
      badge: 'Sport Inclusif',
      prompt: 'Comment les athlètes de CÉCIFOOT (football paralympique pour aveugles) savent-ils où se trouve le ballon sur le terrain ?',
      options: ['Le ballon contient des grelots qui tintent', 'Le ballon clignote au néon', 'Les joueurs se tiennent la main', 'Le ballon brille en vert fluo'],
      tip: 'Le Cécifoot (à 5) utilise un ballon sonore à grelots, des bandes latérales et un public silencieux pour entendre le ballon !',
      takeaway: 'le Cécifoot paralympique utilise un ballon à grelots pour que les joueurs le repèrent au son'
    },
    hi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX versions inclusives du football qui permettent à plus de personnes de participer.',
      options: ['Football en marchant (pour seniors)', 'Cécifoot et Football pour amputés', 'Football sans aucune passe', 'Ligue pro sans gardien'],
      tip: 'Les formats adaptés comme le Football en marchant, le Cécifoot et le Football pour amputés ouvrent le jeu à tous.',
      takeaway: 'les formats inclusifs comme le football en marchant, le cécifoot et le football pour amputés ouvrent le jeu à tous'
    },
    hi09: {
      badge: 'Racines Anciennes',
      prompt: 'Il y a plus de 2 000 ans, un jeu de balle au pied ancien appelé CUJU (reconnu par la FIFA comme la plus ancienne forme de football) se jouait en :',
      options: ['Chine', 'Australie', 'Canada', 'Islande'],
      tip: 'Le Cuju (« frapper la balle du pied ») se jouait en Chine ancienne comme entraînement militaire et loisir !',
      takeaway: 'le Cuju, pratiqué en Chine ancienne il y a plus de 2 000 ans, est la plus ancienne forme de football'
    },
    hi10: {
      badge: 'Coupe du Monde',
      prompt: 'Quel pays a accueilli et remporté la toute première Coupe du Monde de la FIFA en 1930 ?',
      options: ['Uruguay', 'Angleterre', 'France', 'Japon'],
      tip: 'L\'Uruguay a organisé la première Coupe du Monde en 1930 à Montevideo et battu l\'Argentine 4–2 en finale.',
      takeaway: 'l\'Uruguay a accueilli et gagné la toute première Coupe du Monde de la FIFA en 1930'
    },
    hi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'histoire du football est FAUSSE ?',
      options: ['La première Coupe du Monde a eu lieu en 1998', 'Les règles modernes débutent en Angleterre (1863)', 'Le Cuju était un jeu ancien en Chine', '« Soccer » vient d\'Association Football'],
      tip: 'La première Coupe du Monde date de 1930 en Uruguay (la France a accueilli et gagné celle de 1998) !',
      takeaway: 'la première Coupe du Monde a eu lieu en 1930 en Uruguay et non en 1998'
    },
    hi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Cécifoot paralympique est FAUSSE ?',
      options: ['Le public crie très fort pendant le jeu', 'On utilise un ballon avec des grelots dedans', 'Des bandes latérales gardent le ballon en jeu', 'Des gardiens voyants protègent le but'],
      tip: 'Le public doit rester SILENCIEUX pendant le jeu au Cécifoot pour que les joueurs entendent le ballon et les guides !',
      takeaway: 'au Cécifoot, le public reste silencieux pendant le jeu afin que les joueurs entendent le ballon'
    }
  }
};
