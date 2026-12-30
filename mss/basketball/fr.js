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
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en basketball ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Basketball →',
    refCalloutSub: "L'essentiel des 5 axes (tir B.E.E.F., tactique & rebond, règles & sécurité, liens scolaires et histoire) avant de commencer.",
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
    diaryHeader: "🏀 Basketball — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les lay-ups avec la planche utilisent les angles de réflexion en Maths, et le passe-et-va rejoint le Football et l'Unihockey...",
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
    skills: '1. Technique & Tir B.E.E.F. (12)',
    tactics: '2. Tactique & Prise de Décision (12)',
    rules_safety: '3. Règles, Sécurité & Fair-Play (12)',
    links: '4. Liens Scolaires & Transferts (12)',
    history: '5. Histoire & Place dans la Société (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🎯', title: 'Repéreur Triple Menace', prompt: 'Observe le match pendant 20 secondes : repère UN joueur qui attrape le ballon et se place en position de Triple Menace avant de passer, tirer ou dribbler.' },
    { emoji: '🛡️', title: 'Détective d\'Écran Retard', prompt: 'Observe le prochain tir : repère un défenseur qui pivote pour faire un ÉCRAN RETARD (Box Out) afin de protéger l\'espace du rebond !' },
    { emoji: '⚡', title: 'Compteur Passe-et-Va', prompt: 'Regarde l\'équipe qui attaque pendant 20 secondes : compte combien de joueurs passent puis COUPENT aussitôt vers l\'espace libre (Give-and-Go) !' },
    { emoji: '🍪', title: 'Pause Posture & Poignet', prompt: 'Tiens-toi droit sur le banc, relâche les épaules et répète 5 fouettés souples du poignet en l\'air (« main dans le pot à biscuits ») pour te recentrer.' }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏀</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Dribble &amp; Tir</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Technique &amp; Tir B.E.E.F.</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 Tir B.E.E.F.</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🖐️ Dribble Bout des Doigts</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">⚡ Poitrine / Rebond / Tête</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">👟 Lay-Up &amp; Triple Menace</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Tir B.E.E.F. :</strong> <strong>B</strong>alance (pieds largeur épaules), <strong>E</strong>yes (yeux sur l'arceau), <strong>E</strong>lbow (coude sous le ballon), <strong>F</strong>ollow-through (fouetté du poignet).</li>
        <li>• <strong>Dribble :</strong> Pousse du <strong>bout des doigts</strong> (jamais paume à plat), garde le rebond à hauteur de taille et lève la tête.</li>
        <li>• <strong>Lay-Ups :</strong> Main droite = appuis Droite–Gauche, monte le genou droit et vise doucement le <strong>coin supérieur du carré sur la planche</strong>.</li>
        <li>• <strong>Triple Menace &amp; Pivot :</strong> Prêt à tirer, passer ou dribbler — garde un <strong>pied de pivot</strong> fixe au sol pour tourner sans marcher.</li>
      </ul>
    </div>

    <!-- 2. Tactics & Decision-Making -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Lire le Terrain</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Tactique &amp; Prise de Décision</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">↔️ Espacement</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">⚡ Passe-et-Va</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🛡️ Individuelle vs Zone</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">📦 Écran Retard &amp; 2c1</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Espacement &amp; Passe-et-Va :</strong> Écarte le jeu pour qu'un défenseur ne bloque pas deux attaquants ; passe puis coupe vite vers le panier.</li>
        <li>• <strong>Défense :</strong> L'individuelle suit un joueur ; la Zone protège un secteur. Reste bas en pas chassés et <strong>entre l'adversaire et le panier</strong>.</li>
        <li>• <strong>Écran Retard &amp; Contre-Attaque :</strong> Pivote dos à ton rival pour sécuriser le rebond. En 2c1, fixe le défenseur puis passe.</li>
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
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🚶 Marcher &amp; Reprise</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🔢 1 / 2 / 3 Points</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">📏 Ligne = DEHORS</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🤝 Sécurité &amp; Respect</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Violations :</strong> Courir sans dribbler = <strong>Marcher</strong>. Dribbler à deux mains ou reprendre après arrêt = <strong>Reprise de dribble</strong>.</li>
        <li>• <strong>Points :</strong> Lancer franc = <strong>1 pt</strong> ; dans l'arc = <strong>2 pts</strong> ; derrière l'arc des 3 points = <strong>3 pts</strong>.</li>
        <li>• <strong>Hors Limites :</strong> Contrairement au football, dès que le ballon ou ton pied <strong>touche</strong> la ligne, c'est immédiatement <strong>DEHORS</strong>.</li>
        <li>• <strong>Sécurité &amp; Fair-Play :</strong> Lacets noués, bijoux retirés, ne pas frapper les bras, et annoncer honnêtement ses fautes en EPS.</li>
      </ul>
    </div>

    <!-- 4. Links & Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Basket, Sciences &amp; EPS</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens Scolaires &amp; Transferts</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">📐 Maths &amp; Angles</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🔬 Sciences en Mouvement</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">⚽🏐 Transfert EPS</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>📐 Maths :</strong> Totaux à 1, 2 et 3 points, pourcentages de réussite (6/10 = <strong>60 %</strong>) et <strong>angles de réflexion</strong> sur la planche.</li>
        <li>• <strong>🔬 Sciences :</strong> La gravité crée un <strong>arc parabolique</strong>, les semelles gomme augmentent le <strong>frottement</strong>, <strong>quadriceps &amp; mollets</strong> propulsent le saut, et le <strong>triceps</strong> tend le coude.</li>
        <li>• <strong>⚽🏐 Autres Sports :</strong> Le Passe-et-Va se transfère au <strong>Football &amp; à l'Unihockey</strong> ; la détente verticale se transfère au <strong>Volleyball</strong>.</li>
      </ul>
    </div>

    <!-- 5. History & Place in Society -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Des Paniers de Pêches au 3x3</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Histoire &amp; Place dans la Société</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🍑 1891 Paniers de Pêches</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🏅 1936 / 1960 / 1976</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇨🇭 FIBA à Mies</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Origines 1891 :</strong> Le <strong>Dr James Naismith</strong> a inventé le basketball en intérieur à Springfield (Massachusetts) avec un ballon de foot et deux <strong>paniers de pêches</strong>.</li>
        <li>• <strong>Grandes Dates :</strong> <strong>Senda Berenson</strong> l'a adapté aux femmes en 1892 ; débuts olympiques : Hommes (<strong>1936</strong>), Paralympiques fauteuil (<strong>1960</strong>), Femmes (<strong>1976</strong>), <strong>3x3</strong> (Tokyo 2020).</li>
        <li>• <strong>Lien Suisse :</strong> Le siège mondial de la <strong>FIBA</strong> se trouve tout près d'ici à <strong>Mies, Suisse</strong> (près de Versoix).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    sk01: {
      badge: 'Repères de Tir',
      prompt: 'Dans la méthode de tir B.E.E.F., que représente la lettre « F » ?',
      options: ['Follow-through (poignet cassé)', 'Foncer vite avant de tirer', 'Feet (pieds croisés serrés)', 'Frapper le ballon à plat'],
      tip: 'B = Balance (équilibre), E = Eyes (yeux sur l\'arceau), E = Elbow (coude sous le ballon), F = Follow-through (fin de geste souple du poignet) !',
      takeaway: 'dans la méthode B.E.E.F., le F désigne le Follow-through avec un fouetté souple du poignet'
    },
    sk02: {
      badge: 'Réflexe Rapide',
      prompt: 'En dribblant au basketball, dois-tu pousser le ballon du BOUT DES DOIGTS ou le frapper avec la PAUME À PLAT ?',
      options: ['Pousser du bout des doigts', 'Frapper paume à plat'],
      tip: 'Le bout des doigts offre un contrôle doux et précis — claquer avec la paume fait rebondir le ballon n\'importe où !',
      takeaway: 'dribbler du bout des doigts donne bien plus de contrôle que claquer le ballon avec la paume'
    },
    sk03: {
      badge: 'Visée Panneau',
      prompt: 'Observe le schéma du panneau. Pour réussir un double-pas (lay-up) main droite avec la planche, quel point numéroté viser ?',
      options: ['Point 1', 'Point 2', 'Point 3', 'Aucun de ces points'],
      tip: 'Viser doucement le Point 1 (le coin supérieur du carré tracé sur la planche) fait tomber le ballon proprement dans le panier !',
      takeaway: 'viser le coin supérieur du petit carré sur la planche aide les lay-ups à rentrer proprement'
    },
    sk04: {
      badge: 'Réflexe Rapide',
      prompt: 'En remontant le terrain en dribble, dois-tu LEVER LES YEUX pour lire le jeu ou garder le regard collé au ballon ?',
      options: ['Lever les yeux pour lire', 'Rester collé au ballon'],
      tip: 'Garder les yeux levés permet de repérer les démarquages, les défenseurs et les lignes de passe avant d\'être enfermé !',
      takeaway: 'garder les yeux levés en dribblant permet de repérer ses coéquipiers et les défenseurs'
    },
    sk05: {
      badge: 'Choix de Passe',
      prompt: 'Un grand défenseur se tient juste devant toi bras levés très haut. Quelle passe est la meilleure pour servir un partenaire proche ?',
      options: ['Une passe à rebond vive', 'Une passe lente dans ses mains', 'Un lancer haut d\'une main', 'Faire rouler le ballon au pied'],
      tip: 'Une passe à rebond visée aux deux tiers de la distance glisse proprement sous les bras tendus du défenseur !',
      takeaway: 'une passe à rebond vive permet de passer sous les bras tendus d\'un grand défenseur'
    },
    sk06: {
      badge: 'Triple Menace',
      prompt: 'Quelles sont les TROIS options offensives quand tu tiens le ballon en position de « TRIPLE MENACE » ?',
      options: ['Tirer, passer ou dribbler', 'Sauter, glisser ou frapper', 'Contrer, voler ou faire faute', 'Demander temps mort ou sortir'],
      tip: 'La triple menace maintient le défenseur dans le doute : tu es équilibré et prêt à tirer, passer ou driver aussitôt !',
      takeaway: 'la position de triple menace garde le joueur équilibré et prêt à tirer, passer ou dribbler'
    },
    sk07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés de la technique de tir B.E.E.F.',
      options: ['Coude rentré sous le ballon', 'Yeux fixés sur l\'arceau/cible', 'Se pencher en arrière sur 1 pied', 'Pousser paumes à plat ensemble'],
      tip: 'Garder le coude aligné sous le ballon et les yeux fixés sur l\'arceau rend ton tir régulier et précis !',
      takeaway: 'garder le coude sous le ballon et les yeux sur la cible sont deux repères clés de la méthode B.E.E.F. au tir'
    },
    sk08: {
      badge: 'Pivoter',
      prompt: 'Quand tu arrêtes ton dribble et veux te tourner loin d\'un défenseur en PIVOTANT, que dois-tu faire avec ton pied de pivot ?',
      options: ['Le garder fixé au sol', 'Sautiller sur les deux pieds', 'Le glisser de deux mètres', 'Le lever avant de passer'],
      tip: 'Ton pied de pivot agit comme un clou au sol : tu peux pivoter à 360° sur l\'avant de ce pied sans faire de marcher !',
      takeaway: 'pivoter consiste à garder un pied de pivot fixe au sol tout en déplaçant l\'autre pied'
    },
    sk09: {
      badge: 'Appuis du Lay-Up',
      prompt: 'Pour attaquer le panier en LAY-UP MAIN DROITE vers le Point 1 de la planche, quelle séquence d\'appuis te lance proprement ?',
      options: ['Pas Droit, pas Gauche, impulsion Gauche', 'Pas Gauche, pas Droit, impulsion Droite', 'Sauter à deux pieds du milieu', 'Faire quatre petits pas puis sauter'],
      tip: 'Droite–Gauche–Haut ! Prendre impulsion sur le pied gauche permet de monter le genou droit vers le panier pour gagner en hauteur.',
      takeaway: 'un lay-up main droite utilise les appuis Droite–Gauche et une impulsion sur le pied gauche'
    },
    sk10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour réussir une PASSE POITRINE forte et précise.',
      options: ['Faire un pas vers la cible', 'Pouces vers le bas au lâcher', 'Garder les coudes dans le dos', 'Lancer très haut vers le plafond'],
      tip: 'Avancer un pied ajoute de la puissance, et tourner les pouces vers le sol donne une belle rotation fluide au ballon !',
      takeaway: 'une passe poitrine efficace avance un pas vers la cible et finit pouces vers le bas'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le DRIBBLE au basketball est FAUSSE ?',
      options: ['Faire rebondir au-dessus de la tête', 'Pousser du bout des doigts', 'Garder les yeux levés pour lire', 'Protéger avec le bras libre'],
      tip: 'Faire rebondir le ballon au-dessus de la tête facilite l\'interception — garde ton dribble à hauteur de taille !',
      takeaway: 'garder son dribble à hauteur de taille protège le ballon des interceptions'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la visée d\'un LAY-UP est FAUSSE ?',
      options: ['Viser le Point 2 tout en haut', 'Viser le Point 1 sur le carré', 'Poser avec un toucher doux', 'Monter le genou côté tir'],
      tip: 'Viser le Point 2 (le bord supérieur de la planche) renvoie le ballon hors du terrain — vise doucement le Point 1 !',
      takeaway: 'viser doucement le carré intérieur du panneau — et non le bord supérieur — rend les lay-ups réguliers'
    },
    ta01: {
      badge: 'Espacement',
      prompt: 'Observe le demi-terrain. Ton coéquipier (BALL) est marqué par deux défenseurs rouges (X). Quel point numéroté offre le meilleur ESPACE LIBRE ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Derrière les deux défenseurs'],
      tip: 'Le Point 3 est grand ouvert sur l\'aile gauche avec une ligne de passe propre loin des deux défenseurs rouges !',
      takeaway: 'se démarquer sur une aile ouverte offre une ligne de passe facile au porteur de balle'
    },
    ta02: {
      badge: 'Passe-et-Va',
      prompt: 'Dans un classique « PASSE-ET-VA » (Give-and-Go), que fais-tu juste après avoir passé le ballon à un coéquipier ?',
      options: ['Couper vite vers le panier', 'Rester immobile et regarder', 'Marcher vers le milieu du terrain', 'Courir droit sur ton partenaire'],
      tip: 'Passe (« give ») puis accélère (« go ») dans le dos de ton défenseur vers le panier pour recevoir la passe de retour !',
      takeaway: 'un passe-et-va (Give-and-Go) consiste à passer puis couper aussitôt vers le panier'
    },
    ta03: {
      badge: 'Réflexe Rapide',
      prompt: 'Quand tu défends sur un adversaire qui a le ballon, dois-tu rester ENTRE lui et le panier ?',
      options: ['Oui — rester côté panier', 'Non — se placer derrière lui'],
      tip: 'Rester entre l\'attaquant et le panier (côté panier) lui barre l\'accès direct au cercle !',
      takeaway: 'une bonne défense au basketball consiste à rester entre son adversaire et le panier'
    },
    ta04: {
      badge: 'Rebond',
      prompt: 'Quand un tir rate et rebondit sur l\'arceau, que signifie le réflexe défensif appelé « ÉCRAN RETARD » (Box Out) ?',
      options: ['Pivoter dos au rival pour l\'espace', 'Sauter avant même que le tir touche', 'Courir aussitôt à l\'autre panier', 'Fermer les yeux et espérer'],
      tip: 'L\'écran retard (box out) place ton corps entre ton adversaire et le panier pour capter le rebond proprement !',
      takeaway: 'faire un écran retard (box out) utilise son corps pour bloquer l\'adversaire et sécuriser le rebond'
    },
    ta05: {
      badge: 'Systèmes Défensifs',
      prompt: 'Quelle est la principale différence entre défense INDIVIDUELLE (Man-to-Man) et défense de ZONE ?',
      options: ['Individuelle = 1 joueur ; Zone = espace', 'Individuelle = 10 joueurs ; Zone = 2', 'La Zone autorise le plaquage', 'Individuelle vaut que à 3 points'],
      tip: 'En individuelle, tu suis un adversaire précis ; en défense de zone, tu protèges un secteur précis du terrain !',
      takeaway: 'la défense individuelle suit un joueur précis alors que la défense de zone protège un secteur du terrain'
    },
    ta06: {
      badge: 'Contre-Attaque 2c1',
      prompt: 'Toi et un coéquipier partez en contre-attaque à 2 contre 1. Le seul défenseur sort sur TOI. Quel est le meilleur choix ?',
      options: ['Passer à ton coéquipier démarqué', 'Forcer un tir sur le défenseur', 'T\'arrêter et dribbler en arrière', 'Envoyer le ballon hors limites'],
      tip: 'Fixe le défenseur sur toi, puis glisse une passe franche à ton partenaire seul pour un lay-up facile !',
      takeaway: 'en contre-attaque 2 contre 1, passer dès que le défenseur s\'engage libère le coéquipier démarqué'
    },
    ta07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes façons d\'aider un coéquipier qui a arrêté son dribble et se trouve enfermé.',
      options: ['Ouvrir une ligne de passe libre', 'Appeler et montrer ses mains cibles', 'Rester caché derrière un défenseur', 'Se coller à 1 mètre de lui'],
      tip: 'Quand un partenaire n\'a plus de dribble, sprinte vers une ligne libre et montre tes mains en cible !',
      takeaway: 'ouvrir une ligne libre et montrer ses mains en cible aide un coéquipier qui n\'a plus de dribble'
    },
    ta08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX excellentes habitudes quand tu DÉFENDS au basketball.',
      options: ['Rester bas en appuis fléchis', 'Fixer la taille de l\'adversaire', 'Taper les bras à chaque dribble', 'Tourner le dos au ballon'],
      tip: 'Rester bas permet de glisser vite en pas chassés, et regarder la taille évite de tomber dans les feintes de tête !',
      takeaway: 'rester bas en appuis fléchis et fixer la taille de l\'adversaire sont deux habitudes défensives clés'
    },
    ta09: {
      badge: 'Choix de Tir',
      prompt: 'Observe les zones du demi-terrain. Si tu es seul tout près du panier en contre-attaque, quelle zone offre le tir à 2 points le PLUS FACILE ?',
      options: ['Zone 1', 'Zone 2', 'Zone 3', 'Derrière la ligne de fond'],
      tip: 'La Zone 1 (dans la raquette tout près du cercle) offre un lay-up à très haut pourcentage de réussite !',
      takeaway: 'la Zone 1 dans la raquette offre les tirs à 2 points au plus haut pourcentage, comme le lay-up'
    },
    ta10: {
      badge: 'Battre une Zone',
      prompt: 'L\'équipe adverse regroupe ses 5 défenseurs dans la raquette en ZONE serrée. Comment les obliger à s\'écarter ?',
      options: ['Faire circuler vite & tirer de loin', 'Entasser les 5 attaquants dedans', 'Ne faire aucune passe du tout', 'Rester immobile au milieu'],
      tip: 'Des passes rapides autour du périmètre et des tirs extérieurs forcent la zone à sortir et ouvrent des brèches dedans !',
      takeaway: 'faire circuler vite le ballon et tirer de l\'extérieur étirent une défense de zone compacte'
    },
    ta11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'ESPACEMENT offensif est FAUSSE ?',
      options: ['Tout le monde s\'agglutine au ballon', 'Écarter le jeu sur ailes et coins', 'Couper dans les espaces après passe', 'Étirer les défenseurs sur le terrain'],
      tip: 'S\'agglutiner autour du ballon permet à un seul défenseur de bloquer deux attaquants — écarte toujours le jeu !',
      takeaway: 'écarter le jeu sur le terrain empêche un défenseur de marquer deux attaquants à la fois'
    },
    ta12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle habitude défensive est MAUVAISE face à un dribbleur rapide ?',
      options: ['Croiser les pieds en glissant', 'Glisser de côté avec base large', 'Rester entre le rival et le panier', 'Lever une main pour gêner le tir'],
      tip: 'Croiser les pieds fait perdre l\'équilibre et te rend facile à dépasser — utilise des pas chassés larges !',
      takeaway: 'en défense, glisser en pas chassés larges sans croiser les pieds permet de garder l\'équilibre'
    },
    ru01: {
      badge: 'Violations',
      prompt: 'Quelle violation est sifflée si un joueur marche ou court avec le ballon SANS dribbler ?',
      options: ['Marcher (Travelling)', 'Reprise de dribble', 'Règle des 3 secondes', 'Contre illégal'],
      tip: 'Faire trop de pas sans dribbler est un marcher — le ballon revient à l\'équipe adverse !',
      takeaway: 'marcher ou courir avec le ballon sans dribbler est une violation de marcher'
    },
    ru02: {
      badge: 'Violations',
      prompt: 'Si tu dribbles, t\'arrêtes en tenant le ballon à deux mains, puis recommences à dribbler, quelle faute commets-tu ?',
      options: ['Reprise de dribble', 'Marcher', 'Passage en force', 'Retour en zone'],
      tip: 'Dès que tu arrêtes ton dribble, tu dois passer ou tirer — repartir en dribble est une reprise de dribble !',
      takeaway: 'reprendre son dribble après s\'être arrêté — ou dribbler à deux mains — est une reprise de dribble'
    },
    ru03: {
      badge: 'Zones de Marque',
      prompt: 'Observe le demi-terrain. Combien de points vaut un panier réussi si les pieds du tireur sont entièrement derrière l\'arc en Zone 3 ?',
      options: ['3 points', '2 points', '1 point', '4 points'],
      tip: 'Tout tir réussi derrière la ligne des 3 points (Zone 3) rapporte 3 points !',
      takeaway: 'un panier marqué depuis l\'arrière de la ligne des 3 points vaut 3 points'
    },
    ru04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité indispensables avant un match de basketball en EPS.',
      options: ['Nouer solidement ses lacets', 'Retirer bijoux et montres', 'Laisser les gourdes sur le terrain', 'Garder des cordons amples ouverts'],
      tip: 'Des lacets bien serrés protègent les chevilles, et retirer les bijoux protège doigts et visages aux rebonds !',
      takeaway: 'bien nouer ses lacets et retirer ses bijoux sont des règles de sécurité essentielles au basketball'
    },
    ru05: {
      badge: 'Valeur des Tirs',
      prompt: 'Combien de points vaut un seul LANCER FRANC réussi (accordé après une faute sur tir) ?',
      options: ['1 point', '2 points', '3 points', '0 point'],
      tip: 'Chaque lancer franc réussi depuis la ligne vaut 1 point !',
      takeaway: 'chaque lancer franc réussi vaut 1 point'
    },
    ru06: {
      badge: 'Règle des Limites',
      prompt: 'Contrairement au football, si le pied d\'un basketteur TOUCHE ne serait-ce que la ligne de touche ballon en main, est-il HORS LIMITES ?',
      options: ['Oui — toucher la ligne = DEHORS', 'Non — tout le ballon doit sortir'],
      tip: 'Grande différence avec le football ! Au basketball, les lignes de bordure font déjà partie de l\'extérieur.',
      takeaway: 'au basketball, toucher la ligne de bordure avec le ballon ou le pied met immédiatement hors limites'
    },
    ru07: {
      badge: 'Zones de Marque',
      prompt: 'Observe le demi-terrain. Un joueur réussit un tir propre depuis la Zone 2 (à l\'intérieur de l\'arc à 3 points). Combien de points vaut-il ?',
      options: ['2 points', '3 points', '1 point', '5 points'],
      tip: 'Tout panier marqué dans le jeu à l\'intérieur de l\'arc (Zone 1 ou Zone 2) vaut 2 points !',
      takeaway: 'tout panier marqué dans le jeu à l\'intérieur de l\'arc à 3 points vaut 2 points'
    },
    ru08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX belles manières de montrer du FAIR-PLAY lors d\'un match de basketball en EPS.',
      options: ['Annoncer ses fautes involontaires', 'Respecter le sifflet de l\'arbitre', 'Taper les poignets sur les tirs', 'Contester fort chaque décision'],
      tip: 'Reconnaître honnêtement ses fautes et respecter l\'arbitre rendent les matchs d\'EPS agréables pour tous !',
      takeaway: 'reconnaître ses fautes et respecter l\'arbitre illustrent le fair-play au basketball'
    },
    ru09: {
      badge: 'Fautes Personnelles',
      prompt: 'Un défenseur tend le bras et frappe le poignet du tireur au lieu du ballon pendant un lay-up. Comment appelle-t-on cela ?',
      options: ['Une faute personnelle (sur tir)', 'Une interception propre', 'Une violation de marcher', 'Une reprise de dribble'],
      tip: 'Le basketball limite les contacts : frapper le bras ou le poignet d\'un adversaire est une faute personnelle !',
      takeaway: 'frapper le bras ou le poignet d\'un adversaire au lieu du ballon est une faute personnelle'
    },
    ru10: {
      badge: 'Réflexe Rapide',
      prompt: 'Dribbler le ballon en le poussant avec les DEUX mains exactement en même temps est-il une REPRISE DE DRIBBLE ?',
      options: ['Oui — reprise de dribble illégale', 'Non — dribble légal à deux mains'],
      tip: 'Tu dois dribbler d\'une seule main à la fois — faire rebondir le ballon des deux mains ensemble est une reprise de dribble !',
      takeaway: 'dribbler avec les deux mains en même temps constitue une violation de reprise de dribble'
    },
    ru11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le SCORE au basketball est FAUSSE ?',
      options: ['Un lancer franc vaut 2 points', 'Un lancer franc vaut 1 point', 'Dans l\'arc, un panier vaut 2 points', 'Derrière l\'arc, un tir vaut 3 points'],
      tip: 'Chaque lancer franc vaut 1 point (et non 2) — même si l\'on en obtient souvent 2 après une faute sur tir !',
      takeaway: 'un lancer franc vaut 1 point, et non 2 points'
    },
    ru12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les RÈGLES du basketball est FAUSSE ?',
      options: ['Poser le pied sur la ligne est EN JEU', 'Poser le pied sur la ligne est DEHORS', 'Courir sans dribbler est un marcher', 'Pousser un tireur est une faute'],
      tip: 'Au basketball, la ligne de touche fait partie de l\'extérieur — contrairement au football où tout le ballon doit sortir !',
      takeaway: 'au basketball, poser le pied sur la ligne de touche est hors limites, contrairement au football'
    },
    li01: {
      badge: 'Lien Maths',
      prompt: 'Ton équipe a marqué 4 paniers à 2 points, 1 tir à 3 points et 2 lancers francs. Quel est le score total (Maths) ?',
      options: ['13 points', '7 points', '11 points', '15 points'],
      tip: '(4 × 2) + (1 × 3) + (2 × 1) = 8 + 3 + 2 = 13 points !',
      takeaway: 'le calcul du score au basketball utilise les Maths : (4×2) + (1×3) + (2×1) = 13 points'
    },
    li02: {
      badge: 'Lien Inter-Sports',
      prompt: 'Couper dans l\'espace libre juste après sa passe (Give-and-Go) se transfère directement du Basketball vers quels autres sports d\'EPS ?',
      options: ['Football & Unihockey', '1500 m solo & Lancer du poids', 'Poutre de gym & Saut de cheval', 'Saut en hauteur & Longueur'],
      tip: 'Football, Unihockey et Basketball sont tous des jeux d\'invasion : le passe-et-va fonctionne dans chacun d\'eux !',
      takeaway: 'le passe-et-va (Give-and-Go) se transfère directement du Basketball au Football et à l\'Unihockey'
    },
    li03: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi les chaussures de basketball ont-elles des semelles en caoutchouc adhérentes sur le parquet lisse (Sciences) ?',
      options: ['Augmente le frottement pour freiner', 'Supprime la gravité au saut', 'Fait rebondir le ballon plus haut', 'Réduit la résistance de l\'air'],
      tip: 'Les semelles en caoutchouc créent un fort frottement avec le sol pour t\'arrêter, pivoter et repartir sans glisser !',
      takeaway: 'des semelles en caoutchouc adhérentes augmentent le frottement au sol pour freiner et pivoter'
    },
    li04: {
      badge: 'Lien Inter-Sports',
      prompt: 'La détente verticale explosive pour prendre un rebond au Basketball se transfère-t-elle au contre et au smash en VOLLEYBALL ?',
      options: ['Oui — même puissance de saut', 'Non — qualités sans lien'],
      tip: 'Le rebond en basketball et le smash/contre en volleyball reposent tous deux sur une détente verticale explosive !',
      takeaway: 'la détente verticale explosive se transfère directement entre le Basketball et le Volleyball'
    },
    li05: {
      badge: 'Lien Maths',
      prompt: 'Tu tires 10 lancers francs à l\'entraînement et tu en marques 6. Quel est ton pourcentage de réussite (Maths) ?',
      options: ['60 %', '40 %', '16 %', '6 %'],
      tip: '6 divisé par 10 = 0,6, ce qui correspond à 60 % !',
      takeaway: 'marquer 6 lancers francs sur 10 correspond à un pourcentage de réussite de 60 %'
    },
    li06: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu lances un tir en cloche, la GRAVITÉ courbe la trajectoire du ballon. Comment appelle-t-on cette courbe en Sciences et Maths ?',
      options: ['Un arc parabolique', 'Une ligne droite laser', 'Un rebond en zigzag', 'Un plan horizontal plat'],
      tip: 'Un arc parabolique plus haut offre au ballon un angle d\'entrée plus large dans le cercle — ce qui rend le tir plus tolérant !',
      takeaway: 'la gravité donne au tir de basketball une trajectoire courbe appelée arc parabolique'
    },
    li07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX groupes musculaires des jambes qui propulsent ton saut vertical au rebond (Physiologie).',
      options: ['Quadriceps', 'Mollets', 'Biceps', 'Triceps'],
      tip: 'Tes quadriceps tendent les genoux pendant que tes mollets poussent sur les pointes de pieds pour te propulser !',
      takeaway: 'les quadriceps et les mollets produisent la puissance du saut vertical au basketball'
    },
    li08: {
      badge: 'Lien Maths',
      prompt: 'Viser le Point 1 de la planche sur un lay-up utilise quel principe de Géométrie (Maths) ?',
      options: ['Angle d\'incidence = angle de réflexion', 'Multiplier des fractions par zéro', 'Calculer le périmètre d\'un triangle', 'Tracer des droites verticales'],
      tip: 'L\'angle avec lequel le ballon frappe la vitre égale l\'angle de rebond — de la géométrie pure vers le panier !',
      takeaway: 'les lay-ups avec la planche utilisent la géométrie : angle d\'incidence égal à l\'angle de réflexion'
    },
    li09: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu tends le coude de tir lors du geste B.E.E.F., quel muscle à l\'ARRIÈRE du bras se contracte ?',
      options: ['Le triceps', 'Le biceps', 'Les ischio-jambiers', 'Les mollets'],
      tip: 'Ton triceps à l\'arrière du bras tend (étend) le coude pour donner la puissance au tir et à la passe poitrine !',
      takeaway: 'le triceps à l\'arrière du bras se contracte pour tendre le coude lors d\'un tir'
    },
    li10: {
      badge: 'Lien Maths',
      prompt: 'L\'équipe A marque 22 points (uniquement à 2 points). L\'équipe B réussit 8 tirs à 3 points. Qui gagne et de combien (Maths) ?',
      options: ['L\'équipe B de 2 points', 'L\'équipe A de 2 points', 'Égalité 22 à 22', 'L\'équipe B de 6 points'],
      tip: 'L\'équipe B marque 8 × 3 = 24 points et bat donc l\'équipe A (22 points) de 2 points !',
      takeaway: '8 tirs à 3 points totalisent 24 points, battant 22 points par 2 points d\'écart'
    },
    li11: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités du Panthers Fitness Challenge essentielles pour un meneur de jeu tout au long du match.',
      options: ['Agilité', 'Endurance cardiovasculaire', 'Retenir son souffle sous l\'eau', 'Équilibre statique en ATR'],
      tip: 'L\'agilité permet de changer vite de direction en dribble, et l\'endurance cardiovasculaire garde le rythme sur 4 quart-temps !',
      takeaway: 'l\'agilité et l\'endurance cardiovasculaire sont des qualités physiques clés pour le basketball'
    },
    li12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien entre Sciences/Maths et Basketball est FAUX ?',
      options: ['Les semelles gomme suppriment friction', 'La gravité crée un arc parabolique', 'Quads & mollets propulsent le saut', '6 tirs réussis sur 10 font 60 %'],
      tip: 'Les semelles en caoutchouc AUGMENTENT le frottement (elles ne le suppriment pas !) pour freiner et pivoter sans glisser !',
      takeaway: 'les semelles en caoutchouc augmentent le frottement sur le parquet plutôt que de le supprimer'
    },
    hi01: {
      badge: 'Origines',
      prompt: 'Qui a inventé le basketball en décembre 1891 à Springfield (Massachusetts) pour garder les élèves actifs en intérieur l\'hiver ?',
      options: ['Dr James Naismith', 'Senda Berenson', 'Michael Jordan', 'Pierre de Coubertin'],
      tip: 'Le professeur d\'EPS canadien Dr James Naismith a écrit les 13 règles d\'origine et cloué deux paniers de pêches au balcon du gymnase !',
      takeaway: 'le Dr James Naismith a inventé le basketball en décembre 1891 à Springfield, Massachusetts'
    },
    hi02: {
      badge: 'Matériel d\'Origine',
      prompt: 'Qu\'a cloué le Dr James Naismith en hauteur pour fabriquer les tout premiers paniers de basketball en 1891 ?',
      options: ['Des paniers de pêches en bois', 'Des poubelles en métal', 'Des filets de football', 'Des boîtes à chaussures'],
      tip: 'On jouait avec un ballon de football et des paniers de pêches en bois — il fallait grimper à une échelle (ou pousser le ballon avec un bâton) après chaque panier !',
      takeaway: 'les tout premiers paniers de basketball en 1891 étaient des paniers de pêches en bois'
    },
    hi03: {
      badge: 'Lien Local Suisse',
      prompt: 'Le siège mondial de la FIBA (Fédération Internationale de Basketball) se trouve-t-il tout près de nous en SUISSE (Mies, près de Versoix) ?',
      options: ['Oui — tout près de Versoix !', 'Non — en Antarctique'],
      tip: 'La « Maison du Basketball » de la FIBA est située à Mies, en Suisse — à quelques minutes seulement du Collège du Léman !',
      takeaway: 'le siège mondial de la FIBA se trouve à Mies, en Suisse, tout près de Versoix'
    },
    hi04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons pour lesquelles le streetball extérieur rend le basketball si accessible dans le monde.',
      options: ['Il suffit d\'un ballon et d\'un panier', 'Terrains publics gratuits en ville', 'Exige des patinoires coûteuses', 'Demande 22 joueurs pour jouer'],
      tip: 'On peut jouer en 1c1, 3x3 ou 5c5 sur des terrains publics gratuits presque partout dans le monde avec un seul ballon !',
      takeaway: 'les terrains extérieurs gratuits et le peu de matériel rendent le basketball accessible partout'
    },
    hi05: {
      badge: 'Pionnières',
      prompt: 'Quelques mois seulement après l\'invention de Naismith, qui a adapté le basketball pour les femmes au Smith College en 1892 ?',
      options: ['Senda Berenson', 'Billie Jean King', 'Nadia Comăneci', 'Kathrine Switzer'],
      tip: 'Senda Berenson est reconnue comme la « mère du basketball féminin » et figure au Hall of Fame !',
      takeaway: 'Senda Berenson a adapté le basketball pour les femmes dès 1892 au Smith College'
    },
    hi06: {
      badge: 'Format Olympique',
      prompt: 'Quelle version ultra-rythmée du basketball sur demi-terrain a fait ses débuts olympiques aux Jeux de Tokyo 2020 ?',
      options: ['Le Basketball 3x3', 'Le Basketball 10x10', 'Le Basketball subaquatique', 'Le Basketball à deux ballons'],
      tip: 'Le 3x3 apporte l\'énergie du streetball aux JO avec une horloge de tir de 12 secondes et un rythme non-stop !',
      takeaway: 'le basketball 3x3 sur demi-terrain a fait ses débuts olympiques aux Jeux de Tokyo 2020'
    },
    hi07: {
      badge: 'Origines Paralympiques',
      prompt: 'Le Basketball en fauteuil roulant est un sport fondateur des Jeux Paralympiques. En quelle année a-t-il débuté aux premiers Jeux à Rome ?',
      options: ['1960', '1996', '2012', '1924'],
      tip: 'Le basketball en fauteuil roulant est un sport phare des Jeux Paralympiques depuis leur toute première édition à Rome en 1960 !',
      takeaway: 'le basketball en fauteuil roulant est au programme paralympique depuis les premiers Jeux de 1960'
    },
    hi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX effets positifs du basketball sur les communautés locales et les jeunes.',
      options: ['Développe esprit d\'équipe & écoute', 'Rassemble des quartiers variés', 'Empêche les gens de se rencontrer', 'Exige des clubs privés de luxe'],
      tip: 'Des gymnases scolaires aux playgrounds, le basketball unit des joueurs d\'horizons variés par le jeu collectif !',
      takeaway: 'le basketball développe l\'esprit d\'équipe et rassemble des communautés variées'
    },
    hi09: {
      badge: 'Chronologie Olympique',
      prompt: 'Le basketball masculin est entré aux JO de Berlin en 1936. En quelle année le basketball FÉMININ a-t-il enfin fait ses débuts olympiques ?',
      options: ['1976 (Montréal)', '1936 (Berlin)', '1900 (Paris)', '2008 (Pékin)'],
      tip: 'Le basketball féminin a rejoint le programme olympique 40 ans après les hommes, aux Jeux de Montréal en 1976 !',
      takeaway: 'le basketball masculin a débuté aux JO en 1936 et le basketball féminin en 1976 à Montréal'
    },
    hi10: {
      badge: 'Anecdote Historique',
      prompt: 'Lors des tout premiers matchs de basketball en 1891, quel problème agaçant arrivait après chaque panier marqué ?',
      options: ['Grimper à l\'échelle ou pousser le ballon', 'Le ballon éclatait sur l\'arceau', 'Le match s\'arrêtait après 1 panier', 'La planche se brisait aussitôt'],
      tip: 'Les paniers de pêches avaient encore leur fond en bois fermé ! Il fallait grimper à une échelle (puis plus tard pousser le ballon avec un bâton) avant qu\'on ne découpe enfin le fond.',
      takeaway: 'aux débuts du basketball, il fallait grimper à une échelle ou utiliser un bâton pour sortir le ballon des paniers fermés'
    },
    hi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'HISTOIRE du basketball est FAUSSE ?',
      options: ['Il a été inventé dehors sur herbe', 'James Naismith l\'inventa en 1891', 'Senda Berenson l\'adapta en 1892', 'On jouait avec un ballon de foot'],
      tip: 'Le basketball a été inventé exprès EN INTÉRIEUR dans un gymnase pour occuper les élèves durant l\'hiver rigoureux du Massachusetts !',
      takeaway: 'le basketball a été inventé en intérieur pour l\'EPS d\'hiver, et non dehors sur l\'herbe'
    },
    hi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le basketball mondial est FAUSSE ?',
      options: ['Le basket fauteuil a débuté en 2020', 'La FIBA siège à Mies en Suisse', 'Le 3x3 a débuté aux JO Tokyo 2020', 'Les femmes ont débuté aux JO 1976'],
      tip: 'Le basketball en fauteuil roulant est présent dès les premiers Jeux Paralympiques de 1960 (c\'est le 3x3 qui a débuté à Tokyo 2020) !',
      takeaway: 'le basketball en fauteuil a débuté aux Paralympiques de 1960, tandis que le 3x3 a débuté à Tokyo 2020'
    }
  }
};
