// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: History of Sport — mss/history-of-sport/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Histoire du Sport',
  reflectionTitle: 'RÉFLEXION HISTOIRE DU SPORT',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🏛️ Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Histoire du Sport ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Histoire du Sport →',
    refCalloutSub: "L'essentiel des 5 axes (Jeux antiques, JO modernes, Paralympiques, règles/matériel et égalité) avant de commencer.",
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
    diaryHeader: "🏛️ Histoire du Sport — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. La Grèce antique et Title IX se relient à l'Histoire, le Fosbury Flop et les perches en fibre de verre aux Sciences, et Lausanne/Saint-Moritz à la Géographie suisse...",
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
    ancient_origins: '1. Jeux Antiques & Origines (12)',
    modern_olympics: '2. JO Modernes & Grandes Étapes (12)',
    paralympics_inclusion: '3. Paralympiques & Sport Inclusif (12)',
    rules_gear: '4. Évolution des Règles & Matériel (12)',
    equality_swiss: '5. Égalité, Fair-Play & Suisse (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🏛️', title: 'Voyageur du Temps', prompt: "Observe le matériel d'EPS dans le gymnase pendant 20 secondes : choisis UN objet moderne (ballon synthétique, tapis mousse, baskets) et imagine-le il y a 100 ans !" },
    { emoji: '🤝', title: 'Détective Fair-Play', prompt: "Observe la classe en action pendant 20 secondes : repère UN beau geste d'esprit sportif digne de la Médaille Pierre de Coubertin !" },
    { emoji: '🌍', title: 'Défi Sport Suisse', prompt: "Pense au lac Léman tout près : cite 3 grandes fédérations voisines (CIO et FIVB à Lausanne, UEFA à Nyon, UCI à Aigle) !" },
    { emoji: '⚖️', title: 'Créateur de Règle', prompt: "Regarde le match d'EPS pendant 20 secondes : imagine UNE règle (comme l'horloge des 24 s) qui rendrait le jeu encore plus sûr ou dynamique." }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Ancient Games & Origins -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏛️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • 776 av. J.-C. &amp; Racines</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Jeux Antiques &amp; Origines</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Jeux Antiques (776 av. J.-C.) :</strong> À Olympie (Grèce) tous les 4 ans ; 1re épreuve = <strong>Stadion</strong> (~192 m) ; récompense = <strong>couronne d'olivier (kotinos)</strong> ; la <strong>Trêve olympique</strong> assurait la sécurité ; arrêt vers <strong>393 apr. J.-C.</strong></li>
        <li>• <strong>Ailleurs dans l'Antiquité :</strong> <strong>Jeux Héréens</strong> (courses féminines à Olympie), <strong>Cuju</strong> (ancêtre chinois du football), et jeux de balle mésoaméricains (<strong>Ulama / Tlachtli</strong> avec les hanches).</li>
      </ul>
    </div>

    <!-- 2. Modern Olympics & Global Milestones -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔥</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • De 1896 à Aujourd'hui</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">JO Modernes &amp; Grandes Étapes</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Renaissance &amp; Symboles :</strong> Relancés par <strong>Pierre de Coubertin</strong> à <strong>Athènes 1896</strong> (pas encore de femmes ; médailles d'argent aux vainqueurs). Les <strong>5 anneaux</strong> (1913) unissent les 5 continents. Devise : <em>Plus vite, Plus haut, Plus fort – Ensemble</em>.</li>
        <li>• <strong>Moments Clés :</strong> 1ers JO d'hiver à <strong>Chamonix 1924</strong> ; <strong>Jesse Owens</strong> (4 ors, 1936) ; <strong>Fosbury Flop</strong> dorsal (1968) ; alternance été/hiver tous les 2 ans depuis <strong>1994</strong>.</li>
      </ul>
    </div>

    <!-- 3. The Paralympics & Inclusive Sport -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">♿</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Agitos (« Je bouge »)</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Paralympiques &amp; Sport Inclusif</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Naissance &amp; Sens :</strong> Lancés en <strong>1948</strong> par le <strong>Dr Ludwig Guttmann</strong> (tir à l'arc à Stoke Mandeville) ; 1ers Paralympiques officiels à <strong>Rome 1960</strong> ; mêmes sites que les JO depuis <strong>Séoul 1988</strong>. Grec <em>para</em> = « parallèle / à côté ».</li>
        <li>• <strong>Innovation &amp; Icônes :</strong> <strong>Lames en carbone</strong> passives, <strong>classification</strong> équitable, <strong>Goalball</strong> (ballon à clochettes) et les légendes suisses <strong>Marcel Hug</strong> &amp; <strong>Catherine Debrunner</strong>.</li>
      </ul>
    </div>

    <!-- 4. How Rules & Gear Evolved -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">⚙️</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Règles &amp; Technologie</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Évolution des Règles &amp; du Matériel</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Règles :</strong> La <strong>FA (1863)</strong> sépare football et rugby ; paniers de pêches fermés de Naismith (<strong>1891</strong>) ; horloge 24 s (<strong>1954</strong>) et passe en retrait (<strong>1992</strong>) contre l'anti-jeu ; cartons jaune/rouge (<strong>1970</strong>).</li>
        <li>• <strong>Matériel &amp; Tech :</strong> Pistes synthétiques (1968), perches en fibre de verre, raquettes en graphite, tapis mousse en hauteur, casques/masques obligatoires, photo-finish &amp; Hawk-Eye, et interdiction des combinaisons polyuréthane en 2010.</li>
      </ul>
    </div>

    <!-- 5. Equality, Fair Play & Swiss Sport History -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🇨🇭</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Égalité &amp; Lac Léman</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Égalité, Fair-Play &amp; Histoire Suisse</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Égalité &amp; Fair-Play :</strong> <strong>Jackie Robinson</strong> (n° 42, 1947), <strong>Eugenio Monti</strong> (1964, 1re Médaille Coubertin), <strong>podium 1968</strong> (Smith/Carlos/Norman), <strong>Title IX</strong> (1972), <strong>Billie Jean King</strong> (1973), 1er Marathon olympique féminin (<strong>1984</strong>), <strong>AMA/WADA</strong> (1999) et parité 50/50 à <strong>Paris 2024</strong>.</li>
        <li>• <strong>Patrimoine Suisse :</strong> <strong>Lausanne</strong> = Capitale Olympique (CIO depuis 1915) ; <strong>Saint-Moritz</strong> hôte des JO d'hiver 1928 et 1948 ; <strong>Tour de Suisse</strong> (1933) ; sièges mondiaux (UEFA, UCI, FIVB, FIFA).</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    ag01: {
      badge: 'Jeux Antiques',
      prompt: 'Dans quel pays les Jeux Olympiques antiques ont-ils débuté en 776 av. J.-C., organisés tous les quatre ans en l\'honneur de Zeus ?',
      options: ['Grèce antique (Olympie)', 'Rome antique', 'Égypte antique', 'Suisse'],
      tip: 'Les Jeux Olympiques antiques avaient lieu à Olympie, en Grèce, à partir de 776 av. J.-C., tous les quatre ans (une olympiade) !',
      takeaway: 'les Jeux Olympiques antiques ont débuté à Olympie en Grèce en 776 av. J.-C. tous les quatre ans'
    },
    ag02: {
      badge: 'Récompense Antique',
      prompt: 'À la place des médailles d\'or, d\'argent et de bronze, quelle récompense emblématique recevait un champion aux Jeux Olympiques antiques ?',
      options: ['Une couronne d\'olivier (kotinos)', 'Une coupe en or massif', 'Une montre en argent', 'Une paire de chaussures de course'],
      tip: 'Les vainqueurs antiques recevaient une couronne de rameaux d\'olivier sauvage (kotinos) ainsi qu\'une immense gloire dans leur cité !',
      takeaway: 'les champions des Jeux antiques recevaient une couronne d\'olivier (kotinos) plutôt que des médailles'
    },
    ag03: {
      badge: 'Première Épreuve',
      prompt: 'Lors des 13 premières Olympiades antiques, il n\'y avait qu\'UNE seule épreuve : un sprint d\'environ 192 m qui a donné le mot « stade ». Quel était son nom ?',
      options: ['La course du Stadion', 'Le Marathon', 'Le Saut à la perche', 'Le 100 m haies'],
      tip: 'Le Stadion était une course en ligne droite d\'un stade (~192 m), à l\'origine de notre mot « stade » !',
      takeaway: 'la course du Stadion (~192 m) était l\'unique épreuve des premiers Jeux antiques et a donné le mot « stade »'
    },
    ag04: {
      badge: 'Réflexe Rapide',
      prompt: 'Observe la frise des 3 époques. Le Panneau 1 (temple grec et laurier) représente-t-il l\'époque des JEUX ANTIQUES ?',
      options: ['Oui — Panneau 1 = Époque antique', 'Non — Panneau 1 = Jeux Paralympiques'],
      tip: 'Panneau 1 = Jeux antiques (776 av. J.-C.), Panneau 2 = JO modernes (1896), Panneau 3 = Jeux Paralympiques (1948/1960) !',
      takeaway: 'l\'histoire olympique relie les Jeux antiques (776 av. J.-C.), les JO modernes (1896) et les Paralympiques (1948/1960)'
    },
    ag05: {
      badge: 'Trêve Olympique',
      prompt: 'Quel était le but de la TRÊVE OLYMPIQUE (Ekecheiria) proclamée avant chaque édition des Jeux antiques ?',
      options: ['Garantir un passage sûr aux athlètes et spectateurs vers Olympie', 'Interdire les courses à pied', 'Annuler les Jeux en cas de pluie', 'Autoriser les chevaux en natation'],
      tip: 'Même en temps de conflit entre cités grecques, la Trêve sacrée assurait la sécurité des déplacements vers Olympie !',
      takeaway: 'la Trêve olympique antique (Ekecheiria) garantissait la sécurité des déplacements vers Olympie'
    },
    ag06: {
      badge: 'Origines Mondiales',
      prompt: 'Bien avant le football moderne en Angleterre, quel jeu de balle chinois antique (vieux de plus de 2 000 ans) est reconnu par la FIFA comme un ancêtre du football ?',
      options: ['Le Cuju (frapper un ballon en cuir au pied vers un filet)', 'Le Volleyball', 'Le Hockey sur glace', 'Le Pickleball'],
      tip: 'Le Cuju (« frapper la balle du pied ») se pratiquait déjà sous la dynastie Han avec un ballon de cuir cousu !',
      takeaway: 'le Cuju, pratiqué en Chine antique il y a plus de 2 000 ans, est reconnu par la FIFA comme un ancêtre du football'
    },
    ag07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX épreuves qui faisaient partie du PENTATHLON ANTIQUE à Olympie.',
      options: ['Lancer du disque & Lancer du javelot', 'Saut en longueur (avec haltères) & Course du Stadion', 'Tir à 3 points de basketball', 'Trampoline'],
      tip: 'Le pentathlon antique réunissait 5 épreuves : course (Stadion), saut en longueur avec haltères, disque, javelot et lutte !',
      takeaway: 'le pentathlon antique combinait course, saut en longueur, disque, javelot et lutte'
    },
    ag08: {
      badge: 'Femmes dans l\'Antiquité',
      prompt: 'Les femmes mariées étant exclues des Jeux olympiques masculins, quel festival séparé à Olympie proposait des courses à pied pour les jeunes femmes ?',
      options: ['Les Jeux Héréens (en l\'honneur d\'Héra)', 'Le Tour de France', 'Le Super Bowl', 'Les Jeux du Commonwealth'],
      tip: 'Les Jeux Héréens honoraient la déesse Héra avec des courses féminines sur la piste d\'Olympie !',
      takeaway: 'les Jeux Héréens à Olympie organisaient des courses à pied féminines en l\'honneur de la déesse Héra'
    },
    ag09: {
      badge: 'Amériques Antiques',
      prompt: 'Dans la Mésoamérique antique (Mayas et Aztèques), les joueurs disputaient un célèbre jeu de balle en caoutchouc (Ulama / Tlachtli) principalement avec quelles parties du corps ?',
      options: ['Les hanches, coudes et cuisses (mains interdites !)', 'Des raquettes de tennis en bois', 'Des crosses en métal', 'Uniquement le bout des doigts'],
      tip: 'La lourde balle en caoutchouc était frappée avec les hanches et les avant-bras sur des terrains en pierre — l\'Ulama existe encore au Mexique !',
      takeaway: 'le jeu de balle mésoaméricain antique (Ulama) utilisait une balle en caoutchouc frappée avec les hanches'
    },
    ag10: {
      badge: 'Fin des Jeux Antiques',
      prompt: 'Après plus de 1 000 ans d\'existence, pourquoi les Jeux Olympiques antiques ont-ils pris fin vers 393 apr. J.-C. ?',
      options: ['L\'empereur romain Théodose Ier a interdit les fêtes païennes', 'Il n\'y avait plus d\'oliviers', 'Les Jeux ont déménagé à Paris en 394', 'Le volleyball a remplacé la course'],
      tip: 'Les Jeux antiques étant une fête religieuse dédiée à Zeus, l\'empereur chrétien Théodose Ier les a interdits vers 393 apr. J.-C. !',
      takeaway: 'les Jeux antiques ont pris fin vers 393 apr. J.-C. lorsque l\'empereur romain Théodose Ier a interdit les cultes païens'
    },
    ag11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les Jeux Olympiques antiques est FAUSSE ?',
      options: ['Le Marathon (42,195 km) était l\'épreuve la plus célèbre des Jeux antiques', 'La course du Stadion était l\'épreuve d\'origine en 776 av. J.-C.', 'Les champions recevaient une couronne d\'olivier', 'La Trêve olympique protégeait les voyageurs vers Olympie'],
      tip: 'Surprise ! Le Marathon n\'a JAMAIS existé aux Jeux antiques — il a été créé pour les JO modernes de 1896 !',
      takeaway: 'le Marathon n\'existait pas aux Jeux antiques : il a été créé pour les Jeux modernes de 1896'
    },
    ag12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les jeux traditionnels anciens est FAUSSE ?',
      options: ['Le football médiéval avait déjà 11 joueurs par équipe et des cartons jaunes', 'Le jeu de paume médiéval français est un ancêtre du tennis moderne', 'Le Shinty écossais et le Hurling irlandais sont des jeux de crosse centenaires', 'Les règles changeaient souvent d\'un village à l\'autre'],
      tip: 'La soule / football médiéval opposait des centaines de joueurs presque sans règles — la codification moderne date du XIXe siècle !',
      takeaway: 'les jeux anciens variaient d\'un village à l\'autre avant d\'être codifiés au XIXe siècle'
    },
    mo01: {
      badge: 'Renaissance Moderne',
      prompt: 'Dans quelle ville et quelle année ont eu lieu les tout premiers Jeux Olympiques MODERNES, relancés par Pierre de Coubertin ?',
      options: ['Athènes, 1896', 'Paris, 1996', 'Londres, 1776', 'Tokyo, 1964'],
      tip: 'Après la fondation du CIO en 1894 par Pierre de Coubertin, les premiers JO modernes se sont déroulés à Athènes en 1896 !',
      takeaway: 'les premiers Jeux Olympiques modernes ont eu lieu à Athènes en 1896 sous l\'impulsion de Pierre de Coubertin'
    },
    mo02: {
      badge: 'Anneaux Olympiques',
      prompt: 'Observe le schéma des anneaux olympiques. Que symbolisent les CINQ anneaux entrelacés (bleu, jaune, noir, vert, rouge) ?',
      options: ['L\'union des 5 continents habités réunis par le sport', 'Les 5 sports d\'origine de 1896', 'Les 5 plus grandes villes d\'Europe', 'Les 5 jours des Jeux Olympiques'],
      tip: 'Créés par Pierre de Coubertin en 1913, les 5 anneaux entrelacés représentent l\'union des 5 continents !',
      takeaway: 'les cinq anneaux olympiques entrelacés symbolisent l\'union des cinq continents réunis par le sport'
    },
    mo03: {
      badge: 'Premiers JO d\'Hiver',
      prompt: 'Tout près de Genève dans les Alpes françaises, quelle station a accueilli les tout premiers JEUX OLYMPIQUES D\'HIVER en 1924 ?',
      options: ['Chamonix, France', 'Athènes, Grèce', 'Rio de Janeiro, Brésil', 'Sydney, Australie'],
      tip: 'Chamonix (à moins de 90 minutes du Collège du Léman !) a accueilli les tout premiers Jeux Olympiques d\'hiver en 1924 !',
      takeaway: 'Chamonix en France a accueilli les tout premiers Jeux Olympiques d\'hiver en 1924'
    },
    mo04: {
      badge: 'Réflexe Rapide',
      prompt: 'En 2021, le CIO a-t-il complété la célèbre devise olympique « Plus vite, Plus haut, Plus fort » par un quatrième mot : « ENSEMBLE » ?',
      options: ['Oui — Plus vite, Plus haut, Plus fort – Ensemble', 'Non — elle ne compte que deux mots'],
      tip: 'En 2021, le mot « Ensemble » (Communiter) a été ajouté à « Plus vite, Plus haut, Plus fort » pour célébrer la solidarité !',
      takeaway: 'la devise olympique actuelle est « Plus vite, Plus haut, Plus fort – Ensemble »'
    },
    mo05: {
      badge: 'Révolution du Saut en Hauteur',
      prompt: 'Observe les 3 techniques de saut en hauteur. Aux JO de Mexico 1968, Dick Fosbury a révolutionné la discipline et gagné l\'or avec quel numéro (passage dorsal) ?',
      options: ['Style 3 (le Fosbury Flop)', 'Style 1 (le Ciseau)', 'Style 2 (le Rouleau ventral)', 'Aucun'],
      tip: 'Le Style 3 est le Fosbury Flop ! Passer dos à la barre (rendu sûr par les nouveaux tapis en mousse) a changé le saut en hauteur pour toujours.',
      takeaway: 'Dick Fosbury a gagné l\'or aux JO de 1968 avec le saut dorsal (Fosbury Flop), révolutionnant le saut en hauteur'
    },
    mo06: {
      badge: 'Histoire Olympique',
      prompt: 'Aux Jeux Olympiques de Berlin 1936, quelle légende afro-américaine de l\'athlétisme a remporté QUATRE médailles d\'or (100 m, 200 m, longueur, 4×100 m) ?',
      options: ['Jesse Owens', 'Usain Bolt', 'Michael Phelps', 'Roger Federer'],
      tip: 'Les quatre médailles d\'or de Jesse Owens en 1936 — et son amitié sportive avec son rival allemand Luz Long — ont marqué l\'histoire !',
      takeaway: 'Jesse Owens a remporté quatre médailles d\'or en athlétisme aux Jeux Olympiques de Berlin 1936'
    },
    mo07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX sports modernes très populaires chez les jeunes qui ont intégré les JO d\'été dans les années 2020 (Tokyo 2020 / Paris 2024).',
      options: ['Skateboard & Escalade sportive', 'Surf & Basketball 3x3', 'Course de chars', 'Pancrace antique'],
      tip: 'Le skateboard, l\'escalade, le surf et le basket 3x3 ont apporté un nouveau souffle aux Jeux Olympiques d\'été !',
      takeaway: 'le skateboard, l\'escalade, le surf et le basket 3x3 ont rejoint les Jeux Olympiques d\'été dans les années 2020'
    },
    mo08: {
      badge: 'Couleurs des Anneaux',
      prompt: 'Observe les anneaux olympiques. Pourquoi Pierre de Coubertin a-t-il choisi ces 5 couleurs (bleu, jaune, noir, vert, rouge) sur fond blanc en 1913 ?',
      options: ['Chaque drapeau national de l\'époque contenait au moins une de ces 6 couleurs', 'C\'étaient les seules peintures existantes en 1913', 'Chaque couleur représentait un sport de ballon', 'C\'étaient les couleurs de la ville d\'Athènes'],
      tip: 'Coubertin a choisi ces 5 couleurs plus le blanc afin que CHAQUE pays au monde retrouve au moins une couleur de son drapeau !',
      takeaway: 'les 5 couleurs des anneaux plus le blanc ont été choisies pour que chaque drapeau national y retrouve au moins une couleur'
    },
    mo09: {
      badge: 'Physique du Fosbury',
      prompt: 'Pourquoi le Fosbury Flop dorsal (Style 3) permet-il de franchir des barres BEAUCOUP plus hautes que le ciseau (Style 1) ?',
      options: ['En cambrant le dos, le centre de gravité de l\'athlète peut passer SOUS la barre !', 'La barre est baissée de 20 cm pour le Fosbury', 'Sauter en arrière annule la gravité', 'Le ciseau interdit la course d\'élan'],
      tip: 'Biomécanique fascinante : en formant une arche au-dessus de la barre, le centre de gravité passe légèrement SOUS la barre !',
      takeaway: 'le Fosbury Flop permet au centre de gravité du sauteur de passer sous la barre pendant que le corps la franchit'
    },
    mo10: {
      badge: 'Calendrier Olympique',
      prompt: 'Jusqu\'en 1992, les JO d\'été et d\'hiver avaient lieu la MÊME année. Pourquoi les JO d\'hiver de Lillehammer ont-ils eu lieu seulement 2 ans plus tard en 1994 ?',
      options: ['Pour décaler été et hiver afin d\'avoir des JO tous les 2 ans', 'Parce que la neige avait fondu en 1992', 'Par erreur de calendrier', 'Pour fusionner été et hiver'],
      tip: 'Ce décalage en 1994 a créé le rythme actuel tous les 2 ans (Paris 2024 → Milano Cortina 2026 → Los Angeles 2028) !',
      takeaway: 'depuis 1994, les JO d\'été et d\'hiver sont décalés pour alterner tous les deux ans'
    },
    mo11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les Jeux Olympiques modernes est FAUSSE ?',
      options: ['Les JO modernes n\'ont jamais été annulés ni reportés depuis 1896', 'Les JO de 1916, 1940 et 1944 ont été annulés à cause des guerres mondiales', 'Tokyo 2020 a été reporté à 2021 à cause de la pandémie', 'Milano Cortina a accueilli les JO d\'hiver 2026 en Italie'],
      tip: 'Les JO ont été annulés trois fois pendant les guerres mondiales (1916, 1940, 1944) et reportés d\'un an en 2020 !',
      takeaway: 'les JO modernes ont été annulés en 1916, 1940 et 1944 à cause des guerres et reportés de 2020 à 2021'
    },
    mo12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les JO d\'Athènes 1896 est FAUSSE ?',
      options: ['Les femmes ont participé aux 9 sports des JO d\'Athènes 1896', 'Les vainqueurs de 1896 recevaient une médaille d\'argent et un rameau d\'olivier', 'Seulement 14 nations ont participé en 1896', 'Le Grec Spyridon Louis a remporté le premier Marathon olympique'],
      tip: 'Les femmes n\'étaient PAS admises en 1896 — elles ont fait leur entrée quatre ans plus tard à Paris en 1900 !',
      takeaway: 'les femmes n\'ont pas participé aux JO d\'Athènes 1896 ; elles ont fait leurs débuts olympiques à Paris en 1900'
    },
    pi01: {
      badge: 'Naissance des Paralympiques',
      prompt: 'En 1948, le Dr Ludwig Guttmann a lancé les Jeux de Stoke Mandeville en Angleterre pour des blessés de guerre le jour même de l\'ouverture des JO de Londres. Quel était le 1er sport ?',
      options: ['Le Tir à l\'arc en fauteuil roulant', 'Le Hockey sur glace', 'Le Surf', 'Le Saut à ski'],
      tip: 'Seize anciens combattants blessés ont disputé une compétition de tir à l\'arc le 29 juillet 1948 — acte de naissance du mouvement paralympique !',
      takeaway: 'le Dr Ludwig Guttmann a lancé les Jeux de Stoke Mandeville en 1948 avec le tir à l\'arc en fauteuil'
    },
    pi02: {
      badge: 'Premiers Paralympiques',
      prompt: 'Quelle ville a accueilli les tout premiers JEUX PARALYMPIQUES officiels en 1960, réunissant 400 athlètes de 23 pays ?',
      options: ['Rome, Italie', 'Athènes, Grèce', 'Tokyo, Japon', 'Zurich, Suisse'],
      tip: 'Rome 1960 a marqué les tout premiers Jeux Paralympiques officiels, dans la même ville que les JO d\'été !',
      takeaway: 'Rome en Italie a accueilli les tout premiers Jeux Paralympiques officiels en 1960'
    },
    pi03: {
      badge: 'Sport Adapté',
      prompt: 'Quel sport collectif paralympique unique — pratiqué par des athlètes déficients visuels — utilise un ballon à CLOCHETTES dans un gymnase silencieux ?',
      options: ['Le Goalball', 'Le Basketball', 'Le Volleyball', 'Le Water-polo'],
      tip: 'En Goalball, tous les joueurs portent un masque opaque et se repèrent au son des clochettes à l\'intérieur du ballon !',
      takeaway: 'le Goalball est un sport paralympique utilisant un ballon à clochettes et des masques dans le silence'
    },
    pi04: {
      badge: 'Réflexe Rapide',
      prompt: 'Les Jeux Paralympiques modernes d\'été et d\'hiver se déroulent-ils dans la MÊME ville hôte et les mêmes sites juste après les Jeux Olympiques ?',
      options: ['Oui — même ville et mêmes sites', 'Non — toujours dans un autre pays'],
      tip: 'Depuis Séoul 1988 (été) et Albertville 1992 (hiver), les Jeux Paralympiques utilisent les mêmes sites juste après les JO !',
      takeaway: 'les Jeux Paralympiques modernes se tiennent dans la même ville et les mêmes sites juste après les JO'
    },
    pi05: {
      badge: 'Origine du Mot',
      prompt: 'Beaucoup pensent que « Paralympique » vient de « paraplégique », mais que signifie RÉELLEMENT le préfixe grec « PARA » ?',
      options: ['« À côté de / Parallèle » (aux côtés des Jeux Olympiques)', '« Parachute »', '« Petit / Junior »', '« Uniquement en fauteuil »'],
      tip: 'En grec, « para » signifie « à côté / parallèle » — les Jeux Paralympiques existent en parallèle et à égalité avec les JO !',
      takeaway: 'le préfixe « para » dans Paralympique signifie « à côté / parallèle » en grec, aux côtés des Jeux Olympiques'
    },
    pi06: {
      badge: 'Icônes Suisses',
      prompt: 'Quelle légende suisse paralympique — surnommée « The Silver Bullet » pour son casque argenté — a remporté de multiples titres en athlétisme fauteuil du 800 m au Marathon ?',
      options: ['Marcel Hug', 'Roger Federer', 'Nino Schurter', 'Marco Odermatt'],
      tip: 'Le Suisse Marcel Hug (tout comme la championne suisse Catherine Debrunner) est l\'un des plus grands athlètes paralympiques de l\'histoire !',
      takeaway: 'le Suisse Marcel Hug (« The Silver Bullet ») est l\'un des plus grands champions paralympiques de l\'histoire'
    },
    pi07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX innovations techniques qui ont transformé les performances en sport paralympique.',
      options: ['Lames de course en fibre de carbone en forme de J', 'Fauteuils de course aérodynamiques ultra-légers en carbone', 'Fauteuils d\'hôpital lourds en fonte', 'Sandales en bois pour le sprint'],
      tip: 'Les lames en carbone restituent l\'énergie élastique comme des tendons, et les fauteuils de course dépassent les 35 km/h !',
      takeaway: 'les lames en fibre de carbone et les fauteuils aérodynamiques ont révolutionné les performances paralympiques'
    },
    pi08: {
      badge: 'Classification Équitable',
      prompt: 'Pourquoi le sport paralympique utilise-t-il un système de CLASSIFICATION (groupant les athlètes selon l\'impact fonctionnel dans un sport) ?',
      options: ['Garantir une compétition équitable décidée par la technique, la forme et la tactique', 'Trier les athlètes par couleur préférée', 'Faire gagner un seul pays', 'Supprimer les règles du sport'],
      tip: 'Comme les catégories de poids en judo, la classification garantit des compétitions équitables décidées par l\'entraînement et le talent !',
      takeaway: 'la classification paralympique assure des compétitions équitables décidées par le talent, la forme et la tactique'
    },
    pi09: {
      badge: 'Symbole Paralympique',
      prompt: 'Le symbole paralympique comporte trois virgules courbes (rouge, bleu, vert) appelées les « AGITOS ». Que signifie le mot latin « agito » ?',
      options: ['« Je bouge / Je suis en mouvement »', '« Je m\'arrête »', '« Je m\'assois »', '« Je gagne l\'or »'],
      tip: 'En latin, « agito » signifie « je bouge » — symbolisant l\'énergie des athlètes en mouvement !',
      takeaway: 'le symbole paralympique s\'appelle les Agitos, du latin « agito » qui signifie « je bouge »'
    },
    pi10: {
      badge: 'Dates Clés',
      prompt: 'En 1976, Örnsköldsvik (Suède) a accueilli les premiers Paralympiques d\'hiver. Quels Jeux de 1988 ont été les PREMIERS où les Paralympiques ont partagé exactement les mêmes sites que les JO ?',
      options: ['Séoul 1988', 'Athènes 1896', 'Rome 1960', 'Paris 1900'],
      tip: 'Séoul 1988 a établi le modèle moderne : les Paralympiques ont utilisé les mêmes stades et le même Village juste après les JO !',
      takeaway: 'Séoul 1988 a été la première édition où les Paralympiques ont utilisé les mêmes sites juste après les JO'
    },
    pi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les Jeux Paralympiques est FAUSSE ?',
      options: ['Seuls les athlètes en fauteuil roulant peuvent participer aux Paralympiques', 'Le Dr Ludwig Guttmann a lancé les Jeux de Stoke Mandeville en 1948', 'Le Goalball se joue entre athlètes déficients visuels', 'Les Suisses Marcel Hug et Catherine Debrunner sont multi-médaillés d\'or'],
      tip: 'Les Paralympiques regroupent de nombreux handicaps (visuels, amputations, moteurs, intellectuels) et pas uniquement le fauteuil roulant !',
      takeaway: 'les Jeux Paralympiques accueillent de nombreux types de handicaps et pas uniquement des athlètes en fauteuil'
    },
    pi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'équipement paralympique est FAUSSE ?',
      options: ['Les lames de course en carbone contiennent de petits moteurs électriques', 'Les lames stockent et restituent l\'énergie élastique comme un ressort', 'Des guides accompagnent les coureurs déficients visuels à l\'aide d\'un lien', 'Le rugby et le basket fauteuil utilisent des fauteuils renforcés'],
      tip: 'Les lames en carbone n\'ont AUCUN moteur — ce sont des ressorts passifs propulsés uniquement par les muscles de l\'athlète !',
      takeaway: 'les lames de course en carbone n\'ont aucun moteur et fonctionnent uniquement grâce à l\'énergie musculaire de l\'athlète'
    },
    rg01: {
      badge: 'Origines du Basket',
      prompt: 'Quand le Dr James Naismith a inventé le basketball en 1891, quel objet insolite a-t-il cloué au balcon du gymnase comme premiers paniers ?',
      options: ['Des paniers de pêches en bois (à fond fermé !)', 'Des cercles en acier avec filets métalliques', 'Des seaux en plastique', 'Des buts de football'],
      tip: 'Les premiers paniers de pêches avaient un fond fermé : il fallait grimper à une échelle ou pousser le ballon avec un bâton après chaque panier !',
      takeaway: 'les premiers paniers de basketball en 1891 étaient des paniers de pêches en bois à fond fermé'
    },
    rg02: {
      badge: 'Football vs Rugby',
      prompt: 'En 1863 à Londres, la Football Association (FA) a rédigé des règles unifiées qui ont officiellement séparé le football de quel autre sport ?',
      options: ['Le Rugby (en interdisant de porter le ballon à la main)', 'Le Volleyball', 'La Natation', 'Le Badminton'],
      tip: 'Avant 1863, chaque école avait ses propres règles mêlant pieds et mains — la FA a séparé le football du rugby !',
      takeaway: 'les règles de la FA en 1863 ont officiellement séparé le football du rugby'
    },
    rg03: {
      badge: 'Pistes d\'Athlétisme',
      prompt: 'Comment le passage des pistes en terre/cendrée aux pistes SYNTHÉTIQUES en polyuréthane (dès les JO de 1968) a-t-il transformé la course ?',
      options: ['Meilleure adhérence, restitution d\'énergie et rapidité par tous les temps', 'Courses beaucoup plus lentes', 'Interdiction de porter des chaussures', 'Suppression des couloirs'],
      tip: 'Les pistes synthétiques évacuent la pluie et offrent un appui ferme et dynamique, favorisant de nombreux records !',
      takeaway: 'les pistes synthétiques (introduites aux JO de 1968) ont apporté une meilleure adhérence et des chronos plus rapides'
    },
    rg04: {
      badge: 'Réflexe Rapide',
      prompt: 'Les anciens ballons de football en cuir du début du XXe siècle absorbaient-ils l\'eau de pluie au point de devenir très lourds de la tête ?',
      options: ['Oui — ils se gorgeaient d\'eau et s\'alourdissaient', 'Non — ils étaient déjà en synthétique étanche'],
      tip: 'Les anciens ballons en cuir cousu pouvaient presque doubler de poids sous la pluie — les revêtements synthétiques modernes restent légers !',
      takeaway: 'les anciens ballons en cuir s\'alourdissaient sous la pluie, contrairement aux ballons synthétiques modernes'
    },
    rg05: {
      badge: 'Saut à la Perche',
      prompt: 'Pourquoi les records du saut à la perche ont-ils bondi dans les années 1960 lors du passage du bambou rigide à la FIBRE DE VERRE souple ?',
      options: ['La perche souple stocke de l\'énergie potentielle élastique et catapulte le sauteur', 'Les perches en fibre de verre mesuraient 5 m de plus', 'Les athlètes ne couraient plus avant de sauter', 'Elles pesaient 20 kg de plus'],
      tip: 'Comme un ressort de minitrampoline, la perche en fibre de verre stocke l\'énergie élastique en se pliant puis propulse le sauteur vers le haut !',
      takeaway: 'les perches souples en fibre de verre emmagasinent l\'énergie élastique et propulsent les sauteurs bien plus haut'
    },
    rg06: {
      badge: 'Évolution des Raquettes',
      prompt: 'Le passage des petites raquettes de tennis en BOIS aux raquettes plus légères en GRAPHITE/CARBONE dans les années 1980 a transformé le jeu en :',
      options: ['Agrandissant la zone de frappe idéale, la vitesse de geste et le lift (topspin)', 'Ralentissant beaucoup les services', 'Interdisant le service par-dessus la tête', 'Rendant les raquettes plus lourdes'],
      tip: 'Les cadres légers et rigides en graphite ont agrandi le tamis et décuplé la vitesse et les effets du tennis moderne !',
      takeaway: 'les raquettes en graphite ont agrandi la zone de frappe idéale et augmenté la vitesse et le lift'
    },
    rg07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX technologies modernes d\'arbitrage qui ont réduit les erreurs de jugement à l\'œil nu.',
      options: ['Caméras photo-finish électroniques (précision au millième de seconde)', 'Hawk-Eye et technologie sur la ligne de but', 'Sabliers en bois pour le 100 m', 'Compter les secondes à voix haute'],
      tip: 'La photo-finish départage les sprints au millième de seconde, tandis que Hawk-Eye et la Goal-Line Tech vérifient précisément les lignes !',
      takeaway: 'la photo-finish électronique et Hawk-Eye / Goal-Line Tech ont fortement accru la précision de l\'arbitrage'
    },
    rg08: {
      badge: 'Évolution de la Sécurité',
      prompt: 'Jusqu\'aux années 1960–70, gardiens de hockey sur glace et cyclistes du Tour de France couraient SANS casque ni masque ! Pourquoi sont-ils devenus obligatoires ?',
      options: ['Les sports se sont accélérés et la médecine a prouvé que les casques évitent des traumatismes graves', 'Uniquement pour une raison de mode', 'Les palets et les routes sont devenus mous', 'Pour cacher le visage des joueurs'],
      tip: 'Jacques Plante a popularisé le masque de gardien en 1959 et le casque est devenu obligatoire en cyclisme pro en 2003, sauvant de nombreuses vies !',
      takeaway: 'l\'augmentation des vitesses et la science médicale ont rendu casques et masques indispensables en hockey et cyclisme'
    },
    rg09: {
      badge: 'Règles pour le Rythme',
      prompt: 'En 1954, le basketball a introduit l\'horloge des 24 secondes (et en 1992 le football a interdit au gardien de prendre une passe volontaire à la main). Quel problème commun cela a-t-il résolu ?',
      options: ['Empêcher les équipes de gagner du temps et rendre le jeu plus rapide et offensif', 'Rallonger les matchs de 5 heures', 'Supprimer toutes les passes', 'Autoriser 20 joueurs sur le terrain'],
      tip: 'Avant ces deux règles, les équipes qui menaient pouvaient confisquer le ballon sans attaquer — ces réformes ont dynamisé les deux sports !',
      takeaway: 'l\'horloge des 24 s (1954) et la règle de la passe en retrait (1992) ont stoppé l\'anti-jeu et accéléré le spectacle'
    },
    rg10: {
      badge: 'Limites Technologiques',
      prompt: 'En 2009, les combinaisons intégrales en polyuréthane ont fait tomber 43 records du monde en un seul Mondial de natation. Qu\'a décidé la fédération internationale en 2010 ?',
      options: ['Interdire ces combinaisons pour que les records reflètent l\'athlète et non le « dopage technologique »', 'Obliger les nageurs à porter deux combinaisons', 'Raccourcir les bassins à 25 m', 'Interdire les lunettes de natation'],
      tip: 'Quand une technologie fausse l\'équité sportive, les fédérations fixent des limites pour préserver la valeur de la performance humaine !',
      takeaway: 'les fédérations encadrent parfois le matériel (comme l\'interdiction des combinaisons polyuréthane en 2010) pour préserver l\'équité'
    },
    rg11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'évolution des règles et du matériel est FAUSSE ?',
      options: ['On pouvait faire le Fosbury Flop en sécurité dans du sable dur en 1900', 'Les épais tapis en mousse des années 1960 ont rendu le Fosbury Flop sûr', 'L\'horloge des 24 s (1954) a stoppé l\'anti-jeu en basket', 'Le chronométrage électronique a remplacé le chronomètre manuel'],
      tip: 'Avant l\'arrivée des épais tapis en mousse dans les années 1960, atterrir sur le dos dans le sable aurait été trop dangereux !',
      takeaway: 'ce sont les épais tapis en mousse des années 1960 qui ont permis l\'invention du Fosbury Flop en sécurité'
    },
    rg12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'histoire des règles est FAUSSE ?',
      options: ['Les cartons jaune et rouge existaient dès le premier match de 1863', 'Les cartons ont été introduits au Mondial 1970 (inspirés des feux tricolores !)', 'Le volleyball a adopté le point par échange en 1999', 'Le tennis a introduit le tie-break en 1970 pour éviter des sets interminables'],
      tip: 'L\'arbitre anglais Ken Aston a inventé les cartons jaune et rouge (inspirés des feux de circulation !) pour la Coupe du Monde 1970 !',
      takeaway: 'les cartons jaune et rouge ont été créés pour le Mondial 1970 afin d\'être compris dans toutes les langues'
    },
    ef01: {
      badge: 'Capitale Olympique',
      prompt: 'Quelle ville suisse au bord du lac Léman accueille le siège du Comité International Olympique (CIO) depuis 1915 et porte le titre officiel de « Capitale Olympique » ?',
      options: ['Lausanne', 'Berne', 'Bâle', 'Lugano'],
      tip: 'Lausanne (à environ 45 minutes du Collège du Léman !) abrite le CIO, le Musée Olympique et des dizaines de fédérations internationales !',
      takeaway: 'Lausanne en Suisse accueille le CIO depuis 1915 et est officiellement la « Capitale Olympique »'
    },
    ef02: {
      badge: 'Parité Historique',
      prompt: 'Quels Jeux Olympiques d\'été ont été les TOUT PREMIERS de l\'histoire à atteindre une parité parfaite 50/50 entre athlètes féminines et masculins ?',
      options: ['Paris 2024', 'Athènes 1896', 'Londres 1948', 'Montréal 1976'],
      tip: 'De 0 % de femmes en 1896 et ~2 % à Paris 1900, les Jeux ont atteint une parité numérique 50/50 à Paris en 2024 !',
      takeaway: 'Paris 2024 a été la première édition des Jeux Olympiques à atteindre une parité 50/50 entre femmes et hommes'
    },
    ef03: {
      badge: 'Hôte Suisse d\'Hiver',
      prompt: 'Quelle célèbre station alpine suisse a accueilli les Jeux Olympiques d\'hiver DEUX FOIS (en 1928 et 1948) ?',
      options: ['Saint-Moritz', 'Genève', 'Zurich', 'Lausanne'],
      tip: 'Saint-Moritz (Grisons) a accueilli les JO d\'hiver en 1928 et 1948 — et Lausanne a organisé les JO de la Jeunesse d\'hiver en 2020 !',
      takeaway: 'Saint-Moritz en Suisse a accueilli deux fois les Jeux Olympiques d\'hiver, en 1928 et 1948'
    },
    ef04: {
      badge: 'Réflexe Rapide',
      prompt: 'Les femmes ont-elles été exclues du MARATHON OLYMPIQUE jusqu\'en 1984 à Los Angeles (remporté par Joan Benoit) ?',
      options: ['Oui — premier Marathon olympique féminin en 1984', 'Non — elles y participent depuis 1896'],
      tip: 'De faux mythes prétendaient la longue distance dangereuse pour les femmes — des pionnières comme Kathrine Switzer (1967) ont ouvert la voie à 1984 !',
      takeaway: 'le premier Marathon olympique féminin n\'a eu lieu qu\'en 1984 à Los Angeles (remporté par Joan Benoit)'
    },
    ef05: {
      badge: 'Fair-Play Légendaire',
      prompt: 'Aux JO d\'hiver 1964, le bobeur italien Eugenio Monti a prêté un boulon de SON propre bobsleigh à ses rivaux britanniques, qui ont gagné l\'or ! Quel prix spécial a-t-il été le premier à recevoir ?',
      options: ['La Médaille Pierre de Coubertin du fair-play', 'Une suspension de 5 ans', 'Un carton rouge', 'La Coupe du Monde'],
      tip: 'Monti a dit : « Ils n\'ont pas gagné grâce au boulon, mais parce qu\'ils ont fait la descente la plus rapide ! » Un modèle d\'esprit sportif.',
      takeaway: 'Eugenio Monti a reçu la première Médaille Pierre de Coubertin en 1964 pour avoir aidé ses rivaux britanniques'
    },
    ef06: {
      badge: 'Sport Propre',
      prompt: 'Fondée à Lausanne en 1999, quelle est la mission de l\'AMA / WADA (Agence Mondiale Antidopage) ?',
      options: ['Protéger les athlètes propres et l\'équité en luttant contre le dopage', 'Construire des stades de football', 'Tracer le parcours du Tour de Suisse', 'Vendre des boissons sportives'],
      tip: 'L\'AMA harmonise les règles antidopage mondiales pour que la victoire récompense l\'entraînement et le talent, jamais la triche !',
      takeaway: 'fondée à Lausanne en 1999, l\'Agence Mondiale Antidopage protège les athlètes propres et l\'équité sportive'
    },
    ef07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX grandes traditions ou repères du sport en Suisse.',
      options: ['Le Tour de Suisse (grande course cycliste par étapes depuis 1933)', 'Le Musée Olympique de Lausanne et de nombreuses fédérations mondiales', 'L\'organisation des JO d\'été de 1896', 'L\'invention du cricket en 1700'],
      tip: 'La Suisse est un carrefour mondial du sport : Tour de Suisse (1933), CIO, FIVB, UCI (Aigle), UEFA (Nyon) et FIFA (Zurich) !',
      takeaway: 'la Suisse accueille le Tour de Suisse (depuis 1933) et les sièges du CIO, de l\'UCI, de la FIVB, de l\'UEFA et de la FIFA'
    },
    ef08: {
      badge: 'Briser les Barrières',
      prompt: 'En 1947, Jackie Robinson a brisé la barrière raciale en Major League Baseball (MLB). Pourquoi son numéro 42 est-il retiré dans TOUTES les équipes MLB ?',
      options: ['Pour honorer son courage face à la ségrégation malgré une forte hostilité', 'Parce que 42 est le nombre maximal de joueurs', 'Parce qu\'il a marqué 42 buts en un match', 'Parce que les numéros au-dessus de 40 sont interdits'],
      tip: 'Chaque 15 avril (Jackie Robinson Day), tous les joueurs de MLB portent le n° 42 en hommage à son combat pour l\'égalité !',
      takeaway: 'Jackie Robinson a brisé la barrière raciale en baseball en 1947 et son numéro 42 est retiré dans toute la MLB'
    },
    ef09: {
      badge: 'Loi pour l\'Égalité',
      prompt: 'Adoptée aux États-Unis en 1972, comment la loi historique TITLE IX a-t-elle transformé le sport féminin ?',
      options: ['Imposé l\'égalité d\'accès et de financement pour les filles/femmes dans le sport scolaire et universitaire', 'Interdit l\'athlétisme aux femmes', 'Concerné uniquement le golf professionnel', 'Réduit de moitié la durée des matchs féminins'],
      tip: 'Avant Title IX (1972), très peu de lycéennes avaient accès au sport scolaire — la participation féminine a ensuite été multipliée par plus de dix !',
      takeaway: 'la loi Title IX (1972) a imposé l\'égalité d\'accès au sport scolaire et universitaire pour les filles et les femmes'
    },
    ef10: {
      badge: 'Geste Historique 1968',
      prompt: 'Aux JO de Mexico 1968, les sprinteurs Tommie Smith et John Carlos ont levé un poing ganté sur le podium du 200 m (soutenus par l\'Australien Peter Norman). Quelle cause défendaient-ils ?',
      options: ['Les droits humains et l\'égalité raciale', 'Changer la couleur de la piste', 'Contester le Fosbury Flop', 'Allonger les échauffements'],
      tip: 'Les trois médaillés portaient le badge pour les droits humains — l\'un des gestes civiques les plus marquants de l\'histoire du sport.',
      takeaway: 'Tommie Smith, John Carlos et Peter Norman ont défendu les droits humains et l\'égalité raciale sur le podium de 1968'
    },
    ef11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'égalité dans le sport est FAUSSE ?',
      options: ['Les femmes reçoivent les mêmes primes que les hommes dans tous les sports depuis 1920', 'Billie Jean King a obtenu l\'égalité des primes à l\'US Open 1973', 'Paris 2024 a été la 1re édition olympique à parité 50/50', 'L\'AMA (WADA) a été fondée en 1999 pour protéger le sport propre'],
      tip: 'L\'égalité des primes a demandé des décennies de combat — Billie Jean King l\'a obtenue à l\'US Open 1973 et Wimbledon l\'a adoptée en 2007 !',
      takeaway: 'l\'égalité des primes a nécessité des décennies de mobilisation, notamment grâce à Billie Jean King dès 1973'
    },
    ef12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le rôle de la Suisse dans le sport mondial est FAUSSE ?',
      options: ['La Suisse n\'a jamais accueilli de Jeux Olympiques', 'Saint-Moritz a accueilli les JO d\'hiver en 1928 et 1948', 'Lausanne est la Capitale Olympique et siège du CIO', 'L\'UEFA (Nyon) et l\'UCI (Aigle) ont leur siège près du lac Léman'],
      tip: 'La Suisse a accueilli DEUX fois les JO d\'hiver à Saint-Moritz (1928 et 1948), ainsi que les JO de la Jeunesse d\'hiver 2020 à Lausanne !',
      takeaway: 'la Suisse a accueilli deux fois les JO d\'hiver à Saint-Moritz (1928, 1948) et héberge le CIO, l\'UEFA, l\'UCI et la FIVB'
    }
  }
};
