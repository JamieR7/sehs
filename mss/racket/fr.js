// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Racket Discovery — mss/racket/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Sports de Raquette',
  reflectionTitle: 'RÉFLEXION SPORTS DE RAQUETTE',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏸 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Sports de Raquette ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide des Sports de Raquette →',
    refCalloutSub: "L'essentiel des 5 axes (Badminton/Tennis/Ping-Pong, tactiques, Squash/Padel, débats de mots et sciences) avant de commencer.",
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
    diaryHeader: "🏸 Sports de Raquette — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Langues) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La traînée du volant et l'effet Magnus rejoignent les Sciences, les origines arabe/française (raquette/racket/l'œuf) les Langues, et l'Agilité le Panthers Challenge...",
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
    big_three: '1. Prises, Coups & Le Big 3 (12)',
    tactics_transfer: '2. Points Communs & Tactiques (12)',
    squash_padel: '3. Squash, Padel & Autres (12)',
    naming_debates: '4. Débats de Noms & Orthographe (12)',
    science_icons: '5. Sciences, Sécurité & Icônes (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🎯', title: 'Scout du Replacement', prompt: "Observe un terrain ou une table pendant 20 secondes : repère UN joueur qui revient vite vers sa base centrale (« T ») après chaque frappe !" },
    { emoji: '🏸', title: 'Détective des Cordages', prompt: "Regarde autour du gymnase pendant 20 secondes : compte combien de raquettes ont un CORDAGE vs combien sont pleines — puis donne ton verdict sur « Sports de Raquette » !" },
    { emoji: '👀', title: "Créateur d'Espaces", prompt: "Observe un échange en direct pendant 20 secondes : repère UNE belle combinaison (long puis court, ou gauche puis droite) qui déplace l'adversaire." },
    { emoji: '🛡️', title: 'Commissaire Bulle Sécurité', prompt: "Vérifie la salle pendant 20 secondes : assure-toi que chaque joueur garde sa bulle de frappe libre et que les balles perdues sont ramassées vite." }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Grips, Strokes & The Big 3 -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏸</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Badminton, Tennis &amp; Ping-Pong</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Prises, Coups &amp; Le Big 3</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Bases Communes :</strong> Démarre avec une <strong>prise « poignée de main »</strong> relâchée et cale un petit <strong>split-step</strong> sur la pointe des pieds à la frappe adverse.</li>
        <li>• <strong>Différences Clés :</strong> <strong>Badminton</strong> = 0 rebond, service par-dessous, fouetté avant-bras/poignet (Dégagé, Amorti, Smash). <strong>Tennis</strong> = 0 ou 1 rebond, geste ample, 2 balles de service. <strong>Tennis de Table</strong> = 1 rebond obligatoire (pas de volée !), lancer de 16 cm paume ouverte rebondissant d'abord de ton côté, prise Shakehand ou Porte-plume.</li>
      </ul>
    </div>

    <!-- 2. Similarities, Differences & Tactical Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🎯</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Tactiques Universelles</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Points Communs, Différences &amp; Transfert</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Tactiques Universelles :</strong> Reviens vite à ta <strong>Base centrale / « T »</strong>, déplace l'adversaire (avant-arrière &amp; gauche-droite), vise son côté faible et privilégie la régularité à la frappe à 100 %.</li>
        <li>• <strong>Scores &amp; Doubles :</strong> Tennis = 15-30-40 ; Badminton = 21 (simple étroit, double couloirs ; Attaque Avant-Arrière / Défense Côte à côte) ; Tennis de Table = 11 (2 services chacun).</li>
      </ul>
    </div>

    <!-- 3. Squash, Padel & The Wider Racket World -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🧱</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Murs &amp; Palettes</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Squash, Padel &amp; Autres Sports</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Squash (JO LA 2028 !) :</strong> Salle à 4 murs sans filet, frapper au-dessus du <strong>Tin</strong> métallique, la balle chaude rebondit mieux, toujours stopper &amp; appeler <strong>« Let »</strong> si l'adversaire gêne !</li>
        <li>• <strong>Padel &amp; Pickleball :</strong> <strong>Padel</strong> = double 2c2, service cuillère après rebond, rebonds sur vitres (après 1 rebond au sol !), score tennis. <strong>Pickleball</strong> = raquette pleine, balle trouée, pas de volée dans la <strong>Kitchen</strong>.</li>
      </ul>
    </div>

    <!-- 4. The Great Naming & Spelling Debates -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">😂</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Clin d'Œil Linguistique</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Les Grands Débats de Noms &amp; d'Orthographe</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>« Racket » vs « Racquet » (en anglais) :</strong> Les deux sont valides ! <strong>« Racket »</strong> est plus ancien ET officiel à l'ITF/BWF (et signifie aussi « vacarme » !), tandis que <strong>« racquet »</strong> s'inspire du français. Pendant ce temps, le français utilise tranquillement <strong>« raquette »</strong> pour tout !</li>
        <li>• <strong>Sans Cordes ?!</strong> Tennis de Table (UK: bat, US: paddle, ITTF: racket), Padel et Pickleball ont <strong>ZÉRO cordage</strong> — d'où le nom <strong>Jeux de Filet et de Mur</strong>. Bonus : « Ping-Pong » était une marque de 1901, « love » = 0 vient probablement du français <em>l'œuf</em>, et « raquette » de l'arabe <em>rāḥat</em> (paume) !</li>
      </ul>
    </div>

    <!-- 5. Science, Safety & Swiss/World Icons -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Physique, Sécurité &amp; Icônes</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sciences, Sécurité &amp; Stars Suisses/Mondiales</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sécurité &amp; Sciences :</strong> Vérifie ta <strong>bulle de raquette</strong>, porte la <strong>dragonne de Padel</strong> &amp; les <strong>lunettes de Squash</strong>. Le volant vole liège devant (masse avant + traînée arrière) et sort du cordage jusqu'à <strong>565 km/h</strong> ; la balle de 2,7 g au Ping-Pong courbe fort via l'<strong>effet Magnus</strong>.</li>
        <li>• <strong>Stars Suisses &amp; Mondiales :</strong> <strong>Roger Federer</strong> (20 Grands Chelems), <strong>Martina Hingis</strong>, <strong>Stan Wawrinka</strong> &amp; <strong>Belinda Bencic</strong> ; les 4 Grands Chelems ; et les liens Panthers <strong>Réaction, Coordination &amp; Agilité</strong>.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    bg01: {
      badge: 'Bases Badminton',
      prompt: 'Au BADMINTON, combien de fois le volant a-t-il le droit de rebondir au sol avant que tu le frappes ?',
      options: ['Zéro (toujours de volée)', 'Une fois, comme au tennis', 'Deux fois s\'il touche filet', 'Trois fois en double'],
      tip: 'Contrairement au tennis et au tennis de table, un échange de badminton s\'arrête dès que le volant touche le sol !',
      takeaway: 'au badminton, le volant ne rebondit jamais au sol : chaque coup se joue en l\'air'
    },
    bg02: {
      badge: 'Prise Poignée de Main',
      prompt: 'En Badminton, Tennis et Tennis de Table, quelle est la façon la plus simple de tenir le manche pour un coup droit de base ?',
      options: ['« Serrer la main » du manche (V pouce-index)', 'Tenir comme une poêle, poignet raide', 'Tenir tout en haut du tamis ou bois', 'Utiliser deux mains sur chaque coup'],
      tip: '« Serrer la main » du manche donne un angle naturel du poignet pour passer fluidement du coup droit au revers !',
      takeaway: 'une prise « poignée de main » relâchée est la base universelle en badminton, tennis et tennis de table'
    },
    bg03: {
      badge: 'Service Ping-Pong',
      prompt: 'En quoi un service de TENNIS DE TABLE diffère-t-il d\'un service de Tennis juste après la frappe ?',
      options: ['Il DOIT rebondir sur TON camp d\'abord', 'On lance la balle à la main sur le filet', 'Au tennis, il rebondit sur ton camp', 'Il n\'y a aucune différence'],
      tip: 'Au tennis de table, le service rebondit une fois de ton côté, passe le filet, puis rebondit chez l\'adversaire — au tennis il passe direct !',
      takeaway: 'au tennis de table, le service doit rebondir sur son propre côté de la table avant de passer le filet'
    },
    bg04: {
      badge: 'Réflexe Rapide',
      prompt: 'Au BADMINTON, tout service légal doit-il être frappé PAR-DESSOUS (sous la taille / 1,15 m) plutôt que smashé au-dessus de la tête ?',
      options: ['Oui — service toujours par-dessous', 'Non — service smashé autorisé'],
      tip: 'Au badminton, le service se frappe toujours vers le haut sous la taille (1,15 m chez les pros) — un service par-dessus est interdit !',
      takeaway: 'au badminton, tout service légal se frappe par-dessous sous la hauteur de la taille'
    },
    bg05: {
      badge: 'Reprise d\'Appuis',
      prompt: 'En Badminton, Tennis et Tennis de Table, à quoi sert le « SPLIT-STEP » (reprise d\'appuis) au moment où l\'adversaire frappe ?',
      options: ['Petit saut sur pointes de pieds', 'Faire le grand écart en plein jeu', 'Rester bloqué à plat sur talons', 'Changer la raquette de main'],
      tip: 'Atterrir souplement sur la pointe des pieds à l\'instant de la frappe adverse charge tes jambes comme des ressorts pour jaillir !',
      takeaway: 'le split-step est un petit saut sur la pointe des pieds calé sur la frappe adverse pour réagir instantanément'
    },
    bg06: {
      badge: 'Tennis vs Badminton',
      prompt: 'Pourquoi le coup droit au Tennis utilise-t-il un grand geste du corps, alors que le Badminton mise surtout sur le fouetté AVANT-BRAS / POIGNET ?',
      options: ['La balle de tennis est ~11× plus lourde', 'Interdit de bouger l\'épaule au bad', 'Une raquette de tennis est plus légère', 'Les volants sont en acier massif'],
      tip: 'Une balle de tennis (~57 g) demande rotation du buste et accompagnement ; un volant (~5 g) réagit instantanément au fouetté du poignet !',
      takeaway: 'le tennis utilise un geste ample pour une balle de 57 g, alors que le badminton utilise le fouetté du poignet pour un volant de 5 g'
    },
    bg07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles officielles du service au Tennis de Table qui empêchent de cacher l\'effet.',
      options: ['Lancer la balle d\'au moins 16 cm main plate', 'Garder la balle visible derrière la table', 'Lâcher la balle droit sur la raquette', 'Servir caché sous la table'],
      tip: 'Lancer la balle à la verticale sur 16 cm minimum depuis une paume ouverte et visible permet à l\'adversaire de lire l\'effet !',
      takeaway: 'au tennis de table, le service doit être lancé d\'au moins 16 cm paume ouverte et rester visible derrière la table'
    },
    bg08: {
      badge: 'Prises Ping-Pong',
      prompt: 'À côté de la prise classique « orthodoxe » (Shakehand), quelle est l\'autre grande prise célèbre au Tennis de Table ?',
      options: ['Prise porte-plume (Penhold)', 'Prise poing fermé', 'Prise baseball à deux mains', 'Prise dos de la main'],
      tip: 'La prise porte-plume (Penhold) offre une mobilité éclair du poignet pour les services et les topspins coup droit !',
      takeaway: 'les deux grandes prises au tennis de table sont la prise Shakehand (orthodoxe) et la prise porte-plume (Penhold)'
    },
    bg09: {
      badge: 'Coups de Badminton',
      prompt: 'Au Badminton, quelle est la différence entre un DÉGAGÉ (Clear), un AMORTI (Drop) et un SMASH ?',
      options: ['Dégagé = fond ; Amorti = filet ; Smash = piqué', 'Dégagé = filet ; Amorti = 2 rebonds ; Smash = bas', 'Les trois tombent exactement au même endroit', 'Ils ne sont autorisés qu\'en match de double'],
      tip: 'Préparer les trois coups exactement de la même manière masque ton intention jusqu\'à la dernière milliseconde !',
      takeaway: 'au badminton, le dégagé va haut et loin, l\'amorti tombe près du filet et le smash plonge vite vers le sol'
    },
    bg10: {
      badge: 'Contrôle d\'Effet',
      prompt: 'Au Tennis et au Tennis de Table, frotter la balle vers le HAUT crée un TOPSPIN (lift). Pourquoi les joueurs l\'adorent-ils ?',
      options: ['Fait plonger la balle vite dedans', 'Fait flotter la balle hors limites', 'Empêche la balle de rebondir', 'Ralentit le geste à zéro'],
      tip: 'Le topspin rabat la balle dans le terrain grâce à l\'effet Magnus et la fait gicler vers l\'avant au rebond !',
      takeaway: 'frotter vers le haut crée un topspin qui fait plonger la balle dans le terrain avec plus de marge au filet'
    },
    bg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle sur le BIG 3 (Badminton, Tennis, Tennis de Table) est FAUSSE ?',
      options: ['Au Tennis de Table, la volée est permise', 'Au Tennis, la volée est permise (hors retour)', 'Au Badminton, zéro rebond au sol autorisé', 'Dans les 3 sports, toucher la ligne est BON'],
      tip: 'Au Tennis de Table, tu DOIS laisser la balle rebondir UNE fois sur ton camp — la frapper de volée au-dessus de la table donne le point à l\'adversaire !',
      takeaway: 'contrairement au tennis et au badminton, le tennis de table interdit les volées : la balle doit rebondir une fois'
    },
    bg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le SERVICE dans le Big 3 est FAUSSE ?',
      options: ['Au Tennis, on n\'a qu\'UN seul essai de service', 'Au Tennis, on a une 1re et une 2e balle', 'Au Badminton, on n\'a qu\'UN seul essai', 'Au Tennis de Table, on change tous les 2 pts'],
      tip: 'Le Tennis est le seul à offrir DEUX balles de service — le Badminton et le Tennis de Table n\'en donnent qu\'UNE seule !',
      takeaway: 'le tennis accorde une deuxième balle de service en cas de faute, contrairement au badminton et au tennis de table'
    },
    td01: {
      badge: 'Tactique Universelle #1',
      prompt: 'Observe le schéma du demi-terrain. Après avoir joué depuis un coin, vers quel point numéroté dois-tu vite te replacer au Badminton, Tennis ET Squash ?',
      options: ['Point 1 (la Base centrale / le « T »)', 'Point 2 (rester bloqué au fond)', 'Point 3 (collé au poteau du filet)', 'Sortir du terrain'],
      tip: 'Se replacer au Point 1 (la Base / le « T ») te place à égale distance de tous les coins pour le coup suivant !',
      takeaway: 'se replacer vite vers la base centrale (« T ») après chaque coup est une tactique universelle des sports de raquette'
    },
    td02: {
      badge: 'Créer des Espaces',
      prompt: 'Quelle est la tactique d\'attaque N° 1 qui fonctionne dans TOUS les jeux de filet/mur (Badminton, Tennis, Ping-Pong, Squash et Padel) ?',
      options: ['Déplacer l\'adversaire & viser le vide', 'Renvoyer droit sur sa raquette', 'Rester immobile dans un seul coin', 'Frapper à fond les yeux fermés'],
      tip: 'Que ce soit sur une table de 2,7 m ou un court de 24 m, déplacer l\'adversaire crée des espaces grands ouverts !',
      takeaway: 'déplacer l\'adversaire hors de sa position pour attaquer l\'espace libre fonctionne dans tous les sports de raquette'
    },
    td03: {
      badge: 'Comparer les Scores',
      prompt: 'Lequel de nos 3 grands sports utilise le score original « 0 (Love) – 15 – 30 – 40 – Jeu » ?',
      options: ['Tennis', 'Badminton', 'Tennis de Table', 'Squash'],
      tip: 'Le Tennis utilise 15-30-40 (plus Égalité & Avantage), tandis que le Badminton se joue en 21 et le Tennis de Table en 11 !',
      takeaway: 'le tennis utilise le décompte 15-30-40, le badminton se joue en 21 points et le tennis de table en 11 points'
    },
    td04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le Badminton (en 21), le Tennis de Table (en 11) et le Squash (en 11) utilisent-ils TOUS le RALLY SCORING (chaque échange vaut 1 point) ?',
      options: ['Oui — chaque échange marque 1 point', 'Non — seul le serveur peut marquer'],
      tip: 'Aujourd\'hui, Badminton, Tennis de Table, Squash, Tennis et Padel attribuent tous un point à chaque échange !',
      takeaway: 'le badminton, le tennis de table, le tennis, le squash et le padel attribuent tous un point à chaque échange'
    },
    td05: {
      badge: 'Combo Fond-Filet',
      prompt: 'Au Badminton, tu frappes un dégagé profond vers le Point 2 (repoussant l\'adversaire au fond). Où jouer TON coup suivant ?',
      options: ['Amorti court au Point 3 (près filet)', 'Tout droit au Point 2 sur lui', 'Dans le bas du filet', 'Volontairement hors limites'],
      tip: 'Enchaîner long (fond) + court (filet) étire ton adversaire sur toute la longueur du terrain !',
      takeaway: 'combiner des coups profonds au fond avec des amortis courts au filet met l\'adversaire hors de position'
    },
    td06: {
      badge: 'Transfert de Compétences',
      prompt: 'Pourquoi un bon joueur de Badminton ou Tennis de Table progresse-t-il souvent très vite en Tennis, Padel ou Squash ?',
      options: ['Lecture, appuis & tactique transfèrent', 'Les cinq sports utilisent même balle', 'Les cinq terrains ont la même taille', 'Les règles sont 100 % identiques'],
      tip: 'C\'est toute la magie de la découverte des raquettes : suivre un projectile, gérer ses appuis et créer des espaces se transfèrent partout !',
      takeaway: 'la lecture de trajectoire, le split-step, l\'anticipation et la tactique se transfèrent entre tous les sports de raquette'
    },
    td07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX grandes DIFFÉRENCES entre le Badminton et le Tennis de Table.',
      options: ['Badminton = 0 rebond ; Ping-Pong = 1 rebond', 'Badminton = cordage ; Ping-Pong = bois/caoutchouc', 'Badminton sur table ; Ping-Pong sur herbe', 'Le Tennis de Table utilise un volant'],
      tip: 'Zéro rebond + raquette cordée (Badminton) contre 1 rebond obligatoire + raquette pleine recouverte de caoutchouc (Tennis de Table) !',
      takeaway: 'le badminton utilise une raquette cordée sans rebond, tandis que le tennis de table utilise une raquette pleine avec un rebond obligatoire'
    },
    td08: {
      badge: 'Simple vs Double',
      prompt: 'Au Badminton, comment la largeur du terrain change-t-elle pendant l\'échange entre SIMPLE (1c1) et DOUBLE (2c2) ?',
      options: ['Simple = étroit ; Double = couloirs', 'Simple = couloirs ; Double = étroit', 'Exactement les mêmes lignes partout', 'Le double retire le filet central'],
      tip: 'Retiens : en Simple le terrain est « long et étroit », tandis qu\'en Double les couloirs latéraux s\'ouvrent (avec un service plus court) !',
      takeaway: 'au badminton, le simple utilise les lignes intérieures étroites alors que le double ouvre les couloirs extérieurs'
    },
    td09: {
      badge: 'Viser le Point Faible',
      prompt: 'Ton adversaire a un énorme coup droit au Tennis ou Ping-Pong mais souffre en revers. Quel est le plan le plus malin ?',
      options: ['Insister sur son revers puis attaquer', 'Envoyer des balles faciles coup droit', 'Tenter un coup gagnant à 100 % direct', 'Refuser de servir avant qu\'il change'],
      tip: 'Viser le côté faible de l\'adversaire provoque des renvois plus courts et défensifs qui t\'ouvrent un coup gagnant facile !',
      takeaway: 'cibler le côté faible de l\'adversaire provoque des renvois défensifs qui préparent une attaque sûre'
    },
    td10: {
      badge: 'Placement en Double',
      prompt: 'En Double au Badminton, comment une paire intelligente change-t-elle de placement entre ATTAQUE (smash) et DÉFENSE ?',
      options: ['Attaque = Avant-Arrière ; Défense = Côte à côte', 'Attaque = Côte à côte ; Défense = Avant-Arrière', 'Les deux joueurs collés dans un coin', 'Un joueur sort du terrain'],
      tip: 'Avant-Arrière permet au joueur arrière de smasher pendant que l\'avant coupe au filet ; Côte à côte couvre toute la largeur en défense !',
      takeaway: 'en double au badminton, on joue avant-arrière en attaque et côte à côte en défense'
    },
    td11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle comparaison entre Badminton, Tennis et Tennis de Table est FAUSSE ?',
      options: ['Au Ping-Pong, un set va en 21 pts (5 services)', 'Le Ping-Pong moderne va en 11 pts (2 services)', 'Le Badminton va en 21 pts (plafond à 30)', 'Le Tennis demande 6 jeux (ou tie-break) par set'],
      tip: 'Le Tennis de Table est passé de 21 points (5 services) à des sets plus rapides de 11 points (2 services chacun) dès 2001 !',
      takeaway: 'le tennis de table moderne se joue en 11 points (changement de service tous les 2 points), et non en 21 points'
    },
    td12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle idée tactique est FAUSSE dans les sports de raquette ?',
      options: ['Frapper à 100 % bat toujours le placement', 'Revenir à la base réduit les angles', 'Varier rythme et effet gêne l\'adversaire', 'Faire jouer en déséquilibre crée erreurs'],
      tip: 'Les fautes directes font perdre bien plus de points que les coups gagnants — régularité et placement battent toujours la force brute !',
      takeaway: 'la régularité, le placement et les variations de rythme battent toujours la frappe à 100 % sans contrôle'
    },
    sp01: {
      badge: 'Plans de Terrains',
      prompt: 'Observe les 3 terrains. Quel numéro montre le SQUASH (une salle fermée à 4 murs où les DEUX joueurs partagent l\'espace et frappent le MÊME mur frontal) ?',
      options: ['Terrain 2', 'Terrain 1', 'Terrain 3', 'Aucun des trois'],
      tip: 'Terrain 1 = Court ouvert avec filet (Tennis/Bad/TT) ; Terrain 2 = Salle de Squash à 4 murs (sans filet !) ; Terrain 3 = Court de Padel vitré avec filet !',
      takeaway: 'le squash se joue dans une salle à 4 murs sans filet où les deux joueurs partagent l\'espace et frappent le mur frontal'
    },
    sp02: {
      badge: 'Boom du Padel',
      prompt: 'Observe les 3 terrains. Quel numéro montre le PADEL — ce sport en plein essor à Genève et en Europe, avec un filet ET des parois vitrées de rebond ?',
      options: ['Terrain 3', 'Terrain 1', 'Terrain 2', 'Aucun des trois'],
      tip: 'Le Terrain 3 est le Padel — mêlant le score et le filet du Tennis aux rebonds sur vitres façon Squash !',
      takeaway: 'le padel se joue à 2 contre 2 sur un terrain fermé combinant un filet central et des parois vitrées de rebond'
    },
    sp03: {
      badge: 'Format du Padel',
      prompt: 'En PADEL classique, combien de joueurs y a-t-il sur le terrain ?',
      options: ['2 contre 2 (double)', '1 contre 1 (simple)', '6 contre 6 (équipe)', '3 contre 3 (triples)'],
      tip: 'Le Padel se joue presque toujours en double 2c2, et chaque service se frappe à la cuillère sous la taille après un rebond !',
      takeaway: 'le padel classique se joue en double (2c2) et démarre toujours par un service à la cuillère après rebond'
    },
    sp04: {
      badge: 'Réflexe Rapide',
      prompt: 'Au SQUASH, la petite balle creuse en caoutchouc rebondit-elle BIEN MIEUX une fois qu\'elle a chauffé pendant l\'échange ?',
      options: ['Oui, la chauffer augmente son rebond', 'Non, elle rebondit mieux glacée'],
      tip: 'Froide, une balle de squash rebondit à peine — chauffer l\'air piégé à l\'intérieur augmente la pression et le rebond (Physique) !',
      takeaway: 'une balle de squash rebondit beaucoup plus haut une fois chauffée car l\'air intérieur augmente de pression'
    },
    sp05: {
      badge: 'Règles du Squash',
      prompt: 'Au SQUASH, comment appelle-t-on la plaque métallique en bas du mur frontal (qui joue le rôle du « filet ») ?',
      options: ['Le Tin, le toucher fait perdre le point', 'La Zone Bonus, qui rapporte 2 points', 'La Kitchen, zone sans volée', 'La Boîte de service uniquement'],
      tip: 'Chaque frappe au Squash doit toucher le mur frontal AU-DESSUS du Tin (qui fait un « clang ! » métallique si tu tires trop bas) !',
      takeaway: 'au squash, chaque coup doit frapper le mur frontal au-dessus de la plaque métallique du bas appelée le « tin »'
    },
    sp06: {
      badge: 'Vitres au Padel',
      prompt: 'Au PADEL, peux-tu laisser la balle adverse rebondir UNE fois au sol, frapper TA vitre arrière, puis la renvoyer par-dessus le filet ?',
      options: ['Oui, après 1 rebond au sol c\'est légal', 'Non, toucher la vitre arrête le point', 'Seulement si tu l\'attrapes d\'abord', 'Uniquement sur balle de match'],
      tip: 'Laisser la balle rebondir sur ta propre vitre te donne du temps — mais si elle touche la vitre AVANT le sol, elle est FAUTE !',
      takeaway: 'au padel, une fois que la balle a rebondi au sol dans le terrain, on peut la jouer après rebond sur ses vitres'
    },
    sp07: {
      badge: 'Cousin Pickleball',
      prompt: 'Un autre sport en plein essor est le PICKLEBALL (raquette pleine et balle trouée). Qu\'est-ce que la « KITCHEN » près du filet ?',
      options: ['La zone sans volée près du filet', 'Le snack-bar au bord du terrain', 'Le seul endroit où l\'on peut smasher', 'La zone de service au fond'],
      tip: 'La « Kitchen » (zone de non-volée) empêche de camper collé au filet pour tout smasher — créant des échanges malins tout en toucher !',
      takeaway: 'au pickleball, la « kitchen » est la zone de non-volée près du filet où il est interdit de volleyer'
    },
    sp08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons pour lesquelles le PADEL est si accessible et convivial pour les débutants comparé au Tennis.',
      options: ['Terrain plus petit & vitres prolongent jeu', 'Raquette courte pleine & service cuillère', 'Le Padel utilise une boule de bowling', 'Il n\'y a pas de filet au Padel'],
      tip: 'Terrain compact, service cuillère facile et vitres qui gardent la balle en jeu permettent de longs échanges dès la 1re séance !',
      takeaway: 'le terrain plus petit, le service à la cuillère et les vitres rendent le padel très accessible aux débutants'
    },
    sp09: {
      badge: 'Début Olympique !',
      prompt: 'Quel sport de raquette en salle fermée — réputé parmi les plus physiques au monde — fera ses DÉBUTS OLYMPIQUES historiques à Los Angeles 2028 ?',
      options: ['Squash', 'Tennis (olympique depuis 1896)', 'Badminton (olympique depuis 1992)', 'Tennis de Table (depuis 1988)'],
      tip: 'Après des décennies d\'attente, le Squash a officiellement été ajouté au programme des Jeux Olympiques de Los Angeles 2028 !',
      takeaway: 'le squash fera ses débuts historiques aux Jeux Olympiques de Los Angeles 2028'
    },
    sp10: {
      badge: 'Sécurité Squash',
      prompt: 'Comme les deux joueurs de Squash partagent la même salle, que DOIS-TU faire si ton adversaire se trouve dans l\'axe de ton geste ou de ton tir ?',
      options: ['T\'arrêter net et demander « Let »', 'Tirer droit sur lui pour un bonus', 'Le pousser avec ta raquette', 'Fermer les yeux et frapper fort'],
      tip: 'Sécurité avant tout au Squash : s\'il y a le MOINDRE risque de toucher ton adversaire avec la balle ou la raquette, stoppe et demande un « Let » !',
      takeaway: 'au squash, si l\'adversaire gêne la frappe ou la trajectoire, il faut s\'arrêter immédiatement et appeler « let »'
    },
    sp11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le PADEL est FAUSSE ?',
      options: ['On peut frapper direct la vitre adverse', 'La balle doit rebondir au sol avant vitre', 'Le Padel est né à Acapulco en 1969', 'Le Padel utilise le score 15–30–40'],
      tip: 'Si ton coup file directement sur la vitre arrière adverse SANS toucher son sol d\'abord, la balle est FAUTE !',
      takeaway: 'au padel, une balle doit rebondir au sol chez l\'adversaire avant de toucher sa vitre, sinon elle est faute'
    },
    sp12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le SQUASH est FAUSSE ?',
      options: ['La balle peut rebondir DEUX fois au sol', 'La balle peut rebondir au max UNE fois', 'On peut utiliser les murs latéraux/arrière', 'Les points colorés indiquent le rebond'],
      tip: 'Comme au tennis, le Squash n\'autorise qu\'UN SEUL rebond au sol — et les débutants utilisent des balles à point bleu/rouge plus vives !',
      takeaway: 'le squash autorise un seul rebond au sol, et des points de couleur indiquent la vivacité de la balle'
    },
    ns01: {
      badge: 'Où sont les Cordes ?',
      prompt: 'Observe les 3 raquettes du schéma. Quel numéro a vraiment un CORDAGE — et pourquoi les profs d\'EPS rient-ils en parlant de « sports de raquette » ?',
      options: ['Seul #1 — #2 et #3 n\'ont zéro corde', 'Les trois ont des cordes de guitare', 'Seul #3 (Ping-Pong) a un cordage', 'Aucune des trois n\'a de manche'],
      tip: 'Pris sur le fait ! On dit « sports de raquette », alors que le Padel (#2) et le Tennis de Table (#3) n\'ont même pas de cordage !',
      takeaway: 'on sourit en parlant de « sports de raquette » car le tennis de table et le padel n\'ont aucun cordage'
    },
    ns02: {
      badge: 'Duel d\'Orthographe',
      prompt: 'En anglais, profs d\'EPS et d\'anglais débattent sans fin : faut-il écrire « RACKET » ou « RACQUET » ? Quelle est la vérité ?',
      options: ['LES DEUX sont corrects en anglais', '« Racket » est interdit au dictionnaire', '« Racquet » est le seul mot légal', 'L\'orthographe officielle est « Rakket »'],
      tip: 'Coup de théâtre : « racket » est en fait l\'orthographe anglaise la PLUS ANCIENNE (et celle des règlements ITF & BWF !), tandis que « racquet » s\'inspire du français !',
      takeaway: 'en anglais, « racket » et « racquet » sont tous deux corrects : « racket » est plus ancien et officiel à l\'ITF et la BWF'
    },
    ns03: {
      badge: 'Noms du Ping-Pong',
      prompt: 'Observe l\'objet #3 (Tennis de Table). En anglais, quels TROIS noms différents s\'affrontent pour ce simple bout de bois et caoutchouc ?',
      options: ['Bat (UK), Paddle (US), Racket (ITTF)', 'Stick, Club, et Broom', 'Spoon, Fork, et Knife', 'Cue, Mallet, et Oar'],
      tip: 'Même le Ping-Pong hésite en anglais : les Britanniques disent « bat », les Américains « paddle », et le règlement officiel ITTF dit « racket » !',
      takeaway: 'en anglais, une raquette de tennis de table se dit « bat » au Royaume-Uni, « paddle » aux États-Unis et « racket » à l\'ITF'
    },
    ns04: {
      badge: 'Réflexe Rapide',
      prompt: 'En français, UN SEUL mot pratique (« raquette ») couvre-t-il Tennis, Badminton, Squash, Padel ET Tennis de Table, évitant tout le débat anglais ?',
      options: ['Oui, « raquette » les couvre tous !', 'Non, le français a 12 mots différents'],
      tip: 'Touché ! Pendant que l\'anglais hésite entre racket, racquet, bat et paddle, le français dit simplement « raquette » et passe au match !',
      takeaway: 'le français utilise simplement « raquette » pour les cinq sports, évitant le débat anglais bat/paddle/racket/racquet'
    },
    ns05: {
      badge: 'Padel vs Paddle',
      prompt: 'Observe l\'objet #2 (face pleine trouée, sans cordes). Pourquoi confond-on si souvent l\'orthographe « PADEL » et « PADDLE » ?',
      options: ['« Padel » = le sport ; « paddle » = rame/bat', 'Le Padel se joue en piscine avec rames', 'Ce sont deux fautes du mot « pétale »', 'Le Padel utilise une raquette cordée'],
      tip: 'En espagnol c\'est « pádel » (et la raquette s\'appelle « pala »), mais les anglophones tapent sans cesse « paddle » (comme le stand-up paddle) !',
      takeaway: '« Padel » est le nom officiel du sport (de l\'espagnol pádel), souvent confondu avec le mot anglais « paddle »'
    },
    ns06: {
      badge: 'Jeu de Mots !',
      prompt: 'Si une classe joue au Ping-Pong, Badminton et Pickleball dans le même gymnase, quel est le DOUBLE SENS du mot anglais « RACKET » ?',
      options: ['Une raquette ET un vacarme bruyant !', 'Un silence absolu de bibliothèque', 'Un sandwich vendu au Panthers Café', 'Un étirement d\'échauffement'],
      tip: 'Quand 30 balles de ping-pong, de pickleball et des élèves enthousiastes résonnent dans la salle, on fait vraiment un sacré « racket » (boucan) !',
      takeaway: 'en anglais, « racket » signifie à la fois une raquette de sport et un grand vacarme dans le gymnase'
    },
    ns07: {
      badge: 'Ping-Pong vs TT',
      prompt: 'Pourquoi le sport olympique s\'appelle-t-il officiellement « TENNIS DE TABLE » au lieu de « PING-PONG » ?',
      options: ['« Ping-Pong » a été déposé en 1901', '« Ping-Pong » ne se joue que sur neige', 'Le Tennis de Table n\'a pas de balle', 'Le Ping-Pong se joue à 10 par camp'],
      tip: 'La société J. Jaques & Son ayant déposé la marque « Ping-Pong » en 1901, les concurrents et la fédération olympique ont dû adopter « Tennis de Table » !',
      takeaway: '« Ping-Pong » ayant été déposé comme marque en 1901, le sport olympique officiel s\'appelle Tennis de Table'
    },
    ns08: {
      badge: 'Choisis Deux',
      prompt: 'Pour être 100 % exact et éviter la polémique « sans cordes ! », choisis DEUX noms de famille que les profs d\'EPS pourraient donner à ce module.',
      options: ['Jeux de Filet et de Mur', 'Sports de Raquette et de Palette', 'Natation Subaquatique', 'Jeux d\'Invasion de Contact'],
      tip: '« Jeux de Filet et de Mur » (Net & Wall Games) ou « Sports de Raquette et de Palette » couvrent exactement les 6 sports avec ou sans cordage !',
      takeaway: '« Jeux de Filet et de Mur » ou « Sports de Raquette et de Palette » couvrent exactement raquettes cordées et pleines'
    },
    ns09: {
      badge: 'Pourquoi « Love » = 0 ?',
      prompt: 'Au Tennis (et au Padel !), pourquoi un score de ZÉRO s\'appelle-t-il « LOVE » en anglais — l\'un des mots les plus curieux du sport ?',
      options: ['Du français « l\'œuf » (forme du 0)', 'Car les joueurs s\'embrassent', 'Car la balle a la forme d\'un cœur', 'Car le zéro fut interdit en 1900'],
      tip: 'Les linguistes adorent ce débat : la piste la plus connue vient du français « l\'œuf » (le 0) anglicisé en « love », ou de jouer « pour l\'amour du jeu » (pour rien) !',
      takeaway: 'appeler zéro « love » au tennis vient probablement du français « l\'œuf » (0) ou de jouer « pour l\'amour du jeu »'
    },
    ns10: {
      badge: 'Étymologie !',
      prompt: 'D\'où viennent à l\'origine le mot français « RAQUETTE » (et le mot anglais « RACKET ») il y a plusieurs siècles ?',
      options: ['De l\'arabe « rāḥat »', 'Du latin « spatha »', 'Du grec « ptera »', 'De l\'allemand « krach »'],
      tip: 'Avant l\'invention des cadres cordés, on frappait la balle à main nue (le « jeu de paume » !) — et le mot arabe « rāḥat » (la PAUME de la main) a donné « raquette » et « racket » !',
      takeaway: 'les mots « raquette » et « racket » viennent de l\'arabe « rāḥat » (la paume de la main) issu du jeu de paume'
    },
    ns11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le vocabulaire des sports de raquette est FAUSSE ?',
      options: ['La fédération ITF interdit le mot « racket »', 'ITF et BWF utilisent officiellement « racket »', 'Une raquette de Padel est pleine et trouée', 'Un volant est surnommé « birdie » aux USA'],
      tip: 'Tant l\'ITF (Tennis) que la BWF (Badminton) utilisent officiellement l\'orthographe « racket » dans leurs règlements !',
      takeaway: 'l\'ITF (Tennis) et la BWF (Badminton) utilisent toutes deux officiellement l\'orthographe « racket » en anglais'
    },
    ns12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les raquettes « sans cordes » est FAUSSE ?',
      options: ['Le Ping-Pong cache des cordes sous mousse', 'Une raquette de Ping-Pong est bois + mousse', 'Une raquette de Padel est en mousse trouée', 'Une raquette de Pickleball est pleine'],
      tip: 'Zéro corde cachée ! Une raquette de Tennis de Table est faite de plis de bois recouverts de mousse et caoutchouc — et pourtant l\'ITTF l\'appelle « racket » !',
      takeaway: 'les raquettes de tennis de table, de padel et de pickleball ont toutes des faces pleines sans cordage'
    },
    ss01: {
      badge: 'Sécurité Gymnase #1',
      prompt: 'Quand on pratique Tennis, Badminton ou Tennis de Table dans un gymnase animé, quelle est la règle de SÉCURITÉ N° 1 avant de frapper ?',
      options: ['Vérifier sa « bulle de raquette »', 'Se coller épaule contre épaule', 'Lancer sa raquette après un point', 'Laisser des balles rouler au sol'],
      tip: 'Vérifie toujours ton espace de frappe (« bulle de raquette ») et arrête le jeu dès qu\'une balle perdue roule sur ton terrain !',
      takeaway: 'vérifier sa « bulle de raquette » et stopper le jeu pour les balles perdues assure la sécurité au gymnase'
    },
    ss02: {
      badge: 'Science du Volant',
      prompt: 'Peu importe comment tu frappes un volant de Badminton, pourquoi se retourne-t-il TOUJOURS en l\'air pour voler LIÈGE DEVANT (Sciences) ?',
      options: ['Liège lourd devant + frein jupe', 'Un aimant caché dans le liège', 'La gravité n\'agit que sur plumes', 'Un volant ne tourne jamais'],
      tip: 'Le liège lourd est à l\'avant (centre de masse) tandis que la jupe large crée une forte traînée d\'air à l\'arrière — le stabilisant comme une fléchette !',
      takeaway: 'un volant de badminton vole toujours liège devant car son liège lourd et sa jupe à forte traînée le stabilisent'
    },
    ss03: {
      badge: 'Légendes Suisses',
      prompt: 'La Suisse brille au sommet du Tennis mondial ! Quel duo d\'icônes suisses a remporté respectivement 20 titres du Grand Chelem masculins et 5 féminins en simple ?',
      options: ['Roger Federer & Martina Hingis', 'Marcel Hug & Nino Schurter', 'Usain Bolt & Simone Biles', 'Lionel Messi & Alexia Putellas'],
      tip: 'Le Bâlois Roger Federer (20 Grands Chelems), Martina Hingis (5 simples + 20 doubles/mixtes), plus Stan Wawrinka et Belinda Bencic font la fierté du tennis suisse !',
      takeaway: 'les légendes suisses Roger Federer, Martina Hingis, Stan Wawrinka et Belinda Bencic sont des icônes du tennis mondial'
    },
    ss04: {
      badge: 'Réflexe Rapide',
      prompt: 'Faut-il TOUJOURS porter des LUNETTES de protection incassables lorsqu\'on joue au Squash ?',
      options: ['Oui, protège des balles & raquettes', 'Non, jamais besoin de lunettes'],
      tip: 'Une petite balle de squash lancée à 200+ km/h peut gravement blesser l\'œil — les lunettes de protection sont obligatoires chez les juniors !',
      takeaway: 'des lunettes de protection incassables sont indispensables au squash face aux balles et raquettes rapides'
    },
    ss05: {
      badge: 'Science du Sweet Spot',
      prompt: 'Pourquoi frapper la balle dans le « SWEET SPOT » (centre du tamis) est-il plus doux et envoie-t-il la balle plus loin qu\'un coup décentré ?',
      options: ['Moins de torsion & plus d\'énergie', 'Les cordes s\'étirent 2× aux bords', 'Le sweet spot pèse 5 kilogrammes', 'Les coups décentrés sont interdits'],
      tip: 'Un coup décentré fait vriller la raquette et gaspille l\'énergie en vibrations ; le sweet spot transfère toute l\'énergie cinétique dans la balle !',
      takeaway: 'frapper dans le sweet spot minimise les vibrations et transfère un maximum d\'énergie dans la balle'
    },
    ss06: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités du Panthers Fitness Challenge qui boostent directement ton niveau en Badminton, Tennis et Tennis de Table.',
      options: ['Réaction (Loi de Hick) & Coordination', 'Agilité (Criss Cross) pour se replacer', 'Tenir un gainage de 3 minutes seul', 'Endurance 1500 m à allure fixe'],
      tip: 'Les sports de raquette reposent sur des réflexes éclairs (Réaction), une coordination œil-main fine et une Agilité rapide vers la base !',
      takeaway: 'le temps de réaction, la coordination œil-main et l\'agilité du Panthers Challenge boostent tous les sports de raquette'
    },
    ss07: {
      badge: 'Projectile le Plus Rapide !',
      prompt: 'Lequel de nos 3 grands sports détient le record mondial de la vitesse initiale la PLUS RAPIDE jamais mesurée sortie de raquette ; un incroyable 565 km/h ?!',
      options: ['Badminton', 'Tennis de Table', 'Tennis', 'Pickleball'],
      tip: 'Quoi — le BADMINTON ?! Oui ! Un volant quitte le cordage à plus de 500 km/h (record à 565 km/h sur le smash de Satwiksairaj Rankireddy !), avant que la forte traînée d\'air ne le freine vite !',
      takeaway: 'un smash de badminton détient la vitesse initiale record sortie de raquette (565 km/h), avant d\'être vite freiné par l\'air'
    },
    ss08: {
      badge: 'Dragonne au Padel',
      prompt: 'Pourquoi chaque raquette de Padel possède-t-elle une DRAGONNE au bas du manche, OBLIGATOIRE à porter en jeu ?',
      options: ['Empêche la raquette de glisser loin', 'Mesure ta fréquence cardiaque', 'Attache les deux partenaires ensemble', 'Rend la raquette en carbone légère'],
      tip: 'Une raquette de Padel pèse ~360 g de carbone/mousse solide — porter la dragonne évite de briser une vitre ou de blesser son partenaire !',
      takeaway: 'la dragonne obligatoire au padel empêche la raquette solide de glisser vers un partenaire ou une vitre'
    },
    ss09: {
      badge: 'Physique du Ping-Pong',
      prompt: 'Une balle de Tennis de Table ne pèse que 2,7 grammes (ultra-légère !). Pourquoi un joueur peut-il lui donner une courbe folle avec de l\'effet (Sciences) ?',
      options: ['Sa faible masse amplifie Magnus', 'La table est inclinée en pente', 'La balle est remplie d\'eau', 'La gravité s\'arrête sur la table'],
      tip: 'D\'après la 2e loi de Newton (a = F/m), une masse minuscule (2,7 g) fait qu\'une force de Magnus même modeste crée une énorme déviation !',
      takeaway: 'la très faible masse (2,7 g) d\'une balle de tennis de table permet à l\'effet Magnus de courber fortement sa trajectoire'
    },
    ss10: {
      badge: 'Grands Chelems Tennis',
      prompt: 'Quels QUATRE tournois mythiques forment le « GRAND CHELEM » du Tennis (sur dur, terre battue et gazon) ?',
      options: ['Australie, Roland-Garros, Wimbledon, US', 'Genève, Zurich, Bâle et Berne Open', 'Mondial, Euro, LDC et Copa América', 'Tour de France, Giro, Vuelta, Suisse'],
      tip: 'Dur (Australie), Terre battue (Roland-Garros), Gazon (Wimbledon) et Dur (US Open) — chaque surface modifie la hauteur et la vitesse du rebond !',
      takeaway: 'les quatre tournois du Grand Chelem sont l\'Open d\'Australie, Roland-Garros, Wimbledon et l\'US Open'
    },
    ss11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation de Physique sur les sports de raquette est FAUSSE ?',
      options: ['Un volant garde 500 km/h jusqu\'au fond', 'La traînée d\'air freine vite un volant', 'La terre battue ralentit et hausse rebond', 'Chauffer une balle de squash la fait rebondir'],
      tip: 'Un smash de badminton part à 400–565 km/h du cordage, mais l\'énorme traînée d\'air le freine à ~60–80 km/h en arrivant chez l\'adversaire !',
      takeaway: 'la forte traînée aérodynamique freine rapidement un volant de badminton après sa vitesse initiale explosive'
    },
    ss12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les sports de raquette aux Jeux Olympiques est FAUSSE ?',
      options: ['Badminton et Ping-Pong ne sont pas aux JO', 'Ping-Pong est aux JO 1988 et Bad 1992', 'Le Squash débute aux JO de LA 2028', 'L\'Asie domine historiquement Bad & TT'],
      tip: 'Le Tennis de Table (1988) et le Badminton (1992) sont de grands sports olympiques d\'été — et le Squash rejoint la famille à LA 2028 !',
      takeaway: 'le tennis de table (1988) et le badminton (1992) sont des sports olympiques établis, rejoints par le squash à LA 2028'
    }
  }
};
