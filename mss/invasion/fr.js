// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Invasion Games — mss/invasion/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: "Jeux d'Invasion",
  reflectionTitle: "RÉFLEXION JEUX D'INVASION",

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🗺️ Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: "2. ⏱️ Quel est ton niveau de confiance en jeux d'invasion ? Choisis ton chrono :",
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Jeux d\'Invasion →',
    refCalloutSub: "L'essentiel des 5 axes (définition, attaque & espace, défense & transitions, transferts CDL et jeux du monde) avant de commencer.",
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
    diaryHeader: "🗺️ Jeux d'Invasion — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les triangles de passe rejoignent la Géométrie en Maths, et la défense côté but se transfère entre Football, Unihockey et Basketball...",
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
    what_are: "1. Qu'est-ce qu'un Jeu d'Invasion ? (12)",
    attacking: '2. Attaquer & Créer des Espaces (12)',
    defending: '3. Défendre & Transitions (12)',
    cdl_transfer: '4. Sports du CDL & Transferts (12)',
    world_games: "5. Jeux d'Invasion dans le Monde (12)"
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Détective d\'Espaces', prompt: 'Observe le match pendant 20 secondes : repère UN joueur qui se déplace SANS ballon dans un espace libre pour ouvrir une ligne de passe.' },
    { emoji: '⚡', title: 'Chrono Transition', prompt: 'Observe les 20 prochaines secondes : repère quelle équipe réagit le PLUS VITE dès la seconde où la possession bascule entre attaque et défense !' },
    { emoji: '🛡️', title: 'Scout Côté But', prompt: 'Observe l\'équipe en défense pendant 20 secondes : repère un défenseur qui reste bien CÔTÉ BUT (entre son adversaire et la cible).' },
    { emoji: '🗣️', title: 'Compteur de Communication', prompt: 'Écoute le terrain pendant 20 secondes : compte combien de fois les joueurs annoncent clairement (« Prends le 10 ! », « Second poteau ! », « Renverse ! ») pour aider leurs partenaires !' }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. What Are Invasion Games? -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🗺️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Batailles de Territoire</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Qu'est-ce qu'un Jeu d'Invasion ?</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🏟️ Espace Partagé</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🔄 Attaque / Défense / Transition</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 4 Familles EPS</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Principe Clé :</strong> Deux équipes partagent le même terrain et cherchent à <strong>envahir</strong> le camp adverse pour marquer (but, panier, en-but ou banc) tout en défendant le leur.</li>
        <li>• <strong>Les 3 Phases :</strong> Chaque match bascule sans arrêt entre <strong>Attaque</strong> (possession), <strong>Défense</strong> (sans ballon) et <strong>Transition</strong> (instant du changement).</li>
        <li>• <strong>Les 4 Familles :</strong> <strong>Invasion</strong> (Football, Unihockey, Basketball, Benchball, Flag Football) vs <strong>Filet/Mur</strong> (Volleyball, Badminton) vs <strong>Frappe/Champ</strong> (Softball, Cricket) vs <strong>Cible</strong> (Tir à l'arc, Golf).</li>
      </ul>
    </div>

    <!-- 2. Attacking & Creating Space -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Sortir de la Grappe</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Attaquer &amp; Créer des Espaces</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">↔️ Largeur &amp; Profondeur</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔺 Triangles de Passe</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔀 Renverser &amp; 2c1</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Éviter la Grappe :</strong> Occupe la <strong>largeur</strong> (côté à côté) et la <strong>profondeur</strong> (avant/arrière) pour empêcher un défenseur de bloquer deux attaquants.</li>
        <li>• <strong>Triangles &amp; Passe-et-Va :</strong> Forme des triangles pour offrir <strong>deux lignes de passe en angle</strong> ; passe puis bouge aussitôt dans un espace libre.</li>
        <li>• <strong>Renverser &amp; 2c1 :</strong> Déplace le ballon loin des zones encombrées vers l'aile vide ; en <strong>2c1</strong>, fixe le défenseur avant de passer.</li>
      </ul>
    </div>

    <!-- 3. Defending & Transitions -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Protéger la Cible</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Défendre &amp; Transitions</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🚧 Côté But</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🐢 Contenir &amp; Orienter</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🗣️ Individuelle vs Zone</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Défendre Côté But :</strong> Reste <strong>entre ton adversaire et la cible</strong> — ne te laisse jamais prendre dans le dos.</li>
        <li>• <strong>Contenir &amp; Orienter :</strong> Reste bas pour ralentir l'attaquant et le pousser vers la ligne de touche au lieu de te jeter.</li>
        <li>• <strong>Individuelle vs Zone &amp; Transitions :</strong> L'<strong>individuelle</strong> suit un joueur ; la <strong>Zone</strong> protège un secteur. Communique clairement (« Prends le 10 ! », « Second poteau ! ») et réagis vite aux pertes de balle.</li>
      </ul>
    </div>

    <!-- 4. CDL Sports & Skill Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Un Cerveau, Cinq Sports</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sports du CDL &amp; Transferts</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">⚽🏒🏀🏈 Sports Invasion CDL</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">📐 Géométrie &amp; Angles</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🫀 Aérobie + Anaérobie</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Ce qui se transfère :</strong> Lecture tête haute, espace libre, triangles, défense côté but et communication fonctionnent en <strong>Football, Unihockey, Basketball, Benchball &amp; Flag Football</strong>.</li>
        <li>• <strong>Ce qui change :</strong> Uniquement le matériel (crosse, ballon, flags), la partie du corps utilisée et la cible.</li>
        <li>• <strong>Liens Sciences &amp; Maths :</strong> Triangles et rebonds = <strong>géométrie</strong> ; transitions rapides = <strong>aérobie + anaérobie</strong> avec hausse cardiaque pour évacuer le CO₂.</li>
      </ul>
    </div>

    <!-- 5. Invasion Games Around the World -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Tour du Monde</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Jeux d'Invasion dans le Monde</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇨🇭 Tchoukball (Genève)</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇦🇺 Aussie Rules &amp; 🇨🇦 Ringuette</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇳🇱 Korfbal &amp; 🥏 Ultimate</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Tchoukball (Genève, années 1970) :</strong> Inventé par le Dr Hermann Brandt — zéro plaquage ni interception ; on marque sur cadres inclinés.</li>
        <li>• <strong>Aussie Rules &amp; Ringuette :</strong> <strong>Aussie Rules</strong> = terrain ovale, 4 poteaux (6 pts but / 1 pt behind) et rebond tous les 15 m ; <strong>Ringuette</strong> (Canada) = bâtons droits, anneau bleu et passe obligatoire aux lignes bleues.</li>
        <li>• <strong>Classiques Mondiaux :</strong> <strong>Korfbal</strong> (Pays-Bas, 4F+4H mixte, sans dribble), <strong>Netball</strong> (limite 3 s), <strong>Lacrosse</strong> (autochtones d'Amérique du Nord), <strong>Ultimate Frisbee</strong> (auto-arbitré), <strong>Handball</strong>, <strong>Football gaélique</strong>, <strong>Water-polo</strong> &amp; <strong>Rugby fauteuil</strong>.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    wa01: {
      badge: 'Définition Clé',
      prompt: 'Quel est l\'objectif principal de tout JEU D\'INVASION en EPS ?',
      options: ['Envahir le camp adverse pour marquer', 'Frapper une balle par-dessus un filet', 'Courir autour de quatre bases', 'Tirer des flèches sur une cible fixe'],
      tip: 'Les jeux d\'invasion sont des batailles de territoire : on entre dans la moitié adverse pour marquer tout en protégeant son propre but ou sa zone !',
      takeaway: 'les jeux d\'invasion consistent à envahir le territoire adverse pour marquer tout en défendant le sien'
    },
    wa02: {
      badge: 'Catégories de Jeux',
      prompt: 'Observe les 3 schémas de terrain. Quel numéro représente un JEU D\'INVASION (espace partagé avec un but à chaque extrémité) ?',
      options: ['Schéma 1', 'Schéma 2', 'Schéma 3', 'Aucun de ces schémas'],
      tip: 'Le Schéma 1 montre un espace de jeu partagé avec un but à chaque bout — la structure classique d\'un jeu d\'invasion !',
      takeaway: 'les jeux d\'invasion utilisent un espace partagé avec une cible à chaque extrémité'
    },
    wa03: {
      badge: 'Réflexe Rapide',
      prompt: 'Dans un jeu d\'invasion, les deux équipes PARTAGENT-ELLES le même espace de jeu en même temps ?',
      options: ['Oui — espace partagé', 'Non — séparées par un filet'],
      tip: 'Contrairement au volleyball ou au badminton, les jeux d\'invasion placent attaquants et défenseurs dans le même espace !',
      takeaway: 'contrairement aux jeux de filet, les deux équipes partagent le même espace en jeu d\'invasion'
    },
    wa04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX sports qui sont des JEUX D\'INVASION classiques.',
      options: ['Football', 'Basketball', 'Badminton', 'Tir à l\'arc'],
      tip: 'Le Football et le Basketball sont des jeux d\'invasion ; le Badminton est un jeu de filet et le Tir à l\'arc un jeu de cible !',
      takeaway: 'le Football et le Basketball sont des jeux d\'invasion, alors que le Badminton est un jeu de filet et le Tir à l\'arc un jeu de cible'
    },
    wa05: {
      badge: 'Catégories de Jeux',
      prompt: 'Observe les 3 schémas de terrain. Quel numéro représente un jeu de FILET/MUR (comme le Volleyball, le Badminton ou le Pickleball) ?',
      options: ['Schéma 2', 'Schéma 1', 'Schéma 3', 'Les trois schémas'],
      tip: 'Le Schéma 2 est divisé au milieu par un filet pour séparer les deux équipes — c\'est un jeu de Filet/Mur !',
      takeaway: 'les jeux de Filet/Mur comme le Volleyball et le Badminton séparent les équipes par un filet central'
    },
    wa06: {
      badge: 'Trois Phases',
      prompt: 'Tout jeu d\'invasion bascule sans arrêt entre TROIS grandes phases de jeu. Lesquelles ?',
      options: ['Attaque, Défense & Transition', 'Échauffement, Mi-temps & Douche', 'Batteur, Lanceur & Attrapeur', 'Service, Échange & Banc'],
      tip: 'Tu es soit en Attaque (avec le ballon), soit en Défense (sans ballon), soit en Transition (la seconde où la possession bascule) !',
      takeaway: 'les trois phases de tout jeu d\'invasion sont l\'Attaque, la Défense et la Transition'
    },
    wa07: {
      badge: 'Catégories de Jeux',
      prompt: 'Observe les 3 schémas de terrain. Quel numéro représente un jeu de FRAPPE & CHAMP (comme le Softball ou le Cricket) ?',
      options: ['Schéma 3', 'Schéma 1', 'Schéma 2', 'Aucun de ces schémas'],
      tip: 'Le Schéma 3 montre un losange avec des bases — la configuration classique des jeux de Frappe et Champ !',
      takeaway: 'les jeux de Frappe et Champ comme le Softball utilisent des bases plutôt que des buts partagés'
    },
    wa08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX unités d\'EPS du Collège du Léman appartenant à la famille des JEUX D\'INVASION.',
      options: ['Benchball & Flag Football', 'Unihockey & Basketball', 'Pickleball & Badminton', 'Golf & Tir à l\'arc'],
      tip: 'Benchball, Flag Football, Unihockey et Basketball sont tous des jeux d\'invasion basés sur le territoire !',
      takeaway: 'le Benchball, le Flag Football, l\'Unihockey et le Basketball sont tous des jeux d\'invasion'
    },
    wa09: {
      badge: 'Cible vs Invasion',
      prompt: 'Comment un JEU DE CIBLE (comme le Golf ou le Tir à l\'arc) se distingue-t-il d\'un JEU D\'INVASION ?',
      options: ['Aucun défenseur ne gêne ton tir', 'Il se joue à 11 joueurs par camp', 'Il n\'y a pas de cible en invasion', 'Il faut toujours une crosse'],
      tip: 'Dans un jeu de cible, tu vises la précision pure sans défenseurs adverses essayant de voler ou bloquer le ballon !',
      takeaway: 'les jeux de cible comme le Golf et le Tir à l\'arc n\'ont pas de défenseurs cherchant à récupérer la possession'
    },
    wa10: {
      badge: 'Réflexe Rapide',
      prompt: 'Un jeu d\'invasion peut-il se jouer SANS aucun plaquage ni contact physique ?',
      options: ['Oui — Flag Football & Netball', 'Non — le plaquage est obligatoire'],
      tip: 'Beaucoup de jeux d\'invasion — Flag Football, Netball, Ultimate Frisbee, Tchoukball — sont strictement sans contact !',
      takeaway: 'de nombreux jeux d\'invasion comme le Flag Football, le Netball et l\'Ultimate Frisbee sont sans contact'
    },
    wa11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel sport n\'est PAS un jeu d\'invasion ?',
      options: ['Volleyball', 'Football', 'Unihockey (Floor Hockey)', 'Flag Football'],
      tip: 'Le Volleyball sépare les équipes par un filet (jeu de Filet/Mur) — aucune équipe n\'envahit le camp adverse !',
      takeaway: 'le Volleyball est un jeu de Filet/Mur et non un jeu d\'invasion'
    },
    wa12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les JEUX D\'INVASION est FAUSSE ?',
      options: ['Un haut filet sépare les équipes', 'Les équipes partagent le terrain', 'Le jeu alterne attaque et défense', 'Les cibles sont chez l\'adversaire'],
      tip: 'Un filet central caractérise les jeux de Filet/Mur — en jeu d\'invasion, les deux équipes partagent le même terrain !',
      takeaway: 'les jeux d\'invasion partagent un terrain ouvert au lieu de séparer les équipes par un filet'
    },
    as01: {
      badge: 'Espace Libre',
      prompt: 'Observe le terrain. Ton coéquipier (BALL) attaque vers la droite et deux défenseurs rouges (X) bloquent l\'axe. Quel point numéroté est le meilleur ESPACE LIBRE ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Derrière les deux défenseurs'],
      tip: 'Le Point 3 ouvre une ligne de passe propre et libre loin des deux défenseurs rouges !',
      takeaway: 'se déplacer dans une ligne de passe libre loin des défenseurs crée une passe facile'
    },
    as02: {
      badge: 'Réflexe Rapide',
      prompt: 'Juste après avoir passé le ballon à un coéquipier en jeu d\'invasion, dois-tu BOUGER vers un espace libre ou RESTER IMMOBILE ?',
      options: ['Bouger vers un espace libre', 'Rester immobile et regarder'],
      tip: '« Passer et bouger » (Give-and-Go) désorganise la défense et offre aussitôt une nouvelle solution au porteur !',
      takeaway: 'passer et bouger vers un espace libre (Give-and-Go) maintient l\'attaque vivante'
    },
    as03: {
      badge: 'Éviter l\'Attroupement',
      prompt: 'Pourquoi les profs d\'EPS déconseillent-ils le jeu en « GRAPPE » (tout le monde collé autour du ballon) ?',
      options: ['Encombre le ballon & bloque passes', 'Étire les défenseurs sur le terrain', 'Ouvre trop de lignes sur les ailes', 'Fait marquer l\'attaque plus vite'],
      tip: 'Quand tout le monde s\'agglutine au ballon, plein d\'espace reste inutilisé — un seul défenseur peut bloquer trois attaquants et il n\'y a plus de lignes de passe !',
      takeaway: 'éviter le jeu en grappe garde les lignes de passe ouvertes et empêche un défenseur de bloquer plusieurs attaquants'
    },
    as04: {
      badge: 'Triangles de Passe',
      prompt: 'Pourquoi former un TRIANGLE DE PASSE autour du porteur de balle est-il une tactique offensive si efficace ?',
      options: ['Offre 2 solutions de passe en angle', 'Aligne tous les joueurs en file', 'Empêche l\'adversaire de courir', 'Utilise moins de joueurs sur terrain'],
      tip: 'Un triangle offre toujours au porteur deux lignes de passe en diagonale, bien plus difficiles à intercepter !',
      takeaway: 'former des triangles de passe offre au porteur deux solutions de passe en angle'
    },
    as05: {
      badge: 'Largeur & Profondeur',
      prompt: 'Que signifie utiliser la LARGEUR et la PROFONDEUR quand ton équipe attaque ?',
      options: ['S\'écarter en largeur & en longueur', 'Se tenir épaule contre épaule', 'Courir uniquement au centre', 'Rester près de son propre but'],
      tip: 'La largeur étire la défense d\'une touche à l\'autre ; la profondeur l\'étire d\'avant en arrière — ouvrant de grands espaces !',
      takeaway: 'utiliser la largeur et la profondeur étire la défense latéralement et d\'avant en arrière'
    },
    as06: {
      badge: 'Renverser le Jeu',
      prompt: 'Le côté droit du terrain est saturé de défenseurs, tandis que l\'aile gauche est vide. Quel est le meilleur choix offensif ?',
      options: ['Renverser le jeu vers l\'aile libre', 'Forcer une passe dans la foule', 'Dribbler droit sur 3 défenseurs', 'Envoyer le ballon hors limites'],
      tip: 'Renverser le jeu déplace le ballon plus vite que les défenseurs ne courent, offrant temps et espace à ton coéquipier !',
      takeaway: 'renverser le jeu déplace le ballon loin des zones encombrées vers le côté libre'
    },
    as07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes façons de soutenir un coéquipier porteur du ballon.',
      options: ['Ouvrir une ligne de passe libre', 'Appeler clairement & montrer cible', 'Se cacher derrière un défenseur', 'Se coller à 1 mètre de lui'],
      tip: 'Un bon soutien sans ballon = trouver une ligne libre et communiquer clairement pour guider ton partenaire !',
      takeaway: 'ouvrir une ligne de passe libre et communiquer clairement sont les meilleurs soutiens sans ballon'
    },
    as08: {
      badge: 'Surnombre 2c1',
      prompt: 'Toi et un partenaire attaquez à 2 contre 1 face à un seul défenseur. Quel est le MEILLEUR moment pour passer ?',
      options: ['Dès que le défenseur vient sur toi', 'Avant même de passer le milieu', 'Jamais — foncer sur le défenseur', 'Après être sorti des limites'],
      tip: 'Fixe d\'abord le défenseur — la seconde où il s\'avance sur toi, ton coéquipier se retrouve complètement libre !',
      takeaway: 'en surnombre 2 contre 1, passer dès que le défenseur s\'engage libère le coéquipier'
    },
    as09: {
      badge: 'Conservation',
      prompt: 'Ton coéquipier est pressé près du but sans passe avant sûre. Quel est le meilleur choix pour GARDER LA POSSESSION ?',
      options: ['Jouer une passe sûre en retrait', 'Lancer à l\'aveugle sur 3 rivaux', 'Fermer les yeux et tirer quand même', 'Lâcher le ballon et partir'],
      tip: 'Conserver la balle grâce à une passe calme latérale ou en retrait (« drop ») relance l\'attaque au lieu de la perdre !',
      takeaway: 'jouer une passe sûre en retrait conserve la possession quand les lignes avant sont fermées'
    },
    as10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons pour lesquelles se déplacer SANS BALLON compte autant qu\'avoir le ballon.',
      options: ['Attire des défenseurs loin du jeu', 'Ouvre de nouveaux triangles', 'Permet de se reposer au coin', 'Empêche de marquer des buts'],
      tip: 'Tu passes la majorité d\'un jeu d\'invasion SANS le ballon — des appels intelligents créent l\'espace pour toute l\'équipe !',
      takeaway: 'les déplacements sans ballon attirent les défenseurs et ouvrent de nouveaux triangles de passe'
    },
    as11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Observe le schéma de terrain. Quelle affirmation sur les Points 1, 2 et 3 est FAUSSE ?',
      options: ['Le Point 2 est l\'aile grand ouverte', 'Le Point 3 a une ligne bien libre', 'Le Point 1 est bloqué par un rouge', 'Le Point 2 colle le porteur BALL'],
      tip: 'Le Point 2 est collé tout près de ton coéquipier avec le ballon — c\'est le Point 3 qui est grand ouvert !',
      takeaway: 'éviter les zones encombrées près du porteur ouvre des lignes de passe propres'
    },
    as12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle habitude offensive est MAUVAISE dans les jeux d\'invasion ?',
      options: ['Forcer les passes dans la foule', 'Utiliser la largeur pour étirer', 'Passer et bouger dans l\'espace', 'Fixer le défenseur en 2 contre 1'],
      tip: 'Forcer les passes dans un bouchon provoque des pertes de balle — cherche toujours des lignes ouvertes !',
      takeaway: 'forcer des passes dans le trafic cause des pertes de balle ; il faut toujours chercher des lignes libres'
    },
    dt01: {
      badge: 'Défense Côté But',
      prompt: 'Observe le schéma défensif. L\'attaquant (A) veut marquer dans le but à gauche. Quel défenseur numéroté est le mieux placé CÔTÉ BUT ?',
      options: ['Défenseur 1', 'Défenseur 2', 'Défenseur 3', 'Aucun des défenseurs'],
      tip: 'Le Défenseur 1 se place directement entre l\'attaquant A et le but — bloquant le chemin le plus court vers la cible !',
      takeaway: 'défendre côté but consiste à se placer entre l\'attaquant et son propre but'
    },
    dt02: {
      badge: 'Réflexe Rapide',
      prompt: 'Quand ton équipe PERD soudainement le ballon, dois-tu réagir tout de suite pour défendre (Transition) ou trottiner lentement ?',
      options: ['Réagir aussitôt pour défendre', 'Trottiner lentement en arrière'],
      tip: 'Les premières secondes après une perte de balle sont les plus dangereuses — une transition rapide coupe la contre-attaque !',
      takeaway: 'réagir immédiatement en transition défensive empêche les contre-attaques rapides'
    },
    dt03: {
      badge: 'Contenir (Jockeying)',
      prompt: 'Quand un attaquant dribble droit sur toi, que signifie « CONTENIR » (jockeying) ?',
      options: ['Rester bas, reculer & le ralentir', 'Se jeter vite dans ses pieds', 'Lui tourner le dos et courir', 'Rester droit jambes tendues'],
      tip: 'Contenir en restant bas ralentit l\'attaquant et donne de précieuses secondes à tes partenaires pour revenir aider !',
      takeaway: 'contenir l\'attaquant (jockeying) le ralentit et laisse le temps aux coéquipiers de revenir'
    },
    dt04: {
      badge: 'Communication',
      prompt: 'Pourquoi communiquer clairement (« Prends le numéro 10 ! », « Second poteau ! ») est-il si important en défense ?',
      options: ['Évite de laisser un attaquant seul', 'Perturbe tes propres partenaires', 'Ralentit le match à la marche', 'Enfreint les règles de fair-play'],
      tip: 'Des annonces précises comme « Prends le 10 ! » ou « Second poteau ! » organisent la défense pour que deux joueurs ne suivent pas le même adversaire !',
      takeaway: 'des consignes défensives précises évitent que deux défenseurs suivent le même joueur et laissent un attaquant libre'
    },
    dt05: {
      badge: 'Systèmes Défensifs',
      prompt: 'Quelle est la différence entre défense INDIVIDUELLE et défense de ZONE ?',
      options: ['Individuelle = joueur ; Zone = espace', 'Individuelle = crosse ; Zone = pieds', 'Zone = sans but ; Indiv = deux buts', 'Individuelle vaut que en Volley'],
      tip: 'En individuelle, chacun marque un adversaire précis ; en zone, chacun protège un secteur précis du terrain !',
      takeaway: 'la défense individuelle suit un adversaire précis tandis que la défense de zone protège une zone du terrain'
    },
    dt06: {
      badge: 'Fermer les Lignes',
      prompt: 'Observe le schéma défensif. Pourquoi le Défenseur 2 est-il MAL placé face à l\'attaquant A ?',
      options: ['Il court derrière lui (mauvais côté)', 'Il est pile entre A et le but', 'Il protège la zone de but', 'Il bloque le tir de l\'attaquant'],
      tip: 'Le Défenseur 2 est battu derrière l\'attaquant A — lui laissant une voie royale droit vers le but !',
      takeaway: 'poursuivre un attaquant par derrière laisse l\'accès au but grand ouvert'
    },
    dt07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX excellentes habitudes défensives dans tout jeu d\'invasion.',
      options: ['Rester côté but de son adversaire', 'Surveiller le ballon & l\'attaquant', 'Les 5 défenseurs courent au ballon', 'Se jeter tête baissée à chaque fois'],
      tip: 'Rester côté but et garder un œil sur le ballon et son joueur rend ta défense très solide !',
      takeaway: 'rester côté but et surveiller le ballon et son adversaire construisent une défense solide'
    },
    dt08: {
      badge: 'Récupération',
      prompt: 'Ton équipe vient d\'intercepter une passe ! Quel est le meilleur mouvement de TRANSITION (défense → attaque) ?',
      options: ['S\'écarter vite vers l\'espace libre', 'Rester groupés devant votre but', 'S\'arrêter de bouger 10 secondes', 'Rendre le ballon aux adversaires'],
      tip: 'S\'écarter rapidement dès la récupération surprend l\'adversaire avant qu\'il ne replace sa défense !',
      takeaway: 's\'écarter rapidement après une récupération prend l\'équipe adverse hors position'
    },
    dt09: {
      badge: 'Orienter (Channelling)',
      prompt: 'Les bons défenseurs orientent souvent l\'attaquant vers la LIGNE DE TOUCHE plutôt que vers l\'axe. Pourquoi ?',
      options: ['La ligne sert de défenseur en plus', 'Cela donne un meilleur angle de tir', 'Cela ouvre des passes dans l\'axe', 'Cela rend le terrain plus large'],
      tip: 'Pousser un attaquant vers la ligne de touche divise ses options de passe par deux et réduit son angle de tir !',
      takeaway: 'orienter un attaquant vers la ligne de touche limite ses options de passe et son angle de tir'
    },
    dt10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX avantages d\'une défense de ZONE bien organisée.',
      options: ['Protège la zone centrale dangereuse', 'Économise l\'énergie face aux coupes', 'Laisse le centre du but tout vide', 'Dispense les joueurs de communiquer'],
      tip: 'La zone verrouille l\'axe dangereux et évite de s\'épuiser à courir partout derrière les appels adverses !',
      takeaway: 'la défense de zone protège l\'axe central dangereux et économise l\'énergie face aux déplacements'
    },
    dt11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Observe le schéma défensif. Quelle affirmation sur les Défenseurs 1, 2 et 3 est FAUSSE ?',
      options: ['Le Défenseur 3 marque l\'attaquant A', 'Le Défenseur 1 est placé côté but', 'Le Défenseur 2 est pris dans le dos', 'Le Défenseur 3 est hors de position'],
      tip: 'Le Défenseur 3 est isolé tout au fond de la touche — très loin de l\'attaquant A et du but !',
      takeaway: 'rester compact et côté but garde les défenseurs connectés à l\'action'
    },
    dt12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les TRANSITIONS en jeu d\'invasion est FAUSSE ?',
      options: ['Elles n\'arrivent qu\'à la mi-temps', 'Elles arrivent à chaque changement', 'Aller vite surprend l\'adversaire', 'Revenir vite coupe les contres'],
      tip: 'Les transitions se produisent des dizaines de fois par match — dès la seconde où la possession change de camp !',
      takeaway: 'les transitions se produisent sans arrêt chaque fois que la possession change d\'équipe'
    },
    ct01: {
      badge: 'Transfert',
      prompt: 'Tu apprends à « lever la tête pour lire » en dribblant au Football. Quels autres sports d\'EPS au CDL utilisent ce MÊME réflexe ?',
      options: ['Basketball & Unihockey', '1500 m solo & Lancer du poids', 'Saut de cheval & Poutre de gym', 'Saut en hauteur & Longueur'],
      tip: 'Que tu dribbles au pied, à la main ou à la crosse d\'unihockey, garder la tête haute te permet de lire tout le jeu !',
      takeaway: 'lever la tête pour lire le jeu se transfère directement entre Football, Basketball et Unihockey'
    },
    ct02: {
      badge: 'Benchball CDL',
      prompt: 'Au Collège, le BENCHBALL sur terrain ouvert est un super jeu d\'invasion. Comment marque-t-on un point au Benchball ?',
      options: ['Passer à un partenaire sur le banc', 'Tirer un ballon dans une cage', 'Frapper un volant sur un filet', 'Courir autour de quatre bases'],
      tip: 'Au Benchball, on envahit la moitié adverse pour réussir une passe propre vers un coéquipier debout sur le banc — pur espacement !',
      takeaway: 'le Benchball est un jeu d\'invasion du CDL où l\'on marque en passant à un coéquipier sur le banc'
    },
    ct03: {
      badge: 'Réflexe Rapide',
      prompt: 'La tactique du « Passe-et-Va » (Give-and-Go) apprise au Basketball fonctionne-t-elle aussi bien au Football et à l\'Unihockey ?',
      options: ['Oui — efficace dans les trois', 'Non — utile qu\'au Basketball'],
      tip: 'Passer puis bouger dans l\'espace est un super-pouvoir universel — il fonctionne dans tous les jeux d\'invasion !',
      takeaway: 'le passe-et-va (Give-and-Go) se transfère parfaitement entre Basketball, Football et Unihockey'
    },
    ct04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX éléments qui CHANGENT d\'un jeu d\'invasion du CDL à l\'autre (tandis que la tactique reste la même).',
      options: ['Le matériel (crosse, ballon, flags)', 'La cible (panier, but ou banc)', 'Le besoin de trouver l\'espace', 'Le besoin de bien communiquer'],
      tip: 'Le matériel et la cible changent, mais l\'espace libre, les triangles et la communication se transfèrent aussitôt !',
      takeaway: 'le matériel et les cibles changent entre jeux d\'invasion, tandis que les principes tactiques se transfèrent'
    },
    ct05: {
      badge: 'Flag Football',
      prompt: 'Au FLAG FOOTBALL au CDL, comment arrêtes-tu un attaquant qui envahit ta zone d\'en-but en toute sécurité sans plaquage ?',
      options: ['Arracher un flag à sa ceinture', 'Tacler ses chevilles en glissant', 'Le pousser hors de la touche', 'Le bloquer avec une crosse'],
      tip: 'Le Flag Football garde toute la tactique du football américain — espaces, tracés et défense côté but — sans aucun plaquage !',
      takeaway: 'le Flag Football utilise le retrait de flag à la ceinture pour défendre sans contact'
    },
    ct06: {
      badge: 'Lien Maths',
      prompt: 'Former des triangles de passe et utiliser des rebonds contre la bande en Unihockey ou la planche au Basket relie l\'EPS directement aux :',
      options: ['Angles et géométrie (Maths)', 'Dates historiques à réciter', 'Techniques de peinture à l\'eau', 'Tableaux périodiques en chimie'],
      tip: 'Les angles de réflexion et les triangles de passe sont de la géométrie appliquée en direct sur le terrain !',
      takeaway: 'les triangles de passe et les passes avec rebond relient directement les jeux d\'invasion à la Géométrie en Maths'
    },
    ct07: {
      badge: 'Lien Sciences',
      prompt: 'Les jeux d\'invasion (Football, Basket, Unihockey) mêlent courses régulières et sprints explosifs. Quelles filières énergétiques utilisent-ils ?',
      options: ['Les filières aérobie & anaérobie', 'Uniquement anaérobie 40 minutes', 'Uniquement aérobie sans sprint', 'Aucune filière énergétique'],
      tip: 'Tu cours en endurance aérobie, puis déclenches des pointes anaérobies pour sprinter dans l\'espace ou revenir défendre !',
      takeaway: 'les jeux d\'invasion sollicitent à la fois l\'endurance aérobie et les efforts explosifs anaérobies'
    },
    ct08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités du Panthers Fitness Challenge qui aident à briller dans TOUS les jeux d\'invasion du CDL.',
      options: ['Agilité (changements d\'appuis)', 'Endurance cardiovasculaire', 'Équilibre statique en ATR', 'Apnée sous l\'eau prolongée'],
      tip: 'L\'agilité aide à feinter les défenseurs, et l\'endurance garde tes jambes et ton cerveau lucides du début à la fin !',
      takeaway: 'l\'agilité et l\'endurance cardiovasculaire sont des qualités clés du Panthers Challenge pour les jeux d\'invasion'
    },
    ct09: {
      badge: 'Lien Sciences',
      prompt: 'Pendant une transition rapide au Benchball ou à l\'Unihockey, pourquoi ton rythme cardiaque et ta respiration s\'accélèrent-ils (Sciences) ?',
      options: ['Évacuer le CO₂ & apporter de l\'O₂', 'Empêcher le sang d\'aller aux jambes', 'Rendre les chaussures plus grippantes', 'Parce que la gravité augmente'],
      tip: 'Les muscles actifs produisent plus de CO₂, ce qui accélère la respiration tandis que le cœur pompe plus vite pour éliminer le CO₂ et livrer de l\'O₂ !',
      takeaway: 'le rythme cardiaque et la respiration montent pendant les transitions pour évacuer le CO₂ et livrer de l\'O₂'
    },
    ct10: {
      badge: 'Contraste de Règles',
      prompt: 'Compare les limites au Basketball et au Football : que se passe-t-il quand le ballon TOUCHE la ligne de touche ?',
      options: ['Basket = DEHORS ; Foot = EN JEU', 'Foot = DEHORS ; Basket = EN JEU', 'Dehors aussitôt dans les deux', 'Toujours en jeu dans les deux'],
      tip: 'Subtile différence ! Au Basketball, toucher la ligne = DEHORS ; au Football, TOUT le ballon doit franchir la ligne !',
      takeaway: 'toucher la ligne de touche est dehors au Basketball, alors que tout le ballon doit sortir au Football'
    },
    ct11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle compétence du Football ne se transfère PAS directement au Basketball ?',
      options: ['Faire des passes au pied', 'Lever la tête pour lire le jeu', 'Former des triangles de passe', 'Défendre côté but / panier'],
      tip: 'Au Basketball, jouer au pied est une violation — en revanche, la vision, les triangles et la défense côté cible se transfèrent à 100 % !',
      takeaway: 'la vision, les triangles et la défense côté cible se transfèrent du Football au Basketball, pas le jeu au pied'
    },
    ct12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les jeux d\'invasion en EPS au CDL est FAUSSE ?',
      options: ['Une tactique sert dans un seul sport', 'Le Benchball utilise l\'espacement', 'Le Flag Football est sans contact', 'L\'Unihockey utilise des triangles'],
      tip: 'Toute la magie des jeux d\'invasion est que ton intelligence tactique se transfère directement d\'un sport à l\'autre !',
      takeaway: 'l\'intelligence tactique des jeux d\'invasion se transfère à travers plusieurs sports d\'EPS'
    },
    wg01: {
      badge: 'Invention Suisse !',
      prompt: 'Quel jeu d\'invasion unique à rebond et sans contact a été inventé tout près d\'ici à GENÈVE dans les années 1970 par le Dr Hermann Brandt ?',
      options: ['Le Tchoukball', 'Le Football australien', 'La Ringuette', 'Le Football gaélique'],
      tip: 'Le Tchoukball est né à Genève pour limiter les blessures — on marque sur des cadres inclinés sans plaquage ni interception !',
      takeaway: 'le Tchoukball a été inventé à Genève dans les années 1970 comme jeu d\'invasion sans contact sur cadres de rebond'
    },
    wg02: {
      badge: 'Aussie Rules',
      prompt: 'Le Football australien (Aussie Rules) se joue sur un immense terrain OVALE avec 4 poteaux. Combien de points vaut un BUT entre les 2 grands poteaux centraux ?',
      options: ['6 points (et 1 pt pour un behind)', '2 points (et 1 pt pour un behind)', '10 points (et 5 pts pour un behind)', '1 point seulement'],
      tip: 'En Aussie Rules, tirer entre les deux grands poteaux centraux vaut un Goal (6 pts), et entre les poteaux extérieurs un Behind (1 pt) !',
      takeaway: 'en Football australien, un but entre les poteaux centraux vaut 6 points et un behind vaut 1 point'
    },
    wg03: {
      badge: 'Jeu Canadien sur Glace',
      prompt: 'Inventé au Canada, quel jeu d\'invasion rapide sur glace se joue avec un bâton DROIT (sans palette !) et un ANNEAU bleu en caoutchouc ?',
      options: ['La Ringuette', 'Le Water-polo', 'Le Netball', 'Le Korfbal'],
      tip: 'En Ringuette, on pique et passe un anneau avec un bâton droit — et il FAUT passer l\'anneau à chaque ligne bleue, favorisant le collectif !',
      takeaway: 'la Ringuette est un jeu d\'invasion canadien sur glace pratiqué avec un bâton droit et un anneau bleu'
    },
    wg04: {
      badge: 'Esprit du Jeu',
      prompt: 'Quel jeu d\'invasion sans contact se joue avec un disque volant et est célèbre pour être AUTO-ARBITRÉ selon « l\'Esprit du Jeu » ?',
      options: ['L\'Ultimate Frisbee', 'Le Water-polo', 'Le Handball', 'Le Rugby'],
      tip: 'En Ultimate Frisbee, les joueurs arbitrent eux-mêmes le fair-play — même aux Championnats du monde !',
      takeaway: 'l\'Ultimate Frisbee est un jeu d\'invasion sans contact auto-arbitré fondé sur l\'Esprit du Jeu'
    },
    wg05: {
      badge: 'Sport Mixte',
      prompt: 'Inventé aux Pays-Bas, quel est le seul jeu d\'invasion collectif entièrement MIXTE (4 femmes + 4 hommes par équipe) où le dribble est interdit ?',
      options: ['Le Korfbal', 'Le Handball', 'La Crosse (Lacrosse)', 'Le Football gaélique'],
      tip: 'Le Korfbal (« ballon-panier » en néerlandais) impose le jeu collectif pur — zéro dribble, et marquage femmes contre femmes / hommes contre hommes !',
      takeaway: 'le Korfbal néerlandais est un jeu d\'invasion mixte où le dribble est interdit'
    },
    wg06: {
      badge: 'Classique du Commonwealth',
      prompt: 'Au NETBALL (très populaire dans le Commonwealth), chaque joueur a des zones strictes, ne peut pas dribbler et doit passer en moins de :',
      options: ['3 secondes', '15 secondes', '30 secondes', '1 minute entière'],
      tip: 'Avec seulement 3 secondes pour passer et zéro dribble, le Netball exige des démarquages ultra-rapides !',
      takeaway: 'au Netball, les joueurs ne peuvent pas dribbler, respectent des zones et doivent passer en 3 secondes'
    },
    wg07: {
      badge: 'Racines Autochtones',
      prompt: 'Surnommée « le jeu du Créateur » et pratiquée avec des crosses à filet, la CROSSE (Lacrosse) trouve ses origines il y a des siècles chez :',
      options: ['Les peuples autochtones d\'Amérique du Nord', 'Les gladiateurs de Rome antique', 'Des moniteurs de ski suisses en 1990', 'Des surfeurs australiens'],
      tip: 'La Crosse est l\'un des plus anciens sports collectifs d\'Amérique du Nord, né au sein des nations autochtones sur d\'immenses terrains !',
      takeaway: 'la Crosse (Lacrosse) trouve ses origines il y a des siècles chez les peuples autochtones d\'Amérique du Nord'
    },
    wg08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX jeux d\'invasion rapides dans cette liste.',
      options: ['Handball', 'Football gaélique', '100 m sprint solo', 'Golf'],
      tip: 'Le Handball européen (3 pas & saut en zone — très populaire en Suisse !) et le Football gaélique irlandais (pied et passe à la main) sont deux jeux d\'invasion spectaculaires !',
      takeaway: 'le Handball et le Football gaélique sont deux jeux d\'invasion rapides'
    },
    wg09: {
      badge: 'Règle Aussie Rules',
      prompt: 'En courant avec le ballon ovale au Football australien (Aussie Rules), quel geste unique le joueur doit-il faire tous les 15 mètres ?',
      options: ['Faire rebondir le ballon ovale au sol', 'Le passer en arrière sur la tête', 'S\'arrêter net pendant 3 secondes', 'Le poser en équilibre sur l\'épaule'],
      tip: 'Faire rebondir un ballon ovale en plein sprint sur l\'herbe demande beaucoup d\'adresse — courir plus de 15 m sans rebond est sanctionné !',
      takeaway: 'en Aussie Rules, le porteur doit faire rebondir le ballon ovale sur l\'herbe tous les 15 mètres'
    },
    wg10: {
      badge: 'Règle Ringuette',
      prompt: 'En RINGUETTE canadienne, pourquoi une star seule ne peut-elle pas traverser toute la patinoire en gardant l\'anneau sur toutes les lignes bleues ?',
      options: ['Il faut passer l\'anneau aux lignes bleues', 'Les lignes bleues sont hors limites', 'Seuls les gardiens passent les lignes', 'Les passes sont interdites'],
      tip: 'Obliger une passe pour franchir chaque ligne bleue fait de la Ringuette l\'un des jeux d\'invasion les plus collectifs au monde !',
      takeaway: 'la Ringuette impose de passer l\'anneau à chaque ligne bleue, empêchant les chevauchées individuelles'
    },
    wg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le TCHOUKBALL (né à Genève) est FAUSSE ?',
      options: ['Les défenseurs plaquent & interceptent', 'Il a été inventé à Genève en Suisse', 'On marque sur des cadres à rebond', 'Il a été conçu pour limiter blessures'],
      tip: 'Au Tchoukball, les défenseurs n\'ont NI le droit de plaquer NI d\'intercepter une passe — ils se placent pour rattraper le rebond !',
      takeaway: 'le Tchoukball interdit les plaquages et les interceptions, en se concentrant sur la réception des rebonds'
    },
    wg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association sur les jeux d\'invasion mondiaux est INCORRECTE ?',
      options: ['Water-polo — joué sur herbe sèche', 'Rugby fauteuil — invasion paralympique', 'Korfbal — mixte et sans dribble', 'Aussie Rules — terrain ovale & 4 poteaux'],
      tip: 'Le Water-polo est un jeu d\'invasion olympique aquatique joué en nageant en piscine profonde — pas sur herbe sèche !',
      takeaway: 'le Water-polo est un jeu d\'invasion aquatique olympique, alors que le Rugby fauteuil, le Korfbal et l\'Aussie Rules se jouent au sol'
    }
  }
};
