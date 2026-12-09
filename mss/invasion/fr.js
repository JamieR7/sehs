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
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour PowerPoint !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: "2. ⏱️ Quel est ton niveau de confiance en jeux d'invasion ? Choisis ton chrono :",
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide des Jeux d\'Invasion →',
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
    diaryHeader: "🗺️ Jeux d'Invasion — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Géographie, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les triangles de passes se relient à la Géométrie en Maths, et la défense côté but se transfère au Football, à l'Unihockey et au Basketball...",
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
    what_are: "1. Les Jeux d'Invasion (12)",
    attacking: '2. Attaquer & Créer des Espaces (12)',
    defending: '3. Défendre & Transitions (12)',
    cdl_transfer: '4. Sports CDL & Transferts (12)',
    world_games: "5. Jeux d'Invasion dans le Monde (12)"
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: "Détective d'Espaces", prompt: "Observe le match pendant 20 secondes : repère UN joueur qui se déplace dans un espace libre SANS ballon pour ouvrir un couloir de passe." },
    { emoji: '⚡', title: 'Traqueur de Transitions', prompt: "Observe les 20 prochaines secondes : remarque quelle équipe réagit le PLUS VITE à la seconde exacte où la possession change !" },
    { emoji: '🛡️', title: 'Observateur Côté But', prompt: "Concentre-toi sur l'équipe qui défend pendant 20 secondes : repère un défenseur qui reste CÔTÉ BUT (entre son adversaire et la cible)." },
    { emoji: '🗣️', title: 'Compteur de Communication', prompt: "Écoute le terrain pendant 20 secondes : compte combien de fois les joueurs s'appellent clairement (« Ici ! », « Change ! », « J'ai la balle ! ») !" }
  ],

  // 4. Quick Reference Playbook (Stylised 5-Card HTML)
  playbookHtml: `
    <!-- 1. What Are Invasion Games? -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🗺️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Batailles de Territoire</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Les Jeux d'Invasion</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🏟️ Espace Partagé</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🔄 Attaque / Défense / Transition</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 4 Familles de Jeux EPS</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>L'idée clé :</strong> Deux équipes partagent le même terrain et tentent d'<strong>envahir</strong> le camp adverse pour marquer (but, panier, en-but ou banc) tout en défendant le leur.</li>
        <li>• <strong>Les 3 phases :</strong> Le jeu bascule sans cesse entre <strong>Attaque</strong> (avec ballon), <strong>Défense</strong> (sans ballon) et <strong>Transition</strong> (changement de possession).</li>
        <li>• <strong>Les 4 familles :</strong> <strong>Invasion</strong> (Football, Unihockey, Basketball, Benchball, Flag Football) vs. <strong>Filet/Mur</strong> (Volleyball, Badminton, Pickleball) vs. <strong>Frappe/Champ</strong> (Softball, Cricket) vs. <strong>Cible</strong> (Tir à l'arc, Golf).</li>
      </ul>
    </div>

    <!-- 2. Attacking & Creating Space -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Éviter la Grappe</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Attaquer &amp; Créer des Espaces</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">↔️ Largeur &amp; Profondeur</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔺 Triangles de Passes</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔀 Renverser &amp; 2v1</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Éviter la « grappe » :</strong> Écarte le jeu en <strong>largeur</strong> (côté à côté) et en <strong>profondeur</strong> (avant-arrière) pour qu'un défenseur ne puisse pas couvrir deux attaquants.</li>
        <li>• <strong>Triangles &amp; Passe-et-Va :</strong> Forme des triangles pour offrir <strong>deux angles de passe</strong> au porteur ; passe puis bouge aussitôt dans l'espace libre.</li>
        <li>• <strong>Renverser &amp; 2 contre 1 :</strong> Change de côté quand une aile est bouchée ; en <strong>2v1</strong>, fixe le défenseur avant de passer.</li>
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
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🐢 Cadrer &amp; Ralentir</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🗣️ Individuelle vs. Zone</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Défendre côté but :</strong> Reste <strong>entre ton adversaire et la cible</strong> — ne cours jamais derrière lui.</li>
        <li>• <strong>Cadrer &amp; Orienter :</strong> Reste bas pour ralentir l'attaquant et l'orienter vers la ligne de touche au lieu de te jeter.</li>
        <li>• <strong>Individuelle vs. Zone &amp; Transitions :</strong> En <strong>individuelle</strong> tu marques un joueur ; en <strong>zone</strong> tu protèges un espace. Communique fort et réagis vite dès que la possession bascule.</li>
      </ul>
    </div>

    <!-- 4. CDL Sports & Skill Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Un Cerveau, Cinq Sports</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sports CDL &amp; Transferts</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">⚽🏒🏀🏈 Sports CDL</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">📐 Géométrie &amp; Angles</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🫀 Aérobie + Anaérobie</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Ce qui se transfère :</strong> Lever la tête, démarquage, triangles de passes, défense côté but et communication fonctionnent en <strong>Football, Unihockey, Basketball, Benchball &amp; Flag Football</strong>.</li>
        <li>• <strong>Ce qui change :</strong> Uniquement le matériel (crosse, ballon, flags), la partie du corps utilisée et la cible.</li>
        <li>• <strong>Liens Sciences &amp; Maths :</strong> Triangles et rebonds = <strong>Géométrie</strong> ; les transitions combinent <strong>aérobie + anaérobie</strong> et font monter la FC pour évacuer le CO₂.</li>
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
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇳🇱 Korfball &amp; 🥏 Ultimate</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Tchoukball (Genève, années 1970) :</strong> Inventé par le Dr Hermann Brandt — zéro contact ni interception ; on marque en faisant rebondir la balle sur un cadre incliné.</li>
        <li>• <strong>Aussie Rules &amp; Ringuette :</strong> <strong>Aussie Rules</strong> (terrain ovale, 4 poteaux : 6 pts but / 1 pt behind, rebond tous les 15 m) ; <strong>Ringuette</strong> (Canada, bâton droit, anneau bleu, passe obligatoire aux lignes bleues).</li>
        <li>• <strong>Classiques mondiaux :</strong> <strong>Korfball</strong> (Pays-Bas, 4F+4H mixte, sans dribble), <strong>Netball</strong> (passe en 3s), <strong>Crosse / Lacrosse</strong> (peuples autochtones d'Amérique du Nord), <strong>Ultimate Frisbee</strong> (auto-arbitré), <strong>Handball</strong>, <strong>Football gaélique</strong>, <strong>Water-polo</strong> &amp; <strong>Rugby fauteuil</strong>.</li>
      </ul>
    </div>
  `,

  // 5. All 60 Translated Questions (Keyed by ID, same option order & answer index)
  questions: {
    // --- 1. WHAT ARE INVASION GAMES? ---
    wa01: {
      badge: 'Définition Clé',
      prompt: "Quel est l'objectif principal de tout JEU D'INVASION en EPS ?",
      options: ['Envahir le camp adverse pour marquer et défendre le sien', 'Frapper une balle par-dessus un filet central', 'Courir autour de quatre bases après avoir frappé', 'Tirer des flèches sur une cible fixe'],
      tip: "Les jeux d'invasion sont des batailles de territoire : tu avances dans le camp adverse pour marquer tout en protégeant ton propre but !",
      takeaway: "les jeux d'invasion consistent à envahir le territoire adverse pour marquer tout en défendant le sien"
    },
    wa02: {
      badge: 'Familles de Jeux',
      prompt: "Regarde les 3 schémas de terrain. Quel schéma numéroté représente un JEU D'INVASION (espace partagé avec un but à chaque bout) ?",
      options: ['Schéma 1', 'Schéma 2', 'Schéma 3', 'Aucun de ces schémas'],
      tip: "Le Schéma 1 montre un terrain partagé avec un but à chaque extrémité — la configuration classique d'un jeu d'invasion !",
      takeaway: "les jeux d'invasion utilisent un espace partagé avec une cible à chaque bout"
    },
    wa03: {
      badge: 'Choix Rapide',
      prompt: "Dans un Jeu d'Invasion, les deux équipes PARTAGENT-ELLES le même espace de jeu en même temps ?",
      options: ['Oui — espace partagé', 'Non — séparées par un filet'],
      tip: "Contrairement au Volleyball ou au Badminton, les jeux d'invasion placent attaquants et défenseurs dans le même espace !",
      takeaway: "contrairement aux sports de filet, les deux équipes partagent le même espace dans les jeux d'invasion"
    },
    wa04: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX sports qui sont des JEUX D'INVASION classiques.",
      options: ['Football', 'Basketball', 'Badminton', 'Tir à l\'arc'],
      tip: "Le Football et le Basketball sont des jeux d'invasion ; le Badminton est un jeu de Filet/Mur et le Tir à l'arc un jeu de Cible !",
      takeaway: "le Football et le Basketball sont des jeux d'invasion, tandis que le Badminton est un jeu de filet et le Tir à l'arc de cible"
    },
    wa05: {
      badge: 'Familles de Jeux',
      prompt: 'Regarde les 3 schémas de terrain. Quel schéma numéroté représente un jeu de FILET/MUR (comme le Volleyball, le Badminton ou le Pickleball) ?',
      options: ['Schéma 2', 'Schéma 1', 'Schéma 3', 'Les trois schémas'],
      tip: 'Le Schéma 2 est séparé au milieu par un filet pour que chaque équipe reste dans son camp : c\'est un jeu de Filet/Mur !',
      takeaway: 'les jeux de filet comme le Volleyball et le Badminton séparent les équipes par un filet central'
    },
    wa06: {
      badge: 'Trois Phases',
      prompt: "Tout Jeu d'Invasion bascule sans cesse entre TROIS grandes phases de jeu. Lesquelles ?",
      options: ['Attaque, Défense et Transition', 'Échauffement, Mi-temps et Douche', 'Frappe, Lancer et Réception', 'Service, Échange et Banc'],
      tip: 'Tu es soit en Attaque (avec le ballon), soit en Défense (sans ballon), soit en Transition (à la seconde où la possession change) !',
      takeaway: "les trois phases de tout jeu d'invasion sont l'Attaque, la Défense et la Transition"
    },
    wa07: {
      badge: 'Familles de Jeux',
      prompt: 'Regarde les 3 schémas de terrain. Quel schéma numéroté représente un jeu de FRAPPE & CHAMP (comme le Softball ou le Cricket) ?',
      options: ['Schéma 3', 'Schéma 1', 'Schéma 2', 'Aucun de ces schémas'],
      tip: 'Le Schéma 3 montre un losange avec des bases — le terrain classique des jeux de Frappe & Champ !',
      takeaway: 'les jeux de frappe et champ comme le Softball utilisent des bases plutôt que des buts partagés'
    },
    wa08: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX activités d'EPS au Collège du Léman qui appartiennent aux JEUX D'INVASION.",
      options: ['Benchball et Flag Football', 'Unihockey suisse et Basketball', 'Pickleball et Badminton', 'Golf et Tir à l\'arc'],
      tip: "Benchball, Flag Football, Unihockey et Basketball sont tous des jeux d'invasion basés sur le territoire !",
      takeaway: "le Benchball, le Flag Football, l'Unihockey et le Basketball sont tous des jeux d'invasion"
    },
    wa09: {
      badge: 'Cible vs Invasion',
      prompt: "En quoi un JEU DE CIBLE (comme le Golf ou le Tir à l'arc) diffère-t-il d'un JEU D'INVASION ?",
      options: ['Les jeux de cible n\'ont pas de défenseurs actifs', 'Les jeux de cible se jouent à 11 par équipe', 'Les jeux d\'invasion n\'ont aucune cible', 'Les jeux de cible utilisent toujours une crosse'],
      tip: 'Dans les jeux de cible, tu te concentres sur la précision pure sans défenseurs qui tentent d\'intercepter ou de te bloquer !',
      takeaway: 'les jeux de cible comme le Golf et le Tir à l\'arc n\'ont pas de défenseurs actifs'
    },
    wa10: {
      badge: 'Choix Rapide',
      prompt: "Un Jeu d'Invasion peut-il se jouer SANS aucun plaquage ni contact corporel ?",
      options: ['Oui — comme le Flag Football et le Netball', 'Non — le plaquage est obligatoire'],
      tip: "Beaucoup de jeux d'invasion — Flag Football, Netball, Ultimate Frisbee, Tchoukball — sont strictement sans contact !",
      takeaway: "de nombreux jeux d'invasion comme le Flag Football, le Netball et l'Ultimate sont sans contact"
    },
    wa11: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quel sport N'EST PAS un Jeu d'Invasion ?",
      options: ['Volleyball', 'Football', 'Unihockey suisse', 'Flag Football'],
      tip: "Le Volleyball sépare les équipes par un filet (jeu de Filet/Mur) — les équipes n'envahissent jamais le camp adverse !",
      takeaway: "le Volleyball est un jeu de filet, pas un jeu d'invasion"
    },
    wa12: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle affirmation sur les JEUX D'INVASION est FAUSSE ?",
      options: ['Les équipes restent séparées par un filet haut', 'Les deux équipes partagent le terrain', 'Le jeu bascule entre attaque et défense', 'Les cibles se trouvent dans le camp adverse'],
      tip: "Un filet central appartient aux jeux de Filet/Mur — les jeux d'invasion partagent un seul terrain ouvert !",
      takeaway: "les jeux d'invasion partagent un même terrain au lieu de séparer les équipes par un filet"
    },

    // --- 2. ATTACKING & CREATING SPACE ---
    as01: {
      badge: 'Espace Libre',
      prompt: "Regarde le schéma du terrain. Ton coéquipier (BALL) attaque vers la droite et deux défenseurs rouges (X) bloquent le centre. Quel point numéroté est le meilleur ESPACE LIBRE ?",
      options: ['Point 3', 'Point 1', 'Point 2', 'Rester derrière les deux défenseurs'],
      tip: 'Le Point 3 ouvre un couloir de passe propre et dégagé, loin des deux défenseurs rouges !',
      takeaway: 'se démarquer dans un couloir libre loin des défenseurs crée une passe facile'
    },
    as02: {
      badge: 'Choix Rapide',
      prompt: "Juste après avoir passé le ballon dans un jeu d'invasion, dois-tu BOUGER dans un espace libre ou RESTER IMMOBILE ?",
      options: ['Bouger dans un espace libre', 'Rester immobile et regarder'],
      tip: '« Passe-et-va » (Give-and-Go) désorganise immédiatement la défense et offre une nouvelle solution à ton coéquipier !',
      takeaway: 'passer et bouger dans un espace libre (passe-et-va) fait vivre les attaques'
    },
    as03: {
      badge: 'Éviter la Grappe',
      prompt: 'Pourquoi les professeurs d\'EPS déconseillent-ils le jeu en « GRAPPE » (tout le monde agglutiné autour du ballon) ?',
      options: ['Laisse zéro espace et facilite la défense', 'Rend le terrain beaucoup plus large', 'Crée trop de couloirs de passe', 'Aide l\'équipe à marquer plus vite'],
      tip: 'Quand tout le monde s\'agglutine autour du ballon, un seul défenseur peut bloquer trois attaquants : écarte le jeu !',
      takeaway: 'éviter le jeu en grappe crée des espaces et étire les défenseurs'
    },
    as04: {
      badge: 'Triangles de Passes',
      prompt: 'Pourquoi former un TRIANGLE DE PASSES autour du porteur de ballon est-il une tactique offensive si efficace ?',
      options: ['Donne 2 solutions en angle au porteur', 'Force tout le monde en ligne droite', 'Empêche l\'autre équipe de courir', 'Utilise moins de joueurs sur le terrain'],
      tip: 'Un triangle offre toujours deux couloirs de passe différents au porteur, rendant l\'interception très difficile !',
      takeaway: 'former des triangles de passes donne deux solutions en angle au porteur'
    },
    as05: {
      badge: 'Largeur & Profondeur',
      prompt: 'Que signifie utiliser la LARGEUR et la PROFONDEUR quand ton équipe attaque ?',
      options: ['S\'écarter de côté à côté et d\'avant en arrière', 'Rester épaule contre épaule en rangée', 'Courir uniquement sur la ligne centrale', 'Rester dans sa propre zone de but'],
      tip: 'La largeur étire la défense d\'une touche à l\'autre ; la profondeur l\'étire d\'avant en arrière, ouvrant de grands espaces !',
      takeaway: 'utiliser la largeur et la profondeur étire la défense sur les côtés et en profondeur'
    },
    as06: {
      badge: 'Renverser le Jeu',
      prompt: "Le côté droit du terrain est saturé de défenseurs, alors que l'aile gauche est vide. Quel est le choix offensif le plus malin ?",
      options: ['Renverser le jeu vers l\'aile libre', 'Forcer une passe dans la foule', 'Dribbler droit dans 3 défenseurs', 'Envoyer le ballon en touche'],
      tip: 'Renverser le jeu déplace le ballon plus vite que les défenseurs ne courent, offrant temps et espace à ton coéquipier !',
      takeaway: 'renverser le jeu déplace le ballon loin des zones encombrées vers le côté libre'
    },
    as07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes façons de soutenir un coéquipier qui a le ballon.',
      options: ['Se placer dans un couloir de passe libre', 'Appeler clairement et montrer une cible', 'Se cacher juste derrière un défenseur', 'Se coller à 1 mètre de lui'],
      tip: 'Un bon soutien sans ballon = trouver un couloir libre et communiquer pour que ton coéquipier sache où tu es !',
      takeaway: 'se placer dans un couloir libre et communiquer clairement sont les meilleurs soutiens'
    },
    as08: {
      badge: 'Supériorité 2v1',
      prompt: 'Tu pars en 2 contre 1 face à un seul défenseur. Quel est le MEILLEUR moment pour passer ?',
      options: ['Dès que le défenseur sort sur toi', 'Avant même de passer le milieu', 'Jamais — dribbler sur le défenseur', 'Après être sorti des limites'],
      tip: 'Attire le défenseur vers toi : à la seconde où il sort pour t\'arrêter, ton coéquipier est grand ouvert !',
      takeaway: 'en 2 contre 1, passer dès que le défenseur sort libère complètement ton coéquipier'
    },
    as09: {
      badge: 'Possession',
      prompt: 'Ton coéquipier est bloqué près du but sans passe sûre vers l\'avant. Quel est le choix le plus malin pour GARDER LA POSSESSION ?',
      options: ['Faire une passe en retrait sûre à un soutien', 'Envoyer une balle en cloche sur 3 défenseurs', 'Fermer les yeux et tirer quand même', 'Lâcher le ballon et marcher'],
      tip: 'Garder la possession avec une passe calme sur le côté ou en retrait relance l\'attaque au lieu de perdre le ballon !',
      takeaway: 'faire une passe en retrait sûre protège la possession quand l\'avant est bloqué'
    },
    as10: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX raisons pour lesquelles bouger SANS BALLON est aussi important qu'avoir le ballon.",
      options: ['Attire les défenseurs loin des coéquipiers', 'Ouvre de nouveaux triangles de passes', 'Permet de se reposer dans un coin', 'Empêche de marquer des buts'],
      tip: "On passe la majorité d'un jeu d'invasion SANS ballon : des appels malins créent de l'espace pour toute l'équipe !",
      takeaway: 'des déplacements malins sans ballon attirent les défenseurs et ouvrent de nouveaux triangles'
    },
    as11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Regarde le schéma du terrain. Quelle affirmation sur les Points 1, 2 et 3 est FAUSSE ?',
      options: ['Le Point 2 est la meilleure aile libre', 'Le Point 3 a un couloir de passe propre', 'Le Point 1 est bloqué par un défenseur rouge', 'Le Point 2 est collé juste à côté de BALL'],
      tip: 'Le Point 2 est agglutiné juste à côté du porteur — c\'est le Point 3 qui est grand ouvert !',
      takeaway: 'éviter les zones collées au porteur de ballon ouvre des couloirs de passe propres'
    },
    as12: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle habitude offensive est MAUVAISE dans les jeux d'invasion ?",
      options: ['Toujours forcer les passes dans le trafic', 'Utiliser la largeur pour étirer la défense', 'Passer et bouger dans l\'espace libre', 'Fixer le défenseur en 2 contre 1'],
      tip: 'Forcer une passe dans un regroupement provoque une perte de balle : cherche toujours un couloir ouvert !',
      takeaway: 'forcer des passes dans le trafic fait perdre le ballon ; cherche toujours les couloirs libres'
    },

    // --- 3. DEFENDING & TRANSITIONS ---
    dt01: {
      badge: 'Défense Côté But',
      prompt: "Regarde le schéma défensif. L'attaquant (A) veut marquer dans le but à gauche. Quel défenseur numéroté est dans la meilleure position CÔTÉ BUT ?",
      options: ['Défenseur 1', 'Défenseur 2', 'Défenseur 3', 'Aucun des défenseurs'],
      tip: "Le Défenseur 1 se place directement entre l'attaquant A et le but — bloquant le chemin direct vers le tir !",
      takeaway: "défendre côté but consiste à se placer entre l'attaquant et son propre but"
    },
    dt02: {
      badge: 'Choix Rapide',
      prompt: 'Quand ton équipe PERD soudainement le ballon, dois-tu réagir tout de suite pour défendre (Transition) ou revenir en trottinant ?',
      options: ['Réagir tout de suite pour défendre', 'Revenir en trottinant doucement'],
      tip: 'Les premières secondes après une perte de balle sont les plus dangereuses : une transition rapide stoppe les contre-attaques !',
      takeaway: 'réagir immédiatement en transition stoppe les contre-attaques rapides'
    },
    dt03: {
      badge: 'Cadrer (Jockey)',
      prompt: 'Quand un attaquant dribble droit vers toi, que signifie CADRER (jockeying) ?',
      options: ['Rester bas, reculer et le ralentir', 'Se jeter imprudemment dans ses pieds', 'Lui tourner le dos et fuir', 'Rester tout droit jambes tendues'],
      tip: 'Cadrer ralentit l\'attaquant et laisse à tes coéquipiers le temps précieux de revenir t\'aider !',
      takeaway: 'cadrer un attaquant le ralentit et laisse le temps aux coéquipiers de se replacer'
    },
    dt04: {
      badge: 'Communication',
      prompt: 'Pourquoi bien COMMUNIQUER (« J\'ai le ballon ! », « À gauche ! ») est-il si important en défense ?',
      options: ['Évite que deux défenseurs suivent le même joueur', 'Perturbe ton propre gardien', 'Ralentit beaucoup le jeu', 'Enfreint les règles de fair-play'],
      tip: 'Parler fort organise la défense pour qu\'aucun attaquant ne reste démarqué devant le but !',
      takeaway: 'une bonne communication défensive évite de laisser des attaquants démarqués'
    },
    dt05: {
      badge: 'Systèmes Défensifs',
      prompt: 'Quelle est la différence entre la défense INDIVIDUELLE et la défense de ZONE ?',
      options: ['Individuelle marque un joueur ; Zone protège un espace', 'Individuelle utilise des crosses ; Zone les pieds', 'La zone n\'a pas de but ; l\'individuelle en a deux', 'L\'individuelle ne sert qu\'au Volleyball'],
      tip: 'En individuelle chaque défenseur suit un adversaire précis ; en zone chacun protège un secteur du terrain !',
      takeaway: 'la défense individuelle suit un joueur précis, tandis que la zone protège un secteur du terrain'
    },
    dt06: {
      badge: 'Fermer les Couloirs',
      prompt: "Regarde le schéma défensif. Pourquoi le Défenseur 2 est-il dans une MAUVAISE position face à l'attaquant A ?",
      options: ['Court derrière lui (mauvais côté)', 'Placé directement entre A et le but', 'Protège la zone de but', 'Bloque le tir de l\'attaquant'],
      tip: "Le Défenseur 2 est derrière l'attaquant A — lui laissant une autoroute ouverte vers le but !",
      takeaway: "courir derrière un attaquant laisse le chemin vers ton but grand ouvert"
    },
    dt07: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX excellentes habitudes défensives dans tout Jeu d'Invasion.",
      options: ['Rester côté but face à son adversaire', 'Garder un œil sur le ballon et son attaquant', 'Courir à 5 sur le porteur de balle', 'Se jeter à chaque dribble'],
      tip: 'Rester côté but tout en surveillant le ballon et son joueur rend la défense très solide !',
      takeaway: 'rester côté but et surveiller à la fois le ballon et son joueur rend la défense solide'
    },
    dt08: {
      badge: 'Récupération',
      prompt: 'Ton équipe vient d\'intercepter une passe ! Quel est le meilleur réflexe de TRANSITION (défense → attaque) ?',
      options: ['S\'écarter vite dans les espaces libres', 'Rester groupés devant son propre but', 'Ne plus bouger pendant 10 secondes', 'Rendre tout de suite le ballon aux adversaires'],
      tip: 'S\'écarter rapidement après une récupération prend l\'adversaire de vitesse avant qu\'il ne se replace !',
      takeaway: 's\'écarter vite après avoir récupéré le ballon surprend l\'adversaire hors de position'
    },
    dt09: {
      badge: 'Orienter le Jeu',
      prompt: "Les bons défenseurs orientent souvent l'attaquant vers la ligne de touche plutôt que vers l'axe. Pourquoi ?",
      options: ['La touche agit comme un défenseur en plus', 'Cela donne un meilleur angle de tir', 'Cela ouvre des passes dans l\'axe', 'Cela élargit le terrain'],
      tip: 'Pousser un attaquant vers la touche réduit de moitié ses options de passe et ferme son angle de tir !',
      takeaway: 'orienter un attaquant vers la touche limite ses choix de passe et son angle de tir'
    },
    dt10: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX avantages d'une défense de ZONE bien organisée.",
      options: ['Protège la zone centrale dangereuse', 'Économise l\'énergie face aux courses incessantes', 'Laisse le milieu du but vide', 'Supprime le besoin de communiquer'],
      tip: 'La zone verrouille l\'axe dangereux et évite aux défenseurs de s\'épuiser à courir partout !',
      takeaway: 'la défense de zone protège l\'axe dangereux et économise l\'énergie'
    },
    dt11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Regarde le schéma défensif. Quelle affirmation sur les Défenseurs 1, 2 et 3 est FAUSSE ?',
      options: ['Le Défenseur 3 marque l\'attaquant A', 'Le Défenseur 1 est côté but', 'Le Défenseur 2 est pris de dos derrière A', 'Le Défenseur 3 est loin hors de position'],
      tip: "Le Défenseur 3 est isolé tout au bout de l'autre touche — très loin de l'attaquant A et du but !",
      takeaway: 'rester compact et côté but garde les défenseurs connectés au jeu'
    },
    dt12: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle affirmation sur les TRANSITIONS dans les jeux d'invasion est FAUSSE ?",
      options: ['Les transitions n\'arrivent qu\'à la mi-temps', 'Elles arrivent dès que la possession change', 'Une transition offensive rapide surprend l\'adversaire', 'Une transition défensive rapide stoppe le contre'],
      tip: 'Les transitions se produisent des dizaines de fois par match, à chaque changement de possession !',
      takeaway: 'les transitions se produisent sans cesse dès que la possession change de camp'
    },

    // --- 4. CDL SPORTS & SKILL TRANSFER ---
    ct01: {
      badge: 'Transfert',
      prompt: 'Tu apprends à « lever la tête » en dribblant au Football. Quels autres sports d\'EPS au CDL utilisent EXACTEMENT ce réflexe ?',
      options: ['Basketball et Unihockey suisse', '1500m solo et Lancer du poids', 'Saut de cheval et Poutre', 'Saut en hauteur et Longueur'],
      tip: 'Que tu dribbles au pied, à la main ou à la crosse, lever la tête te permet de lire tout le terrain !',
      takeaway: "lever la tête en dribblant se transfère directement entre Football, Basketball et Unihockey"
    },
    ct02: {
      badge: 'Benchball CDL',
      prompt: "En EPS au Collège, le BENCHBALL sur grand terrain est un super jeu d'invasion. Comment ton équipe marque-t-elle ?",
      options: ['Passer à un coéquipier debout sur le banc', 'Tirer un ballon dans un but de hockey', 'Frapper un volant par-dessus un filet', 'Courir autour de quatre bases'],
      tip: 'Au Benchball, tu envahis le camp adverse pour passer proprement à un coéquipier sur le banc — pur démarquage et jeu collectif !',
      takeaway: "le Benchball est un jeu d'invasion où l'on marque en passant à un coéquipier sur le banc"
    },
    ct03: {
      badge: 'Choix Rapide',
      prompt: 'La tactique du « Passe-et-Va » (Give-and-Go) du Basketball fonctionne-t-elle aussi bien au Football et à l\'Unihockey ?',
      options: ['Oui — fonctionne dans les trois', 'Non — seulement au Basketball'],
      tip: "Le passe-et-va est un super-pouvoir universel : il fonctionne dans tous les jeux d'invasion !",
      takeaway: "le passe-et-va se transfère facilement entre Basketball, Football et Unihockey"
    },
    ct04: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX éléments qui CHANGENT d'un jeu d'invasion CDL à l'autre (alors que la tactique reste la même).",
      options: ['Le matériel (crosse, ballon ou flags)', 'La cible (panier, but ou banc)', 'Le besoin de trouver des espaces libres', 'Le besoin de bien communiquer'],
      tip: 'Le matériel et la cible changent, mais le démarquage, les triangles et la communication se transfèrent partout !',
      takeaway: "le matériel et les cibles changent entre les jeux d'invasion, mais les principes tactiques se transfèrent"
    },
    ct05: {
      badge: 'Flag Football',
      prompt: 'En Flag Football au CDL, comment arrêtes-tu un attaquant qui envahit ton en-but en toute sécurité, sans plaquer ?',
      options: ['Arracher un ruban (flag) à sa ceinture', 'Faire un tacle glissé aux chevilles', 'Le pousser hors de la touche', 'Le bloquer avec une crosse'],
      tip: 'Le Flag Football garde toute la tactique du football américain — espaces, tracés et défense côté but — sans aucun plaquage !',
      takeaway: 'le Flag Football utilise les rubans (flags) pour une défense sûre et sans plaquage'
    },
    ct06: {
      badge: 'Lien Maths',
      prompt: 'Former des triangles de passes et utiliser les bandes d\'Unihockey ou la planche de Basketball relie directement l\'EPS à :',
      options: ['La Géométrie et les angles (Maths)', 'Apprendre des dates historiques', 'La peinture à l\'aquarelle', 'Le tableau périodique'],
      tip: 'Les angles de réflexion et les triangles de passes sont de la Géométrie en direct sur le terrain !',
      takeaway: 'les triangles de passes et tirs/passes avec rebond relient les jeux d\'invasion à la Géométrie'
    },
    ct07: {
      badge: 'Lien Sciences',
      prompt: "Les jeux d'invasion (Football, Basketball, Unihockey) mélangent trot régulier et sprints explosifs. Quels systèmes d'énergie utilisent-ils (Sciences) ?",
      options: ['Les deux : aérobie et anaérobie', 'Uniquement anaérobie pendant 40 minutes', 'Uniquement aérobie sans aucun sprint', 'Aucun système d\'énergie'],
      tip: 'Tu trottines en aérobie puis tu déclenches des sprints anaérobies pour te démarquer ou revenir défendre !',
      takeaway: "les jeux d'invasion combinent l'endurance aérobie et les sprints anaérobies"
    },
    ct08: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX qualités du Panthers Fitness Challenge utiles dans TOUS les jeux d'invasion du CDL.",
      options: ['Agilité (changer vite de direction)', 'Endurance cardiovasculaire', 'Équilibre statique sur les mains', 'Apnée sous l\'eau'],
      tip: 'L\'agilité aide à esquiver les défenseurs, et l\'endurance garde les jambes et le cerveau lucides jusqu\'à la fin !',
      takeaway: "l'agilité et l'endurance cardiovasculaire sont essentielles dans tous les jeux d'invasion"
    },
    ct09: {
      badge: 'Lien Sciences',
      prompt: 'Lors d\'une transition rapide au Benchball ou à l\'Unihockey, pourquoi ton cœur et ta respiration s\'accélèrent-ils (Sciences) ?',
      options: ['Évacuer le CO₂ qui monte et apporter de l\'O₂', 'Empêcher le sang d\'aller aux jambes', 'Faire mieux adhérer tes chaussures', 'Parce que la gravité augmente en salle'],
      tip: 'Les muscles actifs produisent plus de CO₂, déclenchant une respiration plus rapide pendant que le cœur pompe de l\'O₂ frais !',
      takeaway: 'la fréquence cardiaque et la respiration augmentent en transition pour évacuer le CO₂ et apporter de l\'O₂'
    },
    ct10: {
      badge: 'Comparaison Règles',
      prompt: 'Compare les lignes de touche au Basketball et au Football : que se passe-t-il quand le ballon TOUCHE la ligne ?',
      options: ['Basketball = SORTIE ; Football = EN JEU', 'Football = SORTIE ; Basketball = EN JEU', 'Les deux sont immédiatement SORTIE', 'Les deux restent EN JEU'],
      tip: 'Piège classique ! Au Basketball toucher la ligne = dehors ; au Football le ballon ENTIER doit franchir la ligne !',
      takeaway: 'toucher la ligne met le ballon dehors au Basketball, alors que tout le ballon doit sortir au Football'
    },
    ct11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle compétence du Football NE SE TRANSFÈRE PAS directement au Basketball ?',
      options: ['Faire des passes au pied', 'Observer le jeu tête levée', 'Former des triangles de passes', 'Défendre côté but / côté panier'],
      tip: 'Au Basketball, jouer le ballon au pied est une violation — alors que la vision, les triangles et la défense côté cible se transfèrent !',
      takeaway: 'la vision, les triangles et la défense côté cible se transfèrent du Football au Basketball, mais pas les passes au pied'
    },
    ct12: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle affirmation sur les jeux d'invasion en EPS au CDL est FAUSSE ?",
      options: ['La tactique ne fonctionne que dans un seul sport', 'Le Benchball utilise le démarquage d\'invasion', 'Le Flag Football est sans contact', 'L\'Unihockey utilise des triangles de passes'],
      tip: "Toute la force des jeux d'invasion est que l'intelligence tactique se transfère d'un sport à l'autre !",
      takeaway: "les compétences tactiques des jeux d'invasion se transfèrent entre plusieurs sports d'EPS"
    },

    // --- 5. INVASION GAMES AROUND THE WORLD ---
    wg01: {
      badge: 'Invention Suisse !',
      prompt: "Quel jeu d'invasion à rebond unique et sans contact a été inventé tout près de nous à GENÈVE (SUISSE) dans les années 1970 par le Dr Hermann Brandt ?",
      options: ['Le Tchoukball', 'L\'Aussie Rules', 'La Ringuette', 'Le Football gaélique'],
      tip: 'Le Tchoukball est né à Genève pour réduire les blessures : on marque en faisant rebondir la balle sur un cadre incliné, sans plaquage ni interception !',
      takeaway: "le Tchoukball a été inventé à Genève dans les années 1970 comme jeu d'invasion à rebond sans contact"
    },
    wg02: {
      badge: 'Aussie Rules',
      prompt: 'Le Football australien (Aussie Rules) se joue sur un immense terrain OVALE avec 4 poteaux à chaque bout. Combien de points vaut un BUT (entre les deux grands poteaux centraux) ?',
      options: ['6 points (et 1 pt pour un behind)', '2 points (et 1 pt pour un behind)', '10 points (et 5 pts pour un behind)', '1 point seulement'],
      tip: 'En Aussie Rules, tirer entre les deux grands poteaux centraux vaut 6 points (Goal), et entre les poteaux extérieurs 1 point (Behind) !',
      takeaway: 'en Football australien, un but entre les poteaux centraux vaut 6 points et un behind vaut 1 point'
    },
    wg03: {
      badge: 'Jeu Canadien sur Glace',
      prompt: "Inventé au Canada, quel jeu d'invasion rapide sur glace se joue avec un bâton DROIT (sans palette !) et un ANNEAU en caoutchouc bleu ?",
      options: ['La Ringuette', 'Le Water-polo', 'Le Netball', 'Le Korfball'],
      tip: 'En Ringuette, on contrôle et passe un anneau bleu avec un bâton droit — et il FAUT passer à chaque ligne bleue, ce qui force le jeu collectif !',
      takeaway: "la Ringuette est un jeu d'invasion canadien sur glace avec un bâton droit et un anneau bleu"
    },
    wg04: {
      badge: 'Esprit du Jeu',
      prompt: "Quel jeu d'invasion sans contact avec zone d'en-but se joue avec un disque volant et est célèbre pour être AUTO-ARBITRÉ (« Spirit of the Game ») ?",
      options: ['L\'Ultimate Frisbee', 'Le Water-polo', 'Le Handball', 'Le Rugby'],
      tip: 'En Ultimate Frisbee, les joueurs gèrent eux-mêmes les fautes avec fair-play — même aux Championnats du Monde !',
      takeaway: "l'Ultimate Frisbee est un jeu d'invasion auto-arbitré fondé sur l'Esprit du Jeu"
    },
    wg05: {
      badge: 'Sport Mixte',
      prompt: "Inventé aux Pays-Bas, quel sport est le seul jeu d'invasion collectif entièrement MIXTE (4 femmes + 4 hommes par équipe) où le dribble est interdit ?",
      options: ['Le Korfball', 'Le Handball', 'La Crosse (Lacrosse)', 'Le Football gaélique'],
      tip: 'Le Korfball (« balle au panier » en néerlandais) impose un jeu collectif pur : zéro dribble, et marquage femme/femme et homme/homme !',
      takeaway: "le Korfball (Pays-Bas) est un jeu d'invasion mixte sans dribble"
    },
    wg06: {
      badge: 'Classique Commonwealth',
      prompt: 'Au NETBALL (très populaire dans le Commonwealth), les joueurs ont des zones strictes, ne peuvent pas dribbler et doivent passer la balle en :',
      options: ['3 secondes', '15 secondes', '30 secondes', '1 minute'],
      tip: 'Avec seulement 3 secondes pour passer et zéro dribble, le Netball exige un démarquage ultra-rapide !',
      takeaway: 'au Netball, le dribble est interdit, les zones sont strictes et la passe doit se faire en 3 secondes'
    },
    wg07: {
      badge: 'Racines Autochtones',
      prompt: 'Surnommée « le Jeu du Créateur » et jouée avec des crosses à filet, la CROSSE (Lacrosse) vient il y a plusieurs siècles de quel peuple ?',
      options: ['Les peuples autochtones d\'Amérique du Nord', 'Les gladiateurs romains', 'Des moniteurs de ski suisses des années 1990', 'Des surfeurs australiens'],
      tip: 'La Crosse est l\'un des plus anciens sports collectifs d\'Amérique du Nord, pratiqué à l\'origine par les nations autochtones !',
      takeaway: "la Crosse (Lacrosse) trouve ses origines chez les peuples autochtones d'Amérique du Nord"
    },
    wg08: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX jeux d'invasion rapides européens ou irlandais dans cette liste.",
      options: ['Le Handball (3 pas et saut en zone)', 'Le Football gaélique (pied et passe à la main)', 'Le 100m sprint individuel', 'Le Golf'],
      tip: "Le Handball européen (très populaire en Suisse !) et le Football gaélique irlandais sont deux jeux d'invasion spectaculaires !",
      takeaway: "le Handball et le Football gaélique sont des jeux d'invasion rapides d'Europe et d'Irlande"
    },
    wg09: {
      badge: 'Spécialité Aussie Rules',
      prompt: 'En courant avec le ballon ovale en Football australien (Aussie Rules), quel geste unique le joueur doit-il faire tous les 15 mètres ?',
      options: ['Faire rebondir le ballon ovale sur l\'herbe', 'Le passer en arrière par-dessus la tête', 'S\'arrêter complètement 3 secondes', 'Le poser en équilibre sur l\'épaule'],
      tip: 'Faire rebondir un ballon ovale à plein sprint sur l\'herbe demande une sacrée adresse — sinon c\'est coup franc !',
      takeaway: "en Aussie Rules, il faut faire rebondir le ballon ovale sur l'herbe tous les 15 mètres en courant"
    },
    wg10: {
      badge: 'Règle Ringuette',
      prompt: 'En RINGUETTE canadienne, pourquoi une star ne peut-elle pas traverser toute la patinoire seule en gardant l\'anneau sur chaque ligne bleue ?',
      options: ['L\'anneau doit être passé à travers les lignes bleues', 'Les lignes bleues sont hors jeu', 'Seuls les gardiens passent les lignes bleues', 'Les passes sont interdites'],
      tip: 'Obliger une passe à chaque ligne bleue fait de la Ringuette l\'un des jeux les plus collectifs au monde !',
      takeaway: 'la Ringuette oblige à passer l\'anneau à chaque ligne bleue pour favoriser le jeu collectif'
    },
    wg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le TCHOUKBALL (né à Genève) est FAUSSE ?',
      options: ['Les défenseurs peuvent plaquer et intercepter les passes', 'Il a été inventé à Genève en Suisse', 'On marque sur des cadres de rebond inclinés', 'Il a été conçu pour réduire les blessures'],
      tip: 'Au Tchoukball, les défenseurs N\'ONT PAS le droit de plaquer ni d\'intercepter : ils se placent pour rattraper le rebond !',
      takeaway: 'le Tchoukball interdit les plaquages et interceptions pour privilégier la réception des rebonds'
    },
    wg12: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle association sur un jeu d'invasion mondial est INCORRECTE ?",
      options: ['Water-polo — joué sur herbe sèche', 'Rugby fauteuil — sport paralympique d\'invasion', 'Korfball — mixte et sans dribble', 'Aussie Rules — terrain ovale et 4 poteaux'],
      tip: "Le Water-polo est un jeu d'invasion aquatique olympique joué en piscine profonde — pas sur herbe sèche !",
      takeaway: "le Water-polo est un jeu d'invasion aquatique olympique, contrairement au Rugby fauteuil, au Korfball et à l'Aussie Rules"
    }
  }
};
