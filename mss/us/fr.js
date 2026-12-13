// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: US Games — mss/us-games/fr.js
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
    heroDesc: "60 questions d'EPS sur le Flag Football, le Softball, le Kickball, l'Ultimate et le sport aux États-Unis. Termine les DEUX manches pour débloquer ta Fiche Capture d'Écran pour itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Sports Nord-Américains ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Sports Nord-Américains →',
    refCalloutSub: "L'essentiel des 5 axes (Flag Football, Softball, Kickball/Ultimate, sécurité et système sportif américain).",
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
    diaryHeader: "🏈 Sports Nord-Américains — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Géographie/Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La moyenne au bâton (3/10 = 0,300) se relie aux Maths, la rotation du frisbee et de la spirale aux Sciences, et les ligues fermées US vs pyramides européennes à la Géographie...",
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
    softball: '2. Softball — Frappe, Défense & Course (12)',
    kickball_ultimate: '3. Kickball & Ultimate Frisbee (12)',
    safety_tactics: '4. Sécurité, Collectif & Sens du Jeu (12)',
    us_sport_culture: '5. Comment Fonctionne le Sport aux USA (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🏈', title: "Chasseur d'Espaces", prompt: "Observe le match de Flag Football ou d'Ultimate pendant 20 secondes : repère UN receveur qui crée un espace libre au lieu de se regrouper avec ses coéquipiers !" },
    { emoji: '🥎', title: 'Vigilance Softball', prompt: "Observe le terrain de Softball ou Kickball pendant 20 secondes : vérifie que les attaquants attendent en zone sûre et que les défenseurs fléchissent les genoux !" },
    { emoji: '🥏', title: 'Pivot & Prise Sandwich', prompt: "Regarde un échange d'Ultimate Frisbee pendant 20 secondes : observe une belle prise « sandwich » à deux mains et un pied de pivot bien stable !" },
    { emoji: '🏟️', title: 'Débat USA vs Europe', prompt: "Réfléchis 20 secondes : préfères-tu la pyramide européenne (montée/relégation) ou le système fermé américain (Draft et Playoffs) ?" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Flag Football — Skills, Downs & Tactics -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏈</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Sport Olympique LA 2028 !</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Flag Football — Technique &amp; Tactique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Règles Clés :</strong> Sans contact — arracher un flag proprement (pas de plaquage, plongeon ni <strong>flag guarding</strong>). Snap sur la ligne d'engagement ; <strong>4 downs</strong> pour atteindre le milieu / marquer ; <strong>Touchdown = 6 pts</strong> ; 1 passe avant par down depuis l'arrière de la ligne.</li>
        <li>• <strong>Gestes &amp; Tracés :</strong> Spirale = doigts sur les lacets + lâcher par l'index. Tracés : <strong>Slant</strong> (diagonale intérieure), <strong>Out</strong> (vers la touche), <strong>Go</strong> (profondeur). Défense : <strong>Individuelle</strong> vs <strong>Zone</strong>.</li>
      </ul>
    </div>

    <!-- 2. Softball — Batting, Fielding & Base-Running -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🥎</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Bases du Diamant</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Softball — Frappe, Défense &amp; Course</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Règles Clés :</strong> Lancer toujours <strong>par en dessous</strong> ; course <strong>anti-horaire</strong> (Marbre → 1re → 2e → 3e → Marbre) ; <strong>3 retraits</strong> inversent les équipes. <strong>Retrait forcé</strong> = pied sur la base balle en main ; balle attrapée de volée = frappeur éliminé &amp; <strong>tag up</strong> ; on peut <strong>dépasser la 1re base</strong> uniquement !</li>
        <li>• <strong>Gestes &amp; Termes :</strong> Frappe horizontale de profil + lâcher la batte proprement ; genoux bas + « mâchoire de crocodile » au sol ; <strong>Double Play</strong> = 2 retraits en 1 action ; <strong>Grand Chelem</strong> = 4 points.</li>
      </ul>
    </div>

    <!-- 3. Kickball & Ultimate Frisbee -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🥏</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Cour &amp; Disque</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Kickball &amp; Ultimate Frisbee</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Kickball :</strong> Règles du diamant de Softball avec ballon roulé au sol et frappé au pied (jamais viser la tête — sous les épaules ou retraits forcés ; amorti « bunt » contre défense reculée !).</li>
        <li>• <strong>Ultimate Frisbee :</strong> Sans contact, auto-arbitré (<strong>Esprit du Jeu</strong>) ; <strong>interdit de courir disque en main</strong> (pied de pivot) ; <strong>compte de 10 s</strong> ; turnover immédiat si tombé/sorti/intercepté ; <strong>Revers</strong> à plat, <strong>Coup droit (« flick »)</strong> et prise <strong>Sandwich</strong>.</li>
      </ul>
    </div>

    <!-- 4. Safety, Teamwork & Game Sense -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Jeu Sûr &amp; Malin</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sécurité, Collectif &amp; Sens du Jeu</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sécurité :</strong> Attendre derrière le grillage/zone sûre au Softball ; poser la batte proprement ; utiliser la double base orange en 1re ; crier <strong>« J'ai ! »</strong> sur les balles hautes.</li>
        <li>• <strong>Collectif &amp; Maths :</strong> S'écarter (ou <strong>Vertical Stack</strong> en Ultimate) ; passer devant le receveur en course ; couvrir derrière les bases &amp; relais <strong>cut-off</strong>. Moyenne au bâton = Coups sûrs ÷ Passages (3/10 = <strong>0,300</strong>).</li>
      </ul>
    </div>

    <!-- 5. How Sport Works in America -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🇺🇸</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Modèle Américain vs Européen</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Comment Fonctionne le Sport aux USA</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Ligues Fermées :</strong> Les <strong>Big Four</strong> (NFL, NBA, MLB, NHL — avec des équipes canadiennes !) n'ont <strong>pas de montée ni relégation</strong>. <strong>La Draft</strong> (le dernier choisit en 1er !) et le <strong>Salary Cap</strong> équilibrent la ligue, et les titres se jouent en <strong>Playoffs</strong> (Super Bowl, World Series).</li>
        <li>• <strong>Écoles &amp; Universités :</strong> Contrairement aux clubs locaux européens, le sport jeune US passe par les <strong>Lycées</strong> et les <strong>Universités NCAA</strong> (avec <strong>bourses sportives</strong>) — et une franchise peut même déménager de ville (comme les LA Lakers venus de Minneapolis) !</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    ff01: {
      badge: 'Bases du Flag Football',
      prompt: 'Au lieu de plaquer le porteur du ballon au sol comme en NFL, comment les défenseurs arrêtent-ils l\'action en FLAG FOOTBALL ?',
      options: ['En arrachant proprement un des drapeaux (flags) à sa ceinture', 'En le poussant doucement au sol', 'En tirant son maillot', 'En frappant le ballon au pied'],
      tip: 'Le Flag Football est un sport sans contact : arracher un flag à la ceinture arrête l\'action en toute sécurité !',
      takeaway: 'au Flag Football, on stoppe le porteur du ballon en lui arrachant un flag à la ceinture, sans aucun plaquage'
    },
    ff02: {
      badge: 'Lancer en Spirale',
      prompt: 'Pour lancer un ballon de football américain en belle SPIRALE fluide, quel est le bon geste de prise et de lâcher ?',
      options: ['Doigts sur les lacets, pas du pied opposé et dérouler le ballon du bout des doigts', 'Poser le ballon à plat sur la paume', 'Lancer à deux mains depuis la poitrine', 'Tenir uniquement la pointe avant'],
      tip: 'Les doigts sur les lacets + un pas vers la cible + le lâcher par l\'index créent une spirale stable et précise !',
      takeaway: 'placer les doigts sur les lacets et dérouler le ballon du bout des doigts crée une spirale précise'
    },
    ff03: {
      badge: 'Marquer un Touchdown',
      prompt: 'En Flag Football (et en NFL), combien de points vaut un TOUCHDOWN lorsqu\'un joueur court ou attrape le ballon dans l\'en-but adverse ?',
      options: ['6 points', '1 point', '3 points', '10 points'],
      tip: 'Un Touchdown vaut 6 points, suivi d\'une tentative de transformation à 1 ou 2 points !',
      takeaway: 'un touchdown en Flag Football et football américain vaut 6 points (plus une tentative de bonus)'
    },
    ff04: {
      badge: 'Réflexe Rapide',
      prompt: 'En Flag Football, chaque action offensive commence-t-elle par un « SNAP » (passe entre les jambes vers l\'arrière au Quarterback) depuis la ligne d\'engagement ?',
      options: ['Oui — snap vers l\'arrière depuis la ligne d\'engagement', 'Non — coup de pied vers l\'avant'],
      tip: 'Le snap du Centre vers le Quarterback déclenche officiellement chaque tentative (down) !',
      takeaway: 'chaque action de Flag Football démarre par un snap entre les jambes vers le quarterback'
    },
    ff05: {
      badge: 'Tracés de Passe',
      prompt: 'Observe les 3 tracés de Flag Football. Quel numéro représente un « SLANT » (départ court puis coupe sèche en diagonale vers le centre) ?',
      options: ['Tracé 1 (quelques pas puis diagonale sèche vers l\'intérieur)', 'Tracé 2 (coupe vers la ligne de touche)', 'Tracé 3 (sprint tout droit en profondeur)', 'Aucun'],
      tip: 'Tracé 1 = Slant (diagonale intérieure), Tracé 2 = Out (vers la touche), Tracé 3 = Go / Streak (tout droit au fond) !',
      takeaway: 'un tracé Slant coupe en diagonale vers le centre, un Out vers la touche et un Go file en profondeur'
    },
    ff06: {
      badge: 'Les 4 Tentatives (Downs)',
      prompt: 'En Flag Football classique, combien de tentatives (« DOWNS ») l\'attaque a-t-elle généralement pour franchir le milieu de terrain (ou marquer) ?',
      options: ['4 tentatives (downs)', '1 seule tentative', '10 tentatives', 'Tentatives illimitées'],
      tip: '4 tentatives pour atteindre la ligne médiane (1st down), puis 4 nouvelles tentatives pour marquer un touchdown !',
      takeaway: 'au Flag Football, l\'attaque dispose généralement de 4 downs pour atteindre le milieu puis 4 autres pour marquer'
    },
    ff07: {
      badge: 'Protection de Flag',
      prompt: 'Qu\'est-ce que le « FLAG GUARDING » en Flag Football — et est-ce autorisé ?',
      options: ['Faute interdite : utiliser ses mains, bras ou le ballon pour cacher son flag ou repousser le défenseur', 'Un geste autorisé pour écarter les mains adverses', 'Porter deux ceintures', 'Rester dans l\'en-but'],
      tip: 'Garde les mains loin de tes hanches en courant : protéger son flag ou taper la main du défenseur est sanctionné !',
      takeaway: 'le « flag guarding » (protéger ses flags ou repousser la main du défenseur) est une faute interdite'
    },
    ff08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons pour la défense de récupérer la possession du ballon (TURNOVER) en Flag Football.',
      options: ['Intercepter une passe en avant dans les airs', 'Bloquer l\'attaque sur ses 4 tentatives (4e down manqué)', 'Plaquer le quarterback au sol', 'Cacher le ballon derrière le banc'],
      tip: 'Une interception en plein vol ou un arrêt défensif sur 4e tentative redonne aussitôt le ballon à ton équipe !',
      takeaway: 'en Flag Football, la défense récupère la possession par interception ou en stoppant l\'attaque sur 4 downs'
    },
    ff09: {
      badge: 'Règle de Passe Avant',
      prompt: 'Observe le schéma des tracés. Où le Quarterback DOIT-IL se trouver au moment de lancer une PASSE EN AVANT ?',
      options: ['Strictement DERRIÈRE la ligne d\'engagement (et une seule passe avant par down !)', 'N\'importe où au-delà du milieu', 'Dans l\'en-but adverse', 'On peut faire 5 passes en avant par action'],
      tip: 'Une seule passe en avant est autorisée par action, et uniquement depuis l\'arrière de la ligne d\'engagement !',
      takeaway: 'une seule passe en avant est autorisée par down et doit partir de derrière la ligne d\'engagement'
    },
    ff10: {
      badge: 'Tactique Défensive',
      prompt: 'Quelle est la différence entre une défense INDIVIDUELLE (man-to-man) et une défense de ZONE en Flag Football ?',
      options: ['Individuelle = chaque défenseur suit 1 receveur précis ; Zone = chaque défenseur protège un espace du terrain', 'Individuelle = 1 seul défenseur ; Zone = 15 défenseurs', 'Les deux consistent à foncer sur le QB', 'La zone interdit les interceptions'],
      tip: 'En zone, les yeux restent sur le Quarterback pour lire la passe ; en individuelle, on colle aux pas de son receveur !',
      takeaway: 'en défense individuelle on suit un receveur précis, tandis qu\'en zone on protège une portion du terrain'
    },
    ff11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Flag Football est FAUSSE ?',
      options: ['Le Flag Football ne sera PAS aux Jeux Olympiques de Los Angeles 2028', 'Le Flag Football fait ses débuts olympiques officiels à Los Angeles 2028 !', 'Le Tracé 3 (Go/Streak) file tout droit en profondeur', 'En EPS, le défenseur qui presse le QB attend un décompte ou part à 7 yards'],
      tip: 'Grande nouvelle : le Flag Football (5c5 hommes et femmes) fera ses débuts officiels aux JO de Los Angeles 2028 !',
      takeaway: 'le Flag Football fera ses débuts officiels aux Jeux Olympiques de Los Angeles 2028'
    },
    ff12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de Flag Football est FAUSSE ?',
      options: ['Le porteur du ballon peut repousser le défenseur du bras tendu et plonger tête la première', 'Repousser du bras, plonger et le flag guarding sont interdits par sécurité', 'Chaque action démarre par un snap sur la ligne d\'engagement', 'Arracher le flag stoppe l\'action à l\'endroit exact où il a été pris'],
      tip: 'Pas de rafut (bras tendu), pas de plongeon, pas de contact : c\'est ce qui rend le Flag Football rapide et sûr !',
      takeaway: 'repousser du bras et plonger sont interdits en Flag Football pour garantir la sécurité'
    },
    sb01: {
      badge: 'Le Diamant',
      prompt: 'Observe le diamant de Softball. Après une frappe valable depuis le Marbre (Zone 3), vers quelle base numérotée DOIS-TU courir en PREMIER ?',
      options: ['Zone 1 (1re base — sens inverse des aiguilles d\'une montre !)', 'Zone 2 (2e base directement)', '3e base (sens horaire)', 'Tout droit vers le lanceur'],
      tip: 'On tourne toujours dans le sens ANTI-HORAIRE : Marbre (3) → 1re base (1) → 2e base (2) → 3e base → Marbre (3) !',
      takeaway: 'en Softball et Baseball, on court dans le sens anti-horaire : Marbre → 1re → 2e → 3e → Marbre'
    },
    sb02: {
      badge: 'Lancer au Softball',
      prompt: 'Quelle est la plus grande différence visuelle entre le lancer du lanceur de SOFTBALL et celui de BASEBALL ?',
      options: ['Au Softball on lance toujours PAR EN DESSOUS (moulinet ou cloche) ; au Baseball on lance par-dessus l\'épaule', 'Au Softball on frappe au pied', 'Au Baseball on fait rouler la balle au sol', 'Il n\'y a pas de lanceur au Softball'],
      tip: 'Au Softball, la balle (un peu plus grosse) est toujours lancée PAR EN DESSOUS depuis un cercle plat !',
      takeaway: 'au Softball le lanceur lance toujours par en dessous, contrairement au lancer par-dessus l\'épaule du Baseball'
    },
    sb03: {
      badge: 'Règle des 3 Retraits',
      prompt: 'Dans une manche de Softball classique, combien de RETRAITS (outs) la défense doit-elle réussir avant que les équipes échangent attaque et défense ?',
      options: ['3 retraits (outs)', '1 retrait', '6 retraits', '10 retraits'],
      tip: '3 prises (strikes) = 1 retrait, et 3 retraits terminent la demi-manche pour inverser les rôles !',
      takeaway: 'au Softball, 3 retraits terminent la demi-manche et inversent les équipes en attaque et en défense'
    },
    sb04: {
      badge: 'Réflexe Rapide',
      prompt: 'Après avoir frappé la balle au Softball, dois-tu POSER/LÂCHER proprement la batte près du marbre plutôt que de la lancer en courant ?',
      options: ['Oui — poser/lâcher la batte en sécurité (jamais la lancer !)', 'Non — la jeter loin derrière soi'],
      tip: 'Lancer la batte est le premier risque d\'accident près du marbre : lâche-la proprement avant de sprinter !',
      takeaway: 'au Softball, il faut toujours lâcher proprement la batte au marbre et ne jamais la projeter'
    },
    sb05: {
      badge: 'Retrait Forcé vs Tag',
      prompt: 'Au Softball, tu frappes au sol et cours vers la 1re base (Zone 1). Le défenseur attrape la balle et pose simplement le pied sur la base AVANT ton arrivée, sans te toucher. Es-tu éliminé ?',
      options: ['Oui — c\'est un RETRAIT FORCÉ car tu es obligé de courir vers la 1re base !', 'Non — il faut toujours toucher le coureur', 'Seulement en dernière manche', 'Non — tu gagnes une base'],
      tip: 'Dès qu\'un coureur est FORCÉ d\'avancer, toucher la base avec la balle en main suffit pour l\'éliminer !',
      takeaway: 'sur un jeu forcé, le défenseur n\'a qu\'à toucher la base balle en main avant le coureur pour l\'éliminer'
    },
    sb06: {
      badge: 'Attraper une Balle au Sol',
      prompt: 'Quelle est la technique la plus sûre pour arrêter une balle roulante rapide au sol au Softball ?',
      options: ['Corps face à la balle, genoux fléchis, gant au ras du sol et main libre par-dessus (« mâchoire de crocodile »)', 'Tendre paresseusement une main jambes tendues', 'Tourner le dos à la balle', 'La renvoyer au pied'],
      tip: 'Genoux bas, gant collé au sol et main libre au-dessus pour refermer sur la balle : zéro balle qui passe entre les jambes !',
      takeaway: 'on capte une balle au sol genoux bas, gant au ras du sol et main libre par-dessus pour sécuriser la prise'
    },
    sb07: {
      badge: 'Balle Attrappée de Volée',
      prompt: 'Tu frappes une balle haute dans le champ extérieur et un défenseur l\'attrape AVANT qu\'elle ne touche le sol. Que se passe-t-il pour toi et pour un coéquipier en 2e base ?',
      options: ['Tu es ÉLIMINÉ ; ton coéquipier doit retoucher la 2e base (« tag up ») après la prise avant d\'avancer', 'Tu marques un home run', 'Vous êtes tous les deux saufs au marbre', 'La manche s\'arrête même à 0 retrait'],
      tip: 'Une balle attrapée de volée élimine le frappeur, et les coureurs doivent retoucher leur base d\'origine après la prise avant de courir !',
      takeaway: 'sur une balle attrapée de volée, le frappeur est éliminé et les coureurs doivent retoucher leur base (« tag up ») avant d\'avancer'
    },
    sb08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX conseils clés pour réussir une bonne FRAPPE AU BÂTON au Softball.',
      options: ['Se placer de profil face au lanceur, mains prêtes et yeux fixés sur la balle', 'Avancer le pied avant, pivoter les hanches et frapper horizontalement', 'Fermer les yeux et frapper vers ses pieds', 'Se placer dos au lanceur'],
      tip: 'Position de profil, regard sur la balle, rotation des hanches et frappe horizontale donnent des coups puissants et précis !',
      takeaway: 'une bonne frappe de softball associe position de profil, yeux sur la balle, rotation des hanches et geste horizontal'
    },
    sb09: {
      badge: 'Dépasser la 1re Base',
      prompt: 'Tu sprintes à fond, touches la 1re base (Zone 1) et continues 2 mètres au-delà pour freiner. Le défenseur peut-il t\'éliminer en te touchant pendant ton retour ?',
      options: ['Non — la 1re base est la SEULE base qu\'on peut dépasser sans risque (sans tourner vers la 2e !)', 'Oui — il faut s\'arrêter net sur toutes les bases', 'On peut aussi dépasser la 2e et la 3e base', 'Seulement en glissant'],
      tip: 'Sprinte toujours À FOND au-delà de la 1re base ! Ne fais juste pas mine de partir vers la 2e base.',
      takeaway: 'la 1re base est la seule base qu\'un coureur peut dépasser à pleine vitesse sans risquer d\'être éliminé'
    },
    sb10: {
      badge: 'Double Jeu !',
      prompt: 'Un coureur est en 1re base (0 retrait). Le frappeur tape au sol : la défense lance en 2e base (retrait n° 1) puis en 1re base (retrait n° 2) sur la MÊME action ! Comment appelle-t-on cela ?',
      options: ['Un Double Jeu (Double Play)', 'Un Grand Chelem', 'Un Strikeout', 'Un But sur balles'],
      tip: 'Réussir DEUX retraits sur une seule frappe est un Double Play — l\'une des plus belles actions défensives !',
      takeaway: 'réussir deux retraits sur une seule balle frappée s\'appelle un Double Jeu (Double Play)'
    },
    sb11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle sur les balles fausses (foul balls) au Softball est FAUSSE ?',
      options: ['Frapper une balle fausse alors qu\'on a déjà 2 prises (strikes) élimine automatiquement le frappeur', 'Une balle fausse compte pour prise 1 et 2, mais pas pour la 3e prise (sauf attrapée de volée)', 'Une balle qui touche directement la ligne blanche est BONNE (fair)', 'Une balle fausse attrapée de volée élimine le frappeur'],
      tip: 'À 2 prises, frapper une balle fausse non attrapée maintient le frappeur en vie !',
      takeaway: 'une balle fausse compte pour les prises 1 et 2, mais n\'élimine pas sur la 3e prise sauf si elle est attrapée de volée'
    },
    sb12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de Softball est FAUSSE ?',
      options: ['Un « Grand Chelem » (Grand Slam) rapporte 2 points', 'Un « Grand Chelem » est un home run bases pleines qui rapporte 4 points !', 'Après 4 balles hors zone, le frappeur avance gratuitement en 1re base (Walk)', 'Un coureur ne peut pas dépasser un coéquipier plus lent devant lui sur les bases'],
      tip: '3 coureurs sur bases + le frappeur = 4 points d\'un coup sur un Grand Chelem !',
      takeaway: 'un Grand Chelem (home run bases pleines) rapporte 4 points d\'un coup'
    },
    ku01: {
      badge: 'Bases du Kickball',
      prompt: 'Le KICKBALL (grand classique scolaire américain !) mêle les règles du diamant de Softball au tir au pied. Comment le lanceur doit-il envoyer le ballon ?',
      options: ['Le faire rouler doucement au sol vers le marbre (sans rebonds rapides !)', 'Le lancer fort à hauteur de tête', 'Le lâcher d\'une échelle', 'Le dégager haut au pied'],
      tip: 'Un ballon qui roule proprement au sol vers le marbre permet à tout le monde de frapper facilement !',
      takeaway: 'au Kickball, le lanceur fait rouler le ballon en caoutchouc doucement au sol vers le marbre'
    },
    ku02: {
      badge: 'Règle N° 1 d\'Ultimate',
      prompt: 'En ULTIMATE FRISBEE, une fois le disque attrapé, qu\'est-il STRICTEMENT INTERDIT de faire ?',
      options: ['Courir avec le disque — il faut s\'arrêter et garder UN pied de pivot au sol pour passer !', 'Faire une passe à un coéquipier', 'Attraper le disque à deux mains', 'Marquer en attrapant dans la zone d\'en-but'],
      tip: 'Comme au basket à l\'arrêt, tu peux pivoter à 360° sur un pied, mais jamais courir disque en main !',
      takeaway: 'en Ultimate Frisbee, on ne court pas avec le disque : on s\'arrête et on utilise un pied de pivot pour passer'
    },
    ku03: {
      badge: 'Lancer Revers (Backhand)',
      prompt: 'En Ultimate Frisbee, qu\'est-ce qui permet à une passe REVERS (backhand) de planer bien à plat et droit au lieu de monter et tomber ?',
      options: ['Garder le disque bien À PLAT, armer le poignet, avancer le pied et fouetter souplement le poignet', 'Pointer le bord avant vers le plafond', 'Le pousser poignet bloqué comme au poids', 'Tourner sur soi yeux fermés'],
      tip: 'Un bon fouetté du poignet donne de la rotation (stabilité gyroscopique !) et un disque à plat file droit !',
      takeaway: 'garder le frisbee à plat avec un fouetté du poignet donne la rotation nécessaire à une passe droite'
    },
    ku04: {
      badge: 'Réflexe Rapide',
      prompt: 'En Kickball en EPS, lancer le ballon vers la TÊTE d\'un coureur est-il strictement interdit par sécurité ?',
      options: ['Oui — uniquement sous les épaules (ou retrait forcé / toucher à la main !)', 'Non — viser la tête compte double'],
      tip: 'Sécurité absolue : on ne vise jamais la tête, on privilégie les retraits forcés, le toucher ou sous les épaules !',
      takeaway: 'au Kickball, viser la tête est strictement interdit ; on privilégie les retraits forcés ou sous les épaules'
    },
    ku05: {
      badge: 'Changement de Possession',
      prompt: 'En Ultimate Frisbee, que se passe-t-il IMMÉDIATEMENT si une passe touche le sol, sort des limites ou est interceptée ?',
      options: ['TURNOVER immédiat — l\'autre équipe ramasse le disque sur place et attaque vers l\'en-but opposé !', 'L\'équipe a droit à 3 essais de plus', 'Le jeu s\'arrête 2 minutes', 'La défense rend le disque'],
      tip: 'Jeu ultra-fluide : dès que le disque tombe, sort ou est intercepté, la possession change instantanément !',
      takeaway: 'en Ultimate, toute passe tombée, sortie ou interceptée entraîne un changement de possession immédiat'
    },
    ku06: {
      badge: 'Compte des 10 Secondes',
      prompt: 'En Ultimate Frisbee, combien de secondes a le porteur du disque pour faire sa passe lorsqu\'un défenseur le marque de près (« 1... 2... ») ?',
      options: ['10 secondes (à « 10 », changement de possession !)', '2 secondes', '60 secondes', 'Temps illimité'],
      tip: 'Le compte de 10 secondes dynamise le jeu et empêche de bloquer le disque trop longtemps !',
      takeaway: 'en Ultimate Frisbee, le porteur a 10 secondes pour passer sous pression défensive avant de perdre le disque'
    },
    ku07: {
      badge: 'Prise « Sandwich »',
      prompt: 'Quelle est la façon la plus sûre d\'attraper un frisbee à hauteur de poitrine en Ultimate pour éviter qu\'il ne rebondisse ?',
      options: ['La prise « Sandwich / Crocodile » — refermer les deux mains à plat (une dessus, une dessous)', 'Le toucher d\'un seul doigt', 'Le bloquer avec le ventre', 'L\'attraper avec les coudes'],
      tip: 'Refermer les deux paumes à plat (une dessus, une dessous) stoppe net la rotation du disque !',
      takeaway: 'la prise « sandwich » à deux mains (une dessus, une dessous) sécurise la réception d\'un frisbee à hauteur de poitrine'
    },
    ku08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles que le KICKBALL partage directement avec le SOFTBALL.',
      options: ['3 retraits inversent l\'équipe en attaque et celle en défense', 'On tourne autour des 4 bases dans le sens anti-horaire avec retraits forcés', 'Les deux utilisent une batte en bois', 'Les deux interdisent de courir sur les bases'],
      tip: 'Le Kickball reprend toute la logique du diamant de Softball (3 retraits, retraits forcés, balles attrapées de volée) — mais au pied !',
      takeaway: 'le Kickball partage avec le Softball le diamant, la course anti-horaire, les retraits forcés et les 3 retraits'
    },
    ku09: {
      badge: 'Le Coup Droit (« Flick »)',
      prompt: 'En Ultimate Frisbee, quand le défenseur bloque ton côté revers, on utilise le COUP DROIT (« flick »). Quelle est la prise ?',
      options: ['Index et majeur en « V » sous le rebord, pouce au-dessus, coude près de la hanche et fouetté du poignet', 'Tenir le disque à l\'envers derrière le dos', 'Lancer à deux mains au-dessus de la tête', 'Poser sur les phalanges'],
      tip: 'Deux doigts sous le rebord + pouce au-dessus + fouetté vif du poignet te permettent de passer des DEUX côtés !',
      takeaway: 'le coup droit (« flick ») utilise deux doigts sous le rebord et un fouetté du poignet pour contourner le défenseur'
    },
    ku10: {
      badge: 'Tactique Kickball',
      prompt: 'Au Kickball, la défense recule très LOIN dans le champ extérieur en attendant un énorme coup de pied. Quelle frappe maline peut la piéger ?',
      options: ['Un petit amorti contrôlé (« bunt ») juste dans l\'espace vide du champ intérieur', 'Taper droit dans les mains du joueur le plus loin', 'Taper en arrière hors jeu', 'Ne pas courir après avoir tapé'],
      tip: 'Comme un amorti au badminton ou un bunt au softball, glisser le ballon doucement dans l\'espace libre devant bat une défense trop reculée !',
      takeaway: 'au Kickball, un petit coup dosé (« bunt ») dans le champ intérieur vide piège une défense trop reculée'
    },
    ku11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle d\'Ultimate Frisbee est FAUSSE ?',
      options: ['Un défenseur a le droit d\'arracher le frisbee directement des mains du lanceur', 'L\'Ultimate est sans contact : interdit d\'arracher le disque des mains', 'Chaque point débute par un long lancer d\'engagement appelé « Pull »', 'Les joueurs s\'auto-arbitrent selon l\'« Esprit du Jeu » sans arbitre'],
      tip: 'On peut contrer ou intercepter le disque EN VOL, mais jamais l\'arracher des mains du porteur (faute de « strip ») !',
      takeaway: 'en Ultimate, on peut contrer le disque en vol mais jamais l\'arracher des mains du joueur'
    },
    ku12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de Kickball est FAUSSE ?',
      options: ['Au Kickball, on a le droit de frapper le ballon avec les mains', 'Au Kickball, on frappe le ballon roulé avec le pied ou la jambe', 'Si un ballon frappé est attrapé de volée sans rebond, le botteur est éliminé', 'Les coureurs doivent toucher les 4 bases dans l\'ordre pour marquer'],
      tip: 'Au Kickball on joue au pied uniquement — avec une batte dans les mains, c\'est du Softball !',
      takeaway: 'au Kickball, on frappe le ballon au pied ou à la jambe et toute balle attrapée de volée élimine le frappeur'
    },
    st01: {
      badge: 'Sécurité Softball #1',
      prompt: 'En attendant ton tour de frapper au Softball, où DOIS-TU rester pour éviter tout risque avec la batte ou une balle fausse ?',
      options: ['Bien en retrait derrière le filet/grillages ou sur la zone d\'attente sécurisée', 'À 1 mètre derrière le frappeur', 'Assis à côté de la 1re base', 'Juste derrière le lanceur'],
      tip: 'Seuls le frappeur et le receveur restent près du marbre : tout le reste de l\'équipe attend en sécurité en retrait !',
      takeaway: 'au Softball, les joueurs en attente restent toujours derrière la zone de sécurité loin du geste de la batte'
    },
    st02: {
      badge: 'Éviter les Collisions',
      prompt: 'Une balle haute monte entre deux défenseurs au Softball ou au Kickball. Quel réflexe simple évite une collision dangereuse ?',
      options: ['Crier fort « J\'AI ! » ou « À MOI ! » très tôt pendant que le coéquipier s\'écarte en soutien', 'Rester muet et foncer tous les deux', 'Regarder ses chaussures', 'S\'éloigner tous les deux'],
      tip: 'S\'annoncer fort et tôt permet à un joueur d\'attraper sereinement pendant que l\'autre couvre derrière !',
      takeaway: 'crier fort « J\'ai ! » sur les balles hautes évite les collisions entre coéquipiers'
    },
    st03: {
      badge: 'Espacement sur le Terrain',
      prompt: 'En Flag Football comme en Ultimate Frisbee, que se passe-t-il si les 4 attaquants courent tous exactement au même endroit ?',
      options: ['Un seul défenseur peut tous vous bloquer à la fois — ÉCARTEZ-VOUS pour ouvrir des couloirs de passe !', 'On marque 4 fois plus de points', 'La défense sort du terrain', 'Les passes deviennent 10× plus faciles'],
      tip: 'Occuper la largeur et la profondeur étire la défense et crée de vrais espaces de passe !',
      takeaway: 's\'écarter sur tout le terrain en Flag Football et Ultimate étire la défense et ouvre des couloirs de passe'
    },
    st04: {
      badge: 'Réflexe Rapide',
      prompt: 'En arrivant sur la 1re base au Softball, dois-tu utiliser la double base de sécurité orange (si présente) et toujours éviter de percuter le défenseur ?',
      options: ['Oui — éviter tout choc et utiliser la base de sécurité', 'Non — foncer dans le défenseur'],
      tip: 'La double base (blanche pour le défenseur, orange pour le coureur) évite les chocs de chevilles et les collisions !',
      takeaway: 'utiliser la base de sécurité en 1re base et éviter tout contact protège coureurs et défenseurs'
    },
    st05: {
      badge: 'Couvrir les Lancers',
      prompt: 'Au Softball ou Kickball, un lancer vers la 1re base (Zone 1) passe à côté du défenseur ! Quel coéquipier doit déjà courir derrière la 1re base en COUVERTURE ?',
      options: ['Le joueur du champ droit (Right Fielder) pour stopper la balle !', 'Le joueur du champ gauche tout à l\'opposé', 'Le frappeur', 'Personne'],
      tip: 'En défense, tout le monde bouge sur chaque action : couvrir derrière la 1re base évite de donner des bases gratuites !',
      takeaway: 'couvrir derrière les bases lors des lancers empêche les mauvais relais d\'offrir des bases supplémentaires'
    },
    st06: {
      badge: 'Passer dans la Course',
      prompt: 'En Flag Football et en Ultimate Frisbee, lorsqu\'un coéquipier sprinte vers un espace libre, OÙ dois-tu viser ta passe ?',
      options: ['Légèrement DEVANT lui dans sa course (passe dans l\'espace)', '2 mètres derrière ses talons', 'Directement au sol', 'Sur le défenseur le plus proche'],
      tip: 'Lancer légèrement devant le receveur lui permet d\'attraper en pleine course sans avoir à freiner !',
      takeaway: 'lancer légèrement devant un receveur en mouvement lui permet de capter en pleine course'
    },
    st07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bons réflexes de sécurité valables dans nos QUATRE sports américains (Flag, Softball, Kickball, Ultimate).',
      options: ['Garder les yeux levés et communiquer fort pour éviter les collisions', 'Respecter le jeu sans contact (flags propres, ne pas jeter la batte, pas de tirs à la tête)', 'Jouer lacets défaits sur herbe mouillée', 'Faire tourner la batte au milieu du groupe'],
      tip: 'Regard levé, communication claire et respect du non-contact garantissent des séances sûres et intenses !',
      takeaway: 'garder les yeux levés, communiquer et respecter les règles sans contact sécurisent tous nos sports américains'
    },
    st08: {
      badge: 'Relais Défensif (Cut-Off)',
      prompt: 'Au Softball, la balle part très loin dans le champ extérieur. Pourquoi le joueur extérieur relaie-t-il vers un joueur intérieur (« cut-off ») plutôt que de tenter un énorme lancer de 80 m ?',
      options: ['Deux lancers courts tendus et précis arrivent plus vite et permettent de choisir la bonne base', 'Interdit de lancer à plus de 5 m', 'Pour ralentir le jeu exprès', 'Pour laisser marquer tout le monde'],
      tip: 'Un relais tendu via le joueur intérieur est plus rapide, plus précis et évite les lancers imprécis !',
      takeaway: 'relayer par un joueur intérieur (cut-off) au Softball rend le retour de balle plus rapide et plus précis'
    },
    st09: {
      badge: 'Tactique « Stack » (Ultimate)',
      prompt: 'En Ultimate Frisbee, pourquoi les attaquants s\'alignent-ils souvent au milieu du terrain (« Vertical Stack ») avant de faire des appels chacun leur tour sur les côtés ?',
      options: ['Libérer de grands couloirs vides sur les DEUX côtés pour éviter d\'encombrer l\'espace', 'Pour rester collés toute la partie', 'Pour cacher le disque à l\'arbitre', 'Pour bloquer son propre lanceur'],
      tip: 'Le stack central libère les deux couloirs latéraux : chaque attaquant peut alors démarrer fort dans un espace grand ouvert !',
      takeaway: 'en Ultimate, le « stack » central libère les côtés afin que les receveurs démarrent dans des couloirs ouverts'
    },
    st10: {
      badge: 'Maths du Softball !',
      prompt: 'Au Baseball/Softball, la moyenne au bâton (Batting Average) = Coups sûrs ÷ Passages. Si tu réussis 3 coups sûrs en 10 passages, quelle est ta moyenne (Maths) ?',
      options: ['0,300 (30 % — niveau All-Star chez les pros !)', '0,030 (3 %)', '3,000 (300 %)', '0,750 (75 %)'],
      tip: '3 ÷ 10 = 0,300 ! Frapper une balle pro est si difficile que réussir 3 fois sur 10 fait de toi une star en MLB !',
      takeaway: 'la moyenne au bâton vaut Coups sûrs ÷ Passages : 3 sur 10 donne 0,300 (30 %), un niveau élite en baseball'
    },
    st11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation tactique sur nos sports américains est FAUSSE ?',
      options: ['En Flag Football, tous les receveurs doivent courir au même endroit pour aider le Quarterback', 'Mixer tracés courts (Slant/Out) et longs (Go) étire la défense', 'Au Softball, couvrir les lancers évite les bases gratuites sur mauvais relais', 'En Ultimate, des passes courtes précises sont souvent plus sûres que de longs lancers risqués'],
      tip: 'Se regrouper aide uniquement la défense : varie tracés courts et profonds pour ouvrir des espaces !',
      takeaway: 'en Flag Football, combiner tracés courts et longs étire la défense, alors que se regrouper facilite son travail'
    },
    st12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de sécurité au Softball est FAUSSE ?',
      options: ['Faire des essais de batte au milieu du banc rempli de camarades est sans danger', 'Seul le frappeur actif manipule la batte dans une zone dégagée', 'Poser proprement la batte au marbre protège le receveur et l\'équipe', 'Crier « J\'ai ! » évite les collisions entre défenseurs'],
      tip: 'Ne JAMAIS faire tourner une batte près de ses camarades : on la pose tant qu\'on n\'est pas dans la zone de frappe dégagée !',
      takeaway: 'on ne fait jamais d\'essais de batte près des camarades : uniquement dans la zone de frappe dégagée'
    },
    us01: {
      badge: 'Les « Big Four »',
      prompt: 'Quelles sont les quatre grandes ligues professionnelles majeures (« BIG FOUR ») d\'Amérique du Nord (USA & Canada) ?',
      options: ['NFL (Foot américain), NBA (Basket), MLB (Baseball) & NHL (Hockey sur glace)', 'Premier League, Liga, Serie A & Bundesliga', 'Wimbledon, Roland-Garros, US Open & Australie', 'Tour de France, Giro, Vuelta & Tour de Suisse'],
      tip: 'NFL, NBA, MLB et NHL forment les « Big Four », rejoints par la croissance rapide de la MLS, de la WNBA et de la NWSL !',
      takeaway: 'les quatre grandes ligues professionnelles nord-américaines sont la NFL, la NBA, la MLB et la NHL'
    },
    us02: {
      badge: 'École vs Club Local',
      prompt: 'En Suisse et en Europe, on joue surtout dans des CLUBS LOCAUX. Où la majorité des adolescents américains pratiquent-ils leur sport de compétition principal ?',
      options: ['Directement dans les équipes de leur LYCÉE (High School) puis de leur UNIVERSITÉ (College / NCAA) !', 'Uniquement en ligue pro dès 12 ans', 'Uniquement aux JO', 'Les écoles américaines n\'ont pas d\'équipes sportives'],
      tip: 'Aux États-Unis, les matchs de lycée et d\'université (NCAA) remplissent parfois des stades de 100 000 places !',
      takeaway: 'contrairement aux clubs locaux européens, le sport compétitif américain repose largement sur les lycées et universités (NCAA)'
    },
    us03: {
      badge: 'Grandes Finales',
      prompt: 'Comment s\'appelle la célèbre finale annuelle de la NFL (football américain), regardée par plus de 100 millions de personnes chaque février ?',
      options: ['Le Super Bowl', 'Les World Series', 'La Coupe Stanley', 'La Ligue des Champions'],
      tip: 'Le Super Bowl sacre le champion NFL en un seul match (avec son concert géant à la mi-temps !), et les World Series sacrent le champion MLB.',
      takeaway: 'le Super Bowl est la grande finale de la NFL, tandis que les World Series couronnent le champion de baseball (MLB)'
    },
    us04: {
      badge: 'Réflexe Rapide',
      prompt: 'Observe le schéma des 2 systèmes de ligues. Le Panneau 2 (ligue fermée SANS montée ni relégation) représente-t-il le fonctionnement des grandes ligues pro américaines ?',
      options: ['Oui — Panneau 2 = ligue fermée américaine', 'Non — les ligues US relèguent chaque année'],
      tip: 'Panneau 1 = pyramide ouverte européenne (montée/descente) ; Panneau 2 = ligue fermée américaine (pas de relégation) !',
      takeaway: 'les grandes ligues pro américaines sont des ligues fermées sans montée ni relégation, contrairement à la pyramide européenne'
    },
    us05: {
      badge: 'Le Système de la Draft',
      prompt: 'Comme les ligues américaines ne relèguent pas le dernier, comment LA DRAFT aide-t-elle les équipes en difficulté à redevenir compétitives ?',
      options: ['L\'équipe qui finit DERNIÈRE choisit en PREMIER parmi les meilleurs jeunes joueurs universitaires !', 'Le champion prend tous les meilleurs jeunes', 'Le dernier est supprimé de la ligue', 'On tire au sort aux dés'],
      tip: 'Donner le 1er choix de la Draft à l\'équipe la plus faible favorise l\'équilibre des forces d\'une saison à l\'autre !',
      takeaway: 'grâce à la Draft, les équipes les moins bien classées choisissent en premier les meilleurs jeunes talents pour équilibrer la ligue'
    },
    us06: {
      badge: 'Playoffs vs Classement',
      prompt: 'En football européen, finir 1er du classement gagne le titre. Comment la NBA, la NFL, la MLB et la NHL désignent-elles leur champion ?',
      options: ['Les meilleures équipes se qualifient pour un tournoi final à élimination directe : les PLAYOFFS', 'L\'équipe avec le plus beau stade gagne', 'Le premier buteur de la saison gagne', 'À pile ou face en juin'],
      tip: 'La saison régulière sert à se qualifier, puis les Playoffs offrent un suspense intense jusqu\'à la grande finale !',
      takeaway: 'les ligues américaines couronnent leur champion via des Playoffs à élimination directe après la saison régulière'
    },
    us07: {
      badge: 'Plafond Salarial (Salary Cap)',
      prompt: 'Pourquoi des ligues comme la NFL, la NBA et la NHL imposent-elles un « SALARY CAP » (plafond de dépenses pour les salaires des joueurs) ?',
      options: ['Empêcher les villes les plus riches d\'acheter toutes les stars et garder des matchs équilibrés', 'Obliger les joueurs à jouer gratuitement', 'Interdire les entraîneurs', 'Rendre les billets hors de prix'],
      tip: 'Avec la Draft, le Salary Cap permet à des petites villes de rivaliser avec New York ou Los Angeles !',
      takeaway: 'le plafond salarial (salary cap) limite les dépenses pour éviter que les villes les plus riches n\'achètent toutes les stars'
    },
    us08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX grandes différences entre le sport américain et la culture du football européen.',
      options: ['Ligues fermées (sans relégation) + Draft et Playoffs', 'Système géant de sport scolaire et universitaire (NCAA, dont la March Madness !)', 'Les équipes américaines ne portent pas de maillots', 'Il n\'y a pas de spectateurs dans les stades US'],
      tip: 'Ligues fermées + Draft/Playoffs + immense culture universitaire (NCAA) donnent au sport américain une identité unique !',
      takeaway: 'le sport américain se distingue par ses ligues fermées (Draft et Playoffs) et l\'ampleur du sport scolaire et universitaire (NCAA)'
    },
    us09: {
      badge: 'Bourses Sportives (NCAA)',
      prompt: 'Pourquoi de nombreux jeunes athlètes européens (y compris suisses !) rêvent-ils de jouer en université américaine (NCAA) ?',
      options: ['Les universités US peuvent offrir des bourses sportives (frais de scolarité) tout en préparant un diplôme et en s\'entraînant comme des pros', 'Les athlètes universitaires n\'ont aucun cours', 'On gagne automatiquement une médaille olympique', 'Toutes les universités US sont gratuites'],
      tip: 'Les bourses sportives NCAA permettent de combiner études universitaires et infrastructures sportives de très haut niveau !',
      takeaway: 'les universités américaines peuvent accorder des bourses sportives alliant études supérieures et entraînement de haut niveau'
    },
    us10: {
      badge: 'Changer de Ville !',
      prompt: 'Chose quasi impensable en football européen : une franchise US peut déménager dans une autre ville ! Quelle célèbre équipe NBA vient de Minneapolis (« pays des 10 000 lacs ») avant de partir en Californie ?',
      options: ['Les Los Angeles Lakers (d\'où leur nom « Lakers » malgré le peu de lacs à Los Angeles !)', 'Les Boston Celtics', 'Les Chicago Bulls', 'Les New York Knicks'],
      tip: 'Les LA Lakers ont gardé leur nom de Minneapolis, tout comme le Utah Jazz venu de La Nouvelle-Orléans (berceau du jazz) !',
      takeaway: 'les équipes pro US sont des franchises pouvant déménager — c\'est pourquoi les LA Lakers viennent à l\'origine de Minneapolis'
    },
    us11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le fonctionnement du sport aux États-Unis est FAUSSE ?',
      options: ['Si une équipe NFL ou NBA finit dernière, elle est reléguée en 2e division la saison suivante', 'Les ligues pro américaines sont fermées, sans montée ni relégation', 'La NCAA organise d\'immenses tournois universitaires comme la March Madness', 'La Draft et le Salary Cap visent à maintenir l\'équilibre compétitif'],
      tip: 'Aucune relégation ! Finir dernier en NFL ou NBA te laisse dans la ligue et t\'offre même un très haut choix à la Draft !',
      takeaway: 'les équipes NFL et NBA ne sont jamais reléguées en finissant dernières : elles obtiennent de hauts choix à la Draft'
    },
    us12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les ligues nord-américaines est FAUSSE ?',
      options: ['Seules des équipes situées aux États-Unis peuvent jouer en NBA, MLB et NHL', 'Des villes canadiennes (Toronto, Montréal, Vancouver...) jouent en NHL, NBA ou MLB', 'La finale de la MLB (baseball) s\'appelle les World Series', 'Le Softball et le Flag Football figurent tous deux aux JO de Los Angeles 2028'],
      tip: 'Le Canada est très présent dans ces ligues : Toronto compte les Raptors (NBA), Blue Jays (MLB) et Maple Leafs (NHL) !',
      takeaway: 'des franchises canadiennes jouent aux côtés des équipes US en NBA, MLB et NHL, et Softball comme Flag Football seront aux JO 2028'
    }
  }
};
