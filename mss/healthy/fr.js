// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Healthy Living — mss/healthy-living/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Hygiène de Vie',
  reflectionTitle: 'RÉFLEXION HYGIÈNE DE VIE',

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🥗 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: '2. ⏱️ Quel est ton niveau de confiance en Hygiène de Vie ? Choisis ton chrono :',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide Hygiène de Vie →',
    refCalloutSub: "L'essentiel des 5 axes (alimentation, hydratation, sommeil, bien-être mental et habitudes actives) avant de commencer.",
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
    diaryHeader: "🥗 Hygiène de Vie — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. L'évaporation de la sueur et la mélatonine se relient aux Sciences, les étiquettes sucre/caféine aux Maths, et le sommeil soutient l'EPS et le Panthers Challenge...",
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
    balanced_fuel: '1. Alimentation Équilibrée (12)',
    hydration_drinks: '2. Hydratation & Boissons (12)',
    sleep_recovery: '3. Sommeil, Récupération & Écrans (12)',
    mental_social: '4. Bien-Être Mental & Social (12)',
    active_habits: '5. Habitudes Actives & Mythes (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🧘', title: 'Pause Respiration Carrée', prompt: "Fais un cycle calme de Respiration Carrée maintenant : inspire 4 secondes, bloque 4, expire 4, bloque 4 !" },
    { emoji: '💧', title: 'Bilan Hydratation', prompt: "Fais le point 20 secondes : as-tu ta gourde d'eau aujourd'hui et quand as-tu bu ta dernière gorgée ?" },
    { emoji: '👀', title: 'Observateur d\'Énergie', prompt: "Observe la classe en action pendant 20 secondes : remarque comment le mouvement et l'esprit d'équipe boostent l'humeur !" },
    { emoji: '🥗', title: 'Prochain Repas Équilibré', prompt: "Pense à ton prochain passage au Panthers Café, à la cantine ou au dîner : imagine une moitié de légumes/fruits + glucides complets + protéines." }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Balanced Fuel & Smart Nutrition -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🥗</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Énergie &amp; Croissance</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Alimentation Équilibrée</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Assiette Équilibrée :</strong> Moitié fruits et légumes colorés (vitamines, fibres), quart céréales complètes (énergie stable), quart protéines (réparation musculaire).</li>
        <li>• <strong>Bons Lipides &amp; Micronutriments :</strong> Huile d'olive, noix, avocat et poissons gras soutiennent cerveau, hormones, membranes cellulaires, organes vitaux et absorption des vitamines <strong>A, D, E, K</strong>. Le fer transporte l'oxygène ; calcium + vitamine D renforcent les os.</li>
        <li>• <strong>Équilibre au Panthers Café :</strong> Privilégie les choix équilibrés (wraps, sandwichs, fruits, eau) au quotidien et garde les donuts pour des plaisirs occasionnels.</li>
      </ul>
    </div>

    <!-- 2. Hydration & Smart Drinks -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">💧</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Vigilance &amp; Fraîcheur</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Hydratation &amp; Boissons</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>L'Eau d'Abord :</strong> Vise une urine jaune très pâle (Niveau 1) en buvant régulièrement à ta gourde — même une légère déshydratation ralentit les réflexes.</li>
        <li>• <strong>Éviter l'Habitude Sucré-Caféiné :</strong> Boissons énergisantes, colas et cafés glacés sucrés provoquent coups de barre, nervosité, caries et bloquent la pression de sommeil (adénosine) jusqu'au coucher.</li>
        <li>• <strong>Boissons Sportives :</strong> Utiles surtout lors d'efforts longs (60+ min) et très intenses — pas au bureau ni en EPS classique.</li>
      </ul>
    </div>

    <!-- 3. Sleep, Recovery & Screen Hygiene -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">🌙</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • 8–10 h &amp; Réparation</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Sommeil, Récupération &amp; Écrans</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Réparation Nocturne :</strong> Les adolescents ont généralement besoin de <strong>8 à 10 h</strong> de sommeil — le sommeil profond libère l'hormone de croissance et consolide la mémoire et les gestes sportifs.</li>
        <li>• <strong>Sas Sans Écran :</strong> La lumière vive au lit retarde la <strong>mélatonine</strong> ; charge tes appareils hors de la chambre et respecte des jours de repos pour éviter surentraînement et « jetlag social ».</li>
      </ul>
    </div>

    <!-- 4. Mental & Social Well-Being -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧠</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • Humeur, Calme &amp; Lien</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Bien-Être Mental &amp; Social</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Cerveau &amp; Stress :</strong> Bouger libère des endorphines, améliore l'attention en classe et régule le stress chronique (cortisol). Utilise la <strong>Respiration Carrée (4-4-4-4)</strong> pour te recentrer.</li>
        <li>• <strong>Limites Saines :</strong> Les réseaux sociaux sont des vitrines filtrées ; les vraies amitiés, l'esprit de croissance (« pas encore ») et les activités choisies nourrissent un bien-être durable.</li>
      </ul>
    </div>

    <!-- 5. Active Daily Habits & Myth Busters -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🏃</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • 60 min OMS &amp; Mythes</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Habitudes Actives &amp; Mythes Démontés</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Repères OMS Jeunes :</strong> Au moins <strong>60 minutes/jour</strong> d'activité modérée à soutenue (marche, vélo, EPS, jeux) + efforts soutenus et renforcement musculaire/osseux au moins <strong>3 jours/semaine</strong>.</li>
        <li>• <strong>Habitudes &amp; Mythes :</strong> Rends les bons choix visibles et faciles ; la régularité bat les excès de 3 jours ; une douleur articulaire vive impose l'arrêt ; et la transpiration ne mesure pas la qualité d'une séance.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    bf01: {
      badge: 'Assiette Équilibrée',
      prompt: 'Observe le schéma de l\'assiette équilibrée. Quelle zone numérotée doit remplir environ la MOITIÉ de l\'assiette avec des fruits et légumes colorés ?',
      options: ['Zone 1', 'Zone 2', 'Zone 3', 'Aucune zone'],
      tip: 'La Zone 1 occupe la moitié de l\'assiette — les fruits et légumes apportent vitamines, minéraux et fibres !',
      takeaway: 'les fruits et légumes colorés doivent occuper environ la moitié d\'une assiette équilibrée pour les vitamines et les fibres'
    },
    bf02: {
      badge: 'Bâtisseurs Musculaires',
      prompt: 'Observe le schéma de l\'assiette. La Zone 3 représente les PROTÉINES (œufs, légumineuses, poulet, tofu, yaourt). Quel est leur rôle principal ?',
      options: ['Construire et réparer les muscles et les tissus', 'Donner uniquement un pic de sucre rapide', 'Remplacer l\'eau pendant l\'EPS', 'Endormir avant les cours'],
      tip: 'Les protéines apportent les acides aminés nécessaires pour réparer et développer tes muscles après l\'effort !',
      takeaway: 'les protéines fournissent les éléments nécessaires pour construire et réparer les muscles et tissus'
    },
    bf03: {
      badge: 'Carburant Principal',
      prompt: 'Quel macronutriment (présent dans l\'avoine, les pâtes, le riz, le pain et les fruits) est la source d\'énergie PRINCIPALE du cerveau et des muscles ?',
      options: ['Les glucides', 'L\'eau', 'Le calcium', 'La vitamine C'],
      tip: 'Les glucides fournissent le glucose — le carburant préféré du cerveau pour se concentrer et des muscles pour bouger !',
      takeaway: 'les glucides constituent la source d\'énergie principale du cerveau et des muscles actifs'
    },
    bf04: {
      badge: 'Réflexe Rapide',
      prompt: 'Les bonnes graisses (huile d\'olive, noix, graines, avocat, poissons gras) aident-elles le cerveau et l\'absorption des vitamines A, D, E et K ?',
      options: ['Oui — essentielles au cerveau et vitamines', 'Non — toutes les graisses sont inutiles'],
      tip: 'Les bons lipides soutiennent le cerveau, les membranes cellulaires, les hormones et l\'absorption des vitamines A, D, E et K !',
      takeaway: 'les bonnes graisses soutiennent le cerveau, les membranes cellulaires et l\'absorption des vitamines A, D, E et K'
    },
    bf05: {
      badge: 'Énergie Durable',
      prompt: 'Observe la Zone 2 de l\'assiette (céréales complètes : avoine, riz complet, pain complet). Pourquoi sont-elles meilleures que les viennoiseries sucrées pour une longue matinée ?',
      options: ['Elles libèrent l\'énergie lentement et durablement sans coup de barre', 'Elles ne contiennent aucune énergie', 'Elles se digèrent en 10 secondes', 'Elles remplacent le sommeil'],
      tip: 'Les glucides complexes riches en fibres libèrent l\'énergie progressivement, évitant les pics suivis d\'un coup de fatigue !',
      takeaway: 'les glucides complexes libèrent l\'énergie de manière stable sans provoquer de coup de barre'
    },
    bf06: {
      badge: 'Choix au Panthers Café',
      prompt: 'Tu passes au Panthers Café 60 minutes avant l\'EPS ou un club sportif. Quel choix t\'apporte l\'énergie la plus stable sans coup de fatigue ?',
      options: ['Un sandwich/wrap complet + un fruit + de l\'eau', 'Deux donuts glacés + un soda sucré', 'Uniquement un paquet de bonbons', 'Ne rien manger depuis le matin'],
      tip: 'Le Panthers Café propose des options saines et des gourmandises : un sandwich/wrap, un fruit et de l\'eau assurent une énergie régulière !',
      takeaway: 'choisir un sandwich, un fruit et de l\'eau au Panthers Café fournit une énergie régulière avant le sport'
    },
    bf07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX rôles biologiques exacts des BONNES GRAISSES (lipides insaturés et oméga-3) chez un adolescent.',
      options: ['Soutenir le cerveau, les hormones et les membranes cellulaires', 'Aider à absorber les vitamines A, D, E, K et protéger les organes vitaux', 'Servir de carburant principal sur un sprint de 60 m', 'Remplacer l\'eau dans le sang'],
      tip: 'Les bonnes graisses soutiennent cerveau, hormones et membranes cellulaires, protègent les organes vitaux et absorbent les vitamines A, D, E, K !',
      takeaway: 'les bonnes graisses soutiennent cerveau, hormones, membranes cellulaires, organes vitaux et absorption des vitamines A, D, E, K'
    },
    bf08: {
      badge: 'Récupération Post-Sport',
      prompt: 'Après un match intense ou le Panthers Fitness Challenge, pourquoi associer GLUCIDES + PROTÉINES est-il idéal pour récupérer ?',
      options: ['Les glucides rechargent l\'énergie musculaire ; les protéines réparent les muscles', 'Les glucides font dormir ; les protéines rafraîchissent la peau', 'Les protéines hydratent ; les glucides remplacent les vitamines', 'Un seul nutriment suffit toujours'],
      tip: 'Les glucides reconstituent tes réserves d\'énergie (glycogène) pendant que les protéines réparent les fibres musculaires sollicitées !',
      takeaway: 'associer glucides et protéines après l\'effort recharge les réserves d\'énergie et répare les muscles'
    },
    bf09: {
      badge: 'Équilibre au Quotidien',
      prompt: 'Le Panthers Café propose à la fois fruits/wraps et donuts/pâtisseries. Quelle est l\'attitude la plus saine sur le long terme face aux donuts ?',
      options: ['En profiter occasionnellement tout en privilégiant des choix équilibrés au quotidien', 'Manger des donuts tous les midis', 'Paniquer et sauter le dîner après un donut', 'Remplacer tous les légumes par des comprimés'],
      tip: 'Une alimentation saine repose sur les habitudes régulières (majorité d\'aliments nutritifs), sans interdit extrême : un plaisir occasionnel a sa place !',
      takeaway: 'une alimentation équilibrée privilégie les aliments nutritifs au quotidien tout en laissant place aux plaisirs occasionnels'
    },
    bf10: {
      badge: 'Micronutriments Clés',
      prompt: 'Pourquoi le FER (épinards, lentilles, viande) et le CALCIUM + VITAMINE D sont-ils essentiels pendant la croissance au Collège ?',
      options: ['Le fer transporte l\'oxygène dans le sang ; calcium & vit. D renforcent les os', 'Ils servent uniquement après 50 ans', 'Ils remplacent complètement les glucides', 'Le fer sert uniquement à refroidir le corps'],
      tip: 'L\'adolescence est une période clé pour bâtir la solidité des os (calcium + vitamine D), tandis que le fer transporte l\'oxygène vers les muscles !',
      takeaway: 'le fer transporte l\'oxygène dans le sang et le couple calcium + vitamine D renforce durablement les os'
    },
    bf11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la nutrition des adolescents actifs est FAUSSE ?',
      options: ['Supprimer tous les glucides est le meilleur moyen d\'augmenter son endurance', 'Les céréales complètes offrent une concentration plus stable', 'Les protéines aident les muscles à se réparer', 'Les fruits et légumes apportent vitamines et fibres'],
      tip: 'Les glucides sont le carburant principal de l\'endurance — les supprimer entraîne fatigue et baisse de concentration !',
      takeaway: 'supprimer les glucides nuit à l\'endurance et à la concentration des adolescents actifs'
    },
    bf12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les lipides (graisses) est FAUSSE ?',
      options: ['Toutes les graisses doivent être supprimées d\'une alimentation saine', 'Les bonnes graisses aident à absorber les vitamines A, D, E et K', 'Huile d\'olive, noix, avocat et poissons gras contiennent de bons lipides', 'Les lipides jouent un rôle clé pour le cerveau et les hormones'],
      tip: 'Le corps a BESOIN de bons lipides insaturés — il faut simplement limiter les graisses ultra-transformées !',
      takeaway: 'les bonnes graisses sont indispensables au cerveau, aux hormones et aux vitamines et ne doivent pas être supprimées'
    },
    hd01: {
      badge: 'Test d\'Hydratation',
      prompt: 'Observe l\'échelle de couleur d\'hydratation. Quel niveau numéroté indique que tu es BIEN HYDRATÉ(E) ?',
      options: ['Niveau 1 (jaune très pâle)', 'Niveau 2 (jaune moyen)', 'Niveau 3 (ambre foncé)', 'Aucun niveau'],
      tip: 'Le Niveau 1 (jaune très pâle) indique une bonne hydratation ; plus la couleur fonce, plus il faut boire de l\'eau !',
      takeaway: 'une couleur jaune très pâle (Niveau 1) est un repère simple d\'une bonne hydratation'
    },
    hd02: {
      badge: 'Test d\'Hydratation',
      prompt: 'Observe l\'échelle d\'hydratation. Si tu observes le Niveau 3 (ambre foncé), que t\'indique ton corps ?',
      options: ['Tu es déshydraté(e) — bois de l\'eau rapidement', 'Tu as bu beaucoup trop d\'eau', 'Tu dois boire une boisson énergisante', 'Tu dois arrêter de boire pendant 24 h'],
      tip: 'Le Niveau 3 (ambre foncé) indique un manque d\'eau — bois régulièrement de l\'eau plate !',
      takeaway: 'une couleur ambre foncé signale une déshydratation et le besoin de boire de l\'eau'
    },
    hd03: {
      badge: 'Boisson Quotidienne',
      prompt: 'Quelle est la MEILLEURE boisson au quotidien pour les cours, la concentration et une séance d\'EPS classique de 45 minutes ?',
      options: ['De l\'eau plate', 'Des boissons énergisantes caféinées', 'Des sodas sucrés', 'Du café glacé sucré'],
      tip: 'L\'eau plate hydrate cerveau et muscles sans pic de sucre, sans nervosité et sans abîmer les dents !',
      takeaway: 'l\'eau plate est la meilleure boisson quotidienne pour l\'école et les cours d\'EPS'
    },
    hd04: {
      badge: 'Réflexe Rapide',
      prompt: 'Une déshydratation même LÉGÈRE peut-elle provoquer des maux de tête, réduire ta concentration et ralentir ton temps de réaction en sport ?',
      options: ['Oui — impacte cerveau et réflexes', 'Non — l\'eau ne concerne que les muscles'],
      tip: 'Même un léger manque d\'eau diminue la vigilance, provoque des maux de tête et ralentit les réflexes !',
      takeaway: 'une déshydratation même légère peut causer maux de tête, baisse d\'attention et réflexes plus lents'
    },
    hd05: {
      badge: 'Habitudes Boissons',
      prompt: 'Pourquoi prendre l\'habitude quotidienne des BOISSONS SUCRÉES ET CAFÉINÉES (boissons énergisantes, colas, cafés glacés sucrés) est-il mauvais au Collège ?',
      options: ['Coups de barre, nervosité, mauvais sommeil et caries', 'Fait gagner du muscle pendant la nuit', 'Améliore le sommeil profond', 'Hydrate mieux que l\'eau plate'],
      tip: 'Ces boissons créent un cercle vicieux : coup de fouet artificiel → chute d\'énergie → mauvais sommeil → fatigue le lendemain !',
      takeaway: 'l\'habitude des boissons sucrées caféinées provoque coups de barre, nervosité, troubles du sommeil et caries'
    },
    hd06: {
      badge: 'Boissons Isotoniques',
      prompt: 'Dans quelle situation une BOISSON SPORTIVE (électrolytes) devient-elle réellement utile à la place de l\'eau plate ?',
      options: ['Effort long (60+ min), intense et très transpirant (tournoi/chaleur)', 'Assis au bureau devant un écran', 'Pendant 10 minutes de marche vers le bus', 'Chaque matin à la place du petit-déjeuner'],
      tip: 'Pour la journée scolaire et l\'EPS classique, l\'eau suffit ; les électrolytes servent surtout lors d\'efforts longs (60+ min) très intenses !',
      takeaway: 'les boissons sportives aux électrolytes ne sont vraiment utiles que lors d\'efforts longs (60+ min) et très intenses'
    },
    hd07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes quotidiennes d\'hydratation pour un élève actif.',
      options: ['Avoir une gourde réutilisable et boire par petites gorgées', 'Boire avant, pendant et après l\'EPS sans attendre d\'avoir très soif', 'Boire 2 litres d\'un coup juste avant un sprint', 'Boire un soda caféiné après chaque cours d\'EPS'],
      tip: 'Boire régulièrement par petites gorgées garde ton hydratation stable sans alourdir l\'estomac pendant le sport !',
      takeaway: 'garder une gourde et boire régulièrement avant, pendant et après l\'EPS maintient une bonne hydratation'
    },
    hd08: {
      badge: 'Sciences du Corps',
      prompt: 'Comment la transpiration pendant un cours d\'EPS intense refroidit-elle réellement ton corps (Sciences) ?',
      options: ['L\'évaporation de la sueur sur la peau emporte la chaleur', 'La sueur gèle sur la peau', 'La sueur bloque la circulation sanguine', 'La sueur ralentit la respiration'],
      tip: 'En s\'évaporant, la sueur absorbe la chaleur de ta peau — d\'où l\'importance de boire pour recharger ce système !',
      takeaway: 'la transpiration refroidit le corps en évacuant la chaleur lors de son évaporation sur la peau'
    },
    hd09: {
      badge: 'Lecture d\'Étiquette',
      prompt: 'Une canette de 500 ml de boisson énergisante peut contenir environ 50 g de sucre (~12 cuillères à café) et ~160 mg de caféine. Quel est le double problème si on la boit à 16h ?',
      options: ['Pic/chute de sucre + caféine encore active au moment du coucher', 'Elle procure un sommeil profond et calme', 'Elle contient moins de sucre que l\'eau', 'La caféine disparaît en 15 minutes'],
      tip: 'La caféine reste active pendant de longues heures (demi-vie d\'environ 5–6 h) : une boisson à 16h perturbe encore l\'endormissement à 22h !',
      takeaway: 'une boisson énergisante l\'après-midi cumule excès de sucre et caféine encore active au coucher'
    },
    hd10: {
      badge: 'Mécanisme Caféine',
      prompt: 'Pourquoi la CAFÉINE donne-t-elle l\'impression d\'être réveillé sans apporter de véritable énergie au corps (Sciences) ?',
      options: ['Elle bloque les signaux de fatigue (adénosine) dans le cerveau', 'Elle se transforme directement en glycogène musculaire', 'Elle double l\'oxygène dans les poumons', 'Elle répare instantanément les muscles'],
      tip: 'La caféine met simplement en sourdine le signal de fatigue (adénosine) : la vraie énergie vient de l\'alimentation et du sommeil !',
      takeaway: 'la caféine masque temporairement la fatigue en bloquant l\'adénosine, sans fournir de véritable énergie'
    },
    hd11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'hydratation est FAUSSE ?',
      options: ['Attendre d\'avoir très soif est le meilleur moment pour boire lors d\'un match chaud', 'Une urine jaune très pâle indique généralement une bonne hydratation', 'Une légère déshydratation peut réduire vigilance et réflexes', 'L\'évaporation de la sueur aide à réguler la température'],
      tip: 'Quand une forte soif apparaît en plein match, la déshydratation a déjà commencé — il faut boire par petites gorgées avant !',
      takeaway: 'attendre une forte soif est trop tard : il faut s\'hydrater de manière préventive'
    },
    hd12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les boissons sucrées caféinées est FAUSSE ?',
      options: ['Les boissons énergisantes sont une habitude quotidienne recommandée au Collège', 'Un excès de caféine peut causer palpitations, nervosité et mauvais sommeil', 'Les boissons sucrées favorisent caries et coups de barre', 'L\'eau reste le meilleur choix quotidien pour l\'école et l\'EPS'],
      tip: 'Les autorités de santé déconseillent les boissons énergisantes et l\'habitude des boissons sucrées caféinées chez les jeunes !',
      takeaway: 'les boissons énergisantes sucrées et caféinées sont déconseillées comme habitude quotidienne chez les adolescents'
    },
    sr01: {
      badge: 'Objectif Sommeil',
      prompt: 'Combien d\'heures de sommeil par nuit la plupart des collégiens et adolescents ont-ils généralement besoin pour grandir et bien se concentrer ?',
      options: ['8 à 10 heures', '4 à 5 heures', '2 heures', '15 à 16 heures'],
      tip: 'Les recommandations de santé conseillent généralement 8 à 10 heures de sommeil par nuit pour les adolescents !',
      takeaway: 'les collégiens et adolescents ont généralement besoin de 8 à 10 heures de sommeil par nuit'
    },
    sr02: {
      badge: 'Horloge 24 Heures',
      prompt: 'Observe le schéma de l\'horloge de récupération 24 h. Quelle zone numérotée représente les 8 à 10 h de SOMMEIL et de réparation nocturne ?',
      options: ['Zone 3', 'Zone 1', 'Zone 2', 'Aucune zone'],
      tip: 'Zone 1 = activité en journée, Zone 2 = retour au calme sans écran, Zone 3 = 8 à 10 h de sommeil réparateur !',
      takeaway: 'le sommeil nocturne (8–10 h) est la phase clé de réparation musculaire, croissance et mémorisation'
    },
    sr03: {
      badge: 'Sas du Soir',
      prompt: 'Observe l\'horloge de récupération 24 h. Que vaut-il mieux faire durant la Zone 2 (les 30 à 60 minutes avant de dormir) ?',
      options: ['Retour au calme sans écran (lumière douce, lecture, douche)', 'Boire une boisson énergisante et jouer en ligne', 'Faire des sprints dans le jardin', 'Lancer un film de 2 heures'],
      tip: 'La Zone 2 prépare le cerveau au sommeil en éloignant les écrans et les stimulations fortes !',
      takeaway: 'un retour au calme sans écran 30 à 60 minutes avant le coucher facilite l\'endormissement'
    },
    sr04: {
      badge: 'Réflexe Rapide',
      prompt: 'Tes muscles se réparent-ils et deviennent-ils plus forts PENDANT LE REPOS ET LE SOMMEIL PROFOND plutôt que pendant l\'effort lui-même ?',
      options: ['Oui — le corps se reconstruit au repos', 'Non — ils grandissent uniquement en courant'],
      tip: 'L\'entraînement donne le signal ; c\'est pendant le repos, l\'alimentation et le sommeil profond que le corps se renforce !',
      takeaway: 'les muscles se réparent et se renforcent pendant le repos et le sommeil profond'
    },
    sr05: {
      badge: 'Effet des Écrans',
      prompt: 'Pourquoi faire défiler un téléphone ou une tablette au lit rend-il l\'endormissement beaucoup plus difficile ?',
      options: ['La lumière bleue et la stimulation retardent la mélatonine (hormone du sommeil)', 'Les écrans refroidissent l\'oreiller', 'Le téléphone coupe la respiration', 'La lumière bleue déclenche le sommeil profond'],
      tip: 'La lumière vive fait croire au cerveau qu\'il fait encore jour (bloquant la mélatonine) et les vidéos maintiennent l\'esprit en alerte !',
      takeaway: 'la lumière vive et la stimulation des écrans au lit retardent la mélatonine et maintiennent le cerveau en alerte'
    },
    sr06: {
      badge: 'Habitude Chambre',
      prompt: 'Quelle est l\'une des habitudes les plus simples et efficaces pour protéger ton sommeil les veilles de cours ?',
      options: ['Charger téléphone/iPad hors de la chambre et utiliser un réveil classique', 'Garder les notifications actives sous l\'oreiller', 'Boire un cola à 21h30', 'Se coucher à 1h du matin'],
      tip: 'Laisser les écrans charger hors de la chambre supprime la tentation de scroller et les réveils nocturnes dus aux notifications !',
      takeaway: 'charger les écrans hors de la chambre protège le sommeil des distractions et notifications nocturnes'
    },
    sr07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX fonctions essentielles assurées par ton cerveau et ton corps pendant le sommeil profond.',
      options: ['Libérer l\'hormone de croissance pour réparer muscles et os', 'Consolider la mémoire et les gestes techniques appris en cours/EPS', 'Mettre le système immunitaire en pause', 'Bloquer toute réparation musculaire'],
      tip: 'Le sommeil profond répare ton corps (hormone de croissance) et agit comme le bouton « Enregistrer » de ton cerveau !',
      takeaway: 'le sommeil profond libère l\'hormone de croissance pour réparer les tissus et consolide la mémoire et les gestes sportifs'
    },
    sr08: {
      badge: 'Jours de Repos',
      prompt: 'Pourquoi les entraîneurs incluent-ils des JOURS DE REPOS ou de récupération active (marche douce, étirements) dans une semaine sportive ?',
      options: ['Éviter les blessures de surcharge et permettre aux muscles de se renforcer', 'Uniquement pour les débutants', 'Pour perdre toute sa forme physique', 'Parce que les muscles ne fatiguent jamais'],
      tip: 'Le repos planifié évite les blessures de surcharge et permet au corps de s\'adapter pour revenir plus fort !',
      takeaway: 'les jours de repos et la récupération active préviennent les blessures de surcharge et renforcent l\'adaptation'
    },
    sr09: {
      badge: 'Décalage Social',
      prompt: 'Pourquoi dormir 5 h en semaine et « rattraper » avec 12 h le dimanche ne répare-t-il pas vraiment ta semaine ?',
      options: ['Cela dérègle l\'horloge biologique (« jetlag social ») et nuit à l\'attention toute la semaine', 'Le corps stocke le sommeil du dimanche pour le vendredi', '5 heures suffisent déjà largement', 'Dormir le dimanche efface la fatigue de la semaine'],
      tip: 'Les grands écarts d\'horaires dérèglent ton rythme circadien comme un décalage horaire — la régularité est la clé !',
      takeaway: 'dormir trop peu en semaine et rattraper le week-end dérègle l\'horloge biologique sans restaurer les performances'
    },
    sr10: {
      badge: 'Double Perturbation',
      prompt: 'Un élève boit un café glacé sucré à 17h puis regarde des vidéos au lit à 22h30. Quels DEUX mécanismes biologiques du sommeil sont perturbés ?',
      options: ['La pression de sommeil (adénosine par la caféine) + la mélatonine (écran lumineux)', 'Uniquement la digestion', 'Uniquement la souplesse des jambes', 'Uniquement le transport d\'oxygène'],
      tip: 'Double effet négatif : la caféine bloque l\'adénosine pendant que la lumière vive de l\'écran retarde la mélatonine !',
      takeaway: 'la caféine tardive bloque l\'adénosine tandis que les écrans au lit retardent la mélatonine'
    },
    sr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la récupération sportive est FAUSSE ?',
      options: ['S\'entraîner dur tous les jours sans aucun repos fait progresser le plus vite', 'Le sommeil profond soutient la réparation musculaire et l\'immunité', 'Des horaires réguliers renforcent le rythme circadien', 'Le surentraînement augmente le risque de blessure'],
      tip: 'Sans repos, la fatigue s\'accumule plus vite que la réparation, entraînant baisse de niveau et blessures !',
      takeaway: 's\'entraîner sans jours de repos augmente la fatigue et le risque de blessure au lieu d\'accélérer les progrès'
    },
    sr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le sommeil et les écrans est FAUSSE ?',
      options: ['Dormir 5 h en semaine et 12 h le dimanche restaure totalement les réflexes toute la semaine', 'Les adolescents ont généralement besoin de 8 à 10 h de sommeil', 'Les écrans lumineux au lit peuvent retarder la mélatonine', 'Charger son téléphone hors de la chambre améliore le sommeil'],
      tip: 'Rattraper le dimanche ne compense pas cinq nuits trop courtes : les réflexes et la mémoire restent affectés en semaine !',
      takeaway: 'rattraper son sommeil le dimanche ne compense pas une dette de sommeil accumulée toute la semaine'
    },
    ms01: {
      badge: 'Mouvement & Humeur',
      prompt: 'Comment l\'activité physique régulière aide-t-elle ton bien-être mental et ton humeur ?',
      options: ['Libère des hormones du bien-être (endorphines) et réduit le stress', 'Augmente toujours le stress', 'Empêche de se concentrer en classe', 'Isole des autres élèves'],
      tip: 'Bouger libère des endorphines et de la sérotonine, améliorant l\'humeur et aidant à relâcher la pression !',
      takeaway: 'l\'activité physique régulière améliore l\'humeur et régule le stress grâce aux endorphines'
    },
    ms02: {
      badge: 'Retour au Calme',
      prompt: 'À quoi sert la « RESPIRATION CARRÉE » (inspirer 4 s – bloquer 4 s – expirer 4 s – bloquer 4 s) avant un contrôle, un penalty ou le Gala ?',
      options: ['Calmer le système nerveux, le rythme cardiaque et la concentration', 'Retenir son souffle jusqu\'au vertige', 'Accélérer le cœur au maximum', 'Remplacer l\'échauffement'],
      tip: 'La respiration carrée lente active le système de détente du corps — utilisée par de nombreux sportifs et artistes !',
      takeaway: 'la respiration carrée (4-4-4-4) calme le système nerveux et stabilise la concentration sous pression'
    },
    ms03: {
      badge: 'Santé Sociale',
      prompt: 'Quel est un grand bénéfice SOCIAL de participer aux jeux d\'EPS, aux équipes scolaires ou aux clubs actifs ?',
      options: ['Développer appartenance, communication, esprit d\'équipe et amitiés', 'Rester seul en silence', 'Éviter tout travail de groupe', 'Gagner automatiquement tous les trophées'],
      tip: 'Le sport partagé renforce la confiance, la communication, l\'empathie et les amitiés !',
      takeaway: 'les sports collectifs et clubs actifs renforcent l\'appartenance, la communication et les amitiés'
    },
    ms04: {
      badge: 'Réflexe Rapide',
      prompt: 'Le bien-être mental et social est-il tout aussi important que la forme physique pour une vie saine ?',
      options: ['Oui — la santé est physique, mentale et sociale', 'Non — seuls les muscles comptent'],
      tip: 'L\'OMS définit la santé comme un état de bien-être physique, mental et social : les trois dimensions sont liées !',
      takeaway: 'la santé globale relie bien-être physique, mental et social'
    },
    ms05: {
      badge: 'Réseaux Sociaux',
      prompt: 'Pourquoi passer des heures à se comparer à des publications fitness/lifestyle très retouchées sur les réseaux sociaux peut-il nuire au bien-être ?',
      options: ['Crée des attentes irréalistes et baisse l\'estime de soi (filtres ≠ vie réelle)', 'Les réseaux montrent toujours la réalité sans filtre', 'Cela améliore le sommeil', 'Cela fait courir plus vite'],
      tip: 'Les réseaux montrent des moments choisis, éclairés et filtrés — ne compare jamais ton quotidien réel à une vitrine retouchée !',
      takeaway: 'se comparer aux vitrines filtrées des réseaux sociaux crée des attentes irréalistes et nuit à l\'estime de soi'
    },
    ms06: {
      badge: 'Gestion du Stress',
      prompt: 'Tu te sens stressé(e) et débordé(e) durant une semaine chargée de contrôles et de matchs. Quel est le réflexe le plus sain ?',
      options: ['En parler à un adulte/ami de confiance, marcher 20 min dehors et protéger ton sommeil', 'Scroller seul jusqu\'à 2h du matin avec une boisson énergisante', 'Tout garder pour soi et sauter le déjeuner', 'Arrêter totalement toute activité physique'],
      tip: 'Parler, s\'aérer en marchant et préserver son sommeil réinitialisent l\'humeur et la capacité à gérer la pression !',
      takeaway: 'en parler, s\'aérer par une marche active et protéger son sommeil aident sainement à gérer le stress'
    },
    ms07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons dont l\'activité physique régulière aide directement ton cerveau à l\'école.',
      options: ['Améliore l\'attention et la concentration en classe', 'Aide à réguler l\'humeur et diminue stress/anxiété', 'Remplace complètement les révisions', 'Fait oublier les cours'],
      tip: 'Bouger stimule la circulation cérébrale, améliore l\'attention en classe et stabilise l\'humeur !',
      takeaway: 'l\'activité physique régulière améliore la concentration en classe et aide à réguler l\'humeur'
    },
    ms08: {
      badge: 'Esprit de Croissance',
      prompt: 'Face à un nouvel exercice difficile (comme l\'ATR ou l\'allure du 1500 m), à quoi ressemble un ESPRIT DE CROISSANCE (Growth Mindset) ?',
      options: ['« Je n\'y arrive pas ENCORE — quelle étape précise puis-je travailler ? »', '« Je suis nul en sport, ça ne changera jamais »', '« Inutile d\'essayer si je ne suis pas le meilleur tout de suite »', '« Faire une erreur veut dire qu\'il faut abandonner »'],
      tip: 'Le mot « ENCORE » transforme l\'erreur en piste de progrès : les compétences se construisent par la pratique !',
      takeaway: 'l\'esprit de croissance voit les erreurs comme des repères utiles pour progresser par la pratique'
    },
    ms09: {
      badge: 'Sciences du Stress',
      prompt: 'Un léger trac avant un match peut aiguiser la vigilance, mais un stress chronique non géré maintient quelle hormone élevée en perturbant sommeil et récupération ?',
      options: ['Le cortisol', 'La mélatonine', 'L\'insuline', 'Le calcium'],
      tip: 'Un taux chroniquement élevé de cortisol perturbe le sommeil profond, la récupération et l\'immunité !',
      takeaway: 'un stress chronique non géré maintient un taux élevé de cortisol qui perturbe sommeil et récupération'
    },
    ms10: {
      badge: 'Sciences de la Motivation',
      prompt: 'En psychologie (Théorie de l\'Autodétermination), pourquoi les jeunes gardent-ils plus longtemps une activité CHOISIE entre amis qu\'une activité imposée ?',
      options: ['Le choix (autonomie) et le lien social nourrissent une motivation durable', 'Seuls les exercices forcés font progresser', 'Les amis empêchent de bouger', 'Le choix supprime tout effort'],
      tip: 'Autonomie (choisir), compétence (progresser) et appartenance (amis) rendent l\'activité physique vraiment plaisante sur la durée !',
      takeaway: 'l\'autonomie, le sentiment de progresser et le partage entre amis nourrissent une motivation durable'
    },
    ms11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le bien-être mental en sport est FAUSSE ?',
      options: ['Avoir le trac avant un grand match ou le Gala signifie qu\'on est faible', 'La respiration carrée aide à calmer le trac', 'Parler à un adulte ou ami de confiance aide à gérer le stress', 'L\'activité physique soutient l\'humeur'],
      tip: 'Le trac est totalement normal — même les champions olympiques le ressentent ! C\'est le signe que ton corps se mobilise.',
      takeaway: 'avoir le trac avant une prestation est tout à fait normal et montre que le corps se prépare à se concentrer'
    },
    ms12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les réseaux sociaux et la santé est FAUSSE ?',
      options: ['Les posts fitness d\'influenceurs montrent toujours la réalité sans mise en scène', 'Se désabonner des comptes qui font sentir mal est un réflexe sain', 'Scroller tard le soir nuit au sommeil et à l\'humeur du lendemain', 'Bouger dans la vraie vie avec des amis renforce le bien-être social'],
      tip: 'Les contenus d\'influenceurs sont souvent mis en scène ou filtrés : garder un esprit critique protège ton estime de soi !',
      takeaway: 'les publications fitness sur les réseaux sont souvent mises en scène : poser des limites saines protège le bien-être'
    },
    ah01: {
      badge: 'Recommandation OMS',
      prompt: 'Selon l\'Organisation Mondiale de la Santé (OMS), combien de temps d\'activité physique modérée à soutenue les jeunes (5–17 ans) doivent-ils viser en moyenne PAR JOUR ?',
      options: ['Au moins 60 minutes par jour', '5 minutes par semaine', '6 heures chaque jour', 'Zéro minute les jours d\'école'],
      tip: 'L\'OMS recommande en moyenne au moins 60 minutes d\'activité par jour — cumulables en plusieurs moments dans la journée !',
      takeaway: 'l\'OMS recommande aux jeunes au moins 60 minutes par jour d\'activité physique modérée à soutenue'
    },
    ah02: {
      badge: 'Mouvement Quotidien',
      prompt: 'Observe la Zone 1 de l\'horloge 24 h (activité en journée). Quel choix quotidien ajoute facilement du mouvement sans salle de sport ?',
      options: ['Marcher/vélo pour aller à l\'école, prendre les escaliers et bouger à la récré', 'Prendre l\'ascenseur pour un seul étage', 'Rester assis sur un écran à chaque pause', 'Rester assis 4 heures sans bouger'],
      tip: 'Trajets actifs, escaliers, balades et jeux à la récréation s\'additionnent naturellement vers tes 60 minutes !',
      takeaway: 'marcher, faire du vélo, prendre les escaliers et bouger aux pauses rapprochent facilement des 60 minutes quotidiennes'
    },
    ah03: {
      badge: 'Mot Clé',
      prompt: 'En sciences de la santé, que signifie le « TEMPS SÉDENTAIRE » ?',
      options: ['De longues périodes assis ou allongé en étant éveillé (écrans, jeux vidéo)', 'Courir un 1500 m', 'Dormir 9 heures la nuit', 'Jouer au football entre amis'],
      tip: 'Le temps sédentaire correspond au temps passé assis/allongé éveillé — se lever et bouger régulièrement garde corps et cerveau vifs !',
      takeaway: 'le temps sédentaire désigne les longues périodes assis ou allongé éveillé, qu\'il faut couper régulièrement'
    },
    ah04: {
      badge: 'Réflexe Rapide',
      prompt: 'La marche rapide, le vélo, le skate, la danse ou les jeux à la récréation comptent-ils tous dans tes 60 minutes quotidiennes ?',
      options: ['Oui — tout mouvement actif compte !', 'Non — seuls les matchs officiels comptent'],
      tip: 'Pas besoin de stade ni d\'arbitre : tout mouvement qui élève légèrement le rythme cardiaque compte dans les 60 minutes !',
      takeaway: 'marche active, vélo, danse, skate et jeux actifs comptent tous dans l\'objectif quotidien de 60 minutes'
    },
    ah05: {
      badge: 'Règle OMS 3 Jours',
      prompt: 'En plus des 60 minutes quotidiennes, quel autre type d\'activité l\'OMS recommande-t-elle aux jeunes au moins 3 JOURS par semaine ?',
      options: ['Activité soutenue + renforcement musculaire et osseux', 'Rester immobile 3 heures', 'Boire 3 boissons sportives', 'Soulever des charges maximales sans encadrement'],
      tip: 'Au moins 3 fois par semaine, intègre des efforts soutenus et du renforcement (sauts, grimpe, gymnastique, exercices au poids du corps) !',
      takeaway: 'l\'OMS recommande aussi des efforts soutenus et du renforcement musculaire et osseux au moins 3 jours par semaine'
    },
    ah06: {
      badge: 'Créer une Habitude',
      prompt: 'Selon la science des habitudes, quelle est la façon la PLUS SIMPLE de rendre un bon réflexe (boire de l\'eau, préparer ses affaires d\'EPS) automatique ?',
      options: ['Le rendre visible et facile (gourde sur le bureau, sac prêt la veille)', 'Compter uniquement sur sa volonté à la dernière seconde', 'Attendre d\'être motivé à 100 % chaque matin', 'Changer 15 habitudes d\'un seul coup'],
      tip: 'Aménager son environnement (gourde visible, sac d\'EPS prêt la veille) rend les bonnes habitudes faciles et durables !',
      takeaway: 'rendre les bons choix visibles et faciles dans son environnement crée des habitudes durables'
    },
    ah07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes scolaires quotidiennes qui renforcent ton énergie sur tout le trimestre.',
      options: ['Choisir eau et repas équilibrés la plupart des jours au Panthers Café / cantine', 'Couper les longues séances assises par 5 minutes de mouvement', 'Boire une boisson sucrée caféinée chaque après-midi', 'Se coucher après minuit la veille de l\'EPS'],
      tip: 'Des choix équilibrés la plupart des jours et de courtes pauses actives s\'additionnent pour garder forme et énergie !',
      takeaway: 'choisir eau et repas équilibrés au quotidien et couper les périodes assises entretiennent une énergie durable'
    },
    ah08: {
      badge: 'La Régularité Gagne',
      prompt: 'Pourquoi la RÉGULARITÉ (petites bonnes habitudes la plupart des jours) vaut-elle bien mieux que 3 jours extrêmes suivis d\'un abandon ?',
      options: ['Les petites habitudes durables s\'additionnent sans épuisement', 'Trois jours extrêmes suffisent pour toute l\'année', 'La régularité n\'a aucun effet', 'Seules les séances de 3 heures comptent'],
      tip: 'Des habitudes simples et régulières que tu peux tenir sur la durée battent toujours les efforts extrêmes trop courts !',
      takeaway: 'la régularité de petites habitudes durables surpasse toujours les efforts extrêmes de courte durée'
    },
    ah09: {
      badge: 'Calcul OMS (Maths)',
      prompt: 'Un élève marche 15 min aller et 15 min retour (30 min) puis joue 30 min au foot le midi. A-t-il atteint l\'objectif quotidien OMS, et que faut-il ajouter 3×/semaine ?',
      options: ['Oui (60 min) ; plus effort soutenu & renforcement musculaire/osseux 3×/sem.', 'Non — la marche ne compte pas', 'Oui — et plus besoin de bouger de la semaine', 'Non — il faut 180 minutes par jour'],
      tip: '30 min de marche + 30 min de foot = 60 min ! Ajoute des efforts soutenus et du renforcement au moins 3 jours par semaine.',
      takeaway: 'trajets actifs et jeux à la pause permettent d\'atteindre 60 min/jour, à compléter 3×/semaine par du renforcement'
    },
    ah10: {
      badge: 'Mythe Démonté',
      prompt: 'Pourquoi prendre le slogan « No pain, no gain » (pas de douleur, pas de résultat) au pied de la lettre peut-il être dangereux au Collège ?',
      options: ['La fatigue musculaire est normale, mais une douleur vive articulaire/tendineuse est un signal d\'alerte', 'Le sport ne doit jamais demander d\'effort', 'Une douleur vive au genou signifie qu\'on progresse', 'Il faut doubler l\'intensité en cas de douleur vive'],
      tip: 'Distingue bien l\'effort musculaire normal d\'une douleur vive ou persistante aux articulations/tendons, qui impose de s\'arrêter !',
      takeaway: 'la fatigue musculaire est normale, mais une douleur vive articulaire ou tendineuse est un signal d\'arrêt'
    },
    ah11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la vie active est FAUSSE ?',
      options: ['Il faut pratiquer un sport de compétition élite pour être considéré actif et en bonne santé', 'L\'OMS recommande en moyenne 60 minutes d\'activité quotidienne aux jeunes', 'Couper les longues périodes assises aide corps et concentration', 'Les petites habitudes quotidiennes s\'additionnent sur l\'année'],
      tip: 'Une vie active appartient à TOUT LE MONDE : marche, vélo, nage, danse, escalade ou EPS construisent une excellente santé !',
      takeaway: 'nul besoin de compétition élite : toute activité régulière construit une vie active et saine'
    },
    ah12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel mythe courant sur le sport est FAUX ?',
      options: ['Transpirer abondamment prouve toujours qu\'on a fait une meilleure séance', 'La transpiration varie selon les personnes et la température', 'Hydratation, sommeil et alimentation agissent ensemble', 'Les jours de repos limitent les blessures de surcharge'],
      tip: 'La transpiration dépend de la génétique, de l\'humidité et de la température — pas uniquement de la qualité de l\'effort !',
      takeaway: 'la quantité de sueur dépend de la génétique et de la température et ne mesure pas seule la qualité d\'une séance'
    }
  }
};
