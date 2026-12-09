// =========================================================================
// Collège du Léman — Middle School PE Coach's Corner
// French Translation Pack: Football (Soccer) — mss/football/fr.js
// =========================================================================
window.FR_DATA = {
  lang: 'fr',
  moduleTitle: 'Football',
  reflectionTitle: 'RÉFLEXION FOOTBALL',

  // 1. UI Strings
  ui: {
    backToHub: 'Retour au Coach\'s Corner',
    backToHubShort: 'Hub',
    headerSubtitle: 'Collège du Léman • Éducation Physique (Collège)',
    quickRefBtn: 'Guide Rapide',
    soundOn: 'Son Activé',
    soundOff: 'Muet',
    heroBadge: '⚽ Coach\'s Corner • Session Adaptative en 2 Manches',
    heroDesc: '60 questions d\'EPS réparties sur 5 axes. Termine la Manche 1, relève le défi de la Manche 2 avec de nouvelles questions, puis copie ou imprime ta Fiche de Réflexion !',
    yourRank: 'Ton Rang',
    highScore: 'Meilleur Score',
    bestStreak: 'Meilleure Série',
    sprintsRun: 'Manches Jouées',
    step1Label: '1. Choisis ton axe d\'apprentissage',
    step2Label: '2. ⏱️ De combien de temps penses-tu avoir besoin par question ?',
    refCalloutTitle: 'Besoin d\'un rappel rapide ? CLIQUE ICI pour ouvrir le Guide Rapide de Football →',
    refCalloutSub: 'L\'essentiel des 5 axes avant de commencer.',
    clickToOpen: 'OUVRIR',
    startRunPrefix: 'DÉMARRER LA MANCHE',
    questionsLabel: '12 QUESTIONS',
    timerOpts: {
      20: { label: '20s', sub: 'Rythme Rapide' },
      40: { label: '40s', sub: 'Équilibré (Recommandé)' },
      60: { label: '60s', sub: 'Temps de Réflexion' }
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
    readyRun2Title: 'Prêt pour la Manche 2 !',
    readyRun2Text: 'Super première manche ! Enchaîne avec une deuxième série de nouvelles questions pour améliorer ton score et compléter ton Journal de Réflexion.',
    startRun2Btn: 'Démarrer la Manche 2 →',
    openDiaryBtn: '📸 CLIQUE ICI pour ouvrir ta Fiche de Réflexion (Capture ou Impression)',
    playAgainBtn: '🔄 Jouer une autre manche',
    sidelineScoutBtn: '👀 Observation 20s',
    reviewPlaybookBtn: '📖 Revoir le Guide Rapide',
    challengeBuddyBtn: '🔗 Défier un camarade',
    changeLensBtn: 'Changer d\'axe / chrono',
    copyTeacherLinkBtn: '📋 Copier le lien vérifié',
    namePlaceholder: 'Ton Prénom et Nom (ex. Alex M.)',
    diaryHeader: '⚽ Football — Fiche de Réflexion',
    timeChoiceLabel: '⏱️ Mon choix de chrono',
    timeChoicePrompt: 'J\'ai choisi ce temps par question parce que...',
    timeChoicePlaceholder: 'Explique pourquoi tu as choisi ce chrono...',
    linksLabel: '🔗 Liens avec d\'autres matières et sports',
    linksPrompt: 'Quels liens avec d\'autres matières (Maths, Sciences, Histoire) ou d\'autres sports d\'EPS peux-tu retenir ?',
    linksPlaceholder: 'ex. Les triangles de passes utilisent la géométrie en Maths, et...',
    requiredBadge: 'Obligatoire',
    doneBadge: '✓ Fait',
    unlockHint: '⚠️ Complète les deux encadrés ci-dessus pour débloquer « Copier le texte »',
    printBtn: '🖨️ Imprimer / PDF',
    copyDiaryBtn: '📋 Copier le texte pour le journal',
    closeBtn: 'Fermer',
    r1KnewTitle: '✅ Lors de ma première manche, je savais déjà que...',
    r1LearnedTitle: '💡 Lors de ma première manche, j\'ai appris que...',
    r2KnewTitle: '✅ Puis lors de ma deuxième manche, je savais que...',
    r2LearnedTitle: '💡 Et lors de ma deuxième manche, j\'ai appris que...',
    extraRunsPrefix: '🚀 J\'ai ensuite fait',
    extraRunsMid: 'manche(s) supplémentaire(s), et j\'ai aussi appris que...'
  },

  // 2. Lens Labels
  topics: {
    all: 'Tous les 5 axes (60 Qs)',
    skills: '1. Technique & Gestes (12)',
    tactics: '2. Tactique & Décisions (12)',
    rules_safety: '3. Règles, Sécurité & Fair-Play (12)',
    links: '4. Liens & Transferts (12)',
    history: '5. Histoire & Société (12)'
  },

  // 3. 20s Sideline Scout Breaks
  scouts: [
    { emoji: '👀', title: 'Détective d\'Espaces', prompt: 'Observe le match pendant 20 secondes : repère UN joueur qui se démarque dans un espace libre SANS le ballon pour aider son coéquipier.' },
    { emoji: '👟', title: 'Compteur d\'Intérieurs du Pied', prompt: 'Observe les 20 prochaines secondes de jeu : compte combien de passes sont faites avec l\'INTÉRIEUR du pied pour plus de précision !' },
    { emoji: '🛡️', title: 'Observateur Défensif', prompt: 'Regarde l\'équipe qui défend pendant 20 secondes : repère un défenseur qui reste bien placé entre l\'attaquant et son propre but.' },
    { emoji: '🌬️', title: 'Pause Posture sur le Banc', prompt: 'Tiens-toi droit sur le banc, relâche les épaules vers l\'arrière et prends 4 grandes respirations lentes pour te reconcentrer.' }
  ],

  // 4. Quick Reference Playbook (HTML)
  playbookHtml: `
    <div>
      <h4 class="font-extrabold text-[#004587] text-sm uppercase tracking-wider mb-1.5 border-l-4 border-[#1EB9DC] pl-2.5">1. Technique &amp; Gestes — « Maîtriser le ballon »</h4>
      <ul class="list-disc pl-5 space-y-1.5 m-0">
        <li><strong>Intérieur du pied = Précision :</strong> C'est la surface la plus large et la plus plate de la chaussure. Oriente ton <strong>pied d'appui</strong> directement vers ta cible comme une boussole.</li>
        <li><strong>Cou-de-pied (lacets) = Puissance :</strong> Pour frapper fort au but, utilise les lacets et garde le <strong>genou et le buste au-dessus du ballon</strong> — te pencher en arrière l'envoie dans les nuages.</li>
        <li><strong>Amortir le contrôle :</strong> Relâche le pied et recule-le légèrement au contact pour « absorber » la vitesse du ballon.</li>
        <li><strong>Dribble tête levée :</strong> Des touches courtes et souples te permettent de lever les yeux pour lire le jeu.</li>
        <li><strong>Gardiens :</strong> Reste léger sur l'avant des pieds et forme un <strong>« W »</strong> avec tes pouces et index derrière les ballons hauts.</li>
      </ul>
    </div>
    <div>
      <h4 class="font-extrabold text-[#004587] text-sm uppercase tracking-wider mb-1.5 border-l-4 border-[#1EB9DC] pl-2.5">2. Tactique &amp; Décisions — « Jouer malin »</h4>
      <ul class="list-disc pl-5 space-y-1.5 m-0">
        <li><strong>Évite le jeu en « grappe » :</strong> Si tout le monde colle au ballon, personne n'a d'espace. Écarte le jeu sur les côtés pour étirer la défense.</li>
        <li><strong>Passe, bouge, crée des triangles :</strong> Dès que tu passes, démarque-toi dans un couloir libre pour offrir deux solutions au porteur.</li>
        <li><strong>Renverser le jeu :</strong> Un côté est bouché ? Change d'aile vers l'espace libre.</li>
        <li><strong>Défendre côté but &amp; cadrer :</strong> Reste entre l'attaquant et ton but. Ralentis-le en reculant au lieu de te jeter.</li>
      </ul>
    </div>
    <div>
      <h4 class="font-extrabold text-[#004587] text-sm uppercase tracking-wider mb-1.5 border-l-4 border-[#1EB9DC] pl-2.5">3. Règles, Sécurité &amp; Fair-Play — « Connaître le sifflet »</h4>
      <ul class="list-disc pl-5 space-y-1.5 m-0">
        <li><strong>Touches :</strong> Ballon entièrement sorti sur le côté. Les deux pieds au sol sur/derrière la ligne, lancer à deux mains au-dessus de la tête.</li>
        <li><strong>Corner vs. Six-mètres :</strong> Ballon entièrement sorti derrière la ligne de but — touché en dernier par un défenseur = <strong>Corner</strong> ; par un attaquant = <strong>Coup de pied de but (six-mètres)</strong>.</li>
        <li><strong>Sécurité &amp; Respect :</strong> Protège-tibias, lacets noués, zéro tacle glissé en EPS. Sortir le ballon si un joueur est blessé et respecter l'arbitre.</li>
      </ul>
    </div>
    <div>
      <h4 class="font-extrabold text-[#004587] text-sm uppercase tracking-wider mb-1.5 border-l-4 border-[#1EB9DC] pl-2.5">4. Liens &amp; Transferts — « L'EPS et les autres matières »</h4>
      <ul class="list-disc pl-5 space-y-1.5 m-0">
        <li><strong>Maths :</strong> Les triangles de passes utilisent la géométrie. Le classement utilise l'arithmétique (Victoire = 3, Nul = 1, Défaite = 0) et la <strong>Différence de buts = Buts marqués − Buts encaissés</strong>.</li>
        <li><strong>Sciences :</strong> La gravité fait redescendre le ballon, l'air le freine, l'herbe mouillée réduit les frottements, les <strong>quadriceps</strong> tendent la jambe pour frapper, et la hausse du <strong>CO₂</strong> accélère ta respiration pendant que le cœur apporte l'<strong>O₂</strong>.</li>
        <li><strong>Jeux d'invasion :</strong> Espaces, triangles et défense côté but se transfèrent au <strong>Basketball, Unihockey, Benchball et Flag Football</strong>.</li>
      </ul>
    </div>
    <div>
      <h4 class="font-extrabold text-[#004587] text-sm uppercase tracking-wider mb-1.5 border-l-4 border-[#1EB9DC] pl-2.5">5. Histoire &amp; Société — « Le sport roi »</h4>
      <ul class="list-disc pl-5 space-y-1.5 m-0">
        <li><strong>1863 &amp; « Soccer » :</strong> Le <em>Cuju</em> existait en Chine il y a plus de 2 000 ans, et la FA anglaise a écrit les règles modernes en <strong>1863</strong>. « Soccer » vient d'<em>As<strong>soc</strong>iation Football</em>.</li>
        <li><strong>Coupe du Monde :</strong> Première édition organisée et gagnée par l'<strong>Uruguay en 1930</strong> (tous les 4 ans). La Coupe du Monde féminine bat aujourd'hui des records d'audience.</li>
        <li><strong>Football pour tous :</strong> Peu de matériel nécessaire, et des formats inclusifs comme le <strong>Walking Football</strong>, le <strong>Football pour amputés</strong> et le <strong>Cécifoot</strong> paralympique (ballon à grelots).</li>
      </ul>
    </div>
  `,

  // 5. All 60 Translated Questions (Keyed by ID, same option order & answer index)
  questions: {
    // --- 1. SKILLS & TECHNIQUE ---
    sk01: {
      badge: 'Repère Passe',
      prompt: 'Regarde le schéma de la chaussure. Quelle zone numérotée donne la passe courte la plus PRÉCISE ?',
      options: ['Zone 1 — intérieur du pied', 'Zone 2 — dessus (lacets)', 'Zone 3 — semelle', 'Le bout des orteils'],
      tip: 'L\'intérieur du pied offre une surface large et plate qui rend les passes courtes précises et faciles à contrôler.',
      takeaway: 'utiliser l\'intérieur du pied donne la passe courte la plus précise'
    },
    sk02: {
      badge: 'Repère Tir',
      prompt: 'Regarde le schéma de la chaussure. Quelle zone est idéale pour frapper un tir PUISSANT au but ?',
      options: ['Zone 2 — dessus (lacets)', 'Zone 1 — intérieur du pied', 'Zone 3 — semelle', 'L\'arrière du talon'],
      tip: 'Frapper avec le cou-de-pied (les lacets) génère beaucoup plus de puissance que l\'intérieur du pied.',
      takeaway: 'frapper avec les lacets (cou-de-pied) génère le plus de puissance au tir'
    },
    sk03: {
      badge: 'Choix Rapide',
      prompt: 'En dribblant face aux défenseurs, dois-tu garder les yeux collés au ballon ou LEVER LA TÊTE pour observer le terrain ?',
      options: ['Lever la tête pour observer', 'Garder les yeux sur le ballon'],
      tip: 'Lever la tête te permet de repérer tes coéquipiers démarqués, les défenseurs et les espaces libres.',
      takeaway: 'lever la tête en dribblant permet de repérer les coéquipiers et les espaces'
    },
    sk04: {
      badge: 'Choix Rapide',
      prompt: 'Pour une touche réglementaire, les DEUX pieds doivent-ils rester au sol au moment de lâcher le ballon ?',
      options: ['Oui — les deux pieds au sol', 'Non — sauter pour plus de force'],
      tip: 'Décoller un pied pendant une touche est une faute et rend le ballon à l\'équipe adverse.',
      takeaway: 'les deux pieds doivent rester au sol lors d\'une touche réglementaire'
    },
    sk05: {
      badge: 'Pied d\'Appui',
      prompt: 'Lors d\'une passe ou d\'un tir, où doit se placer ton pied d\'appui (celui qui ne frappe pas) ?',
      options: ['À côté du ballon, orienté vers la cible', 'Loin derrière le ballon, de côté', 'Directement sur le ballon', 'Croisé derrière la jambe de frappe'],
      tip: 'Ton pied d\'appui sert de boussole : place-le à côté du ballon en pointant vers ta cible.',
      takeaway: 'placer le pied d\'appui à côté du ballon vers la cible améliore la précision'
    },
    sk06: {
      badge: 'Contrôle',
      prompt: 'Comment AMORTIR une passe rapide pour garder le ballon proche de tes pieds ?',
      options: ['Relâcher le pied et reculer au contact', 'Raidir la jambe et renvoyer fort', 'Sauter par-dessus le ballon', 'L\'arrêter d\'abord avec les mains'],
      tip: 'Reculer légèrement le pied au contact absorbe la vitesse du ballon pour qu\'il reste à tes pieds.',
      takeaway: 'relâcher et reculer le pied au contact permet d\'amortir proprement une passe rapide'
    },
    sk07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX repères clés pour bien DRIBBLER dans des espaces réduits.',
      options: ['Faire des touches courtes et souples', 'Lever la tête pour observer', 'Pousser le ballon à 10 mètres', 'Regarder uniquement ses chaussures'],
      tip: 'Des touches courtes gardent le ballon sous contrôle, et lever la tête permet de choisir le bon chemin.',
      takeaway: 'un bon dribble combine des touches courtes et une prise d\'information tête levée'
    },
    sk08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX règles d\'une TOUCHE réglementaire.',
      options: ['Deux mains derrière et au-dessus de la tête', 'Les deux pieds restent au sol', 'Lancer d\'une seule main', 'Avancer de 2 mètres sur le terrain'],
      tip: 'Une touche valable s\'effectue à deux mains depuis derrière la tête, avec les deux pieds au sol sur ou derrière la ligne.',
      takeaway: 'une touche réglementaire se fait à deux mains au-dessus de la tête, pieds au sol'
    },
    sk09: {
      badge: 'Tirer Bas',
      prompt: 'Un joueur envoie sans cesse ses tirs au-dessus de la barre. Quel ajustement simple aide à tirer BAS ?',
      options: ['Garder le genou et le buste au-dessus du ballon', 'Se pencher loin en arrière', 'Frapper sous le ballon avec la pointe', 'Fermer les yeux au contact'],
      tip: 'Se pencher en arrière fait monter le ballon : garder le genou et le buste au-dessus permet de cadrer bas.',
      takeaway: 'garder le genou et le buste au-dessus du ballon aide à garder les tirs bas et cadrés'
    },
    sk10: {
      badge: 'Gardien',
      prompt: 'Quand un gardien capte un tir haut (poitrine ou tête), quelle forme doivent dessiner ses pouces et index ?',
      options: ['Un « W » derrière le ballon', 'Deux poings fermés côte à côte', 'Paumes tournées vers l\'extérieur', 'Doigts croisés ensemble'],
      tip: 'La prise en « W » (pouces proches, doigts écartés) crée une barrière sûre pour bloquer le ballon.',
      takeaway: 'le gardien forme un « W » derrière le ballon pour capter les tirs hauts en sécurité'
    },
    sk11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la position d\'attente du gardien est FAUSSE ?',
      options: ['Rester pieds à plat, jambes tendues', 'Garder le poids sur l\'avant des pieds', 'Garder les genoux légèrement fléchis', 'Avoir les mains prêtes à hauteur de taille'],
      tip: 'Rester pieds à plat et jambes tendues ralentit le plongeon : reste dynamique sur l\'avant des pieds !',
      takeaway: 'le gardien reste sur l\'avant des pieds, genoux fléchis, pour réagir vite'
    },
    sk12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur la passe courte précise est FAUSSE ?',
      options: ['Pousser le ballon du bout des orteils', 'Utiliser l\'intérieur du pied', 'Pointer le pied d\'appui vers la cible', 'Accompagner le geste vers la cible'],
      tip: 'Le pointu offre une surface minuscule qui rend la trajectoire imprévisible : utilise l\'intérieur du pied !',
      takeaway: 'le pointu rend les passes imprévisibles, alors que l\'intérieur du pied est bien plus précis'
    },

    // --- 2. TACTICS & DECISION-MAKING ---
    ta01: {
      badge: 'Démarquage',
      prompt: 'Ton coéquipier (BALL) attaque vers la droite, et deux défenseurs rouges (X) bloquent le centre. Quel point numéroté est le meilleur ESPACE LIBRE pour recevoir une passe facile ?',
      options: ['Point 3', 'Point 1', 'Point 2', 'Derrière les défenseurs rouges'],
      tip: 'Le Point 3 offre un couloir de passe totalement libre, loin des deux défenseurs rouges !',
      takeaway: 'se démarquer dans un couloir de passe libre offre une solution facile au porteur'
    },
    ta02: {
      badge: 'Choix Rapide',
      prompt: 'Juste après avoir passé le ballon à un coéquipier, dois-tu RESTER IMMOBILE ou BOUGER dans un espace libre ?',
      options: ['Bouger dans un espace libre', 'Rester immobile et regarder'],
      tip: '« Passe et va » maintient l\'attaque vivante et offre immédiatement une solution de retour.',
      takeaway: 'passer et se déplacer dans un espace libre garde l\'attaque fluide'
    },
    ta03: {
      badge: 'Choix Rapide',
      prompt: 'Si le côté droit du terrain est saturé de joueurs, dois-tu RENVERSER LE JEU vers le côté gauche libre ?',
      options: ['Oui — changer vers l\'espace', 'Non — forcer dans le tas'],
      tip: 'Renverser le jeu éloigne le ballon de la zone dense vers un espace où ton équipe a du temps.',
      takeaway: 'renverser le jeu déplace le ballon des zones encombrées vers l\'espace libre'
    },
    ta04: {
      badge: 'Largeur',
      prompt: 'Comment le fait de s\'écarter en LARGEUR vers les lignes de touche aide-t-il ton équipe en attaque ?',
      options: ['Étire les défenseurs et ouvre l\'axe', 'Rend le terrain plus étroit', 'Regroupe tout le monde près du ballon', 'Empêche toute touche'],
      tip: 'Utiliser la largeur oblige les défenseurs à s\'écarter, ouvrant des brèches au centre ou sur les ailes.',
      takeaway: 'utiliser la largeur étire la défense et crée des espaces au centre'
    },
    ta05: {
      badge: 'Triangles',
      prompt: 'Pourquoi les coachs demandent-ils toujours de former des TRIANGLES DE PASSES autour du porteur ?',
      options: ['Donne 2 solutions de passe au porteur', 'Aligne tous les joueurs sur une ligne', 'Oblige les défenseurs à rester au but', 'Empêche le ballon de sortir'],
      tip: 'Un triangle donne au porteur au moins deux angles de passe différents, bien plus difficiles à défendre.',
      takeaway: 'former des triangles de passes donne deux solutions en angle au porteur'
    },
    ta06: {
      badge: 'Défense',
      prompt: 'Que signifie défendre « CÔTÉ BUT » (goal-side) au football ?',
      options: ['Rester entre l\'attaquant et ton propre but', 'Rester derrière le dos de l\'attaquant', 'Poursuivre le ballon dans le coin', 'Attendre près de la ligne médiane'],
      tip: 'Être côté but signifie te placer entre ton adversaire et ton but pour lui barrer le chemin direct.',
      takeaway: 'défendre côté but signifie rester entre l\'attaquant et son propre but'
    },
    ta07: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes façons de soutenir un coéquipier qui a le ballon.',
      options: ['Se placer dans un couloir libre', 'Appeler clairement (« Ici ! » / « Gauche ! »)', 'Rester caché derrière un défenseur', 'Se coller à moins d\'un mètre de lui'],
      tip: 'Un bon soutien = se rendre visible dans un couloir libre et communiquer clairement.',
      takeaway: 'se placer dans un couloir libre et communiquer clairement sont les meilleurs soutiens'
    },
    ta08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX bonnes habitudes quand ton équipe DÉFEND.',
      options: ['Rester côté but face à son adversaire', 'Cadrer de profil pour ralentir l\'action', 'Courir à 5 sur le même ballon', 'Tourner le dos au ballon'],
      tip: 'Le placement côté but et le cadrage patient gardent la défense solide et organisée.',
      takeaway: 'bien défendre repose sur le placement côté but et le cadrage patient'
    },
    ta09: {
      badge: 'Défense',
      prompt: 'Un attaquant dribble droit sur toi. Pourquoi CADRER (rester bas et ralentir) est-il plus malin que de se jeter ?',
      options: ['Ralentit l\'attaquant sans se faire éliminer', 'Laisse l\'attaquant sprinter devant toi', 'Garantit un coup franc contre toi', 'Oblige ton gardien à sortir'],
      tip: 'Si tu te jettes et que tu rates, l\'attaquant est passé ! Cadrer fait gagner du temps à tes coéquipiers.',
      takeaway: 'cadrer ralentit l\'attaquant et laisse le temps aux coéquipiers de revenir'
    },
    ta10: {
      badge: 'Attaque 2v1',
      prompt: 'Tu es en 2 contre 1 avec un coéquipier. Le défenseur avance vers TOI. Quel est le meilleur choix ?',
      options: ['Passer à ton coéquipier démarqué', 'Dribbler droit sur le défenseur', 'Tirer le ballon en touche', 'T\'arrêter et attendre d\'autres défenseurs'],
      tip: 'En 2v1, fixe le défenseur : dès qu\'il sort sur toi, ton coéquipier est totalement libre !',
      takeaway: 'en 2 contre 1, passer dès que le défenseur sort sur toi libère ton coéquipier'
    },
    ta11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le placement offensif est FAUSSE ?',
      options: ['Tout le monde doit s\'agglutiner autour du ballon', 'S\'écarter pour étirer la défense', 'Former des triangles de passes', 'Renverser le jeu vers l\'aile libre'],
      tip: 'Le jeu en « grappe » supprime tout espace et permet à un seul défenseur de bloquer tout le monde !',
      takeaway: 'éviter le jeu en grappe crée de l\'espace et de meilleures solutions de passe'
    },
    ta12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quel choix tactique est MAUVAIS quand ton coéquipier est bloqué près de la touche ?',
      options: ['Courir loin vers le but opposé', 'Proposer une passe courte en angle', 'Demander un appui en retrait', 'Former un triangle proche'],
      tip: 'Un coéquipier bloqué a besoin d\'une solution courte et sûre (sur le côté ou en retrait), pas loin devant !',
      takeaway: 'un coéquipier bloqué a besoin d\'une solution courte et sûre plutôt que loin devant'
    },

    // --- 3. RULES, SAFETY & FAIR PLAY ---
    ru01: {
      badge: 'Remises en Jeu',
      prompt: 'Regarde le schéma du terrain. Le ballon franchit entièrement la Ligne 1 (touche). Comment reprend le jeu ?',
      options: ['Rentrée de touche', 'Corner', 'Coup de pied de but (six-mètres)', 'Penalty'],
      tip: 'Quand tout le ballon sort sur le côté, l\'équipe adverse reprend par une rentrée de touche.',
      takeaway: 'quand tout le ballon franchit la ligne de touche, le jeu reprend par une touche'
    },
    ru02: {
      badge: 'Main',
      prompt: 'Qui est le SEUL joueur autorisé à utiliser les mains, et OÙ ?',
      options: ['Le gardien dans sa surface de réparation', 'Le capitaine partout sur le terrain', 'Les défenseurs dans le rond central', 'N\'importe qui sur corner'],
      tip: 'Seul le gardien de but peut jouer à la main, uniquement dans sa propre surface de réparation.',
      takeaway: 'seul le gardien peut utiliser les mains, uniquement dans sa surface de réparation'
    },
    ru03: {
      badge: 'Choix Rapide',
      prompt: 'Si un adversaire tombe blessé, sortir volontairement le ballon en touche est-il un geste de FAIR-PLAY ?',
      options: ['Oui — grand fair-play', 'Non — continuer d\'attaquer'],
      tip: 'Arrêter le jeu pour qu\'un adversaire blessé soit soigné est un des plus beaux gestes de fair-play.',
      takeaway: 'sortir le ballon pour un adversaire blessé est un geste exemplaire de fair-play'
    },
    ru04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX vérifications de sécurité à faire avant chaque match.',
      options: ['Porter des protège-tibias sous les chaussettes', 'Bien nouer ses lacets', 'Porter des colliers et bagues', 'Sauter complètement l\'échauffement'],
      tip: 'Les protège-tibias protègent le tibia des coups, et des lacets bien noués évitent les chutes.',
      takeaway: 'porter des protège-tibias et nouer ses lacets sont des réflexes de sécurité essentiels'
    },
    ru05: {
      badge: 'Remises en Jeu',
      prompt: 'Regarde le schéma. Un DÉFENSEUR envoie le ballon derrière sa propre Ligne 2 (ligne de but). Comment reprend le jeu ?',
      options: ['Corner pour les attaquants', 'Six-mètres pour les défenseurs', 'Touche sur le côté', 'Engagement au centre'],
      tip: 'Touché en dernier par un défenseur derrière sa ligne de but = Corner ! Par un attaquant = Six-mètres.',
      takeaway: 'si un défenseur sort le ballon derrière sa ligne de but, les attaquants obtiennent un corner'
    },
    ru06: {
      badge: 'Remises en Jeu',
      prompt: 'Regarde le schéma. Un ATTAQUANT tire à côté derrière la Ligne 2 (ligne de but). Comment reprend le jeu ?',
      options: ['Coup de pied de but (six-mètres)', 'Corner pour les attaquants', 'Touche près du poteau', 'Coup franc au milieu'],
      tip: 'Quand un attaquant envoie le ballon derrière la ligne de but adverse sans marquer, c\'est un six-mètres.',
      takeaway: 'quand un attaquant tire hors cadre derrière la ligne de but, le jeu reprend par un six-mètres'
    },
    ru07: {
      badge: 'Sécurité EPS',
      prompt: 'Pourquoi les TACLES GLISSÉS et les semelles en avant sont-ils interdits en cours d\'EPS ?',
      options: ['Risque élevé de blessure aux chevilles et tibias', 'Ils ralentissent trop le match', 'Ils usent le ballon trop vite', 'Ils ne sont permis que sur herbe'],
      tip: 'Rester sur ses appuis et jouer le ballon proprement évite les collisions et les entorses.',
      takeaway: 'interdire les tacles glissés en EPS évite les blessures aux chevilles et aux tibias'
    },
    ru08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX façons de montrer un bon FAIR-PLAY pendant un match d\'EPS.',
      options: ['Serrer la main après le match', 'Respecter les décisions de l\'arbitre', 'Contester fort chaque faute', 'Se moquer d\'un coéquipier qui rate'],
      tip: 'Respecter l\'arbitre, encourager son équipe et serrer la main à la fin sont des valeurs clés au CDL.',
      takeaway: 'respecter l\'arbitre et serrer la main après le match reflètent un vrai fair-play'
    },
    ru09: {
      badge: 'Hors-Jeu',
      prompt: 'En termes simples, qu\'est-ce que la règle du HORS-JEU cherche à empêcher ?',
      options: ['Camper devant le but derrière le dernier défenseur', 'Passer en retrait à son gardien', 'Dribbler deux milieux de terrain', 'Jouer une touche rapidement'],
      tip: 'Le hors-jeu empêche les attaquants d\'attendre tout seuls devant le but adverse.',
      takeaway: 'la règle du hors-jeu empêche les attaquants de camper derrière le dernier défenseur'
    },
    ru10: {
      badge: 'Choix Rapide',
      prompt: 'Sur un COUP D\'ENVOI au point central (Zone 3), peut-on passer le ballon en arrière à un coéquipier ?',
      options: ['Oui — dans toutes les directions', 'Non — uniquement vers l\'avant'],
      tip: 'Les règles modernes autorisent le coup d\'envoi dans n\'importe quelle direction, y compris vers l\'arrière.',
      takeaway: 'un coup d\'envoi peut être joué dans n\'importe quelle direction, même en arrière'
    },
    ru11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur un ballon « HORS DU JEU » en touche est FAUSSE ?',
      options: ['Il est sorti dès qu\'il touche la ligne', 'Le ballon ENTIER doit franchir la ligne', 'S\'il mord encore la ligne, le jeu continue', 'Le jeu reprend par une touche'],
      tip: 'Règle classique : tant qu\'une partie du ballon touche ou surplombe la ligne, il est EN JEU !',
      takeaway: 'un ballon n\'est hors du jeu que lorsqu\'il a entièrement franchi la ligne'
    },
    ru12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle action est ILLÉGALE (une faute) au football en EPS ?',
      options: ['Pousser un adversaire dans le dos', 'Passer de l\'intérieur du pied', 'Cadrer de profil pour défendre', 'Appeler le ballon dans un espace'],
      tip: 'Pousser, faire un croche-pied ou retenir un adversaire est une faute : joue toujours le ballon !',
      takeaway: 'pousser, retenir ou faire un croche-pied est une faute : il faut toujours jouer le ballon'
    },

    // --- 4. LINKS & TRANSFER ---
    li01: {
      badge: 'Lien Multi-Sports',
      prompt: '« Se démarquer après avoir passé » est clé au football. Quels autres sports d\'EPS utilisent cette MÊME idée ?',
      options: ['Basketball, Unihockey et Benchball', '100m et Saut en hauteur', 'Natation solo et Lancer du poids', 'Poutre et Saut en longueur'],
      tip: 'Football, Basketball, Unihockey, Benchball et Flag Football sont tous des JEUX D\'INVASION !',
      takeaway: 'se démarquer après la passe se transfère au Basketball, à l\'Unihockey et au Benchball'
    },
    li02: {
      badge: 'Lien Multi-Sports',
      prompt: 'Défendre « côté but » au football se transfère directement vers quelle autre unité d\'EPS ?',
      options: ['Unihockey et Basketball', 'Saut en longueur', 'Acrosport', 'Course de 1500m'],
      tip: 'Dans tous les jeux d\'invasion, rester entre l\'adversaire et la cible empêche les buts faciles.',
      takeaway: 'la défense côté but se transfère à tous les jeux d\'invasion comme l\'Unihockey et le Basketball'
    },
    li03: {
      badge: 'Choix Rapide',
      prompt: 'En match, ta FRÉQUENCE CARDIAQUE et ta RESPIRATION augmentent pour évacuer le CO₂ et apporter de l\'O₂ aux muscles : VRAI ou FAUX ?',
      options: ['Vrai — évacue le CO₂ et apporte l\'O₂', 'Faux — économise l\'oxygène'],
      tip: 'Tes muscles produisent plus de CO₂, ce qui pousse ton cerveau à accélérer la respiration pendant que le cœur apporte l\'oxygène.',
      takeaway: 'le cœur et la respiration accélèrent en match pour évacuer le CO₂ et apporter de l\'oxygène'
    },
    li04: {
      badge: 'Choix Rapide',
      prompt: 'Les « triangles de passes » au football sont-ils directement liés à la GÉOMÉTRIE (angles et formes) en Maths ?',
      options: ['Oui — angles et couloirs', 'Non — aucun lien avec les Maths'],
      tip: 'Les triangles créent des angles de passes en diagonale autour des défenseurs : de la vraie géométrie !',
      takeaway: 'les triangles de passes relient directement la tactique d\'EPS à la géométrie en Maths'
    },
    li05: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu frappes un ballon haut dans les airs, quelles DEUX forces agissent sur lui en vol (Sciences) ?',
      options: ['Gravité et résistance de l\'air', 'Magnétisme et électricité', 'Évaporation et fusion', 'Frottement au sol et rebond'],
      tip: 'La gravité ramène le ballon vers le sol tandis que la résistance de l\'air le freine.',
      takeaway: 'la gravité attire le ballon vers le sol et la résistance de l\'air le ralentit en vol'
    },
    li06: {
      badge: 'Lien Sciences',
      prompt: 'Quand tu tends la jambe pour frapper le ballon, quel muscle de l\'avant de la cuisse se contracte ?',
      options: ['Quadriceps', 'Biceps', 'Deltoïdes', 'Abdominaux'],
      tip: 'Le quadriceps (avant de la cuisse) étend le genou pour frapper, pendant que les ischio-jambiers se relâchent.',
      takeaway: 'le quadriceps (avant de la cuisse) se contracte pour tendre le genou lors de la frappe'
    },
    li07: {
      badge: 'Lien Maths',
      prompt: 'Ton équipe a marqué 8 buts et en a encaissé 5. Quelle est votre DIFFÉRENCE DE BUTS (Maths) ?',
      options: ['+3 buts', '+13 buts', '-3 buts', '+5 buts'],
      tip: 'Différence de buts = Buts marqués MOINS Buts encaissés : 8 − 5 = +3 buts !',
      takeaway: 'la différence de buts se calcule en soustrayant les buts encaissés aux buts marqués (8 − 5 = +3)'
    },
    li08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX qualités physiques (Panthers Fitness Challenge) qui aident un milieu à tenir tout le match et esquiver.',
      options: ['Endurance cardiovasculaire', 'Agilité', 'Apnée sous l\'eau', 'Équilibre statique sur les mains'],
      tip: 'L\'endurance permet de courir tout le match, et l\'agilité permet de changer vite de direction !',
      takeaway: 'l\'endurance cardiovasculaire et l\'agilité sont essentielles au football'
    },
    li09: {
      badge: 'Lien Sciences',
      prompt: 'Pourquoi un ballon fuse-t-il beaucoup plus VITE sur une pelouse mouillée que sèche (Sciences) ?',
      options: ['L\'eau réduit les frottements', 'L\'eau rend le ballon plus lourd', 'La gravité s\'arrête sous la pluie', 'Le ballon devient de la glace'],
      tip: 'Une fine pellicule d\'eau réduit la friction entre le ballon et l\'herbe, accélérant les passes !',
      takeaway: 'un terrain mouillé réduit les frottements, faisant glisser le ballon plus vite'
    },
    li10: {
      badge: 'Lien Maths',
      prompt: 'Dans un tournoi (Victoire = 3 pts, Nul = 1 pt, Défaite = 0 pt), ton équipe a 2 victoires, 1 nul et 1 défaite. Total ?',
      options: ['7 points', '6 points', '4 points', '9 points'],
      tip: '(2 × 3) + (1 × 1) + (1 × 0) = 6 + 1 + 0 = 7 points !',
      takeaway: 'le classement utilise les Maths : 3 points par victoire, 1 par nul et 0 par défaite'
    },
    li11: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX muscles de la cuisse qui travaillent en paire quand tu armes et frappes le ballon.',
      options: ['Quadriceps', 'Ischio-jambiers', 'Biceps', 'Triceps'],
      tip: 'Les ischio-jambiers fléchissent le genou à l\'armé ; les quadriceps tendent la jambe pour frapper !',
      takeaway: 'les quadriceps et les ischio-jambiers travaillent en paire pour armer et frapper'
    },
    li12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle habileté du Football ne se transfère PAS directement à l\'Unihockey ?',
      options: ['Faire toutes ses passes au pied', 'Observer le jeu tête levée', 'Créer des triangles de passes', 'Défendre côté but'],
      tip: 'En Unihockey on passe avec la crosse (même si on peut stopper la balle du pied), mais vision, triangles et défense se transfèrent à 100 % !',
      takeaway: 'la vision, les triangles et la défense côté but se transfèrent du Football à l\'Unihockey'
    },

    // --- 5. HISTORY & PLACE IN SOCIETY ---
    hi01: {
      badge: 'Portée Mondiale',
      prompt: 'Pourquoi le football est-il le sport le plus pratiqué au monde, dans tous les pays ?',
      options: ['Demande très peu de matériel et d\'espace', 'Exige des patinoires coûteuses', 'Se joue uniquement en salle', 'Nécessite 30 joueurs par équipe'],
      tip: 'Un ballon (ou des chaussettes roulées) et deux vestes pour les buts suffisent pour jouer partout.',
      takeaway: 'le football est le sport le plus populaire en partie parce qu\'il demande très peu de matériel'
    },
    hi02: {
      badge: 'Choix Rapide',
      prompt: 'À quelle fréquence ont lieu les Coupes du Monde FIFA (masculine et féminine) ?',
      options: ['Tous les 4 ans', 'Chaque année'],
      tip: 'La Coupe du Monde masculine comme la féminine ont lieu tous les 4 ans.',
      takeaway: 'les Coupes du Monde FIFA masculine et féminine ont lieu tous les 4 ans'
    },
    hi03: {
      badge: 'Choix Rapide',
      prompt: 'L\'audience TV et la fréquentation de la COUPE DU MONDE FÉMININE ont-elles fortement augmenté ces dernières années ?',
      options: ['Oui — records de public', 'Non — arrêtée en 1999'],
      tip: 'La Coupe du Monde féminine attire désormais des milliards de téléspectateurs et inspire des millions de jeunes.',
      takeaway: 'l\'audience et la fréquentation de la Coupe du Monde féminine battent des records'
    },
    hi04: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX effets positifs du football sur la société et les communautés.',
      options: ['Rassemble des cultures diverses', 'Crée des amitiés et l\'esprit d\'équipe', 'Empêche les gens de se rencontrer', 'Exige un matériel de luxe'],
      tip: 'Le football unit les gens au-delà des langues et des cultures, en développant l\'esprit d\'équipe.',
      takeaway: 'le football rassemble des cultures diverses et renforce les liens communautaires'
    },
    hi05: {
      badge: 'Origines',
      prompt: 'Dans quel pays les premières règles modernes officielles ont-elles été écrites par la Football Association (FA) en 1863 ?',
      options: ['Angleterre', 'Brésil', 'Uruguay', 'Chine'],
      tip: 'En 1863 à Londres, la FA a codifié les premières Lois du Jeu, séparant le football du rugby.',
      takeaway: 'les premières règles modernes du football ont été écrites en Angleterre par la FA en 1863'
    },
    hi06: {
      badge: 'Étymologie',
      prompt: 'D\'où vient le surnom « SOCCER » apparu en Grande-Bretagne au XIXe siècle ?',
      options: ['Abréviation d\'« Association » Football', 'Du nom de chaussettes en laine', 'Inventé à New York en 1990', 'Abréviation de « Scoring »'],
      tip: 'Les étudiants ont raccourci « Association Football » en « Assoc » puis « Soccer » pour le distinguer du Rugby (« Rugger »).',
      takeaway: 'le mot « soccer » vient de l\'abréviation d\'« Association Football » au XIXe siècle'
    },
    hi07: {
      badge: 'Sport Inclusif',
      prompt: 'Comment les athlètes de CÉCIFOOT (football paralympique pour non-voyants) repèrent-ils le ballon ?',
      options: ['Le ballon contient des grelots sonores', 'Le ballon clignote au néon', 'Les joueurs se tiennent la main', 'Le ballon brille en vert fluo'],
      tip: 'Le Cécifoot utilise un ballon à grelots, des barrières latérales et un public silencieux pendant le jeu !',
      takeaway: 'le Cécifoot paralympique utilise un ballon à grelots pour le repérer au son'
    },
    hi08: {
      badge: 'Choisis Deux',
      prompt: 'Sélectionne DEUX versions inclusives du football qui permettent à plus de personnes de jouer.',
      options: ['Walking Football (football en marchant)', 'Cécifoot et Football pour amputés', 'Football sans passes', 'Ligue pro sans gardien'],
      tip: 'Le Walking Football, le Cécifoot et le Football pour amputés ouvrent le jeu à tous les âges et capacités.',
      takeaway: 'le Walking Football, le Cécifoot et le Football pour amputés rendent le jeu inclusif'
    },
    hi09: {
      badge: 'Racines Anciennes',
      prompt: 'Il y a plus de 2 000 ans, un jeu de balle au pied appelé CUJU (reconnu par la FIFA comme ancêtre du football) se jouait en :',
      options: ['Chine', 'Australie', 'Canada', 'Islande'],
      tip: 'Le Cuju (« frapper la balle ») servait d\'entraînement militaire et de divertissement en Chine ancienne.',
      takeaway: 'le Cuju, joué en Chine ancienne il y a plus de 2 000 ans, est l\'ancêtre du football'
    },
    hi10: {
      badge: 'Coupe du Monde',
      prompt: 'Quel pays a organisé et remporté la toute première Coupe du Monde FIFA en 1930 ?',
      options: ['Uruguay', 'Angleterre', 'France', 'Japon'],
      tip: 'L\'Uruguay a accueilli la première Coupe du Monde en 1930 à Montevideo et battu l\'Argentine 4–2 en finale.',
      takeaway: 'l\'Uruguay a organisé et remporté la toute première Coupe du Monde en 1930'
    },
    hi11: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur l\'histoire du football est FAUSSE ?',
      options: ['La 1re Coupe du Monde a eu lieu en 1998', 'Les règles modernes datent de 1863 en Angleterre', 'Le Cuju était un jeu ancien en Chine', 'Soccer vient d\'Association Football'],
      tip: 'La première Coupe du Monde a eu lieu en 1930 en Uruguay (la France a organisé et gagné celle de 1998) !',
      takeaway: 'la première Coupe du Monde a eu lieu en 1930 en Uruguay, pas en 1998'
    },
    hi12: {
      badge: 'Piège !',
      prompt: 'REPÈRE LE PIÈGE : Quelle affirmation sur le Cécifoot paralympique est FAUSSE ?',
      options: ['Le public crie fort pendant le jeu', 'Un ballon avec grelots est utilisé', 'Des barrières gardent le ballon en jeu', 'Les gardiens sont voyants'],
      tip: 'Le public doit rester SILENCIEUX pendant le jeu en Cécifoot pour que les joueurs entendent le ballon et les guides !',
      takeaway: 'le public reste silencieux en Cécifoot pour que les joueurs entendent le ballon à grelots'
    }
  }
};
