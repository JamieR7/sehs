// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Volleyball — mss/volley/fr.js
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
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Volleyball ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Volleyball →',
    refCalloutSub: "L'essentiel des 5 axes (technique, jeu en 3 touches & rotation, règles & sécurité, liens Sciences/Maths et Volley Assis) avant de commencer.",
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
    diaryHeader: "🏐 Volleyball — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. L'angle de rebond et l'effet Magnus rejoignent les Sciences, 9 m × 9 m = 81 m² rejoint les Maths, et la détente rejoint le Panthers Challenge...",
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
    skills_technique: '1. Gestes Techniques Clés (12)',
    tactics_rotation: '2. 3 Touches, Rotation & Tactique (12)',
    rules_safety: '3. Règles, Score & Sécurité (12)',
    links_fitness: '4. Liens Scolaires & Forme (12)',
    world_sitting: '5. Monde & Volley Assis (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Compteur 3 Touches', prompt: "Observe un terrain pendant 20 secondes : compte combien d'échanges utilisent une séquence propre en 3 touches (Manchette → Passe → Attaque) au lieu d'un renvoi direct !" },
    { emoji: '🗣️', title: 'Scout des Annonces', prompt: "Écoute les terrains pendant 20 secondes : repère UNE équipe qui crie « J'ai ! » tôt et fort pour qu'aucun ballon ne tombe entre deux joueurs." },
    { emoji: '🎯', title: 'Contrôle Plateau & Fenêtre', prompt: "Tiens ton plateau plat de manchette pendant 5 secondes, puis lève les mains au-dessus du front pour vérifier ta fenêtre en triangle de passe haute !" },
    { emoji: '🔄', title: 'Vérificateur de Rotation', prompt: "Observe une équipe récupérer le service : vérifie que tous les joueurs tournent d'UN poste dans le sens horaire pour amener un nouveau serveur en Poste 1 !" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Core Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏐</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Repères d'Exécution</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Gestes Techniques Clés</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Position d'Attente &amp; Manchette :</strong> Genoux fléchis, poids sur la pointe des pieds ; plateau plat d'avant-bras tendus — pousse souplement avec les jambes sans balancer les bras au-dessus des épaules.</li>
        <li>• <strong>Passe, Service, Smash &amp; Contre :</strong> Passe = fenêtre en triangle au-dessus du front du bout des doigts ; Service cuillère = ballon stable à la hanche ; Service haut = lancer devant l'épaule de frappe ; Smash = fouetté du poignet ouvert (topspin) ; Contre = saut vertical mains écartées.</li>
      </ul>
    </div>

    <!-- 2. 3-Touch Play, Rotation & Tactics -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔄</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Collectif &amp; Espaces</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">3 Touches, Rotation &amp; Tactique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Séquence 3 Touches &amp; Règle EPS :</strong> Construis <strong>Manchette → Passe → Smash / Attaque</strong>. Dans notre jeu aménagé EPS où attraper la 1re balle est autorisé, tu <strong>dois faire une passe à ton coéquipier ensuite</strong> — jamais renvoyer direct !</li>
        <li>• <strong>Rotation &amp; Annonces :</strong> Tourne d'<strong>1 poste dans le sens horaire</strong> uniquement en récupérant le service (Poste 1 = serveur arrière droit). Crie <strong>« J'ai ! »</strong> fort, couvre ton attaquant et vise les coins/intervalles.</li>
      </ul>
    </div>

    <!-- 3. Rules, Scoring & Safety -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">📋</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Règles Officielles &amp; Fair-Play</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Règles, Score &amp; Sécurité</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Score &amp; Touches :</strong> Rally scoring (1 point à chaque échange ; sets en <strong>25, 2 pts d'écart</strong> ; 5e set en 15). Max <strong>3 touches</strong> par camp (en salle, un <strong>contre ne compte pas</strong> !).</li>
        <li>• <strong>Lignes, Filet &amp; Sécurité :</strong> Balle sur la ligne = <strong>DEDANS</strong> ; passage entre les antennes ; services frôlant le filet &amp; sauvetages nets du pied autorisés. Crie <strong>« Balle ! »</strong> si un ballon roule sur le terrain et fais toujours rouler les ballons <strong>sous le filet</strong>.</li>
      </ul>
    </div>

    <!-- 4. Cross-Curricular Links & Fitness -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Physique, Maths &amp; Panthers</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens Scolaires &amp; Forme</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sciences &amp; Maths :</strong> Un arc haut offre du temps de placement ; l'angle du plateau dirige le rebond ; le topspin crée l'<strong>effet Magnus</strong> ; le service flottant dévie par turbulence ; demi-terrain = 9 m × 9 m = <strong>81 m²</strong>.</li>
        <li>• <strong>Forme &amp; Loi de Hick :</strong> Liens Panthers <strong>Puissance (saut sans élan), Agilité, Coordination et Réaction</strong> — le passeur utilise la loi de Hick pour piéger le contre adverse.</li>
      </ul>
    </div>

    <!-- 5. World of Volleyball & Sitting Volleyball -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Histoire, Suisse &amp; Inclusion</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Monde du Volleyball &amp; Volley Assis</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Histoire &amp; Suisse :</strong> Inventé en <strong>1895</strong> par William G. Morgan (<em>Mintonette</em>) ; siège de la <strong>FIVB</strong> à <strong>Lausanne, Suisse</strong> ; les Suissesses <strong>Tanja Hüberli &amp; Nina Brunner</strong> ont remporté le bronze en Beach-Volley (2c2) à Paris 2024.</li>
        <li>• <strong>Volley Assis &amp; Libéro :</strong> Sport paralympique depuis 1980 (terrain 10 m × 6 m, filet bas, bassin au sol, et <strong>contrer le service EST autorisé</strong> !). Le <strong>Libéro</strong> porte un maillot distinctif comme spécialiste défensif arrière.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    sk01: {
      badge: 'Manchette',
      prompt: 'Lors d\'une MANCHETTE (réception), où le ballon doit-il toucher tes bras ?',
      options: ['Sur les avant-bras au-dessus poignets', 'Sur les poings serrés en balançant', 'Sur les coudes pliés à la poitrine', 'Sur le dos des doigts et phalanges'],
      tip: 'Verrouille tes coudes tendus et joins tes poignets pour former un plateau plat et stable sur tes avant-bras !',
      takeaway: 'une manchette contacte le ballon sur un plateau plat d\'avant-bras tendus juste au-dessus des poignets'
    },
    sk02: {
      badge: 'Passe Haute',
      prompt: 'Lors d\'une PASSE HAUTE (touche), quelle forme tes pouces et index doivent-ils dessiner au-dessus du front ?',
      options: ['Un triangle souple du bout des doigts', 'Deux poings fermés à la taille', 'Des paumes à plat qui claquent fort', 'Des doigts entrelacés bien serrés'],
      tip: 'Regarde à travers la « fenêtre en triangle » au-dessus de ton front et pousse souplement avec la pulpe des doigts — jamais paumes à plat !',
      takeaway: 'une passe haute utilise une fenêtre en triangle au-dessus du front et pousse avec la pulpe des doigts'
    },
    sk03: {
      badge: 'Position d\'Attente',
      prompt: 'À quoi ressemble une bonne POSITION D\'ATTENTE avant de recevoir un service ou une attaque ?',
      options: ['Genoux fléchis, sur pointes, mains prêtes', 'Jambes tendues et bras croisés droits', 'Assis sur les talons regardant le sol', 'En équilibre sur un pied dos au filet'],
      tip: 'Bas, équilibré et sur la pointe des pieds : tu peux jaillir dans n\'importe quelle direction dès que le ballon franchit le filet !',
      takeaway: 'la position d\'attente au volleyball garde les genoux fléchis, le poids sur la pointe des pieds et les mains prêtes devant'
    },
    sk04: {
      badge: 'Réflexe Rapide',
      prompt: 'Pendant une MANCHETTE, la poussée vers le haut doit-elle surtout venir de l\'extension souple des JAMBES ou d\'un grand balancier des bras ?',
      options: ['Poussée souple des jambes', 'Grand balancier des bras en l\'air'],
      tip: 'Lever les bras trop haut renvoie le ballon au plafond ou hors limites — garde ton plateau stable et pousse avec les jambes !',
      takeaway: 'une manchette maîtrisée puise sa force dans l\'extension des jambes plutôt que dans un grand balancier des bras'
    },
    sk05: {
      badge: 'Service Cuillère',
      prompt: 'Au SERVICE CUILLÈRE (par-dessous), quelle est l\'erreur la plus fréquente qui fait rater ou dévier le ballon ?',
      options: ['Lancer le ballon trop haut avant tir', 'Avancer le pied opposé à la frappe', 'Frapper avec la base ferme de la main', 'Accompagner le geste vers la cible'],
      tip: 'Tiens le ballon stable dans ta main libre à hauteur de hanche et frappe-le directement — pas besoin d\'un grand lancer !',
      takeaway: 'un service cuillère régulier maintient le ballon stable à hauteur de hanche et accompagne vers la cible'
    },
    sk06: {
      badge: 'Service Haut',
      prompt: 'Pour réussir un SERVICE HAUT (tennis), où dois-tu lancer le ballon afin de le frapper proprement bras tendu ?',
      options: ['Juste devant l\'épaule de frappe', 'Deux mètres derrière ta tête', 'Loin côté main non-frappeuse', 'Tout en bas près des genoux'],
      tip: 'Un lancer régulier sans effet juste devant l\'épaule de frappe te permet d\'avancer et frapper main ouverte et ferme !',
      takeaway: 'un service haut nécessite un lancer régulier juste devant l\'épaule de frappe à bras tendu'
    },
    sk07: {
      badge: 'Trajectoires',
      prompt: 'Observe les 3 schémas de trajectoires. Quel numéro montre une PASSE HAUTE maîtrisée (arc élevé laissant le temps à l\'attaquant) ?',
      options: ['Schéma 1', 'Schéma 2', 'Schéma 3', 'Aucun de ces schémas'],
      tip: 'Le Schéma 1 montre l\'arc haut d\'une passe ; le Schéma 2 montre le plateau de manchette ; le Schéma 3 montre un smash descendant !',
      takeaway: 'une bonne passe haute décrit un arc élevé et maîtrisé qui laisse à l\'attaquant le temps de s\'élancer'
    },
    sk08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour un CONTRE (block) solide et sûr au filet.',
      options: ['Sauter à la verticale (sans toucher filet)', 'Doigts écartés, mains fermes vers avant', 'Rabattre les bras pour frapper le filet', 'Sauter en avant sous le filet adverse'],
      tip: 'Saute droit vers le haut avec les mains grandes ouvertes légèrement inclinées — jamais vers l\'avant dans le filet ou sur les pieds adverses !',
      takeaway: 'un contre sûr et efficace exige de sauter à la verticale avec les mains grandes ouvertes loin du filet'
    },
    sk09: {
      badge: 'Mécanique du Smash',
      prompt: 'Observe le Schéma 3 (le SMASH descendant). Quel geste du poignet au sommet du saut fait plonger le ballon dans le terrain adverse ?',
      options: ['Fouetter le poignet ouvert (lift)', 'Pousser vers le haut du bout doigts', 'Frapper dessous avec le poing fermé', 'Bloquer le poignet raide en arrière'],
      tip: 'Frapper haut main ouverte et fouetter le poignet par-dessus crée un effet lifté (topspin) qui rabat le ballon dans le terrain !',
      takeaway: 'fouetter le poignet ouvert par-dessus le ballon au smash crée un topspin qui le fait plonger dans le terrain'
    },
    sk10: {
      badge: 'Angle du Plateau',
      prompt: 'Un service rapide arrive à ta droite. Comment orienter ta MANCHETTE proprement vers ton passeur au filet ?',
      options: ['Se placer tôt & orienter le plateau', 'Tendre un seul bras & fouetter main', 'Tourner le dos au filet adverse', 'Plier les coudes pour amortir balle'],
      tip: 'Place ton corps derrière le ballon et oriente tes épaules et ton plateau vers le passeur — le ballon rebondit perpendiculairement au plateau !',
      takeaway: 'orienter ses épaules et son plateau d\'avant-bras vers le passeur dirige la manchette avec précision'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la PASSE HAUTE est FAUSSE ?',
      options: ['Laisser le ballon reposer en paumes', 'Contacter nettement au-dessus front', 'Pousser ensemble jambes et bras', 'Former une fenêtre en triangle'],
      tip: 'Laisser le ballon reposer dans les paumes est une faute de « porté » en volleyball officiel — garde un contact vif du bout des doigts !',
      takeaway: 'la passe haute utilise un contact vif de la pulpe des doigts au-dessus du front sans laisser le ballon reposer dans les paumes'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le SERVICE est FAUSSE ?',
      options: ['On peut marcher sur la ligne de fond', 'Service cuillère et haut sont légaux', 'Un service qui frôle filet reste bon', 'Garder les yeux sur ballon aide tir'],
      tip: 'Marcher sur ou franchir la ligne de fond avant la frappe est une faute de pied — reste derrière la ligne jusqu\'au contact !',
      takeaway: 'le serveur doit rester derrière la ligne de fond jusqu\'après la frappe pour éviter une faute de pied'
    },
    tr01: {
      badge: 'Rythme en 3 Touches',
      prompt: 'Quelle est la séquence idéale en 3 TOUCHES au Volleyball lorsque le ballon arrive de l\'autre côté du filet ?',
      options: ['1. Manchette → 2. Passe → 3. Smash / Attaque', '1. Smash → 2. Smash → 3. Attraper la balle', '1. Contre → 2. Pied → 3. Service cuillère', 'Renvoyer direct dès la 1re touche toujours'],
      tip: 'Réception (Manchette) pour contrôler, Passe haute pour ton attaquant, puis Smash ou attaque placée en 3e touche !',
      takeaway: 'la séquence classique en 3 touches au volleyball est Manchette (réception) → Passe → Smash / Attaque'
    },
    tr02: {
      badge: 'Jeu Aménagé EPS',
      prompt: 'Dans notre jeu aménagé en EPS où ATTRAPER le 1er ballon est autorisé, que DOIS-TU faire ensuite au lieu de le renvoyer direct ?',
      options: ['Faire une passe à TON propre coéquipier', 'Lancer direct par-dessus le filet seul', 'Courir sur le terrain ballon en main', 'Faire 5 rebonds comme au basketball'],
      tip: 'Autoriser l\'attrapé sur la 1re touche calme le jeu — obliger la passe à un coéquipier construit un vrai jeu collectif en 3 touches !',
      takeaway: 'dans notre jeu aménagé en EPS, attraper le premier ballon oblige à faire une passe à un coéquipier pour construire en 3 touches'
    },
    tr03: {
      badge: 'Rotation',
      prompt: 'Quand ton équipe récupère le droit de servir (« side-out »), dans quel sens tous les joueurs tournent-ils ?',
      options: ['Sens des aiguilles d\'une montre', 'Sens inverse des aiguilles', 'Seul le plus grand joueur bouge', 'Personne ne bouge du set'],
      tip: 'Tourne toujours d\'UN poste dans le sens horaire quand ton équipe récupère le service — un nouveau serveur arrive en zone arrière droite !',
      takeaway: 'les équipes tournent d\'un poste dans le sens horaire à chaque fois qu\'elles récupèrent le service'
    },
    tr04: {
      badge: 'Réflexe Rapide',
      prompt: 'Quand un ballon arrive entre deux coéquipiers, dois-tu crier « J\'AI ! » (ou « MINE ! ») tôt et fort pour qu\'UN SEUL joueur y aille ?',
      options: ['Oui — crier « J\'ai ! » tôt & fort', 'Non — rester muet et plonger à deux'],
      tip: 'Annoncer tôt et fort (« J\'ai ! » / « Mine ! ») évite les collisions et empêche les deux joueurs de regarder le ballon tomber !',
      takeaway: 'crier « J\'ai ! » tôt et fort évite les collisions et empêche les ballons de tomber entre deux coéquipiers'
    },
    tr05: {
      badge: 'Poste de Service',
      prompt: 'Observe le schéma du demi-terrain (filet en haut). Quel numéro correspond au POSTE DE SERVICE ARRIÈRE DROIT (Poste 1) ?',
      options: ['Point 1', 'Point 2', 'Point 3', 'N\'importe où sur le terrain'],
      tip: 'Le Point 1 (arrière droit) est toujours le poste de service — lors de la rotation horaire, l\'avant droit recule en Poste 1 pour servir !',
      takeaway: 'le coin arrière droit (Point 1) est le poste de service dans une rotation classique à 6 joueurs'
    },
    tr06: {
      badge: 'Placement Malin',
      prompt: 'Au lieu de frapper chaque 3e ballon droit dans les mains du défenseur central, où viser ton attaque ?',
      options: ['Coins profonds, court filet, ou intervalles', 'Droit sur la poitrine du passeur adverse', 'En bas dans la bande inférieure du filet', 'Très haut dans le panneau de basketball'],
      tip: 'Viser les coins libres, les balles courtes derrière le filet ou les intervalles entre deux défenseurs oblige l\'adversaire à courir !',
      takeaway: 'viser les coins ouverts, les zones courtes derrière le filet ou les intervalles entre défenseurs rapporte plus de points'
    },
    tr07: {
      badge: 'Choisis Deux',
      prompt: 'Pourquoi notre règle EPS (attrapé permis en 1re touche, passe OBLIGATOIRE à un partenaire) améliore-t-elle tant le jeu ? Choisis DEUX raisons.',
      options: ['Encourage le jeu collectif en 3 touches', 'Laisse le temps d\'offrir une passe haute', 'Interdit le service et la rotation', 'Oblige un joueur à jouer tout seul'],
      tip: 'Supprimer la panique de la 1re touche permet à tous de pratiquer la vraie structure : Contrôle → Passe au coéquipier → Attaque !',
      takeaway: 'la règle attrapé-puis-passe développe le jeu collectif en 3 touches et permet de délivrer une passe haute propre'
    },
    tr08: {
      badge: 'Ligne Avant vs Arrière',
      prompt: 'Observe le demi-terrain. Quel numéro désigne la ZONE D\'ATTAQUE AVANT (dans la zone des 3 mètres, au plus près du filet) ?',
      options: ['Point 2', 'Point 1', 'Point 3', 'Derrière la ligne de fond'],
      tip: 'Le Point 2 se trouve en ligne avant, devant la ligne des 3 mètres — là où les joueurs avant peuvent contrer et smasher au filet !',
      takeaway: 'la zone avant à l\'intérieur de la ligne des 3 mètres est celle où les attaquants avant contrent et smashent au filet'
    },
    tr09: {
      badge: 'Moment de Rotation',
      prompt: 'Ton équipe GAGNE un échange sur TON PROPRE service (passant de 12–10 à 13–10). Devez-vous tourner avant le service suivant ?',
      options: ['Non — le même serveur continue', 'Oui — tourner d\'un cran chaque point', 'Oui — tourner dans le sens inverse', 'Changer de camp immédiatement'],
      tip: 'On ne tourne QUE lorsqu\'on récupère le service adverse (« side-out ») — quand tu marques sur ton service, le même joueur continue de servir !',
      takeaway: 'les équipes ne tournent qu\'en récupérant le service ; marquer sur son propre service garde le même serveur'
    },
    tr10: {
      badge: 'Soutien à l\'Attaquant',
      prompt: 'Pendant que ton coéquipier avant saute pour SMASHER au filet, que doivent faire les partenaires proches ?',
      options: ['Se rapprocher bas pour couvrir', 'Reculer calmement en ligne de fond', 'Sauter pour contrer leur partenaire', 'Se retourner vers le tableau score'],
      tip: 'Couvrir l\'attaquant — en restant bas à deux mètres derrière lui — permet de sauver un ballon contré et de continuer l\'échange !',
      takeaway: 'les coéquipiers doivent se placer bas pour couvrir l\'attaquant si l\'adversaire contre le smash'
    },
    tr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation tactique sur le Volleyball est FAUSSE ?',
      options: ['Renvoyer en 1 touche bat 3 touches', 'Crier « J\'ai ! » évite les chocs', 'La rotation horaire change serveur', 'Viser les intervalles fait bouger'],
      tip: 'Renvoyer direct sur la 1re touche offre souvent une « balle facile » à l\'adversaire — construire en 3 touches crée une attaque bien plus forte !',
      takeaway: 'construire une attaque en 3 touches est bien plus efficace que de renvoyer une balle facile dès la première touche'
    },
    tr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les joueurs ARRIÈRE en 6c6 officiel est FAUSSE ?',
      options: ['Les arrière peuvent contrer au filet', 'Ils peuvent attaquer derrière les 3 m', 'Ils passent devant au fil des rotations', 'Ils assurent réception et défense'],
      tip: 'Les joueurs arrière n\'ont PAS le droit de contrer au filet — seuls les 3 joueurs de la ligne avant peuvent effectuer un contre !',
      takeaway: 'seuls les joueurs avant peuvent contrer au filet ; les joueurs arrière doivent prendre impulsion derrière la ligne des 3 m pour attaquer'
    },
    rs01: {
      badge: 'Max 3 Touches',
      prompt: 'En Volleyball classique, quel est le nombre MAXIMUM de touches autorisées par équipe pour renvoyer le ballon ?',
      options: ['3 touches', '1 touche', '5 touches', 'Touches illimitées'],
      tip: 'Une équipe dispose de 3 touches maximum (et un joueur ne peut pas toucher deux fois de suite). Astuce : un contre au filet ne compte PAS, donc 4 contacts peuvent se produire après un contre !',
      takeaway: 'une équipe dispose de 3 touches maximum pour renvoyer le ballon, sans qu\'un joueur ne le touche deux fois de suite'
    },
    rs02: {
      badge: 'Réflexe Rapide',
      prompt: 'Si un ballon retombe directement SUR LA LIGNE blanche de délimitation du terrain, est-il DEDANS (IN) ou DEHORS (OUT) ?',
      options: ['DEDANS — la ligne compte', 'DEHORS — tout doit être dedans'],
      tip: 'Comme au tennis et au badminton, la ligne fait partie du terrain — si le ballon touche la ligne, il est DEDANS !',
      takeaway: 'au volleyball, un ballon qui touche la ligne de délimitation est dedans (IN)'
    },
    rs03: {
      badge: 'Rally Scoring',
      prompt: 'En Volleyball moderne (RALLY SCORING), qui marque un point à la fin de chaque échange ?',
      options: ['L\'équipe qui gagne l\'échange', 'Seule l\'équipe qui sert marque', 'Les deux équipes gagnent 1 point', 'Seule l\'équipe qui reçoit marque'],
      tip: 'Chaque échange rapporte un point à l\'équipe qui le remporte ! Un set classique se joue en 25 points (2 pts d\'écart) et un 5e set en 15 points.',
      takeaway: 'le rally scoring attribue un point à l\'équipe qui remporte chaque échange'
    },
    rs04: {
      badge: 'Sécurité Terrain',
      prompt: 'Un ballon perdu roule sur ton terrain depuis le match d\'EPS voisin pendant un échange. Que faire TOUT DE SUITE ?',
      options: ['Crier « BALLE ! », stopper & rouler', 'Taper fort au pied dans le gymnase', 'Continuer à sauter juste à côté', 'L\'ignorer jusqu\'à la fin du set'],
      tip: 'Retomber sur un ballon qui roule provoque de graves entorses de cheville ! Crie « Balle ! », arrête le jeu et fais-le rouler doucement sous le filet.',
      takeaway: 'il faut stopper immédiatement le jeu si un ballon perdu roule sur le terrain et le faire rouler prudemment hors zone'
    },
    rs05: {
      badge: 'Filet & Ligne Centrale',
      prompt: 'En smashant ou en contrant au filet, que se passe-t-il si tu touches la bande supérieure du filet OU passes entièrement dessous ?',
      options: ['Faute — point à l\'adversaire', 'Point bonus pour le courage', 'Le jeu continue normalement', 'Service rejoué automatiquement'],
      tip: 'Toucher le filet pendant l\'action est une faute — et passer entièrement sous la ligne centrale crée un gros risque d\'entorse sur le pied adverse !',
      takeaway: 'toucher le filet pendant l\'action ou franchir la ligne centrale dans l\'espace adverse est une faute et un risque de blessure'
    },
    rs06: {
      badge: 'Rendre le Ballon',
      prompt: 'Une fois l\'échange terminé, quelle est la façon la plus sûre et respectueuse de rendre le ballon au serveur adverse ?',
      options: ['Le faire rouler SOUS le filet', 'Le smasher vers son visage', 'Le shooter vers le plafond', 'Le laisser tomber et partir'],
      tip: 'Faire rouler doucement le ballon sous le filet garde le gymnase sûr et montre un vrai fair-play !',
      takeaway: 'faire rouler doucement le ballon sous le filet au serveur suivant est la règle de sécurité et de courtoisie au volleyball'
    },
    rs07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX situations parfaitement LÉGALES selon les règles officielles du Volleyball.',
      options: ['Un service frôle le filet et passe bon', 'Sauver le ballon nettement avec le pied', 'Attraper et lancer en match FIVB', 'Utiliser 4 touches avant de renvoyer'],
      tip: 'Un service qui touche la bande du filet et retombe dedans est bon (« jeu ! »), et on peut utiliser le pied pour un sauvetage net !',
      takeaway: 'un service qui touche le filet et retombe dedans ainsi qu\'un sauvetage net du pied sont tous deux légaux au volleyball'
    },
    rs08: {
      badge: 'Porté & Double Touche',
      prompt: 'En Volleyball classique (non aménagé), pourquoi un « PORTÉ » ou une « DOUBLE TOUCHE » sont-ils sifflés comme fautes ?',
      options: ['Les contacts doivent être secs et nets', 'Interdit de toucher avec les mains', 'Seul l\'arbitre a le droit de passer', 'Une seule touche est autorisée'],
      tip: 'Sauf dans notre jeu aménagé EPS d\'initiation, le volleyball officiel impose des contacts vifs de rebond, sans attraper ni porter !',
      takeaway: 'le volleyball officiel sanctionne les portés et doubles touches pour garder des contacts secs et nets'
    },
    rs09: {
      badge: 'Règle du Contre',
      prompt: 'Un joueur avant saute au filet, dévie un smash adverse au CONTRE et le ballon retombe de SON côté. Combien de touches reste-t-il à son équipe ?',
      options: ['Toutes les 3 touches', 'Seulement 2 touches', 'Zéro touche restante', 'Seulement 1 touche'],
      tip: 'Règle classique : en salle, un contre ne compte PAS dans les 3 touches de l\'équipe, et le contreur peut même rejouer la balle juste après !',
      takeaway: 'en salle, le contact d\'un contre ne compte pas dans les 3 touches de l\'équipe, qui conserve ses 3 touches'
    },
    rs10: {
      badge: 'Règle des Antennes',
      prompt: 'À quoi servent les deux ANTENNES rayées rouge et blanc fixées aux bords gauche et droit du filet de volleyball ?',
      options: ['Marquer les limites latérales en l\'air', 'Mesurer la taille des joueurs', 'Soutenir tout le poids du filet', 'Compter le nombre de services'],
      tip: 'Si le ballon touche une antenne ou passe à l\'extérieur des antennes, il est immédiatement DEHORS — même s\'il retombe dans le terrain !',
      takeaway: 'les antennes rouge et blanc marquent les limites verticales de passage au filet ; toucher ou passer dehors est faute'
    },
    rs11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle officielle de SCORE au Volleyball est FAUSSE ?',
      options: ['À 24–24, le point suivant gagne 25–24', 'Il faut 2 points d\'écart (ex. 26–24)', 'Un 5e set se joue en 15 pts (écart 2)', 'Chaque échange vaut 1 point'],
      tip: 'Il FAUT 2 points d\'écart ! À 24–24, on continue jusqu\'à 2 points d\'avance (26–24, 27–25…) — contrairement au badminton, il n\'y a pas de plafond à 30 en FIVB officielle, même si certains tournois scolaires plafonnent à 30 pour le timing.',
      takeaway: 'un set de volleyball exige 2 points d\'écart ; à 24–24, le jeu continue jusqu\'à ce qu\'une équipe mène de 2 points'
    },
    rs12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les touches et contres en Volleyball en salle est FAUSSE ?',
      options: ['On a le droit de contrer un service', 'Un contre ne compte pas dans 3 touches', 'Un ballon sur la ligne est DEDANS', 'Pas 2 touches de suite (sauf contre)'],
      tip: 'En volleyball en salle (et sur plage), contrer ou smasher directement le service adverse au filet est strictement INTERDIT !',
      takeaway: 'contrer directement le service adverse est interdit en volleyball en salle classique'
    },
    lf01: {
      badge: 'Transfert Physique',
      prompt: 'Quelle épreuve du Panthers Fitness Challenge mesure la PUISSANCE explosive des jambes utile pour sauter haut au smash ou au contre ?',
      options: ['Saut en longueur sans élan', 'Souplesse (Sit & Reach)', 'Course de 1500 m', 'Force de préhension (Grip)'],
      tip: 'Puissance = Vitesse + Force ! Une poussée explosive des jambes te propulse bien au-dessus du filet pour smasher et contrer.',
      takeaway: 'la puissance explosive des jambes (comme au saut en longueur sans élan) aide à sauter plus haut au smash et au contre'
    },
    lf02: {
      badge: 'Physique de la Passe',
      prompt: 'Pourquoi faire une passe en ARC ÉLEVÉ (Schéma 1) aide-t-elle bien plus ton partenaire qu\'une balle basse et tendue ?',
      options: ['Laisse le temps de se placer dessous', 'Fait disparaître le ballon du terrain', 'Les balles basses sont interdites', 'Les balles hautes vont plus vite'],
      tip: 'Un bel arc parabolique offre de précieuses secondes à ton attaquant pour lire la trajectoire, s\'élancer et frapper proprement !',
      takeaway: 'une passe en arc élevé donne au partenaire le temps de se placer dessous et de bien synchroniser son attaque'
    },
    lf03: {
      badge: 'Lien Maths',
      prompt: 'Dans un set en 25 points (2 points d\'écart), l\'équipe A mène 23–21. Combien d\'échanges supplémentaires MINIMUM doit-elle gagner pour remporter le set (Maths) ?',
      options: ['2 échanges (25–21)', '1 échange (24–21)', '5 échanges', '10 échanges'],
      tip: '23 + 2 = 25 points, et 25 − 21 = 4 (au moins 2 points d\'écart) : gagner 2 échanges de plus suffit pour conclure le set !',
      takeaway: 'en menant 23–21, une équipe a besoin d\'au moins 2 points de plus pour atteindre 25 avec 2 points d\'écart'
    },
    lf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Un temps de réaction vif (comme notre test Panthers de la loi de Hick) aide-t-il un défenseur arrière à défendre un smash puissant ?',
      options: ['Oui — essentiel contre un smash', 'Non — la réaction ne sert à rien'],
      tip: 'Un smash traverse le terrain en une fraction de seconde — lecture visuelle rapide et réflexes vifs sont indispensables en défense !',
      takeaway: 'un temps de réaction rapide est crucial pour les défenseurs arrière face aux smashs rapides'
    },
    lf05: {
      badge: 'Angle de Réflexion',
      prompt: 'En Physique, le ballon rebondit sur ton plateau de manchette comme la lumière sur un miroir. Si ton plateau est trop penché EN ARRIÈRE vers toi, où ira le ballon ?',
      options: ['Tout droit derrière toi hors limites', 'Bas et tendu par-dessus le filet', 'Tout droit vers tes chaussures', 'Sur le côté gauche uniquement'],
      tip: 'Angle d\'incidence = angle de réflexion ! Incline légèrement ton plateau vers le passeur pour que le ballon remonte proprement au filet.',
      takeaway: 'incliner proprement son plateau d\'avant-bras vers la cible contrôle l\'angle de rebond en manchette'
    },
    lf06: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités techniques du Panthers Fitness Challenge (en plus de la Puissance) qui améliorent directement le jeu au Volleyball.',
      options: ['Agilité (Criss Cross) pour couvrir', 'Coordination œil-main pour passes', 'Endurance 1500 m à allure fixe', 'Force de préhension 60 secondes'],
      tip: 'Le volleyball enchaîne démarrages rapides (Agilité) et synchronisation œil-main précise (Coordination) !',
      takeaway: 'l\'agilité pour couvrir le terrain et la coordination œil-main pour passer et smasher améliorent directement le jeu'
    },
    lf07: {
      badge: 'Filières Énergétiques',
      prompt: 'Un échange de volleyball dure souvent 5 à 10 secondes de sauts et démarrages explosifs suivis d\'une pause. Quelle filière fournit cet effort explosif ?',
      options: ['La filière anaérobie', 'Uniquement l\'aérobie lente', 'La filière digestive', 'L\'énergie solaire'],
      tip: 'Le volleyball enchaîne de courts efforts ANAÉROBIES explosifs pour sauter et plonger, tandis que l\'endurance aérobie aide à récupérer entre les points !',
      takeaway: 'les échanges courts et explosifs de 5 à 10 secondes sollicitent la filière anaérobie, l\'aérobie aidant la récupération'
    },
    lf08: {
      badge: 'Loi de Hick',
      prompt: 'Comment un PASSEUR malin utilise-t-il la LOI DE HICK pour piéger le contreur adverse ?',
      options: ['Cache son choix entre 2–3 attaquants', 'Montre son attaquant 5 s à l\'avance', 'Passe toujours au même coéquipier', 'Ferme les yeux avant de toucher'],
      tip: 'Forcer le contreur adverse à hésiter entre 2 ou 3 attaquants ralentit son temps de réaction (Loi de Hick), laissant un filet ouvert !',
      takeaway: 'un passeur utilise la loi de Hick en offrant plusieurs options d\'attaque pour ralentir la réaction du contreur adverse'
    },
    lf09: {
      badge: 'Effet Magnus',
      prompt: 'Pourquoi un service smashé ou un smash lifté (topspin) plonge-t-il vers le sol PLUS VITE que sous l\'effet de la gravité seule (Physique) ?',
      options: ['L\'effet Magnus', 'Un ballon plus lourd', 'Un aimant au filet', 'Un vide d\'air total'],
      tip: 'Le topspin crée une pression d\'air plus forte au-dessus du ballon et plus faible en dessous ; l\'effet Magnus rabat le ballon vers le bas.',
      takeaway: 'le topspin sur un smash ou un service utilise l\'effet Magnus pour faire plonger le ballon dans le terrain'
    },
    lf10: {
      badge: 'Géométrie du Terrain',
      prompt: 'Un terrain de volleyball en salle mesure 18 m de long sur 9 m de large (chaque camp est un carré de 9 m × 9 m). Quelle est la surface d\'UN demi-terrain (Maths) ?',
      options: ['81 m²', '18 m²', '36 m²', '162 m²'],
      tip: '9 m × 9 m = 81 m² par camp (162 m² au total) — chacun des 6 joueurs couvre ainsi environ 13,5 m² en moyenne !',
      takeaway: 'chaque moitié d\'un terrain standard de 18 m × 9 m est un carré de 9 m × 9 m d\'une surface de 81 m²'
    },
    lf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien entre Physique/Forme et Volleyball est FAUX ?',
      options: ['Jambes raides amortissent mieux le saut', 'Plier les genoux réduit le choc au sol', 'Un arc haut laisse temps de s\'élancer', 'La puissance des jambes monte le saut'],
      tip: 'Atterrir jambes raides verrouillées envoie tout le choc dans les genoux et chevilles — amortis toujours souplement sur deux pieds fléchis !',
      takeaway: 'plier les genoux à la réception d\'un smash ou d\'un contre allonge le temps de freinage et protège les articulations'
    },
    lf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le « SERVICE FLOTTANT » (frappé sec sans rotation) est FAUSSE ?',
      options: ['Il suit toujours une courbe régulière', 'La turbulence le fait flotter en l\'air', 'On le frappe sec au centre main ferme', 'Il complique beaucoup la réception'],
      tip: 'Parce qu\'un service flottant n\'a AUCUNE rotation, les tourbillons d\'air le font dévier de façon imprévisible — un vrai cauchemar en réception !',
      takeaway: 'un service flottant sans rotation dévie de façon imprévisible à cause des turbulences d\'air'
    },
    wv01: {
      badge: 'Origines (1895)',
      prompt: 'Le volleyball a été inventé en 1895 par William G. Morgan à Holyoke (Massachusetts), 4 ans seulement après le basketball tout près ! Quel était son nom d\'origine ?',
      options: ['Mintonette', 'Handball', 'Net-Tennis', 'Skyball'],
      tip: 'Morgan l\'avait d\'abord appelé « Mintonette » (inspiré du badminton), avant qu\'un spectateur ne remarque que les joueurs « volaient » (volley) le ballon !',
      takeaway: 'William G. Morgan a inventé le volleyball en 1895 au Massachusetts sous le nom de Mintonette'
    },
    wv02: {
      badge: 'Volley Assis',
      prompt: 'En VOLLEYBALL ASSIS paralympique, quelle partie du corps DOIT rester en contact avec le sol quand on joue ou attaque le ballon ?',
      options: ['Le bassin / les fesses', 'Les deux coudes seuls', 'Un pied debout', 'Les deux genoux seuls'],
      tip: 'En Volley Assis, décoller le bassin du sol en jouant le ballon est une faute de « soulevé » — ce qui crée des échanges ultra-rapides !',
      takeaway: 'en Volleyball Assis paralympique, le bassin doit rester en contact avec le sol lors de la frappe'
    },
    wv03: {
      badge: 'Beach-Volley',
      prompt: 'Combien de joueurs par équipe s\'affrontent sur le sable en BEACH-VOLLEY olympique ?',
      options: ['2 joueurs par équipe', '6 joueurs par équipe', '11 joueurs par équipe', '1 joueur par équipe'],
      tip: 'Le Beach-Volley se joue à 2 contre 2 sur le sable sans remplacement — exigeant endurance, polyvalence et communication !',
      takeaway: 'le Beach-Volley olympique se joue à 2 contre 2 sur le sable sans remplacement'
    },
    wv04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le terrain est-il PLUS PETIT et le filet PLUS BAS en Volleyball Assis qu\'en Volleyball debout en salle ?',
      options: ['Oui — terrain plus petit & filet bas', 'Non — exactement la même hauteur'],
      tip: 'Le Volley Assis se joue sur un terrain de 10 m × 6 m avec un filet bas (1,15 m hommes / 1,05 m femmes), rendant le jeu très nerveux !',
      takeaway: 'le Volleyball Assis utilise un terrain plus petit (10 m × 6 m) et un filet plus bas que le volleyball debout'
    },
    wv05: {
      badge: 'Stars Olympiques Suisses',
      prompt: 'La Suisse brille au sommet du Beach-Volley féminin ! Quel duo suisse a remporté le BRONZE olympique devant la Tour Eiffel à Paris 2024 ?',
      options: ['Tanja Hüberli & Nina Brunner', 'Roger Federer & Stan Wawrinka', 'Giulia Steingruber & Lara Gut', 'Mujinga & Ditaji Kambundji'],
      tip: 'Tanja Hüberli et Nina Brunner ont décroché le bronze à Paris 2024 — après le bronze suisse de Joana Heidrich et Anouk Vergé-Dépré à Tokyo 2020 !',
      takeaway: 'les joueuses suisses Tanja Hüberli et Nina Brunner ont remporté le bronze olympique en beach-volley à Paris 2024'
    },
    wv06: {
      badge: 'Rôle Spécialiste',
      prompt: 'En Volleyball 6c6, pourquoi un joueur (appelé le LIBÉRO) porte-t-il un maillot d\'une couleur COMPLÈTEMENT DIFFÉRENTE de ses coéquipiers ?',
      options: ['C\'est un spécialiste défensif arrière', 'C\'est le seul autorisé à servir', 'Il a oublié son maillot d\'équipe', 'Il sert de juge de ligne officiel'],
      tip: 'Le Libéro porte un maillot distinct comme spécialiste arrière de la réception et défense — il ne passe jamais en ligne avant et ne contre pas !',
      takeaway: 'le Libéro porte un maillot distinctif en tant que spécialiste arrière de la réception et de la défense'
    },
    wv07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX faits expliquant pourquoi le VOLLEYBALL ASSIS est si inclusif et captivant en EPS.',
      options: ['Joueurs valides et handicapés ensemble', 'Glissades rapides au sol bras & gainage', 'Une seule touche permise par camp', 'Il n\'y a aucun filet en Volley Assis'],
      tip: 'Le Volley Assis permet à tous de jouer à armes égales sur le sol, tout en développant un gainage, des bras et des réflexes impressionnants !',
      takeaway: 'le Volleyball Assis permet à des joueurs avec et sans handicap de jouer ensemble à armes égales'
    },
    wv08: {
      badge: 'Fédération Mondiale',
      prompt: 'Quelle fédération internationale gouverne le Volleyball et le Beach-Volley dans le monde, avec son siège tout près d\'ici à LAUSANNE ?',
      options: ['FIVB', 'FIFA', 'FIBA', 'UEFA'],
      tip: 'Juste au bord du lac à Lausanne, en Suisse, la FIVB (Fédération Internationale de Volleyball) dirige le volleyball en salle et sur plage dans le monde !',
      takeaway: 'la FIVB gouverne le volleyball mondial et a son siège à Lausanne, en Suisse'
    },
    wv09: {
      badge: 'Règle Volley Assis',
      prompt: 'Quelle GRANDE différence de règle existe en VOLLEYBALL ASSIS paralympique alors qu\'elle est INTERDITE en salle debout ?',
      options: ['Contrer le service est autorisé', 'Six touches sont permises par camp', 'Deux rebonds au sol sont permis', 'Aucune rotation n\'existe en match'],
      tip: 'Comme le filet est bas et les joueurs assis, contrer (ou attaquer) directement le service adverse EST autorisé en Volleyball Assis !',
      takeaway: 'contrairement au volleyball debout, contrer directement le service adverse est autorisé en Volleyball Assis'
    },
    wv10: {
      badge: 'Beach vs Salle',
      prompt: 'En BEACH-VOLLEY olympique (2c2), comment la règle du CONTRE diffère-t-elle du 6c6 en salle ?',
      options: ['Le contre compte dans les 3 touches', 'Le contre est totalement interdit', 'On obtient 5 touches après un contre', 'Les sets se jouent en 50 points'],
      tip: 'Subtile différence ! En salle le contre ne compte PAS comme touche, alors qu\'en Beach-Volley il compte comme la 1re touche (il en reste 2) !',
      takeaway: 'en Beach-Volley, un contre compte comme une des 3 touches de l\'équipe, contrairement au jeu en salle'
    },
    wv11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'histoire mondiale du Volleyball est FAUSSE ?',
      options: ['Le volley en salle a débuté aux JO 2016', 'Le volley en salle a débuté à Tokyo 1964', 'Le Volley Assis a débuté aux Para 1980', 'Le Beach-Volley a débuté à Atlanta 1996'],
      tip: 'Le volleyball en salle est olympique depuis Tokyo 1964 (hommes et femmes !), le Volley Assis depuis 1980 et le Beach-Volley depuis 1996 !',
      takeaway: 'le volleyball en salle a débuté aux JO de 1964, le Volley Assis aux Paralympiques de 1980 et le Beach-Volley en 1996'
    },
    wv12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le rôle du LIBÉRO est FAUSSE ?',
      options: ['Le Libéro peut sauter contrer au filet', 'Le Libéro porte un maillot différent', 'Le Libéro est spécialiste défense arrière', 'Le Libéro entre librement en arrière'],
      tip: 'Le Libéro est strictement un spécialiste arrière — il n\'a PAS le droit de contrer ni d\'attaquer un ballon au-dessus du bord supérieur du filet !',
      takeaway: 'le Libéro est strictement un spécialiste défensif arrière et ne peut ni contrer ni attaquer au-dessus du filet'
    }
  }
};
