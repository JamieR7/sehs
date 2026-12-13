// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Creative Games — mss/creative-games/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Jeux Créatifs',
  reflectionTitle: 'RÉFLEXION JEUX CRÉATIFS',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🎲 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS sur la création de jeux, l'esprit sportif et pourquoi nous jouons. Termine les DEUX manches pour valider la tâche et débloquer ta Fiche Capture d'Écran pour itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Jeux Créatifs ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Jeux Créatifs →',
    refCalloutSub: "L'essentiel des 5 axes (création & règles, jouet/jeu/sport, The Cube & empathie, pourquoi on joue et fair-play).",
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
    diaryHeader: "🎲 Jeux Créatifs — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Sciences Humaines, Langues, Sciences) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Maslow et l'empathie se relient aux Sciences Humaines, l'origine d'Oxford du mot « soccer » aux Langues/Histoire, et le modèle S.T.E.P. à tous nos sports d'EPS...",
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
    rules_design: '1. Créer des Jeux & Rôle des Règles (12)',
    what_is_game: '2. Jouet, Puzzle, Jeu ou Sport ? (12)',
    cube_empathy: '3. The Cube, Tension & Émotions (12)',
    human_play: '4. Pourquoi les Humains Jouent (12)',
    sportsmanship: '5. Esprit Sportif, Fair-Play & Inclusion (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🎲', title: 'Ajusteur S.T.E.P.', prompt: "Observe le jeu de la classe pendant 20 secondes : imagine UN changement S.T.E.P. (Espace, Règle, Matériel ou Équipes) qui le rendrait encore plus fun ou équilibré !" },
    { emoji: '🧊', title: 'Créateur « The Cube »', prompt: "Regarde le matériel d'EPS autour de toi pendant 20 secondes : imagine un défi rigolo de 15 secondes façon « The Cube » avec seulement 2 objets !" },
    { emoji: '🤝', title: 'Détective Fair-Play', prompt: "Observe la classe en action pendant 20 secondes : repère UN super geste d'auto-arbitrage honnête, d'inclusion ou d'encouragement !" },
    { emoji: '🔍', title: 'Chasseur de Failles', prompt: "Regarde le jeu en cours pendant 20 secondes : repères-tu une petite faille dans les règles — et comment garder le jeu dans la Zone 2 équilibrée ?" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Designing Games & Why Rules Matter -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🎲</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Conception de Jeu</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Créer des Jeux &amp; Rôle des Règles</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Les règles créent le plaisir :</strong> Le philosophe <strong>Bernard Suits</strong> définit le jeu comme <em>« une tentative volontaire de surmonter des obstacles inutiles »</em>. De bonnes règles placent le jeu dans la <strong>Zone de Flow (Zone 2)</strong> : ni trop facile (ennui), ni trop dur (frustration).</li>
        <li>• <strong>Modèle S.T.E.P. &amp; Tests :</strong> Ajuste <strong>Espace, Tâche (règles), Équipement et Joueurs</strong> pour corriger les failles, ajouter des choix risque-récompense et remplacer l'élimination définitive par des retours en jeu !</li>
      </ul>
    </div>

    <!-- 2. Toy, Puzzle, Game or Sport? -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧩</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Définitions &amp; Vsauce</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Jouet, Puzzle, Jeu ou Sport ?</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Échelle de Chris Crawford :</strong> Film/livre = non interactif ; <strong>Jouet</strong> = interactif sans but fixe ; <strong>Puzzle</strong> = défi en solo (Rubik's Cube) ; <strong>Compétition</strong> = sans gêner les rivaux (100 m) ; <strong>Jeu</strong> = adversaires qui interagissent directement !</li>
        <li>• <strong>Formule du Sport &amp; « Soccer » :</strong> En EPS, <strong>Sport = Compétition + Habileté Physique</strong> (avec des règles). Anecdote Vsauce : les étudiants britanniques d'Oxford ont inventé le mot <strong>« soccer »</strong> à partir d'As<em>soc</em>iation Football + « -er » !</li>
      </ul>
    </div>

    <!-- 3. The Cube, Tension & Why We Care -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🧊</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Empathie &amp; Suspense</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">The Cube, Tension &amp; Émotions</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>L'effet « The Cube » :</strong> Même un défi tout simple (lâcher une balle dans un tube ou arrêter un chrono à 10 s) devient haletant quand les règles sont limpides, les essais limités et qu'on ressent une vraie <strong>empathie</strong> dans le <strong>Cercle Magique</strong> !</li>
        <li>• <strong>BIRGing &amp; CORFing :</strong> Les supporters font du <strong>BIRGing</strong> (<em>« ON a gagné ! »</em>) après une victoire et du <strong>CORFing</strong> (<em>« ILS ont perdu ! »</em>) après une défaite.</li>
      </ul>
    </div>

    <!-- 4. Why Humans Play Games -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Être Humain</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Pourquoi les Humains Jouent</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Universel &amp; Bon pour le Cerveau :</strong> Les humains (et beaucoup de jeunes mammifères !) jouent dans toutes les cultures — développant coordination, créativité, résilience et lien au-delà des langues.</li>
        <li>• <strong>Besoins Supérieurs &amp; Équilibre :</strong> Une fois la sécurité assurée (<strong>Maslow</strong>), les jeux offrent appartenance, maîtrise et <strong>motivation intrinsèque</strong> — loin du cliché « sportifs vs intellos » !</li>
      </ul>
    </div>

    <!-- 5. Sportsmanship, Fair Play & Inclusion -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🤝</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Fair-Play &amp; Esprit du Jeu</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Esprit Sportif, Fair-Play &amp; Inclusion</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Le fair-play fait vivre le jeu :</strong> Tricher contourne l'obstacle et gâche même la victoire du tricheur. La <strong>lusory attitude</strong> (accepter les règles volontairement), l'auto-arbitrage honnête et l'<strong>Esprit du Jeu</strong> rendent nos séances géniales.</li>
        <li>• <strong>Inclusion &amp; Respect :</strong> Trancher vite les doutes (Pierre–Feuille–Ciseaux ou rejouer), rééquilibrer les équipes, impliquer tous les coéquipiers, gagner avec humilité et perdre avec dignité !</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    rd01: {
      badge: 'Pourquoi des Règles ?',
      prompt: 'Au football, pourquoi interdit-on aux joueurs de champ de prendre le ballon à la main pour courir dans un but vide ?',
      options: ['Les règles créent le défi qui rend le jeu vraiment amusant !', 'Parce que les ballons sont trop lourds', 'Parce que personne n\'aime courir', 'Pour que le match dure 3 secondes'],
      tip: 'Sans règles ni obstacles, marquer serait trop facile — et totalement ennuyeux ! Les règles créent le plaisir du défi.',
      takeaway: 'les règles créent les obstacles et le défi qui rendent un jeu vraiment amusant'
    },
    rd02: {
      badge: 'La Zone de Plaisir',
      prompt: 'Observe le graphique de défi. Quelle zone numérotée représente l\'équilibre « JUSTE COMME IL FAUT » où le jeu est assez difficile pour être excitant sans être impossible ?',
      options: ['Zone 2 (le juste milieu équilibré)', 'Zone 1 (trop facile → ennui)', 'Zone 3 (trop dur → frustration)', 'Aucune'],
      tip: 'Zone 1 = trop facile (ennui), Zone 3 = trop dur (frustration) — les bons créateurs visent la Zone 2 (la zone de « Flow ») !',
      takeaway: 'un bon jeu se situe dans la zone équilibrée (« Flow ») : assez difficile pour captiver, sans décourager'
    },
    rd03: {
      badge: 'Modèle S.T.E.P.',
      prompt: 'Pour inventer ou améliorer un jeu en EPS, on utilise le modèle S.T.E.P. Quels QUATRE éléments peut-on ajuster ?',
      options: ['Espace (Space), Tâche/Règles (Task), Équipement (Equipment) & Joueurs (People)', 'Chaussures, T-shirts, Ascenseurs & Crayons', 'Sommeil, Tartines, Examens & Pop-corn', 'Chansons, Tables, Gommes & Affiches'],
      tip: 'Ajuster l\'Espace, les Règles, le Matériel ou la taille des Équipes permet d\'équilibrer presque n\'importe quel jeu !',
      takeaway: 'le modèle STEP (Espace, Tâche/Règles, Équipement, Joueurs) permet d\'adapter et d\'améliorer tout jeu'
    },
    rd04: {
      badge: 'Réflexe Rapide',
      prompt: 'Quand ton groupe invente un nouveau jeu en EPS, est-il tout à fait normal de le TESTER, de repérer un souci et d\'ajuster les règles ?',
      options: ['Oui — tester et ajuster crée de meilleurs jeux', 'Non — une règle ne doit jamais changer'],
      tip: 'Tous les grands sports ont été testés et ajustés des dizaines de fois pour devenir fluides et passionnants !',
      takeaway: 'tester un jeu en situation réelle puis ajuster ses règles est essentiel pour réussir une création'
    },
    rd05: {
      badge: 'Définition de Bernard Suits',
      prompt: 'Dans la vidéo Vsauce « Why Do We Play Games? », le philosophe Bernard Suits définit un jeu comme « une tentative volontaire de surmonter... » QUOI ?',
      options: ['« ...des obstacles inutiles »', '« ...la gravité en fusée »', '« ...des devoirs maison »', '« ...la sieste en classe »'],
      tip: 'Au golf, tu pourrais poser la balle dans le trou à la main — à la place, tu acceptes volontairement l\'obstacle du club à 400 m parce que c\'est ce qui rend le jeu fun !',
      takeaway: 'Bernard Suits définit le jeu comme « une tentative volontaire de surmonter des obstacles inutiles »'
    },
    rd06: {
      badge: 'Corriger un Jeu',
      prompt: 'Ton groupe a inventé un jeu, mais après 2 minutes le score est déjà de 25–24 car marquer est trop facile (Zone 1). Quel ajustement ramène le jeu en Zone 2 ?',
      options: ['Réduire la cible, ajouter un défenseur ou imposer 3 passes avant de marquer', 'Agrandir le but deux fois plus', 'Supprimer tous les défenseurs', 'Marquer sans bouger'],
      tip: 'Quand un jeu est trop facile (Zone 1), ajouter une contrainte bien choisie relance aussitôt le défi et le plaisir !',
      takeaway: 'si un jeu inventé est trop facile, réduire la cible ou imposer des passes ramène un défi équilibré'
    },
    rd07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX éléments indispensables à tout jeu inventé en EPS avant de lancer la partie.',
      options: ['Un objectif clair (comment marquer/gagner) et des limites de terrain précises', 'Des règles simples et sûres comprises vite par tous', 'Un règlement de 40 pages à lire pendant toute l\'heure', 'Aucune limite de sécurité'],
      tip: 'Limites claires, objectif limpide et règles simples et sûres permettent de passer le cours à JOUER plutôt qu\'à débattre !',
      takeaway: 'un jeu bien conçu possède des limites claires, un objectif précis et des règles simples et sûres'
    },
    rd08: {
      badge: 'Repérer une Faille',
      prompt: 'Dans ton jeu inventé « Protège le Cône », une équipe maline forme un cercle collé autour de son cône pour que personne ne puisse le toucher ! Qu\'ont-ils trouvé ?',
      options: ['Une faille dans les règles à corriger (par ex. en ajoutant une zone interdite autour du cône)', 'La meilleure façon de rendre le jeu passionnant', 'Un nouveau sport olympique', 'Un bonus de points'],
      tip: 'Tester le jeu révèle vite les failles ! Tracer une zone interdite de 2 m autour du cône règle immédiatement le problème.',
      takeaway: 'les tests en jeu révèlent les failles de règles, facilement corrigées par une zone interdite ou une contrainte simple'
    },
    rd09: {
      badge: 'Éviter l\'Élimination',
      prompt: 'Un défaut classique des jeux inventés (type balle au prisonnier) est l\'élimination rapide où un élève attend sur le banc. Quelle est la MEILLEURE correction de design ?',
      options: ['Ajouter une règle de libération/retour en jeu, changer de rôle ou compter des points au lieu d\'éliminer', 'Faire attendre les éliminés 30 minutes', 'Arrêter le jeu après 10 secondes', 'Ne faire jouer que 2 élèves'],
      tip: 'Des retours en jeu, sauvetages d\'équipe ou points gardent 100 % de la classe active et impliquée !',
      takeaway: 'remplacer l\'élimination définitive par des retours en jeu ou un système de points maintient tout le monde actif'
    },
    rd10: {
      badge: 'Risque et Récompense',
      prompt: 'Pourquoi les grands jeux intègrent-ils souvent un choix RISQUE-RÉCOMPENSE (comme la ligne à 3 points au basket ou une petite cible bonus à 3 points dans ton jeu) ?',
      options: ['Offrir des choix tactiques passionnants et permettre des remontées spectaculaires', 'Obliger tout le monde à faire le même geste', 'Rendre le score impossible à compter', 'Supprimer toute stratégie'],
      tip: 'Le risque-récompense enrichit la stratégie et maintient le suspense jusqu\'aux dernières secondes !',
      takeaway: 'les options risque-récompense enrichissent la tactique et permettent des retournements de situation passionnants'
    },
    rd11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la création de jeux est FAUSSE ?',
      options: ['Plus les règles sont compliquées et confuses, plus le jeu sera amusant', 'Des règles simples avec de vrais choix créent souvent les meilleurs jeux', 'Tester et ajuster corrige les failles et équilibre la difficulté', 'STEP signifie Space (Espace), Task (Tâche), Equipment et People'],
      tip: 'Des règles trop compliquées bloquent le jeu : les meilleurs jeux ont des règles simples qui ouvrent plein de tactiques !',
      takeaway: 'les meilleurs jeux reposent sur des règles simples et claires plutôt que sur des règlements compliqués'
    },
    rd12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le graphique de défi est FAUSSE ?',
      options: ['Un jeu avec ZÉRO difficulté (Zone 1) reste passionnant pendant des heures', 'La Zone 2 équilibre habileté et défi pour garder l\'attention', 'Si un jeu est bloqué en Zone 3 (trop dur), agrandir l\'espace ou la cible aide', 'Les règles maintiennent le jeu en Zone 2 plutôt que dans le chaos'],
      tip: 'Sans aucun défi (Zone 1), l\'ennui arrive très vite — comme jouer à un jeu vidéo en mode invincible !',
      takeaway: 'sans difficulté, un jeu devient vite ennuyeux ; des règles bien dosées gardent les joueurs dans la Zone 2'
    },
    gs01: {
      badge: 'Définir le Sport',
      prompt: 'En EPS, quelle formule simple utilise-t-on pour définir un SPORT ?',
      options: ['Compétition + Habileté Physique (avec des règles communes)', 'Regarder la télé + Manger', 'Pur Hasard + Rester assis', 'Courir sans aucun objectif'],
      tip: 'Compétition + Habileté Physique (dans un cadre de règles) distingue le sport d\'un jeu de pur hasard ou d\'un simple passe-temps !',
      takeaway: 'en EPS, on peut définir le sport comme Compétition + Habileté Physique dans un cadre de règles'
    },
    gs02: {
      badge: 'Échelle de Crawford',
      prompt: 'Observe les 3 objets ludiques (échelle de Chris Crawford dans la vidéo Vsauce). Quel numéro représente un JOUET (Toy) — amusant et interactif, mais SANS objectif fixe ni gagnant ?',
      options: ['Objet 1 (faire rebondir une balle / yo-yo pour le plaisir)', 'Objet 2 (Rubik\'s Cube en solo)', 'Objet 3 (deux joueurs qui s\'opposent pour marquer)', 'Aucun'],
      tip: 'Objet 1 = Jouet (interactif, sans but fixe), Objet 2 = Puzzle (but en solo), Objet 3 = Jeu (but + adversaires qui interagissent) !',
      takeaway: 'selon Chris Crawford, un jouet est interactif et amusant sans objectif fixe, contrairement à un puzzle ou un jeu'
    },
    gs03: {
      badge: 'Pourquoi « Soccer » ?',
      prompt: 'Dans la vidéo de Vsauce, quel pays a RÉELLEMENT inventé le mot « SOCCER » au XIXe siècle ?',
      options: ['La Grande-Bretagne (les étudiants de l\'université d\'Oxford !)', 'Les États-Unis', 'L\'Australie', 'Le Brésil'],
      tip: 'Surprise ! Les étudiants d\'Oxford ont créé « soccer » à partir de AsSOCiation Football + le suffixe « -er » (comme « rugger » pour le rugby) !',
      takeaway: 'le mot « soccer » a été inventé en Angleterre à Oxford à partir d\'« Association Football » + le suffixe « -er »'
    },
    gs04: {
      badge: 'Réflexe Rapide',
      prompt: 'Selon la définition de Chris Crawford, un FILM ou un ROMAN est-il considéré comme un « jeu » ?',
      options: ['Non — c\'est divertissant, mais PAS interactif', 'Oui — tout film est un jeu'],
      tip: 'Un film ou un livre est passionnant, mais tu ne peux pas agir dessus : un jeu doit être INTERACTIF !',
      takeaway: 'un film ou un livre n\'est pas un jeu car il n\'est pas interactif'
    },
    gs05: {
      badge: 'Puzzle vs Jeu',
      prompt: 'Observe les 3 objets ludiques. Pourquoi Chris Crawford classe-t-il le Rubik\'s Cube en solo (Objet 2) comme un PUZZLE plutôt qu\'un JEU complet (Objet 3) ?',
      options: ['Un puzzle est un défi en solo sans adversaire qui puisse interférer avec toi', 'Un Rubik\'s Cube n\'a pas d\'objectif', 'Un puzzle n\'est pas interactif', 'Les puzzles sont interdits'],
      tip: 'Un défi en solo = Puzzle (Objet 2). Ajoute un adversaire qui peut te bloquer ou interagir avec toi = Jeu (Objet 3) !',
      takeaway: 'un puzzle est un défi individuel, alors qu\'un jeu implique d\'autres joueurs qui peuvent interférer entre eux'
    },
    gs06: {
      badge: 'Compétition vs Jeu',
      prompt: 'Dans la classification de Chris Crawford, quelle est la différence entre un 100 m (Compétition) et le BASKETBALL (Jeu) ?',
      options: ['Au 100 m tu restes dans ton couloir SANS pouvoir gêner les rivaux ; au basket tu défends et interagis directement', 'Le 100 m n\'a pas de vainqueur', 'Le basket n\'a pas de règles', 'Aucune différence'],
      tip: 'Ce sont deux grands sports ! Crawford distingue simplement les épreuves parallèles sans interférence (« compétition ») des sports d\'opposition directe (« jeu »).',
      takeaway: 'selon Crawford, une compétition (ex. 100 m) interdit de gêner l\'adversaire, tandis qu\'un jeu permet l\'interaction directe'
    },
    gs07: {
      badge: 'Choisis Deux',
      prompt: 'Avec notre formule « Sport = Compétition + Habileté Physique », sélectionne DEUX activités qui réunissent clairement les DEUX critères.',
      options: ['Un match de badminton en simple', 'Une course de 1500 m en athlétisme', 'Jouer à pile ou face (pur hasard)', 'Lire une BD sur le canapé'],
      tip: 'Le badminton et le 1500 m allient compétition et habileté physique entraînée — contrairement à pile ou face (pur hasard) !',
      takeaway: 'le badminton et le 1500 m réunissent clairement compétition et habileté physique, contrairement aux jeux de hasard'
    },
    gs08: {
      badge: 'Débat Frontière',
      prompt: 'Pourquoi débat-on souvent pour savoir si les ÉCHECS ou l\'ESPORT sont des « sports » selon la formule Compétition + Habileté Physique ?',
      options: ['Les deux ont une forte compétition et des règles, mais on débat de la part d\'« habileté physique » requise', 'Aucun n\'a de règles ni de vainqueur', 'Les deux se jouent sur gazon', 'Il n\'y a pas de compétitions d\'échecs'],
      tip: 'C\'est ce qui rend la définition intéressante à débattre : les échecs demandent de l\'endurance mentale et l\'esport une motricité fine ultra-rapide !',
      takeaway: 'les débats sur les échecs ou l\'esport portent surtout sur le degré d\'habileté physique exigé par la définition'
    },
    gs09: {
      badge: 'L\'argot d\'Oxford',
      prompt: 'En 1863, la Football Association a codifié l\'« Association Football ». Comment les étudiants d\'Oxford ont-ils transformé « Association » en « SOCCER » ?',
      options: ['En prenant « soc » dans As-SOC-iation + le suffixe à la mode « -er » d\'Oxford (comme « fiver » ou « tenner »)', 'À cause des chaussettes (« socks »)', 'D\'après une série américaine de 1990', 'En lisant « football » à l\'envers'],
      tip: 'Regarde au milieu du mot As-SOC-iation + le suffixe « -er » d\'Oxford → « soccer » !',
      takeaway: '« soccer » vient de « soc » dans « Association Football » combiné au suffixe argotique « -er » d\'Oxford'
    },
    gs10: {
      badge: 'Hasard vs Habileté',
      prompt: 'Compare le Jeu de l\'Oie, le Poker et le Badminton sur une échelle HASARD → HABILETÉ. Pourquoi le Badminton est-il tout au bout du côté « Habileté » ?',
      options: ['Le résultat dépend presque entièrement de la maîtrise physique et tactique, pas de dés ni de cartes', 'On lance des dés avant de servir au badminton', 'Le jeu de l\'oie demande de sprinter', 'Le poker ne comporte aucun hasard'],
      tip: 'Jeu de l\'oie = pur hasard ; Poker = hasard + stratégie ; Badminton = quasi 100 % habileté physique et tactique !',
      takeaway: 'les sports se situent du côté habileté car le résultat dépend de la maîtrise physique et tactique plutôt que du hasard'
    },
    gs11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'échelle de Chris Crawford (vidéo Vsauce) est FAUSSE ?',
      options: ['Un jouet DOIT avoir un arbitre et un vainqueur officiel', 'Un jouet est amusant et interactif sans objectif fixe', 'Un puzzle est un défi en solo avec un objectif clair', 'Un jeu complet implique d\'autres joueurs qui peuvent interagir entre eux'],
      tip: 'Dès qu\'on ajoute un objectif fixe et un score à un jouet, il devient un puzzle, une compétition ou un jeu !',
      takeaway: 'un jouet est interactif et libre, sans objectif fixe ni vainqueur obligatoire'
    },
    gs12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le mot « SOCCER » et le sport est FAUSSE ?',
      options: ['Les Américains ont inventé le mot « soccer » dans les années 1970 pour agacer l\'Angleterre', 'Des étudiants britanniques d\'Oxford ont créé « soccer » à partir d\'Association Football au XIXe siècle', 'En EPS, on définit souvent le sport comme Compétition + Habileté Physique', 'Avant 1863, de nombreux jeux de balle portaient tous le nom de « football »'],
      tip: 'Ce sont bien les Britanniques qui ont inventé « soccer » — les États-Unis ont simplement gardé ce surnom !',
      takeaway: 'ce sont des étudiants britanniques qui ont inventé « soccer » au XIXe siècle, et non les Américains'
    },
    ce01: {
      badge: 'L\'Émission « The Cube »',
      prompt: 'Observe le schéma du Cube transparent. Dans le jeu TV « THE CUBE », les candidats font des défis tout simples (lâcher une balle dans un tube, marcher sur une poutre). Pourquoi les spectateurs sont-ils SI captivés ?',
      options: ['Des règles limpides + une pression visible nous font vibrer et ressentir une vraie empathie pour le joueur !', 'Parce qu\'il faut soulever un bus', 'Parce que personne ne comprend le but', 'Parce que le cube est tout noir'],
      tip: 'Même lâcher une balle dans un cylindre devient haletant quand tout le monde comprend la règle et ressent le stress du candidat !',
      takeaway: 'dans « The Cube », des défis simples créent une forte émotion et de l\'empathie grâce à des règles limpides et une pression visible'
    },
    ce02: {
      badge: 'Empathie dans le Jeu',
      prompt: 'Quand un candidat dans « The Cube » (ou un camarade sur un tir décisif) rate à 1 centimètre près et que tout le monde fait « OOOH ! », quel sentiment humain s\'exprime ?',
      options: ['L\'empathie — se mettre à la place du joueur et partager sa tension !', 'L\'ennui', 'La faim', 'L\'oubli des règles'],
      tip: 'Les jeux créent une empathie collective immédiate — même sur un défi tout simple de 5 secondes !',
      takeaway: 'regarder un joueur tenter un défi serré déclenche une vraie empathie en nous projetant à sa place'
    },
    ce03: {
      badge: 'Retour Instantané',
      prompt: 'Dans la vidéo Vsauce, pourquoi les sports collectifs paraissent-ils si clairs et satisfaisants par rapport à la vraie vie parfois floue ?',
      options: ['Chacun porte la couleur de son équipe, les règles sont exactes et le retour est instantané !', 'Les sports collectifs n\'ont aucune règle', 'On ne compte jamais les points', 'Un match dure 10 ans'],
      tip: 'Dans la vie, on attend parfois des années pour voir le résultat d\'un choix — dans un jeu, le retour est immédiat !',
      takeaway: 'les jeux sont satisfaisants car les règles claires, les maillots d\'équipe et le retour instantané lèvent toute ambiguïté'
    },
    ce04: {
      badge: 'Réflexe Rapide',
      prompt: 'Faut-il un stade géant ou du matériel coûteux pour créer un défi captivant façon « The Cube » en EPS ?',
      options: ['Non — du matériel simple + une règle claire suffit !', 'Oui — il faut un budget énorme'],
      tip: 'Un cône, une balle de tennis, un chrono et une bonne règle suffisent à tenir toute une classe en haleine !',
      takeaway: 'du matériel simple associé à des règles claires suffit à créer autant de suspense qu\'une émission télé'
    },
    ce05: {
      badge: 'Le « BIRGing » !',
      prompt: 'Dans la vidéo Vsauce, quand ton équipe préférée gagne et que les supporters crient « ON A GAGNÉ ! » (depuis leur canapé !), les psychologues appellent cela le BIRGing. Que cela signifie-t-il ?',
      options: ['« Basking In Reflected Glory » (profiter de la gloire réfléchie)', 'Basketball en gymnase humide', 'Courir en rond', 'Sauter sur un trampoline'],
      tip: 'Le BIRGing est un réflexe humain universel et amusant : soutenir une équipe donne un vrai sentiment d\'appartenance et de fierté !',
      takeaway: 'le BIRGing consiste à dire « ON a gagné ! » pour partager la fierté et le sentiment d\'appartenance liés à son équipe'
    },
    ce06: {
      badge: 'Le « CORFing » !',
      prompt: 'Quel est le contraire amusant du BIRGing (aussi dans Vsauce) — quand ton équipe perd 5–0 et qu\'on dit soudain « ILS ont mal joué... je ne les suivais pas tant que ça » ?',
      options: ['Le CORFing (Cutting Off Reflected Failure — se couper de l\'échec)', 'Applaudir plus fort', 'Marquer contre son camp', 'Demander un temps mort'],
      tip: 'Observe le changement de pronom ! Victoire = « ON a gagné ! » (BIRGing). Défaite = « ILS ont perdu ! » (CORFing) !',
      takeaway: 'le CORFing consiste à prendre ses distances après une défaite (« ILS ont perdu ») pour se protéger de l\'échec'
    },
    ce07: {
      badge: 'Le Cercle Magique',
      prompt: 'Les créateurs parlent du « CERCLE MAGIQUE » : la frontière imaginaire d\'un jeu où un but tout simple (comme viser un cône) devient soudain très important. Qu\'est-ce qui le fait fonctionner ?',
      options: ['Tous les joueurs et spectateurs acceptent ensemble de prendre les règles au sérieux pendant la partie', 'Un vrai magicien jette un sort au gymnase', 'On éteint les lumières', 'Personne ne regarde le score'],
      tip: 'Dans le Cercle Magique, le défi devient passionnant — et une fois sorti du jeu, on sourit et on se serre la main !',
      takeaway: 'le « Cercle Magique » est l\'accord commun qui rend les règles et objectifs d\'un jeu captivants pendant la partie'
    },
    ce08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX ingrédients de design qui rendent un défi physique simple façon « The Cube » vraiment palpitant à regarder.',
      options: ['Un compte à rebours ou un nombre limité de vies/essais', 'Une cible de réussite/échec parfaitement visible par tous', 'Des règles secrètes que le public ignore', 'Des essais illimités sans aucun chrono'],
      tip: 'Essais limités + objectif visuel limpide transforment même un petit jeu d\'équilibre en vrai suspense !',
      takeaway: 'un nombre d\'essais limité ou un chrono associés à un objectif visuel clair créent un fort suspense'
    },
    ce09: {
      badge: 'Pression Réelle',
      prompt: 'Dans « The Cube », arrêter un chrono caché à exactement 10,0 secondes paraît simple sur le papier — pourtant les mains des joueurs tremblent ! Pourquoi ?',
      options: ['L\'enjeu + le regard du public déclenchent une vraie poussée d\'adrénaline', 'Le chronomètre pèse 30 kg', 'Il fait −10 °C dans le cube', 'Les candidats jouent la comédie'],
      tip: 'Le cerveau réagit à l\'enjeu et au public avec de vraie adrénaline : garder son calme sous pression est une vraie habileté !',
      takeaway: 'l\'enjeu et le regard des autres déclenchent une vraie adrénaline même sur des tâches simples, testant le sang-froid'
    },
    ce10: {
      badge: 'Plaisir du Spectateur',
      prompt: 'Quand des camarades observent ton jeu inventé depuis le bord du terrain, qu\'est-ce qui rend un jeu PASSIONNANT À REGARDER autant qu\'à jouer ?',
      options: ['Score/progrès visibles, suspense équilibré et action facile à comprendre', 'Tout le monde chuchote pendant 10 minutes', 'Score gardé secret jusqu\'au lendemain', 'Une équipe mène 40–0 sans suspense'],
      tip: 'Action lisible, score visible et rebondissements embarquent aussitôt les spectateurs dans l\'émotion du jeu !',
      takeaway: 'un jeu est captivant à regarder quand l\'action est lisible, le score visible et le suspense préservé'
    },
    ce11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur « The Cube », le BIRGing et le CORFing est FAUSSE ?',
      options: ['Le BIRGing consiste à cacher qu\'on soutient son équipe après une VICTOIRE', 'Le BIRGing consiste à dire « ON a gagné ! » quand son équipe gagne', 'Le CORFing consiste à dire « ILS ont perdu ! » après une défaite', 'Des défis simples façon The Cube créent une forte empathie chez le public'],
      tip: 'C\'est l\'inverse : on fait du BIRGing après une VICTOIRE (« ON a gagné ! ») et du CORFing après une DÉFAITE (« ILS ont perdu ! ») !',
      takeaway: 'on fait du BIRGing après une victoire (« ON a gagné ! ») et du CORFing après une défaite (« ILS ont perdu ! »)'
    },
    ce12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'émotion dans les jeux est FAUSSE ?',
      options: ['Comme le but d\'un jeu est inventé, il est impossible de ressentir une vraie émotion ou empathie', 'Les règles claires et le retour rapide offrent de vraies récompenses psychologiques', 'Soutenir une équipe répond au besoin humain d\'appartenance', 'Le Cercle Magique fonctionne parce qu\'on accepte volontairement les règles'],
      tip: 'Même si l\'objectif est inventé, l\'excitation, l\'esprit d\'équipe et l\'empathie ressentis sont 100 % réels !',
      takeaway: 'même si les buts d\'un jeu sont inventés, le plaisir, l\'appartenance et l\'empathie ressentis sont bien réels'
    },
    hp01: {
      badge: 'Nés pour Jouer',
      prompt: 'Les humains sont-ils les SEULS êtres vivants sur Terre à jouer pour le plaisir ?',
      options: ['Non — chiots, dauphins, loutres, corbeaux et beaucoup de jeunes mammifères jouent aussi !', 'Oui — aucun animal ne joue', 'Seuls les poissons rouges jouent', 'Seuls les robots jouent'],
      tip: 'Le jeu est inscrit dans la nature ! Les animaux jouent pour explorer et apprendre, et les humains y ont ajouté des règles créatives.',
      takeaway: 'le jeu existe chez de nombreux animaux, et les humains l\'ont développé en inventant des jeux et des sports structurés'
    },
    hp02: {
      badge: 'Le Jeu et le Cerveau',
      prompt: 'D\'après les recherches citées dans la vidéo Vsauce, en plus d\'activer le corps, qu\'est-ce que le jeu aide à développer — surtout quand on est jeune ?',
      options: ['Le cerveau (créativité, lien social, coordination et résolution de problèmes)', 'Uniquement les ongles', 'Rien du tout', 'Il réduit la curiosité'],
      tip: 'Le jeu stimule à la fois le corps ET le cerveau : il nous apprend à nous adapter, coopérer et résoudre des problèmes !',
      takeaway: 'le jeu développe à la fois le corps et le cerveau, en stimulant coordination, créativité et compétences sociales'
    },
    hp03: {
      badge: 'Culture Universelle',
      prompt: 'Les archéologues ont-ils retrouvé des traces de jeux dans presque TOUTES les cultures humaines à travers l\'histoire (jeux de plateau, jeux de balle) ?',
      options: ['Oui — jouer fait partie intégrante de ce que signifie être humain !', 'Non — les jeux ont été inventés en 1995', 'Uniquement dans deux pays', 'Les jeux n\'existaient pas avant les jeux vidéo'],
      tip: 'Des terrains de balle antiques aux jeux de cour d\'école, toutes les cultures humaines inventent des jeux pour se rassembler !',
      takeaway: 'inventer et pratiquer des jeux est une caractéristique universelle de toutes les cultures humaines'
    },
    hp04: {
      badge: 'Réflexe Rapide',
      prompt: 'Jouer à un jeu amical avec quelqu\'un qui parle une AUTRE langue permet-il quand même de créer un lien immédiatement ?',
      options: ['Oui — le jeu et le sport sont un langage universel !', 'Non — impossible sans parler la même langue'],
      tip: 'Un ballon ou un jeu simple dans une école internationale comme le CDL suffit à rassembler tout le monde aussitôt !',
      takeaway: 'le jeu et le sport forment un langage universel qui relie les personnes au-delà des langues'
    },
    hp05: {
      badge: 'Besoins Humains (Maslow)',
      prompt: 'Dans la vidéo Vsauce, pourquoi les animaux ne jouent-ils que lorsqu\'ils sont en sécurité et rassasiés (lien avec la pyramide de Maslow) ?',
      options: ['Une fois la survie assurée, le jeu répond à des besoins supérieurs : appartenance, maîtrise et plaisir !', 'Parce que les animaux affamés jouent aux échecs', 'Parce que le jeu sert à dormir', 'Parce que la sécurité ne compte pas'],
      tip: 'Quand sécurité et besoins de base sont couverts, le jeu nourrit l\'appartenance, la confiance, la créativité et le plaisir !',
      takeaway: 'une fois les besoins de base couverts, les jeux répondent à nos besoins supérieurs d\'appartenance, de maîtrise et de plaisir'
    },
    hp06: {
      badge: 'Terrain d\'Entraînement Sûr',
      prompt: 'Pourquoi un jeu est-il un si bon « terrain d\'essai sans danger » pour apprendre à gérer la frustration, la défaite et le rebond ?',
      options: ['On s\'entraîne à rester résilient et à rebondir avec des enjeux légers et bienveillants', 'Parce que personne ne perd jamais', 'Parce qu\'on peut crier sur l\'arbitre', 'Parce qu\'il n\'y a aucune émotion'],
      tip: 'Perdre un match serré en EPS pique 30 secondes, puis on se serre la main et on réessaie : un super entraînement pour la vie !',
      takeaway: 'le jeu offre un cadre sûr pour exercer sa résilience, gérer ses émotions et rebondir après un échec'
    },
    hp07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vraies récompenses psychologiques que procurent les jeux collectifs actifs.',
      options: ['Appartenance et esprit d\'équipe (lien avec les autres)', 'Compétence et maîtrise (sentir qu\'on progresse)', 'Devenir millionnaire automatiquement', 'Ne jamais bouger un muscle'],
      tip: 'Appartenance, progrès (compétence) et autonomie sont trois grands moteurs humains que les jeux créatifs nourrissent à merveille !',
      takeaway: 'les jeux collectifs actifs nourrissent le sentiment d\'appartenance, la coopération et la fierté de progresser'
    },
    hp08: {
      badge: 'Casser les Clichés',
      prompt: 'Dans la vidéo Vsauce, Michael se moque des vieux clichés opposant les « sportifs » (jocks) et les « intellos » (nerds). Quelle est sa vraie conclusion ?',
      options: ['Les jeux physiques comme intellectuels mobilisent le cerveau et le talent — et on peut aimer les DEUX !', 'Il faut choisir un seul camp pour la vie', 'Les sportifs n\'utilisent jamais leur cerveau', 'Les intellos sont interdits d\'EPS'],
      tip: 'Les grands sportifs utilisent stratégie, géométrie et prise de décision — et créer un jeu en EPS réunit tête et jambes !',
      takeaway: 'opposer « sportifs » et « intellos » est un cliché : jeux et sports unissent réflexion stratégique et habileté physique'
    },
    hp09: {
      badge: 'Jeux vs Vraie Vie',
      prompt: 'Dans la vidéo Vsauce, pourquoi Michael explique-t-il que les jeux peuvent parfois mener à la procrastination si l\'on n\'y fait pas attention ?',
      options: ['Parce que les jeux offrent des récompenses plus rapides et plus claires que la vraie vie — d\'où l\'importance de l\'équilibre !', 'Parce que les jeux font oublier comment marcher', 'Parce que les jeux n\'offrent aucune récompense', 'Parce que la vraie vie n\'a aucun défi'],
      tip: 'Comprendre pourquoi les jeux sont si gratifiants aide à garder un bon équilibre avec le sommeil, les études et le sport !',
      takeaway: 'les jeux offrant des récompenses plus rapides que la vraie vie, un bon équilibre évite la procrastination'
    },
    hp10: {
      badge: 'Motivation Intrinsèque',
      prompt: 'Quand tu continues à jouer à un jeu inventé pendant la récréation simplement parce que c\'est FUN et captivant (sans note ni trophée), de quelle motivation s\'agit-il ?',
      options: ['La motivation intrinsèque (jouer pour le plaisir pur et le défi)', 'Une punition extrinsèque', 'Zéro motivation', 'Une obligation forcée'],
      tip: 'La motivation intrinsèque — bouger pour le plaisir du jeu lui-même — est le meilleur moteur pour rester actif toute sa vie !',
      takeaway: 'jouer pour le simple plaisir du défi relève de la motivation intrinsèque, clé d\'une vie active durable'
    },
    hp11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le jeu et l\'être humain est FAUSSE ?',
      options: ['Une fois adulte, le jeu n\'a plus aucune utilité pour les humains', 'Le jeu favorise le développement du cerveau, la créativité et le lien social', 'Les jeunes mammifères jouent lorsqu\'ils sont en sécurité et rassasiés', 'Des règles claires et un retour rapide rendent le jeu très gratifiant'],
      tip: 'Les adultes jouent aussi — sports, jeux de société, défis amicaux : le jeu garde les humains en forme et reliés à tout âge !',
      takeaway: 'le jeu reste précieux pour la santé, le plaisir et le lien social à tout âge, y compris à l\'âge adulte'
    },
    hp12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation issue de la vidéo Vsauce est FAUSSE ?',
      options: ['Les animaux sauvages jouent le PLUS quand ils sont affamés et en danger immédiat', 'Les animaux jouent surtout lorsque leurs besoins de base (sécurité, nourriture) sont couverts', 'La vraie vie offre souvent un retour plus lent et flou qu\'un jeu structuré', 'Les humains inventent des jeux pour vivre des objectifs clairs et rapides'],
      tip: 'En situation de danger ou de faim, la survie passe avant tout : le jeu s\'épanouit quand la sécurité est assurée !',
      takeaway: 'animaux et humains jouent lorsque leurs besoins de sécurité et de survie sont assurés'
    },
    sp01: {
      badge: 'Pourquoi Tricher Gâche Tout',
      prompt: 'Si tu triches en cachette dans un jeu inventé (mordre la ligne, fausser le score) et que tu « gagnes », pourquoi cela gâche-t-il le jeu MÊME POUR TOI ?',
      options: ['Tu as contourné l\'obstacle : tu n\'as donc pas vraiment relevé le défi ni mérité la victoire !', 'Tricher rend le jeu plus difficile', 'Tout le monde adore jouer avec des tricheurs', 'Cela rend les règles plus justes'],
      tip: 'Souviens-toi de Bernard Suits : tout le sel du jeu est de surmonter l\'obstacle ! Sans la règle, la victoire perd son sens.',
      takeaway: 'tricher contourne l\'obstacle qui fait tout l\'intérêt du jeu et prive même le tricheur d\'une vraie victoire'
    },
    sp02: {
      badge: 'Esprit Sportif',
      prompt: 'Ton équipe vient de gagner un match très serré dans le jeu inventé par un camarade. Quelle est la MEILLEURE réaction au coup de sifflet final ?',
      options: ['Serrer la main / taper dans la main, remercier l\'autre équipe et féliciter le jeu', 'Se moquer des perdants et se vanter', 'Envoyer le matériel à travers le gymnase', 'Partir sans regarder personne'],
      tip: 'Gagner avec humilité et remercier ses adversaires donne envie à tout le monde de rejouer ensemble !',
      takeaway: 'le fair-play consiste à gagner avec humilité, serrer la main et remercier ses adversaires'
    },
    sp03: {
      badge: 'Auto-Arbitrage',
      prompt: 'Dans les jeux créatifs, il n\'y a souvent pas d\'arbitre : les joueurs s\'auto-arbitrent ! Si la balle effleure ton pied avant de sortir sans que personne ne le voie, que fais-tu ?',
      options: ['Être honnête et le signaler (« Touchée par moi — balle pour eux ! »)', 'Faire comme si de rien n\'était', 'Accuser le voisin', 'Arrêter de jouer'],
      tip: 'Annoncer honnêtement ses propres fautes force le respect et rend les jeux sans arbitre fluides et agréables !',
      takeaway: 'l\'auto-arbitrage honnête (signaler soi-même ses fautes) crée la confiance et garantit l\'équité'
    },
    sp04: {
      badge: 'Réflexe Rapide',
      prompt: 'En cas de petit désaccord sur une règle sans arbitre, faire un « Pierre–Feuille–Ciseaux » ou rejouer le point est-il un moyen juste et rapide de trancher ?',
      options: ['Oui — rapide, juste et le jeu repart vite !', 'Non — mieux vaut se disputer 10 minutes'],
      tip: 'Un Pierre–Feuille–Ciseaux ou un point à rejouer règle les cas 50–50 en 3 secondes sans gâcher le plaisir !',
      takeaway: 'trancher vite un doute 50–50 par Pierre–Feuille–Ciseaux ou en rejouant le point garde le jeu fluide et juste'
    },
    sp05: {
      badge: 'Design Inclusif',
      prompt: 'Dans ton jeu inventé, deux élèves très à l\'aise gardent toujours le ballon pendant que d\'autres ne le touchent pas. Quelle règle rend le jeu PLUS INCLUSIF ?',
      options: ['Imposer au moins 3 coéquipiers différents avant de marquer (ou des points bonus pour les passes décisives !)', 'Interdire les passes', 'Dire aux autres de regarder depuis le mur', 'Donner double point au joueur solo'],
      tip: 'Des règles d\'inclusion malines (3 passeurs différents, bonus collectif) impliquent toute l\'équipe dans le jeu !',
      takeaway: 'des règles inclusives (comme impliquer plusieurs coéquipiers avant de marquer) garantissent la participation de tous'
    },
    sp06: {
      badge: 'Équilibrer les Équipes',
      prompt: 'À la moitié d\'un jeu, l\'équipe A mène 9–1 car les équipes sont déséquilibrées. Quel est le MEILLEUR réflexe fair-play ?',
      options: ['Échanger 1 ou 2 joueurs ou ajouter un défi amusant (ex. main faible pour l\'équipe A) pour relancer le suspense', 'Continuer jusqu\'à 25–1', 'Arrêter le cours', 'Bander les yeux de l\'équipe B'],
      tip: 'Rééquilibrer les équipes ou donner un défi supplémentaire au leader ramène les DEUX camps dans la Zone 2 !',
      takeaway: 'rééquilibrer des équipes inégales ou ajouter un défi au leader rend la partie passionnante pour tous'
    },
    sp07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vrais signes d\'ESPRIT SPORTIF lorsque ton équipe est en train de PERDRE un match difficile.',
      options: ['Continuer à faire de son mieux et encourager ses coéquipiers sans accuser personne', 'Féliciter sincèrement les vainqueurs à la fin', 'Jeter son chasuble par terre en râlant', 'Accuser les règles, le ballon et le sol'],
      tip: 'Sourire quand on gagne est facile — le vrai esprit sportif brille surtout quand on reste solidaire et digne dans la défaite !',
      takeaway: 'dans la défaite, le vrai fair-play consiste à rester positif, éviter les reproches et féliciter sincèrement les vainqueurs'
    },
    sp08: {
      badge: 'Esprit du Jeu',
      prompt: 'L\'Ultimate Frisbee se joue partout dans le monde — même aux Championnats du Monde — SANS arbitre, grâce à l\'« ESPRIT DU JEU » (Spirit of the Game). Qu\'est-ce que c\'est ?',
      options: ['Chaque joueur connaît les règles, joue en sécurité et assume personnellement le fair-play', 'Il n\'y a aucune règle', 'Celui qui crie le plus fort a raison', 'Seuls les coachs touchent le disque'],
      tip: 'L\'Esprit du Jeu prouve qu\'un sport peut être ultra-compétitif et 100 % fair-play quand chacun prend ses responsabilités !',
      takeaway: 'l\'« Esprit du Jeu » confie à chaque joueur la responsabilité de respecter les règles, la sécurité et l\'équité'
    },
    sp09: {
      badge: 'L\'Attitude Ludique',
      prompt: 'Le philosophe Bernard Suits appelait « LUSORY ATTITUDE » (attitude ludique) l\'état d\'esprit nécessaire pour jouer. Que signifie cette expression ?',
      options: ['Accepter volontairement les règles afin que le jeu puisse exister et être plaisant pour tous', 'Essayer de contourner chaque règle pour gagner plus vite', 'Refuser tout jeu qui a des règles', 'Ne jouer qu\'aux jeux où l\'on gagne à coup sûr'],
      tip: 'Sans cette acceptation volontaire des règles, le jeu s\'effondre aussitôt : le fair-play est ce qui fait vivre le jeu !',
      takeaway: 'la « lusory attitude » consiste à accepter volontairement les règles pour permettre au jeu d\'exister et de rester amusant'
    },
    sp10: {
      badge: 'Retour Constructif',
      prompt: 'Un autre groupe vient de faire tester son tout nouveau jeu créatif, mais une règle prêtait à confusion. Quelle est la MEILLEURE façon de donner ton avis ?',
      options: ['Dire un point fort qui a très bien marché + une suggestion précise et bienveillante pour ajuster la règle', 'Dire « Ce jeu est nul » sans aider', 'Les ignorer complètement', 'Tout changer sans leur demander'],
      tip: 'Un retour bienveillant et précis (« Le cône bonus était génial — et si on ajoutait une zone de 2 m autour ? ») fait progresser tout le monde !',
      takeaway: 'un retour constructif souligne ce qui a bien fonctionné et propose une amélioration précise et respectueuse'
    },
    sp11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le fair-play est FAUSSE ?',
      options: ['Le fair-play ne compte que lorsqu\'un arbitre ou le professeur regarde', 'Le vrai fair-play consiste à respecter les règles même quand personne ne regarde', 'S\'inquiéter d\'un adversaire qui tombe montre un grand respect', 'Reconnaître un beau coup adverse rend le match plus agréable'],
      tip: 'La vraie intégrité se voit surtout quand AUCUN arbitre ne regarde — c\'est la base des jeux auto-arbitrés !',
      takeaway: 'le vrai fair-play consiste à respecter les règles et les autres même sans arbitre ni témoin'
    },
    sp12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les jeux créatifs inclusifs est FAUSSE ?',
      options: ['Un bon jeu d\'EPS ne doit amuser que les 2 élèves les plus rapides de la classe', 'Offrir plusieurs façons de contribuer (passe, défense, stratégie, tir) inclut tout le monde', 'Adapter le matériel (ex. balle en mousse) rend le jeu plus sûr et accueillant', 'Rééquilibrer les équipes en cours de match maintient le plaisir pour tous'],
      tip: 'La marque d\'un jeu créatif réussi, c\'est que CHAQUE élève trouve un vrai rôle et prenne du plaisir !',
      takeaway: 'un jeu d\'EPS bien conçu offre un rôle valorisant, sûr et amusant à chaque élève de la classe'
    }
  }
};
