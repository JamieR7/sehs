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
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en gymnastique ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Gymnastique →',
    refCalloutSub: "L'essentiel des 5 axes (éléments, tarifs RISE, jugement, sécurité et sciences) avant de commencer.",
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
    diaryHeader: "🤸 Gymnastique — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La base d'appui et le centre de gravité se relient aux Sciences, les ressorts du minitrampoline à la Physique, et le gainage au Panthers Fitness Challenge...",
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
    skills_shapes: '1. Éléments, Formes & Équilibres (12)',
    trampette_flight: '2. Minitrampoline & Envol (12)',
    routines_gala: '3. Enchaînements, Jugement & Gala (12)',
    safety_equipment: '4. Sécurité, Matériel & Coaching (12)',
    links_history: '5. Sciences & Monde de la Gym (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Détective Pointes & Tension', prompt: "Observe les tapis pendant 20 secondes : repère UN gymnaste qui tient un équilibre avec les jambes tendues et les pointes étirées !" },
    { emoji: '🎯', title: 'Juge de Réception', prompt: "Observe l'atelier minitrampoline pendant 20 secondes : évalue si chaque réception est pilée, trébuchée (−1) ou chutée (−2) !" },
    { emoji: '🧠', title: 'Observateur de Fluidité', prompt: "Regarde un camarade sur le banc ou l'Airtrack : remarque comment il termine proprement un élément avant d'enchaîner le suivant." },
    { emoji: '✨', title: 'Pause Posture & DNA', prompt: "Tiens-toi droit sur le banc et termine ces deux phrases dans ta tête : « Au prochain cours, je veillerai à... » et « Je veillerai à éviter... »" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Skills, Shapes & Classic Moves -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🤸</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Maîtrise &amp; Ligne</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Éléments, Formes &amp; Équilibres</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎯 Groupé • Écart • Carpé</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">⚖️ Arabesque • Bougie • ATR</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🔄 Roulades • Roue • Ronde • Souplesses</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Exécution :</strong> Jambes tendues, pointes de pieds étirées, tronc gainé et début/fin maîtrisés sur chaque élément.</li>
        <li>• <strong>Roue vs Ronde :</strong> Roue = <em>Main–Main–Pied–Pied</em> ; la Ronde (Round-Off) serre les jambes à la verticale pour atterrir <strong>pieds joints</strong> face au départ.</li>
        <li>• <strong>Éléments avancés :</strong> Souplesses avant/arrière par ATR écart et pont (pied après pied) ; Équerre (Half Lever) jambes tendues hors du sol sur les mains.</li>
      </ul>
    </div>

    <!-- 2. Trampette & Flight -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🚀</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Barème RISE Minitramp (/5)</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Minitrampoline &amp; Envol</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">Tuck : 3 • Straddle : 3,5 • Pike : 4</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">Saut 360 / Roulade plongée : 4,5 • Salto : 5</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Impulsion &amp; Réception :</strong> Sursaut bas, impulsion <strong>à deux pieds joints</strong> au centre de la toile, bras vers le haut ; réception « pilée » sur deux pieds, <strong>genoux fléchis</strong> et bras devant.</li>
        <li>• <strong>Pénalités RISE :</strong> <strong>Atterrir sur les fesses (−3,5)</strong>, <strong>Tomber (−2)</strong>, <strong>Trébucher (−1)</strong>, <strong>Désordonné (−1)</strong>. Un Straddle propre (3,5) bat un Salto raté (5 − 3,5 = 1,5) !</li>
      </ul>
    </div>

    <!-- 3. Routines, Judging & The Gala -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🏆</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Notation (/30) &amp; Gala</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Enchaînements, Jugement &amp; Gala</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Total sur 30 :</strong> Minitramp (<strong>/5</strong>) + Imposé (<strong>/10</strong>) + Libre (<strong>/15</strong>). La gymnastique est un sport <strong>subjectif</strong> noté par des juges.</li>
        <li>• <strong>Imposés :</strong> Niveau 6 = <strong>8 éléments</strong> (Arabesque → Roue). Niveau 7 = <strong>10 éléments</strong> (<strong>/8</strong> base, <strong>/9</strong> avec 1 variante à valeur ajoutée, <strong>/10</strong> avec 2). Points retirés pour jambes pliées, vitesse excessive et mouvements non terminés.</li>
        <li>• <strong>Libre &amp; Gala :</strong> <strong>8 à 14 éléments</strong> sur Banc + Tapis ou Airtrack. Les meilleurs gymnastes passent au <strong>Gala de fin de cycle</strong> jugé par les professeurs et d'anciens champions !</li>
      </ul>
    </div>

    <!-- 4. Safety, Equipment & Peer Coaching -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🛡️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Pratique Sûre &amp; DNA</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sécurité, Matériel &amp; Coaching</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Nuque &amp; Sorties :</strong> Menton collé à la poitrine en roulade avant ; mains à plat près des oreilles en roulade arrière ; sortir en quart de tour sur les pieds en cas de déséquilibre à l'ATR.</li>
        <li>• <strong>Matériel :</strong> Recoller tous les tapis, porter bancs et tapis à plusieurs, éviter les chaussettes glissantes sur les bancs, et <strong>ne jamais utiliser le minitrampoline sans la surveillance directe d'un professeur</strong> ni tapis libre.</li>
        <li>• <strong>DNA CDL &amp; Binômes :</strong> Utiliser <em>« Je veillerai à... »</em> / <em>« Je veillerai à éviter... »</em> et donner un retour verbal précis et bienveillant.</li>
      </ul>
    </div>

    <!-- 5. Science Links & Gymnastics World -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Sciences &amp; Champions</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sciences &amp; Monde de la Gymnastique</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Sciences &amp; Maths :</strong> Base large + centre de gravité bas = stabilité ; ressorts = <strong>énergie potentielle élastique</strong> ; groupé serré = rotation plus rapide ; tarif − pénalités = note finale.</li>
        <li>• <strong>Histoire &amp; Icônes :</strong> Origines en Grèce antique (<em>gymnos</em>), sport olympique depuis <strong>1896</strong>, <strong>Nadia Comăneci</strong> (10 parfait en 1976), système moderne <strong>note D + note E</strong> (2006), <strong>Simone Biles</strong> et la star suisse <strong>Giulia Steingruber</strong> (bronze olympique au saut en 2016).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    ss01: {
      badge: 'Formes du Corps',
      prompt: 'Observe le schéma des 3 sauts. Quelle forme numérotée représente le saut GROUPÉ / TUCK (genoux ramenés près de la poitrine) ?',
      options: ['Forme 1', 'Forme 2', 'Forme 3', 'Aucune forme'],
      tip: 'La forme 1 est le saut groupé (Tuck), la 2 est le saut écart (Straddle) et la 3 est le saut carpé (Pike) !',
      takeaway: 'dans un saut groupé (Tuck), les genoux sont ramenés près de la poitrine'
    },
    ss02: {
      badge: 'Formes du Corps',
      prompt: 'Observe le schéma des 3 sauts. Quelle forme numérotée représente le saut CARPÉ / PIKE (jambes tendues et serrées devant soi) ?',
      options: ['Forme 3', 'Forme 1', 'Forme 2', 'Les trois formes'],
      tip: 'La forme 3 est le saut carpé (Pike) — garde les jambes tendues et serrées vers les pointes de pieds !',
      takeaway: 'dans un saut carpé (Pike), les jambes tendues et serrées se lèvent devant le corps'
    },
    ss03: {
      badge: 'Équilibres Classiques',
      prompt: 'Observe les 3 silhouettes d\'équilibre. Quel numéro montre une ARABESQUE (en équilibre sur une jambe tendue, l\'autre levée vers l\'arrière) ?',
      options: ['Équilibre 2', 'Équilibre 1', 'Équilibre 3', 'Aucun'],
      tip: 'L\'équilibre 2 est l\'Arabesque — le tout premier élément des enchaînements imposés de 6e et 7e !',
      takeaway: 'l\'arabesque est un équilibre sur une jambe tendue avec l\'autre jambe levée vers l\'arrière'
    },
    ss04: {
      badge: 'Réflexe Rapide',
      prompt: 'Pour montrer une belle exécution gymnique, tes jambes doivent-elles être TENDUES avec les POINTES DE PIEDS étirées, ou pliées et relâchées ?',
      options: ['Jambes tendues & pointes étirées', 'Jambes pliées & pieds relâchés'],
      tip: 'La tonicité corporelle — jambes tendues, pointes étirées et fins de mouvements maîtrisées — améliore tout de suite ta note !',
      takeaway: 'une belle exécution gymnique exige jambes tendues, pointes de pieds étirées et tonicité'
    },
    ss05: {
      badge: 'Formes du Corps',
      prompt: 'Observe le schéma des 3 sauts. Quelle forme numérotée représente le saut ÉCART / STRADDLE (jambes tendues et écartées sur les côtés) ?',
      options: ['Forme 2', 'Forme 1', 'Forme 3', 'Aucune'],
      tip: 'La forme 2 est le saut écart (Straddle) — jambes tendues et largement écartées, bras vers les pointes !',
      takeaway: 'dans un saut écart (Straddle), les jambes tendues sont largement écartées sur les côtés'
    },
    ss06: {
      badge: 'Éléments au Sol',
      prompt: 'Dans l\'enchaînement imposé de Niveau 6, qu\'est-ce que la BOUGIE (Candle) ?',
      options: ['Équilibre sur les épaules, jambes tendues vers le haut', 'Un renversement latéral main-main-pied-pied', 'Un saut à 360 degrés en l\'air', 'Marcher sur les mains dans le gymnase'],
      tip: 'Dans la Bougie, tu es en appui sur le haut des épaules, mains soutenant le bas du dos et jambes tendues vers le plafond !',
      takeaway: 'la bougie est un équilibre sur les épaules avec les hanches montées et les jambes tendues vers le haut'
    },
    ss07: {
      badge: 'Renversements',
      prompt: 'Quel est le bon rythme des appuis au sol lors d\'une ROUE (Cartwheel) fluide et alignée ?',
      options: ['Main – Main – Pied – Pied', 'Deux mains ensemble – Deux pieds ensemble', 'Tête – Genoux – Coudes – Pieds', 'Pied – Tête – Main – Dos'],
      tip: 'Pense « 1-2-3-4 : Main, Main, Pied, Pied » sur une ligne droite avec le bassin passant à la verticale des épaules !',
      takeaway: 'une roue maîtrisée suit le rythme régulier Main – Main – Pied – Pied sur une ligne droite'
    },
    ss08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX ÉQUILIBRES classiques travaillés en gymnastique au Collège.',
      options: ['Arabesque & Bougie', 'Équilibre grenouille & ATR (poirier)', 'Saut 360 & Roulade plongée', 'Sprint 60 m & Criss Cross'],
      tip: 'L\'arabesque, la bougie, la grenouille, l\'appui tendu renversé (ATR) et la planche inversée sont des équilibres classiques !',
      takeaway: 'l\'arabesque, la bougie, la grenouille et l\'ATR sont des équilibres gymniques classiques'
    },
    ss09: {
      badge: 'Éléments Avancés',
      prompt: 'En quoi une RONDE (Round-Off) diffère-t-elle d\'une ROUE classique ?',
      options: ['Les jambes se serrent en haut et on atterrit sur DEUX pieds face au départ', 'On tourne sur les genoux uniquement', 'On ne décolle jamais les mains du tapis', 'C\'est une roulade arrière lente sur les genoux'],
      tip: 'Dans la ronde, les jambes se serrent à la verticale et la réception se fait pieds joints face au départ pour enchaîner !',
      takeaway: 'dans une ronde (Round-Off), les jambes se rassemblent à la verticale pour une réception pieds joints face au départ'
    },
    ss10: {
      badge: 'Souplesses',
      prompt: 'Qu\'est-ce qui fait de la SOUPLESSE AVANT ou ARRIÈRE (Walkover) un élément avancé pour les meilleures notes ?',
      options: ['Passage fluide par un ATR écart et un pont, pied après pied', 'Saut à deux pieds genoux groupés', 'Rouler sur le côté comme un rondin', 'Rester assis en écart sans bouger'],
      tip: 'Les souplesses avant/arrière exigent souplesse d\'épaules et de dos plus gainage pour passer par l\'ATR écart et poser un pied après l\'autre !',
      takeaway: 'les souplesses avant et arrière passent avec fluidité par un ATR écart et un pont, un pied après l\'autre'
    },
    ss11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'ATR / POIRIER (Équilibre 3) est FAUSSE ?',
      options: ['Laisser le dos se creuser et le ventre relâché', 'Repousser le sol bras tendus et épaules ouvertes', 'Gainer les abdos et les fessiers en ligne droite', 'Écarter les doigts sur le tapis pour s\'équilibrer'],
      tip: 'Laisser le dos se creuser (« banane ») fait perdre l\'équilibre — gaine ton tronc et repousse fort le sol !',
      takeaway: 'un bon ATR exige un gainage aligné et une poussée active des bras tendus, sans creuser le dos'
    },
    ss12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association élément-description est INCORRECTE ?',
      options: ['Équerre (Half Lever) — debout sur une seule jambe', 'Planche inversée — hanches levées face au plafond sur mains/talons', 'Roulade circulaire — rouler avec fluidité sur le tapis', 'Saut de banc (Gate Jump) — saut contrôlé par-dessus un banc'],
      tip: 'L\'équerre (Half Lever) maintient les jambes tendues décollées du sol en appui sur les mains — debout sur une jambe, c\'est l\'arabesque !',
      takeaway: 'l\'équerre (Half Lever) maintient les jambes tendues hors du sol sur les mains, contrairement à l\'arabesque'
    },
    tf01: {
      badge: 'Barème Minitramp',
      prompt: 'Sur le tableau RISE Minitramp du CDL, quel saut possède le tarif de départ le plus ÉLEVÉ de 5 points ?',
      options: ['Salto (Somersault)', 'Saut groupé (Tuck)', 'Saut écart (Straddle)', 'Saut carpé (Pike)'],
      tip: 'Le Salto (Somersault) possède le tarif maximal de 5 points sur le tableau Minitramp du CDL !',
      takeaway: 'le salto possède le tarif de départ le plus élevé au minitrampoline (5 points)'
    },
    tf02: {
      badge: 'Impulsion',
      prompt: 'Lors de ta course d\'élan sur le minitrampoline, dois-tu prendre impulsion sur UN pied ou sur LES DEUX PIEDS joints ?',
      options: ['Les DEUX PIEDS joints (sursaut)', 'Un seul pied comme en saut en longueur', 'À genoux sur la toile', 'Sur les talons en premier'],
      tip: 'Effectue un sursaut rasant pour frapper le centre de la toile à DEUX PIEDS joints afin d\'obtenir hauteur et équilibre !',
      takeaway: 'l\'impulsion au minitrampoline se fait à deux pieds joints au centre de la toile après un sursaut'
    },
    tf03: {
      badge: 'Réception Sûre',
      prompt: 'Comment dois-tu atterrir sur le tapis de réception après un saut au minitrampoline pour amortir et éviter les pénalités ?',
      options: ['Deux pieds, genoux fléchis, bras devant (« pilé »)', 'Genoux verrouillés en arrière', 'Se laisser tomber sur les fesses', 'Sur un seul pied en tournant'],
      tip: 'Amortis la réception en fléchissant les genoux (comme des amortisseurs), bras devant, pour « piler » proprement !',
      takeaway: 'une réception pilée absorbe le choc sur deux pieds, genoux fléchis et bras devant'
    },
    tf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Sur le tableau RISE Minitramp, un saut CARPÉ / PIKE (4 pts) vaut-il plus qu\'un saut GROUPÉ / TUCK (3 pts) ?',
      options: ['Oui — Pike (4) > Tuck (3)', 'Non — le Tuck vaut plus'],
      tip: 'Les tarifs montent selon la difficulté : Tuck (3) → Straddle (3,5) → Pike (4) !',
      takeaway: 'au minitrampoline, les tarifs augmentent du Tuck (3) au Straddle (3,5) puis au Pike (4)'
    },
    tf05: {
      badge: 'Pénalités',
      prompt: 'Sur l\'affiche RISE Minitramp du CDL, quelle erreur entraîne la plus GROSSE déduction de −3,5 points ?',
      options: ['Atterrir sur les fesses', 'Trébucher (−1)', 'Désordonné (−1)', 'Tomber (−2)'],
      tip: 'Atterrir sur les fesses coûte −3,5 points ! Ouvre ton corps assez tôt en l\'air pour poser les pieds en premier.',
      takeaway: 'atterrir sur les fesses au minitrampoline entraîne la plus lourde pénalité (−3,5 points)'
    },
    tf06: {
      badge: 'Choisis Deux',
      prompt: 'Sur le tableau RISE Minitramp du CDL, sélectionne les DEUX éléments qui démarrent tous les deux à 4,5 points.',
      options: ['Roulade plongée (Dive roll)', 'Saut 360', 'Saut groupé (Tuck)', 'Saut écart (Straddle)'],
      tip: 'La Roulade plongée et le Saut 360 valent tous deux 4,5 points — juste en dessous du Salto (5) !',
      takeaway: 'la roulade plongée et le saut 360 démarrent tous deux à 4,5 points au minitrampoline'
    },
    tf07: {
      badge: 'Contrôle en Vol',
      prompt: 'Pourquoi dois-tu lancer tes bras VERS LE HAUT au moment où tes pieds poussent sur la toile du minitrampoline ?',
      options: ['Pour gagner de la hauteur et du temps en vol', 'Pour tirer le buste vers les ressorts', 'Pour tomber sur les fesses plus vite', 'Pour empêcher les genoux de fléchir'],
      tip: 'Lancer les bras vers le haut élève ton centre de gravité et t\'offre plus de temps en l\'air pour marquer ta forme !',
      takeaway: 'lancer les bras vers le haut à l\'impulsion augmente la hauteur et le temps disponible pour réaliser la figure'
    },
    tf08: {
      badge: 'Ordre des Tarifs',
      prompt: 'Quelle séquence classe ces quatre sauts au minitrampoline du tarif le PLUS BAS au PLUS ÉLEVÉ ?',
      options: ['Tuck (3) → Straddle (3,5) → Pike (4) → Saut 360 (4,5)', 'Pike (4) → Tuck (3) → Saut 360 (4,5) → Straddle (3,5)', 'Saut 360 (4,5) → Pike (4) → Straddle (3,5) → Tuck (3)', 'Straddle (3,5) → Tuck (3) → Saut 360 (4,5) → Pike (4)'],
      tip: 'Tuck (3) → Straddle (3,5) → Pike (4) → Saut 360 / Roulade plongée (4,5) → Salto (5) !',
      takeaway: 'les tarifs progressent dans l\'ordre : Tuck (3), Straddle (3,5), Pike (4), Saut 360 / Roulade plongée (4,5), Salto (5)'
    },
    tf09: {
      badge: 'Risque Maîtrisé',
      prompt: 'L\'élève A tente un Salto (5,0) mais atterrit sur les fesses (−3,5). L\'élève B réussit un Straddle propre (3,5) sans pénalité. Qui obtient la meilleure note ?',
      options: ['L\'élève B (3,5 contre 1,5)', 'L\'élève A (5,0 contre 3,5)', 'Égalité à 3,5', 'L\'élève A gagne automatiquement'],
      tip: 'La maîtrise bat la prise de risque non contrôlée ! Élève A = 5,0 − 3,5 = 1,5 ; Élève B = 3,5 !',
      takeaway: 'un saut propre à tarif moyen (Straddle 3,5) bat largement un salto mal réceptionné (5,0 − 3,5 = 1,5)'
    },
    tf10: {
      badge: 'Réception en Rotation',
      prompt: 'Lors d\'un Saut 360 (4,5 pts) au minitrampoline, comment repérer ta réception pour éviter de trébucher (−1) ?',
      options: ['Garder la tête droite et repérer le tapis en fin de tour', 'Fermer les yeux jusqu\'au contact', 'Regarder droit vers le plafond', 'Coller le menton aux genoux'],
      tip: 'Garder le regard horizontal et repérer le tapis en fin de rotation permet de piler sans trébucher (−1) !',
      takeaway: 'garder le regard horizontal et repérer le tapis en fin de tour aide à réussir un saut 360 sans trébucher'
    },
    tf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les pénalités Minitramp du CDL est FAUSSE ?',
      options: ['Trébucher enlève −3,5 points', 'Tomber enlève −2 points', 'Une exécution désordonnée enlève −1 point', 'Atterrir sur les fesses enlève −3,5 points'],
      tip: 'Trébucher enlève −1 point (comme Désordonné) — c\'est atterrir sur les fesses qui coûte −3,5 points !',
      takeaway: 'trébucher coûte −1 point au minitrampoline, tandis qu\'atterrir sur les fesses coûte −3,5 points'
    },
    tf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'impulsion au minitrampoline est FAUSSE ?',
      options: ['Pousser sur le cadre métallique pour plus de rebond', 'Frapper le centre de la toile à deux pieds', 'Faire une course d\'élan contrôlée et un sursaut bas', 'Lancer les bras vers le haut pour monter'],
      tip: 'Ne jamais sauter sur le cadre métallique ni les ressorts — toujours prendre impulsion au centre de la toile !',
      takeaway: 'l\'impulsion doit toujours se faire au centre de la toile et jamais sur le cadre métallique'
    },
    rg01: {
      badge: 'Note Totale',
      prompt: 'En gymnastique au Collège du Léman, la note totale est sur 30 points en TROIS parties. Quelles sont-elles ?',
      options: ['Minitramp (/5) + Imposé (/10) + Libre (/15)', 'Sprint 60 m (/10) + Planche (/10) + Beep Test (/10)', 'Un seul ATR sur 30 points', 'Trois roulades avant identiques (/10)'],
      tip: 'Minitrampoline (/5) + Enchaînement imposé (/10) + Enchaînement libre (/15) = 30 points au total !',
      takeaway: 'l\'évaluation de gymnastique est sur 30 points : Minitramp (/5), Imposé (/10) et Libre (/15)'
    },
    rg02: {
      badge: 'Gala de Fin de Cycle',
      prompt: 'Qui est invité à se produire au GALA de gymnastique du CDL en fin de cycle, et qui juge les prestations ?',
      options: ['Les meilleurs élèves ; jugés par les professeurs et d\'anciens champions', 'Seulement les professeurs ; sans juges', 'Seulement les terminales ; au chronomètre', 'En secret sans aucun public'],
      tip: 'Les meilleurs gymnastes présentent leurs enchaînements au Gala devant un jury composé de professeurs et d\'anciens champions !',
      takeaway: 'le Gala de fin de cycle réunit les meilleurs gymnastes jugés par les professeurs et d\'anciens champions'
    },
    rg03: {
      badge: 'Durée du Libre',
      prompt: 'Lorsque tu crées ton ENCHAÎNEMENT LIBRE sur un banc et des tapis (ou piste gonflable/airtrack), combien d\'éléments doit-il contenir ?',
      options: ['Minimum 8, maximum 14 éléments', 'Seulement 2 éléments', 'Exactement 50 éléments', 'Zéro élément — rester immobile'],
      tip: 'Ton enchaînement libre doit comporter au moins 8 éléments et au maximum 14 pour montrer fluidité, créativité et contrôle !',
      takeaway: 'l\'enchaînement libre doit contenir au minimum 8 éléments et au maximum 14 éléments'
    },
    rg04: {
      badge: 'Réflexe Rapide',
      prompt: 'Contrairement à un sprint de 60 m mesuré au chronomètre (objectif), la gymnastique est-elle un sport SUBJECTIF noté par des juges ?',
      options: ['Oui — subjectif (noté par des juges)', 'Non — objectif (chronomètre seul)'],
      tip: 'La gymnastique est un sport esthétique et subjectif : les juges évaluent la forme, la difficulté, la fluidité et la créativité !',
      takeaway: 'la gymnastique est un sport subjectif où des juges évaluent l\'exécution, la difficulté et la créativité'
    },
    rg05: {
      badge: 'Choisis Deux',
      prompt: 'Selon le barème des juges du CDL, sélectionne DEUX erreurs fréquentes qui font perdre des points sur l\'ENCHAÎNEMENT IMPOSÉ.',
      options: ['Jambes pliées & aller trop vite', 'Ne pas finir proprement chaque mouvement', 'Sourire & faire une fin créative', 'Tendre les pointes & tenir les équilibres'],
      tip: 'Les juges enlèvent des points pour les jambes pliées, un rythme trop rapide et des éléments non terminés proprement !',
      takeaway: 'les juges retirent des points pour jambes pliées, vitesse excessive et mouvements non terminés'
    },
    rg06: {
      badge: 'Bonus de Valeur',
      prompt: 'Dans l\'enchaînement imposé de Niveau 7 (10 éléments), comment fonctionne le barème avec « variantes à valeur ajoutée » ?',
      options: ['/8 sans variante, /9 avec 1 variante, /10 avec 2', 'Tout le monde reçoit 10/10 d\'office', 'Les variantes retirent 2 points chacune', 'Il faut 10 saltos pour avoir 5/10'],
      tip: 'L\'enchaînement de base est noté /8 ; 1 variante à valeur ajoutée débloque /9 et 2 variantes débloquent /10 !',
      takeaway: 'en Niveau 7, l\'imposé est noté /8 sans variante, /9 avec 1 variante à valeur ajoutée et /10 avec 2'
    },
    rg07: {
      badge: 'Installation Gymnase',
      prompt: 'Observe le plan des ateliers du gymnase. Quels ateliers numérotés peuvent servir pour l\'ENCHAÎNEMENT LIBRE ?',
      options: ['Atelier 1 (Banc + Tapis) ou Atelier 2 (Airtrack)', 'Uniquement l\'Atelier 3 (Minitramp)', 'Le couloir des vestiaires', 'Aucun tapis n\'est autorisé'],
      tip: 'L\'enchaînement libre se présente soit sur un banc suivi d\'une ligne de tapis (Atelier 1), soit sur la piste gonflable/Airtrack (Atelier 2) !',
      takeaway: 'l\'enchaînement libre se réalise sur un banc et une ligne de tapis ou sur la piste gonflable (Airtrack)'
    },
    rg08: {
      badge: 'Imposé Niveau 6',
      prompt: 'Combien d\'éléments obligatoires composent l\'enchaînement imposé de Niveau 6 (de l\'Arabesque jusqu\'à la Roue) ?',
      options: ['8 éléments', '3 éléments', '20 éléments', '15 éléments'],
      tip: 'Le Niveau 6 compte 8 éléments : Arabesque, Roulade arrière, Saut de genou, Saut 180, Roulade avant, Bougie, Roulade circulaire et Roue !',
      takeaway: 'l\'enchaînement imposé de Niveau 6 comprend 8 éléments liés, de l\'Arabesque à la Roue'
    },
    rg09: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX variantes à « valeur ajoutée » de l\'enchaînement imposé de Niveau 7.',
      options: ['Roue à une main', 'Équerre / Half Lever (au lieu de la planche inversée)', 'Marcher lentement jusqu\'au banc', 'S\'arrêter pour nouer ses lacets'],
      tip: 'Les variantes de Niveau 7 incluent la roue à une main, l\'équerre, la roulade plongée/écart et la roulade arrière jambes tendues/ATR !',
      takeaway: 'la roue à une main et l\'équerre sont des variantes à valeur ajoutée permettant d\'atteindre 9/10 ou 10/10'
    },
    rg10: {
      badge: 'Excellence au Libre',
      prompt: 'Pour obtenir les TOUTES MEILLEURES notes sur les 15 points de l\'enchaînement libre, que recherchent les juges ?',
      options: ['Créativité, fluidité & éléments avancés (souplesses, flips, saltos)', 'Faire seulement 4 roulades avant de suite', 'Tout bâcler en 5 secondes jambes pliées', 'Répéter 14 fois le même mouvement'],
      tip: 'Les juges récompensent la créativité, la fluidité des liaisons, la tenue et les éléments avancés (souplesses, flips, saltos) !',
      takeaway: 'les meilleures notes au libre récompensent la créativité, la fluidité et des éléments avancés comme les souplesses ou flips'
    },
    rg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la gymnastique au Collège du CDL est FAUSSE ?',
      options: ['Les 6e utilisent le tremplin et le caisson suédois', 'Les 6e et 7e font Minitramp + Imposé + Libre', 'Les 8e font désormais un cycle d\'Acrosport', 'L\'enchaînement libre comporte entre 8 et 14 éléments'],
      tip: 'Le tremplin et le caisson ne sont PAS utilisés en Niveau 6 — et les 8e suivent maintenant un cycle d\'Acrosport !',
      takeaway: 'le tremplin et le caisson ne sont pas pour les 6e, et les 8e réalisent désormais un cycle d\'Acrosport'
    },
    rg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle attitude ferait BAISSER ta note devant les juges du Gala ?',
      options: ['Enchaîner trop vite sans terminer les figures', 'Tenir nettement les équilibres jambes tendues', 'Commencer et finir avec assurance', 'Relier avec fluidité banc, tapis et sauts artistiques'],
      tip: 'Aller trop vite sans finir chaque figure fait perdre des points d\'exécution — marque tes arrêts et soigne ta fin !',
      takeaway: 'se précipiter sans terminer chaque figure fait perdre des points d\'exécution devant les juges'
    },
    se01: {
      badge: 'Sécurité Roulade',
      prompt: 'Où doit être placé ton MENTON lors d\'une roulade avant pour protéger complètement ta nuque ?',
      options: ['Collé à la poitrine (rouler sur le haut du dos)', 'Levé vers le plafond', 'Tourné sur le côté vers un camarade', 'Posé à plat sur le tapis'],
      tip: 'Enroule le menton sur la poitrine pour poser le haut du dos et les épaules — jamais le sommet du crâne !',
      takeaway: 'coller le menton à la poitrine lors d\'une roulade avant protège la nuque en roulant sur le haut du dos'
    },
    se02: {
      badge: 'Zone de Réception',
      prompt: 'Avant de lancer ta course d\'élan vers le minitrampoline (Atelier 3), quelle vérification de sécurité est OBLIGATOIRE ?',
      options: ['Vérifier que le tapis est libre et le prof prêt', 'Courir pendant qu\'un camarade se relève encore', 'Éloigner le tapis de réception de 3 mètres', 'Courir entre des gourdes posées au sol'],
      tip: 'Ne pars jamais tant que le gymnaste précédent n\'a pas quitté le tapis et que l\'enseignant n\'a pas donné le feu vert !',
      takeaway: 'il faut toujours vérifier que le tapis de réception est libre et l\'enseignant prêt avant de s\'élancer'
    },
    se03: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité personnelle indispensables avant un cours de gymnastique.',
      options: ['Retirer montres, bagues et bijoux', 'Attacher les cheveux longs et éviter les chaussettes glissantes', 'Garder clés et téléphone dans les poches', 'Mâcher du chewing-gum pendant les roulades'],
      tip: 'Retirer les bijoux, attacher les cheveux longs et éviter de glisser sur les bancs et tapis protège tout le monde !',
      takeaway: 'retirer les bijoux et attacher les cheveux longs sont des règles essentielles de sécurité en gymnastique'
    },
    se04: {
      badge: 'Réflexe Rapide',
      prompt: 'Si deux tapis s\'écartent et laissent apparaître le sol dur entre eux, dois-tu les recoller avant de faire ta roulade ?',
      options: ['Oui — fermer tous les espaces d\'abord', 'Non — rouler directement sur l\'espace'],
      tip: 'Les espaces entre tapis causent entorses et chocs — recolle toujours les tapis avant de pratiquer !',
      takeaway: 'il faut toujours recoller les tapis pour supprimer les espaces avant de rouler ou sauter'
    },
    se05: {
      badge: 'Sécurité Roulade Arrière',
      prompt: 'Où doivent être placées tes MAINS pendant une roulade arrière pour protéger ta nuque et pousser efficacement ?',
      options: ['Paumes à plat près des oreilles, doigts vers les épaules', 'Croisées sur le ventre', 'Tendues sur les côtés', 'Accrochées aux chevilles'],
      tip: 'Les mains à plat près des oreilles (« mains en plateau ») permettent de repousser le sol pour dégager la nuque !',
      takeaway: 'placer les mains à plat près des oreilles en roulade arrière protège la nuque et aide à pousser'
    },
    se06: {
      badge: 'Coaching entre Pairs',
      prompt: 'En cours de gymnastique au CDL, tu travailles souvent en binôme (un exécute, l\'autre observe). Quelle est la MEILLEURE façon de donner un retour ?',
      options: ['Donner 1 point fort précis + 1 conseil clair (ex. « tends les pointes »)', 'Rire et dire « c\'était nul »', 'Ne rien dire et regarder ailleurs', 'Pousser son camarade sans prévenir'],
      tip: 'Un retour verbal précis et bienveillant (« super bras tendus, pense à rentrer le menton plus tôt ») aide vraiment à progresser !',
      takeaway: 'un bon retour entre pairs combine un point fort précis et un conseil technique clair et bienveillant'
    },
    se07: {
      badge: 'Réflexion DNA CDL',
      prompt: 'En cours de gymnastique au CDL, quelles amorces de phrases utilise-t-on pour la routine DNA « Engagé / Committed » ?',
      options: ['« Je veillerai à... » et « Je veillerai à éviter... »', '« J\'abandonne parce que... »', '« J\'ai oublié mes affaires... »', '« Peu importe... »'],
      tip: 'Formuler « Je veillerai à... » et « Je veillerai à éviter... » transforme l\'entraînement en objectifs concrets !',
      takeaway: 'la routine DNA « Committed » utilise « Je veillerai à... » et « Je veillerai à éviter... » pour fixer des objectifs précis'
    },
    se08: {
      badge: 'Sécurité Banc',
      prompt: 'Pourquoi est-il dangereux de travailler en chaussettes glissantes sur un banc suédois en bois ?',
      options: ['Très faible adhérence, risque élevé de glisser', 'Les chaussettes rendent le banc trop lourd', 'Elles créent trop de frottements', 'Elles font sauter trop haut'],
      tip: 'Les chaussettes glissent sur le bois verni — travaille pieds nus ou avec des chaussons antidérapants pour garder l\'équilibre !',
      takeaway: 'les chaussettes réduisent fortement l\'adhérence sur les bancs en bois : pieds nus ou chaussons offrent plus de sécurité'
    },
    se09: {
      badge: 'Encadrement Minitramp',
      prompt: 'Quand est-il autorisé et sûr d\'utiliser le minitrampoline (Atelier 3) ou de tenter un Salto / une Roulade plongée en EPS ?',
      options: ['Uniquement sous la surveillance directe d\'un professeur', 'Dès qu\'on arrive en avance avant le cours', 'Quand le professeur est à l\'autre bout du gymnase', 'Sur le parquet sans tapis de réception'],
      tip: 'L\'atelier minitrampoline exige toujours la surveillance directe d\'un enseignant — ne jamais sauter sans supervision !',
      takeaway: 'le minitrampoline ne doit être utilisé que sous la surveillance directe d\'un enseignant avec tapis de réception'
    },
    se10: {
      badge: 'Sortie Sécurisée',
      prompt: 'Si tu bascules trop loin en tenant un ATR (poirier), quelle est la sortie la plus sûre ?',
      options: ['Sortir en quart de tour (roue) sur les pieds ou enrouler en roulade', 'Tomber coudes bloqués', 'Cambrer la nuque vers le sol', 'Fermer les yeux et se raidir'],
      tip: 'Sortir en quart de tour sur les pieds (comme une roue) ou rentrer le menton pour rouler protège les poignets et le dos !',
      takeaway: 'en cas de déséquilibre à l\'ATR, sortir en quart de tour sur les pieds ou enrouler en roulade évite les blessures'
    },
    se11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle consigne de sécurité sur le matériel est FAUSSE ?',
      options: ['Un élève peut traîner seul un banc en bois lourd', 'Porter tapis et bancs à plusieurs avec le dos droit', 'Vérifier que les tapis sont bien collés sans espace', 'Dégager complètement le tapis avant le sauteur suivant'],
      tip: 'Les bancs et gros tapis doivent TOUJOURS être portés à plusieurs — jamais traînés seul !',
      takeaway: 'les bancs et tapis de réception doivent toujours être portés à plusieurs et non traînés seul'
    },
    se12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel comportement au Gala de gymnastique est INCORRECT ?',
      options: ['Crier ou traverser les tapis pendant un passage', 'Rester calme et attentif pendant la prestation', 'Applaudir chaleureusement à la fin', 'Respecter les notes et retours des juges'],
      tip: 'Comme aux Jeux Olympiques, le public du Gala reste silencieux pendant les passages pour la concentration, puis applaudit fort à la fin !',
      takeaway: 'au Gala, le public reste calme pendant chaque passage pour la concentration, puis applaudit chaleureusement'
    },
    lh01: {
      badge: 'Sciences de l\'Équilibre',
      prompt: 'Observe les 3 silhouettes. Quel équilibre est le PLUS FACILE à tenir grâce à une base d\'appui PLUS LARGE et un centre de gravité PLUS BAS (Sciences) ?',
      options: ['Équilibre 1 (appui bas et large)', 'Équilibre 3 (ATR haut et étroit)', 'Équilibre 2 (arabesque sur une jambe)', 'Les trois sont identiques'],
      tip: 'En physique, plus la base d\'appui est large et plus le centre de gravité est bas, plus l\'équilibre est stable !',
      takeaway: 'une base d\'appui large et un centre de gravité bas augmentent la stabilité des équilibres'
    },
    lh02: {
      badge: 'Calcul de Note (Maths)',
      prompt: 'Au minitrampoline, tu réussis un saut Carpé / Pike (4,0 pts), mais tu trébuches légèrement à la réception (−1,0). Quelle est ta note finale (Maths) ?',
      options: ['3,0 points', '5,0 points', '2,5 points', '4,0 points'],
      tip: '4,0 (tarif Pike) − 1,0 (pénalité trébucher) = 3,0 points !',
      takeaway: 'la note au minitrampoline se calcule en soustrayant les pénalités de réception au tarif de départ'
    },
    lh03: {
      badge: 'Histoire Olympique',
      prompt: 'Aux Jeux Olympiques de Montréal 1976, la gymnaste roumaine Nadia Comăneci (14 ans) est entrée dans l\'histoire en obtenant le tout premier :',
      options: ['10,0 parfait olympique', 'Saut 360 au minitrampoline', 'Tir à 3 points en basketball', 'Record du monde du 1500 m'],
      tip: 'Le tableau d\'affichage n\'était même pas prévu pour 10,00 et a affiché « 1.00 » lorsque Nadia Comăneci a atteint la perfection !',
      takeaway: 'Nadia Comăneci a obtenu le tout premier 10 parfait olympique en gymnastique à Montréal en 1976'
    },
    lh04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le mot « GYMNASTIQUE » vient-il du grec ancien « gymnos » (s\'entraîner en tenue légère au gymnase) ?',
      options: ['Oui — de la Grèce antique', 'Non — inventé en 1995'],
      tip: 'Les Grecs anciens pratiquaient déjà la gymnastique au gymnase pour développer agilité, force et maîtrise du corps !',
      takeaway: 'le mot gymnastique vient de la Grèce antique (gymnos), où l\'on développait force et agilité'
    },
    lh05: {
      badge: 'Physique de la Rotation',
      prompt: 'Pourquoi ramener les genoux en GROUPÉ SERRÉ fait-il tourner un salto BEAUCOUP plus vite en l\'air (Physique) ?',
      options: ['Rapprocher sa masse de l\'axe accélère la rotation', 'Cela coupe la gravité pendant 2 secondes', 'Le groupé augmente la résistance de l\'air', 'Cela réduit le poids du corps'],
      tip: 'Conservation du moment cinétique ! Comme un patineur qui serre les bras, un groupé serré accélère fortement la rotation !',
      takeaway: 'se grouper serré rapproche la masse de l\'axe de rotation et accélère fortement la vitesse du salto'
    },
    lh06: {
      badge: 'Star Suisse',
      prompt: 'Quelle légende suisse de la gymnastique a remporté le bronze olympique au saut de cheval à Rio 2016 et plusieurs titres européens ?',
      options: ['Giulia Steingruber', 'Roger Federer', 'Lara Gut-Behrami', 'Mujinga Kambundji'],
      tip: 'Giulia Steingruber est la gymnaste artistique suisse la plus titrée, médaillée de bronze au saut à Rio 2016 !',
      takeaway: 'la gymnaste suisse Giulia Steingruber a remporté le bronze olympique au saut à Rio 2016'
    },
    lh07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités du Panthers Fitness Challenge qui améliorent directement tes équilibres et tes sauts au minitrampoline.',
      options: ['Souplesse (Sit & Reach) & Gainage (Planche)', 'Équilibre (Slackline) & Puissance (Saut sans élan)', 'Allure du 1500 m uniquement', 'Prise de crosse d\'unihockey'],
      tip: 'La souplesse ouvre l\'arabesque et les souplesses, le gainage stabilise l\'ATR, et la puissance propulse les sauts !',
      takeaway: 'la souplesse, le gainage, l\'équilibre et la puissance du Panthers Challenge renforcent directement la gymnastique'
    },
    lh08: {
      badge: 'Énergie des Ressorts',
      prompt: 'Lorsque tu pousses sur la toile du minitrampoline, quelle forme d\'énergie les ressorts étirés emmagasinent-ils avant de te propulser (Sciences) ?',
      options: ['Énergie potentielle élastique', 'Énergie sonore', 'Énergie magnétique', 'Énergie solaire'],
      tip: 'Ton énergie cinétique étire les ressorts (énergie potentielle élastique), qui restituent cette énergie pour te propulser en l\'air !',
      takeaway: 'le minitrampoline stocke de l\'énergie potentielle élastique dans ses ressorts avant de te propulser'
    },
    lh09: {
      badge: 'Total sur 30 (Maths)',
      prompt: 'Un élève de 7e obtient 4,0 au Minitramp, 9,0 à l\'Imposé (1 variante) et 13,5 au Libre. Quel est son score total sur 30 (Maths) ?',
      options: ['26,5 / 30', '24,5 / 30', '28,0 / 30', '25,5 / 30'],
      tip: '4,0 + 9,0 + 13,5 = 26,5 sur 30 — un excellent score digne du Gala !',
      takeaway: 'additionner Minitramp (4,0) + Imposé (9,0) + Libre (13,5) donne un total de 26,5 / 30'
    },
    lh10: {
      badge: 'Notation Moderne',
      prompt: 'En 2006, la gymnastique olympique a remplacé la note maximale de 10 par un système ouvert en DEUX notes (comme pour Simone Biles). Lesquelles ?',
      options: ['Note de Difficulté (D) + Note d\'Exécution (E)', 'Taille + Poids', 'Vitesse + Fréquence cardiaque', 'Applaudissements + Volume de la musique'],
      tip: 'Comme nos tarifs et pénalités au CDL, la gymnastique olympique additionne la Difficulté (note D) et l\'Exécution (note E) !',
      takeaway: 'la gymnastique olympique moderne combine une note de Difficulté (D) et une note d\'Exécution (E)'
    },
    lh11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien entre Sciences et Gymnastique est FAUX ?',
      options: ['Ouvrir grand le corps fait tourner un salto plus vite', 'Une base d\'appui plus large augmente la stabilité', 'Les ressorts stockent de l\'énergie potentielle élastique', 'Fléchir les genoux amortit la force d\'impact'],
      tip: 'Ouvrir grand le corps RALENTIT la rotation pour préparer la réception sur les pieds — c\'est se grouper serré qui accélère !',
      takeaway: 'ouvrir le corps ralentit la rotation pour atterrir sur les pieds, alors que se grouper accélère la rotation'
    },
    lh12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel fait historique sur la gymnastique est FAUX ?',
      options: ['La gymnastique est entrée aux JO pour la première fois en 2016', 'Nadia Comăneci a obtenu le premier 10 parfait en 1976', 'Simone Biles a 5 éléments officiels portant son nom', 'Giulia Steingruber a gagné le bronze olympique pour la Suisse'],
      tip: 'La gymnastique fait partie des sports olympiques d\'origine — présente à TOUS les JO d\'été depuis Athènes 1896 !',
      takeaway: 'la gymnastique est présente à tous les Jeux Olympiques d\'été depuis Athènes 1896'
    }
  }
};
