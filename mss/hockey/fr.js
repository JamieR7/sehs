// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Floor Hockey (Unihockey) — mss/hockey/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Unihockey',
  reflectionTitle: 'RÉFLEXION UNIHOCKEY',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏒 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en unihockey ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide d\'Unihockey →',
    refCalloutSub: "L'essentiel des 5 axes (crosse, tactique, règles & sécurité, famille du hockey & sciences, racines suisses) avant de commencer.",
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
    diaryHeader: "🏒 Unihockey — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les passes contre les bandes utilisent les angles de réflexion en Maths, et les triangles de passe rejoignent le Football et le Basketball...",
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
    skills: '1. Technique & Prise de Crosse (12)',
    tactics: '2. Tactique & Prise de Décision (12)',
    rules_safety: '3. Règles, Sécurité & Fair-Play (12)',
    links: '4. Liens Scolaires & Famille Hockey (12)',
    history: '5. Racines Suisses & Histoire (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Scout Tête Levée', prompt: 'Observe le match pendant 20 secondes : repère UN joueur qui garde la tête LEVÉE en dribblant pour chercher une passe.' },
    { emoji: '🛡️', title: 'Observation du Sweeper', prompt: 'Concentre-toi sur le SWEEPER d\'une équipe pendant 20 secondes : observe comment il reste bas pour protéger le but et guider ses partenaires.' },
    { emoji: '📐', title: 'Détective de Bandes', prompt: 'Observe les 20 prochaines secondes de jeu : repère un joueur qui utilise un espace libre ou fait rebondir une passe contre les bandes !' },
    { emoji: '🌬️', title: 'Pause Posture & Souffle', prompt: 'Tiens-toi droit sur le banc, relâche les épaules vers l\'arrière et prends 4 grandes respirations lentes pour te recentrer.' }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Skills & Technique -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏒</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Maîtriser la Crosse</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Technique &amp; Prise de Crosse</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🖐️ Mains Espacées</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">↔️ Coup Droit &amp; Revers</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🧲 Amorti Souple</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">👀 Dribble Tête Levée</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Gaucher vs Droitier :</strong> Une <strong>crosse gaucher</strong> place la main gauche en bas (courbe vers la droite, comme ta main gauche) ; une <strong>crosse droitier</strong> place la main droite en bas (courbe vers la gauche, comme ta main droite).</li>
        <li>• <strong>Espacement des Mains :</strong> Main du haut tout en haut du manche pour diriger ; main du bas à mi-hauteur pour la puissance et l'équilibre.</li>
        <li>• <strong>Deux Côtés de la Palette :</strong> Contrairement au hockey sur gazon, tu peux jouer en <strong>coup droit et en revers</strong>.</li>
        <li>• <strong>Amortir &amp; Balayer :</strong> Poignets souples pour contrôler la balle ; <strong>passes poussées</strong> basses et <strong>tirs du poignet/balayés</strong> (jamais au-dessus de la taille).</li>
      </ul>
    </div>

    <!-- 2. Tactics & Decision-Making -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Exploiter le Terrain</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Tactique &amp; Prise de Décision</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🔺 Triangles de Passe</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🧱 Rebond sur Bandes</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🛡️ Côté But &amp; Sweeper</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Écarter &amp; Triangles :</strong> Finis le jeu en « grappe » — démarque-toi palette au sol pour offrir 2 solutions au porteur.</li>
        <li>• <strong>Utiliser les Bandes :</strong> Les bandes gardent la balle en jeu — fais rebondir une passe en diagonale pour contourner un défenseur !</li>
        <li>• <strong>Défense Côté But &amp; Sweeper :</strong> Reste entre l'attaquant et ta cage. Sans gardien en EPS, le <strong>Sweeper</strong> reste bas en dernier rempart.</li>
      </ul>
    </div>

    <!-- 3. Rules, Safety & Fair Play -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🟨</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Bas &amp; Fair-Play</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Règles, Sécurité &amp; Fair-Play</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">👟 Contrôle Pied = OK</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🛡️ Sweeper Dégage au Pied</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">⬇️ Palette Sous Taille</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🚫 Zéro Charge / Slashing</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Règle des Pieds :</strong> Tu <strong>peux</strong> bloquer la balle du pied, mais jamais passer, tirer ni dribbler au pied — <strong>sauf le Sweeper en EPS</strong> qui peut dégager le danger.</li>
        <li>• <strong>Pas de Gardien en EPS :</strong> Évite le partage de casques (en match officiel, les gardiens portent un casque et jouent <em>sans crosse</em>).</li>
        <li>• <strong>Sécurité Crosse :</strong> Palette <strong>sous la taille</strong> ; zéro coup de crosse, croche-pied ni charge. On tape les crosses à la fin !</li>
      </ul>
    </div>

    <!-- 4. Links & Transfer -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Famille Hockey &amp; Sciences</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens Scolaires &amp; Transferts</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🏴󠁧󠁢󠁳󠁣󠁴󠁿 Shinty &amp; 🇮🇪 Hurling</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🤿 Hockey Subaquatique &amp; Monocycle</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🔬 Faible Frottement &amp; 26 Trous</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Cousins du Hockey :</strong> <strong>Shinty</strong> (Écosse, <em>caman</em> en bois), <strong>Hurling</strong> (Irlande, <em>hurley</em> &amp; <em>sliotar</em>), <strong>Hockey Subaquatique / Octopush</strong> (fond de piscine) et <strong>Hockey sur Monocycle</strong> (minuscule base d'appui sur une roue !).</li>
        <li>• <strong>Sciences &amp; Maths :</strong> Sol lisse = <strong>faible frottement</strong> ; <strong>26 trous</strong> réduisent la traînée ; rebonds sur bandes = <strong>angle d'incidence égal à l'angle de réflexion</strong>.</li>
        <li>• <strong>Transfert EPS :</strong> Triangles, espaces et défense côté but se transfèrent au <strong>Football, Basketball &amp; Benchball</strong>.</li>
      </ul>
    </div>

    <!-- 5. History & Place in Society -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Racines Suisses &amp; Monde</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Histoire &amp; Place dans la Société</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🇨🇭 Unihockey Suisse</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🏒 Hockey sur Glace &amp; NHL</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">♿ Sport Inclusif</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Origines 1960–1970 :</strong> L'unihockey/floorball est né en <strong>Suède et en Suisse</strong> comme alternative rapide en salle au hockey sur glace ; le « Big Four » rassemble Suède, Finlande, Tchéquie et Suisse.</li>
        <li>• <strong>Hockey sur Glace Suisse :</strong> Patinoires combles de National League, médailles aux Mondiaux IIHF et stars suisses en NHL (Josi, Hischier, Fiala).</li>
        <li>• <strong>Pour Tous :</strong> Matériel abordable en salle favorisant les équipes mixtes et l'<strong>Unihockey en Fauteuil</strong>.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    sk01: {
      badge: 'Prise de Crosse',
      prompt: 'Observe le schéma de la crosse d\'unihockey. Où doit se placer ta MAIN DU HAUT pour diriger la crosse ?',
      options: ['Zone 1 — tout en haut du manche', 'Zone 2 — à mi-hauteur du manche', 'Zone 3 — directement sur la palette', 'Collée juste contre ta main du bas'],
      tip: 'Ta main du haut se place au sommet du manche (Zone 1) pour orienter la palette, tandis que ta main du bas se place à mi-hauteur (Zone 2).',
      takeaway: 'placer la main du haut tout en haut du manche donne le contrôle de direction'
    },
    sk02: {
      badge: 'Prise de Crosse',
      prompt: 'Observe le schéma de la crosse d\'unihockey. Où doit se placer ta MAIN DU BAS pour la puissance et l\'équilibre ?',
      options: ['Zone 2 — à mi-hauteur du manche', 'Zone 1 — collée à la main du haut', 'Zone 3 — sur la palette en plastique', 'Derrière ton dos en dribblant'],
      tip: 'Espacer les deux mains (haut en Zone 1, bas en Zone 2) donne bien plus de levier pour passer et tirer !',
      takeaway: 'placer la main du bas à mi-hauteur du manche apporte puissance et équilibre'
    },
    sk03: {
      badge: 'Réflexe Rapide',
      prompt: 'En Unihockey (Floor Hockey suisse), peux-tu jouer avec les DEUX côtés de la palette (coup droit et revers) ?',
      options: ['Oui — les deux côtés', 'Non — face plate seulement'],
      tip: 'Contrairement au hockey sur gazon, l\'unihockey autorise de jouer en coup droit comme en revers !',
      takeaway: 'en unihockey, on peut jouer avec le coup droit comme avec le revers de la palette'
    },
    sk04: {
      badge: 'Réflexe Rapide',
      prompt: 'En remontant le terrain balle à la crosse, dois-tu LEVER LA TÊTE pour lire le jeu ou fixer la balle au sol ?',
      options: ['Lever la tête pour lire', 'Fixer la balle au sol'],
      tip: 'Lever la tête te permet de repérer tes coéquipiers démarqués, les défenseurs et les bandes avant d\'être bloqué.',
      takeaway: 'lever la tête en dribblant permet de repérer ses coéquipiers et les défenseurs'
    },
    sk05: {
      badge: 'Gaucher vs Droitier',
      prompt: 'Les palettes d\'unihockey sont courbées. Quand tu tiens une crosse GAUCHER (main GAUCHE en bas du manche), vers où la palette courbe-t-elle ?',
      options: ['Vers la droite (comme ta main gauche)', 'Vers la gauche (comme ta main droite)', 'Totalement droite et plate', 'Vers le haut comme une cuillère'],
      tip: 'Une crosse gaucher place la main gauche en bas et courbe vers la droite (comme ta main gauche levée !), pour contrôler la balle côté gauche !',
      takeaway: 'une crosse d\'unihockey gaucher place la main gauche en bas et courbe vers la droite'
    },
    sk06: {
      badge: 'Gaucher vs Droitier',
      prompt: 'Si tu joues avec une crosse DROITIER (main droite en bas du manche), vers quel côté la palette doit-elle courber ?',
      options: ['Vers la gauche (comme ta main droite)', 'Vers la droite (comme ta main gauche)', 'Tout droit vers l\'arrière', 'Aucune courbure du tout'],
      tip: 'Une crosse droitier place la main droite en bas et courbe vers la gauche (comme ta main droite levée !) pour contrôler la balle côté droit.',
      takeaway: 'une crosse d\'unihockey droitier place la main droite en bas et courbe vers la gauche'
    },
    sk07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour bien AMORTIR (recevoir) une passe rapide en unihockey.',
      options: ['Poignets souples qui accompagnent', 'Incliner un peu la palette sur balle', 'Frapper sec en retour sur la balle', 'Tenir la crosse d\'une seule main'],
      tip: 'La balle plastique légère rebondit vite ! Des poignets souples et une palette légèrement inclinée au-dessus l\'immobilisent net.',
      takeaway: 'amortir une passe d\'unihockey demande des poignets souples et une palette légèrement inclinée sur la balle'
    },
    sk08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes pour réussir une PASSE POUSSÉE précise en unihockey.',
      options: ['Garder la palette basse au sol', 'Accompagner vers la cible', 'Lever la crosse au-dessus de tête', 'Fermer les yeux à l\'impact'],
      tip: 'Une passe poussée fluide garde la palette ras du sol et pointe droit vers ton partenaire en fin de geste.',
      takeaway: 'une passe poussée précise garde la palette basse au sol et accompagne le geste vers la cible'
    },
    sk09: {
      badge: 'Repère de Tir',
      prompt: 'Pourquoi un TIR DU POIGNET ou BALAYÉ vaut-il mieux qu\'un grand slap au-dessus de la tête en EPS ?',
      options: ['Plus sûr, plus rapide & plus précis', 'Fait un bruit beaucoup plus fort', 'Permet de lever la crosse très haut', 'Se fait avec une seule main'],
      tip: 'Les tirs du poignet et balayés gardent la palette en sécurité sous la taille tout en libérant la balle vite et juste !',
      takeaway: 'les tirs du poignet et balayés sont plus sûrs, plus rapides et plus précis que les grands slaps'
    },
    sk10: {
      badge: 'Contrôle de Balle',
      prompt: 'Pour dribbler vite autour d\'un défenseur, pourquoi alterne-t-on de petites touches coup droit / revers ?',
      options: ['Garde la balle proche & protégée', 'Ralentit le joueur au pas', 'Empêche tout le monde de passer', 'Casse la balle plastique plus vite'],
      tip: 'Alterner rapidement coup droit et revers garde la balle collée à ta palette pour feinter à gauche ou à droite à tout instant.',
      takeaway: 'alterner petites touches coup droit et revers garde la balle proche et protégée en dribble'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la prise de crosse en unihockey est FAUSSE ?',
      options: ['Coller les deux mains tout en haut', 'Main du haut au sommet du manche', 'Main du bas à mi-hauteur du manche', 'Genoux fléchis et prêt à bouger'],
      tip: 'Coller les deux mains en haut supprime tout contrôle et puissance — espace toujours tes deux mains !',
      takeaway: 'espacer ses deux mains sur la crosse procure contrôle et puissance'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le tir en unihockey suisse est FAUSSE ?',
      options: ['Finir le geste au-dessus des épaules', 'Garder les yeux sur la cible', 'Transférer le poids sur pied avant', 'Garder la palette sous la taille'],
      tip: 'Finir son geste au-dessus des épaules est une crosse haute dangereuse — garde toujours la palette basse !',
      takeaway: 'garder la fin de geste sous la hauteur de la taille évite les crosses hautes dangereuses'
    },
    ta01: {
      badge: 'Appels de Balle',
      prompt: 'Ton coéquipier (BALL) attaque vers la droite et deux défenseurs rouges (X) ferment le centre. Quel numéro est le meilleur ESPACE LIBRE pour recevoir ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Derrière les deux défenseurs'],
      tip: 'Le Point 3 ouvre un couloir de passe net, loin des deux défenseurs rouges !',
      takeaway: 'se déplacer dans un couloir de passe libre loin des défenseurs crée une solution facile'
    },
    ta02: {
      badge: 'Réflexe Rapide',
      prompt: 'Juste après avoir passé la balle à un coéquipier en unihockey, dois-tu BOUGER dans un espace libre ou RESTER IMMOBILE ?',
      options: ['Bouger dans un espace libre', 'Rester immobile et regarder'],
      tip: '« Passe et va » déstabilise la défense et offre tout de suite une nouvelle solution au porteur.',
      takeaway: 'passer puis bouger dans un espace libre maintient le jeu en mouvement'
    },
    ta03: {
      badge: 'Rôle du Libéro (Sweeper)',
      prompt: 'Comme nous jouons sans gardien en cours d\'EPS, quel est le rôle principal du SWEEPER (dernier défenseur) ?',
      options: ['Rester bas pour protéger le but', 'Courir après la balle dans le coin', 'Rester collé au but adverse', 'Ne jamais toucher la balle'],
      tip: 'Le Sweeper est le dernier rempart près de la Zone 2 : il protège la cage et dégage le danger !',
      takeaway: 'en EPS, le Sweeper reste bas en dernier rempart pour protéger le but'
    },
    ta04: {
      badge: 'Réflexe Rapide',
      prompt: 'En unihockey suisse, peux-tu faire rebondir une passe contre les bandes latérales (Zone 1) pour contourner un défenseur ?',
      options: ['Oui — utilise les bandes !', 'Non — les bandes sont hors jeu'],
      tip: 'Les bandes sont comme un coéquipier supplémentaire : jouer le rebond est un grand classique de l\'unihockey !',
      takeaway: 'utiliser le rebond sur les bandes est une excellente manière de contourner un défenseur'
    },
    ta05: {
      badge: 'Triangles de Passe',
      prompt: 'Pourquoi les professeurs encouragent-ils à former des TRIANGLES DE PASSE autour du porteur de balle ?',
      options: ['Donne 2 solutions au porteur', 'Enferme tout le monde dans un coin', 'Empêche le Sweeper de bouger', 'Rend le terrain plus petit'],
      tip: 'Un triangle offre toujours au porteur deux lignes de passe en angle, très difficiles à couper.',
      takeaway: 'former des triangles de passe offre au porteur deux lignes de passe en angle'
    },
    ta06: {
      badge: 'Défendre',
      prompt: 'Que signifie défendre « CÔTÉ BUT » (goal-side) quand l\'autre équipe a la balle ?',
      options: ['Rester entre l\'attaquant et ton but', 'Se tenir derrière le dos du rival', 'Courir vers le point central', 'Laisser l\'attaquant tirer seul'],
      tip: 'Rester côté but bloque le chemin direct vers ta cage et pousse l\'attaquant vers les bandes.',
      takeaway: 'défendre côté but signifie rester placé entre l\'attaquant adverse et son propre but'
    },
    ta07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons intelligentes d\'aider un coéquipier qui porte la balle.',
      options: ['Ouvrir une ligne de passe libre', 'Garder la palette posée au sol prête', 'Se coller à 1 mètre de lui', 'Se cacher derrière un défenseur'],
      tip: 'Se démarquer dans l\'espace avec la palette à plat au sol offre une cible claire et prête au porteur !',
      takeaway: 'se démarquer avec la palette au sol offre une cible claire et immédiate au coéquipier'
    },
    ta08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes quand ton équipe DÉFEND en unihockey.',
      options: ['Rester côté but face au rival', 'Garder la crosse basse en ligne', 'Courir à 5 sur la même balle', 'Tourner le dos au jeu'],
      tip: 'Un placement côté but et une crosse basse coupent les lignes de passe proprement sans faire faute !',
      takeaway: 'rester côté but et garder la crosse basse coupe proprement les lignes de passe'
    },
    ta09: {
      badge: 'Attaque en 2c1',
      prompt: 'Toi et un coéquipier filez en 2 contre 1 face au Sweeper adverse. Le Sweeper sort sur TOI. Quel est le meilleur choix ?',
      options: ['Passer à ton coéquipier démarqué', 'Dribbler droit dans sa crosse', 'Tirer depuis la ligne médiane', 'T\'arrêter et attendre le retour'],
      tip: 'Dès que le Sweeper s\'engage sur toi, une passe rapide ouvre le but vide à ton partenaire !',
      takeaway: 'en 2 contre 1, passer dès que le Sweeper s\'engage ouvre un tir facile au coéquipier'
    },
    ta10: {
      badge: 'Jeu avec Bandes',
      prompt: 'Un défenseur bloque ta passe directe le long du côté. Comment utiliser la Zone 1 (les bandes) pour le passer ?',
      options: ['Faire une passe en diagonale bande', 'Lever la balle par-dessus la bande', 'Frapper du pied contre la bande', 'Arrêter de jouer jusqu\'à son départ'],
      tip: 'Une passe franche en diagonale contre la bande contourne le défenseur vers ton partenaire en course !',
      takeaway: 'jouer une passe diagonale contre la bande contourne un défenseur qui ferme l\'axe'
    },
    ta11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'occupation de l\'espace en unihockey est FAUSSE ?',
      options: ['Tout le monde s\'agglutine à la balle', 'Écarter le jeu pour étirer la défense', 'Former des triangles de passe nets', 'Utiliser les bandes pour renverser'],
      tip: 'Jouer en « grappe » autour de la balle bouche le terrain et supprime toutes les solutions de passe !',
      takeaway: 'éviter le jeu en grappe libère les couloirs de passe sur tout le terrain'
    },
    ta12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel choix tactique est MAUVAIS pour le Sweeper de ton équipe ?',
      options: ['Sprinter jusqu\'au but adverse', 'Rester bas pour protéger ton but', 'Communiquer avec les coéquipiers', 'Dégager les balles dangereuses'],
      tip: 'Si le Sweeper abandonne sa cage pour monter attaquer, le but reste grand ouvert sur contre-attaque !',
      takeaway: 'le Sweeper doit rester bas pour protéger la cage et organiser ses coéquipiers devant lui'
    },
    ru01: {
      badge: 'Règle des Pieds',
      prompt: 'En unihockey suisse, les joueurs de champ ont-ils le droit d\'ARRÊTER ou CONTRÔLER la balle avec le pied ?',
      options: ['Oui — contrôler est autorisé', 'Non — faute de pied immédiate'],
      tip: 'Pas de faute de pied comme au hockey sur gazon ! Bloquer ou amortir la balle du pied est tout à fait légal en unihockey.',
      takeaway: 'arrêter ou contrôler la balle avec le pied est autorisé en unihockey'
    },
    ru02: {
      badge: 'Règle des Pieds',
      prompt: 'Les joueurs de champ peuvent bloquer la balle du pied, mais qu\'est-ce qui leur est INTERDIT de faire avec les pieds ?',
      options: ['Passer, tirer ou dribbler au pied', 'Rester debout sur le sol du gymnase', 'Courir dans un espace libre', 'Pivoter face à un coéquipier'],
      tip: 'Tu peux bloquer la balle du pied puis jouer à la crosse — mais jamais passer, tirer ni dribbler au pied !',
      takeaway: 'les joueurs de champ n\'ont pas le droit de passer, tirer ou dribbler la balle avec le pied'
    },
    ru03: {
      badge: 'Sécurité Crosse',
      prompt: 'Quelle est la limite de hauteur d\'or à respecter pour la palette de ta crosse pendant le jeu ?',
      options: ['Rester sous hauteur de la taille', 'Monter au-dessus des épaules', 'L\'agiter haut pour contrer les tirs', 'La tenir dressée tout en l\'air'],
      tip: 'Garder la palette sous la hauteur de la taille protège les visages et les mains des coups dangereux.',
      takeaway: 'garder la palette sous la hauteur de la taille évite les blessures par crosse haute'
    },
    ru04: {
      badge: 'Règle du Sweeper',
      prompt: 'Dans nos matchs d\'unihockey en EPS, qui est le SEUL joueur autorisé à dégager la balle du pied pour éloigner le danger ?',
      options: ['Le Sweeper', 'Le capitaine d\'équipe', 'N\'importe quel attaquant', 'Le joueur de l\'engagement'],
      tip: 'Comme nous jouons sans gardien équipé, seul le Sweeper est autorisé à dégager la balle au pied devant son but !',
      takeaway: 'en EPS, seul le Sweeper est autorisé à dégager la balle au pied devant le but'
    },
    ru05: {
      badge: 'Sans Gardien en EPS',
      prompt: 'Pourquoi jouons-nous avec un Sweeper plutôt qu\'un gardien casqué traditionnel en cours d\'EPS au Collège ?',
      options: ['Évite de partager casques & tenue', 'L\'unihockey n\'utilise jamais de gardien', 'Les gardiens sont bannis en Suisse', 'La balle est trop lourde à attraper'],
      tip: 'Jouer avec un Sweeper évite de partager des casques de gardien et garde tout le monde actif sur le terrain !',
      takeaway: 'on utilise un Sweeper en EPS à la place d\'un gardien pour éviter le partage de casques et d\'équipement'
    },
    ru06: {
      badge: 'Règles Officielles',
      prompt: 'Dans les matchs officiels d\'unihockey suisse (hors EPS), qu\'y a-t-il d\'unique chez un vrai GARDIEN DE BUT ?',
      options: ['Porte un casque & SANS crosse', 'Utilise deux crosses à la fois', 'Joue pieds nus sur le terrain', 'Doit rester hors de sa zone'],
      tip: 'Les vrais gardiens d\'unihockey portent un masque intégral, jouent à genoux et arrêtent la balle avec les mains — SANS crosse !',
      takeaway: 'les gardiens officiels d\'unihockey portent un casque et jouent à la main sans crosse'
    },
    ru07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX fautes de crosse dangereuses strictement INTERDITES en unihockey.',
      options: ['Frapper la crosse adverse (slashing)', 'Accrocher ou faire chuter à la crosse', 'Faire une passe en revers', 'Bloquer la balle avec un pied'],
      tip: 'Ne frappe, n\'accroche et ne soulève jamais la crosse d\'un adversaire — joue toujours la balle proprement !',
      takeaway: 'frapper la crosse adverse (slashing) et accrocher avec la palette sont strictement interdits'
    },
    ru08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX belles façons de montrer du FAIR-PLAY pendant un match d\'unihockey.',
      options: ['Annoncer ses fautes involontaires', 'Taper les crosses & dire « bien joué »', 'Plaquer les rivaux contre la bande', 'Contester avec l\'arbitre'],
      tip: 'L\'honnêteté, le respect de l\'arbitre et le salut des crosses après le match sont la marque du fair-play au hockey !',
      takeaway: 'reconnaître ses fautes et taper les crosses en fin de match montrent l\'esprit sportif du hockey'
    },
    ru09: {
      badge: 'Règles de Contact',
      prompt: 'Comment le contact physique en unihockey suisse se compare-t-il au hockey sur glace professionnel ?',
      options: ['Aucune charge corporelle permise', 'Charges complètes contre la bande', 'Tacles par derrière autorisés', 'Pousser à deux mains autorisé'],
      tip: 'L\'unihockey est un jeu rapide de technique sans charge — interdit de pousser ou charger contre les bandes !',
      takeaway: 'l\'unihockey est un sport technique sans charge corporelle'
    },
    ru10: {
      badge: 'Reprise du Jeu',
      prompt: 'Observe le schéma du terrain. Où le match démarre-t-il (et reprend-il après un but) par un engagement (face-off) ?',
      options: ['Zone 3 — le point central', 'Zone 1 — contre les bandes', 'Zone 2 — dans la zone de but', 'À l\'extérieur du gymnase'],
      tip: 'Le match commence et reprend après chaque but par un engagement au point central (Zone 3) !',
      takeaway: 'le match d\'unihockey commence et reprend après chaque but par un engagement au point central'
    },
    ru11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la RÈGLE DES PIEDS en unihockey d\'EPS est FAUSSE ?',
      options: ['Les joueurs peuvent tirer au pied', 'Les joueurs peuvent bloquer du pied', 'Le Sweeper peut dégager du pied', 'Interdit de dribbler avec les pieds'],
      tip: 'Les joueurs de champ peuvent amortir la balle du pied, mais jamais tirer ni passer au pied — seul le Sweeper peut dégager !',
      takeaway: 'les joueurs de champ ne peuvent pas tirer ni passer du pied, mais le Sweeper peut dégager'
    },
    ru12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle action est INTERDITE en unihockey ?',
      options: ['Sauter pour frapper à hauteur de tête', 'Jouer une passe contre les bandes', 'Utiliser le revers de la palette', 'Bloquer une passe avec son pied'],
      tip: 'Jouer une balle à hauteur de tête avec la crosse est une crosse haute dangereuse — attends qu\'elle redescende sous la taille !',
      takeaway: 'jouer la balle au-dessus de la taille avec la crosse est une faute de crosse haute'
    },
    li01: {
      badge: 'Famille du Hockey',
      prompt: 'Quel jeu traditionnel écossais sur herbe se joue avec un bâton de bois courbé appelé CAMAN ?',
      options: ['Le Shinty', 'Le Hockey Subaquatique', 'Le Hockey sur Glace', 'Le Benchball'],
      tip: 'Le Shinty est un sport traditionnel des Highlands écossais joué sur herbe avec un caman en bois courbé !',
      takeaway: 'le Shinty est un sport traditionnel écossais sur herbe joué avec un bâton courbé appelé caman'
    },
    li02: {
      badge: 'Famille du Hockey',
      prompt: 'Quel sport irlandais ultra-rapide utilise une crosse plate en bois appelée HURLEY et une balle en cuir appelée SLIOTAR ?',
      options: ['Le Hurling', 'Le Shinty', 'Le Floorball', 'L\'Octopush'],
      tip: 'Le Hurling est l\'un des sports de terrain les plus rapides au monde, joué en Irlande avec un hurley et un sliotar !',
      takeaway: 'le Hurling est un sport irlandais très rapide joué avec un hurley et un sliotar'
    },
    li03: {
      badge: 'Famille du Hockey',
      prompt: 'Où se joue le HOCKEY SUBAQUATIQUE (aussi appelé Octopush) ?',
      options: ['Au fond d\'une piscine', 'Sur un lac gelé en plein air', 'Dans un gymnase en bois', 'Sur une plage de sable'],
      tip: 'Les joueurs portent masque, tuba et palmes et glissent au fond d\'une piscine pour pousser un palet lesté !',
      takeaway: 'le hockey subaquatique (Octopush) se joue au fond d\'une piscine'
    },
    li04: {
      badge: 'Lien Inter-Sports',
      prompt: 'Créer des triangles de passe et défendre côté but en unihockey se transfère directement à quels autres sports d\'EPS ?',
      options: ['Football, Basketball & Benchball', '1500 m solo & Saut en hauteur', 'Poutre de gym & Saut de cheval', 'Lancer du poids & Longueur'],
      tip: 'Tous les jeux d\'invasion partagent les mêmes grands principes tactiques : espaces libres, triangles et défense côté but !',
      takeaway: 'les triangles de passe et la défense côté but se transfèrent au Football, au Basketball et au Benchball'
    },
    li05: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi une balle d\'unihockey glisse-t-elle tellement plus vite sur un sol de gymnase lisse que sur de l\'herbe épaisse (Sciences) ?',
      options: ['Le sol lisse crée moins de frottement', 'La gravité disparaît en intérieur', 'Le sol du gymnase est aimanté', 'L\'herbe rend la balle plus lourde'],
      tip: 'Un sol de gymnase lisse génère très peu de frottements de surface, ce qui rend les passes très rapides !',
      takeaway: 'un sol de gymnase lisse crée très peu de frottements, permettant à la balle d\'unihockey de glisser vite'
    },
    li06: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi une balle d\'unihockey suisse possède-t-elle 26 TROUS ronds sur sa coque plastique creuse (Sciences) ?',
      options: ['Réduit la traînée & stabilise le vol', 'La fait couler dans une piscine', 'Permet d\'y attacher une ficelle', 'La fait rebondir à 5 mètres'],
      tip: 'Les trous laissent l\'air traverser proprement la balle légère, réduisant la résistance de l\'air et gardant les tirs droits !',
      takeaway: 'les 26 trous de la balle d\'unihockey réduisent la traînée de l\'air et stabilisent sa trajectoire'
    },
    li07: {
      badge: 'Lien Maths',
      prompt: 'Quand tu fais rebondir une passe contre la bande, l\'angle d\'arrivée égale l\'angle de rebond (Géométrie) : VRAI ou FAUX ?',
      options: ['Vrai — angles égaux', 'Faux — rebond au hasard'],
      tip: 'En Maths et en Physique, l\'angle d\'incidence égale l\'angle de réflexion — de la géométrie pure sur le terrain !',
      takeaway: 'jouer le rebond contre la bande utilise les Maths : angle d\'incidence égal à l\'angle de réflexion'
    },
    li08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités physiques (du Panthers Fitness Challenge) essentielles pour esquiver les crosses et capter les rebonds.',
      options: ['Agilité', 'Temps de réaction', 'Équilibre statique en ATR', 'Apnée de 3 minutes'],
      tip: 'L\'agilité permet de changer vite de direction, et le temps de réaction aide à capter les rebonds rapides !',
      takeaway: 'l\'agilité et le temps de réaction sont deux qualités clés du Panthers Challenge pour l\'unihockey'
    },
    li09: {
      badge: 'Famille du Hockey & Sciences',
      prompt: 'Le Hockey sur Monocycle (Unicycle Hockey) est un vrai sport en salle joué sur UNE roue avec une crosse. Pourquoi garder l\'équilibre en passant est-il si difficile (Sciences) ?',
      options: ['Le monocycle a une minuscule base d\'appui', 'Les pneus de monocycle ont zéro frottement', 'La crosse de hockey pèse plus de 20 kilos', 'La gravité est doublée sur une seule roue'],
      tip: 'Avec une seule petite roue au sol, le monocycle offre une minuscule base d\'appui : le centre de gravité doit rester parfaitement centré au-dessus pendant le jeu !',
      takeaway: 'le hockey sur monocycle est difficile car une seule roue offre une minuscule base d\'appui pour garder l\'équilibre'
    },
    li10: {
      badge: 'Lien Maths',
      prompt: 'Dans un tournoi d\'unihockey (Victoire = 3 pts, Nul = 1 pt, Défaite = 0 pt), ton équipe a 3 victoires et 1 nul. Total de points ?',
      options: ['10 points', '9 points', '7 points', '12 points'],
      tip: '(3 × 3) + (1 × 1) = 9 + 1 = 10 points !',
      takeaway: 'le classement du tournoi utilise les Maths : 3 victoires et 1 nul donnent 10 points'
    },
    li11: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX points communs entre le Shinty, le Hurling, le Hockey sur Glace et l\'Unihockey.',
      options: ['Jeux d\'invasion avec une crosse', 'Marquer en envoyant balle/palet au but', 'Joués sous l\'eau avec un tuba', 'Joués sans aucun coéquipier'],
      tip: 'Tous les sports de la famille du hockey sont des jeux collectifs d\'invasion avec une crosse pour marquer dans un but !',
      takeaway: 'le Shinty, le Hurling, le hockey sur glace et l\'unihockey sont tous des jeux d\'invasion collectifs à la crosse'
    },
    li12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle comparaison entre les sports de hockey est FAUSSE ?',
      options: ['Le hockey gazon permet les deux faces', 'L\'unihockey permet les deux faces', 'Le Hurling se joue avec un hurley', 'Le Shinty est un jeu écossais'],
      tip: 'En hockey sur gazon extérieur on ne peut utiliser QUE la face plate — alors que l\'unihockey autorise les deux faces !',
      takeaway: 'contrairement au hockey sur gazon, l\'unihockey autorise de jouer avec les deux faces de la palette'
    },
    hi01: {
      badge: 'Sport Suisse',
      prompt: 'Comment appelle-t-on couramment le Floor Hockey en Suisse et en Europe germanophone ?',
      options: ['Unihockey', 'Camanball', 'Iceball', 'Hockey sur herbe'],
      tip: 'En Suisse on l\'appelle Unihockey (et Floorball à l\'international) — l\'un des plus grands sports collectifs du pays !',
      takeaway: 'le Floor Hockey est largement appelé Unihockey en Suisse'
    },
    hi02: {
      badge: 'Réflexe Rapide',
      prompt: 'L\'Unihockey (Floorball) est-il l\'un des sports collectifs les plus populaires dans les écoles et clubs suisses ?',
      options: ['Oui — très populaire', 'Non — presque inconnu'],
      tip: 'La Suisse compte des dizaines de milliers de licenciés en unihockey et joue régulièrement les médailles aux Mondiaux !',
      takeaway: 'l\'unihockey est l\'un des sports scolaires et de club les plus populaires en Suisse'
    },
    hi03: {
      badge: 'Accessibilité',
      prompt: 'Pourquoi l\'unihockey est-il devenu un sport favori dans les écoles du monde entier ?',
      options: ['Matériel abordable & tout gymnase', 'Exige une patinoire coûteuse', 'Demande 25 joueurs par équipe', 'Se joue uniquement dans la neige'],
      tip: 'Des crosses légères en plastique, une balle creuse sûre et n\'importe quel gymnase le rendent super accessible !',
      takeaway: 'un matériel abordable utilisable dans tout gymnase rend l\'unihockey accessible à tous'
    },
    hi04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX raisons pour lesquelles le hockey sur glace suisse inspire de plus en plus les jeunes.',
      options: ['Patinoires pleines en National League', 'Stars suisses qui brillent en NHL', 'Fermeture de toutes les patinoires', 'Arrêt des tournois internationaux'],
      tip: 'Entre les patinoires combles de National League, les stars suisses en NHL et les médailles mondiales, le hockey suisse est en plein essor !',
      takeaway: 'les patinoires pleines en National League et les stars suisses en NHL font grandir le hockey suisse'
    },
    hi05: {
      badge: 'Origines',
      prompt: 'Dans quelle décennie l\'unihockey / floorball européen moderne s\'est-il développé en Suède et en Suisse comme alternative en salle au hockey sur glace ?',
      options: ['Années 1960 et 1970', 'Années 1810 et 1820', '2015 et 2020', 'Années 1750 et 1760'],
      tip: 'Des joueurs en Suède et en Suisse ont lancé ce jeu avec des crosses en plastique dans les gymnases scolaires dès la fin des années 1960 et 1970 !',
      takeaway: 'l\'unihockey moderne s\'est développé en Suède et en Suisse dans les années 1960 et 1970'
    },
    hi06: {
      badge: 'Nations Phares',
      prompt: 'Aux côtés de la Suisse, quelles TROIS nations européennes forment les grandes puissances mondiales du Floorball (Unihockey) ?',
      options: ['Suède, Finlande & Tchéquie', 'Espagne, Portugal & Grèce', 'Brésil, Pérou & Chili', 'Japon, Corée & Inde'],
      tip: 'La Suède, la Finlande, la Tchéquie et la Suisse forment le « Big Four » mondial de l\'unihockey !',
      takeaway: 'la Suisse, la Suède, la Finlande et la Tchéquie sont les quatre grandes nations de l\'unihockey mondial'
    },
    hi07: {
      badge: 'Hockey sur Glace Suisse',
      prompt: 'Quel grand exploit international l\'équipe suisse masculine de hockey sur glace a-t-elle accompli plusieurs fois ces dernières années ?',
      options: ['Des médailles aux Mondiaux IIHF', 'Gagner la Coupe du Monde FIFA', 'Organiser les JO d\'été', 'Inventer le hockey subaquatique'],
      tip: 'La Suisse a atteint plusieurs finales des Championnats du Monde IIHF, remportant des médailles mondiales face à l\'élite !',
      takeaway: 'l\'équipe suisse de hockey sur glace a remporté plusieurs médailles aux Championnats du Monde IIHF'
    },
    hi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX manières dont l\'unihockey favorise l\'INCLUSION dans la société.',
      options: ['Pratique mixte en écoles & clubs', 'Formats d\'unihockey en fauteuil', 'Interdire le jeu aux débutants', 'Exiger des patins coûteux'],
      tip: 'Sans charge corporelle et sur sol plat, l\'unihockey accueille facilement la mixité et l\'unihockey en fauteuil roulant !',
      takeaway: 'le jeu mixte et l\'unihockey en fauteuil roulant font de l\'unihockey un sport inclusif'
    },
    hi09: {
      badge: 'Racines Antiques',
      prompt: 'Bien avant le hockey moderne, d\'anciens jeux à la crosse comme le HURLING et le SHINTY se jouaient depuis plus de 1 000 ans en :',
      options: ['Irlande et Écosse', 'Australie et Nouvelle-Zélande', 'Brésil et Argentine', 'Égypte et Kenya'],
      tip: 'Les jeux celtiques comme le Hurling irlandais et le Shinty écossais sont des ancêtres anciens de la famille du hockey !',
      takeaway: 'le Hurling irlandais et le Shinty écossais sont d\'anciens ancêtres des sports de hockey'
    },
    hi10: {
      badge: 'Origines Subaquatiques',
      prompt: 'Le Hockey Subaquatique (Octopush) a été inventé en Angleterre en 1954 pour aider quel groupe à garder la forme durant l\'hiver ?',
      options: ['Des plongeurs sous-marins', 'Des skieurs alpins', 'Des footballeurs pros', 'Des coureurs de marathon'],
      tip: 'Alan Blake et les membres du Southsea Sub-Aqua Club ont inventé l\'Octopush en 1954 à Portsmouth pour garder leurs plongeurs actifs en piscine tout l\'hiver !',
      takeaway: 'le hockey subaquatique (Octopush) a été inventé en 1954 en Angleterre pour entraîner des plongeurs durant l\'hiver'
    },
    hi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'unihockey en Suisse est FAUSSE ?',
      options: ['L\'unihockey se joue que sur glace', 'On l\'appelle largement Unihockey', 'La Suisse est dans l\'élite mondiale', 'Il s\'est développé dès 1960–1970'],
      tip: 'L\'unihockey se joue en salle sur un sol de gymnase — et non sur glace !',
      takeaway: 'l\'unihockey suisse se joue en salle sur sol de gymnase, et non sur glace'
    },
    hi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le hockey sur glace suisse est FAUSSE ?',
      options: ['Aucun joueur suisse joue en NHL', 'La National League est très suivie', 'La Suisse gagne des médailles mondiales', 'Le hockey grandit fort en Suisse'],
      tip: 'Plusieurs stars suisses brillent en NHL (comme Roman Josi, Nico Hischier et Kevin Fiala) et inspirent les jeunes en Suisse !',
      takeaway: 'plusieurs joueurs suisses brillent en NHL et inspirent les jeunes hockeyeurs en Suisse'
    }
  }
};
