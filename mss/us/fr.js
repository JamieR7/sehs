// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: US Games — mss/usgames/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Sports Nord-Américains',
  reflectionTitle: 'RÉFLEXION SPORTS NORD-AMÉRICAINS',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏈 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Sports Nord-Américains ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide des Sports Nord-Américains →',
    refCalloutSub: "L'essentiel des 5 axes (Flag Football, Softball, Kickball & Ultimate, sécurité/tactiques et sport aux USA) avant de commencer.",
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
    diaryHeader: "🏈 Sports Nord-Américains — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Géographie/Sciences Humaines) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La moyenne au bâton (3/10 = .300) rejoint les Maths, la spirale et la rotation du Frisbee les Sciences, et les ligues fermées US vs pyramides européennes les Sciences Humaines...",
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
    flag_football: '1. Flag Football — Technique & Tactique (12)',
    softball: '2. Softball — Batte & Course aux Bases (12)',
    kickball_ultimate: '3. Kickball & Ultimate Frisbee (12)',
    safety_tactics: '4. Sécurité, Équipe & Sens du Jeu (12)',
    us_sport_culture: '5. Le Sport en Amérique du Nord (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🏈', title: 'Scout des Espaces', prompt: "Observe le match de Flag Football ou d'Ultimate pendant 20 secondes : repère UN receveur qui crée un espace libre au lieu de se regrouper !" },
    { emoji: '🥎', title: 'Sécurité & Gant Bas', prompt: "Observe le terrain de Softball ou Kickball pendant 20 secondes : vérifie que les batteurs attendent derrière la ligne et que les défenseurs restent bas !" },
    { emoji: '🥏', title: 'Pivot & Pancake', prompt: "Observe un échange d'Ultimate Frisbee pendant 20 secondes : repère une belle prise « pancake » à deux mains et un pied pivot bien stable !" },
    { emoji: '🏟️', title: 'Débat USA vs Europe', prompt: "Réfléchis 20 secondes : préférerais-tu jouer dans une pyramide européenne ouverte (montée/descente) ou une ligue US fermée (Draft & Playoffs) ?" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Flag Football -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏈</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Sport Olympique LA 2028 !</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Flag Football — Technique, Downs &amp; Tactiques</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Règles Clés :</strong> Sans contact — arracher un flag à la ceinture (interdit de plaquer, plonger ou faire du <strong>flag guarding</strong>). Snap depuis la ligne ; <strong>4 downs</strong> pour le milieu / marquer ; <strong>Touchdown = 6 pts</strong> ; 1 passe avant par down derrière la ligne.</li>
        <li>• <strong>Technique &amp; Tracés :</strong> Spirale = doigts sur les lacets + déroulé du bout des doigts. Tracés : <strong>Slant</strong> (diagonale intérieure), <strong>Out</strong> (touche), <strong>Go</strong> (profondeur). Défense : <strong>Individuelle</strong> vs <strong>Zone</strong>.</li>
      </ul>
    </div>

    <!-- 2. Softball -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🥎</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Bases du Diamant</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Softball — Batte, Défense &amp; Course aux Bases</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Règles Clés :</strong> Lancer toujours <strong>par-dessous</strong> ; course <strong>anti-horaire</strong> (Marbre H → 1 → 2 → 3 → H) ; <strong>3 retraits</strong> inversent les rôles. <strong>Retrait forcé</strong> = toucher la base balle en main ; volée attrapée = batteur retiré &amp; coureurs doivent <strong>tag up</strong> ; on peut dépasser la <strong>1re Base</strong> uniquement !</li>
        <li>• <strong>Gestes &amp; Termes :</strong> Profil, swing horizontal &amp; poser la batte ; genoux bas + « mâchoire d'alligator » au sol ; <strong>Double Play</strong> = 2 retraits sur 1 frappe ; <strong>Grand Slam</strong> = 4 points (bases pleines).</li>
      </ul>
    </div>

    <!-- 3. Kickball & Ultimate Frisbee -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🥏</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Classiques US</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Kickball &amp; Ultimate Frisbee</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Kickball :</strong> Règles du diamant de Softball avec ballon roulé frappé au pied (jamais à la tête — sous les épaules ou retraits forcés ; les petits amortis battent une défense reculée !).</li>
        <li>• <strong>Ultimate Frisbee :</strong> Sans contact, auto-arbitré (<strong>Spirit of the Game</strong>) ; <strong>interdit de courir avec le disque</strong> (pied pivot) ; <strong>compte de 10 s</strong> ; turnover immédiat si tombé/sorti/intercepté ; <strong>Revers</strong> plat, <strong>Coup droit (« flick »)</strong> et prise <strong>Pancake</strong>.</li>
      </ul>
    </div>

    <!-- 4. Safety, Teamwork & Game Sense -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Jeu Sûr &amp; Malin</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sécurité, Équipe &amp; Sens du Jeu</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sécurité :</strong> Attendre derrière le filet/banc au Softball ; poser la batte ; utiliser la base orange en 1re ; crier <strong>« J'ai ! »</strong> tôt sur les balles hautes pour éviter les chocs.</li>
        <li>• <strong>Équipe &amp; Maths :</strong> S'écarter (ou utiliser un <strong>Stack Vertical</strong> en Ultimate) ; mener la passe devant le receveur ; couvrir les relais &amp; utiliser un <strong>relayeur (cut-off)</strong>. Moyenne au bâton = 3/10 = <strong>.300</strong>.</li>
      </ul>
    </div>

    <!-- 5. How Sport Works in America -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🇺🇸</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • USA vs Europe</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Comment Fonctionne le Sport en Amérique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Ligues Fermées :</strong> Le <strong>Big Four</strong> (NFL, NBA, MLB, NHL — avec des villes canadiennes !) n'a <strong>ni montée ni relégation</strong>. La <strong>Draft</strong> (le dernier choisit 1er !) et le <strong>Salary Cap</strong> équilibrent la ligue, et les <strong>Playoffs</strong> désignent le champion (Super Bowl, World Series).</li>
        <li>• <strong>Écoles &amp; Universités :</strong> Au lieu des clubs locaux, les jeunes jouent pour leur <strong>Lycée</strong> et l'<strong>Université (NCAA)</strong> (avec <strong>bourses sportives</strong>) — et les franchises pros peuvent même déménager (comme les LA Lakers venus de Minneapolis) !</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    ff01: {
      badge: 'Bases Flag Football',
      prompt: 'Au lieu de plaquer le porteur de balle au sol comme en NFL, comment les défenseurs arrêtent-ils une action en FLAG FOOTBALL ?',
      options: ['Arracher un drapeau à sa ceinture', 'Le pousser doucement sur l\'herbe', 'Attraper la manche de son maillot', 'Dégager le ballon au pied'],
      tip: 'Le Flag Football est strictement sans contact — arracher un drapeau (flag) à la ceinture du porteur stoppe l\'action en sécurité !',
      takeaway: 'au Flag Football, on stoppe le porteur de balle en arrachant un drapeau à sa ceinture sans aucun plaquage'
    },
    ff02: {
      badge: 'Lancer en Spirale',
      prompt: 'Quand on lance un ballon de football américain, quel geste clé permet au ballon de tourner proprement en SPIRALE ?',
      options: ['Doigts sur lacets & rouler bout doigts', 'Tenir le ballon à plat comme un plateau', 'Pousser à deux mains depuis la poitrine', 'Tenir uniquement la pointe avant'],
      tip: 'Doigts sur les lacets + pas du pied opposé + laisser le ballon rouler sur l\'index crée une spirale serrée et aérodynamique !',
      takeaway: 'placer les doigts sur les lacets, avancer le pied opposé et dérouler au bout des doigts produit une belle spirale'
    },
    ff03: {
      badge: 'Marquer un Touchdown',
      prompt: 'En Flag Football (et en NFL), combien de points vaut un TOUCHDOWN lorsqu\'un joueur porte ou attrape le ballon dans la zone d\'en-but adverse ?',
      options: ['6 points', '1 point', '3 points', '10 points'],
      tip: 'Un Touchdown rapporte 6 points — et l\'équipe peut ensuite tenter une transformation à 1 ou 2 points !',
      takeaway: 'un touchdown en Flag Football et en football américain vaut 6 points (plus une tentative de transformation)'
    },
    ff04: {
      badge: 'Réflexe Rapide',
      prompt: 'En Flag Football, chaque action offensive démarre-t-elle par le Centre qui « SNAPPE » le ballon entre ses jambes au Quarterback depuis la ligne de scrimmage ?',
      options: ['Oui — snappé en arrière depuis la ligne', 'Non — botté vers l\'avant au pied'],
      tip: 'Le snap du Centre vers le Quarterback lance officiellement chaque nouvelle tentative (down) !',
      takeaway: 'chaque action de Flag Football démarre par le snap du centre vers le quarterback depuis la ligne de scrimmage'
    },
    ff05: {
      badge: 'Tracés de Passe',
      prompt: 'Observe le schéma des 3 tracés de Flag Football. Quel numéro montre un « SLANT » rapide coupant nettement en diagonale vers le milieu ?',
      options: ['Tracé 1 (coupe diagonale dedans)', 'Tracé 2 (coupe vers la touche)', 'Tracé 3 (sprint droit au fond)', 'Aucun de ces trois tracés'],
      tip: 'Tracé 1 = Slant (diagonale intérieure), Tracé 2 = Out (vers la touche), Tracé 3 = Go / Streak (tout droit en profondeur) !',
      takeaway: 'un tracé Slant coupe en diagonale vers le milieu, un Out casse vers la touche et un Go file droit en profondeur'
    },
    ff06: {
      badge: 'Système des 4 Downs',
      prompt: 'En Flag Football classique, combien de tentatives (« DOWNS ») l\'attaque a-t-elle normalement pour franchir le milieu du terrain (ou marquer) ?',
      options: ['4 downs', '1 seul down', '10 downs', 'Nombre illimité'],
      tip: '4 downs pour atteindre la ligne médiane (nouveau 1st down), puis 4 autres pour marquer — sinon le ballon change de camp !',
      takeaway: 'au Flag Football, l\'attaque dispose généralement de 4 downs pour franchir le milieu, puis 4 autres pour marquer'
    },
    ff07: {
      badge: 'Flag Guarding',
      prompt: 'Qu\'est-ce que le « FLAG GUARDING » en Flag Football — et est-ce autorisé ?',
      options: ['Faute : protéger ses drapeaux main/bras', 'Un geste légal pour écarter les mains', 'Porter deux ceintures en même temps', 'Rester immobile dans son en-but'],
      tip: 'Garde tes mains loin de tes hanches en courant ! Protéger ses drapeaux ou repousser la main d\'un défenseur est une faute de Flag Guarding.',
      takeaway: 'le flag guarding — protéger ses drapeaux avec les mains, les bras ou le ballon — est une faute interdite'
    },
    ff08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons dont la défense peut récupérer le ballon (TURNOVER) en Flag Football.',
      options: ['Intercepter une passe en plein vol', 'Stopper l\'attaque sur ses 4 downs', 'Plaquer le quarterback au sol', 'Cacher le ballon derrière le banc'],
      tip: 'Les interceptions (qu\'on peut même remonter pour un « Pick-6 » !) et stopper l\'attaque au 4e down rendent le ballon à la défense !',
      takeaway: 'en Flag Football, la défense récupère la possession par interception ou en stoppant l\'attaque sur 4 downs'
    },
    ff09: {
      badge: 'Règle de Passe Avant',
      prompt: 'Observe le schéma des tracés. Où le Quarterback DOIT-IL se trouver au moment de lancer une PASSE EN AVANT ?',
      options: ['Derrière la ligne de scrimmage', 'N\'importe où après le milieu', 'Dans la zone d\'en-but adverse', 'Jusqu\'à 5 passes où il veut'],
      tip: 'Une seule passe en avant est permise par down, et les pieds du passeur doivent rester derrière la ligne de scrimmage au lancer !',
      takeaway: 'une seule passe en avant est autorisée par down, et elle doit être lancée depuis l\'arrière de la ligne de scrimmage'
    },
    ff10: {
      badge: 'Tactiques Défensives',
      prompt: 'Quelle est la différence entre défense INDIVIDUELLE (Man-to-Man) et défense de ZONE en Flag Football ?',
      options: ['Indiv. = 1 joueur ; Zone = 1 espace', 'Indiv. = 1 défenseur ; Zone = 15', 'Les deux foncent sur le QB toujours', 'La zone interdit les interceptions'],
      tip: 'En Zone, les défenseurs gardent les yeux sur le Quarterback pour couper les passes ; en Individuelle, chacun suit son receveur !',
      takeaway: 'en défense individuelle on suit un receveur précis, tandis qu\'en zone on protège un secteur du terrain'
    },
    ff11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Flag Football est FAUSSE ?',
      options: ['Le Flag Football ne sera PAS aux JO 2028', 'Le Flag Football débute aux JO de LA 2028 !', 'Le Tracé 3 (Go) file tout droit au fond', 'En EPS, le rusher attend un compte ou 7 yards'],
      tip: 'Grande nouvelle : le Flag Football (5c5 masculin et féminin) fait ses débuts olympiques officiels à Los Angeles 2028 !',
      takeaway: 'le Flag Football fera ses débuts officiels aux Jeux Olympiques de Los Angeles 2028'
    },
    ff12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de Flag Football est FAUSSE ?',
      options: ['On peut repousser au bras & plonger en-but', 'Plonger, bloquer ou repousser est interdit', 'Chaque action démarre d\'un snap à la ligne', 'Arracher un flag stoppe le porteur sur place'],
      tip: 'Zéro bras tendu (« stiff-arm »), zéro blocage contact et zéro plongeon ! Le sans-contact garde le Flag Football rapide et sûr.',
      takeaway: 'repousser un défenseur, plonger et bloquer avec contact sont interdits au Flag Football pour la sécurité'
    },
    sb01: {
      badge: 'Le Diamant',
      prompt: 'Observe le diamant de Softball. Après avoir frappé une balle bonne depuis le Marbre (H), vers quelle base numérotée DOIS-TU courir en PREMIER ?',
      options: ['Base 1 (Première Base)', 'Base 2 (Deuxième Base)', 'Base 3 (Troisième Base)', 'Le cercle du lanceur'],
      tip: 'Cours toujours dans le sens ANTI-HORAIRE : Marbre (H) → 1re Base (1) → 2e Base (2) → 3e Base (3) → Marbre (H) pour marquer un point !',
      takeaway: 'au Softball et au Baseball, on parcourt les bases dans le sens anti-horaire : Marbre → 1re → 2e → 3e → Marbre'
    },
    sb02: {
      badge: 'Lancer au Softball',
      prompt: 'Quelle est la plus grande différence visuelle entre le lancer d\'un lanceur de SOFTBALL et celui d\'un lanceur de BASEBALL ?',
      options: ['Au Softball on lance par-dessous', 'Au Softball on frappe au pied', 'Au Baseball on roule au sol', 'Il n\'y a pas de lanceur Softball'],
      tip: 'Au Softball, la balle (plus grosse) est toujours lancée par-dessous (moulinet ou cloche) depuis un cercle plat, contre par-dessus au Baseball !',
      takeaway: 'au softball on lance toujours la balle par-dessous, alors qu\'au baseball on lance par-dessus l\'épaule'
    },
    sb03: {
      badge: 'Règle des 3 Retraits',
      prompt: 'Dans une manche classique de Softball, combien de RETRAITS (outs) la défense doit-elle réussir avant que les deux équipes inversent les rôles ?',
      options: ['3 retraits', '1 retrait', '6 retraits', '10 retraits'],
      tip: '3 prises (strikes) = 1 retrait pour le batteur, et 3 retraits mettent fin à la demi-manche pour passer à la batte !',
      takeaway: 'au Softball, 3 retraits terminent la demi-manche et les équipes échangent défense et attaque'
    },
    sb04: {
      badge: 'Réflexe Rapide',
      prompt: 'Quand tu frappes une bonne balle au Softball et fonces vers la 1re Base, dois-tu POSER/LÂCHER la batte proprement plutôt que la jeter derrière toi ?',
      options: ['Oui — poser/lâcher la batte en sécurité', 'Non — lancer la batte le plus loin possible'],
      tip: 'Jeter la batte est le risque N° 1 près du marbre — lâche-la doucement à côté du marbre en démarrant ta course !',
      takeaway: 'après avoir frappé au Softball, il faut toujours déposer la batte près du marbre et ne jamais la jeter'
    },
    sb05: {
      badge: 'Retrait Forcé vs Tag',
      prompt: 'Au Softball, tu frappes au sol et sprintes vers la 1re Base (Base 1). Le défenseur attrape la balle et pose juste le pied sur la base AVANT toi — sans te toucher ! Es-tu retiré ?',
      options: ['Oui — c\'est un retrait forcé', 'Non — il doit toucher ton casque', 'Seulement en 9e manche', 'Non — tu gagnes une base gratuite'],
      tip: 'C\'est un retrait forcé (force out) ! Dès qu\'un coureur est obligé d\'avancer (comme vers la 1re Base), il suffit de toucher la base avec la balle en main.',
      takeaway: 'sur un jeu forcé, le défenseur n\'a qu\'à tenir la balle et toucher la base avant le coureur, sans avoir à le toucher'
    },
    sb06: {
      badge: 'Défendre au Sol',
      prompt: 'Quelle est la technique la plus sûre et propre pour bloquer une balle roulante rapide au Softball ?',
      options: ['Corps derrière, bas, gant au sol', 'Tendre une main jambes raides', 'Tourner le dos pour la freiner', 'La taper du pied vers la 1re Base'],
      tip: 'Place ton corps derrière la balle, genoux fléchis, gant collé à l\'herbe et ferme l\'autre main dessus (« mâchoire d\'alligator ») !',
      takeaway: 'on bloque une balle au sol en plaçant le corps derrière, genoux bas, gant au sol et main libre en sécurité par-dessus'
    },
    sb07: {
      badge: 'Balle Attrappée de Volée',
      prompt: 'Tu frappes une balle haute (fly ball) et un défenseur l\'attrape AVANT qu\'elle touche le sol. Que se passe-t-il pour toi — et pour ton coéquipier en 2e Base ?',
      options: ['Retiré ; l\'autre retouche sa base', 'Tu marques direct un home run', 'Vous êtes tous deux saufs marbre', 'La manche s\'arrête à 0 retrait'],
      tip: 'Une balle attrapée de volée élimine le batteur aussitôt, et tout coureur déjà sur base doit « tag up » (retoucher sa base après l\'attrapé) avant de repartir !',
      takeaway: 'si une balle haute est attrapée de volée, le batteur est retiré et les coureurs doivent retoucher leur base avant d\'avancer'
    },
    sb08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères techniques clés pour une belle frappe de BATTE au Softball.',
      options: ['Profil face au lanceur, mains arrière, yeux balle', 'Avancer le pied, pivoter hanches & frapper à plat', 'Fermer les yeux et frapper droit vers ses pieds', 'Se placer face au receveur derrière soi'],
      tip: 'Posture de profil, yeux sur la balle, rotation des hanches (« écraser l\'insecte » du pied arrière) et swing horizontal donnent des frappes tendues !',
      takeaway: 'une bonne frappe de softball unit posture de profil, yeux sur la balle, rotation des hanches et swing horizontal'
    },
    sb09: {
      badge: 'Dépasser la 1re Base',
      prompt: 'Tu sprintes à fond, touches la 1re Base (Base 1) à temps et continues 2 mètres au-delà en zone faute. Peut-on t\'éliminer pendant que tu ralentis ?',
      options: ['Non — on peut dépasser la 1re Base', 'Oui — arrêt net obligatoire partout', 'On peut aussi dépasser 2e et 3e Base', 'Seulement en glissant tête première'],
      tip: 'La 1re Base est la SEULE base qu\'on peut dépasser à plein sprint sans risque d\'être touché — tant qu\'on ne tourne pas vers la 2e Base !',
      takeaway: 'la 1re Base est la seule base qu\'un coureur peut dépasser à pleine vitesse sans risque d\'être éliminé'
    },
    sb10: {
      badge: 'Double Jeu !',
      prompt: 'Il y a un coureur en 1re Base (Base 1) avec 0 retrait. Le batteur frappe au sol : relais en 2e Base (Base 2) pour le 1er retrait, puis en 1re Base (Base 1) pour le 2e ! Comment appelle-t-on cette action ?',
      options: ['Un Double Play (double jeu)', 'Un Grand Slam (grand chelem)', 'Un Strikeout (retrait sur prises)', 'Un Walk (but sur balles)'],
      tip: 'Un Double Play réussit DEUX retraits sur une seule frappe — l\'une des actions défensives les plus spectaculaires du Softball et Baseball !',
      takeaway: 'réussir deux retraits sur une seule balle frappée (ex. relais en 2e puis en 1re base) s\'appelle un Double Play'
    },
    sb11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle sur les balles FAUTES (foul balls) au Softball est FAUSSE ?',
      options: ['Une balle faute à 2 prises élimine auto', 'Les fautes valent prise 1 et 2, pas la 3e', 'Une balle qui touche la ligne est BONNE', 'Une balle faute attrapée de volée élimine'],
      tip: 'À 2 prises, frapper en zone faute te garde en vie — sauf si un défenseur attrape ta balle faute de volée !',
      takeaway: 'les balles fautes comptent comme 1re et 2e prises, mais n\'éliminent pas à la 3e sauf si elles sont attrapées de volée'
    },
    sb12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de Softball est FAUSSE ?',
      options: ['Un « Grand Slam » rapporte 2 points', 'Un « Grand Slam » bases pleines vaut 4 pts', '4 « balles » hors zone offrent la 1re Base', 'Un coureur ne peut pas doubler son coéquipier'],
      tip: 'Bases pleines (3 coureurs) + le batteur = 4 points marqués d\'un seul coup sur un Grand Slam !',
      takeaway: 'un Grand Slam est un home run avec les trois bases pleines, qui rapporte 4 points d\'un coup'
    },
    ku01: {
      badge: 'Bases du Kickball',
      prompt: 'Le KICKBALL (grand classique des cours d\'école US !) marie les règles du diamant de Softball au tir du pied. Comment le lanceur doit-il envoyer le ballon ?',
      options: ['Le faire rouler doucement au sol', 'Le lancer par-dessus à la tête', 'Le lâcher du haut d\'une échelle', 'Le dégager haut dans le ciel'],
      tip: 'Un ballon qui roule proprement sur le marbre donne à chacun une chance juste et amusante de frapper !',
      takeaway: 'au Kickball, le lanceur fait rouler un gros ballon en caoutchouc doucement au sol sur le marbre'
    },
    ku02: {
      badge: 'Règle N° 1 Ultimate',
      prompt: 'En ULTIMATE FRISBEE, une fois le disque attrapé, qu\'est-il STRICTEMENT INTERDIT de faire ?',
      options: ['Courir avec le disque', 'Passer à un coéquipier', 'Attraper à deux mains', 'Marquer dans l\'en-but'],
      tip: 'Comme au Netball ou après l\'arrêt du dribble au Basket, tu dois t\'arrêter et garder un pied pivot au sol pour passer — interdit de courir avec le Frisbee !',
      takeaway: 'en Ultimate Frisbee, il est interdit de courir avec le disque : il faut s\'arrêter et utiliser un pied pivot'
    },
    ku03: {
      badge: 'Lancer Revers',
      prompt: 'Sur une passe classique en REVERS (backhand) en Ultimate Frisbee, qu\'est-ce qui fait planer le disque bien droit au lieu de monter en cloche ?',
      options: ['Garder disque plat & fouetter poignet', 'Pointer le bord avant vers le ciel', 'Pousser raide comme un poids', 'Fermer les yeux en tournant'],
      tip: 'Garde le disque bien à plat, enroule le poignet, avance la jambe et claque le poignet — la rotation crée la stabilité gyroscopique !',
      takeaway: 'garder le Frisbee à plat et fouetter le poignet crée la rotation nécessaire à une passe revers droite'
    },
    ku04: {
      badge: 'Réflexe Rapide',
      prompt: 'En Kickball d\'EPS, est-il strictement interdit de viser la TÊTE d\'un coureur avec le ballon ?',
      options: ['Oui — sous les épaules uniquement', 'Non — viser la tête vaut 2 retraits'],
      tip: 'Sécurité avant tout : ne vise jamais la tête — touche uniquement sous les épaules ou utilise les retraits forcés et tags propres !',
      takeaway: 'viser la tête d\'un coureur est strictement interdit au Kickball ; on utilise retraits forcés, tags ou touches sous les épaules'
    },
    ku05: {
      badge: 'Changement de Possession',
      prompt: 'En Ultimate Frisbee, que se passe-t-il IMMÉDIATEMENT si une passe touche le sol, sort des limites ou est interceptée ?',
      options: ['Perte immédiate (turnover)', 'L\'attaque a 3 essais de plus', 'Le jeu s\'arrête 2 minutes', 'La défense renvoie le disque'],
      tip: 'Un turnover immédiat signifie que la possession change sur place : l\'autre équipe ramasse le disque là où il est tombé et attaque l\'en-but opposé !',
      takeaway: 'en Ultimate Frisbee, toute passe tombée, sortie ou interceptée entraîne un turnover immédiat sur place'
    },
    ku06: {
      badge: 'Le Compte (Stall)',
      prompt: 'En Ultimate Frisbee, combien de secondes le porteur a-t-il pour passer le disque dès qu\'un défenseur le marque de près (« Compté 1... 2... ») ?',
      options: ['10 secondes', '2 secondes', '60 secondes', 'Temps illimité'],
      tip: 'Si le défenseur atteint « 10 » avant la passe, c\'est un turnover immédiat — ce qui rend l\'Ultimate ultra-dynamique !',
      takeaway: 'en Ultimate Frisbee, le porteur dispose d\'un compte de 10 secondes pour passer sous peine de turnover'
    },
    ku07: {
      badge: 'Prise Pancake',
      prompt: 'Quelle est la technique la plus fiable pour attraper un Frisbee à hauteur de poitrine sans qu\'il rebondisse sur les doigts ?',
      options: ['La prise « Alligator / Pancake »', 'Le toucher d\'un seul doigt', 'Le laisser rebondir au ventre', 'Le bloquer entre les coudes'],
      tip: 'Pour la prise Alligator / Pancake, claque tes deux paumes à plat (une au-dessus, une en dessous du disque) pour bloquer net la rotation !',
      takeaway: 'la prise « pancake / alligator » à deux mains (une dessus, une dessous) est la plus sûre pour attraper un Frisbee'
    },
    ku08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles que le KICKBALL partage directement avec le SOFTBALL.',
      options: ['3 retraits inversent attaque et défense', '4 bases en sens anti-horaire & retraits forcés', 'Les deux utilisent une batte en bois', 'Les deux interdisent de courir aux bases'],
      tip: 'Le Kickball reprend exactement la logique du diamant de Softball (3 retraits, retraits forcés, volées attrapées) — juste avec le pied !',
      takeaway: 'le Kickball partage avec le Softball le diamant, la course anti-horaire, les retraits forcés et les manches à 3 retraits'
    },
    ku09: {
      badge: 'Le Coup Droit (« Flick »)',
      prompt: 'En Ultimate, quand le défenseur bloque ton revers, on utilise un COUP DROIT (« flick ») côté ouvert. Comment tenir le disque ?',
      options: ['2 doigts sous bord & coup poignet', 'À l\'envers derrière son dos', 'À deux mains au-dessus tête', 'En équilibre sur les phalanges'],
      tip: 'Glisse index et majeur (signe « V ») sous le bord, pouce dessus, coude près de la hanche et claque le poignet pour ouvrir les deux côtés !',
      takeaway: 'un coup droit (« flick ») au Frisbee place deux doigts sous le rebord avec un claquement vif du poignet'
    },
    ku10: {
      badge: 'Stratégie Kickball',
      prompt: 'Au Kickball, la défense recule très LOIN au champ extérieur en attendant un énorme tir. Quel coup malin peut la piéger facilement ?',
      options: ['Un petit amorti dans le champ libre', 'Tirer droit sur le plus loin défenseur', 'Frapper en arrière hors limites', 'Refuser de courir après le tir'],
      tip: 'Comme un « bunt » au Softball ou un amorti au Badminton, toucher doucement le ballon dans l\'espace vide bat une défense trop reculée !',
      takeaway: 'un petit amorti (« bunt ») dans l\'espace intérieur libre au Kickball piège une défense placée trop loin'
    },
    ku11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle d\'Ultimate Frisbee est FAUSSE ?',
      options: ['On peut arracher le disque des mains', 'Sans contact : interdit d\'arracher disque', 'Chaque point débute par un « Pull » long', 'Auto-arbitrage selon « Spirit of the Game »'],
      tip: 'Tu peux contrer ou intercepter un disque EN L\'AIR — mais le frapper ou l\'arracher des mains du porteur est une faute (« strip ») !',
      takeaway: 'en Ultimate Frisbee, on peut bloquer un disque en vol mais jamais l\'arracher des mains d\'un joueur'
    },
    ku12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de Kickball est FAUSSE ?',
      options: ['On a le droit de frapper à la main', 'On frappe la balle roulée au pied/jambe', 'Un ballon attrapé de volée élimine', 'Il faut toucher les 4 bases dans l\'ordre'],
      tip: 'Le Kickball se joue strictement au pied ou à la jambe — pour frapper avec les mains, c\'est le Softball !',
      takeaway: 'au Kickball, la balle roulée se frappe au pied ou à la jambe, et un attrapé de volée élimine le botteur'
    },
    st01: {
      badge: 'Sécurité Softball #1',
      prompt: 'En attendant ton tour à la batte au Softball, où DOIS-TU rester pour éviter un coup de batte ou une balle faute ?',
      options: ['Derrière le filet ou banc sécurisé', 'Debout à 1 m derrière le batteur', 'Assis juste à côté de la 1re Base', 'Juste derrière le lanceur'],
      tip: 'Seuls le batteur actif (et le receveur) restent près du marbre — tout le reste attend en sécurité derrière la zone protégée !',
      takeaway: 'les batteurs en attente au Softball doivent rester loin derrière la zone ou le filet de sécurité'
    },
    st02: {
      badge: 'Éviter les Chocs',
      prompt: 'Une balle haute monte entre deux défenseurs au Softball ou Kickball. Quel réflexe simple évite une collision frontale ?',
      options: ['Crier « J\'AI ! » tôt, l\'autre couvre', 'Rester muets et plonger ensemble', 'Regarder droit vers ses chaussures', 'S\'enfuir tous deux loin du ballon'],
      tip: 'Crier fort et tôt (« J\'AI ! » / « MINE ! ») permet à un joueur d\'attraper calmement pendant que son partenaire assure derrière !',
      takeaway: 'crier fort et tôt (« J\'ai ! » / « Mine ! ») sur une balle haute évite les collisions entre défenseurs'
    },
    st03: {
      badge: 'Règle d\'Espacement',
      prompt: 'En Flag Football COMME en Ultimate Frisbee, que se passe-t-il si les 4 attaquants courent tous au même endroit ?',
      options: ['Un seul défenseur bloque tout le monde', 'Ton équipe marque 4× plus de points', 'La défense doit quitter le terrain', 'Les passes deviennent 10× plus faciles'],
      tip: 'Si tout le monde se regroupe, un seul défenseur couvre tout le groupe ! Écarte-toi pour étirer la défense et ouvrir des couloirs de passe.',
      takeaway: 's\'écarter sur le terrain en Flag Football et en Ultimate étire la défense et ouvre les lignes de passe'
    },
    st04: {
      badge: 'Réflexe Rapide',
      prompt: 'En courant près d\'un défenseur qui reçoit la balle sur la 1re Base au Softball, dois-tu utiliser la base orange de sécurité (si présente) et éviter le choc ?',
      options: ['Oui ; éviter le choc & base de sécurité', 'Non ; foncer dans le joueur de 1re Base'],
      tip: 'La double base (blanche pour le défenseur, orange extérieure pour le coureur) a été créée exprès pour éviter les chocs en 1re Base !',
      takeaway: 'éviter les collisions et utiliser la base orange de sécurité en 1re Base rend la course plus sûre'
    },
    st05: {
      badge: 'Couvrir les Relais',
      prompt: 'Au Softball ou Kickball, un relais vers la 1re Base (Base 1) passe au-dessus du défenseur ! Quel coéquipier doit déjà courir derrière la 1re Base en COUVERTURE ?',
      options: ['Le champ droit (Right Fielder)', 'Le champ gauche (Left Fielder)', 'Le batteur actif', 'Personne — la laisser rouler'],
      tip: 'Un bon défenseur bouge à chaque action : le champ droit couvre la 1re Base, empêchant la balle de rouler à l\'infini et d\'offrir des bases gratuites !',
      takeaway: 'couvrir les relais (comme le champ droit derrière la 1re base) empêche un mauvais lancer d\'offrir des bases gratuites'
    },
    st06: {
      badge: 'Mener le Receveur',
      prompt: 'En Flag Football et en Ultimate Frisbee, quand un partenaire sprinte dans un espace libre, OÙ dois-tu viser ta passe ?',
      options: ['Légèrement devant dans sa course', 'Deux mètres derrière ses talons', 'Tout droit dans l\'herbe', 'Direct sur le défenseur proche'],
      tip: 'Lancer légèrement devant un receveur en mouvement (« mener » la passe) lui permet d\'attraper en pleine course sans ralentir !',
      takeaway: 'lancer légèrement devant un receveur en mouvement lui permet d\'attraper la passe sans casser sa course'
    },
    st07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bons réflexes de sécurité communs aux QUATRE Sports US (Flag Football, Softball, Kickball, Ultimate).',
      options: ['Garder tête haute & communiquer pour éviter chocs', 'Respecter le sans-contact (flags, batte, pas tête)', 'Courir lacets défaits sur l\'herbe mouillée', 'Balancer une batte au milieu du banc'],
      tip: 'Tête haute, communication claire et respect du sans-contact gardent chaque séance de Sports US sûre et intense !',
      takeaway: 'garder la tête haute, communiquer et respecter les règles sans contact prévient les blessures dans tous les Sports US'
    },
    st08: {
      badge: 'Relais Intermédiaire',
      prompt: 'Au Softball, un batteur frappe très loin au champ extérieur. Pourquoi lancer à un joueur de champ intérieur (« cut-off ») plutôt que tenter un tir fou de 80 m au marbre ?',
      options: ['2 lancers nets arrivent plus vite', 'Interdit de lancer plus de 5 m', 'Pour ralentir volontairement jeu', 'Pour laisser tous marquer'],
      tip: 'Deux lancers tendus et précis via un relayeur arrivent plus vite qu\'un tir imprécis de 80 m et permettent de choisir la bonne base !',
      takeaway: 'utiliser un relayeur (« cut-off ») au Softball ramène la balle plus vite et plus précisément qu\'un long tir risqué'
    },
    st09: {
      badge: 'Tactique « Stack » Ultimate',
      prompt: 'En Ultimate Frisbee, pourquoi les attaquants s\'alignent-ils souvent au milieu en « STACK VERTICAL » avant de couper à tour de rôle vers les côtés ?',
      options: ['Libère les deux couloirs latéraux', 'Pour rester collés tout le match', 'Pour cacher le disque à l\'arbitre', 'Pour gêner son propre lanceur'],
      tip: 'S\'aligner en colonne centrale libère toute la gauche et la droite — chacun peut alors sprinter dans un grand espace libre sans gêner les autres !',
      takeaway: 'le « stack vertical » en Ultimate dégage les côtés pour que les receveurs coupent un par un dans l\'espace libre'
    },
    st10: {
      badge: 'Maths du Softball !',
      prompt: 'Au Baseball et Softball, la MOYENNE AU BÂTON (Batting Average) = Coups sûrs ÷ Présences. Si tu réussis 3 coups sûrs sur 10, quelle est ta moyenne (Maths) ?',
      options: ['.300 (30 %)', '.030 (3 %)', '3.000 (300 %)', '.750 (75 %)'],
      tip: '3 ÷ 10 = 0,300 ! Fun fact : frapper une balle à 150 km/h est si dur que réussir 3 fois sur 10 (.300) fait de toi une star en MLB !',
      takeaway: 'la moyenne au bâton vaut Coups sûrs ÷ Présences : 3 sur 10 donne .300 (30 %), un niveau d\'élite en baseball'
    },
    st11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation tactique sur les Sports US est FAUSSE ?',
      options: ['Tous les receveurs courent au même point', 'Mixer tracés courts & longs étire défense', 'Couvrir les relais évite bases gratuites', 'En Ultimate, passes courtes battent risques'],
      tip: 'Courir tous au même endroit facilite la vie à la défense ! Varie tracés courts (Slant/Out) et longs (Go) pour étirer les défenseurs.',
      takeaway: 'varier les tracés courts et profonds étire la défense en Flag Football, alors que se regrouper l\'aide'
    },
    st12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation de sécurité au Softball est FAUSSE ?',
      options: ['S\'échauffer à la batte au milieu du banc', 'Seul le batteur actif manie sa batte libre', 'Poser la batte protège receveur & équipe', 'Crier « J\'ai ! » évite les chocs en vol'],
      tip: 'Ne balance jamais une batte près des camarades qui attendent — les battes restent posées hors de la zone de frappe surveillée !',
      takeaway: 'ne jamais balancer une batte près des coéquipiers ; la batte ne se manie que dans une zone de frappe dégagée'
    },
    us01: {
      badge: 'Le « Big Four »',
      prompt: 'Quelles sont les célèbres « BIG FOUR », les quatre grandes ligues professionnelles d\'Amérique du Nord (USA & Canada) ?',
      options: ['NFL, NBA, MLB & NHL', 'Premier League, Liga & Serie A', 'Wimbledon, Roland-Garros, US, Aus', 'Tour de France, Giro & Vuelta'],
      tip: 'NFL (football américain), NBA (basket), MLB (baseball) et NHL (hockey sur glace) forment le « Big Four » — avec MLS, WNBA et NWSL en plein essor !',
      takeaway: 'les quatre grandes ligues pro nord-américaines (« Big Four ») sont la NFL, la NBA, la MLB et la NHL'
    },
    us02: {
      badge: 'École vs Club',
      prompt: 'En Suisse et en Europe, les jeunes jouent surtout en CLUBS LOCAUX. Où la plupart des ados américains pratiquent-ils leur sport de compétition ?',
      options: ['Équipes de lycée & fac (NCAA)', 'En ligues pros dès 12 ans', 'Seulement aux Jeux Olympiques', 'Les écoles US n\'ont pas de sport'],
      tip: 'Aux USA, les matchs de High School du vendredi soir et les stades universitaires NCAA remplissent jusqu\'à 100 000 places !',
      takeaway: 'contrairement aux clubs locaux européens, le sport jeune aux USA s\'organise surtout autour des lycées et universités (NCAA)'
    },
    us03: {
      badge: 'Grandes Finales',
      prompt: 'Comment s\'appelle la célèbre finale annuelle de la NFL (football américain), regardée par plus de 100 millions de personnes chaque février ?',
      options: ['Le Super Bowl', 'Les World Series', 'La Coupe Stanley', 'La Ligue des Champions'],
      tip: 'Le Super Bowl est la finale unique de la NFL (avec son célèbre concert de mi-temps !), tandis que la finale de MLB s\'appelle les World Series.',
      takeaway: 'le Super Bowl est la grande finale de la NFL, tandis que les World Series couronnent le champion de MLB'
    },
    us04: {
      badge: 'Réflexe Rapide',
      prompt: 'Observe les 2 schémas de ligues. Le Panneau 2 (une ligue fermée SANS montée ni descente entre divisions) représente-t-il les grandes ligues US ?',
      options: ['Oui — Panneau 2 = ligue fermée US', 'Non — les derniers descendent chaque an'],
      tip: 'Panneau 1 = pyramide ouverte européenne (montée & relégation) ; Panneau 2 = système fermé américain de franchises (sans relégation) !',
      takeaway: 'les grandes ligues américaines fonctionnent en système fermé sans montée ni relégation, contrairement à la pyramide européenne'
    },
    us05: {
      badge: 'Le Système de la Draft',
      prompt: 'Comme les ligues US ne relèguent pas le dernier du classement, comment la DRAFT aide-t-elle les équipes en difficulté à redevenir compétitives ?',
      options: ['Le dernier choisit les recrues 1er', 'Le champion prend tous les jeunes', 'Le dernier est supprimé à vie', 'On tire les équipes aux dés'],
      tip: 'Offrir le 1er choix de Draft (ou les meilleures chances à la loterie) à la dernière équipe favorise l\'équilibre — tout le monde peut rebâtir !',
      takeaway: 'avec la Draft américaine, les équipes les moins bien classées choisissent en premier parmi les jeunes talents'
    },
    us06: {
      badge: 'Playoffs vs Classement',
      prompt: 'En football européen (ex. Premier League), finir 1er du championnat donne le titre. Comment la NBA, NFL, MLB et NHL désignent-elles leur champion ?',
      options: ['Tournoi final appelé PLAYOFFS', 'L\'équipe au plus beau stade', 'Le 1er but marqué de la saison', 'Un tirage à pile ou face'],
      tip: 'La saison régulière sert à se qualifier — ensuite, les Playoffs à élimination directe créent un suspense électrique jusqu\'au titre !',
      takeaway: 'les ligues pros américaines couronnent leur champion via un tournoi final de Playoffs plutôt que sur le seul classement'
    },
    us07: {
      badge: 'Plafond Salarial',
      prompt: 'Pourquoi des ligues comme la NFL, la NBA et la NHL imposent-elles un « SALARY CAP » (plafond salarial strict par équipe) ?',
      options: ['Empêche les riches d\'acheter tout', 'Oblige les joueurs à jouer gratis', 'Interdit d\'embaucher des coachs', 'Met les billets à 1 million $'],
      tip: 'Avec la Draft, le plafond salarial permet à de petites villes (Green Bay, Oklahoma City) de rivaliser avec New York ou Los Angeles !',
      takeaway: 'un plafond salarial limite la masse salariale totale pour éviter que les clubs les plus riches n\'achètent toutes les stars'
    },
    us08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX grandes différences entre la culture sportive américaine et le football européen.',
      options: ['Ligues fermées (sans relégation) + Draft/Playoffs', 'Immense sport scolaire & universitaire (NCAA)', 'Les équipes US ne portent pas de maillot', 'Il n\'y a aucun spectateur dans les stades'],
      tip: 'Ligues fermées + Draft/Playoffs + sport universitaire géant (comme la March Madness NCAA !) donnent au sport US son identité unique !',
      takeaway: 'le sport américain se distingue par ses ligues fermées (Draft et Playoffs) et son immense système scolaire et universitaire NCAA'
    },
    us09: {
      badge: 'Bourses Sportives',
      prompt: 'Pourquoi des milliers de jeunes athlètes européens (y compris suisses !) rêvent-ils de rejoindre une université NCAA aux États-Unis ?',
      options: ['Bourse sportive + diplôme & haut niv.', 'Les athlètes ne vont jamais en cours', 'Tous gagnent une médaille olympique', 'La fac est gratuite pour tous aux USA'],
      tip: 'Les universités américaines coûtent cher : les bourses sportives NCAA aident à financer les études tout en s\'entraînant dans des conditions pro !',
      takeaway: 'les universités américaines peuvent accorder des bourses sportives pour financer un diplôme tout en s\'entraînant à haut niveau'
    },
    us10: {
      badge: 'Villes qui Changent !',
      prompt: 'Chose quasi inimaginable en football européen, une franchise US peut DÉMÉNAGER de ville ! Quelle célèbre équipe NBA vient de Minneapolis (« pays des 10 000 lacs ») avant de partir en Californie ?',
      options: ['Les Los Angeles Lakers', 'Les Boston Celtics', 'Les Chicago Bulls', 'Les New York Knicks'],
      tip: 'Les LA Lakers ont gardé leur nom de Minneapolis (les lacs !) même si Los Angeles a peu de lacs — tout comme le Utah Jazz venu de La Nouvelle-Orléans !',
      takeaway: 'les franchises américaines peuvent déménager de ville : les Los Angeles Lakers ont ainsi gardé leur nom issu de Minneapolis'
    },
    us11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'organisation du sport en Amérique est FAUSSE ?',
      options: ['Finir dernier en NFL/NBA fait descendre', 'Les ligues US sont fermées sans relégation', 'La NCAA organise de grands tournois facs', 'Draft et Salary Cap équilibrent la ligue'],
      tip: 'Aucune relégation ! Finir dernier en NFL ou NBA te garde dans l\'élite — et t\'offre même un très haut choix à la Draft !',
      takeaway: 'les équipes NFL et NBA ne sont jamais reléguées en finissant dernières ; elles obtiennent plutôt les premiers choix de Draft'
    },
    us12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les ligues nord-américaines est FAUSSE ?',
      options: ['Seules des villes des USA jouent en NBA/NHL', 'Des villes canadiennes jouent en NBA/MLB/NHL', 'La finale de MLB s\'appelle les World Series', 'Softball et Flag Football sont aux JO LA 2028'],
      tip: 'Le Canada fait pleinement partie des ligues nord-américaines : Toronto a les Raptors (NBA), les Blue Jays (MLB) et les Maple Leafs (NHL) !',
      takeaway: 'des franchises canadiennes jouent en NBA, MLB et NHL aux côtés des équipes américaines, et Softball comme Flag Football sont aux JO 2028'
    }
  }
};
