// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Volleyball — mss/volleyball/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Volleyball',
  reflectionTitle: 'RÉFLEXION VOLLEYBALL',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏐 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Volleyball ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Volleyball →',
    refCalloutSub: "L'essentiel des 5 axes (gestes clés, 3 touches & rotation, règles, sciences et volley assis) avant de commencer.",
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
    diaryHeader: "🏐 Volleyball — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. L'angle du plateau de manchette et l'effet Magnus se relient aux Sciences, 9 m × 9 m = 81 m² aux Maths, et la puissance/réaction au Panthers Challenge...",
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
    skills_technique: '1. Gestes Clés & Technique (12)',
    tactics_rotation: '2. 3 Touches, Rotation & Tactique (12)',
    rules_safety: '3. Règles, Score & Sécurité (12)',
    links_fitness: '4. Liens Sciences, Maths & Forme (12)',
    world_sitting: '5. Monde du Volley & Volley Assis (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Compteur 3 Touches', prompt: "Observe un terrain pendant 20 secondes : compte combien d'échanges construisent en 3 touches (Manchette → Passe → Attaque) !" },
    { emoji: '🗣️', title: 'Détective Communication', prompt: "Écoute les terrains pendant 20 secondes : repère UNE équipe qui annonce « J'ai ! » tôt et fort pour éviter les ballons perdus au milieu." },
    { emoji: '🎯', title: 'Contrôle Plateau & Fenêtre', prompt: "Forme ton plateau plat de manchette 5 secondes, puis lève les mains au-dessus du front pour vérifier ta fenêtre en triangle !" },
    { emoji: '🔄', title: 'Observateur de Rotation', prompt: "Regarde une équipe récupérer le service : vérifie que tous les joueurs tournent d'UN poste dans le sens horaire vers le Poste 1 !" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Core Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏐</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Repères Techniques</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Gestes Clés &amp; Technique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Attente &amp; Manchette :</strong> Genoux fléchis, poids sur l'avant-pied ; plateau plat sur les avant-bras tendus — pousse avec les jambes sans balancer les bras au-dessus des épaules.</li>
        <li>• <strong>Passe, Service, Smash &amp; Contre :</strong> Passe haute = triangle au-dessus du front du bout des doigts ; Service cuillère = ballon tenu stable à la hanche ; Service tennis = lancer devant l'épaule ; Smash = fouetter main ouverte (topspin) ; Contre = saut vertical mains larges.</li>
      </ul>
    </div>

    <!-- 2. 3-Touch Play, Rotation & Tactics -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔄</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Jeu Collectif &amp; Espace</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">3 Touches, Rotation &amp; Tactique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Séquence en 3 Touches &amp; Règle EPS :</strong> Construire <strong>Manchette → Passe haute → Smash</strong>. Dans notre jeu aménagé où bloquer la 1re balle est autorisé, il faut <strong>obligatoirement passer à un coéquipier ensuite</strong> — jamais renvoyer directement !</li>
        <li>• <strong>Rotation &amp; Communication :</strong> Tourner <strong>d'un poste dans le sens horaire</strong> uniquement en récupérant le service (Poste 1 = serveur arrière droit). Annoncer <strong>« J'ai ! »</strong> tôt, couvrir l'attaquant et viser les coins ou intervalles.</li>
      </ul>
    </div>

    <!-- 3. Rules, Scoring & Safety -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">📋</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Règles &amp; Fair-Play</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Règles, Score &amp; Sécurité</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Score &amp; Touches :</strong> Point à chaque échange (sets en <strong>25 points, 2 d'écart</strong> ; 5e set en 15). <strong>3 touches max</strong> par camp (le <strong>contre ne compte pas</strong> en salle !).</li>
        <li>• <strong>Lignes, Filet &amp; Sécurité :</strong> Ballon sur la ligne = <strong>BON (IN)</strong> ; passage entre les mires ; service touchant le filet et sauvetage propre du pied autorisés. Crier <strong>« Ballon ! »</strong> si une balle étrangère roule sur le terrain et toujours rendre le ballon <strong>en le faisant rouler sous le filet</strong>.</li>
      </ul>
    </div>

    <!-- 4. Cross-Curricular Links & Fitness -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Physique, Maths &amp; Panthers</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens Interdisciplinaires &amp; Forme</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sciences &amp; Maths :</strong> La passe haute donne du temps ; l'inclinaison du plateau contrôle le rebond ; le topspin crée l'<strong>effet Magnus</strong> ; le service flottant dévie par turbulence ; demi-terrain = 9 m × 9 m = <strong>81 m²</strong>.</li>
        <li>• <strong>Forme &amp; Loi de Hick :</strong> Liens avec <strong>Puissance (SLJ), Agilité, Coordination et Temps de Réaction</strong> — le passeur utilise la loi de Hick pour piéger le contre adverse.</li>
      </ul>
    </div>

    <!-- 5. World of Volleyball & Sitting Volleyball -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Histoire, Suisse &amp; Inclusion</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Monde du Volley &amp; Volley Assis</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Histoire &amp; Suisse :</strong> Inventé en <strong>1895</strong> par William G. Morgan (<em>Mintonette</em>) ; siège de la <strong>FIVB</strong> à <strong>Lausanne, Suisse</strong> ; les Suissesses <strong>Tanja Hüberli &amp; Nina Brunner</strong> ont remporté le bronze olympique en beach-volley à Paris 2024 (2 contre 2).</li>
        <li>• <strong>Volley Assis &amp; Libéro :</strong> Sport paralympique depuis 1980 (10 m × 6 m, filet bas, bassin au sol, et <strong>contrer le service EST autorisé</strong> !). Le <strong>Libéro</strong> porte un maillot distinct comme spécialiste défensif arrière.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    sk01: {
      badge: 'Manchette (Dig)',
      prompt: 'Lors d\'une MANCHETTE (forearm dig), sur quelle partie des bras le ballon doit-il rebondir ?',
      options: ['Plateau plat des avant-bras juste au-dessus des poignets', 'Les poings fermés en balançant fort', 'Les coudes pliés collés à la poitrine', 'Le dos des doigts'],
      tip: 'Verrouille les coudes tendus et serre les poignets pour former un plateau plat et stable sur les avant-bras !',
      takeaway: 'en manchette, le ballon rebondit sur un plateau plat formé par les avant-bras tendus au-dessus des poignets'
    },
    sk02: {
      badge: 'Passe Haute (Set)',
      prompt: 'Pour une PASSE HAUTE (set), quelle forme doivent dessiner tes pouces et index au-dessus du front ?',
      options: ['Un triangle (« fenêtre ») en poussant du bout des doigts', 'Deux poings fermés à hauteur de taille', 'Paumes plates qui frappent vers le bas', 'Doigts croisés et serrés'],
      tip: 'Regarde le ballon à travers la « fenêtre en triangle » au-dessus du front et pousse en douceur avec la pulpe des doigts !',
      takeaway: 'la passe haute forme un triangle au-dessus du front et pousse le ballon avec la pulpe des doigts'
    },
    sk03: {
      badge: 'Position d\'Attente',
      prompt: 'À quoi ressemble une bonne POSITION D\'ATTENTE avant de réceptionner un service ou une attaque ?',
      options: ['Pieds écartés, genoux fléchis, poids sur l\'avant-pied, mains prêtes', 'Debout jambes tendues, bras croisés', 'Assis sur les talons en regardant le sol', 'Sur un pied dos au filet'],
      tip: 'Bas sur les appuis et sur l\'avant-pied, tu peux démarrer instantanément dans n\'importe quelle direction !',
      takeaway: 'la position d\'attente garde les genoux fléchis, le poids sur l\'avant-pied et les mains prêtes devant soi'
    },
    sk04: {
      badge: 'Réflexe Rapide',
      prompt: 'En MANCHETTE, la poussée du ballon doit-elle surtout venir de l\'extension des JAMBES ou d\'un grand balancement des bras au-dessus des épaules ?',
      options: ['Extension fluide des jambes (bras stables)', 'Grand balancement des bras au-dessus de la tête'],
      tip: 'Balancer les bras trop haut envoie le ballon au plafond ou dehors — garde le plateau stable et pousse avec les jambes !',
      takeaway: 'une manchette précise tire sa poussée de l\'extension des jambes plutôt que d\'un grand balancement des bras'
    },
    sk05: {
      badge: 'Service Cuillère',
      prompt: 'Au SERVICE CUILLÈRE (underarm), quelle erreur fréquente fait rater le ballon ou l\'envoie de côté ?',
      options: ['Lancer le ballon trop haut au lieu de le tenir stable à hauteur de hanche', 'Avancer le pied opposé', 'Frapper avec la paume ou le poing fermé', 'Accompagner le geste vers la cible'],
      tip: 'Tiens le ballon immobile dans la main opposée à hauteur de hanche et frappe directement sans grand lancer !',
      takeaway: 'un service cuillère régulier maintient le ballon stable à hauteur de hanche avec un accompagnement vers la cible'
    },
    sk06: {
      badge: 'Service Tennis',
      prompt: 'Lors d\'un SERVICE TENNIS (overarm), où dois-tu lancer le ballon pour le frapper bras tendu ?',
      options: ['Devant l\'épaule de frappe, juste au-dessus du bras tendu', 'Deux mètres derrière la tête', 'Du côté du bras opposé', 'À hauteur des genoux'],
      tip: 'Un lancer maîtrisé juste devant l\'épaule de frappe permet d\'avancer dans la balle et de frapper main ouverte et ferme !',
      takeaway: 'le service tennis repose sur un lancer régulier juste devant l\'épaule de frappe, bras tendu'
    },
    sk07: {
      badge: 'Trajectoires',
      prompt: 'Observe les 3 panneaux de trajectoires. Quel panneau montre une PASSE HAUTE (cloche haute donnant le temps au coéquipier d\'attaquer) ?',
      options: ['Panneau 1', 'Panneau 2', 'Panneau 3', 'Aucun panneau'],
      tip: 'Le Panneau 1 montre la cloche haute d\'une passe, le 2 la manchette, et le 3 le smash plongeant !',
      takeaway: 'une bonne passe haute décrit une cloche élevée qui laisse au coéquipier le temps d\'attaquer'
    },
    sk08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères techniques clés pour un CONTRE (block) efficace et sûr au filet.',
      options: ['Sauter à la verticale (sans plonger dans le filet)', 'Écarter les doigts et gainer les mains au-dessus du filet', 'Frapper le filet vers le bas avec les bras', 'Sauter vers l\'avant sous le filet'],
      tip: 'Saute bien verticalement avec les mains larges et gainées, sans jamais toucher le filet ni retomber sous les pieds adverses !',
      takeaway: 'un bon contre exige un saut vertical, des mains larges et gainées, sans toucher le filet'
    },
    sk09: {
      badge: 'Mécanique du Smash',
      prompt: 'Observe le Panneau 3 (SMASH plongeant). Quelle action du poignet au sommet du saut fait plonger le ballon dans le terrain adverse au lieu de sortir ?',
      options: ['Fouetter main ouverte par-dessus le ballon (effet lifté / topspin)', 'Pousser le ballon vers le haut du bout des doigts', 'Frapper sous le ballon poing fermé', 'Garder le poignet bloqué en arrière'],
      tip: 'Frapper haut main ouverte en fouettant le poignet crée un effet lifté (topspin) qui fait plonger la balle dans le terrain !',
      takeaway: 'fouetter le poignet main ouverte sur un smash crée un topspin qui fait plonger le ballon dans le terrain'
    },
    sk10: {
      badge: 'Orientation du Plateau',
      prompt: 'Un service rapide arrive sur ta droite. Comment orienter ta MANCHETTE proprement vers ton passeur au milieu du filet ?',
      options: ['Se déplacer vite et orienter le plateau plat vers le passeur', 'Tendre un seul bras et donner un coup de poignet', 'Tourner le dos au filet', 'Plier les coudes pour bloquer le ballon'],
      tip: 'Place-toi derrière la balle et oriente tes épaules et ton plateau plat vers le passeur — la balle repart dans l\'axe du plateau !',
      takeaway: 'orienter ses épaules et son plateau plat d\'avant-bras vers le passeur assure une réception précise'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la PASSE HAUTE est FAUSSE ?',
      options: ['Laisser le ballon reposer dans les paumes avant de le relancer', 'Toucher le ballon proprement au-dessus du front', 'Pousser de façon coordonnée avec jambes et bras', 'Former une fenêtre en triangle avec pouces et index'],
      tip: 'Laisser la balle reposer dans les paumes est une faute de « porté » — le contact doit être vif sur la pulpe des doigts !',
      takeaway: 'la passe haute demande un contact vif de la pulpe des doigts au-dessus du front, sans porter la balle dans les paumes'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le SERVICE est FAUSSE ?',
      options: ['On peut marcher sur la ligne de fond avant de frapper le ballon', 'Les services cuillère et tennis sont tous deux autorisés', 'Un service qui effleure le filet et tombe dans le terrain est valable', 'Garder les yeux sur la balle améliore la régularité'],
      tip: 'Marcher sur ou au-delà de la ligne de fond avant la frappe est une faute de pied !',
      takeaway: 'au service, il faut rester derrière la ligne de fond jusqu\'après la frappe pour éviter une faute de pied'
    },
    tr01: {
      badge: 'Jeu en 3 Touches',
      prompt: 'Quelle est la séquence idéale en 3 TOUCHES en volleyball lorsque le ballon passe le filet ?',
      options: ['1. Réception (manchette) → 2. Passe haute → 3. Smash / Attaque', '1. Smash → 2. Smash → 3. Attraper', '1. Contre → 2. Coup de pied → 3. Service', 'Renvoyer systématiquement en 1 touche'],
      tip: 'Réceptionner pour contrôler, passer haut au coéquipier, puis attaquer dans un espace libre à la 3e touche !',
      takeaway: 'la séquence idéale en 3 touches est Réception (manchette) → Passe haute → Attaque/Smash'
    },
    tr02: {
      badge: 'Jeu Aménagé EPS',
      prompt: 'Dans notre jeu aménagé en EPS où ATTRAPER le premier ballon est autorisé, que DOIS-TU faire ensuite au lieu de le renvoyer directement ?',
      options: ['Faire une passe (set) à ton PROPRE coéquipier', 'Lancer le ballon directement au-dessus du filet', 'Courir avec le ballon dans les mains', 'Dribbler 5 fois comme au basketball'],
      tip: 'Autoriser le blocage sur la 1re balle facilite le contrôle, mais obliger une passe vers un coéquipier construit le vrai jeu à 3 touches !',
      takeaway: 'dans notre jeu aménagé, bloquer la 1re balle oblige à faire ensuite une passe à un coéquipier pour construire en 3 touches'
    },
    tr03: {
      badge: 'Rotation',
      prompt: 'Lorsque ton équipe récupère le service, dans quel sens tous les joueurs tournent-ils sur le terrain ?',
      options: ['Sens des aiguilles d\'une montre (d\'un poste)', 'Sens inverse des aiguilles d\'une montre', 'Seul le plus grand bouge', 'Personne ne bouge du set'],
      tip: 'On tourne toujours d\'un poste dans le SENS HORAIRE quand on récupère le service, amenant un nouveau serveur arrière droit !',
      takeaway: 'les joueurs tournent d\'un poste dans le sens horaire chaque fois que l\'équipe récupère le service'
    },
    tr04: {
      badge: 'Réflexe Rapide',
      prompt: 'Quand un ballon tombe entre deux coéquipiers, dois-tu annoncer « J\'AI ! / MINE ! » tôt et fort pour qu\'UN SEUL joueur y aille ?',
      options: ['Oui — annoncer tôt et fort', 'Non — rester silencieux et plonger à deux'],
      tip: 'Annoncer tôt (« J\'ai ! ») évite les chocs et empêche les deux joueurs de regarder le ballon tomber au milieu !',
      takeaway: 'annoncer « J\'ai ! » tôt et fort évite les collisions et les ballons qui tombent entre deux coéquipiers'
    },
    tr05: {
      badge: 'Poste au Service',
      prompt: 'Observe le schéma du demi-terrain (filet en haut). Quel numéro correspond au poste ARRIÈRE DROIT qui sert (Poste 1) ?',
      options: ['Zone 1', 'Zone 2', 'Zone 3', 'N\'importe quelle zone'],
      tip: 'La Zone 1 (arrière droit) est toujours le poste du serveur — lors de la rotation horaire, l\'avant droit recule en Zone 1 pour servir !',
      takeaway: 'le coin arrière droit (Zone 1) correspond toujours au poste du serveur en rotation classique'
    },
    tr06: {
      badge: 'Placement Tactique',
      prompt: 'Au lieu d\'envoyer chaque 3e balle directement dans les mains du défenseur central, où dois-tu viser ton attaque ?',
      options: ['Coins profonds, court derrière le filet ou intervalles entre défenseurs', 'Directement sur la poitrine du passeur adverse', 'Dans le bas du filet', 'Vers les paniers de basket'],
      tip: 'Viser les coins libres, une balle courte derrière le filet ou l\'espace entre deux défenseurs oblige l\'adversaire à se déplacer !',
      takeaway: 'viser les coins libres, les zones courtes ou les intervalles entre défenseurs met l\'adversaire en difficulté'
    },
    tr07: {
      badge: 'Choisis Deux',
      prompt: 'Pourquoi notre règle aménagée EPS (bloquer balle 1 autorisé, passe OBLIGATOIRE vers un coéquipier) améliore-t-elle tant le jeu ? Choisis DEUX raisons.',
      options: ['Encourage le jeu collectif en 3 touches au lieu de renvoyer vite en 1 touche', 'Laisse le temps d\'ajuster une belle passe haute pour un attaquant', 'Interdit le service et la rotation', 'Oblige un joueur à jouer seul'],
      tip: 'Supprimer la panique sur la 1re balle permet de travailler la vraie logique du volley : Contrôle → Passe haute → Attaque !',
      takeaway: 'la règle bloquer puis passer à un coéquipier développe le jeu en 3 touches et la qualité de la passe'
    },
    tr08: {
      badge: 'Zone Avant / Arrière',
      prompt: 'Observe le schéma du demi-terrain. Quel numéro se trouve dans la ZONE AVANT D\'ATTAQUE (dans les 3 mètres près du filet) ?',
      options: ['Zone 2', 'Zone 1', 'Zone 3', 'Derrière la ligne de fond'],
      tip: 'La Zone 2 est dans la zone avant (ligne des 3 mètres), là où les joueurs avant peuvent contrer et smasher au filet !',
      takeaway: 'la zone avant des 3 mètres permet aux joueurs avant de contrer et attaquer près du filet'
    },
    tr09: {
      badge: 'Moment de la Rotation',
      prompt: 'Ton équipe GAGNE l\'échange sur son PROPRE service (passant de 12–10 à 13–10). Devez-vous tourner avant le point suivant ?',
      options: ['Non — le MÊME serveur continue tant que l\'équipe gagne', 'Oui — on tourne après chaque point', 'Oui — dans le sens anti-horaire', 'On change immédiatement de côté'],
      tip: 'On ne tourne QUE lorsqu\'on récupère le service adverse : si tu marques sur ton propre service, le même joueur ressert !',
      takeaway: 'on ne tourne qu\'en récupérant le service adverse ; le même serveur continue tant que son équipe marque'
    },
    tr10: {
      badge: 'Couverture d\'Attaque',
      prompt: 'Pendant que ton coéquipier avant saute pour SMASHER au filet, que doivent faire les coéquipiers proches ?',
      options: ['Se placer bas en couverture au cas où le contre adverse renvoie le ballon', 'Reculer tranquillement vers la ligne de fond', 'Sauter pour contrer leur propre coéquipier', 'Regarder le tableau de score'],
      tip: 'La couverture d\'attaque (appuis bas derrière le smasheur) permet de rattraper les balles contrées et de relancer le point !',
      takeaway: 'les coéquipiers doivent se placer bas en couverture derrière l\'attaquant pour défendre un éventuel contre'
    },
    tr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation tactique en volleyball est FAUSSE ?',
      options: ['Renvoyer en 1 touche est toujours meilleur que construire en 3 touches', 'Annoncer « J\'ai ! » tôt évite les collisions', 'La rotation horaire amène un nouveau serveur en Poste 1', 'Viser les espaces libres oblige l\'adversaire à bouger'],
      tip: 'Renvoyer en 1 touche offre souvent une balle facile à l\'adversaire — construire en 3 touches permet une vraie attaque !',
      takeaway: 'construire en 3 touches est nettement plus efficace que de renvoyer une balle facile en 1 touche'
    },
    tr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les joueurs ARRIÈRE en 6 contre 6 est FAUSSE ?',
      options: ['Les joueurs arrière peuvent sauter au filet pour contrer un smash', 'Ils peuvent attaquer en sautant depuis l\'arrière de la ligne des 3 m', 'Ils montent en zone avant au fil des rotations', 'Ils ont un rôle majeur en réception et défense'],
      tip: 'Les joueurs arrière n\'ont PAS le droit de contrer au filet — seuls les 3 joueurs avant peuvent effectuer un contre !',
      takeaway: 'seuls les joueurs avant peuvent contrer au filet ; les arrières doivent sauter derrière la ligne des 3 m pour attaquer'
    },
    rs01: {
      badge: 'Touches Maximales',
      prompt: 'En volleyball classique, quel est le nombre MAXIMUM de touches autorisées pour renvoyer le ballon de l\'autre côté ?',
      options: ['3 touches', '1 touche', '5 touches', 'Touches illimitées'],
      tip: 'Une équipe dispose de 3 touches maximum pour renvoyer le ballon, sans qu\'un même joueur le touche deux fois de suite !',
      takeaway: 'une équipe a droit à 3 touches maximum pour renvoyer le ballon, sans double touche consécutive'
    },
    rs02: {
      badge: 'Réflexe Rapide',
      prompt: 'Si le ballon retombe directement SUR la ligne de touche ou de fond, est-il DEDANS (IN) ou DEHORS (OUT) ?',
      options: ['DEDANS (IN) — la ligne fait partie du terrain', 'DEHORS (OUT) — il doit tomber à l\'intérieur'],
      tip: 'Comme au tennis ou au badminton, la ligne fait partie du terrain : un ballon qui touche la ligne est BON (IN) !',
      takeaway: 'un ballon qui touche une ligne de délimitation est toujours considéré comme bon (IN)'
    },
    rs03: {
      badge: 'Point par Échange',
      prompt: 'En volleyball moderne, qui marque un point à la fin de chaque échange, et en combien de points se gagne un set classique ?',
      options: ['Le vainqueur de l\'échange (set en 25 points, 2 points d\'écart)', 'Uniquement l\'équipe au service (en 10 points)', 'Les deux équipes marquent 1 point', 'Premier à 50 points'],
      tip: 'Chaque échange rapporte un point ! Un set classique se joue en 25 points avec 2 points d\'écart (et 15 au 5e set décisif).',
      takeaway: 'chaque échange rapporte un point, et un set classique se gagne en 25 points avec 2 points d\'écart'
    },
    rs04: {
      badge: 'Sécurité Terrain',
      prompt: 'Un ballon d\'un terrain voisin roule sur votre terrain pendant un échange en EPS. Que dois-tu faire IMMÉDIATEMENT ?',
      options: ['Crier « BALLON ! », arrêter le jeu et le faire rouler doucement sous le filet', 'L\'envoyer loin d\'un grand coup de pied', 'Continuer à sauter au smash juste à côté', 'L\'ignorer jusqu\'à la fin du set'],
      tip: 'Retomber sur un ballon qui traîne cause des entorses ! Arrête aussitôt le jeu et fais rouler le ballon gentiment au sol.',
      takeaway: 'si un ballon étranger entre sur le terrain, il faut stopper l\'échange aussitôt et le faire rouler doucement au sol'
    },
    rs05: {
      badge: 'Filet & Ligne Centrale',
      prompt: 'Au smash ou au contre, que se passe-t-il si tu touches le filet ou si ton pied franchit complètement la ligne centrale sous le filet ?',
      options: ['Faute — point pour l\'adversaire (et gros risque d\'entorse !)', 'Point bonus', 'Le jeu continue normalement', 'On rejoue le service'],
      tip: 'Toucher le filet en action de jeu est une faute, et passer le pied sous le filet risque de provoquer une blessure de cheville !',
      takeaway: 'toucher le filet ou empiéter complètement sous la ligne centrale est une faute et un danger pour les chevilles'
    },
    rs06: {
      badge: 'Fair-Play',
      prompt: 'À la fin d\'un échange, quelle est la façon la plus sûre et respectueuse de rendre le ballon au serveur adverse ?',
      options: ['Le faire rouler proprement SOUS le filet', 'Le smasher par-dessus le filet', 'Le dégager au pied', 'Le laisser par terre et partir'],
      tip: 'Faire rouler le ballon doucement sous le filet évite tout accident et montre un bon esprit sportif !',
      takeaway: 'faire rouler le ballon sous le filet vers le serveur suivant est la règle de sécurité et de fair-play'
    },
    rs07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX situations AUTORISÉES dans les règles officielles du volleyball.',
      options: ['Un service touche le haut du filet et tombe dans le terrain adverse', 'Un joueur sauve le ballon proprement du pied en un contact', 'Attraper et lancer la balle en match officiel FIVB', 'Faire 4 touches avant de renvoyer'],
      tip: 'Un service qui touche le filet et passe est valable, et on peut utiliser n\'importe quelle partie du corps (y compris le pied) pour sauver une balle !',
      takeaway: 'un service qui effleure le filet et tombe bon ainsi qu\'un sauvetage propre du pied sont autorisés'
    },
    rs08: {
      badge: 'Porté & Double Touche',
      prompt: 'En volleyball officiel (sans condition aménagée), pourquoi le « PORTÉ » ou la « DOUBLE TOUCHE » sont-ils sifflés comme fautes ?',
      options: ['Le volleyball exige des contacts vifs et nets, sans attraper ni lancer', 'Il est interdit d\'utiliser les mains', 'Seul l\'arbitre peut faire une passe', 'Une seule touche par équipe est permise'],
      tip: 'Hors jeu aménagé d\'apprentissage, le volley officiel exige des touches brèves et nettes sans accompagner ni frapper deux fois !',
      takeaway: 'en règles officielles, le porté et la double touche sont des fautes car les contacts doivent rester brefs et nets'
    },
    rs09: {
      badge: 'Règle du Contre',
      prompt: 'Un contreur dévie un smash adverse au filet et le ballon retombe dans SON propre camp. Combien de touches reste-t-il ENCORE à son équipe ?',
      options: ['Toutes les 3 touches — le contre ne compte PAS dans les 3 touches !', 'Seulement 2 touches', 'Zéro touche — point perdu', 'Seulement 1 touche'],
      tip: 'Règle classique : le contre ne compte PAS comme une des 3 touches de l\'équipe, et le contreur peut même jouer la balle suivante !',
      takeaway: 'un contact au contre ne compte pas dans les 3 touches de l\'équipe, qui conserve ses 3 touches complètes'
    },
    rs10: {
      badge: 'Mires du Filet',
      prompt: 'À quoi servent les deux MIRES (tiges rayées rouge et blanc) fixées aux bords gauche et droit d\'un filet de volleyball ?',
      options: ['Délimiter l\'espace vertical — le ballon doit passer ENTRE elles', 'Mesurer la taille des joueurs', 'Soutenir le plafond', 'Compter les services'],
      tip: 'Si le ballon touche une mire ou passe à l\'extérieur, il est immédiatement FAUTE (OUT) même s\'il retombe dans le terrain !',
      takeaway: 'les mires délimitent l\'espace de passage au-dessus du filet : toucher ou passer dehors est faute'
    },
    rs11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de score officielle en volleyball est FAUSSE ?',
      options: ['À 24–24, le tout prochain point donne le set 25–24', 'Il faut 2 points d\'écart pour gagner un set (ex. 26–24)', 'Un 5e set décisif se joue en 15 points (2 points d\'écart)', 'Chaque échange rapporte un point'],
      tip: 'Il faut TOUJOURS 2 points d\'écart ! À 24–24, le set continue jusqu\'à 26–24, 27–25, etc.',
      takeaway: 'à 24–24, le set continue jusqu\'à ce qu\'une équipe obtienne 2 points d\'écart'
    },
    rs12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les contacts et contres en volleyball est FAUSSE ?',
      options: ['En volleyball indoor classique, on a le droit de contrer un service adverse', 'Le contre ne compte pas dans les 3 touches', 'Un ballon sur la ligne est dedans (IN)', 'Un joueur ne peut pas faire deux touches de suite (hors contre)'],
      tip: 'En volleyball indoor classique, contrer ou smasher directement un service adverse au filet est INTERDIT !',
      takeaway: 'contrer directement un service adverse est interdit en volleyball indoor classique'
    },
    lf01: {
      badge: 'Lien Panthers Challenge',
      prompt: 'Quel test du Panthers Fitness Challenge mesure la PUISSANCE explosive des jambes utile pour sauter haut au smash ou au contre ?',
      options: ['Saut en longueur sans élan', 'Sit & Reach (souplesse)', 'Course de 1500 m', 'Force de préhension'],
      tip: 'Puissance = Vitesse + Force ! Elle permet de décoller haut au-dessus du filet pour smasher et contrer.',
      takeaway: 'la puissance explosive des jambes (comme au saut sans élan) permet de sauter plus haut au smash et au contre'
    },
    lf02: {
      badge: 'Physique de la Passe',
      prompt: 'Pourquoi une passe en CLOCHE HAUTE (Panneau 1) aide-t-elle beaucoup plus ton coéquipier qu\'une passe basse tendue (Sciences) ?',
      options: ['Elle offre plus de temps en l\'air pour se placer dessous et ajuster le saut', 'La gravité disparaît en hauteur', 'Les passes basses sont interdites', 'Une balle haute va plus vite horizontalement'],
      tip: 'Une trajectoire parabolique haute offre de précieuses secondes à l\'attaquant pour lire le ballon et frapper proprement !',
      takeaway: 'une passe haute en cloche donne plus de temps au coéquipier pour se placer et déclencher son attaque'
    },
    lf03: {
      badge: 'Calcul de Score (Maths)',
      prompt: 'Dans un set en 25 points (2 points d\'écart), l\'Équipe A mène 23–21. Combien d\'échanges au MINIMUM doit-elle encore gagner pour remporter le set (Maths) ?',
      options: ['2 échanges (25–21)', '1 échange (24–21)', '5 échanges', '10 échanges'],
      tip: '23 + 2 = 25 points, avec 4 points d\'écart (≥ 2) : 2 points suffisent pour conclure le set !',
      takeaway: 'en menant 23–21, il faut au minimum 2 points supplémentaires pour atteindre 25 avec 2 points d\'écart'
    },
    lf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Un temps de réaction rapide (comme au test de la loi de Hick du Panthers Challenge) aide-t-il un défenseur arrière à relever un smash ?',
      options: ['Oui — essentiel face aux smashs rapides', 'Non — les réflexes ne servent pas au volley'],
      tip: 'Un smash traverse le terrain en une fraction de seconde : lecture rapide et temps de réaction vif sont essentiels en défense !',
      takeaway: 'un temps de réaction rapide est essentiel pour défendre les smashs rapides en zone arrière'
    },
    lf05: {
      badge: 'Angle de Rebond',
      prompt: 'En Physique, le ballon rebondit sur ton plateau de manchette comme la lumière sur un miroir. Si ton plateau est trop incliné VERS TA POITRINE, où partira le ballon ?',
      options: ['Tout droit derrière toi hors du terrain', 'Bas et droit par-dessus le filet', 'Vers tes chaussures', 'Sur le côté gauche'],
      tip: 'L\'angle de rebond suit l\'inclinaison du plateau : oriente tes avant-bras vers le passeur pour contrôler la trajectoire !',
      takeaway: 'l\'orientation du plateau d\'avant-bras détermine directement l\'angle de rebond du ballon (Physique)'
    },
    lf06: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités du Panthers Fitness Challenge (en plus de la Puissance) qui améliorent directement ton jeu en volleyball.',
      options: ['Agilité (Criss Cross) pour couvrir vite le terrain', 'Coordination œil-main pour passes et smashs', 'Uniquement l\'allure du 1500 m', 'Force de préhension pendant 60 s'],
      tip: 'Le volleyball enchaîne des déplacements courts et rapides (Agilité) et une coordination œil-main très précise !',
      takeaway: 'l\'agilité et la coordination œil-main du Panthers Challenge améliorent directement le jeu en volleyball'
    },
    lf07: {
      badge: 'Filières Énergétiques',
      prompt: 'Un échange de volley dure souvent 5 à 10 secondes d\'efforts explosifs suivies d\'une courte pause. Quelle filière alimente ces sauts explosifs ?',
      options: ['Filière anaérobie (puissance rapide sans attendre l\'oxygène)', 'Uniquement la filière aérobie lente', 'L\'énergie digestive', 'L\'énergie solaire'],
      tip: 'Les actions explosives courtes utilisent la filière anaérobie, tandis que l\'endurance aérobie aide à récupérer entre les échanges !',
      takeaway: 'les échanges courts et explosifs mobilisent la filière anaérobie, et l\'aérobie favorise la récupération entre les points'
    },
    lf08: {
      badge: 'Lien Loi de Hick',
      prompt: 'Comment un PASSEUR malin utilise-t-il la LOI DE HICK pour piéger le contreur adverse ?',
      options: ['Masquer son choix jusqu\'au dernier moment parmi 2–3 attaquants', 'Montrer du doigt l\'attaquant 5 secondes avant', 'Servir toujours exactement le même attaquant', 'Fermer les yeux avant la passe'],
      tip: 'Offrir 2 ou 3 options d\'attaque multiplie les choix du contreur adverse et retarde sa réaction (Loi de Hick) !',
      takeaway: 'le passeur utilise la loi de Hick en multipliant les options d\'attaque pour retarder la réaction du contre adverse'
    },
    lf09: {
      badge: 'Effet Magnus',
      prompt: 'Pourquoi un smash ou un service lifté (topspin) plonge-t-il vers le sol plus vite que sous l\'effet de la seule gravité (Physique) ?',
      options: ['L\'effet Magnus — la rotation crée une différence de pression qui pousse la balle vers le bas', 'Le ballon devient plus lourd en vol', 'Le filet attire le ballon par magnétisme', 'La pression de l\'air disparaît'],
      tip: 'Le topspin crée une surpression au-dessus et une dépression dessous : l\'effet Magnus rabat le ballon dans le terrain !',
      takeaway: 'le topspin exploite l\'effet Magnus pour rabattre rapidement le ballon dans le terrain adverse'
    },
    lf10: {
      badge: 'Géométrie (Maths)',
      prompt: 'Un terrain officiel de volleyball mesure 18 m sur 9 m (chaque demi-terrain est un carré de 9 m × 9 m). Quelle est l\'aire d\'UN demi-terrain (Maths) ?',
      options: ['81 m²', '18 m²', '36 m²', '162 m²'],
      tip: '9 m × 9 m = 81 m² par camp (162 m² au total), soit environ 13,5 m² à couvrir par joueur en 6 contre 6 !',
      takeaway: 'chaque demi-terrain de volleyball est un carré de 9 m × 9 m, soit une aire de 81 m²'
    },
    lf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien Sciences/Forme avec le volleyball est FAUX ?',
      options: ['Atterrir jambes raides verrouillées après un smash amortit mieux le choc', 'Fléchir les genoux à la réception réduit la force d\'impact', 'Une passe haute offre plus de temps d\'élan à l\'attaquant', 'La puissance explosive augmente la détente verticale au contre'],
      tip: 'Atterrir jambes verrouillées transmet un choc brutal aux genoux et chevilles — amortis toujours sur deux pieds genoux fléchis !',
      takeaway: 'fléchir les genoux à la réception d\'un smash ou contre absorbe le choc et protège les articulations'
    },
    lf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le « SERVICE FLOTTANT » (frappé sans effet de rotation) est FAUSSE ?',
      options: ['Un service flottant suit toujours une trajectoire parfaitement prévisible', 'L\'absence de rotation crée des turbulences d\'air qui font flotter la balle', 'On le frappe sèchement au centre du ballon main ferme', 'Il complique beaucoup la réception adverse'],
      tip: 'Sans rotation, les turbulences de l\'air font dévier le ballon flottant de façon imprévisible !',
      takeaway: 'un service flottant sans rotation dévie de façon imprévisible à cause des turbulences de l\'air'
    },
    wv01: {
      badge: 'Origines (1895)',
      prompt: 'Le volleyball a été inventé en 1895 par William G. Morgan au YMCA de Holyoke (Massachusetts), 4 ans après le basketball ! Quel était son nom d\'origine ?',
      options: ['Mintonette', 'Handball', 'Net-Tennis', 'Skyball'],
      tip: 'Morgan l\'avait d\'abord appelé « Mintonette » avant qu\'on ne remarque que les joueurs renvoyaient la balle de volée (volley) !',
      takeaway: 'William G. Morgan a inventé le volleyball en 1895 dans le Massachusetts sous le nom de Mintonette'
    },
    wv02: {
      badge: 'Volley Assis',
      prompt: 'En VOLLEYBALL ASSIS (sport paralympique), quelle partie du corps DOIT rester en contact avec le sol au moment de jouer le ballon ?',
      options: ['Le bassin / les fesses (ou le tronc)', 'Les deux coudes uniquement', 'Un pied debout', 'Les deux genoux uniquement'],
      tip: 'Décoller le bassin du sol en jouant le ballon est une faute (« lifting ») — ce qui rend le volley assis ultra rapide et technique !',
      takeaway: 'en volleyball assis paralympique, le bassin ou le tronc doit rester au contact du sol lors de la touche de balle'
    },
    wv03: {
      badge: 'Beach-Volley',
      prompt: 'Combien de joueurs par équipe s\'affrontent sur le sable en BEACH-VOLLEY olympique ?',
      options: ['2 joueurs par équipe (2 contre 2)', '6 joueurs par équipe (6 contre 6)', '11 joueurs par équipe', '1 joueur par équipe'],
      tip: 'Le beach-volley se joue à 2 contre 2 sur le sable sans remplaçants, demandant polyvalence et endurance !',
      takeaway: 'le beach-volley olympique se joue à 2 contre 2 sur le sable sans remplaçants'
    },
    wv04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le terrain de VOLLEYBALL ASSIS (10 m × 6 m) est-il PLUS PETIT et le filet PLUS BAS qu\'en volleyball debout (18 m × 9 m) ?',
      options: ['Oui — terrain plus petit et filet plus bas', 'Non — exactement la même hauteur de filet'],
      tip: 'Le terrain de 10 m × 6 m et le filet bas (1,15 m hommes / 1,05 m femmes) rendent les échanges extrêmement rapides !',
      takeaway: 'le volleyball assis se joue sur un terrain plus petit (10 m × 6 m) et avec un filet plus bas qu\'en volley debout'
    },
    wv05: {
      badge: 'Stars Suisses',
      prompt: 'La Suisse brille mondialement en beach-volley féminin ! Quel duo suisse a remporté le BRONZE olympique devant la Tour Eiffel à Paris 2024 ?',
      options: ['Tanja Hüberli & Nina Brunner', 'Roger Federer & Stan Wawrinka', 'Giulia Steingruber & Lara Gut', 'Mujinga & Ditaji Kambundji'],
      tip: 'Tanja Hüberli & Nina Brunner ont décroché le bronze à Paris 2024, après le bronze suisse de Heidrich & Vergé-Dépré à Tokyo 2020 !',
      takeaway: 'le duo suisse Tanja Hüberli et Nina Brunner a remporté le bronze olympique en beach-volley à Paris 2024'
    },
    wv06: {
      badge: 'Poste Spécialiste',
      prompt: 'En 6 contre 6, pourquoi un joueur — appelé le LIBÉRO — porte-t-il un maillot d\'une COULEUR DIFFÉRENTE de celle de ses coéquipiers ?',
      options: ['Spécialiste défensif arrière qui peut entrer librement sans limite de remplacements', 'Seul joueur autorisé à servir', 'Il a oublié son maillot', 'C\'est l\'arbitre'],
      tip: 'Le Libéro est le spécialiste de la réception et de la défense en ligne arrière — il ne passe jamais au filet pour contrer !',
      takeaway: 'le Libéro porte un maillot distinct en tant que spécialiste de la défense et de la réception en zone arrière'
    },
    wv07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons qui rendent le VOLLEYBALL ASSIS si inclusif et passionnant en cours d\'EPS.',
      options: ['Des joueurs avec et sans handicap physique peuvent jouer ensemble à égalité', 'On se déplace très vite au sol grâce aux bras et au gainage', 'Une seule touche par équipe est permise', 'Il n\'y a pas de filet'],
      tip: 'Le volley assis permet à tous de jouer ensemble à armes égales tout en sollicitant gainage, bras et réflexes !',
      takeaway: 'le volleyball assis permet à des joueurs avec et sans handicap de jouer ensemble à égalité'
    },
    wv08: {
      badge: 'Fédération Mondiale',
      prompt: 'Quelle fédération internationale dirige le volleyball et le beach-volley dans le monde — avec son siège juste ici à LAUSANNE, en Suisse ?',
      options: ['La FIVB (Fédération Internationale de Volleyball)', 'La FIFA', 'La FIBA', 'L\'UEFA'],
      tip: 'Basée tout près, à Lausanne en Suisse, la FIVB régit le volleyball et le beach-volley dans le monde entier !',
      takeaway: 'la FIVB régit le volleyball mondial et a son siège à Lausanne, en Suisse'
    },
    wv09: {
      badge: 'Règle Spécifique Volley Assis',
      prompt: 'Quelle GRANDE règle est AUTORISÉE en VOLLEYBALL ASSIS paralympique alors qu\'elle est INTERDITE en volleyball debout ?',
      options: ['Contrer directement le service adverse au filet EST autorisé !', 'Les équipes ont droit à 6 touches', 'Le ballon peut rebondir deux fois au sol', 'Il n\'y a aucune rotation'],
      tip: 'En volleyball assis, contrer directement le service adverse au filet est autorisé — une différence majeure avec le volley debout !',
      takeaway: 'contrairement au volley debout, contrer le service adverse au filet est autorisé en volleyball assis'
    },
    wv10: {
      badge: 'Règle Beach vs Indoor',
      prompt: 'En BEACH-VOLLEY olympique (2 contre 2), en quoi la règle du CONTRE diffère-t-elle du volleyball en salle ?',
      options: ['En beach-volley, le contre COMPTE comme 1 des 3 touches de l\'équipe', 'Le contre est interdit en beach-volley', 'Le beach-volley autorise 5 touches après un contre', 'Les sets se jouent en 50 points'],
      tip: 'Subtilité importante : en salle le contre ne compte pas dans les 3 touches, mais sur le sable il compte comme la 1re touche !',
      takeaway: 'en beach-volley, le contre compte comme une des 3 touches de l\'équipe, contrairement au volley en salle'
    },
    wv11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'histoire du volleyball est FAUSSE ?',
      options: ['Le volleyball en salle est entré aux JO pour la première fois en 2016', 'Le volleyball en salle a débuté aux JO de Tokyo 1964', 'Le volleyball assis est entré aux Paralympiques en 1980', 'Le beach-volley a débuté aux JO d\'Atlanta 1996'],
      tip: 'Le volleyball en salle est olympique depuis Tokyo 1964 (hommes et femmes !), le volley assis depuis 1980 et le beach-volley depuis 1996 !',
      takeaway: 'le volleyball en salle est aux JO depuis 1964, le volley assis aux Paralympiques depuis 1980 et le beach-volley depuis 1996'
    },
    wv12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le poste de LIBÉRO est FAUSSE ?',
      options: ['Le Libéro peut sauter au filet pour contrer et smasher au-dessus du filet', 'Le Libéro porte un maillot de couleur différente', 'Le Libéro est spécialiste de la réception et de la défense arrière', 'Le Libéro remplace librement les joueurs arrière'],
      tip: 'Le Libéro reste strictement un spécialiste défensif arrière : il n\'a pas le droit de contrer ni d\'attaquer au-dessus du filet !',
      takeaway: 'le Libéro est strictement un spécialiste défensif arrière, sans droit de contre ni d\'attaque au-dessus du filet'
    }
  }
};
