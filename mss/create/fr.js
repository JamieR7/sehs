// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Creative Games — mss/create/fr.js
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
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Jeux Créatifs ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide des Jeux Créatifs →',
    refCalloutSub: "L'essentiel des 5 axes (règles & Flow, Jouet/Puzzle/Jeu/Sport, The Cube & empathie, pourquoi on joue et fair-play) avant de commencer.",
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
    diaryHeader: "🎲 Jeux Créatifs — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Sciences Humaines) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les besoins de Maslow et l'empathie rejoignent les Sciences Humaines, l'origine de « soccer » à Oxford rejoint l'Histoire/Anglais, et S.T.E.P. tous les sports d'EPS...",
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
    rules_design: '1. Créer un Jeu & Règles (12)',
    what_is_game: '2. Jouet, Puzzle, Jeu ou Sport ? (12)',
    cube_empathy: '3. The Cube, Tension & Empathie (12)',
    human_play: '4. Pourquoi les Humains Jouent (12)',
    sportsmanship: '5. Fair-Play & Inclusion (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🎲', title: 'Ajusteur S.T.E.P.', prompt: "Observe le jeu de la classe pendant 20 secondes : imagine UN changement S.T.E.P. (Espace, Tâche/Règle, Équipement ou Personnes) pour le rendre encore plus fun !" },
    { emoji: '🧊', title: 'Inventeur The Cube', prompt: "Regarde le matériel d'EPS autour de toi pendant 20 secondes : invente un petit défi de 15 secondes façon « The Cube » avec 2 objets qui ferait crier toute la classe !" },
    { emoji: '🤝', title: 'Scout du Fair-Play', prompt: "Observe la classe en action pendant 20 secondes : repère UN beau moment d'auto-arbitrage honnête, d'inclusion ou d'encouragement !" },
    { emoji: '🔍', title: 'Détective de Failles', prompt: "Observe le jeu en cours pendant 20 secondes : repères-tu une petite faille de règle — et un réglage simple pour garder le jeu dans la zone de « Flow » ?" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Designing Games & Why Rules Matter -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🎲</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Conception de Jeu</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Créer un Jeu &amp; Pourquoi les Règles Comptent</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Les Règles Créent le Plaisir :</strong> Le philosophe <strong>Bernard Suits</strong> définit un jeu comme <em>« une tentative volontaire de surmonter des obstacles inutiles. »</em> De bonnes règles placent le jeu dans la <strong>Zone de Flow (Zone 2)</strong> — ni trop facile (ennui) ni trop dur (frustration).</li>
        <li>• <strong>S.T.E.P. &amp; Tests :</strong> Ajuste <strong>Espace, Tâche (règles), Équipement &amp; Personnes</strong> pour corriger les failles, ajouter des choix risque-récompense et remplacer l'élimination définitive par des réapparitions !</li>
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
        <li>• <strong>Échelle de Chris Crawford :</strong> Films/livres = non interactifs ; <strong>Jouet</strong> = interactif sans but fixe ; <strong>Puzzle</strong> = but solo (Rubik's Cube) ; <strong>Compétition</strong> = sans interférence (100 m) ; <strong>Jeu</strong> = adversaires actifs qui interfèrent !</li>
        <li>• <strong>Formule du Sport &amp; « Soccer » :</strong> En EPS, <strong>Sport = Compétition + Habileté physique</strong> (dans des règles communes). Fun fact Vsauce : ce sont des étudiants d'Oxford en Angleterre qui ont inventé <strong>« soccer »</strong> à partir de As<em>soc</em>iation Football + « -er » !</li>
      </ul>
    </div>

    <!-- 3. The Cube, Tension & Why We Care -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🧊</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Empathie &amp; Suspense</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">The Cube, Tension &amp; Pourquoi on s'Attache</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>L'Effet The Cube :</strong> Même des défis minuscules (vider un bac de balles ou arrêter un chrono à 10 s) deviennent palpitants quand les règles sont limpides, les essais limités et qu'on ressent une vraie <strong>empathie</strong> dans le <strong>Cercle Magique</strong> !</li>
        <li>• <strong>BIRGing &amp; CORFing (Vsauce) :</strong> Soutenir une équipe crée de l'appartenance : on fait du <strong>BIRGing</strong> (<em>« ON a gagné ! »</em>) après une victoire et du <strong>CORFing</strong> (<em>« ILS ont perdu ! »</em>) après une défaite.</li>
      </ul>
    </div>

    <!-- 4. Why Humans Play Games -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Nature Humaine</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Pourquoi les Humains Jouent</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Universel &amp; Bon pour le Cerveau :</strong> Humains et jeunes mammifères jouent partout — développant coordination, créativité, résilience et liens au-delà de toute langue.</li>
        <li>• <strong>Besoins Supérieurs &amp; Équilibre :</strong> Une fois en sécurité (<strong>Maslow</strong>), les jeux offrent retour rapide, appartenance et <strong>motivation intrinsèque</strong> — brisant le cliché « sportifs vs intellos » !</li>
      </ul>
    </div>

    <!-- 5. Sportsmanship, Fair Play & Inclusion -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🤝</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Esprit Sportif &amp; Inclusion</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Fair-Play, Esprit Sportif &amp; Inclusion</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Faire Vivre le Jeu :</strong> Tricher contourne l'obstacle et gâche la victoire. Une <strong>attitude ludique</strong> (accepter les règles), un auto-arbitrage honnête et le <strong>Spirit of the Game</strong> gardent les jeux géniaux.</li>
        <li>• <strong>Inclusion &amp; Respect :</strong> Trancher vite les doutes 50–50 (Pierre-Papier-Ciseaux ou rejouer), rééquilibrer les équipes, inclure tout le monde, gagner avec humilité et perdre avec élégance !</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    rd01: {
      badge: 'Rôle des Règles',
      prompt: 'Au football, pourquoi interdit-on aux joueurs de champ de prendre le ballon à la main pour courir direct dans le but vide ?',
      options: ['Les règles créent le vrai défi', 'Le ballon est trop lourd à porter', 'Personne n\'aime courir à la main', 'Pour que le match dure 3 secondes'],
      tip: 'Sans règles ni obstacles, marquer serait trop facile — et vite ennuyeux ! Ce sont les règles qui créent le plaisir du défi.',
      takeaway: 'les règles créent les obstacles et les défis qui rendent un jeu vraiment amusant'
    },
    rd02: {
      badge: 'La Zone de Flow',
      prompt: 'Observe le graphique de défi. Quelle zone numérotée représente l\'équilibre « JUSTE BIEN » où le jeu est passionnant sans devenir impossible ?',
      options: ['Zone 2 (l\'équilibre central)', 'Zone 1 (trop facile → ennui)', 'Zone 3 (trop dur → frustration)', 'Aucune de ces zones'],
      tip: 'La Zone 1 est trop facile (ennui) et la Zone 3 trop difficile (frustration) — les bons créateurs visent la Zone 2 (le « Flow ») !',
      takeaway: 'les meilleurs jeux se situent dans la zone centrale de « Flow », ni trop faciles ni trop difficiles'
    },
    rd03: {
      badge: 'Modèle S.T.E.P.',
      prompt: 'Pour inventer ou améliorer un jeu en EPS, on utilise le modèle S.T.E.P. Quels QUATRE éléments peut-on ajuster ?',
      options: ['Espace, Tâche (règles), Équipement, Personnes', 'Chaussures, T-shirts, Ascenseurs, Crayons', 'Sommeil, Tartines, Examens, Pop-corn', 'Chansons, Tables, Gommes, Posters'],
      tip: 'Adapter Space (espace), Task (règles), Equipment (matériel) ou People (équipes) règle presque n\'importe quel souci de jeu !',
      takeaway: 'le modèle STEP permet d\'ajuster l\'Espace, la Tâche (règles), l\'Équipement et les Personnes pour améliorer un jeu'
    },
    rd04: {
      badge: 'Réflexe Rapide',
      prompt: 'Quand tu inventes un nouveau jeu en EPS avec ton groupe, est-il normal de le TESTER, repérer un souci et ajuster les règles ?',
      options: ['Oui — tester & ajuster crée de bons jeux', 'Non — une règle ne change jamais'],
      tip: 'Tous les grands sports — du football au basketball — ont été testés et ajustés des dizaines de fois pour améliorer le jeu !',
      takeaway: 'tester son jeu et ajuster les règles est une étape essentielle de la création'
    },
    rd05: {
      badge: 'Citation Bernard Suits',
      prompt: 'Dans la vidéo Vsauce « Why Do We Play Games? », le philosophe Bernard Suits définit un jeu comme « une tentative volontaire de surmonter... » QUOI ?',
      options: ['« ...des obstacles inutiles »', '« ...la gravité en fusée »', '« ...des devoirs de classe »', '« ...une sieste en cours »'],
      tip: 'Au golf, on pourrait poser la balle dans le trou à la main — à la place, on choisit un club à 400 m car surmonter un obstacle inutile est amusant !',
      takeaway: 'Bernard Suits définit un jeu comme « une tentative volontaire de surmonter des obstacles inutiles »'
    },
    rd06: {
      badge: 'Réparer un Jeu',
      prompt: 'Ton groupe invente un jeu, mais après 2 minutes le score est déjà 25–24 car marquer est trop facile (Zone 1). Quel réglage le ramène en Zone 2 ?',
      options: ['Réduire cible ou ajouter défenseur', 'Rendre le but deux fois plus large', 'Retirer tous les défenseurs du jeu', 'Autoriser à marquer sans bouger'],
      tip: 'Quand un jeu est coincé en Zone 1 (trop facile), ajouter une contrainte maligne — cible plus petite ou 3 passes — relance tout l\'intérêt !',
      takeaway: 'si un jeu inventé est trop facile, réduire la cible, ajouter un défenseur ou exiger des passes relance le défi'
    },
    rd07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX éléments indispensables que tout jeu inventé en EPS DOIT avoir avant de lancer la partie.',
      options: ['Un but clair & des limites nettes', 'Des règles simples et sûres pour tous', 'Un manuel de 40 pages à lire', 'Aucune règle de sécurité'],
      tip: 'Un bon jeu d\'EPS a des limites claires, un objectif évident et des règles simples et sûres pour passer la séance à JOUER !',
      takeaway: 'un jeu bien conçu possède un objectif clair, des limites précises et des règles simples et sûres'
    },
    rd08: {
      badge: 'Repérer les Failles',
      prompt: 'Dans ton jeu « Protège le Cône », une équipe se serre en cercle collée à son cône pour qu\'on ne puisse jamais le toucher ! Qu\'ont-ils trouvé ?',
      options: ['Une faille de règle (« exploit »)', 'Le meilleur moyen de mettre du jeu', 'Un tout nouveau sport olympique', 'Un bonus secret de points'],
      tip: 'Les testeurs adorent trouver des failles ! Ajouter une zone interdite de 2 m autour du cône règle le problème immédiatement.',
      takeaway: 'tester un jeu révèle des failles de règles qu\'on corrige facilement avec une zone interdite'
    },
    rd09: {
      badge: 'Éviter l\'Élimination',
      prompt: 'Un défaut classique des jeux de poursuite ou balle au prisonnier est l\'élimination rapide (rester assis 10 minutes sur le banc). Quelle est la meilleure solution ?',
      options: ['Réapparition ou perte d\'un point', 'Attendre 30 minutes sur le banc', 'Arrêter la partie après 10 secondes', 'Ne laisser jouer que 2 élèves'],
      tip: 'Garder tout le monde actif grâce aux réapparitions, délivrances par un coéquipier ou scores par points garde l\'énergie au top !',
      takeaway: 'remplacer l\'élimination définitive par des réapparitions ou des points garde toute la classe active'
    },
    rd10: {
      badge: 'Risque / Récompense',
      prompt: 'Pourquoi les grands jeux incluent-ils souvent un choix RISQUE-RÉCOMPENSE (comme le tir à 3 points ou une cible bonus plus difficile) ?',
      options: ['Crée tactique & remontées folles', 'Force tous les joueurs à faire pareil', 'Rend le score impossible à compter', 'Supprime toute stratégie de jeu'],
      tip: 'Les options risque-récompense enrichissent la tactique et gardent le suspense vivant jusqu\'aux dernières secondes !',
      takeaway: 'les choix risque-récompense ajoutent de la stratégie et permettent des remontées passionnantes'
    },
    rd11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la création de Jeux Créatifs est FAUSSE ?',
      options: ['Plus les règles sont compliquées, mieux c\'est', 'Des règles simples créent de riches choix', 'Tester et ajuster corrige les failles', 'STEP = Space, Task, Equipment, People'],
      tip: 'Des règles trop compliquées bloquent tout — les meilleurs jeux au monde (football, échecs, loup) ont des règles simples mais profondes !',
      takeaway: 'les grands jeux reposent sur des règles simples et claires qui créent des choix riches'
    },
    rd12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le graphique des Zones de Défi est FAUSSE ?',
      options: ['Un jeu sans aucune difficulté (Zone 1) captive', 'La Zone 2 équilibre niveau et défi (Flow)', 'En Zone 3 (trop dur), agrandir la cible aide', 'Les règles maintiennent le jeu en Zone 2'],
      tip: 'Sans aucun défi (Zone 1), on s\'ennuie très vite — exactement comme un jeu vidéo avec des codes d\'invincibilité infinis !',
      takeaway: 'un jeu sans défi devient vite ennuyeux ; des règles bien réglées gardent le jeu dans la zone de Flow'
    },
    gs01: {
      badge: 'Définir le Sport',
      prompt: 'En EPS, quelle formule simple utilise-t-on pour définir un SPORT ?',
      options: ['Compétition + Habileté physique', 'Regarder la TV + Manger snacks', 'Hasard pur + Rester assis', 'Courir seul sans aucun objectif'],
      tip: 'Compétition + Habileté physique (dans des règles communes) est la base qui distingue le sport des jeux de hasard pur !',
      takeaway: 'en EPS, on définit classiquement un sport par la formule Compétition + Habileté physique dans des règles communes'
    },
    gs02: {
      badge: 'Échelle de Crawford',
      prompt: 'Observe les 3 objets de jeu (échelle de Chris Crawford dans Vsauce). Quel numéro est un JOUET — interactif et amusant, mais SANS but ni vainqueur ?',
      options: ['Objet 1 (balle / yo-yo pour le plaisir)', 'Objet 2 (Rubik\'s Cube en solo)', 'Objet 3 (deux joueurs qui s\'opposent)', 'Aucun de ces objets'],
      tip: 'Objet 1 = Jouet (interactif, sans but), Objet 2 = Puzzle (but en solo), Objet 3 = Jeu (but + adversaires qui interagissent) !',
      takeaway: 'selon Chris Crawford, un jouet est interactif sans objectif fixe, contrairement à un puzzle ou un jeu'
    },
    gs03: {
      badge: 'Origine de « Soccer »',
      prompt: 'Dans la vidéo Vsauce, quel pays a VRAIMENT inventé le mot « SOCCER » dans les années 1800 ?',
      options: ['La Grande-Bretagne (Oxford)', 'Les États-Unis d\'Amérique', 'L\'Australie (clubs Melbourne)', 'Le Brésil (universités Rio)'],
      tip: 'Surprise ! Des étudiants d\'Oxford en Angleterre ont créé « soccer » en raccourcissant AsSOCiation Football + « -er » (comme « rugger » pour rugby) !',
      takeaway: 'le mot « soccer » a été inventé en Grande-Bretagne par des étudiants d\'Oxford à partir de « Association Football »'
    },
    gs04: {
      badge: 'Réflexe Rapide',
      prompt: 'Selon la définition de Chris Crawford, un FILM ou un ROMAN est-il considéré comme un « jeu » ?',
      options: ['Non — plaisant mais PAS interactif', 'Oui — chaque film est un jeu'],
      tip: 'Les films et livres sont géniaux, mais tu ne peux pas modifier ce qui s\'y passe — un jeu doit être INTERACTIF !',
      takeaway: 'les films et romans ne sont pas des jeux car ils ne sont pas interactifs'
    },
    gs05: {
      badge: 'Puzzle vs Jeu',
      prompt: 'Observe les 3 objets. Pourquoi Chris Crawford classe-t-il le Rubik\'s Cube en solo (Objet 2) comme un PUZZLE plutôt qu\'un JEU complet (Objet 3) ?',
      options: ['Défi solo sans adversaire actif', 'Un Rubik\'s Cube n\'a pas de but', 'Les puzzles ne sont pas interactifs', 'Le Rubik\'s Cube est interdit EPS'],
      tip: 'Ajoute un but à un jouet → Défi. Défi solo → Puzzle (Objet 2). Ajoute un adversaire qui peut te gêner → Jeu (Objet 3) !',
      takeaway: 'un puzzle est un défi solo avec objectif, tandis qu\'un jeu implique des adversaires qui peuvent interférer'
    },
    gs06: {
      badge: 'Compétition vs Jeu',
      prompt: 'Dans la classification stricte de Chris Crawford, quelle différence sépare un 100 m SPRINT (Compétition) du BASKETBALL (Jeu) ?',
      options: ['On ne peut pas gêner ses rivaux', 'Un 100 m n\'a aucun vainqueur', 'Le basketball n\'a pas de règles', 'Il n\'y a aucune différence'],
      tip: 'Les deux sont de super sports ! Crawford note juste qu\'en couloir on ne gêne pas son rival (« compétition »), alors qu\'au basket on interagit direct (« jeu »).',
      takeaway: 'chez Crawford, une compétition (100 m) interdit d\'interférer avec les rivaux, tandis qu\'un jeu permet l\'interaction directe'
    },
    gs07: {
      badge: 'Choisis Deux',
      prompt: 'Avec notre formule « Sport = Compétition + Habileté physique », sélectionne DEUX activités qui remplissent clairement les DEUX critères.',
      options: ['Match de simple au Badminton', 'Course d\'athlétisme de 1500 m', 'Lancer une pièce à pile ou face', 'Lire une BD sur son canapé'],
      tip: 'Le Badminton et le 1500 m réunissent clairement compétition et habileté physique entraînée — contrairement à pile ou face (hasard pur) !',
      takeaway: 'le badminton et le 1500 m combinent compétition et habileté physique, contrairement aux jeux de pur hasard'
    },
    gs08: {
      badge: 'Débat Zone Grise',
      prompt: 'Pourquoi débat-on autant pour savoir si les ÉCHECS ou l\'ESPORT sont des « sports » selon la formule Compétition + Habileté physique ?',
      options: ['Débat sur la part physique requise', 'Aucun n\'a de règles ni vainqueur', 'Les deux se jouent sur pelouse', 'Personne n\'y joue en compétition'],
      tip: 'C\'est ce qui rend les définitions passionnantes ! Les échecs demandent endurance mentale, et l\'esport une motricité fine ultra-rapide.',
      takeaway: 'les débats sur les échecs ou l\'esport portent surtout sur la part d\'habileté physique exigée par la définition'
    },
    gs09: {
      badge: 'Argot d\'Oxford « -er »',
      prompt: 'En 1863, la FA de Londres standardise l\'« Association Football ». Comment les étudiants d\'Oxford en ont-ils fait « SOCCER » ?',
      options: ['Raccourci « Association » + « -er »', 'Nommé d\'après des chaussettes', 'Copié d\'une émission US en 1990', 'Épelé « football » à l\'envers'],
      tip: 'Regarde au milieu de as-SOC-iation ! Ajoute le suffixe à la mode d\'Oxford « -er » (comme « fiver » ou « tenner ») → « soccer » !',
      takeaway: '« soccer » vient du diminutif « soc » tiré de « Association Football » suivi du suffixe argotique d\'Oxford « -er »'
    },
    gs10: {
      badge: 'Hasard vs Talent',
      prompt: 'Compare Serpents et Échelles, Poker et Badminton sur une échelle HASARD → TALENT. Pourquoi le Badminton est-il côté « Talent » ?',
      options: ['Le talent physique décide l\'issue', 'On lance deux dés avant service', 'Serpents & Échelles fait sprinter', 'Le poker n\'a aucune part hasard'],
      tip: 'Serpents et Échelles = 100 % hasard ; Poker = mélange hasard + stratégie ; Badminton = quasi 100 % habileté physique et tactique !',
      takeaway: 'les sports se situent du côté du talent car le résultat dépend de l\'exécution physique et tactique entraînée'
    },
    gs11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'échelle de Chris Crawford (dans Vsauce) est FAUSSE ?',
      options: ['Un jouet DOIT avoir un score et vainqueur', 'Un jouet est interactif sans but fixe', 'Un puzzle est un défi solo avec un but', 'Un jeu implique des adversaires actifs'],
      tip: 'Dès qu\'on ajoute un objectif fixe et un vainqueur à un jouet, il passe au niveau supérieur : puzzle, compétition ou jeu !',
      takeaway: 'un jouet reste ouvert et interactif sans but fixe ni vainqueur'
    },
    gs12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le mot « SOCCER » et la définition du sport est FAUSSE ?',
      options: ['Les Américains ont inventé « soccer » en 1970', 'Oxford a créé « soccer » d\'Association Football', 'Le sport = Compétition + Habileté physique', 'Avant 1863, bien des jeux s\'appelaient football'],
      tip: 'Ce ne sont pas les Américains qui ont inventé « soccer », mais les Britanniques ! Les USA ont juste gardé ce surnom face au football américain.',
      takeaway: 'les Britanniques ont créé « soccer » au XIXe siècle ; les États-Unis ont simplement conservé ce surnom'
    },
    ce01: {
      badge: 'L\'Émission The Cube',
      prompt: 'Observe le Cube transparent. Dans « THE CUBE », les candidats font des tâches minuscules (lâcher une balle dans un tube ou vider un bac). Pourquoi est-ce SI prenant à regarder ?',
      options: ['Règles claires & pression créent empathie', 'Les défis exigent de soulever un bus', 'Personne ne comprend ce qu\'il faut faire', 'Le cube est tout noir sans visibilité'],
      tip: 'Même vider un bac de balles devient un suspense insoutenable quand tout le monde comprend la règle et ressent le trac du candidat !',
      takeaway: 'dans « The Cube », des tâches simples créent une forte empathie car les règles sont limpides et la pression visible'
    },
    ce02: {
      badge: 'Empathie en Jeu',
      prompt: 'Quand un candidat dans « The Cube » (ou un camarade au lancer franc) rate à 1 cm près et que toute la salle fait « OOOH ! », quel sentiment humain est-ce ?',
      options: ['L\'empathie — ressentir sa tension', 'Un ennui total devant le jeu', 'Une faim soudaine en salle', 'L\'oubli complet des règles'],
      tip: 'Les jeux nous permettent de vivre ensemble suspense, empathie et joie — même pour un petit défi de 5 secondes !',
      takeaway: 'regarder quelqu\'un tenter un défi serré déclenche une vraie empathie en nous mettant à sa place'
    },
    ce03: {
      badge: 'Feedback Immédiat',
      prompt: 'Dans la vidéo Vsauce, pourquoi les sports d\'équipe paraissent-ils si clairs et satisfaisants comparés à la vraie vie ?',
      options: ['Règles nettes & retour immédiat', 'Les sports d\'équipe sont sans règle', 'Personne ne compte jamais score', 'Les matchs durent 10 années'],
      tip: 'Dans la vie, on attend parfois des années pour voir le résultat d\'un choix — en jeu, maillots et règles donnent la réponse TOUT DE SUITE !',
      takeaway: 'les jeux sont si satisfaisants grâce aux règles claires, aux équipes identifiables et au retour immédiat'
    },
    ce04: {
      badge: 'Réflexe Rapide',
      prompt: 'Faut-il un stade géant ou du matériel hors de prix pour créer un défi captivant façon « The Cube » en cours d\'EPS ?',
      options: ['Non — matériel simple + règle claire suffit !', 'Oui — impossible sans matériel à millions'],
      tip: 'Un cône, une balle de tennis, un chrono et une règle maligne suffisent à faire encourager toute une classe d\'EPS !',
      takeaway: 'un matériel simple combiné à des règles claires crée autant de suspense qu\'une émission télévisée'
    },
    ce05: {
      badge: 'BIRGing !',
      prompt: 'Dans la vidéo Vsauce, quand ton équipe gagne un trophée et que les fans crient « ON A GAGNÉ ! » (depuis leur canapé !), les psychologues appellent ça BIRGing. Que signifie BIRG ?',
      options: ['Basking In Reflected Glory', 'Basketball In Rainy Gyms', 'Big Indoor Running Games', 'Bouncing In Round Goals'],
      tip: 'BIRGing (se dorer dans la gloire reflétée) est un réflexe humain drôle et normal — soutenir une équipe crée un vrai sentiment d\'appartenance !',
      takeaway: 'le BIRGing (Basking In Reflected Glory) désigne les supporters qui disent « ON a gagné ! » pour partager la fierté d\'une victoire'
    },
    ce06: {
      badge: 'CORFing !',
      prompt: 'Quel est l\'opposé drôle du BIRGing (aussi dans Vsauce) — quand ton équipe perd 5–0 et qu\'on dit soudain « ILS ont mal joué... je ne les suivais même pas » ?',
      options: ['CORFing (Cutting Off Failure)', 'Applaudir encore plus fort', 'Marquer un but contre son camp', 'Demander un temps mort direct'],
      tip: 'Observe le changement de pronom ! Victoire = « ON a gagné ! » (BIRGing). Défaite = « ILS ont perdu ! » (CORFing — se couper de l\'échec) !',
      takeaway: 'le CORFing (Cutting Off Reflected Failure) consiste à prendre ses distances (« ILS ont perdu ») après une défaite'
    },
    ce07: {
      badge: 'Le Cercle Magique',
      prompt: 'Les créateurs parlent du « CERCLE MAGIQUE » — la frontière où un but inventé (envoyer un ballon entre deux poteaux) devient soudain très important. Pourquoi cela marche-t-il ?',
      options: ['Chacun accepte de jouer le jeu', 'De vrais sorciers lancent un sort', 'Toutes les lumières sont éteintes', 'Personne ne se soucie du score'],
      tip: 'Entre dans le Cercle Magique et faire rebondir une balle dans un gobelet compte vraiment — sors-en, et on sourit en se serrant la main !',
      takeaway: 'le « Cercle Magique » est l\'accord partagé d\'accepter les règles et objectifs d\'un jeu comme importants pendant la partie'
    },
    ce08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX ingrédients qui rendent un défi physique simple façon « The Cube » hyper stressant à regarder.',
      options: ['Un compte à rebours ou essais limités', 'Une cible réussite/échec visible de tous', 'Des règles secrètes cachées au public', 'Essais illimités sans aucun chrono'],
      tip: 'Vies limitées + cible visible de tous transforment même l\'empilement de 5 blocs en vrai thriller !',
      takeaway: 'des essais limités ou un chrono associés à une cible visuelle claire créent un fort suspense'
    },
    ce09: {
      badge: 'Pression Réelle',
      prompt: 'Dans « The Cube », arrêter un chrono caché à 10,0 s semble tout bête — pourtant les mains des candidats tremblent ! Pourquoi ?',
      options: ['Public & enjeu déclenchent adrénaline', 'Le chronomètre pèse plus de 30 kilos', 'Le cube est maintenu glacé à −5 °C', 'Les candidats jouent un rôle écrit'],
      tip: 'Notre cerveau réagit aux regards et à l\'enjeu par une vraie montée d\'adrénaline — garder son calme sous pression est une vraie qualité sportive !',
      takeaway: 'un enjeu visible et un public déclenchent une vraie adrénaline même sur une tâche simple'
    },
    ce10: {
      badge: 'Plaisir Spectateur',
      prompt: 'En Jeux Créatifs, si tes camarades regardent ton jeu inventé depuis le banc, qu\'est-ce qui rend un jeu PASSIONNANT À REGARDER autant qu\'à jouer ?',
      options: ['Score visible & matchs serrés', 'Chuchoter en cercle 10 minutes', 'Garder le score secret jusqu\'au soir', 'Une équipe qui gagne 40–0 toujours'],
      tip: 'Une action lisible, un score visible et des retournements de situation captivent le public et créent de l\'empathie !',
      takeaway: 'un jeu est passionnant à regarder quand le score est visible, les règles lisibles et le duel serré'
    },
    ce11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur « The Cube », le BIRGing et le CORFing est FAUSSE ?',
      options: ['BIRGing = nier son équipe après VICTOIRE', 'BIRGing = dire « ON a gagné ! » en victoire', 'CORFing = dire « ILS ont perdu ! » en défaite', 'Les défis de The Cube créent de l\'empathie'],
      tip: 'On fait du BIRGing après une VICTOIRE (« ON a gagné ! ») et du CORFing après une DÉFAITE (« ILS ont perdu ! ») — pas l\'inverse !',
      takeaway: 'les supporters font du BIRGing (« ON a gagné ! ») après une victoire et du CORFing (« ILS ont perdu ! ») après une défaite'
    },
    ce12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur notre attachement aux jeux est FAUSSE ?',
      options: ['Un but inventé empêche toute vraie émotion', 'Des règles claires donnent un plaisir rapide', 'Soutenir une équipe crée de l\'appartenance', 'Le Cercle Magique repose sur l\'accord commun'],
      tip: 'Même si l\'objectif est inventé, l\'excitation, l\'esprit d\'équipe et l\'empathie ressentis dans un jeu sont 100 % réels !',
      takeaway: 'même si l\'objectif d\'un jeu est inventé, l\'émotion, l\'appartenance et l\'empathie ressenties sont bien réelles'
    },
    hp01: {
      badge: 'Nés pour Jouer',
      prompt: 'Les humains sont-ils les SEULS êtres vivants sur Terre à jouer pour le plaisir ?',
      options: ['Non — bien des mammifères jouent', 'Oui — aucun animal ne joue jamais', 'Seuls les poissons rouges jouent', 'Seuls les robots jouent parfois'],
      tip: 'Le jeu est inscrit dans la nature ! Chiots, dauphins, loutres et corbeaux jouent — et les humains y ont ajouté des règles complexes.',
      takeaway: 'le jeu existe chez de nombreux mammifères et oiseaux, et les humains l\'ont structuré en jeux et sports'
    },
    hp02: {
      badge: 'Jeu & Cerveau',
      prompt: 'Selon la science évoquée dans Vsauce, en plus de faire bouger notre corps, que développe AUSSI le jeu — surtout quand on est jeune ?',
      options: ['Notre cerveau & nos liens sociaux', 'Uniquement nos ongles de mains', 'Absolument rien d\'autre', 'Il réduit notre curiosité'],
      tip: 'Le jeu entraîne le corps ET le cerveau — en apprenant à s\'adapter, lire ses partenaires, improviser et résoudre des problèmes !',
      takeaway: 'le jeu développe à la fois le corps et le cerveau, en stimulant coordination, créativité et compétences sociales'
    },
    hp03: {
      badge: 'Culture Universelle',
      prompt: 'Les archéologues et historiens ont-ils retrouvé des jeux dans presque TOUTES les cultures humaines de l\'histoire ?',
      options: ['Oui — jouer est universellement humain', 'Non — les jeux datent de 1995', 'Seulement dans deux pays d\'Europe', 'Jamais avant les jeux vidéo'],
      tip: 'Des dés antiques et terrains de balle jusqu\'aux JO modernes, chaque culture humaine a inventé des jeux pour se rassembler !',
      takeaway: 'inventer et jouer à des jeux est un trait universel de toutes les cultures humaines'
    },
    hp04: {
      badge: 'Réflexe Rapide',
      prompt: 'Jouer à un jeu amical avec quelqu\'un qui parle une AUTRE langue peut-il tout de suite créer du lien ?',
      options: ['Oui — le jeu est un langage universel !', 'Non — impossible sans la même langue'],
      tip: 'Lance un ballon ou un jeu de poursuite dans une école internationale comme le CDL, et tout le monde se comprend en 5 secondes !',
      takeaway: 'les jeux et le sport forment un langage universel qui relie des personnes de langues différentes'
    },
    hp05: {
      badge: 'Besoins Humains (Maslow)',
      prompt: 'Dans Vsauce, pourquoi les animaux sauvages ne jouent-ils que lorsqu\'ils sont en sécurité et nourris (lien avec la pyramide de Maslow) ?',
      options: ['Une fois en sécurité, on cherche sens/joie', 'Les animaux affamés adorent les échecs', 'Le jeu ne sert qu\'à s\'endormir vite', 'Les besoins vitaux ne comptent pas'],
      tip: 'Maslow a montré qu\'une fois la sécurité assurée, on cherche appartenance, confiance, créativité et maîtrise — ce que les jeux offrent !',
      takeaway: 'une fois les besoins de sécurité satisfaits, les jeux répondent à des besoins d\'appartenance, de maîtrise et de joie'
    },
    hp06: {
      badge: 'Terrain d\'Entraînement Sûr',
      prompt: 'Pourquoi un jeu est-il un si bon « bac à sable sûr » pour apprendre à gérer frustration, défaite et rebond ?',
      options: ['On exerce sa résilience sans danger', 'Parce que personne ne perd en EPS', 'Car on peut crier sur l\'arbitre', 'Parce qu\'un jeu est sans émotion'],
      tip: 'Perdre un match serré en EPS pique 30 secondes, puis on se serre la main et on réessaie — entraînant la résilience en toute sécurité !',
      takeaway: 'les jeux offrent un cadre sûr à faible enjeu pour exercer la résilience et le contrôle des émotions'
    },
    hp07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vraies récompenses psychologiques que les jeux collectifs actifs apportent aux humains.',
      options: ['Appartenance & esprit d\'équipe', 'Compétence & plaisir de progresser', 'Fortune garantie toute sa vie', 'Ne jamais bouger un seul muscle'],
      tip: 'La théorie de l\'autodétermination met en avant l\'Appartenance, la Compétence et l\'Autonomie — toutes trois présentes en Jeux Créatifs !',
      takeaway: 'les jeux collectifs actifs apportent appartenance, esprit d\'équipe et satisfaction de progresser'
    },
    hp08: {
      badge: 'Briser les Clichés',
      prompt: 'Dans Vsauce, Michael se moque des vieux clichés opposant « sportifs » (jocks) et « intellos » (nerds). Quel est son vrai message ?',
      options: ['Les deux mobilisent cerveau & plaisir', 'Il faut choisir un seul camp à vie', 'Les sportifs n\'utilisent pas leur tête', 'Les élèves studieux fuient l\'EPS'],
      tip: 'Les grands athlètes utilisent stratégie, géométrie et décisions rapides — et créer des Jeux Créatifs mobilise AUTANT le cerveau que le corps !',
      takeaway: 'l\'opposition « sportifs vs intellos » est un mythe : jeux et sports unissent habileté physique et stratégie'
    },
    hp09: {
      badge: 'Jeux vs Vraie Vie',
      prompt: 'Dans la vidéo Vsauce, pourquoi Michael prévient-il que les jeux peuvent parfois favoriser la procrastination si on n\'y prend garde ?',
      options: ['Ils offrent des récompenses plus rapides', 'Ils font oublier comment marcher', 'Ils n\'apportent aucune récompense', 'La vraie vie n\'a aucun vrai défi'],
      tip: 'Les jeux sont géniaux car le retour est instantané — le savoir aide à en profiter en équilibre avec le sommeil, les études et le sport !',
      takeaway: 'parce que les jeux offrent des récompenses plus rapides que la vraie vie, un bon équilibre évite la procrastination'
    },
    hp10: {
      badge: 'Motivation Intrinsèque',
      prompt: 'Quand tu continues à jouer à un jeu inventé à la récréation juste parce que c\'est FUN et captivant (sans note ni trophée), de quelle motivation s\'agit-il ?',
      options: ['Motivation intrinsèque (pur plaisir)', 'Punition extrinsèque du professeur', 'Zéro motivation particulière', 'Obligation scolaire forcée'],
      tip: 'La motivation intrinsèque — jouer simplement pour le plaisir du défi — est le carburant secret d\'une vie active !',
      takeaway: 'jouer uniquement pour le plaisir et le défi relève de la motivation intrinsèque, moteur d\'une activité durable'
    },
    hp11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le jeu et la nature humaine est FAUSSE ?',
      options: ['Adulte, le jeu perd toute valeur humaine', 'Le jeu nourrit créativité & lien social', 'Les jeunes mammifères jouent en sécurité', 'Des règles claires récompensent le cerveau'],
      tip: 'Les adultes jouent aussi — vélo, tennis, jeux de société ou tribunes de stade — le jeu garde les humains actifs et reliés à tout âge !',
      takeaway: 'le jeu reste précieux pour la santé, la joie et le lien social tout au long de la vie adulte'
    },
    hp12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation tirée de Vsauce (« Why Do We Play Games? ») est FAUSSE ?',
      options: ['Les animaux jouent SURTOUT en danger/faim', 'Ils jouent surtout une fois en sécurité', 'La vraie vie a un retour plus flou qu\'un jeu', 'On invente des jeux pour des buts clairs'],
      tip: 'Des animaux stressés ou affamés pensent à survivre — le jeu s\'épanouit quand les besoins vitaux sont comblés !',
      takeaway: 'animaux et humains jouent lorsque leurs besoins de sécurité sont comblés, pas en situation de crise'
    },
    sp01: {
      badge: 'Pourquoi Tricher Gâche Tout',
      prompt: 'Si tu triches en cachette dans un jeu inventé en EPS (mordre la ligne, cacher un point) et « gagnes », pourquoi cela GÂCHE-T-IL le jeu même pour TOI ?',
      options: ['Tu as contourné le vrai défi', 'Tricher rend le jeu plus difficile', 'Tout le monde adore les tricheurs', 'Cela rend les règles plus justes'],
      tip: 'Souviens-toi de Bernard Suits : le but d\'un jeu est de surmonter l\'obstacle ! Tricher retire tout le mérite et le plaisir de la victoire.',
      takeaway: 'tricher contourne l\'obstacle qui donne son sens au jeu, gâchant la réussite même pour le tricheur'
    },
    sp02: {
      badge: 'Savoir Gagner',
      prompt: 'Ton équipe vient de gagner un match très serré dans le jeu inventé par un camarade. Quelle est la MEILLEURE réaction fair-play au coup de sifflet ?',
      options: ['Serrer la main & remercier l\'adversaire', 'Se moquer de l\'autre équipe en riant', 'Donner un coup de pied au matériel', 'Partir en ignorant tout le monde'],
      tip: 'Gagner avec humilité et remercier ses adversaires garde le jeu agréable pour tous — et donne envie de rejouer !',
      takeaway: 'le fair-play consiste à gagner avec humilité, serrer la main et remercier ses adversaires'
    },
    sp03: {
      badge: 'Auto-Arbitrage',
      prompt: 'En Jeux Créatifs, il n\'y a souvent pas d\'arbitre : on s\'auto-arbitre ! Si la balle effleure ton pied avant de sortir et que personne n\'a vu, que faire ?',
      options: ['Être honnête et l\'annoncer toi-même', 'Faire comme si de rien n\'était', 'Accuser le coéquipier le plus proche', 'Arrêter le jeu et quitter la salle'],
      tip: 'Annoncer honnêtement ses propres fautes force le respect de toute la classe et rend les matchs fluides et justes !',
      takeaway: 'un auto-arbitrage honnête — annoncer ses propres touches ou fautes — bâtit la confiance et l\'équité'
    },
    sp04: {
      badge: 'Réflexe Rapide',
      prompt: 'En cas de petit désaccord de règle sans arbitre, « Pierre-Papier-Ciseaux » ou rejouer le point est-il un moyen juste et rapide de trancher ?',
      options: ['Oui — rapide, juste & relance le jeu !', 'Non — débattre 10 minutes en criant'],
      tip: 'Un rapide Pierre-Papier-Ciseaux ou un point rejoué règle un doute 50–50 en 3 secondes sans gâcher le temps d\'EPS !',
      takeaway: 'trancher un doute 50–50 avec Pierre-Papier-Ciseaux ou un point rejoué garde le jeu juste et fluide'
    },
    sp05: {
      badge: 'Jeu Inclusif',
      prompt: 'Dans ton jeu collectif inventé, deux élèves très à l\'aise gardent toujours la balle pendant que d\'autres ne la touchent pas. Quelle règle rend le jeu PLUS INCLUSIF ?',
      options: ['Exiger 3 partenaires avant de marquer', 'Interdire totalement toutes les passes', 'Dire aux plus discrets de regarder', 'Donner double point au plus rapide'],
      tip: 'Des règles d\'inclusion malignes (comme 3 touches de coéquipiers différents avant de marquer) intègrent toute l\'équipe !',
      takeaway: 'des règles inclusives, comme exiger plusieurs coéquipiers avant de marquer, font participer tout le monde'
    },
    sp06: {
      badge: 'Équilibrer les Équipes',
      prompt: 'À la mi-temps d\'un jeu d\'EPS, l\'équipe A mène 9–1 car les équipes sont déséquilibrées. Quel est le MEILLEUR réflexe fair-play ?',
      options: ['Échanger 1–2 joueurs ou mettre handicap', 'Continuer à écraser 25–1 toute l\'heure', 'Arrêter le cours d\'EPS plus tôt', 'Faire jouer l\'équipe B yeux bandés'],
      tip: 'Rééquilibrer les équipes (ou ajouter un défi créatif à l\'équipe qui mène) remet TOUT le monde dans la zone de Flow !',
      takeaway: 'rééquilibrer des équipes inégales ou ajouter un handicap créatif relance un match juste et passionnant'
    },
    sp07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX signes de VRAI FAIR-PLAY lorsque ton équipe est en train de PERDRE un match difficile.',
      options: ['Rester impliqué & encourager son équipe', 'Féliciter sincèrement les vainqueurs', 'Jeter son chasuble au sol en râlant', 'Accuser les règles, la balle et le sol'],
      tip: 'Sourire quand on gagne est facile — le vrai esprit sportif brille surtout quand on reste positif et digne dans la défaite !',
      takeaway: 'le vrai fair-play dans la défaite consiste à rester positif, éviter les reproches et féliciter les vainqueurs'
    },
    sp08: {
      badge: 'Esprit du Jeu',
      prompt: 'L\'Ultimate Frisbee se joue partout dans le monde — même aux Mondiaux — SANS arbitre, grâce au « SPIRIT OF THE GAME ». Qu\'est-ce que cela signifie ?',
      options: ['Chacun est responsable du jeu juste', 'Il n\'existe aucune règle officielle', 'Celui qui crie le plus fort a raison', 'Seuls les coachs touchent le disque'],
      tip: 'L\'Esprit du Jeu prouve que collégiens et champions du monde peuvent mener des matchs justes quand chacun assume le fair-play !',
      takeaway: 'le « Spirit of the Game » signifie que chaque joueur est responsable de connaître les règles et de jouer loyalement'
    },
    sp09: {
      badge: 'Attitude Ludique',
      prompt: 'Le philosophe Bernard Suits appelle l\'état d\'esprit nécessaire pour jouer loyalement la « LUSORY ATTITUDE » (attitude ludique). Que signifie cette expression ?',
      options: ['Accepter les règles pour que le jeu vive', 'Chercher à contourner toutes les règles', 'Refuser tout jeu qui a des règles', 'Ne jouer que si on gagne à coup sûr'],
      tip: 'Sans « attitude ludique » (accepter volontairement les règles), aucun jeu ne tient debout — le fair-play fait littéralement exister le jeu !',
      takeaway: 'l\'« attitude ludique » consiste à accepter volontairement les règles pour que le jeu existe et reste plaisant'
    },
    sp10: {
      badge: 'Feedback Constructif',
      prompt: 'Un autre groupe vient de faire tester son tout nouveau Jeu Créatif, mais une règle était un peu floue. Quelle est la MEILLEURE façon de donner ton retour ?',
      options: ['Un point fort + une piste précise', 'Dire que c\'est nul sans rien proposer', 'Ignorer totalement leur groupe', 'Réécrire tout leur jeu sans demander'],
      tip: 'Un retour bienveillant et précis (« Le cône bonus était top — et si on ajoutait une zone de 2 m autour ? ») fait progresser chaque créateur !',
      takeaway: 'un retour constructif souligne ce qui a bien fonctionné et propose une amélioration précise et respectueuse'
    },
    sp11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le fair-play et l\'esprit sportif est FAUSSE ?',
      options: ['Le fair-play ne compte qu\'avec un arbitre', 'Le vrai fair-play vaut même sans témoin', 'Aider un rival qui tombe montre du respect', 'Féliciter un beau coup embellit le match'],
      tip: 'La vraie intégrité se voit surtout quand AUCUN arbitre ne regarde — c\'est le cœur des jeux auto-arbitrés en EPS !',
      takeaway: 'le vrai fair-play consiste à respecter les règles et les adversaires même lorsqu\'aucun arbitre ne regarde'
    },
    sp12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur des Jeux Créatifs inclusifs est FAUSSE ?',
      options: ['Un bon jeu n\'amuse que les 2 plus rapides', 'Varier les rôles permet à tous de briller', 'Adapter le matériel rend le jeu accueillant', 'Équilibrer les équipes relance le plaisir'],
      tip: 'La marque d\'un super Jeu Créatif, c\'est que CHAQUE élève — peu importe son gabarit ou son expérience — trouve un rôle utile et s\'amuse !',
      takeaway: 'un jeu d\'EPS bien pensé offre un rôle utile, sûr et plaisant à chaque élève de la classe'
    }
  }
};
