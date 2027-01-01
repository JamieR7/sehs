// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Amazing Women in Sport — mss/women/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Femmes dans le Sport',
  reflectionTitle: 'RÉFLEXION FEMMES DANS LE SPORT',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏅 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance sur les Femmes dans le Sport ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide des Femmes dans le Sport →',
    refCalloutSub: "L'essentiel des 5 axes (pionnières, icônes modernes, stars suisses, Paralympiennes et parité) avant de commencer.",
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
    diaryHeader: "🏅 Femmes dans le Sport — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Histoire, Sciences, Arts, Actualité) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Billie Jean King rejoint Marie Curie en Sciences et Malala dans l'Actualité, et Frida Kahlo relie les Arts aux Paralympiennes...",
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
    trailblazers: '1. Pionnières & Premières (12)',
    modern_icons: '2. Icônes Modernes & GOATs (12)',
    swiss_global: '3. Stars Suisses & Mondiales (12)',
    paralympic: '4. Héroïnes Paralympiques (12)',
    changing_game: '5. Parité & Au-delà du Terrain (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🌟', title: 'Scout du Leadership', prompt: "Observe la classe pendant 20 secondes et repère UN camarade qui montre l'exemple ou encourage son équipe. Note ce qu'il dit ou fait !" },
    { emoji: '🏅', title: 'Modèle Inspirant', prompt: "Pense à une athlète féminine que tu admires (de ce quiz ou d'un autre sport) et choisis UNE qualité — courage, persévérance ou esprit d'équipe — à apporter en EPS." },
    { emoji: '🎯', title: 'Analyse Technique', prompt: "Observe un camarade réaliser un geste sportif pendant 20 secondes et repère UN point technique qu'il réussit vraiment bien." },
    { emoji: '🔗', title: 'Étincelle Interdisciplinaire', prompt: "Réfléchis 20 secondes : quelle femme des Sciences, des Arts ou de l'Actualité te rappelle le plus une athlète de ce quiz, et pourquoi ?" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Trailblazers & Firsts -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🚀</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Briser les Barrières</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Pionnières &amp; Premières Historiques</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Beryl Burton :</strong> A remporté le titre cycliste BBAR <strong>25 ans de suite (1959–1983)</strong> et battu le record <em>masculin</em> des 12 h en 1967 (277,25 miles) !</li>
        <li>• <strong>Kathrine Switzer (1967) &amp; Billie Jean King (1973) :</strong> Switzer fut la 1re femme inscrite au Marathon de Boston (#261) ; King a fondé la WTA et lutté pour l'égalité des primes.</li>
        <li>• <strong>Premières Historiques :</strong> <strong>Alice Coachman</strong> (or 1948), <strong>Wilma Rudolph</strong> (3 ors 1960), <strong>Junko Tabei</strong> (Everest 1975) et <strong>Nadia Comăneci</strong> (1er 10/10, 1976).</li>
      </ul>
    </div>

    <!-- 2. Modern Icons & GOATs -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">👑</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Repousser les Limites</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Icônes Modernes &amp; GOATs</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Jasmin Paris :</strong> A gagné la Spine Race (431 km) au scratch en 2019 (record masculin battu de +12 h tout en tirant son lait) et fut la 1re femme à finir les <strong>Barkley Marathons</strong> en 2024.</li>
        <li>• <strong>Simone Biles &amp; Serena Williams :</strong> Biles est la gymnaste la plus titrée de l'histoire ; Williams compte 23 Grands Chelems en simple.</li>
        <li>• <strong>Autres Championnes :</strong> <strong>Katie Ledecky</strong> (natation fond), <strong>Aitana Bonmatí</strong> (Mondial &amp; Ballon d'Or), <strong>Faith Kipyegon</strong> (1500 m), <strong>Shelly-Ann Fraser-Pryce</strong> (100 m) et <strong>Caitlin Clark</strong> (basket).</li>
      </ul>
    </div>

    <!-- 3. Swiss & Global Stars -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🇨🇭</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Près de Chez Nous</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Stars Suisses &amp; Mondiales</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Icônes Suisses :</strong> <strong>Martina Hingis</strong> (N° 1 mondiale à 16 ans), <strong>Lara Gut-Behrami</strong> (ski alpin), <strong>Mujinga Kambundji</strong> (sprint) et <strong>Nicola Spirig</strong> (or olympique triathlon 2012).</li>
        <li>• <strong>Euro Féminin 2025 &amp; Monde :</strong> Organisé en Suisse (Genève, Bâle, Zurich, Berne). Stars mondiales : <strong>Naomi Osaka</strong> (santé mentale), <strong>Sam Kerr</strong> (football) et <strong>Ons Jabeur</strong> (tennis).</li>
      </ul>
    </div>

    <!-- 4. Paralympic & Adaptive Heroes -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">♿</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Courage &amp; Maîtrise</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Héroïnes Paralympiques &amp; Sport Adapté</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Manuela Schär (Suisse) &amp; Oksana Masters :</strong> Schär a gagné les 6 grands marathons en fauteuil ; Masters est médaillée aux Jeux Paralympiques d'<strong>été et d'hiver</strong> (aviron, cyclisme, ski de fond, biathlon).</li>
        <li>• <strong>Autres Légendes :</strong> <strong>Bebe Vio</strong> (escrime fauteuil), <strong>Ellie Simmonds</strong> (double or à 13 ans) et <strong>Dame Tanni Grey-Thompson</strong> (11 ors). La classification garantit l'équité.</li>
      </ul>
    </div>

    <!-- 5. Changing the Game & Beyond -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Parité &amp; Liens</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Changer le Jeu &amp; Au-delà du Terrain</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Jalons de Parité :</strong> De ~2 % de femmes à Paris 1900 à la <strong>parité 50/50 à Paris 2024</strong> ; primes égales à Wimbledon en <strong>2007</strong>.</li>
        <li>• <strong>Liens &amp; Talents Cachés :</strong> <strong>Marie Curie</strong>, <strong>Katherine Johnson</strong>, <strong>Malala</strong>, <strong>Frida Kahlo</strong> &amp; <strong>Mary Shelley</strong> (Léman). Talents sportifs cachés : <strong>Sally Ride</strong> (tennis), <strong>Agatha Christie</strong> (surf 1922), <strong>Vera Wang</strong> (patinage) et <strong>Geena Davis</strong> (tir à l'arc).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    tr01: {
      badge: 'Légende Cycliste',
      prompt: 'La cycliste britannique Beryl Burton a remporté le très dur titre British Best All-Rounder (BBAR) combien d\'années CONSÉCUTIVES (1959–1983) ?',
      options: ['25 ans de suite', '5 ans de suite', '10 ans de suite', '2 ans de suite'],
      tip: 'Beryl Burton a dominé le BBAR pendant 25 années d\'affilée — l\'une des plus longues séries de victoires de toute l\'histoire du sport !',
      takeaway: 'Beryl Burton a remporté le titre cycliste BBAR pendant 25 années consécutives'
    },
    tr02: {
      badge: 'Frise Chrono',
      prompt: 'Observe la frise en 3 époques. À quelle étape Billie Jean King a-t-elle gagné la « Bataille des Sexes » et Nadia Comăneci obtenu le 1er 10/10 olympique ?',
      options: ['Étape 2', 'Étape 1', 'Étape 3', 'Aucune des étapes'],
      tip: 'Billie Jean King (1973) et Nadia Comăneci (1976) ont toutes deux marqué l\'histoire à l\'Étape 2 (les années 1970) !',
      takeaway: 'Billie Jean King et Nadia Comăneci ont marqué l\'histoire du tennis et des JO dans les années 1970'
    },
    tr03: {
      badge: 'Marathon de Boston',
      prompt: 'En 1967, Kathrine Switzer est devenue la première femme officiellement inscrite (dossard #261) à courir quelle course célèbre ?',
      options: ['Le Marathon de Boston', 'Le Tour de France', 'La finale de Wimbledon', 'La Spine Race'],
      tip: 'Même lorsqu\'un officiel a tenté de la sortir de la course, Kathrine Switzer a fini et ouvert les marathons aux femmes du monde entier !',
      takeaway: 'Kathrine Switzer est devenue la première femme officiellement inscrite au Marathon de Boston en 1967'
    },
    tr04: {
      badge: 'Réflexe Rapide',
      prompt: 'L\'alpiniste japonaise Junko Tabei est-elle devenue la première femme à atteindre le sommet de l\'Everest en 1975 ?',
      options: ['Oui — première femme en 1975', 'Non — pas avant 2005'],
      tip: 'Junko Tabei a atteint le sommet de l\'Everest en mai 1975 — même après avoir survécu à une avalanche durant l\'ascension !',
      takeaway: 'Junko Tabei est devenue la première femme à gravir l\'Everest en 1975'
    },
    tr05: {
      badge: 'Pionnière Égalité',
      prompt: 'La légende du tennis Billie Jean King a remporté la « Bataille des Sexes » (1973) et s\'est battue sans relâche pour :',
      options: ['L\'égalité des primes & la WTA', 'Interdire les courts en gazon', 'Jouer en raquette en bois seule', 'Raccourcir les matchs de tennis'],
      tip: 'Billie Jean King a fondé la Women\'s Tennis Association (WTA) et milité pour des primes égales en Grand Chelem !',
      takeaway: 'Billie Jean King a fondé la WTA et combattu pour l\'égalité des primes au tennis'
    },
    tr06: {
      badge: 'Première Olympique',
      prompt: 'Aux JO de Londres 1948, la sauteuse en hauteur Alice Coachman est devenue la première femme noire de l\'histoire à :',
      options: ['Gagner une médaille d\'or olympique', 'Traverser la Manche à la nage', 'Gravir le mont Everest', 'Jouer une Coupe du Monde'],
      tip: 'Alice Coachman a franchi 1,68 m en hauteur en 1948 pour devenir la première femme noire championne olympique !',
      takeaway: 'Alice Coachman est devenue la première femme noire médaillée d\'or olympique en 1948'
    },
    tr07: {
      badge: 'Légende du Sprint',
      prompt: 'La sprinteuse américaine Wilma Rudolph a surmonté la polio enfant pour gagner TROIS médailles d\'or à quel événement de 1960 ?',
      options: ['Les Jeux Olympiques de Rome', 'Les Jeux d\'hiver', 'Le Tour de France', 'Wimbledon'],
      tip: 'Les médecins disaient qu\'elle ne marcherait peut-être jamais — elle a remporté 3 médailles d\'or olympiques en sprint en 1960 !',
      takeaway: 'Wilma Rudolph a surmonté la polio enfant pour gagner trois médailles d\'or olympiques en 1960'
    },
    tr08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX percées majeures du sport féminin qui ont eu lieu dans les ANNÉES 1970.',
      options: ['Le 10/10 parfait de Nadia Comăneci', 'L\'Everest gravi par Junko Tabei', 'La parité 50/50 aux JO Paris 2024', 'L\'Euro féminin en Suisse'],
      tip: 'Les années 1970 ont été décisives : Billie Jean King (1973), Junko Tabei (1975) et Nadia Comăneci (1976) !',
      takeaway: 'le 10/10 de Nadia Comăneci et l\'Everest de Junko Tabei sont des percées majeures des années 1970'
    },
    tr09: {
      badge: 'Exploit Beryl Burton',
      prompt: 'En 1967, Beryl Burton a parcouru 277,25 miles en contre-la-montre de 12 h. Pourquoi ce record est-il incroyable ?',
      options: ['Elle a battu le record MASCULIN', 'Elle roulait sur un monocycle', 'La course avait lieu sur glace', 'Son vélo avait un moteur'],
      tip: 'Son record de 12 heures en 1967 a battu le record masculin et est resté invaincu par TOUS les cyclistes pendant deux ans !',
      takeaway: 'le record cycliste de 12 heures de Beryl Burton en 1967 a battu le record masculin et tenu deux ans'
    },
    tr10: {
      badge: 'Terrains de Sport',
      prompt: 'Observe les 3 terrains. Quel numéro correspond au sport où Billie Jean King et Serena Williams ont gagné des Grands Chelems ?',
      options: ['Terrain 2', 'Terrain 1', 'Terrain 3', 'Les trois terrains'],
      tip: 'Le Terrain 2 est un court avec filet — Billie Jean King et Serena Williams ont toutes deux révolutionné le tennis féminin !',
      takeaway: 'Billie Jean King et Serena Williams ont révolutionné le tennis féminin'
    },
    tr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la légende cycliste Beryl Burton est FAUSSE ?',
      options: ['Elle n\'a gagné le BBAR qu\'une fois', 'Elle a gagné le BBAR 25 ans de suite', 'Elle a battu un record 12 h en 1967', 'Son record 1967 battait les hommes'],
      tip: 'Beryl Burton n\'a pas gagné qu\'une fois — elle a remporté le BBAR 25 années consécutives de 1959 à 1983 !',
      takeaway: 'Beryl Burton a gagné le BBAR 25 années consécutives, pas une seule fois'
    },
    tr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association pionnière-exploit est INCORRECTE ?',
      options: ['Kathrine Switzer — 1er 10/10 parfait', 'Nadia Comăneci — 1er 10/10 parfait', 'Junko Tabei — 1re femme Everest', 'Alice Coachman — or olympique 1948'],
      tip: 'Kathrine Switzer a couru le Marathon de Boston 1967 — c\'est Nadia Comăneci qui a obtenu le premier 10/10 olympique !',
      takeaway: 'Kathrine Switzer a marqué le Marathon de Boston, tandis que Nadia Comăneci a obtenu le 1er 10/10'
    },
    mi01: {
      badge: 'Légende Ultra',
      prompt: 'En 2019, la vétérinaire britannique Jasmin Paris a gagné la terrible Spine Race (431 km) au scratch — tout en faisant QUOI aux ravitaillements ?',
      options: ['Tirer son lait pour son bébé', 'Écrire un roman sur ordinateur', 'Cuisiner pour tous les coureurs', 'Jouer aux échecs avec les juges'],
      tip: 'Jasmin Paris a pulvérisé le record général de plus de 12 heures tout en tirant son lait aux postes de contrôle pour sa fille !',
      takeaway: 'Jasmin Paris a remporté la Spine Race au scratch en 2019 tout en tirant son lait aux ravitaillements'
    },
    mi02: {
      badge: 'GOAT Gymnastique',
      prompt: 'Quelle gymnaste américaine est la plus titrée de l\'histoire et possède plusieurs figures ultra-difficiles portant son nom ?',
      options: ['Simone Biles', 'Katie Ledecky', 'Caitlin Clark', 'Sam Kerr'],
      tip: 'Simone Biles a cinq figures de gymnastique officiellement nommées d\'après elle au saut, au sol et à la poutre !',
      takeaway: 'Simone Biles est la gymnaste la plus titrée de l\'histoire avec plusieurs figures portant son nom'
    },
    mi03: {
      badge: 'Icône du Tennis',
      prompt: 'Combien de titres du Grand Chelem en simple la superstar Serena Williams a-t-elle remportés au cours de sa carrière ?',
      options: ['23 titres du Grand Chelem', '5 titres du Grand Chelem', '10 titres du Grand Chelem', '2 titres du Grand Chelem'],
      tip: 'Serena Williams a gagné 23 titres du Grand Chelem en simple — le record absolu de l\'ère Open !',
      takeaway: 'Serena Williams a remporté 23 titres du Grand Chelem en simple'
    },
    mi04: {
      badge: 'Réflexe Rapide',
      prompt: 'La nageuse américaine Katie Ledecky est-elle célèbre pour dominer les courses de nage libre LONGUE DISTANCE (800 m et 1500 m) ?',
      options: ['Oui — reine du demi-fond/fond', 'Non — plongeon 10 m uniquement'],
      tip: 'Katie Ledecky a remporté plusieurs titres olympiques sur 800 m et 1500 m nage libre, souvent avec des longueurs d\'avance !',
      takeaway: 'Katie Ledecky domine les courses olympiques de nage libre longue distance'
    },
    mi05: {
      badge: 'Star du Football',
      prompt: 'La milieu espagnole Aitana Bonmatí a remporté le Ballon d\'Or Féminin et aidé l\'Espagne à gagner quel grand tournoi en 2023 ?',
      options: ['Coupe du Monde Féminine FIFA', 'Simple dames de Wimbledon', 'Finales NBA', 'Tour de France'],
      tip: 'Aitana Bonmatí a brillé avec l\'Espagne lors de leur victoire à la Coupe du Monde Féminine FIFA 2023 !',
      takeaway: 'Aitana Bonmatí a gagné la Coupe du Monde Féminine 2023 avec l\'Espagne et le Ballon d\'Or'
    },
    mi06: {
      badge: 'Star d\'Athlétisme',
      prompt: 'La Kényane Faith Kipyegon est triple championne olympique et détentrice du record du monde sur quelle course mythique ?',
      options: ['Le 1500 mètres', 'Le 100 m haies', 'Le lancer du poids', 'Le saut à la perche'],
      tip: 'Faith Kipyegon est devenue la première femme à remporter trois titres olympiques consécutifs sur 1500 m !',
      takeaway: 'Faith Kipyegon est triple championne olympique et recordwoman du monde du 1500 m'
    },
    mi07: {
      badge: 'Boom du Basket',
      prompt: 'Quelle basketteuse américaine a pulvérisé les records universitaires et fait exploser les audiences TV de la WNBA ?',
      options: ['Caitlin Clark', 'Faith Kipyegon', 'Nadia Comăneci', 'Lara Gut-Behrami'],
      tip: 'Les tirs lointains à 3 points et la vision de jeu de Caitlin Clark ont attiré des millions de nouveaux fans au basket féminin !',
      takeaway: 'Caitlin Clark a battu des records de points et fait bondir l\'audience du basket féminin'
    },
    mi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX légendes modernes du sprint ou du demi-fond en athlétisme dans cette liste.',
      options: ['Shelly-Ann Fraser-Pryce', 'Faith Kipyegon', 'Katie Ledecky', 'Serena Williams'],
      tip: 'La Jamaïcaine Shelly-Ann Fraser-Pryce (« Pocket Rocket ») domine le 100 m et la Kényane Faith Kipyegon règne sur le 1500 m !',
      takeaway: 'Shelly-Ann Fraser-Pryce et Faith Kipyegon sont des légendes modernes de l\'athlétisme'
    },
    mi09: {
      badge: 'Histoire Barkley',
      prompt: 'En 2024, l\'ultra-traileuse Jasmin Paris a encore marqué l\'histoire en devenant la première femme à finir quelle course mythique de 160 km ?',
      options: ['Les Barkley Marathons', 'Le Marathon de Boston', 'La finale du 100 m de Paris', 'Le 5 km de Londres'],
      tip: 'Jasmin Paris a vaincu les terribles Barkley Marathons dans le Tennessee avec seulement 99 secondes d\'avance sur la barrière des 60 h !',
      takeaway: 'Jasmin Paris est devenue la première femme à terminer les Barkley Marathons en 2024'
    },
    mi10: {
      badge: 'Record Spine Race',
      prompt: 'Quand Jasmin Paris a remporté la Spine Race (431 km) en 83 h 12, de combien a-t-elle battu le précédent record MASCULIN ?',
      options: ['De plus de 12 heures', 'De 10 secondes à peine', 'D\'une minute', 'Elle ne l\'a pas battu'],
      tip: 'Elle n\'a pas seulement gagné — elle a écrasé l\'ancien record masculin de plus de 12 heures dans le froid hivernal !',
      takeaway: 'Jasmin Paris a battu le record masculin de la Montane Spine Race de plus de 12 heures'
    },
    mi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les icônes sportives modernes est FAUSSE ?',
      options: ['Simone Biles concourt en natation', 'Serena Williams a 23 Grands Chelems', 'Katie Ledecky domine le 1500 m nage', 'Jasmin Paris a gagné la Spine Race'],
      tip: 'Simone Biles est une légende de la gymnastique — c\'est Katie Ledecky la star de la natation !',
      takeaway: 'Simone Biles est une légende de la gymnastique, pas de la natation'
    },
    mi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur Jasmin Paris est FAUSSE ?',
      options: ['Elle ne court que des sprints 100 m', 'Elle a gagné la Spine Race (431 km)', 'Elle tirait son lait aux ravitos', 'Elle a fini les Barkley Marathons'],
      tip: 'Jasmin Paris est une légende de l\'ultra-endurance en montagne (160 à 431 km) — pas une sprinteuse de 100 m !',
      takeaway: 'Jasmin Paris est une coureuse d\'ultra-endurance ayant conquis la Spine Race et les Barkley Marathons'
    },
    sg01: {
      badge: 'Sprinteuse Suisse',
      prompt: 'Quelle sprinteuse suisse est célèbre pour ses titres de championne d\'Europe du 200 m et championne du monde en salle du 60 m ?',
      options: ['Mujinga Kambundji', 'Martina Hingis', 'Sam Kerr', 'Bebe Vio'],
      tip: 'Mujinga Kambundji est l\'une des athlètes suisses les plus rapides de l\'histoire et une grande source d\'inspiration !',
      takeaway: 'Mujinga Kambundji est une sprinteuse suisse championne d\'Europe du 200 m et du monde en salle du 60 m'
    },
    sg02: {
      badge: 'Reine du Ski Suisse',
      prompt: 'Quelle skieuse alpine suisse a remporté le grand globe de cristal de Coupe du monde et l\'or olympique en Super-G ?',
      options: ['Lara Gut-Behrami', 'Nicola Spirig', 'Naomi Osaka', 'Ons Jabeur'],
      tip: 'La Tessinoise Lara Gut-Behrami est l\'une des plus grandes skieuses alpines de l\'histoire suisse !',
      takeaway: 'Lara Gut-Behrami est une championne olympique et de Coupe du monde suisse de ski alpin'
    },
    sg03: {
      badge: 'Réflexe Rapide',
      prompt: 'La SUISSE a-t-elle accueilli l\'Euro féminin de football UEFA 2025 dans plusieurs villes suisses ?',
      options: ['Oui — organisé en Suisse', 'Non — organisé en Australie'],
      tip: 'La Suisse a accueilli l\'UEFA Women\'s Euro 2025 dans des stades comme Genève, Bâle, Zurich et Berne !',
      takeaway: 'la Suisse a accueilli le championnat d\'Europe féminin de football UEFA Euro 2025'
    },
    sg04: {
      badge: 'Tennis Suisse',
      prompt: 'Quelle légende suisse du tennis est devenue la plus jeune N° 1 mondiale de l\'histoire à seulement 16 ans ?',
      options: ['Martina Hingis', 'Lara Gut-Behrami', 'Mujinga Kambundji', 'Manuela Schär'],
      tip: 'Martina Hingis a remporté 5 Grands Chelems en simple et 20 en double / double mixte !',
      takeaway: 'la Suissesse Martina Hingis est devenue la plus jeune N° 1 mondiale de tennis à 16 ans'
    },
    sg05: {
      badge: 'Triathlon Suisse',
      prompt: 'L\'athlète suisse Nicola Spirig a remporté l\'or olympique à Londres 2012 (et l\'argent à Rio 2016) dans quelle discipline à 3 sports ?',
      options: ['Triathlon (nage, vélo, course)', 'Ski alpin', 'Gymnastique artistique', 'Escrime en fauteuil'],
      tip: 'Nicola Spirig a gagné une médaille d\'or inoubliable à la photo-finish au triathlon des JO 2012 !',
      takeaway: 'la Suissesse Nicola Spirig a remporté l\'or olympique en triathlon en 2012'
    },
    sg06: {
      badge: 'Tennis Mondial',
      prompt: 'La joueuse tunisienne Ons Jabeur est entrée dans l\'histoire comme la première femme arabe et africaine à atteindre :',
      options: ['Une finale de Grand Chelem simple', 'Le sommet du mont Everest', 'Une finale olympique de natation', 'Le podium du Tour de France'],
      tip: 'Surnommée la « Ministre du Bonheur », Ons Jabeur a atteint trois finales de Grand Chelem (Wimbledon et US Open) !',
      takeaway: 'Ons Jabeur est la première femme arabe et africaine à atteindre une finale de Grand Chelem en simple'
    },
    sg07: {
      badge: 'Terrains de Sport',
      prompt: 'Observe les 3 terrains. Quel numéro correspond au sport où brillent l\'Australienne Sam Kerr et l\'Espagnole Aitana Bonmatí ?',
      options: ['Terrain 3', 'Terrain 1', 'Terrain 2', 'Aucun des terrains'],
      tip: 'Le Terrain 3 est un terrain de football — Sam Kerr et Aitana Bonmatí sont deux grandes stars du football mondial !',
      takeaway: 'Sam Kerr et Aitana Bonmatí sont des stars mondiales du football féminin'
    },
    sg08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX stars sportives suisses dans cette liste.',
      options: ['Lara Gut-Behrami', 'Mujinga Kambundji', 'Sam Kerr', 'Caitlin Clark'],
      tip: 'Lara Gut-Behrami (ski alpin) et Mujinga Kambundji (sprint) sont deux grandes fiertés du sport suisse !',
      takeaway: 'Lara Gut-Behrami et Mujinga Kambundji sont deux icônes du sport suisse'
    },
    sg09: {
      badge: 'Santé Mentale',
      prompt: 'La quadruple championne de Grand Chelem Naomi Osaka (Japon) a lancé un débat mondial dans le sport en parlant ouvertement de :',
      options: ['La santé mentale des athlètes', 'Changer la couleur des balles', 'Jouer uniquement en salle', 'Supprimer les arbitres de chaise'],
      tip: 'Naomi Osaka a contribué à briser le tabou de la santé mentale dans le sport de haut niveau !',
      takeaway: 'Naomi Osaka a remporté quatre Grands Chelems et défendu la santé mentale des athlètes'
    },
    sg10: {
      badge: 'Frise Chrono',
      prompt: 'Observe la frise en 3 époques. À quelle étape la Suisse a-t-elle accueilli l\'Euro féminin et le football féminin battu des records d\'affluence ?',
      options: ['Étape 3', 'Étape 1', 'Étape 2', 'Aucune des étapes'],
      tip: 'L\'Étape 3 (les années 2020) marque l\'essor actuel du sport féminin, dont l\'Euro 2025 en Suisse !',
      takeaway: 'l\'Euro féminin 2025 en Suisse est un temps fort de l\'essor du sport féminin dans les années 2020'
    },
    sg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association athlète suisse-sport est INCORRECTE ?',
      options: ['Nicola Spirig — Ski alpin', 'Lara Gut-Behrami — Ski alpin', 'Martina Hingis — Tennis', 'Mujinga Kambundji — Sprint'],
      tip: 'Nicola Spirig est championne olympique de TRIATHLON — c\'est Lara Gut-Behrami la star du ski alpin !',
      takeaway: 'Nicola Spirig est championne olympique de triathlon, pas de ski alpin'
    },
    sg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les stars mondiales du sport féminin est FAUSSE ?',
      options: ['Ons Jabeur joue au hockey sur glace', 'Sam Kerr est capitaine d\'Australie', 'Naomi Osaka a gagné 4 Grands Chelems', 'Martina Hingis fut N° 1 à 16 ans'],
      tip: 'Ons Jabeur est une pionnière tunisienne du tennis — pas une joueuse de hockey sur glace !',
      takeaway: 'Ons Jabeur est une joueuse de tennis tunisienne, pas une joueuse de hockey sur glace'
    },
    pa01: {
      badge: 'Paralympienne Suisse',
      prompt: 'Quelle légende suisse de la course en fauteuil a remporté les six grands marathons mondiaux et de nombreuses médailles paralympiques ?',
      options: ['Manuela Schär', 'Martina Hingis', 'Bebe Vio', 'Ellie Simmonds'],
      tip: 'La Suissesse Manuela Schär est l\'une des plus grandes marathoniennes en fauteuil de l\'histoire !',
      takeaway: 'la Paralympienne suisse Manuela Schär a gagné les six grands marathons mondiaux en fauteuil'
    },
    pa02: {
      badge: 'Escrime Fauteuil',
      prompt: 'La championne paralympique italienne Bebe Vio est célèbre dans le monde entier pour dominer quel sport adapté très rapide ?',
      options: ['L\'escrime en fauteuil', 'Le basket en fauteuil', 'Le ski alpin adapté', 'La para-natation'],
      tip: 'Bebe Vio a perdu ses quatre membres suite à une méningite enfant et a remporté plusieurs titres paralympiques en escrime fauteuil !',
      takeaway: 'Bebe Vio est une championne paralympique italienne d\'escrime en fauteuil'
    },
    pa03: {
      badge: 'Jeune Championne',
      prompt: 'La para-nageuse britannique Ellie Simmonds a ébloui les Jeux Paralympiques de Pékin 2008 en gagnant deux médailles d\'or à quel âge ?',
      options: ['13 ans', '28 ans', '35 ans', '21 ans'],
      tip: 'À seulement 13 ans — l\'âge de beaucoup de collégiens — Ellie Simmonds est devenue double championne paralympique !',
      takeaway: 'Ellie Simmonds a remporté deux médailles d\'or paralympiques en natation à seulement 13 ans'
    },
    pa04: {
      badge: 'Réflexe Rapide',
      prompt: 'Les athlètes paralympiques peuvent-ils participer À LA FOIS aux Jeux Paralympiques d\'été et d\'hiver ?',
      options: ['Oui — comme Oksana Masters !', 'Non — strictement interdit'],
      tip: 'Oksana Masters a remporté des médailles paralympiques d\'ÉTÉ (aviron, cyclisme) ET d\'HIVER (ski de fond, biathlon) !',
      takeaway: 'Oksana Masters a remporté des médailles aux Jeux Paralympiques d\'été et d\'hiver'
    },
    pa05: {
      badge: 'Icône Multi-Sports',
      prompt: 'La Paralympienne américaine Oksana Masters a gagné des médailles dans QUATRE sports — aviron, cyclisme, biathlon et :',
      options: ['Ski de fond', 'Tennis en simple', 'Gymnastique artistique', 'Football'],
      tip: 'Oksana Masters est l\'une des athlètes les plus polyvalentes au monde, titrée en sports d\'été comme d\'hiver !',
      takeaway: 'Oksana Masters a remporté des médailles paralympiques en aviron, cyclisme, biathlon et ski de fond'
    },
    pa06: {
      badge: 'Légende Fauteuil',
      prompt: 'Combien de médailles d\'OR paralympiques la coureuse en fauteuil britannique Dame Tanni Grey-Thompson a-t-elle remportées ?',
      options: ['11 médailles d\'or', '1 médaille d\'or', '3 médailles d\'or', '2 médailles d\'or'],
      tip: 'Dame Tanni Grey-Thompson a remporté 11 titres paralympiques (16 médailles au total) et milite pour le sport inclusif !',
      takeaway: 'Dame Tanni Grey-Thompson a gagné 11 médailles d\'or paralympiques en course en fauteuil'
    },
    pa07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX légendes de la course en fauteuil dans cette liste.',
      options: ['Manuela Schär', 'Tanni Grey-Thompson', 'Ellie Simmonds', 'Bebe Vio'],
      tip: 'La Suissesse Manuela Schär et la Britannique Tanni Grey-Thompson sont deux icônes de la piste et du marathon en fauteuil !',
      takeaway: 'Manuela Schär et Tanni Grey-Thompson sont deux légendes de la course en fauteuil'
    },
    pa08: {
      badge: 'Sport Adapté',
      prompt: 'Pourquoi les compétitions paralympiques utilisent-elles un système de « CLASSIFICATION » des athlètes ?',
      options: ['Assurer une compétition équitable', 'Choisir qui a le plus beau maillot', 'Classer uniquement par âge', 'Choisir le prochain pays hôte'],
      tip: 'La classification regroupe les athlètes aux capacités similaires pour que la technique, la forme et la tactique fassent la différence !',
      takeaway: 'la classification paralympique assure l\'équité en regroupant les athlètes selon leurs capacités'
    },
    pa09: {
      badge: 'Terrains de Sport',
      prompt: 'Observe les 3 terrains. Quel numéro correspond aux courses sur piste dominées par la Paralympienne suisse Manuela Schär ?',
      options: ['Terrain 1', 'Terrain 2', 'Terrain 3', 'Aucun des terrains'],
      tip: 'Le Terrain 1 est une piste d\'athlétisme — Manuela Schär a dominé la piste et le marathon en fauteuil dans le monde entier !',
      takeaway: 'Manuela Schär a dominé la piste et le marathon en fauteuil dans le monde entier'
    },
    pa10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons dont les athlètes féminines paralympiques transforment positivement la société.',
      options: ['Briser les préjugés sur le handicap', 'Inspirer l\'EPS adaptée et l\'inclusion', 'Décourager les débutants d\'essayer', 'Remplacer tous les sports olympiques'],
      tip: 'Les Paralympiennes montrent tout ce qui est possible avec de la détermination et du matériel adapté, rendant le sport plus inclusif !',
      takeaway: 'les femmes paralympiques brisent les préjugés et inspirent le sport inclusif dans le monde entier'
    },
    pa11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les héroïnes paralympiques est FAUSSE ?',
      options: ['Oksana Masters ne fait que l\'hiver', 'Manuela Schär vient de Suisse', 'Bebe Vio fait de l\'escrime fauteuil', 'Ellie Simmonds a gagné l\'or à 13 ans'],
      tip: 'Oksana Masters est célèbre pour ses médailles d\'ÉTÉ (aviron, cyclisme) ET d\'HIVER (ski, biathlon) !',
      takeaway: 'Oksana Masters concourt et gagne des médailles aux Jeux Paralympiques d\'été et d\'hiver'
    },
    pa12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le sport paralympique est FAUSSE ?',
      options: ['Les Paralympiens ne sont pas d\'élite', 'La classification garantit l\'équité', 'Le matériel adapté crée la vitesse', 'Les Paralympiques suivent les JO'],
      tip: 'Les Paralympiens s\'entraînent aussi intensément que les Olympiens et atteignent des vitesses et niveaux tactiques incroyables !',
      takeaway: 'les Paralympiens sont des athlètes d\'élite qui s\'entraînent intensément au plus haut niveau'
    },
    cg01: {
      badge: 'Parité Olympique',
      prompt: 'Observe le graphique de participation olympique. Quelle paire de barres numérotée représente les Jeux historiques de Paris 2024 ?',
      options: ['Paire 3', 'Paire 1', 'Paire 2', 'Aucune des barres'],
      tip: 'La Paire 3 montre la parité totale 50/50 — atteinte pour la toute première fois de l\'histoire olympique à Paris 2024 !',
      takeaway: 'Paris 2024 a été les premiers Jeux Olympiques de l\'histoire à atteindre la parité 50/50'
    },
    cg02: {
      badge: 'Égalité des Primes',
      prompt: 'En quelle année WIMBLEDON a-t-il enfin accordé des primes égales aux femmes et aux hommes (dernier Grand Chelem à le faire) ?',
      options: ['2007', '1920', '1950', '1899'],
      tip: 'Après des décennies de combat mené par Billie Jean King et Venus Williams, Wimbledon a égalisé les primes en 2007 !',
      takeaway: 'Wimbledon a accordé des primes égales aux femmes et aux hommes en 2007'
    },
    cg03: {
      badge: 'Talent Caché',
      prompt: 'Sally Ride fut la première Américaine dans l\'espace ! Dans quel sport était-elle classée au niveau national avant l\'astrophysique ?',
      options: ['Le tennis', 'Le hockey sur glace', 'Le lancer du poids', 'Le snowboard'],
      tip: 'Sally Ride jouait au tennis à Stanford et Billie Jean King l\'avait même encouragée à passer pro avant qu\'elle choisisse la NASA !',
      takeaway: 'l\'astronaute Sally Ride était une joueuse de tennis classée au niveau national'
    },
    cg04: {
      badge: 'Réflexe Rapide',
      prompt: 'Les stades et audiences TV mondiales de la Coupe du Monde Féminine FIFA ont-ils battu tous les records lors des dernières éditions ?',
      options: ['Oui — records de public & TV', 'Non — les audiences baissent'],
      tip: 'Près de 2 millions de spectateurs ont rempli les stades en 2023 et des milliards de personnes ont suivi à la TV !',
      takeaway: 'la Coupe du Monde Féminine FIFA a battu tous les records d\'affluence et d\'audience TV'
    },
    cg05: {
      badge: 'Histoire Olympique',
      prompt: 'Observe le graphique de participation olympique. Quelle paire de barres représente Paris 1900, quand les femmes ont participé pour la 1re fois ?',
      options: ['Paire 1', 'Paire 2', 'Paire 3', 'Aucune des barres'],
      tip: 'La Paire 1 montre environ 2 % de femmes seulement — 22 femmes sur près de 1 000 athlètes en 1900 !',
      takeaway: 'les femmes représentaient seulement 2 % des athlètes olympiques en 1900 contre 50 % à Paris 2024'
    },
    cg06: {
      badge: 'Talent Caché',
      prompt: 'La célèbre romancière policière Agatha Christie fut aussi en 1922 une pionnière de quel sport nautique surprenant ?',
      options: ['Le surf debout', 'Le plongeon synchronisé', 'Le water-polo', 'L\'aviron en huit'],
      tip: 'Agatha Christie est tombée amoureuse du surf en Afrique du Sud et à Hawaï en 1922, devenant l\'une des premières Britanniques à surfer debout !',
      takeaway: 'l\'autrice Agatha Christie fut l\'une des premières femmes britanniques à surfer debout en 1922'
    },
    cg07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX femmes célèbres de la Mode et du Cinéma ayant aussi concouru à haut niveau en Patinage Artistique ou Tir à l\'Arc.',
      options: ['Vera Wang (Patinage artistique)', 'Geena Davis (Sélections JO Tir à l\'arc)', 'Mary Shelley (Ski alpin)', 'Marie Curie (Basket pro)'],
      tip: 'La créatrice Vera Wang a disputé les championnats US de patinage (1968) et l\'actrice Geena Davis les demi-finales des sélections olympiques US de tir à l\'arc !',
      takeaway: 'Vera Wang a concouru en patinage artistique et Geena Davis aux sélections olympiques de tir à l\'arc'
    },
    cg08: {
      badge: 'Frise Chrono',
      prompt: 'Observe la frise en 3 époques. À quelle étape les femmes ont-elles participé pour la 1re fois aux JO modernes (en tout petit nombre) ?',
      options: ['Étape 1', 'Étape 2', 'Étape 3', 'Aucune des étapes'],
      tip: 'À l\'Étape 1 (début 1900), les femmes sont entrées aux JO modernes à Paris 1900, ne représentant qu\'environ 2 % des athlètes !',
      takeaway: 'les femmes ont participé pour la première fois aux JO modernes au début des années 1900 (~2 %)'
    },
    cg09: {
      badge: 'Arts & Résilience',
      prompt: 'L\'artiste mexicaine Frida Kahlo a transformé une grave blessure en art majeur (comme Mary Shelley écrivant Frankenstein au bord du Léman à 18 ans). Quel groupe en EPS partage cette résilience physique ?',
      options: ['Athlètes paralympiques & adaptés', 'Uniquement les speakers de stade', 'Les personnes qui ne bougent jamais', 'Uniquement les caddies de golf'],
      tip: 'Comme Frida Kahlo a transformé l\'adversité physique en chef-d\'œuvre, les Paralympiennes comme Oksana Masters et Bebe Vio brillent au sommet !',
      takeaway: 'la résilience de Frida Kahlo relie les Arts directement aux athlètes paralympiques et adaptés'
    },
    cg10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX pionnières des Sciences ou de l\'Actualité qui ont brisé des barrières — comme Billie Jean King au tennis.',
      options: ['Marie Curie & Katherine Johnson', 'Malala Yousafzai & Viola Amherd', 'Ignorer l\'égalité des chances', 'Interdire l\'école aux filles'],
      tip: 'Marie Curie en Sciences, Katherine Johnson à la NASA, Malala Yousafzai pour l\'éducation ou Billie Jean King au tennis ouvrent la voie !',
      takeaway: 'les pionnières du sport rejoignent celles des Sciences et de la société comme Marie Curie, Katherine Johnson et Malala'
    },
    cg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le sport féminin dans la société est FAUSSE ?',
      options: ['Paris 1900 avait la parité 50/50', 'Paris 2024 a atteint la parité 50/50', 'Wimbledon a égalisé primes en 2007', 'La visibilité inspire les jeunes filles'],
      tip: 'Paris 1900 ne comptait que ~2 % de femmes — il a fallu 124 ans pour atteindre la parité 50/50 à Paris 2024 !',
      takeaway: 'c\'est Paris 2024 — et non Paris 1900 — qui a atteint la parité 50/50 aux Jeux Olympiques'
    },
    cg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association talent sportif caché est INCORRECTE ?',
      options: ['Agatha Christie — Hockey olympique', 'Sally Ride — Tennis niveau national', 'Vera Wang — Patinage artistique US', 'Geena Davis — Sélections tir à l\'arc'],
      tip: 'Agatha Christie était une pionnière du SURF debout en 1922 — pas une joueuse de hockey sur glace !',
      takeaway: 'Agatha Christie était une pionnière du surf, tandis que Sally Ride, Vera Wang et Geena Davis ont brillé en tennis, patinage et tir à l\'arc'
    }
  }
};
