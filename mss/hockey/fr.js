// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Floor Hockey (Unihockey) — mss/floorhockey/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Unihockey',
  reflectionTitle: 'RÉFLEXION UNIHOCKEY',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏒 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour PowerPoint !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en unihockey ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide d\'Unihockey →',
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
    diaryHeader: "🏒 Unihockey — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les passes contre les bandes utilisent les angles de réflexion en Maths, et les triangles de passes se relient au Football et au Basketball...",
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
    { emoji: '👀', title: 'Observateur Tête Levée', prompt: "Observe le match pendant 20 secondes : repère UN joueur qui garde la tête LEVÉE en dribblant pour chercher une passe." },
    { emoji: '🛡️', title: 'Focus Libéro (Sweeper)', prompt: "Observe le LIBÉRO (Sweeper) d'une équipe pendant 20 secondes : remarque comment il reste en retrait pour protéger le but et guider ses coéquipiers." },
    { emoji: '📐', title: 'Détective de Bandes', prompt: "Observe les 20 prochaines secondes de jeu : repère un joueur qui utilise un espace libre ou qui fait rebondir une passe contre les bandes !" },
    { emoji: '🌬️', title: 'Pause Posture sur le Banc', prompt: "Tiens-toi droit sur le banc, relâche tes épaules vers l'arrière et prends 4 grandes respirations lentes pour te reconcentrer." }
  ],

  // 4. Quick Reference Playbook (Stylised 5-Card HTML)
  playbookHtml: `
    <!-- 1. Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏒</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Maîtriser la crosse</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Technique &amp; Gestes</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🖐️ Mains espacées</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">↔️ Coup droit &amp; Revers</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🧲 Amorti souple</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">👀 Dribble tête levée</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Gaucher vs. Droitier :</strong> Une crosse <strong>gaucher</strong> a la main gauche en bas (palette courbée à droite) ; une crosse <strong>droitier</strong> a la main droite en bas (palette courbée à gauche).</li>
        <li>• <strong>Espacement des mains :</strong> Main haute au bout du manche pour diriger ; main basse à mi-manche pour la puissance et l'équilibre.</li>
        <li>• <strong>Deux côtés de la palette :</strong> Contrairement au hockey sur gazon, tu peux utiliser le <strong>coup droit et le revers</strong>.</li>
        <li>• <strong>Amorti &amp; Tir balayé :</strong> Poignets souples pour amortir la balle ; privilégie les <strong>passes poussées</strong> et les <strong>tirs balayés/poignet</strong> (jamais de grand swing).</li>
      </ul>
    </div>

    <!-- 2. Tactics & Decision-Making -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Utiliser le terrain</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Tactique &amp; Décisions</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔺 Triangles de passes</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🧱 Jouer avec les bandes</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🛡️ Côté but &amp; Libéro</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Écarter &amp; Triangles :</strong> Évite le jeu en « grappe » — démarque-toi palette au sol pour offrir 2 solutions de passe.</li>
        <li>• <strong>Utiliser les bandes :</strong> Les bandes gardent la balle en jeu — fais rebondir une passe en diagonale pour contourner un défenseur !</li>
        <li>• <strong>Défense côté but &amp; Libéro :</strong> Reste entre l'attaquant et ton but. En EPS sans gardien, le <strong>Libéro (Sweeper)</strong> protège le but en dernier rempart.</li>
      </ul>
    </div>

    <!-- 3. Rules, Safety & Fair Play -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🟨</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Bas et Propre</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Règles, Sécurité &amp; Fair-Play</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">👟 Contrôle du pied = OK</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🛡️ Le Libéro peut dégager</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">⬇️ Palette sous la taille</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🚫 Zéro coup de crosse / charge</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Règle du pied :</strong> Tu <strong>peux</strong> stopper la balle avec le pied, mais pas passer, tirer ni dribbler au pied — <strong>sauf le Libéro en EPS</strong>, qui peut dégager du pied.</li>
        <li>• <strong>Sans gardien en EPS :</strong> Évite de partager les casques (en match officiel, le gardien porte un casque et joue <em>sans crosse</em>).</li>
        <li>• <strong>Sécurité :</strong> Palette toujours <strong>sous la taille</strong> ; zéro coup de crosse, accrochage ou charge corporelle. Tape la crosse après le match !</li>
      </ul>
    </div>

    <!-- 4. Links & Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Famille du Hockey &amp; Sciences</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens &amp; Transferts</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🏴󠁧󠁢󠁳󠁣󠁴󠁿 Shinty &amp; 🇮🇪 Hurling</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🤿 Hockey Subaquatique</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🔬 Faible friction &amp; 26 trous</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Cousins du Hockey :</strong> <strong>Shinty</strong> (Écosse, <em>caman</em> en bois), <strong>Hurling</strong> (Irlande, <em>hurley</em> &amp; <em>sliotar</em>), et <strong>Hockey Subaquatique / Octopush</strong> (fond de piscine avec crosse courte).</li>
        <li>• <strong>Sciences &amp; Maths :</strong> Sol lisse = <strong>faibles frottements</strong> ; <strong>26 trous</strong> réduisent la traînée ; passe contre la bande = <strong>angle d'incidence = angle de réflexion</strong>.</li>
        <li>• <strong>Transferts EPS :</strong> Triangles, démarquage et défense côté but se transfèrent au <strong>Football, Basketball et Benchball</strong>.</li>
      </ul>
    </div>

    <!-- 5. History & Place in Society -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Racines Suisses &amp; Monde</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Histoire &amp; Société</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇨🇭 Unihockey Suisse</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🏒 Hockey sur Glace &amp; NHL</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">♿ Sport Inclusif</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Origines 1960–70 :</strong> L'Unihockey/Floorball s'est développé en <strong>Suède et en Suisse</strong> ; le « Big Four » mondial réunit Suède, Finlande, Tchéquie et Suisse.</li>
        <li>• <strong>Hockey sur glace suisse :</strong> Patinoires pleines en National League, médailles d'argent mondiales IIHF et stars suisses en NHL (Josi, Hischier, Fiala).</li>
        <li>• <strong>Pour tous :</strong> Matériel accessible en salle, équipes mixtes et <strong>Unihockey en fauteuil roulant</strong>.</li>
      </ul>
    </div>
  `,

  // 5. All 60 Translated Questions (Keyed by ID, same option order & answer index)
  questions: {
    // --- 1. SKILLS & TECHNIQUE ---
    sk01: {
      badge: 'Prise de Crosse',
      prompt: 'Regarde le schéma de la crosse. Où doit se placer ta MAIN HAUTE pour diriger la crosse ?',
      options: ['Zone 1 — tout en haut du manche', 'Zone 2 — à mi-hauteur du manche', 'Zone 3 — directement sur la palette', 'Collée contre la main basse'],
      tip: 'Ta main haute se place tout en haut (Zone 1) pour diriger la palette, tandis que ta main basse se place à mi-manche (Zone 2).',
      takeaway: 'placer la main haute tout en haut du manche permet de bien diriger la crosse'
    },
    sk02: {
      badge: 'Prise de Crosse',
      prompt: 'Regarde le schéma de la crosse. Où doit se placer ta MAIN BASSE pour la puissance et l\'équilibre ?',
      options: ['Zone 2 — à mi-hauteur du manche', 'Zone 1 — collée à la main haute', 'Zone 3 — sur la palette en plastique', 'Derrière ton dos en dribblant'],
      tip: 'Espacer tes mains (haute en Zone 1, basse en Zone 2) donne un bien meilleur levier pour passer et tirer !',
      takeaway: 'placer la main basse à mi-hauteur du manche apporte puissance et équilibre'
    },
    sk03: {
      badge: 'Choix Rapide',
      prompt: 'En Unihockey suisse, as-tu le droit d\'utiliser les DEUX côtés de la palette (coup droit et revers) ?',
      options: ['Oui — les deux côtés', 'Non — côté plat uniquement'],
      tip: 'Contrairement au hockey sur gazon, l\'Unihockey autorise le coup droit ET le revers de la palette !',
      takeaway: 'en Unihockey on peut utiliser le coup droit et le revers de la palette'
    },
    sk04: {
      badge: 'Choix Rapide',
      prompt: 'En dribblant dans le gymnase, dois-tu LEVER LES YEUX pour lire le jeu ou fixer uniquement la balle ?',
      options: ['Lever les yeux pour lire le jeu', 'Fixer uniquement la balle'],
      tip: 'Lever la tête te permet de repérer tes coéquipiers démarqués, les défenseurs et les bandes avant de te faire bloquer.',
      takeaway: 'lever les yeux en dribblant permet de repérer les coéquipiers et les défenseurs'
    },
    sk05: {
      badge: 'Gaucher vs Droitier',
      prompt: 'Les palettes d\'Unihockey sont courbées. Si tu tiens une crosse GAUCHER (main gauche en bas), vers où se courbe la palette ?',
      options: ['Courbée vers la droite', 'Courbée vers la gauche', 'Complètement droite et plate', 'Courbée vers le haut comme une cuillère'],
      tip: 'Une crosse gaucher a la main gauche en bas et la palette courbée vers la droite pour bien contrôler la balle à gauche !',
      takeaway: 'une crosse gaucher a la main gauche en bas et la palette courbée vers la droite'
    },
    sk06: {
      badge: 'Gaucher vs Droitier',
      prompt: 'Si tu joues avec une crosse DROITIER (main droite en bas du manche), vers où doit se courber la palette ?',
      options: ['Courbée vers la gauche', 'Courbée vers la droite', 'Courbée droit en arrière', 'Aucune courbure'],
      tip: 'Une crosse droitier a la main droite en bas et la palette courbée vers la gauche pour contrôler la balle à droite.',
      takeaway: 'une crosse droitier a la main droite en bas et la palette courbée vers la gauche'
    },
    sk07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour bien AMORTIR (contrôler) une passe rapide en Unihockey.',
      options: ['Assouplir les poignets et accompagner en arrière', 'Incliner légèrement la palette au-dessus de la balle', 'Frapper fort en retour sur la balle', 'Tenir la crosse d\'une seule main'],
      tip: 'La balle légère rebondit vite ! Poignets souples et palette légèrement inclinée permettent de la stopper net.',
      takeaway: 'amortir une passe d\'Unihockey demande des poignets souples et une palette légèrement inclinée'
    },
    sk08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes pour réussir une PASSE POUSSÉE précise en Unihockey.',
      options: ['Garder la palette basse au sol', 'Accompagner le geste vers la cible', 'Balancer la crosse au-dessus de la tête', 'Fermer les yeux au contact'],
      tip: 'Une passe poussée fluide garde la palette au ras du sol et pointe droit vers le coéquipier à la fin du geste.',
      takeaway: 'une passe poussée précise garde la palette basse et accompagne vers la cible'
    },
    sk09: {
      badge: 'Repère Tir',
      prompt: 'Pourquoi un TIR BALAYÉ ou du poignet est-il meilleur qu\'un grand tir frappé (slapshot) en EPS ?',
      options: ['Plus sûr, plus rapide et plus précis', 'Fait un bruit beaucoup plus fort', 'Permet de lever la crosse au-dessus de la tête', 'Ne demande qu\'une seule main'],
      tip: 'Les tirs balayés et du poignet gardent la palette sous la taille tout en libérant la balle vite et avec précision !',
      takeaway: 'les tirs balayés et du poignet sont plus sûrs, plus rapides et plus précis que les grands tirs frappés'
    },
    sk10: {
      badge: 'Contrôle',
      prompt: 'En dribblant vite autour d\'un défenseur, pourquoi alterne-t-on de petites touches coup droit / revers ?',
      options: ['Garde la balle proche et protégée', 'Ralentit le joueur au pas', 'Empêche tout le monde de passer', 'Casse la balle plus vite'],
      tip: 'Alterner coup droit et revers garde la balle collée à la palette pour esquiver à gauche ou à droite à tout moment.',
      takeaway: 'alterner coup droit et revers garde la balle proche et protégée en dribble'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la tenue d\'une crosse d\'Unihockey est FAUSSE ?',
      options: ['Mettre les deux mains collées tout en haut', 'Main haute tout en haut du manche', 'Main basse à mi-hauteur du manche', 'Genoux légèrement fléchis et équilibrés'],
      tip: 'Coller les deux mains en haut supprime tout contrôle et toute puissance : espace toujours tes mains !',
      takeaway: 'espacer les mains sur la crosse donne contrôle et puissance'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le tir en Unihockey suisse est FAUSSE ?',
      options: ['Finir son geste au-dessus des épaules', 'Garder les yeux sur la cible', 'Transférer le poids sur le pied avant', 'Garder la palette sous la taille'],
      tip: 'Finir au-dessus des épaules est une crosse haute dangereuse : garde toujours la palette basse !',
      takeaway: 'garder la fin du geste sous la taille évite les crosses hautes dangereuses'
    },

    // --- 2. TACTICS & DECISION-MAKING ---
    ta01: {
      badge: 'Démarquage',
      prompt: 'Ton coéquipier (BALL) attaque vers la droite, et deux défenseurs rouges (X) bloquent le centre. Quel point numéroté est le meilleur ESPACE LIBRE pour recevoir une passe ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Derrière les deux défenseurs rouges'],
      tip: 'Le Point 3 ouvre un couloir de passe propre, loin des deux défenseurs rouges !',
      takeaway: 'se démarquer dans un couloir libre loin des défenseurs crée une passe facile'
    },
    ta02: {
      badge: 'Choix Rapide',
      prompt: 'Juste après avoir passé la balle à un coéquipier en Unihockey, dois-tu BOUGER dans un espace libre ou RESTER IMMOBILE ?',
      options: ['Bouger dans un espace libre', 'Rester immobile et regarder'],
      tip: '« Passe et va » désorganise la défense et offre immédiatement une solution de retour.',
      takeaway: 'passer et se déplacer dans un espace libre garde l\'attaque fluide'
    },
    ta03: {
      badge: 'Rôle du Libéro',
      prompt: 'Comme on joue sans gardien en cours d\'EPS, quel est le rôle principal du LIBÉRO (Sweeper) de ton équipe ?',
      options: ['Rester en retrait pour protéger le but', 'Poursuivre la balle dans le coin opposé', 'Rester près du but adverse', 'Ne jamais toucher la balle'],
      tip: 'Le Libéro joue en dernier rempart près de la Zone 2 pour protéger le but et dégager le danger !',
      takeaway: 'le Libéro en EPS reste en retrait comme dernier rempart pour protéger le but'
    },
    ta04: {
      badge: 'Choix Rapide',
      prompt: 'En Unihockey suisse, peux-tu faire rebondir une passe contre les bandes latérales (Zone 1) pour contourner un défenseur ?',
      options: ['Oui — utilise les bandes !', 'Non — les bandes sont hors jeu'],
      tip: 'Les bandes agissent comme un coéquipier en plus : la passe avec la bande est un grand classique de l\'Unihockey !',
      takeaway: 'faire rebondir une passe contre les bandes est une excellente tactique en Unihockey'
    },
    ta05: {
      badge: 'Triangles',
      prompt: 'Pourquoi les coachs encouragent-ils à former des TRIANGLES DE PASSES autour du porteur de balle ?',
      options: ['Donne 2 solutions au porteur', 'Regroupe tout le monde dans un coin', 'Empêche le libéro de bouger', 'Rend le terrain plus petit'],
      tip: 'Les triangles offrent toujours deux angles de passe différents, très difficiles à intercepter.',
      takeaway: 'former des triangles de passes donne deux solutions en angle au porteur'
    },
    ta06: {
      badge: 'Défense',
      prompt: 'Que signifie défendre « CÔTÉ BUT » (goal-side) quand l\'autre équipe a la balle ?',
      options: ['Rester entre l\'attaquant et ton propre but', 'Rester derrière le dos de l\'attaquant', 'Courir au point central (Zone 3)', 'Laisser l\'attaquant tirer librement'],
      tip: 'Rester côté but ferme l\'accès direct au but et pousse l\'attaquant vers les bandes extérieures.',
      takeaway: 'défendre côté but signifie rester entre l\'attaquant et son propre but'
    },
    ta07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes façons d\'aider un coéquipier qui porte la balle.',
      options: ['Se placer dans un couloir libre', 'Garder la palette au sol prête à recevoir', 'Se coller à 1 mètre de lui', 'Se cacher derrière un défenseur rouge'],
      tip: 'Se démarquer palette au sol offre à ton coéquipier une cible claire et immédiate !',
      takeaway: 'se démarquer palette au sol offre une cible claire à son coéquipier'
    },
    ta08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes quand ton équipe DÉFEND en Unihockey.',
      options: ['Rester côté but face à son adversaire', 'Garder la crosse basse pour couper les passes', 'Courir à 5 sur la même balle', 'Tourner le dos au jeu'],
      tip: 'Le placement côté but et une crosse basse coupent les lignes de passe proprement sans faute !',
      takeaway: 'rester côté but et garder la crosse basse coupent proprement les lignes de passe'
    },
    ta09: {
      badge: 'Attaque 2v1',
      prompt: 'Tu pars en 2 contre 1 face au Libéro adverse. Il sort vers TOI. Quel est le meilleur choix ?',
      options: ['Passer à ton coéquipier démarqué', 'Dribbler droit dans sa crosse', 'Tirer depuis la ligne médiane', 'T\'arrêter et attendre les défenseurs'],
      tip: 'Dès que le Libéro sort sur toi, une passe vive laisse ton coéquipier face au but ouvert !',
      takeaway: 'en 2 contre 1, passer dès que le Libéro sort laisse ton coéquipier face au but ouvert'
    },
    ta10: {
      badge: 'Jeu avec Bandes',
      prompt: 'Un défenseur bloque ta passe directe le long de la ligne. Comment utiliser la Zone 1 (les bandes) pour le contourner ?',
      options: ['Faire une passe en diagonale contre la bande', 'Lever la balle par-dessus les bandes', 'Taper fort au pied dans la bande', 'Arrêter de jouer jusqu\'à ce qu\'il bouge'],
      tip: 'Une passe diagonale vive contre la bande contourne le défenseur vers ton coéquipier lancé !',
      takeaway: 'une passe diagonale contre la bande permet de contourner un défenseur'
    },
    ta11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'espacement d\'équipe en Unihockey est FAUSSE ?',
      options: ['Tout le monde doit s\'agglutiner près de la balle', 'Écarter le jeu pour étirer la défense', 'Former des triangles de passes', 'Utiliser les bandes pour changer de côté'],
      tip: 'Le jeu en « grappe » bouche le terrain et supprime toutes les solutions de passe !',
      takeaway: 'éviter le jeu en grappe ouvre des couloirs de passe sur tout le terrain'
    },
    ta12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel choix tactique est MAUVAIS pour le Libéro de ton équipe ?',
      options: ['Sprinter jusqu\'au but adverse', 'Rester en retrait pour protéger ton but', 'Communiquer avec les coéquipiers devant', 'Dégager les balles dangereuses'],
      tip: 'Si le Libéro abandonne le but pour jouer attaquant, le filet reste grand ouvert en contre-attaque !',
      takeaway: 'le Libéro doit rester en retrait pour protéger le but et guider son équipe'
    },

    // --- 3. RULES, SAFETY & FAIR PLAY ---
    ru01: {
      badge: 'Règle du Pied',
      prompt: 'En Unihockey suisse, les joueurs de champ ont-ils le droit de STOPPER (contrôler) la balle avec le pied ?',
      options: ['Oui — stopper au pied est légal', 'Non — faute de pied immédiate'],
      tip: 'Pas de faute de pied comme au hockey sur gazon ! Stopper la balle avec le pied est tout à fait légal en Unihockey.',
      takeaway: 'stopper ou contrôler la balle avec le pied est légal en Unihockey'
    },
    ru02: {
      badge: 'Règle du Pied',
      prompt: 'Les joueurs de champ peuvent stopper la balle du pied, mais qu\'est-ce qui leur est INTERDIT de faire avec les pieds ?',
      options: ['Passer, tirer ou dribbler la balle', 'Se tenir sur le sol du gymnase', 'Courir dans un espace libre', 'Pivoter face à un coéquipier'],
      tip: 'Tu peux bloquer la balle du pied puis la jouer à la crosse — mais jamais passer, tirer ou dribbler au pied !',
      takeaway: 'les joueurs de champ ne peuvent pas passer, tirer ni dribbler la balle avec les pieds'
    },
    ru03: {
      badge: 'Sécurité Crosse',
      prompt: 'Quelle est la limite de hauteur à respecter pour ta palette de crosse pendant le jeu ?',
      options: ['Rester sous la hauteur de la taille', 'Rester au-dessus des épaules', 'L\'agiter en l\'air pour bloquer', 'La tenir droit vers le plafond'],
      tip: 'Garder la palette sous la taille évite les blessures dangereuses au visage et aux mains.',
      takeaway: 'garder la palette sous la hauteur de la taille évite les blessures par crosse haute'
    },
    ru04: {
      badge: 'Règle Libéro EPS',
      prompt: 'Dans nos matchs d\'Unihockey en EPS, qui est le SEUL joueur autorisé à dégager la balle du pied ?',
      options: ['Le Libéro (Sweeper)', 'Le capitaine', 'Tout attaquant près du but', 'Le joueur qui fait l\'engagement'],
      tip: 'Comme on joue sans gardien, le Libéro est le seul joueur autorisé à dégager la balle du pied devant le but !',
      takeaway: 'le Libéro est le seul joueur en EPS autorisé à dégager la balle du pied'
    },
    ru05: {
      badge: 'Sans Gardien en EPS',
      prompt: 'Pourquoi joue-t-on avec un Libéro plutôt qu\'un gardien équipé en cours d\'EPS au Collège ?',
      options: ['Évite de partager casques et équipements', 'L\'Unihockey n\'a jamais de gardiens', 'Les gardiens sont interdits en Suisse', 'La balle est trop lourde à attraper'],
      tip: 'Jouer avec un Libéro évite le partage des casques et garde tous les élèves actifs dans le jeu !',
      takeaway: 'on utilise un Libéro en EPS pour éviter le partage de casques et garder tout le monde actif'
    },
    ru06: {
      badge: 'Règles Officielles',
      prompt: 'En match officiel d\'Unihockey suisse (hors EPS), qu\'a de particulier un vrai GARDIEN DE BUT ?',
      options: ['Porte un casque et joue SANS crosse', 'Utilise deux crosses à la fois', 'Joue pieds nus sur le sol', 'Doit rester hors de sa zone'],
      tip: 'Les vrais gardiens d\'Unihockey portent un masque/casque, jouent à genoux et attrapent la balle à la main — SANS crosse !',
      takeaway: 'les gardiens officiels d\'Unihockey portent un casque et jouent à la main sans crosse'
    },
    ru07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX fautes de crosse dangereuses strictement INTERDITES en Unihockey.',
      options: ['Frapper la crosse de l\'adversaire (slashing)', 'Accrocher ou faire un croche-pied avec la palette', 'Utiliser le revers pour passer', 'Stopper la balle avec le pied'],
      tip: 'Ne frappe, n\'accroche et ne soulève jamais la crosse adverse : joue toujours la balle proprement !',
      takeaway: 'les coups de crosse et accrochages sont strictement interdits en Unihockey'
    },
    ru08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons de montrer un bon FAIR-PLAY pendant un match d\'Unihockey.',
      options: ['Annoncer ses propres fautes involontaires', 'Taper les crosses et dire « bien joué »', 'Plaquer l\'adversaire contre les bandes', 'Contester l\'arbitre'],
      tip: 'L\'honnêteté, le respect de l\'arbitre et taper les crosses en fin de match sont l\'esprit même du hockey !',
      takeaway: 'annoncer ses fautes et taper les crosses après le match reflètent un vrai fair-play'
    },
    ru09: {
      badge: 'Contacts',
      prompt: 'Comment les contacts corporels en Unihockey suisse se comparent-ils au Hockey sur glace pro ?',
      options: ['Aucune charge corporelle autorisée', 'Charges complètes contre les bandes', 'Tacles par derrière autorisés', 'Pousser à deux mains est permis'],
      tip: 'L\'Unihockey est un jeu de vitesse et d\'adresse sans charge corporelle ni poussée contre les bandes !',
      takeaway: 'l\'Unihockey est un sport d\'adresse où aucune charge corporelle n\'est autorisée'
    },
    ru10: {
      badge: 'Reprise du Jeu',
      prompt: 'Regarde le schéma du terrain. Où le match commence-t-il (et reprend-il après un but) par un engagement ?',
      options: ['Zone 3 — le point central', 'Zone 1 — contre les bandes', 'Zone 2 — dans la zone de but', 'Dehors du gymnase'],
      tip: 'Le jeu démarre et reprend après chaque but par un engagement au point central (Zone 3) !',
      takeaway: 'l\'Unihockey démarre et reprend après un but par un engagement au point central'
    },
    ru11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la RÈGLE DU PIED en Unihockey EPS est FAUSSE ?',
      options: ['Les joueurs de champ peuvent tirer au pied', 'Les joueurs de champ peuvent stopper au pied', 'Le Libéro peut dégager au pied', 'Les joueurs de champ ne peuvent pas dribbler au pied'],
      tip: 'Les joueurs de champ peuvent bloquer du pied mais JAMAIS tirer ni passer au pied — seul le Libéro peut dégager !',
      takeaway: 'les joueurs de champ ne peuvent pas tirer ni passer au pied, seul le Libéro peut dégager'
    },
    ru12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle action est ILLÉGALE en Unihockey ?',
      options: ['Sauter pour frapper une balle à hauteur de tête', 'Faire rebondir une passe contre la bande', 'Utiliser le revers de la palette', 'Bloquer une passe avec le pied'],
      tip: 'Jouer une balle à hauteur de tête avec la crosse est une crosse haute dangereuse : attends qu\'elle redescende sous la taille !',
      takeaway: 'jouer une balle au-dessus de la taille avec la crosse est une crosse haute illégale'
    },

    // --- 4. LINKS & TRANSFER ---
    li01: {
      badge: 'Famille du Hockey',
      prompt: 'Quel jeu traditionnel écossais sur herbe se joue avec une crosse en bois courbée appelée CAMAN ?',
      options: ['Le Shinty', 'Le Hockey subaquatique', 'Le Hockey sur glace', 'Le Benchball'],
      tip: 'Le Shinty est un sport traditionnel des Highlands écossais joué sur herbe avec un caman en bois !',
      takeaway: 'le Shinty est un sport traditionnel écossais joué sur herbe avec un caman en bois'
    },
    li02: {
      badge: 'Famille du Hockey',
      prompt: 'Quel sport irlandais très rapide utilise une crosse plate en bois (HURLEY) et une balle en cuir (SLIOTAR) ?',
      options: ['Le Hurling', 'Le Shinty', 'Le Floorball', 'L\'Octopush'],
      tip: 'Le Hurling est l\'un des sports de terrain les plus rapides au monde, joué en Irlande avec un hurley et un sliotar !',
      takeaway: 'le Hurling est un sport irlandais rapide joué avec un hurley et un sliotar'
    },
    li03: {
      badge: 'Famille du Hockey',
      prompt: 'Où se joue le HOCKEY SUBAQUATIQUE (aussi appelé Octopush) ?',
      options: ['Au fond d\'une piscine', 'Sur un lac gelé dehors', 'Dans un gymnase en bois', 'Sur un terrain de sable'],
      tip: 'Les joueurs portent masque, tuba et palmes et poussent un palet lesté au fond d\'une piscine !',
      takeaway: 'le Hockey subaquatique (Octopush) se joue au fond d\'une piscine'
    },
    li04: {
      badge: 'Lien Multi-Sports',
      prompt: 'Créer des triangles de passes et défendre côté but en Unihockey se transfère vers quelles autres unités d\'EPS ?',
      options: ['Football, Basketball et Benchball', '1500m solo et Saut en hauteur', 'Poutre et Saut de cheval', 'Lancer du poids et Longueur'],
      tip: 'Tous les jeux d\'invasion partagent les mêmes bases tactiques : espaces libres, triangles et défense côté but !',
      takeaway: 'les triangles de passes et la défense côté but se transfèrent au Football, Basketball et Benchball'
    },
    li05: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi une balle d\'Unihockey glisse-t-elle beaucoup plus vite sur un sol de gymnase lisse que sur de l\'herbe épaisse (Sciences) ?',
      options: ['Le sol lisse crée moins de frottements', 'La gravité disparaît en salle', 'Le sol du gymnase est magnétique', 'L\'herbe rend la balle plus lourde'],
      tip: 'Un sol de gymnase lisse offre très peu de friction, ce qui permet aux passes de fuser rapidement !',
      takeaway: 'un sol de gymnase lisse crée peu de frottements et fait glisser la balle très vite'
    },
    li06: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi une balle d\'Unihockey suisse a-t-elle 26 TROUS ronds dans sa coque creuse en plastique (Sciences) ?',
      options: ['Réduit la traînée d\'air et stabilise le vol', 'Pour qu\'elle coule dans une piscine', 'Pour y attacher une ficelle', 'Pour qu\'elle rebondisse à 5 mètres'],
      tip: 'Les trous laissent l\'air circuler proprement, réduisant la résistance de l\'air et gardant les tirs droits !',
      takeaway: 'les 26 trous d\'une balle d\'Unihockey réduisent la traînée d\'air et stabilisent sa trajectoire'
    },
    li07: {
      badge: 'Lien Maths',
      prompt: 'Quand tu fais rebondir une passe contre la bande, l\'angle d\'arrivée est égal à l\'angle de rebond (Géométrie) : VRAI ou FAUX ?',
      options: ['Vrai — angles égaux', 'Faux — rebond aléatoire'],
      tip: 'En Maths et Physique, l\'angle d\'incidence est égal à l\'angle de réflexion : de la géométrie en direct !',
      takeaway: 'les passes contre la bande utilisent les Maths : angle d\'incidence = angle de réflexion'
    },
    li08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités physiques (Panthers Fitness Challenge) essentielles pour esquiver les crosses et réagir aux rebonds.',
      options: ['Agilité', 'Temps de réaction', 'Équilibre statique sur les mains', 'Apnée de 3 minutes'],
      tip: 'L\'agilité permet de changer vite de direction, et le temps de réaction aide à capter les rebonds rapides !',
      takeaway: 'l\'agilité et le temps de réaction sont des qualités clés pour l\'Unihockey'
    },
    li09: {
      badge: 'Famille du Hockey',
      prompt: 'Pourquoi les joueurs de Hockey subaquatique utilisent-ils des crosses très COURTES au lieu de longues crosses d\'Unihockey ?',
      options: ['La résistance de l\'eau freine les crosses longues', 'Les crosses longues flottent au plafond', 'Les piscines ne font qu\'un mètre de large', 'Les crosses courtes sont en glace'],
      tip: 'L\'eau est bien plus dense que l\'air : manier une longue crosse sous l\'eau crée une énorme résistance !',
      takeaway: 'le Hockey subaquatique utilise des crosses courtes car la résistance de l\'eau freine les crosses longues'
    },
    li10: {
      badge: 'Lien Maths',
      prompt: 'Dans un tournoi d\'Unihockey (Victoire = 3 pts, Nul = 1 pt, Défaite = 0 pt), ton équipe a 3 victoires et 1 nul. Total ?',
      options: ['10 points', '9 points', '7 points', '12 points'],
      tip: '(3 × 3) + (1 × 1) = 9 + 1 = 10 points !',
      takeaway: 'le classement utilise les Maths : 3 victoires et 1 nul font 10 points'
    },
    li11: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX points communs entre le Shinty, le Hurling, le Hockey sur glace et l\'Unihockey.',
      options: ['Jeux d\'invasion avec une crosse', 'Marquer en envoyant la balle/palet dans un but', 'Joués sous l\'eau avec un tuba', 'Joués sans aucun coéquipier'],
      tip: 'Tous les membres de la famille du hockey sont des jeux collectifs d\'invasion avec crosse pour marquer dans un but !',
      takeaway: 'Shinty, Hurling, Hockey sur glace et Unihockey sont tous des jeux collectifs d\'invasion à crosse'
    },
    li12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle comparaison entre les sports de hockey est FAUSSE ?',
      options: ['Le hockey sur gazon autorise les deux côtés de la palette', 'L\'Unihockey autorise les deux côtés de la palette', 'Le Hurling se joue avec un hurley', 'Le Shinty est un sport traditionnel écossais'],
      tip: 'Au hockey sur gazon, seul le côté plat de la crosse est autorisé — contrairement à l\'Unihockey qui autorise les deux côtés !',
      takeaway: 'contrairement au hockey sur gazon, l\'Unihockey autorise les deux côtés de la palette'
    },

    // --- 5. HISTORY & PLACE IN SOCIETY ---
    hi01: {
      badge: 'Sport Suisse',
      prompt: 'Comment appelle-t-on couramment le Floor Hockey en Suisse et en Europe germanophone ?',
      options: ['Unihockey', 'Camanball', 'Iceball', 'Hockey sur herbe'],
      tip: 'En Suisse on l\'appelle Unihockey (et Floorball à l\'international) — l\'un des plus grands sports du pays !',
      takeaway: 'le Floor Hockey est couramment appelé Unihockey en Suisse'
    },
    hi02: {
      badge: 'Choix Rapide',
      prompt: 'L\'Unihockey (Floorball) est-il l\'un des sports collectifs les plus pratiqués dans les écoles et clubs suisses ?',
      options: ['Oui — très populaire', 'Non — presque inconnu'],
      tip: 'La Suisse compte des dizaines de milliers de licenciés et joue régulièrement les médailles aux Mondiaux !',
      takeaway: 'l\'Unihockey est l\'un des sports scolaires et de club les plus populaires en Suisse'
    },
    hi03: {
      badge: 'Accessibilité',
      prompt: 'Pourquoi l\'Unihockey est-il devenu un sport favori dans les écoles du monde entier ?',
      options: ['Matériel peu coûteux et jouable dans tout gymnase', 'Exige une patinoire très chère', 'Nécessite 25 joueurs par équipe', 'Se joue uniquement dehors dans la neige'],
      tip: 'Des crosses légères, une balle creuse sûre et n\'importe quel gymnase le rendent accessible à tous.',
      takeaway: 'un matériel accessible en salle permet de jouer à l\'Unihockey dans presque tout gymnase'
    },
    hi04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX signes de la croissance du Hockey sur glace suisse aujourd\'hui.',
      options: ['Patinoires pleines en National League suisse', 'Stars suisses jouant en NHL', 'Les patinoires ferment partout', 'Les équipes ne font plus de tournois'],
      tip: 'Entre les patinoires pleines, les stars suisses en NHL et les médailles mondiales, le hockey suisse est en plein essor !',
      takeaway: 'les patinoires pleines de National League et les stars suisses en NHL font grandir le sport'
    },
    hi05: {
      badge: 'Origines',
      prompt: 'Dans quelle décennie l\'Unihockey / Floorball moderne s\'est-il développé en Suède et en Suisse comme alternative en salle au hockey sur glace ?',
      options: ['Années 1960 et 1970', 'Années 1810 et 1820', '2015 et 2020', 'Années 1750 et 1760'],
      tip: 'Des joueurs en Suède et en Suisse ont commencé à jouer avec des crosses en plastique dans les gymnases dès la fin des années 1960 et 1970 !',
      takeaway: 'l\'Unihockey moderne s\'est développé en Suède et en Suisse dans les années 1960 et 1970'
    },
    hi06: {
      badge: 'Leaders Mondiaux',
      prompt: 'Aux côtés de la Suisse, quelles TROIS nations européennes dominent traditionnellement le Floorball (Unihockey) mondial ?',
      options: ['Suède, Finlande et Tchéquie', 'Espagne, Portugal et Grèce', 'Brésil, Pérou et Chili', 'Japon, Corée et Inde'],
      tip: 'Suède, Finlande, Tchéquie et Suisse forment le « Big Four » mondial de l\'Unihockey !',
      takeaway: 'Suisse, Suède, Finlande et Tchéquie forment le top 4 mondial de l\'Unihockey'
    },
    hi07: {
      badge: 'Hockey sur Glace Suisse',
      prompt: 'Quel grand exploit international l\'équipe nationale suisse masculine de Hockey sur glace a-t-elle réalisé plusieurs fois récemment ?',
      options: ['Médailles d\'argent aux Championnats du Monde', 'Gagner la Coupe du Monde FIFA', 'Organiser les Jeux Olympiques d\'été', 'Inventer le Hockey subaquatique'],
      tip: 'La Suisse a atteint plusieurs finales mondiales IIHF et remporté l\'argent face aux meilleures nations !',
      takeaway: 'l\'équipe suisse de Hockey sur glace a remporté plusieurs médailles d\'argent mondiales IIHF'
    },
    hi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons dont l\'Unihockey favorise l\'INCLUSION dans la société.',
      options: ['Pratique mixte en école et en club', 'Formats d\'Unihockey en fauteuil roulant', 'Interdire les débutants', 'Exiger des patins à glace coûteux'],
      tip: 'Sans charge corporelle et sur sol plat, l\'Unihockey accueille facilement la mixité et le jeu en fauteuil roulant !',
      takeaway: 'la mixité et l\'Unihockey en fauteuil roulant rendent ce sport très inclusif'
    },
    hi09: {
      badge: 'Racines Anciennes',
      prompt: 'Bien avant le hockey moderne, des jeux anciens à crosse comme le HURLING et le SHINTY se jouaient depuis plus de 1 000 ans en :',
      options: ['Irlande et Écosse', 'Australie et Nouvelle-Zélande', 'Brésil et Argentine', 'Égypte et Kenya'],
      tip: 'Les jeux celtes comme le Hurling irlandais et le Shinty écossais sont des ancêtres anciens du hockey moderne !',
      takeaway: 'le Hurling irlandais et le Shinty écossais sont des ancêtres anciens des sports de hockey'
    },
    hi10: {
      badge: 'Origines Subaquatiques',
      prompt: 'Le Hockey subaquatique (Octopush) a été inventé en Angleterre en 1954 pour aider quel groupe à rester en forme l\'hiver ?',
      options: ['Des plongeurs sous-marins', 'Des skieurs alpins', 'Des footballeurs professionnels', 'Des marathoniens'],
      tip: 'Des membres d\'un club de plongée ont inventé l\'Octopush en piscine pour garder leur forme sous l\'eau tout l\'hiver !',
      takeaway: 'le Hockey subaquatique a été inventé en 1954 pour garder les plongeurs en forme l\'hiver'
    },
    hi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'Unihockey en Suisse est FAUSSE ?',
      options: ['L\'Unihockey se joue uniquement sur glace', 'On l\'appelle couramment Unihockey', 'La Suisse est une grande nation mondiale', 'Il s\'est développé dans les années 1960–70'],
      tip: 'L\'Unihockey se joue en salle sur un sol de gymnase — et non sur glace !',
      takeaway: 'l\'Unihockey suisse se joue en salle sur un sol de gymnase, pas sur glace'
    },
    hi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Hockey sur glace suisse est FAUSSE ?',
      options: ['Aucun joueur suisse ne joue en NHL', 'La National League suisse est très populaire', 'La Suisse a gagné des médailles d\'argent mondiales', 'Le hockey sur glace grandit en Suisse'],
      tip: 'Plusieurs stars suisses brillent en NHL (comme Roman Josi, Nico Hischier et Kevin Fiala) et inspirent les jeunes !',
      takeaway: 'plusieurs stars suisses jouent en NHL et inspirent les jeunes joueurs en Suisse'
    }
  }
};
