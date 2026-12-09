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
    heroDesc: "60 questions d'EPS sur 5 axes de sciences du corps. Termine les DEUX manches (Manche 1 et Manche 2) pour valider la tâche et débloquer ta Fiche Capture d'Écran pour PowerPoint !",
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: "1. Choisis ton axe d'apprentissage",
    step2Label: "2. ⏱️ Quel est ton niveau de confiance en physiologie de l'effort ? Choisis ton chrono :",
    refCalloutTitle: 'Besoin d\'un rappel rapide ? <span class="underline">CLIQUE ICI</span> pour ouvrir le Guide Rapide de Physiologie →',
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
    diaryHeader: "🫀 Physiologie de l'Effort — Créer ta Fiche Capture d'Écran",
    timeChoiceLabel: '⏱️ 2. Mon choix de chrono',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono selon ton niveau de confiance...',
    linksLabel: "🔗 3. Liens avec d'autres matières et sports",
    linksPrompt: "Quels liens avec d'autres matières (Maths, Sciences, Histoire) ou d'autres sports d'EPS peux-tu retenir ?",
    linksPlaceholder: "ex. Les échanges gazeux se relient à la Biologie en Sciences, et l'endurance aérobie au CdL Mile et au Football...",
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
    energy: '3. Énergie : Long vs. Rapide (12)',
    warmup_recovery: '4. Échauffement & Récupération (12)',
    links_myths: '5. Liens Sportifs & Mythes (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '🫀', title: 'Prise de Pouls', prompt: "Place délicatement deux doigts sur ton poignet (radial) ou ton cou (carotide). Compte tes battements pendant 15 secondes, puis multiplie par 4 pour trouver tes bpm !" },
    { emoji: '🦵', title: 'Détective des Muscles', prompt: "Observe tes camarades pendant 20 secondes : repère UN mouvement qu'ils font et nomme le groupe musculaire principal (quadriceps, mollets, abdos ou bras) qui travaille." },
    { emoji: '🌬️', title: 'Respiration de Récupération', prompt: "Tiens-toi droit sur le banc et essaie la respiration 4-4 : inspire doucement 4 secondes, expire doucement 4 secondes. Sens ton rythme cardiaque se calmer." },
    { emoji: '🧍', title: 'Cage Thoracique & Posture', prompt: "Pose tes mains sur les côtés de tes côtes, tiens-toi droit et prends 3 grandes respirations — sens ta cage thoracique s'ouvrir pour donner plus de place à tes poumons !" }
  ],

  // 4. Quick Reference Playbook (Stylised 5-Card HTML)
  playbookHtml: `
    <!-- 1. Muscles & Bones -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#004587]/20 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#004587] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🦴</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-[#1EB9DC]/15 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 1 • Les Moteurs</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Muscles &amp; Os</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">💪 Les muscles TIRENT seulement</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🔄 Paires antagonistes</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🦵 Quadriceps &amp; Ischios</span>
        <span class="px-2.5 py-1 rounded-full bg-[#004587]/10 text-[#004587] font-bold text-xs">🛡️ Protection du squelette</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Les muscles ne peuvent que TIRER (jamais pousser) :</strong> Ils fonctionnent en <strong>paires antagonistes</strong> — pendant que l'un se contracte, son partenaire se relâche (<strong>biceps &amp; triceps</strong> au coude ; <strong>quadriceps &amp; ischio-jambiers</strong> au genou).</li>
        <li>• <strong>Muscles clés :</strong> <strong>Quadriceps</strong> (devant la cuisse) tendent le genou ; <strong>Ischio-jambiers</strong> (arrière) le fléchissent ; <strong>Mollets &amp; Fessiers</strong> propulsent le sprint et le saut ; <strong>Abdos/Gainage</strong> stabilisent le tronc.</li>
        <li>• <strong>Rôle du squelette :</strong> Les os protègent les organes vitaux (crâne = cerveau, cage thoracique = cœur &amp; poumons), soutiennent la posture et servent de leviers.</li>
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
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">🌬️ Le CO₂ accélère la respiration</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">✌️ Pouls à 2 doigts</span>
        <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs">📉 FC de repos plus basse</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Pourquoi on s'essouffle :</strong> La hausse du <strong>dioxyde de carbone (CO₂)</strong> dans le sang signale au cerveau d'accélérer la respiration pour l'évacuer, pendant que le cœur pompe plus vite pour apporter de l'<strong>O₂</strong>.</li>
        <li>• <strong>Prendre son pouls :</strong> Utilise deux doigts (jamais le pouce) sur le <strong>pouls radial</strong> (poignet) ou <strong>carotidien</strong> (cou).</li>
        <li>• <strong>Cœur plus entraîné :</strong> Un cœur plus fort pompe plus de sang par battement, ce qui donne une <strong>FC de repos plus basse</strong> et une récupération plus rapide.</li>
      </ul>
    </div>

    <!-- 3. Energy: Long vs. Fast -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#FBBA07]/70 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#FBBA07] text-[#004587] text-2xl flex items-center justify-center shrink-0 shadow-sm">⚡</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[10px] uppercase tracking-wider">Axe 3 • Aérobie &amp; Anaérobie</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Énergie : Long vs. Rapide</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🏃 Aérobie = Avec O₂</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">💥 Anaérobie = Effort Max</span>
        <span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200 font-bold text-xs">🔥 Acide lactique &amp; Dette d'O₂</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Aérobie (« avec oxygène ») :</strong> Effort régulier et modéré durant plusieurs minutes — comme le <strong>CdL Mile, le 1500m ou la natation régulière</strong>.</li>
        <li>• <strong>Anaérobie (« sans oxygène ») :</strong> Effort court et explosif durant quelques secondes — comme un <strong>sprint de 50m ou un saut vertical</strong>.</li>
        <li>• <strong>Brûlure &amp; Récupération :</strong> Les efforts anaérobies intenses produisent de l'<strong>acide lactique</strong> ; la respiration forte après l'effort rembourse la <strong>dette d'oxygène</strong>.</li>
      </ul>
    </div>

    <!-- 4. Warm-Up, Cool-Down & Recovery -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#1EB9DC]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#1EB9DC] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🧘</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-sky-100 text-[#004587] font-extrabold text-[10px] uppercase tracking-wider">Axe 4 • S'entraîner Malin</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Échauffement &amp; Récupération</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🔄 Dynamique avant</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">🧊 Statique après</span>
        <span class="px-2.5 py-1 rounded-full bg-sky-50 text-[#004587] border border-sky-200 font-bold text-xs">😴 Sommeil = Progrès</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Échauffement d'abord :</strong> Trot léger + <strong>étirements dynamiques</strong> (fentes, balancements de jambes) montent la FC et réchauffent les muscles.</li>
        <li>• <strong>Retour au calme ensuite :</strong> Marche douce + <strong>étirements statiques</strong> (15–30s) font baisser la FC, évitent les étourdissements et éliminent les déchets.</li>
        <li>• <strong>Repos &amp; Sommeil :</strong> Les muscles se réparent et deviennent plus forts <strong>pendant le repos et le sommeil</strong> — pas au milieu du match !</li>
      </ul>
    </div>

    <!-- 5. Sport Links & Body Myths -->
    <div class="bg-white rounded-2xl p-4 sm:p-5 border-2 border-[#EF8162]/60 shadow-sm">
      <div class="flex items-center gap-3 mb-3">
        <span class="w-11 h-11 rounded-2xl bg-[#E73037] text-white text-2xl flex items-center justify-center shrink-0 shadow-sm">🔬</span>
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full bg-red-100 text-[#E73037] font-extrabold text-[10px] uppercase tracking-wider">Axe 5 • Vrai ou Faux</span>
          <h4 class="font-extrabold text-[#004587] text-base m-0">Liens Sportifs &amp; Mythes</h4>
        </div>
      </div>
      <div class="flex flex-wrap gap-1.5 mb-3">
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🌬️ +80 % des graisses expirées en CO₂</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🚫 Douleur ≠ Progrès</span>
        <span class="px-2.5 py-1 rounded-full bg-red-50 text-red-900 border border-red-200 font-bold text-xs">🧮 Pouls 15s × 4 = BPM</span>
      </div>
      <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700 m-0 pl-1 list-none">
        <li>• <strong>Fait étonnant :</strong> Plus de <strong>80 % des graisses brûlées</strong> quittent le corps par la bouche et le nez sous forme de <strong>CO₂</strong> quand tu expires !</li>
        <li>• <strong>Mythes démontés :</strong> <em>« No pain, no gain »</em> = <strong>FAUX</strong> (une douleur aiguë alerte d'une blessure). <em>« Le muscle se transforme en graisse »</em> = <strong>FAUX</strong> (tissus différents). <em>« Transpirer = pas en forme »</em> = <strong>FAUX</strong> (les sportifs refroidissent plus vite).</li>
        <li>• <strong>Liens EPS CDL :</strong> Frappe au football = <strong>quadriceps</strong> ; gainage Panthers = <strong>abdos</strong> ; CdL Mile = <strong>aérobie</strong> ; pouls 15s × 4 = <strong>bpm</strong>.</li>
      </ul>
    </div>
  `,

  // 5. All 60 Translated Questions (Keyed by ID, same option order & answer index)
  questions: {
    // --- 1. MUSCLES & BONES ---
    mb01: {
      badge: 'Carte Musculaire',
      prompt: "Regarde le schéma du corps. Quel grand groupe musculaire se trouve au Repère 1, à l'AVANT de la cuisse ?",
      options: ['Quadriceps', 'Ischio-jambiers', 'Mollets', 'Triceps'],
      tip: "Les quadriceps se trouvent à l'avant de la cuisse et tendent le genou quand tu frappes ou sautes.",
      takeaway: "les quadriceps sont à l'avant de la cuisse et tendent le genou"
    },
    mb02: {
      badge: 'Carte Musculaire',
      prompt: "Regarde le schéma du corps. Quel groupe musculaire se trouve au Repère 2, à l'ARRIÈRE de la cuisse ?",
      options: ['Ischio-jambiers', 'Quadriceps', 'Abdominaux', 'Biceps'],
      tip: "Les ischio-jambiers se situent à l'arrière de la cuisse et fléchissent le genou quand tu cours.",
      takeaway: "les ischio-jambiers sont à l'arrière de la cuisse et fléchissent le genou"
    },
    mb03: {
      badge: 'Choix Rapide',
      prompt: 'Un muscle squelettique peut-il POUSSER un os, ou les muscles peuvent-ils UNIQUEMENT TIRER sur les os ?',
      options: ['Les muscles peuvent UNIQUEMENT tirer', 'Les muscles poussent et tirent'],
      tip: "Les muscles ne peuvent que se contracter et tirer — jamais pousser ! C'est pourquoi ils travaillent par paires de chaque côté d'une articulation.",
      takeaway: 'les muscles squelettiques ne peuvent que tirer sur les os et jamais pousser'
    },
    mb04: {
      badge: 'Rôles du Squelette',
      prompt: 'Quelle partie de ton squelette forme une cage protectrice autour de ton cœur et de tes poumons ?',
      options: ['La cage thoracique (côtes)', 'La rotule', 'Les os de la cheville', 'Les os des doigts'],
      tip: "Ta cage thoracique protège ton cœur et tes poumons des chocs pendant les sports d'EPS.",
      takeaway: 'la cage thoracique protège le cœur et les poumons contre les chocs en sport'
    },
    mb05: {
      badge: 'Carte Musculaire',
      prompt: 'Regarde le schéma du corps. Quel groupe musculaire au Repère 3 stabilise ton tronc pendant le gainage et les rotations ?',
      options: ['Abdominaux (Gainage)', 'Mollets', 'Ischio-jambiers', 'Biceps'],
      tip: 'Les abdominaux entourent le milieu du tronc pour garder la colonne stable et transmettre la force.',
      takeaway: 'les abdominaux (gainage) stabilisent le tronc pendant la planche et les rotations'
    },
    mb06: {
      badge: 'Paires Musculaires',
      prompt: "Quand tu fléchis le coude pour ramener un ballon, ton BICEPS se contracte. Quel muscle partenaire à l'arrière du bras se relâche ?",
      options: ['Triceps', 'Quadriceps', 'Mollets', 'Fessiers'],
      tip: "Le biceps (avant du bras) et le triceps (arrière du bras) forment une paire antagoniste au niveau du coude.",
      takeaway: 'le biceps et le triceps forment une paire antagoniste au niveau du coude'
    },
    mb07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX rôles principaux de ton SQUELETTE (les os) dans le sport et la vie quotidienne.',
      options: ['Protéger les organes vitaux', 'Servir de leviers aux muscles', 'Pomper l\'oxygène dans le sang', 'Digérer ton déjeuner'],
      tip: 'Les os protègent des organes comme le cerveau et le cœur, soutiennent ta posture et servent de leviers aux muscles !',
      takeaway: 'les os protègent les organes vitaux et servent de leviers sur lesquels tirent les muscles'
    },
    mb08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX grands muscles du bas du corps qui donnent de la puissance au sprint et au saut vertical.',
      options: ['Mollets', 'Fessiers', 'Biceps', 'Triceps'],
      tip: 'Les fessiers propulsent les hanches vers l\'avant et les mollets poussent sur le sol pour la vitesse et la détente !',
      takeaway: 'les fessiers et les mollets fournissent la puissance explosive pour sprinter et sauter'
    },
    mb09: {
      badge: 'Paires Antagonistes',
      prompt: 'Pourquoi les muscles DOIVENT-ILS travailler en paires antagonistes (comme quadriceps & ischio-jambiers) autour d\'une articulation ?',
      options: ['L\'un tire pour fléchir, l\'autre tire pour tendre', 'L\'un pousse pendant que l\'autre dort', 'Pour empêcher les os de grandir', 'Pour que les deux tirent en même temps'],
      tip: "Comme un muscle ne peut que tirer, il en faut un pour fléchir l'articulation et son partenaire en face pour la tendre !",
      takeaway: "les muscles travaillent en paires antagonistes car l'un tire pour fléchir et l'autre pour tendre"
    },
    mb10: {
      badge: 'Mouvement Articulaire',
      prompt: 'Quand tu tends le bras pour faire une passe au basketball, quel muscle se contracte et lequel se relâche ?',
      options: ['Le triceps se contracte, le biceps se relâche', 'Le biceps se contracte, le triceps se relâche', 'Les deux muscles se relâchent ensemble', 'Le quadriceps se contracte, le mollet se relâche'],
      tip: "Pour tendre (étendre) le coude, le triceps à l'arrière du bras tire pendant que le biceps se relâche !",
      takeaway: 'tendre le coude fait contracter le triceps pendant que le biceps se relâche'
    },
    mb11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le fonctionnement des muscles et des os est FAUSSE ?',
      options: ['Les muscles poussent les os pour les replacer', 'Les muscles travaillent en paires antagonistes', 'Les os protègent des organes comme le cerveau', 'Les quadriceps sont à l\'avant de la cuisse'],
      tip: "Les muscles ne POUSSENT jamais ! Ils ne font que tirer — c'est le muscle partenaire opposé qui ramène l'os.",
      takeaway: 'les muscles ne poussent jamais les os ; le muscle partenaire opposé les ramène en tirant'
    },
    mb12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle association muscle-emplacement est INCORRECTE ?',
      options: ['Ischio-jambiers — avant de la cuisse', 'Quadriceps — avant de la cuisse', 'Mollets — arrière du bas de la jambe', 'Triceps — arrière du haut du bras'],
      tip: "Les ischio-jambiers sont à l'ARRIÈRE de la cuisse — ce sont les quadriceps qui sont à l'avant !",
      takeaway: "les ischio-jambiers se trouvent à l'arrière de la cuisse et non à l'avant"
    },

    // --- 2. HEART, LUNGS & OXYGEN ---
    hl01: {
      badge: "Réponse à l'Effort",
      prompt: 'Pourquoi ta FRÉQUENCE CARDIAQUE et ta RESPIRATION accélèrent-elles dès que tu commences à courir en EPS ?',
      options: ['Évacuer le CO₂ qui monte et apporter de l\'O₂', 'Pour refroidir tes chaussures', 'Pour empêcher le sang de circuler', 'Pour te donner envie de dormir'],
      tip: "Les muscles qui travaillent produisent plus de CO₂, ce qui pousse les poumons à l'évacuer pendant que le cœur apporte de l'oxygène frais !",
      takeaway: "la fréquence cardiaque et la respiration augmentent en EPS pour évacuer le CO₂ et apporter de l'O₂"
    },
    hl02: {
      badge: 'Courbe Cardiaque',
      prompt: 'Regarde le graphique de Fréquence Cardiaque. Quel point numéroté montre ton corps au REPOS avant l\'effort ?',
      options: ['Point 1 — ligne basse et plate au repos', 'Point 2 — plateau élevé en plein effort', 'Point 3 — descente après le jeu', 'Aucun point sur le graphique'],
      tip: 'Le Point 1 est ta fréquence cardiaque de repos : basse et régulière avant de commencer à bouger !',
      takeaway: "la fréquence cardiaque de repos est une ligne basse et régulière avant l'effort"
    },
    hl03: {
      badge: 'Choix Rapide',
      prompt: 'Quand tu prends ton pouls au poignet ou au cou, dois-tu utiliser DEUX DOIGTS ou ton POUCE ?',
      options: ['Deux doigts (index et majeur)', 'Ton pouce'],
      tip: 'Ton pouce a son propre petit pouls qui peut fausser le compte : utilise toujours l\'index et le majeur !',
      takeaway: 'il faut prendre son pouls avec deux doigts et jamais avec le pouce'
    },
    hl04: {
      badge: 'Gaz Déchet',
      prompt: "Tu inspires de l'oxygène pour tes muscles. Quel gaz déchet tes poumons expirent-ils ?",
      options: ['Dioxyde de carbone (CO₂)', 'De l\'eau pure liquide', 'De l\'acide lactique solide', 'Uniquement de l\'azote'],
      tip: 'Ton sang ramène le dioxyde de carbone produit par tes muscles jusqu\'aux poumons pour que tu l\'expires.',
      takeaway: "les poumons inspirent l'oxygène et expirent le dioxyde de carbone (CO₂)"
    },
    hl05: {
      badge: 'Points de Pouls',
      prompt: 'Quels sont les deux endroits les plus faciles sur ton corps pour sentir ton POULS en cours d\'EPS ?',
      options: ['Radial (poignet) et Carotidien (cou)', 'Rotule et dessus de l\'épaule', 'Bout du nez et coude', 'Talon du pied et côtes'],
      tip: "L'artère radiale (côté pouce du poignet) et l'artère carotide (côté du cou) sont les points de pouls les plus faciles !",
      takeaway: 'les artères radiale (poignet) et carotide (cou) sont les endroits les plus faciles pour prendre son pouls'
    },
    hl06: {
      badge: "Trajet de l'Oxygène",
      prompt: "Quel est le bon trajet que suit l'OXYGÈNE pour atteindre les muscles de tes jambes en match ?",
      options: ['Poumons → Sang → Muscles qui travaillent', 'Estomac → Os → Poumons', 'Muscles → Peau → Cœur', 'Oreilles → Sang → Poumons'],
      tip: "Tu inspires l'oxygène dans tes poumons, il passe dans le sang et ton cœur le pompe jusqu'aux muscles !",
      takeaway: "l'oxygène passe des poumons dans le sang puis jusqu'aux muscles qui travaillent"
    },
    hl07: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX changements qui arrivent à ta respiration quand tu joues un match d'EPS intense.",
      options: ['Le rythme respiratoire accélère', 'Les respirations deviennent plus profondes', 'La respiration s\'arrête complètement', 'Les poumons rétrécissent'],
      tip: "Tu respires à la fois plus vite ET plus profondément pour évacuer le CO₂ et faire entrer plein d'O₂ par minute !",
      takeaway: "à l'effort intense, la respiration devient plus rapide et plus profonde pour évacuer le CO₂ et capter l'O₂"
    },
    hl08: {
      badge: 'Courbe Cardiaque',
      prompt: "Regarde le graphique de Fréquence Cardiaque. Quelle zone numérotée représente ton cœur travaillant fort pendant un match d'EPS ACTIF ?",
      options: ['Point 2 — plateau élevé en plein effort', 'Point 1 — ligne basse au repos', 'Point 3 — retour au calme', 'Sous l\'axe du temps'],
      tip: "Le Point 2 montre ta fréquence cardiaque élevée pendant que tu cours et joues activement !",
      takeaway: "la fréquence cardiaque monte sur un plateau élevé pendant l'exercice actif"
    },
    hl09: {
      badge: 'Forme Cardiaque',
      prompt: "Pourquoi un athlète d'endurance entraîné a-t-il généralement une fréquence cardiaque de repos PLUS BASSE qu'une personne inactive ?",
      options: ['Cœur plus fort qui pompe plus par battement', 'Son cœur est beaucoup plus petit', 'Ses muscles n\'ont pas besoin d\'oxygène', 'Son sang s\'arrête de circuler au repos'],
      tip: "L'entraînement renforce le muscle cardiaque : il envoie plus de sang à chaque battement, donc il a besoin de battre moins souvent au repos !",
      takeaway: 'une fréquence cardiaque de repos basse montre un cœur plus fort qui pompe plus de sang par battement'
    },
    hl10: {
      badge: 'Courbe Cardiaque',
      prompt: "Regarde le graphique. Chez un athlète entraîné, la fréquence cardiaque redescend plus vite au Point 3 (Récupération). Que montre une récupération rapide ?",
      options: ['Une bonne forme cardiovasculaire', 'Un mauvais échauffement', 'Des muscles de jambes faibles', 'Un manque d\'effort pendant le jeu'],
      tip: "La vitesse à laquelle ton pouls redescend au Point 3 est l'un des meilleurs indicateurs de forme cardiovasculaire !",
      takeaway: 'une baisse rapide de la fréquence cardiaque en récupération indique une bonne forme cardiovasculaire'
    },
    hl11: {
      badge: 'Déclencheur Respiratoire',
      prompt: "Surprise ! Quel est le principal signal chimique qui dit à ton cerveau de respirer plus vite pendant l'effort ?",
      options: ['La hausse du dioxyde de carbone (CO₂) dans le sang', 'Ne plus avoir du tout d\'oxygène', 'La sueur qui coule sur le front', 'Avoir l\'estomac vide'],
      tip: "Ton cerveau détecte le CO₂ qui s'accumule dans le sang et accélère tes poumons pour l'évacuer !",
      takeaway: 'la hausse du CO₂ dans le sang est le principal signal qui fait respirer plus vite'
    },
    hl12: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle affirmation sur le cœur et les poumons à l'effort est FAUSSE ?",
      options: ['Le sang apporte l\'oxygène aux poumons', 'Les poumons transfèrent l\'oxygène dans le sang', 'Le cœur pompe le sang oxygéné vers le corps', 'Les poumons expirent le dioxyde de carbone'],
      tip: "C'est l'inverse ! Les poumons transfèrent l'oxygène DANS le sang, et le sang ramène le dioxyde de carbone vers les poumons.",
      takeaway: "les poumons transfèrent l'oxygène dans le sang, tandis que le sang ramène le CO₂ aux poumons"
    },

    // --- 3. ENERGY: LONG VS. FAST ---
    en01: {
      badge: "Systèmes d'Énergie",
      prompt: 'Que signifie le mot exercice AÉROBIE en termes simples ?',
      options: ['« Avec oxygène » — effort régulier et long', '« Sans oxygène » — effort max de 5 secondes', 'Faire du sport uniquement sous l\'eau', 'S\'étirer en restant assis'],
      tip: "Aérobie signifie « avec oxygène » : ton cœur et tes poumons fournissent assez d'O₂ pour tenir un rythme régulier !",
      takeaway: "l'exercice aérobie signifie « avec oxygène » pour des efforts réguliers et longs"
    },
    en02: {
      badge: "Systèmes d'Énergie",
      prompt: 'Que signifie exercice ANAÉROBIE en EPS ?',
      options: ['« Sans oxygène » — effort court et explosif', 'Courir lentement pendant 30 minutes', 'Marcher vers les vestiaires', 'Tenir une posture de yoga calme'],
      tip: "Anaérobie signifie « sans oxygène » : tes muscles produisent vite de l'énergie pour des efforts courts et explosifs !",
      takeaway: "l'exercice anaérobie signifie « sans oxygène » pour des efforts courts et explosifs"
    },
    en03: {
      badge: "Jauge d'Intensité",
      prompt: "Regarde la Jauge d'Effort. Quelle zone numérotée correspond à courir le CdL Mile ou un 1500m à allure régulière ?",
      options: ['Zone 2 — 15 minutes à rythme régulier', 'Zone 1 — 10 secondes effort max', 'Zone 3 — marche douce / repos', 'Aucune des zones montrées'],
      tip: "La Zone 2 (rythme régulier et durable) correspond à l'exercice aérobie classique comme le CdL Mile ou le 1500m !",
      takeaway: 'courir le CdL Mile ou un 1500m à allure régulière est un effort aérobie'
    },
    en04: {
      badge: 'Choix Rapide',
      prompt: 'Un sprint de 50 mètres à fond est-il surtout AÉROBIE (régulier) ou ANAÉROBIE (explosif) ?',
      options: ['Anaérobie (explosif)', 'Aérobie (régulier)'],
      tip: "Un 50m est trop rapide et explosif pour l'apport d'oxygène seul : il utilise l'énergie anaérobie !",
      takeaway: "un sprint de 50m à fond utilise principalement l'énergie anaérobie"
    },
    en05: {
      badge: 'Brûlure Musculaire',
      prompt: 'Pendant un sprint intense à fond, quel déchet s\'accumule dans tes muscles et provoque cette sensation de brûlure ?',
      options: ['Acide lactique', 'Oxygène pur', 'Calcium', 'Vapeur d\'eau'],
      tip: "Travailler en anaérobie produit de l'acide lactique — cette brûlure indique que tes muscles travaillent à effort maximal !",
      takeaway: "l'acide lactique s'accumule lors d'efforts anaérobies intenses et cause la brûlure musculaire"
    },
    en06: {
      badge: "Jauge d'Intensité",
      prompt: "Regarde la Jauge d'Effort. Quelle zone numérotée représente un saut explosif au basketball ou une échappée en unihockey ?",
      options: ['Zone 1 — 10 secondes effort max', 'Zone 2 — 15 minutes à rythme régulier', 'Zone 3 — marche douce / repos', 'Zones 2 et 3 combinées'],
      tip: 'Les actions courtes et explosives comme les sauts ou échappées se trouvent en Zone 1 (anaérobie) !',
      takeaway: "les sauts explosifs et échappées utilisent une énergie anaérobie courte et maximale"
    },
    en07: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX activités d'EPS principalement AÉROBIES (efforts réguliers et longs).",
      options: ['Courir le CdL Mile', 'Nager régulièrement pendant 15 min', 'Un seul saut vertical', 'Lancer un poids une seule fois'],
      tip: 'Tout effort que tu peux maintenir régulièrement plusieurs minutes — comme le CdL Mile ou la natation — est aérobie !',
      takeaway: 'le CdL Mile et la natation régulière sont des activités principalement aérobies'
    },
    en08: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX activités d'EPS principalement ANAÉROBIES (efforts courts et explosifs).",
      options: ['Un sprint de 50m à fond', 'Une impulsion de saut en hauteur', 'Un footing calme de 20 minutes', 'Une marche rapide de 30 minutes'],
      tip: "Les efforts courts et puissants de quelques secondes sont alimentés par l'énergie anaérobie !",
      takeaway: 'un sprint de 50m et une impulsion de saut en hauteur sont principalement anaérobies'
    },
    en09: {
      badge: "Dette d'Oxygène",
      prompt: "Pourquoi les sprinteurs continuent-ils de respirer très fort pendant une minute APRÈS avoir franchi la ligne d'arrivée ?",
      options: ['Rembourser la dette d\'oxygène et éliminer les déchets', 'Parce qu\'ils ont oublié de respirer', 'Pour rendre leurs jambes plus lourdes', 'Parce que leurs poumons rétrécissent'],
      tip: "Pendant le sprint tu as travaillé plus vite que l'oxygène n'arrivait : la respiration forte rembourse cette dette d'O₂ et élimine l'acide lactique !",
      takeaway: "respirer fort après un sprint rembourse la dette d'oxygène et aide à éliminer l'acide lactique"
    },
    en10: {
      badge: 'Sports Collectifs',
      prompt: "Dans un match de 30 minutes de Football ou d'Unihockey, quel système d'énergie les joueurs utilisent-ils ?",
      options: ['Les deux — trot aérobie et sprints anaérobies', 'Uniquement anaérobie pendant 30 minutes', 'Uniquement aérobie sans aucun sprint', 'Aucun système d\'énergie'],
      tip: 'Les sports collectifs mélangent les deux : tu trottines en aérobie, puis tu déclenches des sprints anaérobies pour le ballon ou le tir.',
      takeaway: "les sports collectifs comme le Football et l'Unihockey combinent aérobie et anaérobie"
    },
    en11: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle affirmation sur l'exercice AÉROBIE est FAUSSE ?",
      options: ['Il ne peut durer que 5 à 10 secondes', 'Il signifie travailler « avec oxygène »', 'Le CdL Mile est principalement aérobie', 'Le cœur et les poumons apportent un O₂ régulier'],
      tip: "L'exercice aérobie dure des minutes voire des heures — 5 à 10 secondes à fond, c'est ANAÉROBIE !",
      takeaway: "l'exercice aérobie dure plusieurs minutes, contrairement aux efforts anaérobies de 5 à 10 secondes"
    },
    en12: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle affirmation sur l'exercice ANAÉROBIE est FAUSSE ?",
      options: ['Il ne produit jamais d\'acide lactique', 'Il alimente des efforts courts et explosifs', 'Un sprint de 50m est surtout anaérobie', 'Il crée une dette d\'oxygène'],
      tip: "Les efforts anaérobies intenses produisent BIEN de l'acide lactique — c'est ce qui crée la brûlure dans les jambes !",
      takeaway: "l'exercice anaérobie intense produit de l'acide lactique et crée une dette d'oxygène"
    },

    // --- 4. WARM-UP, COOL-DOWN & RECOVERY ---
    wr01: {
      badge: "But de l'Échauffement",
      prompt: "Pourquoi les professeurs d'EPS commencent-ils toujours par un trot léger et un échauffement avant les matchs à pleine vitesse ?",
      options: ['Monte la FC et réchauffe les muscles', 'Pour te fatiguer avant le match', 'Pour refroidir tes muscles comme de la glace', 'Pour éviter de boire de l\'eau'],
      tip: "S'échauffer fait monter la fréquence cardiaque progressivement et réchauffe les muscles pour éviter les blessures !",
      takeaway: "l'échauffement monte progressivement la fréquence cardiaque et réchauffe les muscles"
    },
    wr02: {
      badge: 'Choix Rapide',
      prompt: "Avant un sport rapide en EPS, vaut-il mieux faire des étirements DYNAMIQUES (en mouvement) ou de longs étirements STATIQUES (immobiles) ?",
      options: ['Étirements dynamiques (en mouvement)', 'Longs étirements statiques'],
      tip: 'Les étirements dynamiques (balancements de jambes, montées de genoux, fentes) gardent tes muscles chauds et prêts à exploser !',
      takeaway: "les étirements dynamiques en mouvement sont les meilleurs pour s'échauffer avant l'EPS"
    },
    wr03: {
      badge: 'Choix Rapide',
      prompt: "Juste après une course intense, vaut-il mieux marcher doucement en retour au calme ou s'effondrer aussitôt au sol ?",
      options: ['Marcher doucement en retour au calme', 'S\'effondrer aussitôt au sol'],
      tip: "Marcher doucement fait redescendre ta fréquence cardiaque en douceur et évite que le sang ne stagne dans tes jambes !",
      takeaway: "marcher doucement après un effort intense aide le cœur à récupérer en sécurité"
    },
    wr04: {
      badge: 'Récupération',
      prompt: "À quel moment tes muscles se réparent-ils réellement pour devenir PLUS FORTS après l'exercice ?",
      options: ['Pendant le repos et le sommeil après', 'Uniquement pendant les 10 premières secondes', 'Uniquement pendant que tu sprintes', 'Jamais — les muscles ne s\'adaptent pas'],
      tip: "L'entraînement stimule tes muscles, et c'est pendant le repos et le sommeil que ton corps les reconstruit plus forts !",
      takeaway: "les muscles se réparent et deviennent plus forts pendant le repos et le sommeil"
    },
    wr05: {
      badge: "Types d'Étirements",
      prompt: 'Quand les étirements STATIQUES (tenir une position immobile 15 à 30 secondes) sont-ils les plus utiles en EPS ?',
      options: ['Pendant le retour au calme après le jeu', 'Avant même de quitter le banc', 'En plein milieu d\'un sprint', 'À la place de boire de l\'eau'],
      tip: "Quand tes muscles sont bien chauds en fin de séance, les étirements statiques améliorent la souplesse et les détendent !",
      takeaway: 'les étirements statiques sont idéaux lors du retour au calme quand les muscles sont chauds'
    },
    wr06: {
      badge: 'Retour au Calme',
      prompt: "Pourquoi s'arrêter NET juste après une course difficile peut-il parfois donner le tournis ?",
      options: ['Le sang stagne dans les veines des jambes', 'Le cœur s\'arrête de battre pour toujours', 'Les poumons n\'ont plus d\'air', 'Les os ramollissent d\'un coup'],
      tip: "Marcher doucement aide les muscles des jambes à renvoyer le sang vers le cœur et le cerveau — évitant les étourdissements !",
      takeaway: "un retour au calme doux évite la stagnation du sang dans les jambes et les étourdissements"
    },
    wr07: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX bons exemples d'étirements DYNAMIQUES pour un échauffement d'EPS.",
      options: ['Fentes marchées', 'Balancements contrôlés de jambes', 'Rester assis à toucher ses orteils 60s', 'Rester allongé yeux fermés sur un tapis'],
      tip: "Les fentes marchées, cercles de bras et balancements de jambes mobilisent les articulations tout en gardant la FC active !",
      takeaway: "les fentes marchées et balancements de jambes sont d'excellents étirements dynamiques"
    },
    wr08: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX bienfaits d'un bon RETOUR AU CALME à la fin du cours d'EPS.",
      options: ['Fait baisser la FC progressivement', 'Aide à éliminer l\'acide lactique', 'Te fait sprinter encore plus vite maintenant', 'Garantit zéro transpiration demain'],
      tip: "Le retour au calme ramène la fréquence cardiaque vers le repos et aide à évacuer l'acide lactique !",
      takeaway: "le retour au calme abaisse progressivement la fréquence cardiaque et aide à éliminer l'acide lactique"
    },
    wr09: {
      badge: 'Muscles Chauds',
      prompt: "Pense à un élastique froid vs. un élastique chaud. Pourquoi les muscles CHAUDS risquent-ils moins de se déchirer ou de claquer ?",
      options: ['Les muscles chauds sont plus élastiques', 'Les muscles froids sont trop forts', 'Les muscles chauds deviennent de l\'os', 'Les muscles froids ont trop d\'oxygène'],
      tip: "Comme un élastique chaud, des muscles bien chauds ont une meilleure élasticité et s'étirent sans claquer !",
      takeaway: 'les muscles chauds sont plus élastiques et risquent moins les élongations ou déchirures'
    },
    wr10: {
      badge: 'Surentraînement',
      prompt: "Si un collégien s'entraîne très dur tous les jours sans aucun jour de repos et avec peu de sommeil, que risque-t-il le plus d'arriver ?",
      options: ['Fatigue, courbatures et risque de blessure', 'Médaille d\'or olympique immédiate', 'Plus jamais besoin de s\'échauffer', 'Les muscles doublent de volume en une nuit'],
      tip: "Sans jours de repos ni sommeil, le corps ne peut pas réparer correctement — d'où la fatigue et les blessures de surmenage !",
      takeaway: 'manquer de repos et de sommeil entraîne fatigue et risque accru de blessure'
    },
    wr11: {
      badge: 'Piège !',
      prompt: "REPÈRE LE PIÈGE : Quelle affirmation sur un bon ÉCHAUFFEMENT d'EPS est FAUSSE ?",
      options: ['Commencer par un sprint à 100 % à fond', 'Monter progressivement la fréquence cardiaque', 'Inclure des étirements dynamiques en mouvement', 'Finir par des gestes spécifiques au sport'],
      tip: "Ne commence jamais à froid par un sprint à fond ! Démarre en douceur par un trot léger avant d'accélérer.",
      takeaway: "il ne faut jamais commencer un échauffement à froid par un sprint à 100 %"
    },
    wr12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la RÉCUPÉRATION est FAUSSE ?',
      options: ['Les muscles grandissent uniquement pendant le match', 'Le sommeil est essentiel pour réparer les muscles', 'Le retour au calme évite les étourdissements', 'Les étirements statiques conviennent après l\'effort'],
      tip: "L'exercice donne le signal, mais tes muscles se reconstruisent et se renforcent pendant le repos et le sommeil !",
      takeaway: 'les muscles se reconstruisent pendant le repos et le sommeil, pas pendant le match'
    },

    // --- 5. SPORT LINKS & BODY MYTHS ---
    lm01: {
      badge: 'Lien Sport EPS',
      prompt: 'Quand tu lances ta jambe vers l\'avant pour frapper un ballon de football, quel muscle au Repère 1 tend ton genou ?',
      options: ['Quadriceps', 'Biceps', 'Abdominaux', 'Triceps'],
      tip: "Tes quadriceps à l'avant de la cuisse tendent puissamment le genou lors d'une frappe au football !",
      takeaway: 'les quadriceps tendent le genou pour donner de la puissance à une frappe de football'
    },
    lm02: {
      badge: 'Lien Sport EPS',
      prompt: 'Quand tu tiens une PLANCHE (gainage) lors du Panthers Fitness Challenge, quelle zone musculaire au Repère 3 travaille le plus ?',
      options: ['Abdominaux (Gainage)', 'Mollets', 'Ischio-jambiers', 'Biceps'],
      tip: 'Tes abdominaux se contractent fort pour empêcher tes hanches de creuser pendant la planche !',
      takeaway: 'tenir une planche au Panthers Fitness Challenge sollicite surtout les abdominaux (gainage)'
    },
    lm03: {
      badge: 'Chasseur de Mythes',
      prompt: 'MYTHE OU RÉALITÉ : « No pain, no gain — il faut toujours continuer malgré une douleur articulaire aiguë. » VRAI ou FAUX ?',
      options: ['Faux — une douleur aiguë t\'avertit', 'Vrai — ignorer toute douleur'],
      tip: "Mythe démonté ! Une légère fatigue musculaire est normale, mais une douleur aiguë est le signal d'alarme pour t'arrêter.",
      takeaway: "une douleur aiguë est un signal d'alarme de blessure, contrairement au mythe « no pain, no gain »"
    },
    lm04: {
      badge: 'Chasseur de Mythes',
      prompt: "MYTHE OU RÉALITÉ : « Si tu arrêtes le sport, ton muscle se transforme littéralement en graisse. » VRAI ou FAUX ?",
      options: ['Faux — ce sont deux tissus différents', 'Vrai — le muscle fond en graisse'],
      tip: "Mythe démonté ! Le muscle et la graisse sont deux tissus totalement différents — l'un ne peut JAMAIS se transformer en l'autre !",
      takeaway: 'le muscle ne peut pas se transformer en graisse car ce sont deux tissus totalement différents'
    },
    lm05: {
      badge: 'Lien Sport EPS',
      prompt: 'Quand tu sautes pour un smash au volleyball ou un rebond au basketball, quels DEUX muscles des jambes travaillent ensemble pour te propulser ?',
      options: ['Quadriceps et Mollets', 'Biceps et Triceps', 'Abdominaux et Cou', 'Avant-bras et Doigts'],
      tip: 'Tes quadriceps tendent tes genoux pendant que tes mollets poussent sur la pointe des pieds pour sauter haut !',
      takeaway: 'sauter au volleyball et au basketball est propulsé par les quadriceps et les mollets'
    },
    lm06: {
      badge: 'Chasseur de Mythes',
      prompt: "Quelqu'un dit : « Tu transpires beaucoup, tu dois vraiment manquer de forme ! » Pourquoi est-ce un MYTHE ?",
      options: ['Les sportifs entraînés transpirent souvent tôt pour refroidir', 'Les gens en forme ne transpirent jamais', 'La sueur est faite de fibres musculaires', 'Transpirer veut dire qu\'on manque d\'oxygène'],
      tip: "La transpiration est la climatisation naturelle du corps ! Les athlètes entraînés transpirent souvent plus tôt pour mieux se refroidir.",
      takeaway: 'la transpiration est le système de refroidissement du corps et ne signifie pas un manque de forme'
    },
    lm07: {
      badge: 'Choisis Deux',
      prompt: "Sélectionne DEUX façons dont la Physiologie de l'Effort se relie directement à tes cours de SCIENCES.",
      options: ['Échanges gazeux d\'oxygène et de CO₂', 'Muscles tirant sur les os comme des leviers', 'Apprendre par cœur les dates de Coupe du Monde', 'Dessiner le logo d\'un maillot'],
      tip: 'La respiration (échanges gazeux) et les leviers biomécaniques sont de la Biologie et de la Physique en action !',
      takeaway: "la physiologie de l'effort relie l'EPS aux Sciences par les échanges gazeux et les leviers osseux"
    },
    lm08: {
      badge: 'Lien Sport EPS',
      prompt: "Quand tu gères ton allure régulièrement sur tout le CdL Mile, quel système d'énergie fait le travail principal ?",
      options: ['Aérobie (« avec oxygène »)', 'Anaérobie (effort max de 10s)', 'Étirements statiques uniquement', 'Retenir sa respiration'],
      tip: "Le CdL Mile dure plusieurs minutes : c'est l'exemple classique de l'endurance aérobie !",
      takeaway: "gérer son allure sur le CdL Mile repose principalement sur le système aérobie"
    },
    lm09: {
      badge: 'Chasseur de Mythes',
      prompt: 'Pourquoi faire de longs étirements STATIQUES à froid juste AVANT un sprint de 100m est-il en fait une mauvaise idée ?',
      options: ['Peut réduire temporairement la puissance de sprint', 'Te fait courir deux fois plus vite', 'Réchauffe trop ton cœur', 'Augmente ta dette d\'oxygène'],
      tip: "De longs étirements statiques avant un sprint peuvent légèrement détendre le « ressort » du muscle : préfère l'échauffement dynamique !",
      takeaway: 'de longs étirements statiques avant un sprint peuvent réduire temporairement la puissance explosive'
    },
    lm10: {
      badge: 'Lien Maths',
      prompt: 'Tu comptes 20 battements en 15 secondes à ton pouls radial. Quelle est ta fréquence cardiaque en BATTEMENTS PAR MINUTE (Maths) ?',
      options: ['80 battements par minute', '60 battements par minute', '100 battements par minute', '40 battements par minute'],
      tip: 'Il y a quatre blocs de 15 secondes dans une minute : 20 × 4 = 80 battements par minute (bpm) !',
      takeaway: 'multiplier un compte de pouls sur 15 secondes par 4 donne la fréquence cardiaque en bpm'
    },
    lm11: {
      badge: 'Fait Étonnant',
      prompt: 'Quand ton corps brûle des graisses pour produire de l\'énergie, par où la MAJORITÉ du poids perdu (plus de 80 %) quitte-t-elle vraiment ton corps ?',
      options: ['Expirée par la bouche et le nez en CO₂', 'Fond uniquement sous forme de sueur', 'Se transforme directement en muscle', 'Disparaît complètement dans les os'],
      tip: "Incroyable mais vrai ! Plus de 80 % des graisses brûlées quittent le corps en CO₂ quand tu expires — tes poumons sont le principal échappement !",
      takeaway: "plus de 80 % des graisses brûlées quittent le corps par la bouche et le nez sous forme de CO₂"
    },
    lm12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel lien sport-physiologie est INCORRECT ?',
      options: ['Sprint de 50m — allure purement aérobie', 'CdL Mile — endurance surtout aérobie', 'Planche Panthers — abdominaux/gainage', 'Frappe au football — puissance des quadriceps'],
      tip: "Un sprint de 50m à fond est de la puissance ANAÉROBIE explosive — pas une allure aérobie régulière !",
      takeaway: 'un sprint de 50m est un effort anaérobie explosif, tandis que le CdL Mile est surtout aérobie'
    }
  }
};
