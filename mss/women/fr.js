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
    heroDesc: "60 questions d'EPS sur 5 axes célébrant les pionnières, icônes actuelles, stars suisses et paralympiques. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour PowerPoint !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance sur les Femmes dans le Sport ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Femmes dans le Sport →',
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
    diaryHeader: "🏅 Femmes dans le Sport — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Sciences, Arts, Actualité, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Des pionnières comme Billie Jean King se relient à Marie Curie en Sciences et Malala en Actualité, et Frida Kahlo relie les Arts aux athlètes paralympiques...",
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
    modern_icons: '2. Icônes Actuelles & Légendes (12)',
    swiss_global: '3. Stars Suisses & Mondiales (12)',
    paralympic: '4. Héroïnes Paralympiques (12)',
    changing_game: '5. Changer le Jeu & Au-Delà (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🌟', title: 'Détective de Leadership', prompt: "Observe la classe pendant 20 secondes et repère UN élève qui montre l'exemple ou encourage un coéquipier. Remarque ce qu'il dit ou fait !" },
    { emoji: '🏅', title: 'Modèle Inspirant', prompt: "Pense à une sportive que tu admires (de ce quiz ou d'un autre sport) et choisis UNE qualité — comme la persévérance ou l'esprit d'équipe — à appliquer en EPS." },
    { emoji: '🎯', title: 'Analyse Technique', prompt: "Observe un camarade réaliser un geste pendant 20 secondes et repère UN détail technique qu'il réussit très bien." },
    { emoji: '🔗', title: 'Étincelle Interdisciplinaire', prompt: "Réfléchis 20 secondes : quelle femme de Sciences, des Arts ou de l'Actualité te fait le plus penser à une athlète de ce quiz, et pourquoi ?" }
  ],

  // 4. Quick Reference Playbook (Stylised 5-Card HTML)
  playbookHtml: `
    <!-- 1. Trailblazers & Firsts -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🚀</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Briser les barrières</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Pionnières &amp; Premières</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🚴 Beryl Burton (25× BBAR)</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🏃 Kathrine Switzer (#261)</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🎾 Billie Jean King</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🔟 Nadia Comăneci</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Beryl Burton :</strong> A remporté le titre cycliste britannique BBAR <strong>25 années de suite (1959–1983)</strong> et battu le record du monde <em>masculin</em> des 12 heures en 1967 (277,25 miles) !</li>
        <li>• <strong>Kathrine Switzer (1967) &amp; Billie Jean King (1973) :</strong> Switzer fut la première femme officiellement inscrite au Marathon de Boston ; King a fondé la WTA et lutté pour l'égalité des primes.</li>
        <li>• <strong>Grandes premières :</strong> <strong>Alice Coachman</strong> (or olympique 1948), <strong>Wilma Rudolph</strong> (3 ors en sprint, 1960), <strong>Junko Tabei</strong> (Everest, 1975) et <strong>Nadia Comăneci</strong> (10 parfait, 1976).</li>
      </ul>
    </div>

    <!-- 2. Modern Icons & GOATs -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">👑</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Repousser les limites</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Icônes Actuelles &amp; Légendes</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🏔️ Jasmin Paris (Spine &amp; Barkley)</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🤸 Simone Biles</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🎾 Serena Williams (23 GC)</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Jasmin Paris :</strong> A remporté la Spine Race (268 miles) au scratch en 2019 (battant le record masculin de plus de 12 h tout en tirant son lait aux ravitaillements) et est devenue en 2024 la première femme à finir les <strong>Barkley Marathons</strong> (à 99s de la limite).</li>
        <li>• <strong>Simone Biles &amp; Serena Williams :</strong> Biles est la gymnaste la plus titrée de l'histoire ; Williams a gagné 23 titres du Grand Chelem en simple.</li>
        <li>• <strong>Autres championnes :</strong> <strong>Katie Ledecky</strong> (nage libre longue distance), <strong>Aitana Bonmatí</strong> (Coupe du Monde &amp; Ballon d'Or), <strong>Faith Kipyegon</strong> (1500m), <strong>Shelly-Ann Fraser-Pryce</strong> (100m) et <strong>Caitlin Clark</strong> (basketball).</li>
      </ul>
    </div>

    <!-- 3. Swiss & Global Stars -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🇨🇭</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Héroïnes proches de nous</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Stars Suisses &amp; Mondiales</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🎿 Lara Gut-Behrami</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">⚡ Mujinga Kambundji</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">⚽ Euro 2025 en Suisse</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Icônes suisses :</strong> <strong>Martina Hingis</strong> (n° 1 mondiale à 16 ans), <strong>Lara Gut-Behrami</strong> (ski alpin), <strong>Mujinga Kambundji</strong> (or européen 200m &amp; mondial 60m) et <strong>Nicola Spirig</strong> (or olympique en triathlon).</li>
        <li>• <strong>Euro féminin UEFA 2025 :</strong> Organisé en Suisse, notamment à Genève, Bâle, Zurich et Berne.</li>
        <li>• <strong>Stars mondiales :</strong> <strong>Naomi Osaka</strong> (4 Grands Chelems &amp; santé mentale), <strong>Sam Kerr</strong> (football australien) et <strong>Ons Jabeur</strong> (première femme arabe et africaine en finale de Grand Chelem).</li>
      </ul>
    </div>

    <!-- 4. Paralympic & Adaptive Heroes -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">♿</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Courage &amp; Maîtrise</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Héroïnes Paralympiques</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🇨🇭 Manuela Schär</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🏅 Oksana Masters (Été &amp; Hiver)</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🤺 Bebe Vio &amp; Ellie Simmonds</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Manuela Schär (Suisse) :</strong> Légende de la course en fauteuil roulant, vainqueure des six World Marathon Majors et multiple médaillée paralympique.</li>
        <li>• <strong>Oksana Masters :</strong> Médaillée aux <strong>Jeux Paralympiques d'été ET d'hiver</strong> (aviron, cyclisme, ski de fond &amp; biathlon).</li>
        <li>• <strong>Autres légendes :</strong> <strong>Bebe Vio</strong> (escrime fauteuil), <strong>Ellie Simmonds</strong> (double or à 13 ans) et <strong>Dame Tanni Grey-Thompson</strong> (11 ors). La classification garantit l'équité.</li>
      </ul>
    </div>

    <!-- 5. Changing the Game & Beyond -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🌍</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Parité &amp; Liens Interdisciplinaires</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Changer le Jeu &amp; Au-Delà</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">⚖️ Parité 50/50 Paris 2024</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🎾 Wimbledon Égalité (2007)</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">✨ Talents Sportifs Cachés</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Étapes de parité :</strong> De ~2 % de femmes à Paris 1900 à <strong>50/50 à Paris 2024</strong> ; Wimbledon a égalisé les primes en <strong>2007</strong>.</li>
        <li>• <strong>Au-delà du sport :</strong> <strong>Marie Curie</strong>, <strong>Katherine Johnson</strong>, <strong>Malala Yousafzai</strong>, <strong>Viola Amherd</strong>, <strong>Frida Kahlo</strong> &amp; <strong>Mary Shelley</strong> (a écrit <em>Frankenstein</em> au bord du Léman à 18 ans !).</li>
        <li>• <strong>Talents cachés :</strong> <strong>Sally Ride</strong> (tennis classé), <strong>Agatha Christie</strong> (surfeuse debout en 1922 !), <strong>Vera Wang</strong> (patinage artistique) et <strong>Geena Davis</strong> (sélections olympiques de tir à l'arc).</li>
      </ul>
    </div>
  `,

  // 5. All 60 Translated Questions (Keyed by ID, same option order & answer index)
  questions: {
    // --- 1. TRAILBLAZERS & FIRSTS ---
    tr01: {
      badge: 'Légende du Cyclisme',
      prompt: 'La cycliste britannique Beryl Burton a remporté la difficile compétition British Best All-Rounder (BBAR) pendant combien d\'années CONSÉCUTIVES (1959–1983) ?',
      options: ['25 ans de suite', '5 ans de suite', '10 ans de suite', '2 ans de suite'],
      tip: "Beryl Burton a dominé le BBAR pendant 25 années consécutives — l'une des plus longues séries de victoires de tout le sport !",
      takeaway: 'Beryl Burton a remporté la compétition cycliste British Best All-Rounder (BBAR) pendant 25 ans de suite'
    },
    tr02: {
      badge: 'Repère Chronologique',
      prompt: 'Regarde la frise en 3 époques. À quelle étape Billie Jean King a-t-elle gagné la « Bataille des Sexes » et Nadia Comăneci obtenu le premier 10 parfait olympique ?',
      options: ['Étape 2', 'Étape 1', 'Étape 3', 'Aucune de ces étapes'],
      tip: 'Billie Jean King (1973) et Nadia Comăneci (1976) ont toutes deux marqué l\'histoire à l\'Étape 2 (les années 1970) !',
      takeaway: "Billie Jean King et Nadia Comăneci ont toutes deux marqué l'histoire olympique et du tennis dans les années 1970"
    },
    tr03: {
      badge: 'Marathon de Boston',
      prompt: 'En 1967, Kathrine Switzer est devenue la première femme à courir quelle célèbre course en tant que participante officiellement inscrite (dossard #261) ?',
      options: ['Le Marathon de Boston', 'Le Tour de France', 'La finale de Wimbledon', 'La Spine Race'],
      tip: "Même lorsqu'un officiel a tenté de la sortir de la course, Kathrine Switzer a terminé et aidé à ouvrir les marathons aux femmes !",
      takeaway: 'Kathrine Switzer est devenue la première femme officiellement inscrite à courir le Marathon de Boston en 1967'
    },
    tr04: {
      badge: 'Choix Rapide',
      prompt: "L'alpiniste japonaise Junko Tabei est-elle devenue la première femme à atteindre le sommet du mont Everest en 1975 ?",
      options: ['Oui — première femme en 1975', 'Non — pas avant 2005'],
      tip: "Junko Tabei a atteint le sommet de l'Everest en mai 1975 — même après avoir survécu à une avalanche durant l'ascension !",
      takeaway: "Junko Tabei est devenue la première femme à atteindre le sommet de l'Everest en 1975"
    },
    tr05: {
      badge: 'Pionnière Égalité',
      prompt: 'La légende du tennis Billie Jean King a remporté la célèbre « Bataille des Sexes » en 1973 et s\'est battue sans relâche pour :',
      options: ['L\'égalité des primes et la création de la WTA', 'Interdire les courts en gazon', 'Jouer uniquement avec des raquettes en bois', 'Raccourcir les matchs de tennis'],
      tip: 'Billie Jean King a fondé la Women\'s Tennis Association (WTA) et défendu l\'égalité des primes en Grand Chelem !',
      takeaway: 'Billie Jean King a fondé la WTA et lutté pour l\'égalité des primes dans le tennis'
    },
    tr06: {
      badge: 'Première Olympique',
      prompt: 'Aux Jeux Olympiques de Londres 1948, la sauteuse en hauteur Alice Coachman est devenue la première femme noire de l\'histoire à :',
      options: ['Remporter une médaille d\'or olympique', 'Traverser la Manche à la nage', 'Gravir le mont Everest', 'Jouer en Coupe du Monde'],
      tip: 'Alice Coachman a franchi 1,68 m en hauteur en 1948 pour devenir la première femme noire championne olympique !',
      takeaway: 'Alice Coachman est devenue la première femme noire à remporter une médaille d\'or olympique en 1948'
    },
    tr07: {
      badge: 'Légende du Sprint',
      prompt: 'La sprinteuse américaine Wilma Rudolph a surmonté la polio dans son enfance pour remporter TROIS médailles d\'or lors de quel événement de 1960 ?',
      options: ['Les Jeux Olympiques de Rome', 'Les Jeux Olympiques d\'hiver', 'Le Tour de France', 'Wimbledon'],
      tip: 'Les médecins avaient dit à Wilma Rudolph qu\'elle ne marcherait peut-être jamais — elle a gagné 3 ors olympiques en sprint en 1960 !',
      takeaway: 'Wilma Rudolph a surmonté la polio pour gagner trois médailles d\'or olympiques en sprint en 1960'
    },
    tr08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX grandes avancées pour les femmes dans le sport qui ont eu lieu dans les années 1970.',
      options: ['Le 10 parfait de Nadia Comăneci', 'L\'ascension de l\'Everest par Junko Tabei', 'La parité 50/50 aux JO de Paris 2024', 'L\'Euro féminin UEFA en Suisse'],
      tip: 'Les années 1970 ont été décisives — avec Billie Jean King (1973), Junko Tabei (1975) et Nadia Comăneci (1976) !',
      takeaway: "le 10 parfait de Nadia Comăneci et l'Everest par Junko Tabei sont des exploits majeurs des années 1970"
    },
    tr09: {
      badge: 'Exploit Beryl Burton',
      prompt: 'En 1967, Beryl Burton a parcouru 277,25 miles en 12 heures à vélo. Qu\'est-ce qui a rendu ce record incroyable ?',
      options: ['Elle a battu le record du monde MASCULIN', 'Elle roulait sur un monocycle', 'C\'était en salle sur de la glace', 'Son vélo avait un moteur'],
      tip: 'La distance de Beryl Burton en 1967 a battu le record masculin et est restée invaincue par TOUS les cyclistes pendant deux ans !',
      takeaway: 'le record cycliste des 12 heures de Beryl Burton en 1967 a battu le record masculin pendant deux ans'
    },
    tr10: {
      badge: 'Associer le Terrain',
      prompt: 'Regarde les 3 terrains de sport. Quel terrain numéroté correspond au sport où Billie Jean King et Serena Williams ont gagné des Grands Chelems ?',
      options: ['Terrain 2', 'Terrain 1', 'Terrain 3', 'Les trois terrains'],
      tip: 'Le Terrain 2 est un court avec filet — Billie Jean King et Serena Williams ont toutes deux transformé le tennis !',
      takeaway: 'Billie Jean King et Serena Williams ont toutes deux marqué l\'histoire du tennis'
    },
    tr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la légende du cyclisme Beryl Burton est FAUSSE ?',
      options: ['Elle n\'a gagné le BBAR qu\'une seule fois', 'Elle a gagné le BBAR 25 ans de suite', 'Elle a établi un record sur 12 heures en 1967', 'Son record de 1967 a battu le record masculin'],
      tip: 'Beryl Burton n\'a pas gagné qu\'une fois — elle a remporté le British Best All-Rounder 25 années consécutives de 1959 à 1983 !',
      takeaway: 'Beryl Burton a remporté le BBAR 25 années de suite, pas une seule fois'
    },
    tr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association pionnière-exploit est INCORRECTE ?',
      options: ['Kathrine Switzer — premier 10 parfait', 'Nadia Comăneci — premier 10 parfait', 'Junko Tabei — première femme sur l\'Everest', 'Alice Coachman — or olympique 1948'],
      tip: 'Kathrine Switzer a couru le Marathon de Boston 1967 — c\'est Nadia Comăneci qui a obtenu le premier 10 parfait olympique !',
      takeaway: 'Kathrine Switzer a marqué le Marathon de Boston, tandis que Nadia Comăneci a obtenu le premier 10 parfait'
    },

    // --- 2. MODERN ICONS & GOATS ---
    mi01: {
      badge: 'Légende Ultra',
      prompt: 'En 2019, la vétérinaire britannique Jasmin Paris est devenue la première femme à gagner la terrible Montane Spine Race (268 miles) au scratch — tout en faisant QUOI aux ravitaillements ?',
      options: ['Tirer son lait pour son bébé', 'Écrire un roman sur ordinateur', 'Cuisiner pour tous les coureurs', 'Jouer aux échecs avec les juges'],
      tip: 'Jasmin Paris a pulvérisé le record général de plus de 12 heures tout en s\'arrêtant aux postes pour tirer son lait pour sa petite fille !',
      takeaway: 'Jasmin Paris a gagné la Spine Race (268 miles) au scratch en 2019 tout en tirant son lait aux ravitaillements'
    },
    mi02: {
      badge: 'Reine de la Gym',
      prompt: 'Quelle gymnaste américaine est la plus titrée de l\'histoire et possède plusieurs éléments ultra-difficiles officiellement nommés d\'après elle ?',
      options: ['Simone Biles', 'Katie Ledecky', 'Caitlin Clark', 'Sam Kerr'],
      tip: 'Simone Biles a cinq éléments de gymnastique portant son nom au saut, au sol et à la poutre !',
      takeaway: 'Simone Biles est la gymnaste la plus titrée de l\'histoire avec plusieurs éléments à son nom'
    },
    mi03: {
      badge: 'Icône du Tennis',
      prompt: 'Combien de titres du Grand Chelem en simple la superstar du tennis Serena Williams a-t-elle remportés durant sa carrière ?',
      options: ['23 titres du Grand Chelem', '5 titres du Grand Chelem', '10 titres du Grand Chelem', '2 titres du Grand Chelem'],
      tip: 'Serena Williams a gagné 23 titres du Grand Chelem en simple — un record dans l\'ère Open !',
      takeaway: 'Serena Williams a remporté 23 titres du Grand Chelem en simple dans sa carrière'
    },
    mi04: {
      badge: 'Choix Rapide',
      prompt: 'La nageuse américaine Katie Ledecky est-elle célèbre pour dominer les courses de nage libre LONGUE DISTANCE (comme le 800m et le 1500m) ?',
      options: ['Oui — reine de la nage longue distance', 'Non — elle ne fait que du plongeon à 10m'],
      tip: 'Katie Ledecky a remporté plusieurs titres olympiques sur 800m et 1500m nage libre, souvent avec une large avance !',
      takeaway: 'Katie Ledecky est célèbre pour dominer la nage libre longue distance aux Jeux Olympiques'
    },
    mi05: {
      badge: 'Star du Football',
      prompt: 'La milieu espagnole Aitana Bonmatí a remporté le Ballon d\'Or féminin et aidé l\'Espagne à gagner quel immense tournoi en 2023 ?',
      options: ['La Coupe du Monde féminine FIFA', 'Wimbledon en simple', 'Les finales NBA', 'Le Tour de France'],
      tip: 'Aitana Bonmatí a brillé avec l\'Espagne lors de son sacre à la Coupe du Monde féminine FIFA 2023 !',
      takeaway: 'Aitana Bonmatí a aidé l\'Espagne à gagner la Coupe du Monde féminine 2023 et remporté le Ballon d\'Or'
    },
    mi06: {
      badge: 'Star de la Piste',
      prompt: 'La star kényane Faith Kipyegon est triple championne olympique et détentrice du record du monde sur quelle distance mythique ?',
      options: ['Le 1500 mètres', 'Le 100m haies', 'Le lancer du poids', 'Le saut à la perche'],
      tip: 'Faith Kipyegon est devenue la première femme à remporter trois titres olympiques consécutifs sur 1500m !',
      takeaway: 'Faith Kipyegon est triple championne olympique et recordwoman du monde du 1500m'
    },
    mi07: {
      badge: 'Boom du Basket',
      prompt: 'Quelle star américaine du basketball a pulvérisé les records universitaires et déclenché une explosion d\'audience en WNBA ?',
      options: ['Caitlin Clark', 'Faith Kipyegon', 'Nadia Comăneci', 'Lara Gut-Behrami'],
      tip: 'Les tirs à trois points lointains et la vision de jeu de Caitlin Clark ont attiré des millions de nouveaux fans !',
      takeaway: 'Caitlin Clark a battu des records de points et fait exploser l\'audience du basketball féminin'
    },
    mi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX légendes actuelles de la course sur piste (sprint ou demi-fond) dans cette liste.',
      options: ['Shelly-Ann Fraser-Pryce', 'Faith Kipyegon', 'Katie Ledecky', 'Serena Williams'],
      tip: 'La Jamaïcaine Shelly-Ann Fraser-Pryce (« Pocket Rocket ») domine le 100m, et la Kényane Faith Kipyegon règne sur le 1500m !',
      takeaway: 'Shelly-Ann Fraser-Pryce et Faith Kipyegon sont des légendes modernes de l\'athlétisme'
    },
    mi09: {
      badge: 'Histoire Barkley',
      prompt: 'En 2024, l\'ultra-traileuse Jasmin Paris a encore marqué l\'histoire en devenant la première femme à terminer quelle course mythique de 100 miles ?',
      options: ['Les Barkley Marathons', 'Le Marathon de Boston', 'La finale du 100m à Paris', 'Le 5 km de Londres'],
      tip: 'Jasmin Paris a vaincu les redoutables Barkley Marathons dans le Tennessee avec seulement 99 secondes d\'avance sur la barrière des 60 heures !',
      takeaway: 'Jasmin Paris est devenue la première femme à terminer les Barkley Marathons en 2024 à 99 secondes de la limite'
    },
    mi10: {
      badge: 'Record Spine Race',
      prompt: 'Quand Jasmin Paris a remporté la Spine Race (268 miles) en 83 h 12 min, de combien a-t-elle battu le précédent record MASCULIN ?',
      options: ['De plus de 12 heures', 'De 10 secondes seulement', 'D\'une minute', 'Elle ne l\'a pas battu'],
      tip: 'Elle n\'a pas seulement gagné — elle a pulvérisé le record masculin de plus de 12 heures en plein hiver !',
      takeaway: 'Jasmin Paris a battu le record masculin de la Montane Spine Race de plus de 12 heures'
    },
    mi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les icônes sportives modernes est FAUSSE ?',
      options: ['Simone Biles concourt en natation', 'Serena Williams a gagné 23 Grands Chelems', 'Katie Ledecky domine le 1500m nage libre', 'Jasmin Paris a remporté la Spine Race'],
      tip: 'Simone Biles est une légende de la gymnastique — c\'est Katie Ledecky la star de la natation !',
      takeaway: 'Simone Biles est une légende de la gymnastique, pas de la natation'
    },
    mi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur Jasmin Paris est FAUSSE ?',
      options: ['Elle court uniquement le 100m sur piste', 'Elle a gagné la Spine Race (268 miles)', 'Elle a tiré son lait aux ravitaillements', 'Elle a terminé les Barkley Marathons'],
      tip: 'Jasmin Paris est une légende de l\'ultra-endurance sur 100 à 268 miles en montagne — pas une sprinteuse de 100m !',
      takeaway: 'Jasmin Paris est une coureuse d\'ultra-endurance qui a conquis la Spine Race et les Barkley Marathons'
    },

    // --- 3. SWISS & GLOBAL STARS ---
    sg01: {
      badge: 'Star Suisse du Sprint',
      prompt: 'Quelle sprinteuse suisse est célèbre pour avoir remporté l\'or européen sur 200m et l\'or mondial en salle sur 60m ?',
      options: ['Mujinga Kambundji', 'Martina Hingis', 'Sam Kerr', 'Bebe Vio'],
      tip: 'Mujinga Kambundji est l\'une des athlètes suisses les plus rapides de l\'histoire et une grande source d\'inspiration !',
      takeaway: 'Mujinga Kambundji est une sprinteuse suisse championne d\'Europe du 200m et du monde en salle du 60m'
    },
    sg02: {
      badge: 'Reine Suisse du Ski',
      prompt: 'Quelle skieuse alpine suisse a remporté le gros globe de cristal (général Coupe du Monde) et l\'or olympique en Super-G ?',
      options: ['Lara Gut-Behrami', 'Nicola Spirig', 'Naomi Osaka', 'Ons Jabeur'],
      tip: 'Lara Gut-Behrami, originaire du Tessin, est l\'une des plus grandes skieuses alpines suisses de tous les temps !',
      takeaway: 'Lara Gut-Behrami est une championne suisse olympique et de Coupe du Monde en ski alpin'
    },
    sg03: {
      badge: 'Choix Rapide',
      prompt: 'La SUISSE a-t-elle accueilli le Championnat d\'Europe féminin de football (Euro UEFA 2025) dans ses villes ?',
      options: ['Oui — organisé en Suisse', 'Non — organisé en Australie'],
      tip: 'La Suisse a accueilli l\'Euro féminin 2025 dans des stades comme Genève, Bâle, Zurich et Berne !',
      takeaway: 'la Suisse a accueilli le Championnat d\'Europe féminin de football UEFA 2025'
    },
    sg04: {
      badge: 'Tennis Suisse',
      prompt: 'Quelle légende suisse du tennis est devenue la plus jeune numéro 1 mondiale de l\'histoire à seulement 16 ans ?',
      options: ['Martina Hingis', 'Lara Gut-Behrami', 'Mujinga Kambundji', 'Manuela Schär'],
      tip: 'Martina Hingis a remporté 5 titres du Grand Chelem en simple et 20 en double / double mixte !',
      takeaway: 'la Suissesse Martina Hingis est devenue la plus jeune n° 1 mondiale de tennis à 16 ans'
    },
    sg05: {
      badge: 'Triathlon Suisse',
      prompt: 'La championne suisse Nicola Spirig a gagné l\'or olympique à Londres 2012 (et l\'argent à Rio 2016) dans quelle épreuve à 3 sports ?',
      options: ['Triathlon (natation, vélo, course)', 'Ski alpin', 'Gymnastique artistique', 'Escrime en fauteuil'],
      tip: 'Nicola Spirig a remporté une médaille d\'or inoubliable à la photo-finish au triathlon olympique de 2012 !',
      takeaway: 'l\'athlète suisse Nicola Spirig a remporté l\'or olympique en triathlon en 2012'
    },
    sg06: {
      badge: 'Tennis Mondial',
      prompt: 'La joueuse tunisienne Ons Jabeur est entrée dans l\'histoire comme la première femme arabe et africaine à atteindre :',
      options: ['Une finale de Grand Chelem en simple', 'Le sommet du mont Everest', 'Une finale olympique de natation', 'Le podium du Tour de France'],
      tip: 'Surnommée la « Ministre du Bonheur », Ons Jabeur a atteint trois finales de Grand Chelem (Wimbledon et US Open) !',
      takeaway: 'Ons Jabeur est devenue la première femme arabe et africaine en finale de Grand Chelem en simple'
    },
    sg07: {
      badge: 'Associer le Terrain',
      prompt: 'Regarde les 3 terrains de sport. Quel terrain numéroté correspond au sport de l\'Australienne Sam Kerr et de l\'Espagnole Aitana Bonmatí ?',
      options: ['Terrain 3', 'Terrain 1', 'Terrain 2', 'Aucun des terrains'],
      tip: 'Le Terrain 3 est un terrain de football — Sam Kerr et Aitana Bonmatí sont deux immenses stars du football mondial !',
      takeaway: 'Sam Kerr et Aitana Bonmatí sont des stars mondiales du football féminin'
    },
    sg08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX stars féminines du sport suisse dans cette liste.',
      options: ['Lara Gut-Behrami', 'Mujinga Kambundji', 'Sam Kerr', 'Caitlin Clark'],
      tip: 'Lara Gut-Behrami (ski alpin) et Mujinga Kambundji (sprint) sont deux grandes icônes du sport suisse !',
      takeaway: 'Lara Gut-Behrami et Mujinga Kambundji sont toutes deux des icônes du sport suisse'
    },
    sg09: {
      badge: 'Santé Mentale',
      prompt: 'Quadruple championne du Grand Chelem (représentant le Japon), Naomi Osaka a lancé un débat mondial dans le sport en parlant ouvertement de :',
      options: ['La santé mentale et le bien-être des athlètes', 'Changer la couleur des balles de tennis', 'Jouer uniquement en salle', 'Supprimer les arbitres'],
      tip: 'Naomi Osaka a contribué à briser le tabou sur la santé mentale dans le sport de haut niveau !',
      takeaway: 'Naomi Osaka a remporté quatre Grands Chelems et défendu la santé mentale des athlètes'
    },
    sg10: {
      badge: 'Repère Chronologique',
      prompt: 'Regarde la frise en 3 époques. À quelle étape la Suisse a-t-elle accueilli l\'Euro féminin et le football féminin battu des records d\'affluence ?',
      options: ['Étape 3', 'Étape 1', 'Étape 2', 'Aucune des étapes'],
      tip: 'L\'Étape 3 (les années 2020) correspond à l\'essor actuel, avec notamment l\'Euro féminin 2025 en Suisse !',
      takeaway: "l'Euro féminin 2025 en Suisse est un moment clé de l'essor du sport féminin dans les années 2020"
    },
    sg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association athlète suisse / sport est INCORRECTE ?',
      options: ['Nicola Spirig — Ski alpin', 'Lara Gut-Behrami — Ski alpin', 'Martina Hingis — Tennis', 'Mujinga Kambundji — Sprint'],
      tip: 'Nicola Spirig est championne olympique de TRIATHLON — c\'est Lara Gut-Behrami la star du ski alpin !',
      takeaway: 'Nicola Spirig est championne olympique de triathlon et non de ski alpin'
    },
    sg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les stars mondiales du sport féminin est FAUSSE ?',
      options: ['Ons Jabeur joue au hockey sur glace', 'Sam Kerr est capitaine de l\'Australie en football', 'Naomi Osaka a gagné 4 titres du Grand Chelem', 'Martina Hingis fut n° 1 mondiale à 16 ans'],
      tip: 'Ons Jabeur est une joueuse de tennis tunisienne pionnière — pas une joueuse de hockey sur glace !',
      takeaway: 'Ons Jabeur est une joueuse de tennis tunisienne, pas une joueuse de hockey sur glace'
    },

    // --- 4. PARALYMPIC & ADAPTIVE HEROES ---
    pa01: {
      badge: 'Paralympienne Suisse',
      prompt: 'Quelle légende suisse de la course en fauteuil roulant a remporté les six World Marathon Majors et plusieurs médailles paralympiques ?',
      options: ['Manuela Schär', 'Martina Hingis', 'Bebe Vio', 'Ellie Simmonds'],
      tip: 'La Suissesse Manuela Schär est l\'une des plus grandes marathoniennes en fauteuil de l\'histoire !',
      takeaway: 'la paralympienne suisse Manuela Schär est une légende du fauteuil roulant ayant gagné les six grands marathons'
    },
    pa02: {
      badge: 'Escrime Fauteuil',
      prompt: 'La championne paralympique italienne Bebe Vio est célèbre dans le monde entier pour dominer quel sport adapté très rapide ?',
      options: ['L\'escrime en fauteuil', 'Le basketball en fauteuil', 'Le ski alpin adapté', 'La para-natation'],
      tip: 'Bebe Vio a perdu ses quatre membres à cause d\'une méningite enfant, puis remporté plusieurs titres paralympiques en escrime fauteuil !',
      takeaway: 'Bebe Vio est une championne paralympique italienne en escrime en fauteuil'
    },
    pa03: {
      badge: 'Jeune Championne',
      prompt: 'La para-nageuse britannique Ellie Simmonds a stupéfié le monde aux Jeux Paralympiques de Pékin 2008 en gagnant deux médailles d\'or à quel âge ?',
      options: ['13 ans', '28 ans', '35 ans', '21 ans'],
      tip: 'À seulement 13 ans — l\'âge de nombreux collégiens — Ellie Simmonds est devenue double championne paralympique !',
      takeaway: 'Ellie Simmonds a remporté deux médailles d\'or paralympiques en natation à seulement 13 ans'
    },
    pa04: {
      badge: 'Choix Rapide',
      prompt: 'Des athlètes paralympiques peuvent-elles participer à la fois aux Jeux Paralympiques d\'ÉTÉ et d\'HIVER ?',
      options: ['Oui — comme Oksana Masters !', 'Non — strictement interdit'],
      tip: 'Oksana Masters a remporté des médailles paralympiques d\'ÉTÉ (aviron, cyclisme) ET d\'HIVER (ski de fond, biathlon) !',
      takeaway: 'Oksana Masters a remporté des médailles aux Jeux Paralympiques d\'été et d\'hiver'
    },
    pa05: {
      badge: 'Icône Multi-Sports',
      prompt: 'La paralympienne américaine Oksana Masters a gagné des médailles dans QUATRE sports — aviron, cyclisme, biathlon et :',
      options: ['Ski de fond', 'Tennis en simple', 'Gymnastique artistique', 'Football'],
      tip: 'Oksana Masters est l\'une des athlètes les plus polyvalentes au monde, titrée en été comme en hiver !',
      takeaway: 'Oksana Masters a remporté des médailles paralympiques en aviron, cyclisme, biathlon et ski de fond'
    },
    pa06: {
      badge: 'Légende Fauteuil',
      prompt: 'La coureuse britannique en fauteuil Dame Tanni Grey-Thompson a remporté combien de médailles d\'OR paralympiques sur cinq Jeux ?',
      options: ['11 médailles d\'or', '1 médaille d\'or', '3 médailles d\'or', '2 médailles d\'or'],
      tip: 'Dame Tanni Grey-Thompson a gagné 11 titres paralympiques (16 médailles au total) et milite pour l\'inclusion sportive !',
      takeaway: 'Dame Tanni Grey-Thompson a remporté 11 médailles d\'or paralympiques en course en fauteuil'
    },
    pa07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX légendes de la course en fauteuil roulant dans cette liste.',
      options: ['Manuela Schär', 'Tanni Grey-Thompson', 'Ellie Simmonds', 'Bebe Vio'],
      tip: 'La Suissesse Manuela Schär et la Britannique Tanni Grey-Thompson sont deux icônes de la piste et du marathon en fauteuil !',
      takeaway: 'Manuela Schär et Tanni Grey-Thompson sont toutes deux des légendes de la course en fauteuil'
    },
    pa08: {
      badge: 'Sport Adapté',
      prompt: 'Pourquoi les épreuves paralympiques utilisent-elles un système de « CLASSIFICATION » des athlètes ?',
      options: ['Garantir une compétition équitable selon les capacités', 'Choisir qui reçoit la meilleure tenue', 'Classer les athlètes uniquement par âge', 'Décider quel pays accueille les prochains Jeux'],
      tip: 'La classification regroupe les athlètes ayant un degré de handicap similaire afin que la technique, la forme et la tactique décident du résultat !',
      takeaway: 'la classification paralympique garantit une compétition équitable en regroupant des capacités similaires'
    },
    pa09: {
      badge: 'Associer le Terrain',
      prompt: 'Regarde les 3 terrains de sport. Quel terrain numéroté correspond aux courses sur piste dominées par la Suissesse Manuela Schär ?',
      options: ['Terrain 1', 'Terrain 2', 'Terrain 3', 'Aucun des terrains'],
      tip: 'Le Terrain 1 est un anneau d\'athlétisme — Manuela Schär a dominé la piste et le marathon en fauteuil !',
      takeaway: 'Manuela Schär a dominé les courses sur piste et les marathons en fauteuil roulant'
    },
    pa10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons dont les athlètes paralympiques féminines ont un impact positif sur la société.',
      options: ['Bousculent les stéréotypes sur le handicap', 'Inspirent l\'EPS adaptée et les clubs inclusifs', 'Découragent les débutants d\'essayer', 'Remplacent tous les sports olympiques'],
      tip: 'Les paralympiennes montrent ce qui est possible avec de la détermination et du matériel adapté, rendant le sport plus inclusif !',
      takeaway: 'les athlètes paralympiques bousculent les stéréotypes et inspirent le sport inclusif'
    },
    pa11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les héroïnes paralympiques est FAUSSE ?',
      options: ['Oksana Masters ne fait que des sports d\'hiver', 'Manuela Schär vient de Suisse', 'Bebe Vio pratique l\'escrime en fauteuil', 'Ellie Simmonds a gagné l\'or à 13 ans'],
      tip: 'Oksana Masters est célèbre pour avoir gagné des médailles paralympiques d\'ÉTÉ (aviron, cyclisme) ET d\'HIVER (ski, biathlon) !',
      takeaway: 'Oksana Masters remporte des médailles aux Jeux Paralympiques d\'été comme d\'hiver'
    },
    pa12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le sport paralympique est FAUSSE ?',
      options: ['Les paralympiens ne sont pas des athlètes d\'élite', 'La classification rend les courses équitables', 'Le matériel adapté permet de très hautes vitesses', 'Les Paralympiques accompagnent les Olympiques'],
      tip: 'Les paralympiens s\'entraînent aussi intensément que les olympiens et atteignent des vitesses et une maîtrise remarquables !',
      takeaway: 'les paralympiens sont des athlètes d\'élite qui s\'entraînent intensément au plus haut niveau'
    },

    // --- 5. CHANGING THE GAME & BEYOND ---
    cg01: {
      badge: 'Parité Olympique',
      prompt: 'Regarde le graphique de participation femmes/hommes aux JO. Quelle paire de barres numérotée représente les Jeux historiques de Paris 2024 ?',
      options: ['Paire de barres 3', 'Paire de barres 1', 'Paire de barres 2', 'Aucune des barres'],
      tip: 'La Paire 3 montre une parité complète 50/50 — atteinte pour la toute première fois de l\'histoire olympique à Paris 2024 !',
      takeaway: 'Paris 2024 a été la première édition des Jeux Olympiques à atteindre la parité 50/50'
    },
    cg02: {
      badge: 'Égalité des Primes',
      prompt: 'En quelle année WIMBLEDON a-t-il finalement accordé des primes égales aux femmes et aux hommes (devenant le dernier Grand Chelem à le faire) ?',
      options: ['2007', '1920', '1950', '1899'],
      tip: 'Après des décennies de mobilisation menée notamment par Billie Jean King et Venus Williams, Wimbledon a égalisé les primes en 2007 !',
      takeaway: 'Wimbledon a finalement accordé l\'égalité des primes aux femmes et aux hommes en 2007'
    },
    cg03: {
      badge: 'Talent Caché',
      prompt: 'Sally Ride fut la première Américaine dans l\'espace ! Dans quel sport était-elle classée au niveau national junior avant de choisir l\'astrophysique ?',
      options: ['Tennis', 'Hockey sur glace', 'Lancer du poids', 'Snowboard'],
      tip: 'Sally Ride jouait au tennis à Stanford, et Billie Jean King l\'avait même encouragée à passer pro avant qu\'elle choisisse la NASA !',
      takeaway: 'l\'astronaute Sally Ride était une joueuse de tennis classée encouragée par Billie Jean King'
    },
    cg04: {
      badge: 'Choix Rapide',
      prompt: 'Les affluences dans les stades et audiences TV mondiales de la Coupe du Monde féminine FIFA ont-elles battu des records récemment ?',
      options: ['Oui — records de public et d\'audience', 'Non — les audiences diminuent'],
      tip: 'Près de 2 millions de spectateurs ont rempli les stades en 2023 et des milliards ont suivi les matchs à la télévision !',
      takeaway: 'la Coupe du Monde féminine FIFA a battu tous les records d\'affluence et d\'audience TV'
    },
    cg05: {
      badge: 'Histoire Olympique',
      prompt: 'Regarde le graphique de participation olympique. Quelle paire de barres numérotée représente Paris 1900, quand les femmes ont participé pour la première fois ?',
      options: ['Paire de barres 1', 'Paire de barres 2', 'Paire de barres 3', 'Aucune des barres'],
      tip: 'La Paire 1 montre seulement ~2 % de femmes — à peine 22 femmes sur près de 1 000 athlètes en 1900 !',
      takeaway: 'les femmes ne représentaient qu\'environ 2 % des athlètes aux JO de 1900 contre 50 % à Paris 2024'
    },
    cg06: {
      badge: 'Talent Caché',
      prompt: 'La célèbre romancière policière Agatha Christie fut aussi en 1922 une pionnière dans quel sport nautique surprenant ?',
      options: ['Le surf debout', 'Le plongeon synchronisé', 'Le water-polo', 'L\'aviron à huit'],
      tip: 'Agatha Christie s\'est passionnée pour le surf en Afrique du Sud et à Hawaï en 1922, devenant l\'une des premières Britanniques à surfer debout !',
      takeaway: 'l\'auteure Agatha Christie fut l\'une des premières femmes britanniques à surfer debout en 1922'
    },
    cg07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX femmes célèbres de la Mode et du Cinéma ayant aussi concouru à haut niveau en Patinage artistique ou Tir à l\'arc.',
      options: ['Vera Wang (Patinage artistique)', 'Geena Davis (Sélections olympiques de tir à l\'arc)', 'Mary Shelley (Ski alpin)', 'Marie Curie (Basketball pro)'],
      tip: 'La styliste Vera Wang a participé aux championnats américains de patinage 1968, et l\'actrice Geena Davis aux demi-finales des sélections olympiques de tir à l\'arc 1999 !',
      takeaway: 'Vera Wang a concouru en patinage artistique et Geena Davis aux sélections olympiques de tir à l\'arc'
    },
    cg08: {
      badge: 'Repère Chronologique',
      prompt: 'Regarde la frise en 3 époques. À quelle étape les femmes ont-elles participé pour la première fois aux JO modernes, en ne formant qu\'une minuscule fraction ?',
      options: ['Étape 1', 'Étape 2', 'Étape 3', 'Aucune des étapes'],
      tip: 'À l\'Étape 1 (Début 1900), les femmes sont entrées aux JO modernes à Paris 1900, ne représentant que ~2 % des participants !',
      takeaway: 'les femmes ont participé pour la première fois aux JO modernes au début des années 1900 (~2 % des athlètes)'
    },
    cg09: {
      badge: 'Arts & Résilience',
      prompt: 'L\'artiste mexicaine Frida Kahlo a transformé de graves blessures en art mythique (et Mary Shelley a écrit Frankenstein au bord du Léman à 18 ans). Quel groupe en EPS partage cette résilience physique ?',
      options: ['Les athlètes paralympiques et adaptés', 'Uniquement les commentateurs de stade', 'Les personnes qui ne font jamais de sport', 'Uniquement les caddies de golf'],
      tip: 'Comme Frida Kahlo a transformé l\'adversité physique en art, des paralympiennes comme Oksana Masters et Bebe Vio la transforment en exploits sportifs !',
      takeaway: 'la résilience de Frida Kahlo relie les Arts aux athlètes paralympiques et adaptés'
    },
    cg10: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX pionnières des Sciences ou de l\'Actualité qui ont brisé des barrières — comme Billie Jean King au tennis.',
      options: ['Marie Curie et Katherine Johnson', 'Malala Yousafzai et Viola Amherd', 'Ignorer l\'égalité des chances', 'Interdire l\'école aux filles'],
      tip: 'Que ce soit Marie Curie en Sciences, Katherine Johnson à la NASA, Malala Yousafzai pour l\'éducation ou Billie Jean King au tennis, les pionnières ouvrent la voie !',
      takeaway: 'les pionnières du sport se relient à celles des Sciences et de l\'Actualité comme Marie Curie, Katherine Johnson et Malala'
    },
    cg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le sport féminin dans la société est FAUSSE ?',
      options: ['Paris 1900 avait une parité 50/50', 'Paris 2024 a atteint la parité 50/50', 'Wimbledon a égalisé les primes en 2007', 'La visibilité médiatique inspire les jeunes filles'],
      tip: 'Paris 1900 ne comptait que ~2 % de femmes — il a fallu 124 ans pour atteindre la parité 50/50 à Paris 2024 !',
      takeaway: 'c\'est Paris 2024 — et non Paris 1900 — qui a atteint pour la première fois la parité 50/50'
    },
    cg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association de « talent sportif caché » est INCORRECTE ?',
      options: ['Agatha Christie — Hockey sur glace olympique', 'Sally Ride — Tennis classé au niveau national', 'Vera Wang — Patinage artistique américain', 'Geena Davis — Sélections olympiques de tir à l\'arc'],
      tip: 'Agatha Christie était une pionnière du SURF debout en 1922 — pas une joueuse de hockey sur glace olympique !',
      takeaway: 'Agatha Christie fut une pionnière du surf, tandis que Sally Ride, Vera Wang et Geena Davis excellaient en tennis, patinage et tir à l\'arc'
    }
  }
};
