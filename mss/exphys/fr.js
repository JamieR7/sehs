// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Basic Exercise Physiology — mss/exphys/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: "Physiologie de l'Effort",
  reflectionTitle: "RÉFLEXION PHYSIOLOGIE DE L'EFFORT",

  // 1. UI Strings
  ui: {
    backToHub: "Retour au Coach's Corner",
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: "🫀 Coach's Corner • Session Adaptative en 2 Manches",
    heroDesc: "60 questions d'EPS réparties sur 5 axes (10 questions par manche — 2 par axe). Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour ton journal itslearning !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: "2. ⏱️ Quel est ton niveau de confiance en physiologie de l'effort ? Choisis ton chrono :",
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Physiologie →',
    refCalloutSub: "L'essentiel des 5 axes (muscles & os, cœur/poumons, énergie aérobie/anaérobie, récupération et mythes) avant de commencer.",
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
    diaryHeader: "🫀 Physiologie de l'Effort — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Biologie) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les échanges gazeux O₂/CO₂ rejoignent la Biologie en Sciences, le pouls sur 15s × 4 les Maths, et l'aérobie le CdL Mile...",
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
    muscles_bones: '1. Muscles & Os (12)',
    heart_lungs: '2. Cœur, Poumons & Oxygène (12)',
    energy: '3. Énergie : Long vs Rapide (12)',
    warmup_recovery: '4. Échauffement & Récupération (12)',
    links_myths: '5. Liens Sport & Mythes (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🫀', title: 'Prise de Pouls', prompt: "Pose deux doigts doucement sur ton poignet (radial) ou ton cou (carotide). Compte tes battements sur 15 secondes, puis multiplie par 4 pour obtenir tes bpm !" },
    { emoji: '🦵', title: 'Scout des Muscles', prompt: "Observe tes camarades pendant 20 secondes : repère UN mouvement et nomme le principal groupe musculaire (quadriceps, mollets, gainage ou bras) qui travaille." },
    { emoji: '🌬️', title: 'Respiration Calme', prompt: "Assieds-toi bien droit et essaie la respiration 4-4 : inspire doucement sur 4 s, expire sur 4 s. Remarque comme ton cœur se calme." },
    { emoji: '🧍', title: 'Cage Thoracique & Posture', prompt: "Pose tes mains sur les côtés de tes côtes, tiens-toi droit et prends 3 grandes inspirations — sens ta cage thoracique s'ouvrir pour faire place à l'oxygène !" }
  ],

  // 4. Quick Reference Playbook
  playbookHtml: `    <!-- 1. Muscles & Bones -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🦴</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Les Moteurs</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Muscles &amp; Os</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Les muscles ne font que TIRER (jamais pousser) :</strong> Ils travaillent en <strong>paires antagonistes</strong> — pendant que l'un se contracte, son partenaire se relâche (<strong>biceps &amp; triceps</strong> au coude ; <strong>quadriceps &amp; ischio-jambiers</strong> au genou).</li>
        <li>• <strong>Muscles Clés &amp; Squelette :</strong> <strong>Quadriceps</strong> (avant cuisse), <strong>Ischio-jambiers</strong> (arrière cuisse), <strong>Mollets &amp; Fessiers</strong> (sprint/saut), <strong>Abdominaux</strong> (stabilisent le tronc). Les os protègent les organes vitaux et servent de leviers.</li>
      </ul>
    </div>

    <!-- 2. Heart, Lungs & Oxygen -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-emerald-400/50 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-emerald-600 text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🫀</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-[10px] uppercase tracking-wider">Axe 2 • Le Moteur</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Cœur, Poumons &amp; Oxygène</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Pourquoi on s'essouffle :</strong> La hausse du <strong>CO₂</strong> dans le sang dit au cerveau d'accélérer la respiration pour l'évacuer pendant que le cœur pompe de l'<strong>O₂</strong> frais.</li>
        <li>• <strong>Pouls &amp; Cœur Entraîné :</strong> Prends ton pouls à deux doigts (jamais le pouce) au poignet (<strong>radial</strong>) ou au cou (<strong>carotide</strong>). Un cœur entraîné pompe plus par battement → <strong>pouls au repos plus bas</strong> et récupération plus rapide.</li>
      </ul>
    </div>

    <!-- 3. Energy: Long vs. Fast -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Aérobie &amp; Anaérobie</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Énergie : Long vs Rapide</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Aérobie (« avec oxygène ») :</strong> Efforts réguliers durant plusieurs minutes — <strong>CdL Mile, 1500 m, natation régulière</strong>.</li>
        <li>• <strong>Anaérobie (« sans oxygène ») :</strong> Efforts courts et explosifs de quelques secondes — <strong>sprint 50 m, saut vertical</strong>. Produit de l'<strong>acide lactique</strong> (acidité musculaire) et une <strong>dette d'oxygène</strong> remboursée après l'effort.</li>
      </ul>
    </div>

    <!-- 4. Warm-Up, Cool-Down & Recovery -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧘</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • S'Entraîner Malin</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Échauffement, Retour au Calme &amp; Récupération</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Avant / Après :</strong> Footing léger + étirements <strong>dynamiques</strong> avant (muscles chauds et élastiques) ; marche douce + étirements <strong>statiques</strong> (15–30 s) après (évite le tournis et aide à éliminer les sous-produits acides).</li>
        <li>• <strong>Repos &amp; Sommeil :</strong> Les muscles se réparent et deviennent plus forts <strong>pendant le repos et le sommeil</strong> — pas pendant le match !</li>
      </ul>
    </div>

    <!-- 5. Sport Links & Body Myths -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔬</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Mythes vs Réalité</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens Sport &amp; Mythes du Corps</h4>
        </div>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Fait Fou :</strong> Plus de <strong>80 % des graisses brûlées</strong> sortent par les poumons sous forme de <strong>CO₂</strong> !</li>
        <li>• <strong>Mythes Démolis :</strong> <em>« No pain, no gain »</em> = <strong>FAUX</strong> (douleur aiguë = alerte). <em>« Le muscle se change en graisse »</em> = <strong>FAUX</strong>. <em>« Transpirer = pas en forme »</em> = <strong>FAUX</strong>. Bonus Maths : pouls 15 s × 4 = <strong>bpm</strong>.</li>
      </ul>
    </div>`,

  // 5. All 60 Translated Questions
  questions: {
    mb01: {
      badge: 'Carte des Muscles',
      prompt: 'Observe le schéma du coureur. Quel grand groupe musculaire se trouve au Repère 1, à l\'AVANT de la cuisse ?',
      options: ['Quadriceps', 'Ischio-jambiers', 'Mollets', 'Triceps'],
      tip: 'Les quadriceps se trouvent à l\'avant de la cuisse et tendent le genou lorsque tu frappes ou sautes.',
      takeaway: 'les quadriceps sont à l\'avant de la cuisse et tendent le genou'
    },
    mb02: {
      badge: 'Carte des Muscles',
      prompt: 'Observe le schéma du coureur. Quel groupe musculaire se trouve au Repère 2, à l\'ARRIÈRE de la cuisse ?',
      options: ['Ischio-jambiers', 'Quadriceps', 'Abdominaux', 'Biceps'],
      tip: 'Les ischio-jambiers se situent à l\'arrière de la cuisse et fléchissent le genou quand tu cours.',
      takeaway: 'les ischio-jambiers sont à l\'arrière de la cuisse et fléchissent le genou'
    },
    mb03: {
      badge: 'Réflexe Rapide',
      prompt: 'Un muscle squelettique peut-il POUSSER un os, ou les muscles peuvent-ils UNIQUEMENT TIRER sur les os ?',
      options: ['Les muscles peuvent UNIQUEMENT tirer', 'Les muscles poussent et tirent'],
      tip: 'Un muscle ne peut que se contracter et tirer — jamais pousser ! C\'est pourquoi ils fonctionnent par paires de chaque côté d\'une articulation.',
      takeaway: 'les muscles squelettiques peuvent uniquement tirer sur les os et jamais pousser'
    },
    mb04: {
      badge: 'Rôle du Squelette',
      prompt: 'Quelle partie de ton squelette agit comme une cage protectrice autour de ton cœur et de tes poumons ?',
      options: ['La cage thoracique', 'La rotule', 'Les os de la cheville', 'Les os des doigts'],
      tip: 'La cage thoracique protège ton cœur et tes poumons contre les chocs pendant le sport en EPS.',
      takeaway: 'la cage thoracique protège le cœur et les poumons des chocs pendant le sport'
    },
    mb05: {
      badge: 'Carte des Muscles',
      prompt: 'Observe le schéma du coureur. Quel groupe musculaire au Repère 3 stabilise ton tronc pendant le gainage et les rotations ?',
      options: ['Abdominaux (Gainage)', 'Mollets', 'Ischio-jambiers', 'Biceps'],
      tip: 'Les abdominaux (le gainage) entourent ton tronc pour garder la colonne stable et transmettre la force.',
      takeaway: 'les abdominaux (gainage) stabilisent le tronc pendant les planches et les rotations'
    },
    mb06: {
      badge: 'Paires Musculaires',
      prompt: 'Quand tu plies le coude pour ramener un ballon, ton BICEPS se contracte. Quel muscle partenaire à l\'arrière du bras se relâche ?',
      options: ['Triceps', 'Quadriceps', 'Mollets', 'Fessiers'],
      tip: 'Biceps (avant du bras) et triceps (arrière du bras) forment une paire antagoniste au niveau du coude.',
      takeaway: 'le biceps et le triceps fonctionnent ensemble comme une paire antagoniste au coude'
    },
    mb07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX rôles principaux de ton SQUELETTE (les os) dans le sport et la vie quotidienne.',
      options: ['Protège les organes vitaux', 'Sert de leviers aux muscles', 'Pompe l\'oxygène dans le sang', 'Digère ton repas de midi'],
      tip: 'Les os protègent des organes comme le cerveau et le cœur, soutiennent ta posture et servent de leviers aux muscles !',
      takeaway: 'les os protègent les organes vitaux et servent de leviers sur lesquels tirent les muscles'
    },
    mb08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX grands muscles du bas du corps qui donnent la puissance en sprint et en saut vertical.',
      options: ['Mollets', 'Fessiers', 'Biceps', 'Triceps'],
      tip: 'Les fessiers propulsent les hanches vers l\'avant et les mollets poussent sur le sol pour la vitesse et la détente !',
      takeaway: 'les fessiers et les mollets fournissent la puissance explosive pour sprinter et sauter'
    },
    mb09: {
      badge: 'Paires Antagonistes',
      prompt: 'Pourquoi les muscles DOIVENT-ILS travailler en paires antagonistes (comme quadriceps & ischio-jambiers) autour d\'une articulation ?',
      options: ['L\'un tire pour plier, l\'autre pour tendre', 'L\'un pousse pendant que l\'autre dort', 'Pour empêcher les os de grandir', 'Pour que les deux tirent ensemble'],
      tip: 'Comme un muscle ne peut que tirer, il en faut un pour plier l\'articulation et son partenaire opposé pour la tendre !',
      takeaway: 'les muscles travaillent en paires antagonistes car l\'un tire pour plier et l\'autre tire pour tendre'
    },
    mb10: {
      badge: 'Mouvement Articulaire',
      prompt: 'Quand tu tends le bras pour faire une passe au basketball, quel muscle se contracte et lequel se relâche ?',
      options: ['Triceps se contracte, biceps relâche', 'Biceps se contracte, triceps relâche', 'Les deux se relâchent ensemble', 'Quadriceps se contracte, mollet relâche'],
      tip: 'Pour tendre (étendre) le coude, le triceps à l\'arrière du bras tire pendant que le biceps se relâche !',
      takeaway: 'tendre le coude fait contracter le triceps pendant que le biceps se relâche'
    },
    mb11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur les muscles et les os est FAUSSE ?',
      options: ['Les muscles poussent les os en place', 'Les muscles forment des paires antagonistes', 'Les os protègent des organes comme le cerveau', 'Les quadriceps sont à l\'avant de la cuisse'],
      tip: 'Les muscles ne POUSSENT jamais ! Ils ne font que tirer — c\'est le muscle partenaire opposé qui ramène l\'os.',
      takeaway: 'les muscles ne poussent jamais les os ; c\'est le muscle partenaire qui tire pour les ramener'
    },
    mb12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle correspondance muscle-localisation est INCORRECTE ?',
      options: ['Ischio-jambiers — avant de la cuisse', 'Quadriceps — avant de la cuisse', 'Mollets — arrière du bas de jambe', 'Triceps — arrière du haut du bras'],
      tip: 'Les ischio-jambiers sont à l\'ARRIÈRE de la cuisse — ce sont les quadriceps qui sont à l\'avant !',
      takeaway: 'les ischio-jambiers se trouvent à l\'arrière de la cuisse, pas à l\'avant'
    },
    hl01: {
      badge: 'Réponse à l\'Effort',
      prompt: 'Pourquoi ta FRÉQUENCE CARDIAQUE et ta RESPIRATION accélèrent-elles dès que tu commences à courir en EPS ?',
      options: ['Éliminer le CO₂ & livrer de l\'O₂', 'Pour refroidir tes chaussures', 'Pour empêcher le sang de circuler', 'Pour te donner envie de dormir'],
      tip: 'Les muscles actifs produisent plus de CO₂, ce qui pousse tes poumons à respirer plus vite pour l\'évacuer pendant que le cœur pompe de l\'O₂ frais !',
      takeaway: 'la fréquence cardiaque et la respiration augmentent à l\'effort pour évacuer le CO₂ et livrer de l\'O₂ frais'
    },
    hl02: {
      badge: 'Courbe Cardiaque',
      prompt: 'Observe le graphique de fréquence cardiaque. Quel point numéroté montre ton corps au REPOS avant l\'exercice ?',
      options: ['Point 1 — ligne basse au repos', 'Point 2 — plateau haut actif', 'Point 3 — descente après le jeu', 'Aucun point sur le graphique'],
      tip: 'Le Point 1 est ta fréquence cardiaque au repos — basse et régulière avant de commencer à bouger !',
      takeaway: 'la fréquence cardiaque au repos forme une ligne basse et régulière avant le début de l\'exercice'
    },
    hl03: {
      badge: 'Réflexe Rapide',
      prompt: 'Pour prendre ton pouls au poignet ou au cou, dois-tu utiliser DEUX DOIGTS ou ton POUCE ?',
      options: ['Deux doigts (index & majeur)', 'Ton pouce'],
      tip: 'Ton pouce possède son propre petit battement qui peut fausser le compte — utilise toujours l\'index et le majeur !',
      takeaway: 'on prend toujours son pouls avec deux doigts (index et majeur), jamais avec le pouce'
    },
    hl04: {
      badge: 'Gaz Rejeté',
      prompt: 'Tu inspires de l\'oxygène (O₂) pour tes muscles. Quel gaz déchet tes poumons rejettent-ils à l\'EXPIRATION ?',
      options: ['Dioxyde de carbone (CO₂)', 'De l\'eau liquide pure', 'De l\'acide lactique solide', 'Uniquement de l\'azote'],
      tip: 'Le sang ramène le dioxyde de carbone (CO₂) des muscles jusqu\'aux poumons pour que tu l\'expires.',
      takeaway: 'les poumons inspirent de l\'oxygène et expirent le dioxyde de carbone produit par les muscles'
    },
    hl05: {
      badge: 'Points de Pouls',
      prompt: 'Quels sont les deux endroits les plus faciles sur ton corps pour sentir ton POULS en cours d\'EPS ?',
      options: ['Radial (poignet) & Carotide (cou)', 'Rotule & sommet de l\'épaule', 'Bout du nez & coude', 'Talon du pied & cage thoracique'],
      tip: 'L\'artère radiale (côté pouce du poignet) et la carotide (côté du cou) sont les points de pouls les plus simples !',
      takeaway: 'les artères radiale (poignet) et carotide (cou) sont les endroits les plus faciles pour prendre son pouls'
    },
    hl06: {
      badge: 'Trajet de l\'Oxygène',
      prompt: 'Quel est le bon trajet que suit l\'OXYGÈNE pour arriver jusqu\'aux muscles de tes jambes pendant un match ?',
      options: ['Poumons → Sang → Muscles actifs', 'Estomac → Os → Poumons', 'Muscles → Peau → Cœur', 'Oreilles → Sang → Poumons'],
      tip: 'Tu inspires l\'oxygène dans tes poumons, il passe dans le sang, et le cœur le pompe droit vers les muscles qui travaillent !',
      takeaway: 'l\'oxygène passe des poumons dans le sang puis est pompé vers les muscles actifs'
    },
    hl07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX changements qui arrivent à ta respiration lors d\'un match d\'EPS intense.',
      options: ['Le rythme respiratoire accélère', 'Les respirations deviennent plus profondes', 'La respiration s\'arrête totalement', 'Les poumons rétrécissent'],
      tip: 'Tu respires à la fois plus VITE et plus PROFONDÉMENT pour évacuer le CO₂ et faire entrer plein d\'O₂ chaque minute !',
      takeaway: 'pendant un effort intense, la respiration devient à la fois plus rapide et plus profonde'
    },
    hl08: {
      badge: 'Courbe Cardiaque',
      prompt: 'Observe le graphique de fréquence cardiaque. Quel repère correspond au cœur qui travaille fort pendant un MATCH ACTIF ?',
      options: ['Point 2 — plateau haut actif', 'Point 1 — ligne basse au repos', 'Point 3 — retour au calme', 'Sous l\'axe du temps'],
      tip: 'Le Point 2 montre ta fréquence cardiaque élevée et soutenue pendant que tu cours et joues !',
      takeaway: 'la fréquence cardiaque monte sur un plateau élevé pendant l\'exercice actif'
    },
    hl09: {
      badge: 'Cœur Entraîné',
      prompt: 'Pourquoi un athlète d\'endurance bien entraîné a-t-il souvent une fréquence cardiaque au REPOS plus BASSE ?',
      options: ['Cœur plus fort pompe plus par battement', 'Son cœur est beaucoup plus petit', 'Ses muscles n\'ont pas besoin d\'O₂', 'Son sang s\'arrête de couler au repos'],
      tip: 'L\'entraînement renforce le muscle cardiaque : il envoie plus de sang à chaque battement, donc bat moins souvent au repos !',
      takeaway: 'une fréquence cardiaque au repos plus basse reflète un cœur plus fort qui pompe plus de sang par battement'
    },
    hl10: {
      badge: 'Courbe Cardiaque',
      prompt: 'Observe le graphique. Chez un athlète en forme, le pouls redescend plus vite au Point 3 (Récupération). Que montre une récupération rapide ?',
      options: ['Bonne forme cardiovasculaire', 'Mauvais échauffement avant jeu', 'Muscles des jambes trop faibles', 'Ne pas avoir fait d\'effort'],
      tip: 'La vitesse à laquelle ton pouls redescend au Point 3 est l\'un des meilleurs indicateurs de forme cardiovasculaire !',
      takeaway: 'une baisse rapide de la fréquence cardiaque en récupération indique une bonne forme cardiovasculaire'
    },
    hl11: {
      badge: 'Déclencheur Respiratoire',
      prompt: 'Surprise ! Quel est le principal signal chimique qui dit à ton cerveau de respirer plus vite à l\'effort ?',
      options: ['Hausse du CO₂ dans le sang', 'Manquer totalement d\'oxygène', 'La sueur qui coule sur le front', 'Avoir l\'estomac vide'],
      tip: 'Ton cerveau détecte la hausse du CO₂ dans le sang et accélère aussitôt ta respiration pour l\'expulser !',
      takeaway: 'la hausse du dioxyde de carbone (CO₂) dans le sang est le principal signal qui accélère la respiration'
    },
    hl12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le cœur et les poumons à l\'effort est FAUSSE ?',
      options: ['Le sang apporte l\'oxygène aux poumons', 'Les poumons passent l\'O₂ dans le sang', 'Le cœur pompe le sang oxygéné', 'Les poumons expirent le CO₂'],
      tip: 'C\'est l\'inverse ! Les poumons font passer l\'O₂ DANS le sang, et le sang ramène le CO₂ vers les poumons.',
      takeaway: 'les poumons transmettent l\'oxygène au sang, tandis que le sang ramène le CO₂ vers les poumons'
    },
    en01: {
      badge: 'Filières Énergétiques',
      prompt: 'Que signifie l\'exercice AÉROBIE en français simple ?',
      options: ['« Avec oxygène » — effort long', '« Sans oxygène » — sprint de 5 s', 'Faire du sport sous l\'eau', 'S\'étirer assis sans bouger'],
      tip: 'Aérobie signifie « avec oxygène » — ton cœur et tes poumons fournissent assez d\'O₂ pour tenir un rythme régulier !',
      takeaway: 'l\'exercice aérobie signifie « avec oxygène » pour des efforts longs et réguliers'
    },
    en02: {
      badge: 'Filières Énergétiques',
      prompt: 'Que signifie l\'exercice ANAÉROBIE en EPS ?',
      options: ['« Sans oxygène » — effort explosif', 'Footing tranquille de 30 minutes', 'Marcher vers les vestiaires', 'Tenir une posture de yoga'],
      tip: 'Anaérobie signifie « sans oxygène » — tes muscles produisent de l\'énergie très vite pour des efforts courts et explosifs !',
      takeaway: 'l\'exercice anaérobie signifie « sans oxygène » pour des efforts courts et explosifs'
    },
    en03: {
      badge: 'Jauge d\'Intensité',
      prompt: 'Observe la Jauge d\'Effort. Quelle zone correspond à courir le CdL Mile ou le 1500 m à rythme régulier ?',
      options: ['Zone 2 — 15 min rythme régulier', 'Zone 1 — 10 s effort max', 'Zone 3 — marche douce / repos', 'Aucune des zones affichées'],
      tip: 'La Zone 2 (rythme régulier et durable) correspond à l\'effort aérobie typique du CdL Mile ou du 1500 m !',
      takeaway: 'courir le CdL Mile ou le 1500 m à rythme régulier est un effort aérobie'
    },
    en04: {
      badge: 'Réflexe Rapide',
      prompt: 'Un sprint de 50 mètres à fond est-il surtout AÉROBIE (régulier) ou ANAÉROBIE (explosif) ?',
      options: ['Anaérobie (explosif)', 'Aérobie (régulier)'],
      tip: 'Un sprint de 50 m est bien trop rapide et explosif pour l\'apport en oxygène seul — il tourne à l\'énergie anaérobie !',
      takeaway: 'un sprint de 50 m à fond utilise surtout la filière anaérobie explosive'
    },
    en05: {
      badge: 'Brûlure Musculaire',
      prompt: 'Lors d\'un sprint intense à fond, quel sous-produit acide s\'accumule dans tes muscles et est lié à cette sensation de brûlure ?',
      options: ['L\'acide lactique', 'De l\'oxygène pur', 'Du calcium', 'De la vapeur d\'eau'],
      tip: 'Un effort anaérobie intense accumule de l\'acide lactique et de l\'acidité musculaire (ions H⁺) — c\'est cette « brûlure » qui signale un effort maximal !',
      takeaway: 'l\'acide lactique et l\'acidité musculaire s\'accumulent lors d\'efforts anaérobies intenses'
    },
    en06: {
      badge: 'Jauge d\'Intensité',
      prompt: 'Observe la Jauge d\'Effort. Quelle zone correspond à un saut explosif au basket ou une échappée en Unihockey ?',
      options: ['Zone 1 — 10 s effort max', 'Zone 2 — 15 min rythme régulier', 'Zone 3 — marche douce / repos', 'Zone 2 et Zone 3 combinées'],
      tip: 'Les actions courtes et explosives à fond (sauts, sprints, échappées) se placent droit dans la Zone 1 (anaérobie) !',
      takeaway: 'les sauts explosifs et les échappées utilisent la filière anaérobie courte et maximale'
    },
    en07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX activités d\'EPS principalement AÉROBIES (efforts longs et réguliers).',
      options: ['Courir le CdL Mile', 'Nager 15 minutes à rythme régulier', 'Un seul saut vertical', 'Un lancer du poids unique'],
      tip: 'Tout ce que tu peux tenir régulièrement plusieurs minutes — comme le CdL Mile ou nager 15 min — est aérobie !',
      takeaway: 'le CdL Mile et la natation régulière sur 15 minutes sont des activités principalement aérobies'
    },
    en08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX activités d\'EPS principalement ANAÉROBIES (efforts courts et explosifs).',
      options: ['Un sprint de 50 m à fond', 'Une impulsion de saut en hauteur', 'Un footing facile de 20 min', 'Une marche rapide de 30 min'],
      tip: 'Les efforts puissants de quelques secondes seulement sont alimentés par la filière anaérobie !',
      takeaway: 'un sprint de 50 m et un saut en hauteur sont des activités principalement anaérobies'
    },
    en09: {
      badge: 'Dette d\'Oxygène',
      prompt: 'Pourquoi les sprinteurs continuent-ils à respirer très fort pendant une minute APRÈS avoir franchi la ligne ?',
      options: ['Rembourser dette O₂ & sous-produits', 'Parce qu\'ils oublient de respirer', 'Pour alourdir leurs jambes', 'Parce que leurs poumons rétrécissent'],
      tip: 'Pendant le sprint, tu as travaillé plus vite que l\'arrivée d\'O₂ — respirer fort après rembourse cette « dette d\'oxygène » et élimine les sous-produits acides !',
      takeaway: 'respirer fort après un sprint rembourse la dette d\'oxygène et aide à éliminer les sous-produits acides'
    },
    en10: {
      badge: 'Sports Collectifs',
      prompt: 'Dans un match de Football ou d\'Unihockey de 30 minutes, quelle filière énergétique les joueurs utilisent-ils ?',
      options: ['Les deux — aérobie & sprints anaérobies', 'Uniquement anaérobie sur 30 min', 'Uniquement aérobie sans sprint', 'Aucune filière énergétique'],
      tip: 'Les sports collectifs combinent les deux : tu trottines en aérobie, puis tu déclenches des sprints anaérobies pour le ballon !',
      takeaway: 'les sports collectifs comme le Football et l\'Unihockey combinent fond aérobie et sprints anaérobies'
    },
    en11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'exercice AÉROBIE est FAUSSE ?',
      options: ['Il ne dure que 5 à 10 secondes', 'Il signifie « avec oxygène »', 'Le CdL Mile est surtout aérobie', 'Cœur et poumons livrent l\'O₂ en continu'],
      tip: 'L\'exercice aérobie dure des minutes voire des heures — 5 à 10 secondes à fond, c\'est de l\'ANAÉROBIE !',
      takeaway: 'l\'exercice aérobie se tient sur plusieurs minutes, contrairement aux efforts anaérobies de 5 à 10 secondes'
    },
    en12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'exercice ANAÉROBIE est FAUSSE ?',
      options: ['Il ne produit jamais d\'acide lactique', 'Il alimente les efforts explosifs courts', 'Un 50 m à fond est surtout anaérobie', 'Il crée une dette d\'oxygène'],
      tip: 'Les efforts anaérobies intenses produisent bien de l\'acide lactique et de l\'acidité musculaire — d\'où la brûlure dans les jambes !',
      takeaway: 'l\'exercice anaérobie intense produit de l\'acide lactique et crée une dette d\'oxygène'
    },
    wr01: {
      badge: 'Rôle de l\'Échauffement',
      prompt: 'Pourquoi les profs d\'EPS commencent-ils toujours par un léger footing et un échauffement avant de jouer à fond ?',
      options: ['Monte le pouls & chauffe muscles', 'Pour te fatiguer avant le match', 'Pour refroidir tes muscles', 'Pour éviter de boire de l\'eau'],
      tip: 'L\'échauffement monte progressivement ton pouls et réchauffe tes muscles pour qu\'ils s\'étirent souplement sans blessure !',
      takeaway: 'l\'échauffement fait monter le pouls et réchauffe les muscles pour réduire le risque de blessure'
    },
    wr02: {
      badge: 'Réflexe Rapide',
      prompt: 'Avant un sport rapide en EPS, vaut-il mieux faire des étirements DYNAMIQUES (en mouvement) ou de longs étirements STATIQUES ?',
      options: ['Étirements dynamiques (en mouvement)', 'Longs étirements statiques'],
      tip: 'Les étirements dynamiques (fentes marchées, balancés de jambes, montées de genoux) gardent les muscles chauds et explosifs !',
      takeaway: 'les étirements dynamiques (en mouvement) sont les meilleurs pendant l\'échauffement avant l\'EPS'
    },
    wr03: {
      badge: 'Réflexe Rapide',
      prompt: 'Juste après une course intense, vaut-il mieux marcher doucement pour récupérer ou s\'effondrer tout de suite au sol ?',
      options: ['Marcher doucement (retour au calme)', 'S\'effondrer tout de suite au sol'],
      tip: 'Marcher doucement fait redescendre ton pouls progressivement et évite au sang de stagner dans tes jambes !',
      takeaway: 'marcher doucement après un effort intense aide la fréquence cardiaque à redescendre en sécurité'
    },
    wr04: {
      badge: 'Récupération',
      prompt: 'Quand tes muscles se réparent-ils vraiment pour devenir PLUS FORTS après l\'exercice ?',
      options: ['Pendant le repos et le sommeil', 'Seulement durant les 10 1res s', 'Uniquement pendant le sprint', 'Jamais — ils ne s\'adaptent pas'],
      tip: 'L\'entraînement envoie le signal, mais c\'est pendant le repos et un bon sommeil que ton corps reconstruit les muscles plus forts !',
      takeaway: 'les muscles se réparent et deviennent plus forts pendant le repos et le sommeil après l\'effort'
    },
    wr05: {
      badge: 'Types d\'Étirements',
      prompt: 'À quel moment les étirements STATIQUES (tenir une position 15–30 s) sont-ils les plus utiles en EPS ?',
      options: ['Au retour au calme après le jeu', 'Avant même de quitter le banc', 'En plein milieu d\'un sprint', 'À la place de boire de l\'eau'],
      tip: 'En fin de séance, quand les muscles sont bien chauds, les étirements statiques améliorent la souplesse et détendent !',
      takeaway: 'les étirements statiques sont idéaux lors du retour au calme quand les muscles sont chauds'
    },
    wr06: {
      badge: 'Science du Retour au Calme',
      prompt: 'Pourquoi s\'arrêter NET juste après une course difficile peut-il parfois donner le tournis ?',
      options: ['Le sang stagne dans les jambes', 'Le cœur s\'arrête pour toujours', 'Les poumons manquent d\'air', 'Les os ramollissent soudain'],
      tip: 'Marcher doucement garde les muscles des jambes actifs pour pomper le sang vers le cœur et le cerveau — évitant les vertiges !',
      takeaway: 'un retour au calme actif évite la stagnation du sang dans les jambes et prévient les vertiges'
    },
    wr07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bons exemples d\'étirements DYNAMIQUES pour un échauffement d\'EPS.',
      options: ['Fentes marchées', 'Balancés de jambes contrôlés', 'Rester assis 60 s mains aux pieds', 'S\'allonger immobile yeux fermés'],
      tip: 'Fentes marchées, cercles de bras et balancés de jambes mobilisent les articulations tout en gardant le cœur actif !',
      takeaway: 'les fentes marchées et les balancés de jambes contrôlés sont d\'excellents étirements dynamiques'
    },
    wr08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bienfaits d\'un bon RETOUR AU CALME en fin de séance d\'EPS.',
      options: ['Fait baisser le pouls doucement', 'Aide à éliminer sous-produits acides', 'Fait sprinter encore plus vite', 'Empêche de transpirer demain'],
      tip: 'Le retour au calme ramène ton pouls vers le repos et aide à éliminer les sous-produits acides pour limiter la raideur !',
      takeaway: 'le retour au calme abaisse doucement la fréquence cardiaque et aide à éliminer les sous-produits acides'
    },
    wr09: {
      badge: 'Muscles Chauds',
      prompt: 'Compare un élastique froid et un élastique chaud. Pourquoi des muscles CHAUDS risquent-ils moins de se déchirer ?',
      options: ['Ils sont plus élastiques', 'Les muscles froids sont trop forts', 'Ils se transforment en os', 'Les froids ont trop d\'oxygène'],
      tip: 'Comme un élastique chaud, un muscle échauffé est plus élastique et s\'étire en douceur au lieu de claquer !',
      takeaway: 'des muscles chauds sont plus élastiques et moins exposés aux claquages ou déchirures'
    },
    wr10: {
      badge: 'Surentraînement',
      prompt: 'Si un collégien s\'entraîne dur chaque jour sans aucun jour de repos et avec peu de sommeil, que risque-t-il le plus ?',
      options: ['Fatigue, douleurs & blessures', 'Une médaille d\'or olympique', 'Plus besoin de s\'échauffer', 'Des muscles doublés en une nuit'],
      tip: 'Sans jours de repos ni sommeil, le corps ne peut pas se réparer — menant à la fatigue et aux blessures de surcharge !',
      takeaway: 'négliger le repos et le sommeil entraîne de la fatigue et un risque plus élevé de blessure'
    },
    wr11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur un bon ÉCHAUFFEMENT en EPS est FAUSSE ?',
      options: ['Commencer à froid par un sprint 100 %', 'Monter la fréquence cardiaque peu à peu', 'Inclure des étirements dynamiques', 'Finir par des exercices du sport'],
      tip: 'Ne pars jamais à froid sur un sprint à 100 % ! Commence doucement par un footing léger avant d\'accélérer.',
      takeaway: 'il ne faut jamais commencer un échauffement à froid par un sprint à 100 %'
    },
    wr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la RÉCUPÉRATION est FAUSSE ?',
      options: ['Les muscles poussent pendant le match', 'Le sommeil est clé pour réparer', 'Le retour au calme évite le tournis', 'Le statique convient en fin de séance'],
      tip: 'Le sport donne le signal, mais tes muscles se reconstruisent et se renforcent vraiment pendant le repos et le sommeil !',
      takeaway: 'les muscles se reconstruisent et deviennent plus forts pendant le repos et le sommeil, pas pendant le match'
    },
    lm01: {
      badge: 'Lien Sport EPS',
      prompt: 'Quand tu lances ta jambe pour frapper un ballon de football, quel muscle au Repère 1 tend ton genou ?',
      options: ['Quadriceps', 'Biceps', 'Abdominaux', 'Triceps'],
      tip: 'Les quadriceps à l\'avant de la cuisse tendent puissamment ton genou au moment de frapper le ballon !',
      takeaway: 'les quadriceps tendent le genou pour donner la puissance d\'une frappe au football'
    },
    lm02: {
      badge: 'Lien Sport EPS',
      prompt: 'Quand tu tiens la PLANCHE du Panthers Fitness Challenge, quelle zone musculaire au Repère 3 travaille le plus ?',
      options: ['Abdominaux (Gainage)', 'Mollets', 'Ischio-jambiers', 'Biceps'],
      tip: 'Tes abdominaux (gainage) se contractent fort pour empêcher ton bassin de creuser pendant la planche !',
      takeaway: 'tenir la planche du Panthers Fitness Challenge sollicite avant tout les abdominaux (gainage)'
    },
    lm03: {
      badge: 'Chasseur de Mythes',
      prompt: 'MYTHE OU RÉALITÉ : « Sans douleur, pas de progrès — il faut toujours forcer sur une douleur aiguë articulaire. » VRAI ou FAUX ?',
      options: ['Faux — la douleur aiguë avertit', 'Vrai — ignorer toute douleur'],
      tip: 'Mythe démoli ! Une légère fatigue musculaire est normale, mais une douleur aiguë est l\'alarme de ton corps pour s\'arrêter.',
      takeaway: 'une douleur aiguë est un signal d\'alerte de blessure, démentant le mythe « no pain, no gain »'
    },
    lm04: {
      badge: 'Chasseur de Mythes',
      prompt: 'MYTHE OU RÉALITÉ : « Si tu arrêtes le sport, ton muscle se transforme littéralement en graisse. » VRAI ou FAUX ?',
      options: ['Faux — deux tissus différents', 'Vrai — le muscle fond en gras'],
      tip: 'Mythe démoli ! Le muscle et la graisse sont deux tissus totalement différents — l\'un ne peut JAMAIS se transformer en l\'autre !',
      takeaway: 'le muscle ne peut jamais se transformer en graisse car ce sont deux tissus totalement différents'
    },
    lm05: {
      badge: 'Lien Sport EPS',
      prompt: 'Quand tu sautes pour un smash au volley ou un rebond au basket, quels DEUX muscles des jambes te propulsent ?',
      options: ['Quadriceps & Mollets', 'Biceps & Triceps', 'Abdominaux & Cou', 'Avant-bras & Doigts'],
      tip: 'Tes quadriceps tendent tes genoux pendant que tes mollets poussent sur la pointe des pieds pour sauter haut !',
      takeaway: 'sauter au volleyball et au basketball est propulsé par les quadriceps et les mollets'
    },
    lm06: {
      badge: 'Chasseur de Mythes',
      prompt: 'Quelqu\'un dit : « Tu transpires beaucoup, tu dois manquer de forme ! » Pourquoi est-ce un MYTHE ?',
      options: ['Les athlètes transpirent tôt pour refroidir', 'Les sportifs ne transpirent jamais', 'La sueur est faite de fibres musculaires', 'Transpirer prouve un manque d\'O₂'],
      tip: 'La transpiration est ta climatisation intégrée ! Les athlètes entraînés commencent souvent à transpirer plus tôt pour mieux se refroidir.',
      takeaway: 'transpirer est le système de refroidissement du corps et ne signifie pas qu\'on manque de forme'
    },
    lm07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX liens directs entre la Physiologie de l\'Effort et tes cours de SCIENCES.',
      options: ['Échanges gazeux O₂ et CO₂', 'Muscles tirant sur les os (leviers)', 'Dates de la Coupe du Monde', 'Dessiner un logo de maillot'],
      tip: 'La respiration (échanges gazeux) et les leviers biomécaniques sont de la Biologie et de la Physique en direct sur le terrain !',
      takeaway: 'la physiologie de l\'effort relie l\'EPS aux Sciences par les échanges gazeux et les leviers osseux'
    },
    lm08: {
      badge: 'Lien Sport EPS',
      prompt: 'Quand tu gères ton allure régulièrement sur tout le CdL Mile, quelle filière énergétique fait le gros du travail ?',
      options: ['Aérobie (« avec oxygène »)', 'Anaérobie (sprint de 10 s)', 'Étirements statiques seuls', 'Retenir sa respiration'],
      tip: 'Le CdL Mile dure plusieurs minutes — un grand classique de l\'endurance aérobie régulière !',
      takeaway: 'gérer son allure sur le CdL Mile repose principalement sur la filière aérobie'
    },
    lm09: {
      badge: 'Chasseur de Mythes',
      prompt: 'Pourquoi tenir de longs étirements STATIQUES à froid juste AVANT un sprint de 100 m est-il une mauvaise idée ?',
      options: ['Peut réduire la puissance du sprint', 'Fait courir deux fois plus vite', 'Réchauffe trop vite le cœur', 'Augmente la dette d\'oxygène'],
      tip: 'De longs étirements statiques avant un sprint peuvent relâcher temporairement le « ressort » du muscle — privilégie le dynamique !',
      takeaway: 'de longs étirements statiques juste avant un sprint peuvent réduire temporairement la puissance explosive'
    },
    lm10: {
      badge: 'Lien Maths',
      prompt: 'Tu comptes 20 battements en 15 secondes à ton pouls radial. Quelle est ta fréquence cardiaque en BATTEMENTS PAR MINUTE (Maths) ?',
      options: ['80 battements par minute', '60 battements par minute', '100 battements par minute', '40 battements par minute'],
      tip: 'Il y a quatre tranches de 15 secondes dans une minute : 20 × 4 = 80 battements par minute (bpm) !',
      takeaway: 'multiplier un pouls pris sur 15 secondes par 4 donne la fréquence cardiaque en battements par minute'
    },
    lm11: {
      badge: 'Fait Incroyable',
      prompt: 'Quand ton corps brûle des graisses pour produire de l\'énergie, par où s\'échappe PLUS DE 80 % du poids perdu ?',
      options: ['Expiré par nez/bouche en CO₂', 'Fond uniquement en sueur', 'Se change en fibre musculaire', 'Disparaît à l\'intérieur des os'],
      tip: 'Incroyable mais vrai ! Plus de 80 % des graisses brûlées quittent le corps en CO₂ à l\'expiration — tes poumons sont le principal échappement !',
      takeaway: 'plus de 80 % des graisses brûlées quittent le corps par la respiration sous forme de CO₂'
    },
    lm12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien entre un sport d\'EPS et la physiologie est INCORRECT ?',
      options: ['Sprint 50 m — allure purement aérobie', 'CdL Mile — endurance surtout aérobie', 'Planche Panthers — gainage/abdominaux', 'Frappe football — puissance quadriceps'],
      tip: 'Un sprint de 50 m à fond est de la pure puissance ANAÉROBIE — pas une allure aérobie régulière !',
      takeaway: 'un sprint de 50 m repose sur la puissance anaérobie, tandis que le CdL Mile est surtout aérobie'
    }
  }
};
