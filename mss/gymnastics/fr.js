// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Gymnastics (G6–7) — mss/gymnastics/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Gymnastique',
  reflectionTitle: 'RÉFLEXION GYMNASTIQUE',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🤸 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en gymnastique ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Gymnastique →',
    refCalloutSub: "L'essentiel des 5 axes (formes, minitramp, routines, sécurité & métacognition, sciences) avant de commencer.",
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
    diaryHeader: "🤸 Gymnastique — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Une base d'appui large se relie aux Sciences, les ressorts du minitramp stockent de l'énergie élastique, et souplesse/gainage rejoignent le Panthers Challenge...",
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
    skills_shapes: '1. Formes, Équilibres & Figures (12)',
    trampette_flight: '2. Minitramp & Envol (12)',
    routines_gala: '3. Routines, Jugement & Gala (12)',
    safety_equipment: '4. Sécurité, Matériel & Coaching (12)',
    links_history: '5. Sciences & Monde de la Gym (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Observateur de Forme', prompt: 'Observe les tapis pendant 20 secondes : repère UN gymnaste qui tient un équilibre avec des jambes tendues et des pointes de pieds !' },
    { emoji: '🎯', title: 'Juge de Réception', prompt: 'Observe le poste minitramp pendant 20 secondes : évalue si chaque réception est pilée genoux fléchis, un déséquilibre (−1) ou une chute (−2) !' },
    { emoji: '🧠', title: 'Détective de Fluidité', prompt: 'Regarde un camarade sur le banc ou la piste gonflable : observe comment il termine proprement chaque élément avant d\'enchaîner.' },
    { emoji: '✨', title: "Pause See, Think, Wonder", prompt: "Tiens-toi droit sur le banc et observe un camarade pendant 20 secondes avec « See, Think, Wonder » : que VOIS-tu, que PENSES-tu qui fait réussir la figure, et que te DEMANDES-tu qu'il pourrait essayer ensuite ?" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Skills, Shapes & Classic Moves -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🤸</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Maîtrise &amp; Ligne</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Formes, Équilibres &amp; Figures Classiques</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 Groupé • Écart • Carpé</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">⚖️ Arabesque • Bougie • ATR</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🔄 Roulades • Roue • Rondade • Souplesses</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Critères d'Exécution :</strong> Jambes tendues, pointes de pieds, gainage solide et départ/fin contrôlés sur chaque élément.</li>
        <li>• <strong>Roue vs Rondade :</strong> Roue = <em>Main–Main–Pied–Pied</em> ; la Rondade rassemble les jambes à la verticale et se réceptionne sur <strong>deux pieds</strong> face au départ.</li>
        <li>• <strong>Figures Avancées :</strong> Les souplesses avant/arrière passent par un ATR écarté un pied après l'autre ; l'Équerre (Half Lever) tient les jambes tendues décollées sur les mains.</li>
      </ul>
    </div>

    <!-- 2. Trampette & Flight -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🚀</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Barème CDL Minitramp (/5)</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Minitramp &amp; Envol</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">Groupé : 3 • Écart : 3,5 • Carpé : 4</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">Saut 360° / Roulade plongée : 4,5 • Salto : 5</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Appel &amp; Réception Pilée :</strong> Course d'élan rapide, grand <strong>saut sur un pied du sol</strong> vers le centre du minitramp, puis <strong>rebond sur deux pieds de la toile</strong> bras vers le haut ; réception sur deux pieds, <strong>genoux fléchis</strong> et bras devant.</li>
        <li>• <strong>Déductions CDL :</strong> <strong>Sur les fesses (−3,5)</strong>, <strong>Chute (−2)</strong>, <strong>Déséquilibre (−1)</strong>, <strong>Peu soigné (−1)</strong>. Un Écart propre (3,5) bat un Salto raté (5 − 3,5 = 1,5) !</li>
      </ul>
    </div>

    <!-- 3. Routines, Judging & The Gala -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🏆</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Notation (/30) &amp; Gala</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Routines, Jugement &amp; Le Gala</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Total sur 30 Points :</strong> Minitramp (<strong>/5</strong>) + Enchaînement Imposé (<strong>/10</strong>) + Enchaînement Libre (<strong>/15</strong>). La gymnastique est un sport <strong>subjectif</strong> noté par des juges.</li>
        <li>• <strong>Imposés :</strong> 6e = <strong>8 éléments</strong> (Arabesque → Roue). 7e = <strong>10 éléments</strong> (<strong>/8</strong> standard, <strong>/9</strong> avec 1 Valeur Ajoutée, <strong>/10</strong> avec 2). Déductions pour jambes fléchies, précipitation et éléments inachevés.</li>
        <li>• <strong>Libre &amp; Gala :</strong> <strong>8 à 14 éléments</strong> sur Banc + Tapis ou Piste gonflable (Airtrack). Les meilleurs se produisent au <strong>Gala de fin de cycle</strong> devant profs &amp; anciens champions !</li>
      </ul>
    </div>

    <!-- 4. Safety, Equipment & Peer Coaching -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Sécurité &amp; Métacognition</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sécurité, Matériel &amp; Coaching entre Pairs</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sécurité Nuque &amp; Chutes :</strong> Menton rentré sur la poitrine en roulade avant ; paumes à plat près des oreilles (doigts vers les épaules) en roulade arrière ; rentre la tête pour rouler (ou sors en roue) en cas de déséquilibre à l'ATR.</li>
        <li>• <strong>Règles du Matériel :</strong> Recoller tous les tapis, porter bancs/tapis à plusieurs, pas de chaussettes glissantes sur les bancs et <strong>ne jamais utiliser le minitramp sans surveillance directe du professeur</strong>.</li>
        <li>• <strong>Métacognition &amp; Coaching :</strong> Utilise les routines de pensée CDL comme <em>See, Think, Wonder</em>, <em>Claim, Support, Question</em> ou <em>What? So What? Now What?</em> pour observer avec précision et donner des retours constructifs.</li>
      </ul>
    </div>

    <!-- 5. Science Links & Gymnastics World -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Sciences &amp; Légendes Olympiques</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sciences &amp; Monde de la Gymnastique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sciences &amp; Maths :</strong> Base large + centre de gravité bas = stabilité ; les ressorts du minitramp stockent de l'<strong>énergie potentielle élastique</strong> ; groupé serré = rotation plus rapide ; valeur − déductions = note finale.</li>
        <li>• <strong>Histoire &amp; Icônes :</strong> Origines en Grèce antique (<em>gymnos</em>), aux JO depuis <strong>1896</strong>, <strong>Nadia Comăneci</strong> (10 parfait en 1976), notation moderne <strong>D + E</strong> (2006), <strong>Simone Biles</strong> et la Suissesse <strong>Giulia Steingruber</strong> (bronze olympique 2016 au saut).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    ss01: {
      badge: 'Formes Aériennes',
      prompt: 'Observe le schéma des 3 formes de saut. Quel numéro représente le SAUT GROUPÉ (Tuck — genoux ramenés serrés vers la poitrine) ?',
      options: ['Forme 1', 'Forme 2', 'Forme 3', 'Aucune de ces formes'],
      tip: 'La Forme 1 est le saut Groupé (genoux serrés à la poitrine), la Forme 2 le saut Écart (jambes ouvertes) et la Forme 3 le saut Carpé (jambes tendues devant) !',
      takeaway: 'dans un saut groupé (Tuck), les genoux sont ramenés bien serrés vers la poitrine'
    },
    ss02: {
      badge: 'Formes Aériennes',
      prompt: 'Observe le schéma des 3 formes de saut. Quel numéro représente le SAUT CARPÉ (Pike — jambes tendues et serrées levées devant toi) ?',
      options: ['Forme 3', 'Forme 1', 'Forme 2', 'Les trois formes'],
      tip: 'La Forme 3 est le saut Carpé (Pike) — garde les jambes bien tendues et collées en allant chercher tes pointes de pieds !',
      takeaway: 'dans un saut carpé (Pike), les jambes tendues et serrées sont levées devant le corps'
    },
    ss03: {
      badge: 'Équilibres Classiques',
      prompt: 'Observe les 3 silhouettes d\'équilibre. Quel numéro montre une ARABESQUE (en équilibre sur une jambe tendue, jambe arrière levée haute) ?',
      options: ['Équilibre 2', 'Équilibre 1', 'Équilibre 3', 'Aucun'],
      tip: 'L\'Équilibre 2 est l\'Arabesque — c\'est le tout premier élément des enchaînements imposés de 6e et de 7e !',
      takeaway: 'une arabesque est un équilibre sur une jambe tendue avec la jambe arrière levée haute et les bras tendus'
    },
    ss04: {
      badge: 'Réflexe Rapide',
      prompt: 'Pour montrer une exécution gymnique propre (« qualité esthétique »), faut-il garder les jambes TENDUES avec les POINTES DE PIEDS, ou fléchies avec les pieds relâchés ?',
      options: ['Jambes tendues & pointes', 'Jambes fléchies & pieds mous'],
      tip: 'Un bon gainage — jambes tendues, pointes de pieds tirées et fins de figures tenues — fait tout de suite grimper ta note !',
      takeaway: 'une belle exécution gymnique demande des jambes tendues, des pointes de pieds et un bon gainage'
    },
    ss05: {
      badge: 'Formes Aériennes',
      prompt: 'Observe le schéma des 3 formes de saut. Quel numéro représente le SAUT ÉCART (Straddle — jambes tendues écartées sur les côtés) ?',
      options: ['Forme 2', 'Forme 1', 'Forme 3', 'Aucune de ces formes'],
      tip: 'La Forme 2 est le saut Écart (Straddle) — jambes tendues et largement écartées sur les côtés, mains tendues vers les pieds !',
      takeaway: 'dans un saut écart (Straddle), les jambes tendues s\'ouvrent largement sur les côtés'
    },
    ss06: {
      badge: 'Éléments au Sol',
      prompt: 'Dans l\'enchaînement imposé de 6e, qu\'est-ce que la BOUGIE (Candle) ?',
      options: ['Équilibre sur les épaules, jambes tendues en haut', 'Un tour latéral main-main-pied-pied', 'Un saut à 360 degrés dans les airs', 'Marcher sur les mains à travers le gymnase'],
      tip: 'En Bougie, tu tiens en équilibre sur le haut des épaules avec les mains soutenant le bas du dos et les pointes de pieds vers le plafond !',
      takeaway: 'la bougie est un équilibre sur les épaules avec le bassin levé et les jambes tendues vers le plafond'
    },
    ss07: {
      badge: 'Renversements',
      prompt: 'Quel est le rythme exact des appuis au sol lors d\'une ROUE (Cartwheel) fluide et bien droite ?',
      options: ['Main – Main – Pied – Pied', 'Deux mains ensemble – Deux pieds ensemble', 'Tête – Genoux – Coudes – Pieds', 'Pied – Tête – Main – Dos'],
      tip: 'Pense au rythme régulier « 1-2-3-4 : Main, Main, Pied, Pied » sur une ligne droite avec le bassin qui passe bien au-dessus des épaules !',
      takeaway: 'une belle roue suit le rythme régulier Main – Main – Pied – Pied sur une ligne droite'
    },
    ss08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX équilibres classiques au sol pratiqués en gymnastique au Collège.',
      options: ['Arabesque & Bougie (Candle)', 'Grenouille & ATR (Handstand)', 'Saut 360 & Roulade plongée', 'Sprint 60 m & Criss Cross'],
      tip: 'L\'Arabesque, la Bougie, la Grenouille, l\'équilibre sur la tête, l\'ATR et la Planche inversée sont tous des équilibres statiques classiques !',
      takeaway: 'l\'arabesque, la bougie, la grenouille et l\'ATR sont des équilibres classiques de gymnastique'
    },
    ss09: {
      badge: 'Éléments Avancés',
      prompt: 'En quoi une RONDEADE (Round-Off) diffère-t-elle d\'une ROUE classique ?',
      options: ['Jambes serrées en haut & réception 2 pieds', 'Tu tournes sur le côté sur les deux genoux', 'Tes mains restent collées au tapis tout le long', 'Elle se termine en roulade arrière lente'],
      tip: 'La Rondade claque les deux jambes ensemble au passage vertical et fait rebondir sur les DEUX pieds face au point de départ — parfait pour enchaîner en acrobatie !',
      takeaway: 'une rondade rassemble les jambes à la verticale et se réceptionne sur deux pieds face au départ'
    },
    ss10: {
      badge: 'Souplesses',
      prompt: 'Qu\'est-ce qui fait de la SOUPLESSE AVANT ou ARRIÈRE (Walkover) un élément avancé pour viser les meilleures notes en enchaînement libre ?',
      options: ['Passe par un ATR écarté, un pied après l\'autre', 'Saute des deux pieds avec les genoux groupés', 'Roule latéralement sur le tapis comme une bûche', 'Tient un grand écart assis sans jamais bouger'],
      tip: 'Les souplesses avant/arrière exigent une grande souplesse d\'épaules et de dos ainsi qu\'un gainage précis pour passer par un ATR écarté et poser un pied après l\'autre !',
      takeaway: 'les souplesses avant et arrière passent avec fluidité par un ATR écarté et se posent un pied après l\'autre'
    },
    ss11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'ATR / Équilibre sur les mains (Équilibre 3) est FAUSSE ?',
      options: ['Laisser les côtes sortir et le ventre se creuser', 'Pousser grand dans les bras tendus et les épaules', 'Gainer le tronc et les fessiers en ligne droite', 'Écarter largement les doigts au sol pour équilibrer'],
      tip: 'Creuser le dos (« dos banane ») casse l\'alignement de l\'ATR — serre le ventre et pousse fort vers le plafond dans tes épaules !',
      takeaway: 'un bon ATR exige un gainage aligné en poussant dans les bras tendus plutôt que de creuser le dos'
    },
    ss12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association entre figure et description est INCORRECTE ?',
      options: ['Équerre (Half Lever) — tenir debout sur une jambe', 'Planche inversée — bassin levé face au plafond sur mains/talons', 'Roulade circulaire — rouler avec fluidité en arc sur le tapis', 'Saut de banc (Gate Jump) — saut deux pieds par-dessus un banc'],
      tip: 'L\'Équerre (Half Lever / L-sit) maintient les jambes tendues à l\'horizontale en appui sur les mains — tenir sur une jambe est une Arabesque !',
      takeaway: 'l\'équerre soutient le corps sur les mains jambes tendues décollées du sol, alors que l\'arabesque se tient sur un pied'
    },
    tf01: {
      badge: 'Barème Minitramp',
      prompt: 'Dans le barème CDL au Minitramp, quel saut possède le tarif de départ le PLUS ÉLEVÉ à 5 points ?',
      options: ['Salto (Somersault)', 'Saut groupé (Tuck)', 'Saut écart (Straddle)', 'Saut carpé (Pike)'],
      tip: 'Le Salto (Somersault) porte la valeur maximale de 5 points dans le barème CDL au Minitramp !',
      takeaway: 'le salto porte la valeur de départ la plus élevée (5 points) dans le barème CDL au minitramp'
    },
    tf02: {
      badge: 'Technique d\'Appel',
      prompt: 'Après avoir pris appel sur UN pied au sol pour sauter sur la trampette, comment dois-tu rebondir DE LA TOILE du minitramp ?',
      options: ['Sur DEUX pieds ensemble au centre', 'Sur un seul pied comme au saut en longueur', 'En tombant sur les deux genoux à la fois', 'En atterrissant d\'abord sur les talons plats'],
      tip: 'Prends un élan rapide, saute haut sur UN pied du sol vers le centre de la toile, puis rebondis nettement sur les DEUX pieds ensemble pour monter haut !',
      takeaway: 'au minitramp, on saute sur un pied du sol vers la toile puis on rebondit sur les deux pieds ensemble'
    },
    tf03: {
      badge: 'Réception Sûre',
      prompt: 'Comment dois-tu te réceptionner sur le gros tapis après un saut au minitramp pour absorber le choc et éviter les déductions ?',
      options: ['Deux pieds, genoux fléchis, bras devant (« piler »)', 'Jambes tendues verrouillées en penchant en arrière', 'Te laisser tomber volontairement sur les fesses', 'Atterrir sur un seul pied en continuant de tourner'],
      tip: 'Amortis la réception en fléchissant les genoux (comme des amortisseurs), pieds légèrement écartés et bras tendus devant pour « piler » proprement !',
      takeaway: 'une réception pilée absorbe le choc sur deux pieds, genoux fléchis et bras tendus devant'
    },
    tf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Dans le barème CDL au Minitramp, un saut CARPÉ (4 pts) vaut-il plus qu\'un saut GROUPÉ (3 pts) ?',
      options: ['Oui — Carpé (4) > Groupé (3)', 'Non — le Groupé vaut plus'],
      tip: 'Les valeurs des formes au minitramp montent avec la difficulté : Groupé (3) → Écart (3,5) → Carpé (4) !',
      takeaway: 'les tarifs des formes au minitramp augmentent du groupé (3) à l\'écart (3,5) puis au carpé (4)'
    },
    tf05: {
      badge: 'Déductions',
      prompt: 'Dans le barème CDL au Minitramp, quelle erreur entraîne la PLUS GROSSE déduction de −3,5 points ?',
      options: ['Atterrir sur les fesses', 'Un petit déséquilibre (−1)', 'Forme peu soignée (−1)', 'Une chute après contact des pieds (−2)'],
      tip: 'Atterrir sur les fesses retire −3,5 points ! Ouvre ta forme assez tôt dans les airs pour que tes pieds arrivent toujours en premier sur le tapis.',
      takeaway: 'atterrir sur les fesses au minitramp coûte la plus lourde déduction (−3,5 points)'
    },
    tf06: {
      badge: 'Choisis Deux',
      prompt: 'Dans le barème CDL au Minitramp, sélectionne les DEUX éléments qui démarrent tous les deux à 4,5 points.',
      options: ['Roulade plongée (Dive roll)', 'Saut 360°', 'Saut groupé (Tuck)', 'Saut écart (Straddle)'],
      tip: 'La Roulade plongée et le Saut 360° valent tous deux 4,5 points — juste un demi-point sous le Salto (5) !',
      takeaway: 'la roulade plongée et le saut 360° valent tous les deux 4,5 points dans le barème CDL au minitramp'
    },
    tf07: {
      badge: 'Contrôle en Vol',
      prompt: 'Pourquoi dois-tu lancer tes bras VERS LE HAUT au moment où tes pieds poussent dans la toile du minitramp ?',
      options: ['Donne de la hauteur et du temps en vol', 'Tire ton buste vers le bas dans les ressorts', 'Te fait atterrir plus vite sur les fesses', 'T\'empêche de fléchir les genoux au sol'],
      tip: 'Lancer les bras vers le haut à l\'impulsion élève ton centre de gravité et t\'offre plus de temps en vol pour dessiner une forme nette !',
      takeaway: 'lancer les bras vers le haut à l\'impulsion augmente la hauteur et le temps en vol pour montrer une forme nette'
    },
    tf08: {
      badge: 'Barème Minitramp',
      prompt: 'Dans le barème CDL au Minitramp, quel saut se situe exactement ENTRE le Groupé (3,0 pts) et le Carpé (4,0 pts), à 3,5 points ?',
      options: ['Saut écart (Straddle)', 'Salto (Somersault)', 'Saut 360°', 'Roulade plongée'],
      tip: 'Le barème CDL progresse selon la difficulté : Groupé (3,0), Écart (3,5), Carpé (4,0), Saut 360° / Roulade plongée (4,5) et Salto (5,0) !',
      takeaway: 'dans le barème CDL au minitramp, le saut écart vaut 3,5 points, entre le groupé (3,0) et le carpé (4,0)'
    },
    tf09: {
      badge: 'Choix Stratégique',
      prompt: 'L\'élève A tente un Salto (5,0) mais atterrit sur les fesses (−3,5). L\'élève B réussit un Saut Écart (3,5) parfaitement propre. Qui obtient la meilleure note ?',
      options: ['L\'élève B (3,5 contre 1,5)', 'L\'élève A (5,0 contre 3,5)', 'Égalité à 3,5 chacun', 'L\'élève A gagne d\'office pour avoir essayé'],
      tip: 'La propreté bat la prise de risque incontrôlée ! L\'élève A obtient 5,0 − 3,5 = 1,5, tandis que l\'élève B marque un plein 3,5 !',
      takeaway: 'un saut intermédiaire propre (écart 3,5) bat largement un saut difficile mal réceptionné (5,0 − 3,5 = 1,5)'
    },
    tf10: {
      badge: 'Réception du 360°',
      prompt: 'Lors d\'un Saut 360° (4,5 pts) au minitramp, quel est le meilleur réflexe pour contrôler ta réception et éviter un déséquilibre (−1) ?',
      options: ['Regard horizontal au tapis & bras ouverts', 'Fermer les yeux jusqu\'au contact des pieds', 'Regarder tout droit vers le plafond du gymnase', 'Coller le menton bien serré sur les genoux'],
      tip: 'Garder les yeux à l\'horizontale pour repérer le tapis et ouvrir les bras freine la rotation pour piler la réception sans perdre −1 !',
      takeaway: 'repérer le tapis avec le regard horizontal et ouvrir les bras aide à piler un saut 360° sans déséquilibre'
    },
    tf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le barème et les déductions CDL au Minitramp est FAUSSE ?',
      options: ['Un déséquilibre (Stumble) retire −3,5 points', 'Une chute (Fall) retire −2 points', 'Une exécution peu soignée (Messy) retire −1 point', 'Atterrir sur les fesses retire −3,5 points'],
      tip: 'Un déséquilibre retire −1 point (comme une forme peu soignée) — c\'est atterrir sur les fesses qui coûte −3,5 points !',
      takeaway: 'un déséquilibre coûte −1 point au minitramp, tandis qu\'atterrir sur les fesses coûte −3,5 points'
    },
    tf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'appel au minitramp est FAUSSE ?',
      options: ['Sauter sur le cadre métallique pour plus de rebond', 'Frapper le centre de la toile sur deux pieds', 'Faire un élan rapide et un saut haut sur un pied', 'Lancer les bras vers le haut pour maximiser la hauteur'],
      tip: 'Ne saute jamais sur le cadre métallique ou les ressorts — prends toujours ton rebond au centre de la toile !',
      takeaway: 'il faut toujours rebondir au centre de la toile du minitramp et jamais sur le cadre métallique'
    },
    rg01: {
      badge: 'Score Total (/30)',
      prompt: 'En gymnastique au Collège du Léman, ton évaluation totale est sur 30 points en TROIS parties. Lesquelles ?',
      options: ['Minitramp (/5) + Imposé (/10) + Libre (/15)', 'Sprint 60 m (/10) + Planche (/10) + Beep Test (/10)', 'Un seul ATR noté sur 30 points', 'Trois roulades avant identiques (/10 chacune)'],
      tip: 'Minitramp (/5) + Enchaînement Imposé (/10) + Enchaînement Libre (/15) = 30 points au total !',
      takeaway: 'l\'évaluation CDL de gymnastique est sur 30 points : Minitramp (/5), Imposé (/10) et Libre (/15)'
    },
    rg02: {
      badge: 'Gala de Fin de Cycle',
      prompt: 'Qui est invité à se produire au GALA de gymnastique du CDL en fin de cycle, et qui juge les prestations ?',
      options: ['Les meilleurs élèves ; jugés par profs & anciens champions', 'Uniquement les professeurs ; sans aucun jury', 'Uniquement les 12e ; jugés au chronomètre', 'En secret sans aucun public'],
      tip: 'Les meilleurs gymnastes présentent leur enchaînement au Gala de fin de cycle devant un jury composé de professeurs et d\'anciens champions !',
      takeaway: 'le Gala de fin de cycle met à l\'honneur les meilleurs gymnastes devant un jury de profs et d\'anciens champions'
    },
    rg03: {
      badge: 'Longueur du Libre',
      prompt: 'Pour concevoir ton ENCHAÎNEMENT LIBRE sur un banc et une rangée de tapis (ou piste gonflable/airtrack), combien d\'éléments doit-il contenir ?',
      options: ['Minimum 8, maximum 14 éléments', 'Seulement 2 éléments au total', 'Exactement 50 éléments', 'Zéro élément — rester immobile'],
      tip: 'Ton enchaînement libre doit comporter au moins 8 éléments et au maximum 14 — de quoi montrer fluidité, créativité et maîtrise !',
      takeaway: 'un enchaînement libre CDL en gymnastique comprend un minimum de 8 et un maximum de 14 éléments'
    },
    rg04: {
      badge: 'Réflexe Rapide',
      prompt: 'La gymnastique est-elle un sport SUBJECTIF (noté par des juges selon la qualité) ou un sport OBJECTIF (comme un sprint de 60 m mesuré au chrono) ?',
      options: ['Subjectif — noté par des juges', 'Objectif — chrono uniquement'],
      tip: 'La gymnastique est un sport subjectif et esthétique : les juges évaluent la forme, la difficulté, la fluidité et la créativité selon une grille !',
      takeaway: 'la gymnastique est un sport subjectif où des juges évaluent l\'exécution, la difficulté, la fluidité et la créativité'
    },
    rg05: {
      badge: 'Choisis Deux',
      prompt: 'Selon le guide des juges du CDL, sélectionne DEUX erreurs fréquentes qui font perdre des points dans l\'ENCHAÎNEMENT IMPOSÉ.',
      options: ['Jambes fléchies & aller trop vite', 'Ne pas terminer chaque élément proprement', 'Sourire & soigner le salut final', 'Tendre les pointes & tenir les équilibres'],
      tip: 'Les juges retirent des points pour les jambes fléchies, la précipitation et les éléments non terminés proprement !',
      takeaway: 'les juges retirent des points sur l\'imposé pour les jambes fléchies, la précipitation et les éléments inachevés'
    },
    rg06: {
      badge: 'Valeur Ajoutée (7e)',
      prompt: 'Dans l\'enchaînement imposé de 7e (10 éléments), comment fonctionne le barème de « Valeur Ajoutée » ?',
      options: ['/8 sans valeur ajoutée, /9 avec 1, /10 avec 2', 'Tout le monde reçoit 10/10 automatiquement', 'La valeur ajoutée retire 2 points par figure', 'Il faut 10 saltos pour obtenir 5/10'],
      tip: 'Réussir proprement les 10 éléments de base permet d\'atteindre /8 ; 1 variante à Valeur Ajoutée débloque /9, et 2 variantes débloquent /10 !',
      takeaway: 'en 7e, l\'imposé standard est noté sur 8, une valeur ajoutée débloque /9 et deux débloquent /10'
    },
    rg07: {
      badge: 'Ateliers du Gymnase',
      prompt: 'Observe le plan des ateliers. Quels postes numérotés les élèves peuvent-ils utiliser pour leur ENCHAÎNEMENT LIBRE ?',
      options: ['Poste 1 (Banc + Tapis) ou Poste 2', 'Uniquement le Poste 3 (le minitramp)', 'Dehors dans le couloir des vestiaires', 'Le parquet nu sans aucun tapis de sol'],
      tip: 'Les élèves présentent leur Enchaînement Libre soit sur le Banc + rangée de tapis (Poste 1), soit sur la piste gonflable / Airtrack (Poste 2) !',
      takeaway: 'l\'enchaînement libre se réalise sur le banc avec tapis ou sur la piste gonflable (airtrack)'
    },
    rg08: {
      badge: 'Imposé de 6e',
      prompt: 'Combien d\'éléments imposés composent l\'enchaînement de 6e (de l\'Arabesque jusqu\'à la Roue) ?',
      options: ['8 éléments', '3 éléments', '20 éléments', '15 éléments'],
      tip: 'L\'imposé de 6e compte 8 éléments enchaînés : 1. Arabesque, 2. Roulade arrière à genoux, 3. Saut à genoux, 4. Saut 180°, 5. Roulade avant, 6. Bougie, 7. Roulade circulaire, 8. Roue !',
      takeaway: 'l\'enchaînement imposé de 6e comprend 8 éléments liés de l\'arabesque jusqu\'à la roue'
    },
    rg09: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX variantes à « Valeur Ajoutée » de l\'enchaînement imposé de 7e.',
      options: ['Roue à une main', 'Équerre (au lieu de la Planche inversée)', 'Marcher lentement jusqu\'au banc', 'S\'arrêter pour refaire ses lacets'],
      tip: 'Les variantes de 7e incluent le saut groupé 180°, la roulade arrière jambes tendues/ATR, la roulade plongée, la roue à une main et l\'Équerre !',
      takeaway: 'la roue à une main et l\'équerre sont des variantes à valeur ajoutée en 7e permettant de viser 9/10 ou 10/10'
    },
    rg10: {
      badge: 'Très Hautes Notes',
      prompt: 'Sur l\'Enchaînement Libre noté sur 15 points, que recherchent les juges pour attribuer les TOUTES MEILLEURES notes ?',
      options: ['Créativité, fluidité & figures avancées (souplesses/flips/saltos)', 'Répéter quatre roulades avant simples sur un tapis en ligne droite', 'Bâcler chaque équilibre en cinq secondes avec les genoux fléchis', 'Copier quatorze fois le même saut simple sans aucune liaison'],
      tip: 'Les juges récompensent la créativité, les liaisons fluides, la tenue soignée et les éléments avancés (souplesses, flips ou saltos) pour les meilleures notes !',
      takeaway: 'les meilleures notes sur 15 au libre récompensent créativité, fluidité et éléments avancés comme les souplesses ou flips'
    },
    rg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le programme de gymnastique au Collège du Léman est FAUSSE ?',
      options: ['Les 6e utilisent le tremplin et le plinth (box)', 'Les 6e et 7e font Minitramp + Imposé + Libre', 'Les 8e font désormais un bloc dédié d\'Acrosport', 'L\'enchaînement libre compte entre 8 et 14 éléments'],
      tip: 'Le tremplin et le plinth suédois ne sont PAS au programme de 6e — et les 8e réalisent désormais un bloc complet d\'Acrosport !',
      takeaway: 'les 6e n\'utilisent pas le tremplin et le plinth, et les 8e suivent désormais un module dédié d\'Acrosport'
    },
    rg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle habitude ferait BAISSER ta note devant les juges du Gala ?',
      options: ['Se précipiter d\'une figure à l\'autre sans finir', 'Tenir les équilibres nettement jambes tendues', 'Saluer et commencer/finir avec assurance', 'Relier banc, tapis et sauts avec fluidité'],
      tip: 'Se précipiter sans marquer la fin de chaque figure fait perdre beaucoup de points d\'exécution — marque bien chaque arrêt et ton final !',
      takeaway: 'se précipiter sans terminer proprement chaque figure fait perdre des points d\'exécution devant les juges'
    },
    se01: {
      badge: 'Sécurité Roulade',
      prompt: 'Où doit être placé ton MENTON pendant une Roulade Avant pour protéger complètement ta nuque ?',
      options: ['Rentré serré sur la poitrine (haut du dos)', 'Relevé en regardant tout droit le plafond', 'Tourné sur le côté vers ton camarade', 'Appuyé à plat directement dans le tapis'],
      tip: 'Rentre le menton sur la poitrine afin de rouler en douceur sur le haut du dos arrondi et les épaules — jamais sur le sommet du crâne !',
      takeaway: 'rentrer le menton sur la poitrine en roulade avant protège la nuque en roulant sur le haut du dos'
    },
    se02: {
      badge: 'Zone de Réception',
      prompt: 'Avant de lancer ta course d\'élan vers le minitramp (Poste 3), quelle vérification de sécurité est OBLIGATOIRE ?',
      options: ['Vérifier que le tapis est libre & le prof prêt', 'Courir tout de suite pendant qu\'un élève se relève', 'Reculer le tapis de réception de 3 mètres', 'Courir pieds nus par-dessus des gourdes'],
      tip: 'Ne pars jamais tant que le gymnaste précédent n\'a pas complètement quitté le tapis et que l\'enseignant ne t\'a pas donné le feu vert !',
      takeaway: 'il faut toujours vérifier que le tapis est libre et l\'enseignant prêt avant de courir vers le minitramp'
    },
    se03: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité personnelle avant de commencer un cours de gymnastique.',
      options: ['Retirer montres, bagues & bijoux', 'Attacher les cheveux longs & enlever chaussures/chaussettes si demandé', 'Garder clés et téléphone dans les poches', 'Mâcher du chewing-gum pendant les roulades'],
      tip: 'Retirer les bijoux, attacher les cheveux longs et travailler pieds nus ou en chaussons antidérapants protège tout le monde !',
      takeaway: 'retirer les bijoux et attacher les cheveux longs sont des règles essentielles de sécurité en gymnastique'
    },
    se04: {
      badge: 'Réflexe Rapide',
      prompt: 'Si deux tapis glissent et laissent apparaître un espace de sol dur entre eux, dois-tu les recoller avant de rouler ?',
      options: ['Oui — fermer tout espace d\'abord', 'Non — rouler par-dessus l\'espace'],
      tip: 'Les espaces entre tapis sont une cause fréquente de blessures aux orteils et genoux — recolle toujours les tapis avant de pratiquer !',
      takeaway: 'il faut toujours recoller les tapis pour éliminer les espaces durs avant de rouler ou sauter'
    },
    se05: {
      badge: 'Roulade Arrière',
      prompt: 'Où dois-tu placer tes MAINS pendant une Roulade Arrière pour protéger ta nuque et pousser efficacement ?',
      options: ['À plat près des oreilles, doigts aux épaules', 'Croisées serrées sur le bas du ventre', 'Tendues tout droit sur les côtés', 'Accrochées solidement à tes deux chevilles'],
      tip: 'Poser les paumes à plat au sol près des oreilles (doigts vers les épaules) permet de soulager la nuque et de repousser proprement vers les genoux ou les pieds !',
      takeaway: 'poser les paumes à plat près des oreilles en roulade arrière protège la nuque et aide la poussée'
    },
    se06: {
      badge: 'Coaching entre Pairs',
      prompt: 'Quand tu coaches un partenaire en gymnastique avec notre routine « See, Think, Wonder » (Voir, Penser, S\'interroger), que dois-tu faire EN PREMIER ?',
      options: ['Décrire ce que tu VOIS avant de juger', 'Deviner ses erreurs sans même le regarder', 'Imaginer la musique à passer au Gala', 'Lui dire d\'emblée que c\'est raté'],
      tip: '« See, Think, Wonder » t\'entraîne à observer d\'abord des faits précis (« Je vois tes genoux plier à la réception »), réfléchir à la cause, puis proposer un essai !',
      takeaway: 'en coaching entre pairs, « See, Think, Wonder » commence par observer la technique avant d\'interpréter ou corriger'
    },
    se07: {
      badge: 'Métacognition',
      prompt: 'Quelle routine de pensée (métacognition) du CDL t\'aide à passer de la description de ta figure à un plan d\'action concret pour la suite ?',
      options: ['What? So What? Now What?', 'Headlines', 'Circle of Viewpoints', 'What They Said'],
      tip: '« What? So What? Now What? » fait évoluer ta réflexion : décrire ce qui s\'est passé (What?), comprendre pourquoi cela compte (So What?) et décider la prochaine étape (Now What?) !',
      takeaway: 'la routine de pensée « What? So What? Now What? » transforme l\'observation en prochaine étape d\'entraînement'
    },
    se08: {
      badge: 'Sécurité sur Banc',
      prompt: 'Pourquoi porter des chaussettes glissantes sur un banc de gymnastique en bois est-il dangereux ?',
      options: ['Faible frottement qui fait glisser les pieds', 'Les chaussettes rendent le banc trop lourd', 'Les chaussettes collent beaucoup trop fort', 'Les chaussettes font sauter trop haut'],
      tip: 'Les chaussettes glissent sur le bois verni — travaille pieds nus ou en chaussons de gym antidérapants pour garder le contrôle !',
      takeaway: 'les chaussettes glissantes réduisent l\'adhérence sur le bois ; pieds nus ou chaussons gardent l\'équilibre sûr'
    },
    se09: {
      badge: 'Surveillance Minitramp',
      prompt: 'Quand est-il autorisé et sûr d\'utiliser le Minitramp (Poste 3) ou de tenter un Salto / une Roulade plongée en cours d\'EPS ?',
      options: ['Uniquement sous surveillance directe du prof', 'Dès que tu arrives en avance avant le prof', 'Quand le prof aide une autre classe au loin', 'Sur le parquet nu sans tapis de réception'],
      tip: 'Le poste du minitramp exige TOUJOURS la surveillance directe d\'un enseignant — ne saute jamais sans supervision !',
      takeaway: 'le minitramp ne s\'utilise que sous surveillance directe d\'un enseignant avec les tapis en place'
    },
    se10: {
      badge: 'Chute Contrôlée',
      prompt: 'Si tu bascules trop loin vers l\'avant pendant un ATR (équilibre sur les mains), quelle est la manière la PLUS SÛRE de redescendre ?',
      options: ['Rentrer la tête et rouler, ou sortir en roue', 'T\'effondrer tout droit sur les coudes tendus', 'Cambrer la nuque tout droit vers le sol', 'Fermer les yeux et rester complètement raide'],
      tip: 'Rentrer le menton pour faire une roulade avant — ou pivoter une main pour sortir en roue sur les pieds — protège poignets, coudes et nuque !',
      takeaway: 'en cas de déséquilibre en ATR, rentre le menton pour rouler en avant ou sors proprement en roue sur les pieds'
    },
    se11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle règle de sécurité du matériel est FAUSSE ?',
      options: ['Un élève peut traîner seul un banc lourd', 'Porter tapis et bancs à plusieurs, dos droit', 'Coller les tapis sans espace de sol dur', 'Libérer le gros tapis avant le sauteur suivant'],
      tip: 'Les bancs en bois et gros tapis doivent TOUJOURS être soulevés et portés à plusieurs — jamais traînés seul !',
      takeaway: 'les bancs et gros tapis doivent toujours être portés en équipe, jamais traînés seul'
    },
    se12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel comportement du public au Gala est INCORRECT ?',
      options: ['Crier ou traverser les tapis pendant un passage', 'Rester calme et attentif pendant un passage', 'Applaudir chaleureusement à la fin de la routine', 'Respecter les notes et retours des juges'],
      tip: 'Comme aux Jeux Olympiques, le public du Gala reste silencieux et immobile pendant la routine pour aider la concentration, puis applaudit fort à la fin !',
      takeaway: 'au Gala, on reste calme pendant le passage pour respecter la concentration, puis on applaudit chaleureusement'
    },
    lh01: {
      badge: 'Science de l\'Équilibre',
      prompt: 'Observe les 3 silhouettes d\'équilibre. Lequel est le PLUS FACILE à tenir grâce à sa base d\'appui LARGE et son centre de gravité BAS (Sciences) ?',
      options: ['Équilibre 1 (base basse et large)', 'Équilibre 3 (ATR haut et étroit)', 'Équilibre 2 (arabesque sur un pied)', 'Les trois sont aussi faciles'],
      tip: 'En physique, une base d\'appui plus large et un centre de gravité plus bas augmentent fortement la stabilité !',
      takeaway: 'une base d\'appui plus large et un centre de gravité plus bas augmentent la stabilité en gymnastique'
    },
    lh02: {
      badge: 'Calcul de Score',
      prompt: 'Au minitramp, tu réussis un Saut Carpé (4,0 pts) proprement, avec juste un petit déséquilibre à la réception (−1,0). Quel est ton score final (Maths) ?',
      options: ['3,0 points', '5,0 points', '2,5 points', '4,0 points'],
      tip: '4,0 (tarif du Carpé) − 1,0 (déduction déséquilibre) = 3,0 points !',
      takeaway: 'le score au minitramp utilise les maths : valeur de départ moins les déductions d\'exécution ou de réception'
    },
    lh03: {
      badge: 'Histoire Olympique',
      prompt: 'Aux JO de Montréal en 1976, la gymnaste roumaine de 14 ans Nadia Comăneci a stupéfié le monde en décrochant le tout premier :',
      options: ['10,0 parfait olympique', 'Triple salto arrière au sol', 'Titre olympique au minitramp', 'Libre de 14 éléments'],
      tip: 'Le tableau d\'affichage olympique n\'était même pas prévu pour 10,00 — il a affiché « 1.00 » quand Nadia Comăneci a atteint la perfection aux barres asymétriques !',
      takeaway: 'Nadia Comăneci a obtenu le tout premier 10,0 parfait de l\'histoire olympique aux JO de Montréal 1976'
    },
    lh04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le mot « GYMNASTIQUE » vient-il du grec ancien « gymnos » (s\'entraîner en tenue légère au gymnase) ?',
      options: ['Oui — de la Grèce antique', 'Non — inventé en 1995'],
      tip: 'Les Grecs anciens pratiquaient déjà la gymnastique au gymnase il y a plus de 2 000 ans pour développer agilité, force et maîtrise corporelle !',
      takeaway: 'le mot gymnastique vient du grec ancien « gymnos », hérité de l\'entraînement physique en Grèce antique'
    },
    lh05: {
      badge: 'Physique du Vol',
      prompt: 'Pourquoi ramener les genoux en GROUPÉ SERRÉ fait-il tourner un salto BEAUCOUP plus vite dans les airs (Physique) ?',
      options: ['Rapprocher la masse de l\'axe accélère la rotation', 'Cela coupe la gravité pendant 2 secondes', 'Le groupé augmente l\'air pour te pousser', 'Cela rend ton corps plus léger'],
      tip: 'Conservation du moment cinétique ! Comme un patineur qui serre les bras contre lui, un groupé compact fait grimper la vitesse de rotation !',
      takeaway: 'se grouper serré rapproche la masse de l\'axe de rotation et accélère fortement la vitesse d\'un salto'
    },
    lh06: {
      badge: 'Star Suisse',
      prompt: 'Quelle grande gymnaste suisse a remporté le bronze olympique au Saut de cheval à Rio 2016 et plusieurs titres européens ?',
      options: ['Giulia Steingruber', 'Roger Federer', 'Lara Gut-Behrami', 'Mujinga Kambundji'],
      tip: 'Giulia Steingruber est la gymnaste artistique suisse la plus titrée, médaillée de bronze olympique au saut en 2016 et multiple championne d\'Europe !',
      takeaway: 'la gymnaste suisse Giulia Steingruber a gagné le bronze olympique au saut à Rio 2016 et plusieurs titres européens'
    },
    lh07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités du Panthers Fitness Challenge qui soutiennent directement tes équilibres et tes sauts au minitramp.',
      options: ['Souplesse (Sit & Reach) & Gainage (Planche)', 'Équilibre (Slackline) & Puissance (Saut en longueur)', 'Uniquement l\'allure du 1500 m', 'Force de préhension pour une crosse de hockey'],
      tip: 'La souplesse ouvre tes arabesques et souplesses, l\'endurance isométrique de la Planche renforce le gainage des appuis, et la puissance des jambes propulse tes sauts !',
      takeaway: 'souplesse, endurance isométrique (gainage), équilibre et puissance du Panthers Challenge renforcent la gymnastique'
    },
    lh08: {
      badge: 'Énergie des Ressorts',
      prompt: 'Quand tu pousses dans la toile du minitramp, quel type d\'énergie les ressorts tendus stockent-ils avant de te propulser (Sciences) ?',
      options: ['Énergie potentielle élastique', 'Énergie sonore vibratoire', 'Énergie magnétique permanente', 'Énergie lumineuse solaire'],
      tip: 'Ton énergie cinétique vers le bas étire les ressorts (énergie potentielle élastique), qui restituent ensuite cette énergie pour te propulser en l\'air !',
      takeaway: 'un minitramp stocke de l\'énergie potentielle élastique dans ses ressorts étirés avant de te propulser'
    },
    lh09: {
      badge: 'Score Total (Maths)',
      prompt: 'En 7e, un gymnaste obtient 4,0 au Minitramp, 9,0 à l\'Imposé (1 Valeur Ajoutée) et 13,5 au Libre. Quel est son total sur 30 (Maths) ?',
      options: ['26,5 / 30', '24,5 / 30', '28,0 / 30', '25,5 / 30'],
      tip: '4,0 + 9,0 + 13,5 = 26,5 sur 30 — un très beau score en lice pour le Gala !',
      takeaway: 'additionner Minitramp (4,0) + Imposé (9,0) + Libre (13,5) donne un total de 26,5 / 30'
    },
    lh10: {
      badge: 'Notation Moderne',
      prompt: 'En 2006, la gymnastique olympique a remplacé le plafond de 10,0 par une note ouverte en DEUX parties (comme pour Simone Biles). Lesquelles ?',
      options: ['Difficulté (note D) + Exécution (note E)', 'Taille du gymnaste + Poids total du corps', 'Vitesse d\'élan + Fréquence cardiaque au repos', 'Applaudissements du public + Volume musical'],
      tip: 'Comme notre barème CDL au minitramp (tarif + déductions), la gymnastique olympique additionne Difficulté (note D) et Exécution (note E) !',
      takeaway: 'la gymnastique olympique moderne additionne une note de Difficulté (D) et une note d\'Exécution (E)'
    },
    lh11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien entre Sciences et Gymnastique est FAUX ?',
      options: ['Ouvrir grand le corps fait tourner un salto plus vite', 'Une base d\'appui large augmente la stabilité', 'Les ressorts du minitramp stockent de l\'énergie élastique', 'Fléchir les genoux à la réception réduit l\'impact'],
      tip: 'Ouvrir le corps RALENTIT la rotation d\'un salto pour préparer la réception sur les pieds — c\'est se grouper serré qui accélère !',
      takeaway: 'ouvrir le corps ralentit la rotation pour contrôler la réception, alors que se grouper serré l\'accélère'
    },
    lh12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'histoire de la gymnastique est FAUSSE ?',
      options: ['La gymnastique est entrée aux JO seulement en 2016', 'Nadia Comăneci a obtenu le premier 10 parfait en 1976', 'Simone Biles a 5 éléments nommés d\'après elle', 'Giulia Steingruber a gagné le bronze olympique pour la Suisse'],
      tip: 'La gymnastique est l\'un des sports fondateurs des Jeux modernes — elle est présente à TOUS les JO d\'été depuis Athènes 1896 !',
      takeaway: 'la gymnastique fait partie de tous les Jeux Olympiques modernes d\'été depuis Athènes 1896'
    }
  }
};
