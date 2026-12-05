"use strict";
// Section « Kiné ortho » — zone THÉRAPIE MANUELLE – BASES (tm), cours de B. Papalia (MK1, 2024-25).
// Sources : TM sacro-iliaque.pdf (333dc6e14e), TM Hanche.pdf (2359c18c94), Kiné-ortho-TM complète.docx (6726f1aeaf, synthèse d'étudiant 2023-24).
(function () {
  const O = window.ORTHO = window.ORTHO || { zones: [], src: {}, chapitres: [], pathos: [], qcm: [], questions: [], cas: [], remarques: [] };
  ["techniques", "annales"].forEach(k => { O[k] = O[k] || []; });
  const add = (k, ...L) => O[k].push(...L);
  if (!O.zones.some(z => z.id === "tm")) O.zones.push({ id: "tm", nom: "Thérapie manuelle – bases", ico: "🤲", prof: "Papalia" });

  const H = "2359c18c94", S = "333dc6e14e", D = "6726f1aeaf";
  for (let p = 1; p <= 116; p++) O.src["hanche-p" + p] = { t: "TM Hanche (diapos Papalia 24-25) – p. " + p, doc: H, p };
  for (let p = 1; p <= 113; p++) O.src["si-p" + p] = { t: "TM Sacro-iliaque (diapos Papalia 24-25) – p. " + p, doc: S, p };
  const T = (k, t) => { O.src[k] = { t: "Kiné-ortho-TM complète (synthèse d'étudiant) – " + t, doc: D }; };
  T("tmc-avant", "Avant-propos, techniques de Mitchell");
  T("tmc-trigger", "« Comment agir sur un trigger ? »");
  T("tmc-cm", "Le contrôle moteur (Stabilizer)");
  T("tmc-h-mobi", "Hanche : techniques de mobilisations (Kaltenborn)");
  T("tmc-h-tech", "Hanche : techniques structurelles");
  T("tmc-si-ilant", "SI : réharmonisation de l'iliaque antérieur");

  const lh = p => `<a href="#/ortho/doc/${H}/${p}">diapo p. ${p}</a>`;
  const ls = p => `<a href="#/ortho/doc/${S}/${p}">diapo p. ${p}</a>`;
  const ld = `<a href="#/ortho/doc/${D}">TM complète</a>`;

  // =====================================================================
  // CHAPITRES
  // =====================================================================
  add("chapitres",
  { id: "tm-ch-intro", zone: "tm", titre: "Qu'est-ce que la thérapie manuelle ? Interdits pour l'étudiant", src: ["si-p2", "si-p4", "tmc-avant"], html: `
<p>Cours de <b>Benedetto Papalia</b> (TMO, maître-assistant, HEPH Condorcet – Tournai), MK1 – Kiné orthopédique M1 4.9.1, 2024-2025 (${ls(1)}).</p>
<h3>Pré-requis et acquis d'apprentissage (${ls(2)})</h3>
<ul><li>À maîtriser avant le cours : <b>anatomie de la SIJ</b> (ostéologie, myologie = 1<sup>re</sup> année) et <b>biomécanique de la sacro-iliaque</b> (2<sup>e</sup> année). L'étudiant peut être interrogé à tout moment sur ces notions (en cours ou à l'examen).</li>
<li>Au terme du cours, l'étudiant doit savoir : réaliser le <b>bilan TM</b> de la SI, réaliser différents types de <b>mobilisation</b> de la SI, élaborer un <b>plan de traitement</b> kiné-TM.</li>
<li>Les diapositives <b>ne sont pas la partie exhaustive du cours</b> : d'autres points peuvent être abordés en classe.</li></ul>
<h3>Définition (${ls(4)})</h3>
<p>La thérapie manuelle (TM) est une <b>spécialisation de la kinésithérapie</b>. Elle consiste à « <b>réharmoniser</b> » toute « <b>dysfonction</b> » du système neuro-musculo-squelettique.</p>
<p>Elle emploie des techniques spécifiques <b>directes</b> (<b>manipulations</b>), non sans risque, et <b>indirectes</b> (<b>myotensives</b>), plus « douces ».</p>
<h3>Interdits (${ls(4)})</h3>
<ul><li>Il est <b>formellement interdit aux étudiants</b> d'exécuter des techniques de manipulation du type « <b>THRUST</b> » ou « <b>HVBA</b> » (haute vélocité, basse amplitude), quelle que soit la région (SIJ, rachis lombaire ou autre).</li>
<li>Ces manipulations sont surtout interdites <b>en phase aiguë</b> et chez une <b>population à risque</b> : personne <b>cancéreuse</b>, <b>ostéoporotique</b>, présentant une <b>fracture</b>.</li>
<li><b>Attention particulière</b> : patients diabétiques, cortico-dépendants, femmes enceintes, enfants… (liste non exhaustive).</li></ul>`},
  { id: "tm-ch-mitchell", zone: "tm", titre: "Techniques douces de Mitchell (Muscle Energy) et barrières motrices", src: ["si-p5", "si-p6", "si-p97", "tmc-avant", "tmc-si-ilant"], html: `
<h3>Principe (${ls(5)})</h3>
<ul><li>Les techniques de <b>Mitchell</b>, <b>non manipulatrices</b>, sont une alternative aux manipulations.</li>
<li>Pour corriger la dysfonction, elles utilisent la <b>contraction isométrique du muscle fixateur de la dysfonction</b>, suivie de son <b>relâchement</b>, afin de gagner une nouvelle <b>BARRIÈRE MOTRICE (BM)</b> ≈ <b>CR (contracté-relâché)</b>.</li>
<li>On procède ainsi de barrière motrice en barrière motrice jusqu'à la <b>normalisation</b> de la dysfonction articulaire ; la technique est <b>répétée plusieurs fois</b>.</li>
<li><b>Aucune manipulation</b> dans cette technique ! Le positionnement direct dans la barrière se fait <b>sans jamais la forcer</b> : c'est ce qui conditionne son efficacité.</li>
<li>Exemple utilisant la respiration : on progresse jusqu'à la <b>BMR = barrière motrice restrictive</b>.</li></ul>
<h3>Ce que permet la technique (${ls(5)})</h3>
<ul><li>Normaliser une dysfonction articulaire ;</li><li>renforcer un muscle faible ;</li><li>relâcher un muscle contracturé ou spasmé ;</li><li>« décongestionner » la zone et faire régresser un œdème local.</li></ul>
<h3>Mécanismes réflexes (${ls(6)})</h3>
<p>La Muscle Energy de Mitchell utilise <b>deux mécanismes réflexes</b> pour obtenir la relaxation du muscle :</p>
<ol><li>l'<b>inhibition réciproque</b> du muscle antagoniste ;</li><li>le <b>système annulo-spiralé efférent de la boucle gamma</b> de la fibre musculaire.</li></ol>
<p>Cela répartit les états tensionnels du muscle, avec pour conséquences : <b>augmentation de la viscoélasticité</b> des tissus, <b>diminution du tonus</b> musculaire, <b>inhibition des spasmes et contractures</b> → mobilité articulaire retrouvée.</p>
<h3>Utilisation pratique (${ls(97)}, ${ld})</h3>
<ul><li>Technique basée sur la <b>force correctrice de l'énergie musculaire</b> ; surtout utilisée chez les <b>personnes à risque</b> (femme enceinte, ostéoporose…) ; <b>idéale pour les étudiants</b> et comme <b>technique préparatoire</b>.</li>
<li>Basée sur la <b>respiration</b> : recherche des BM successives jusqu'à la <b>BMF (barrière motrice finale)</b> ; à répéter plusieurs fois.</li>
<li>Une technique basée sur le <b>CR</b> peut être utilisée en même temps. Selon ${ld} : 5 s de contraction isométrique à <b>20-30 % de la 1RM</b>, 5 s d'attente, puis on gagne.</li></ul>`},
  { id: "tm-ch-mobilisation", zone: "tm", titre: "Mobilisations : définitions, mouvements accessoires, principes élémentaires", src: ["hanche-p10", "hanche-p11", "hanche-p12", "hanche-p13", "hanche-p14", "tmc-h-mobi"], html: `
<h3>Rappel (${lh(10)})</h3>
<ul><li><b>Mobilisation</b> = moyen thérapeutique <b>passif</b> destiné à améliorer la mobilité des tissus mous et/ou d'une articulation ; c'est un élément des thérapies manuelles.</li>
<li><b>Indications</b> : restrictions de mobilité, douleur, trophique, rééquilibre neuro-musculo-capsulo-ligamentaire…</li>
<li>Les mobilisations spécifiques de <b>Kaltenborn / Maitland</b> permettent : de lutter contre les restrictions de mobilité, d'augmenter les amplitudes, de diminuer les douleurs, de minimiser la gêne fonctionnelle et de <b>retarder les évolutions dégénératives</b>.</li></ul>
<h3>Notions de dépendance (${lh(11)})</h3>
<table class="mt"><tr><th>Cinématique osseuse</th><th>Cinématique articulaire</th></tr><tr><td>Mouvement angulaire</td><td>Roulement – glissement</td></tr><tr><td>Translation</td><td>Jeu articulaire</td></tr></table>
<h3>Mouvements accessoires (${lh(12)})</h3>
<ul><li>Lors d'une mobilisation passive, on tient compte de la <b>forme des surfaces</b> (concave sur convexe ou l'inverse), qui détermine le <b>sens du glissement</b>, et des <b>mouvements accessoires</b>.</li>
<li><b>Mouvement accessoire</b> = mouvement de <b>petite amplitude</b> que le sujet <b>ne peut pas effectuer volontairement</b> mais qui peut être induit par le thérapeute : glissement, roulement, quelquefois rotation (métacarpo-phalangienne).</li>
<li>Ils peuvent être initiés à <b>n'importe quelle amplitude</b> et se faire sous traction ou sous compression, comme les mouvements physiologiques (que le sujet peut initier volontairement).</li>
<li>Ils sont importants pour récupérer les mouvements physiologiques : c'est <b>par eux que débute généralement une séance</b>.</li>
<li>${ld} : Kaltenborn dit de travailler sur ces glissements ; <b>Mulligan</b> dit de travailler <b>en exercices</b> sur ces glissements.</li></ul>
<h3>Principes élémentaires (${lh(13)})</h3>
<p>Fixer un élément osseux et imprimer à l'élément mobile :</p>
<ul><li>la <b>traction</b> dans l'axe de l'élément mobile (<b>décoaptation</b>) ;</li><li>le <b>glissement</b> dans un plan perpendiculaire à l'axe de l'élément mobile (<b>translation</b>) ;</li><li>la <b>compression</b> dans l'axe de l'élément fixe (<b>coaptation</b>).</li></ul>
<p>Généralement, le mouvement accessoire de <b>traction débute la séance</b> (${lh(14)}).</p>`},
  { id: "tm-ch-kaltenborn", zone: "tm", titre: "Démarche thérapeutique de Kaltenborn : grades, roulement-glissement, concave-convexe", src: ["hanche-p15", "hanche-p16", "hanche-p17", "hanche-p18", "hanche-p19", "hanche-p20", "hanche-p21", "hanche-p23", "hanche-p24", "hanche-p30", "tmc-h-mobi"], html: `
<h3>Modalités pratiques (${lh(15)})</h3>
<ul><li>Mouvement <b>oscillatoire rythmé</b> (pressions alternées ou va-et-vient) de <b>2 à 3 cycles par seconde (2 à 3 Hz)</b>, pendant <b>1 à 2 minutes</b>, à différentes amplitudes selon le grade choisi.</li>
<li>Trois buts : <b>1.</b> diminuer la douleur par sollicitation des <b>fibres de gros calibre</b> ; <b>2.</b> stimuler la <b>trophicité</b> par les alternances pression-dépression ; <b>3.</b> assouplir capsule et ligaments <b>sans traumatiser le cartilage</b>.</li></ul>
<h3>Trois degrés de traction selon Kaltenborn (${lh(16)}) : RELÂCHER – TENDRE – ÉTIRER</h3>
<table class="mt"><tr><th>Grade</th><th>Définition</th><th>Zone</th><th>Utilisation (${ld})</th></tr>
<tr><td><b>I</b></td><td>Annulation des forces de compression</td><td>de la position de départ à BM1</td><td>Antalgique : « juste poser les mains » ; patients douloureux chroniques, algodystrophie, irritables, sortie d'opération (ex. genou post-op : glide postérieur grade I, petite amplitude, 2 Hz).</td></tr>
<tr><td><b>II</b></td><td>Tension des tissus péri-articulaires</td><td>entre BM1 et BM2</td><td>Trophique (anabolique, circulatoire, nutritif) ; plus grande amplitude donc fréquence plus basse (~1 Hz) : la synovie est « brassée ».</td></tr>
<tr><td><b>III</b></td><td>Étirement des tissus péri-articulaires</td><td>de BM2 à la BMR</td><td>Gagner de l'amplitude.</td></tr></table>
<h3>Roulement et glissement (${lh(17)}, ${lh(18)})</h3>
<ul><li><b>Roulement</b> : deux points équidistants d'une surface entrent en contact avec deux points équidistants de l'autre surface (roue qui roule) ; ou chaque point successif de la surface fixe rencontre de nouveaux points de la surface mobile.</li>
<li><b>Glissement</b> : un même point de la surface fixe entre en contact avec de nouveaux points de la surface mobile = <b>translation</b>. <b>Glissement pur</b> = seul mouvement possible entre deux surfaces congruentes (roue qui patine).</li></ul>
<h3>Mouvement angulaire = roulement + glissement (${lh(19)}–${lh(21)})</h3>
<ul><li>Centre du mouvement angulaire = <b>centre de la courbe convexe</b>. <b>Le sens du roulement = le sens du mouvement angulaire.</b></li>
<li><b>Élément mobile concave sur fixe convexe</b> : glissement <b>dans le même sens</b> que le mouvement angulaire (et le roulement). Ex. tibio-fémorale en CCO : en flexion, glissement vers l'arrière (${lh(23)}).</li>
<li><b>Élément mobile convexe sur fixe concave</b> : glissement <b>en sens opposé</b> au mouvement angulaire. Ex. gléno-humérale ou <b>coxo-fémorale</b> : en abduction, roulement vers le haut, glissement vers le bas (${lh(24)}).</li></ul>
<h3>Application (${lh(30)})</h3>
<ul><li>Restriction de mobilité : responsable = <b>déficit du glissement</b> selon Kaltenborn (translation).</li>
<li>Amélioration du glissement par <b>traction (compression) + mobilisation-glissement</b>, selon la <b>règle de concavité-convexité</b>.</li>
<li>Rythme : mobilisation de <b>5 à 7 s toutes les 10 s</b>.</li>
<li>${ld} : récupérer le glide est une priorité car c'est lui qui est essentiellement pourvoyeur de problèmes ; on commence par le roulement et, s'il reste un déficit en fin d'amplitude, on travaille le glide. Si ce qui est logique ne marche pas, on essaie l'inverse (ex. la décoaptation ne marche pas → coaptation).</li></ul>`},
  { id: "tm-ch-trigger", zone: "tm", titre: "Agir sur un trigger point (« EXAM »)", src: ["tmc-trigger"], html: `
<p>${ld} signale cette question comme « <b>EXAM, en connaissant les modalités pratiques</b> » :</p>
<ul><li><b>Pression statique</b> : règle des <b>7 secondes × 3</b>.</li>
<li><b>Pression glissée</b>.</li>
<li><b>Ponçage</b> : petite amplitude, pression moyenne, <b>circumductions lentes</b>, pendant une <b>trentaine de secondes</b> ou jusqu'à ce que ce soit supportable.</li>
<li><b>Étirement</b> : plus compliqué, les patients aiment moins.</li>
<li><b>Techniques d'inhibition / d'enfermement</b> : travailler avec la respiration sur les <b>phases expiratoires</b>, avec une <b>apnée</b>, sur <b>3 cycles</b>. Quand le muscle est rapproché, il « pulse » moins fort donc envoie moins d'informations au cerveau.</li></ul>
<p>La localisation des triggers du piriforme et du carré des lombes est vue dans la zone Sacro-iliaque.</p>`},
  { id: "tm-ch-controle", zone: "tm", titre: "Le contrôle moteur et le Stabilizer®", src: ["si-p107", "si-p108", "si-p109", "si-p110", "si-p111", "si-p112", "si-p113", "tmc-cm"], html: `
<ul><li>Contrôle moteur = <b>reprogrammation neuro-musculaire</b>, <b>pas de renforcement musculaire</b> (${ld}).</li>
<li><b>Stabilizer®</b> : coussinet gonflable utilisé comme <b>bio-feedback</b> (${ls(107)}).</li></ul>
<h3>Valeurs (${ls(107)}, ${ls(108)})</h3>
<ul><li><b>En DD</b> : coussin sous les lombaires gonflé à <b>40 mmHg</b> ; le patient « rentre le ventre » et provoque une <b>augmentation de 2 à 4 mmHg</b>. Rééduquer si impossible.</li>
<li><b>En DV</b> (${ls(108)}) : gonflé à <b>70 mmHg</b> ; transverse OK si la pression descend à <b>64 à 60 mmHg</b> ; exercice <b>10 × 10 s en respirant normalement</b>.</li>
<li>${ld} : DV 70 mmHg (gap de 10 mmHg minimum) ; DD 40 mmHg (gap de 6-7 mmHg). ⚠️ voir remarques.</li></ul>
<h3>Utilisations (${ld})</h3>
<ul><li>Pendant l'<b>ASLR</b> et le <b>pelvic belt test</b> : voir si le patient creuse ou enfonce son dos ; toute variation de pression signale un <b>défaut de contrôle</b>.</li>
<li>Travail du <b>transverse</b> ; utile chez les patients <b>chroniques</b> ; une fois gonflé, exercices de tout genre en gardant la bonne pression (${ls(110)}–${ls(112)} : exercices assis, quadrupédie).</li>
<li>${ls(109)} : étude citée (core stability vs bio-feedback par Stabilizer) : après 4 semaines, le groupe <b>Stabilizer</b> s'améliore davantage (EVA et Oswestry).</li></ul>
<h3>Rééducation cervicale (${ls(113)})</h3>
<ul><li>Tenir <b>10 s à chaque niveau de pression</b> à partir de <b>20 → 30 mmHg</b>.</li>
<li>${ld} : renforcer les muscles profonds (céphalées de tension, soucis cervicaux), <b>sans douleur</b> ; appareil gonflé, on demande de serrer pour rester 10 s dans chaque couleur (rouge, vert, bleu, gris) ; important pour reprogrammer les <b>sous-occipitaux</b>.</li></ul>`},
  { id: "tm-ch-mulligan", zone: "tm", titre: "Auto-mobilisations (concept de Mulligan) et principes de rééducation active", src: ["tmc-h-tech"], html: `
<ul><li>Concept de <b>Mulligan</b> : « le patient doit s'<b>auto-mobiliser avec un mouvement</b> » ; on combine un glide (élastique) et un mouvement actif (${ld}).</li>
<li>Gain de flexion de hanche (glide postérieur) : élastique accroché à une porte, placé au pli de l'aine et tirant vers l'arrière ; pied sur une chaise, le patient avance le bassin. Variante en DD : élastique à l'aine tirant vers les pieds, hanche à 90°, le patient majore la flexion. Autre : jambe posée sur une table (flexion + RI).</li>
<li>Gain d'extension (glide antérieur) : face à la porte, élastique sous le pli fessier tirant vers l'avant (placé vers le haut), extension active ; modifications : glisser le pied au sol, pencher le tronc en arrière.</li>
<li>Toute contraction musculaire crée de la <b>coaptation</b> → il est plus difficile de gagner en amplitude ; une mobilisation doit rester peu contraignante musculairement.</li>
<li>Pas de renforcement dans un mouvement douloureux : <b>la douleur est un disjoncteur</b> (inhibition).</li></ul>`}
  );

  // =====================================================================
  // FICHE (concept)
  // =====================================================================
  add("pathos",
  { id: "tm-p-dysfonction", zone: "tm", titre: "La « dysfonction » articulaire en TM (concept)", court: "Manque de mobilité dans le sens de la correction, entretenu par muscles et ligaments ; terminologie conventionnelle.", src: ["si-p4", "si-p33", "si-p34", "hanche-p88"],
    resume: ["La TM « réharmonise » toute dysfonction du système neuro-musculo-squelettique.",
      "Terminologie <b>conventionnelle</b> : « iliaque postérieur » ≠ subluxation.",
      "La dysfonction n'aime pas aller dans le sens de la correction ; ce sont les <b>muscles et ligaments</b> (réaction neuro-végétative) qui entretiennent l'hypomobilité.",
      "Tests significatifs seulement en <b>cluster</b>."],
    sections: [
      { titre: "Définition", html: `<p>La seule certitude : il semble difficile d'étirer, dans le sens de la correction, tous les tissus voisins de l'articulation. La dysfonction articulaire n'aime pas aller dans la correction → <b>manque de mobilité dans le sens de la correction</b> (${ls(33)}).</p>` },
      { titre: "Origine", html: `<p>Ce ne sont pas les deux os qui génèrent l'hypomobilité, ce sont les <b>muscles et ligaments</b> = <b>réaction neuro-végétative</b> (${ls(33)}). On étudie des <b>modèles théoriques</b> (biomécanique simplifiée) ; la réalité est plus complexe (${ls(34)}).</p>` },
      { titre: "Diagnostic", html: `<p>Les tests ne sont significatifs que si on peut les <b>associer et les corréler</b> entre eux = <b>CLUSTER</b> ; isolés, ils perdent leur fiabilité (${ls(34)}).</p>` },
      { titre: "Hanche", html: `<p>À la hanche, les dysfonctions font référence à la position de la tête « logée » dans le mouvement de roulement → signe de défauts des <b>glides opposés</b> ; réharmonisation par reprogrammation glissement + roulement (${lh(88)}).</p>` },
      { titre: "Traitement", html: `<p>Techniques directes (manipulations, <b>interdites aux étudiants</b> en thrust/HVBA) ou indirectes (myotensives de Mitchell), mobilisations de Kaltenborn ; puis contrôle moteur.</p>` }]
  });

  // =====================================================================
  // TECHNIQUES
  // =====================================================================
  add("techniques",
  { id: "tm-t-mitchell", zone: "tm", titre: "Technique myotensive de Mitchell (Muscle Energy)", cat: "Technique musculaire", pathos: ["tm-p-dysfonction", "si-p-ilant", "si-p-ilpost"], src: ["si-p5", "si-p6", "si-p97", "tmc-avant"], html: `
<p><b>Principe</b> : contraction <b>isométrique du muscle fixateur</b> de la dysfonction puis relâchement → gain d'une nouvelle barrière motrice, de BM en BM jusqu'à la BMF/BMR (${ls(5)}).</p>
<p><b>Exécution</b> : se placer dans la barrière <b>sans la forcer</b> ; avec la respiration, gagner une BM à chaque expiration et la maintenir à l'inspiration ; ou en CR. Répéter plusieurs fois.</p>
<p><b>Paramètres (${ld})</b> : CR = 5 s de contraction isométrique à 20-30 % de la 1RM, 5 s d'attente, puis gain ; pour l'iliaque antérieur, 3 contractions de 3 s / 3 s de relâchement (${ls(98)}).</p>
<p><b>Indications</b> : normaliser une dysfonction, renforcer un muscle faible, relâcher un muscle contracturé, décongestionner / œdème local ; personnes à risque (femme enceinte, ostéoporose) ; technique idéale pour les étudiants, technique préparatoire (${ls(97)}).</p>
<p><b>Mécanismes</b> : inhibition réciproque + boucle gamma (${ls(6)}).</p>`},
  { id: "tm-t-kaltenborn", zone: "tm", titre: "Mobilisation de Kaltenborn (traction / glissement, grades I-II-III)", cat: "Mobilisation", pathos: ["tm-p-dysfonction"], src: ["hanche-p15", "hanche-p16", "hanche-p30", "tmc-h-mobi"], html: `
<p><b>Principe</b> : fixer un élément, mobiliser l'autre en traction (décoaptation), glissement (translation) ou compression (coaptation) ; restaurer le <b>glissement</b>, responsable des restrictions (${lh(30)}).</p>
<p><b>Paramètres</b> : oscillations rythmées 2-3 Hz pendant 1-2 min (${lh(15)}) ; rythme 5-7 s toutes les 10 s (${lh(30)}).</p>
<p><b>Grades</b> (${lh(16)}) : I = annulation des forces de compression (antalgique) ; II = tension des tissus péri-articulaires (trophique, BM1-BM2) ; III = étirement (gain d'amplitude, jusqu'à la BMR).</p>
<p><b>Buts</b> : antalgie (fibres de gros calibre), trophicité, assouplissement capsulo-ligamentaire sans traumatiser le cartilage.</p>
<p><b>Règle</b> : surface mobile convexe → glissement opposé au mouvement angulaire ; concave → même sens.</p>`},
  { id: "tm-t-cr", zone: "tm", titre: "Contracté-relâché (CR) pour gagner une barrière motrice", cat: "Technique musculaire", pathos: ["tm-p-dysfonction"], src: ["si-p5", "si-p97", "tmc-avant"], html: `
<p><b>Principe</b> : se placer à la barrière, demander une contraction isométrique, relâcher, puis gagner une nouvelle barrière (≈ Mitchell) (${ls(5)}).</p>
<p><b>Paramètres (${ld})</b> : 5 s de contraction à 20-30 % de la 1RM, 5 s d'attente, gain. Utilisable en même temps que la technique respiratoire (${ls(97)}).</p>
<p><b>Exemples du cours</b> : variante en CR des techniques iliaque antérieur/postérieur ; CR des extenseurs de hanche pour gagner la flexion ; contraction des adducteurs pour gagner l'abduction ; rotation latérale « technique CR ».</p>`},
  { id: "tm-t-trigger", zone: "tm", titre: "Traitement d'un trigger point (pression statique, glissée, ponçage…)", cat: "Technique musculaire", pathos: [], src: ["tmc-trigger"], html: `
<ul><li><b>Pression statique</b> : 7 s × 3.</li><li><b>Pression glissée</b>.</li><li><b>Ponçage</b> : petite amplitude, pression moyenne, circumductions lentes ~30 s ou jusqu'à ce que ce soit supportable.</li><li><b>Étirement</b> (moins apprécié).</li><li><b>Inhibition / enfermement</b> : respiration, phases expiratoires avec apnée, 3 cycles ; muscle rapproché → moins d'informations au cerveau.</li></ul>
<p>Source : ${ld} (« EXAM »). Triggers du piriforme et du carré des lombes : voir zone SI. Un déficit de RI de hanche peut venir du piriforme → trigger (annales).</p>`},
  { id: "tm-t-stabilizer", zone: "tm", titre: "Contrôle moteur au Stabilizer® (transverse, lombaire, cervical)", cat: "Contrôle moteur", pathos: ["si-p-instab-sij", "si-p-instab-lomb", "si-p-instab-sp"], src: ["si-p107", "si-p108", "si-p113", "tmc-cm"], html: `
<p><b>Position / réglage</b> : DD, coussin sous les lombaires à <b>40 mmHg</b>, rentrer le ventre → +2 à 4 mmHg (${ls(107)}) ; DV : <b>70 mmHg</b>, transverse OK = 64 à 60 mmHg, <b>10 × 10 s</b> en respirant normalement (${ls(108)}).</p>
<p><b>Utilisation</b> : bio-feedback ; contrôler l'ASLR / pelvic belt test (variation de pression = défaut de contrôle) ; exercices variés en gardant la pression ; patients chroniques.</p>
<p><b>Cervical</b> : tenir 10 s à chaque niveau à partir de 20 → 30 mmHg (${ls(113)}) ; reprogrammer les sous-occipitaux, sans douleur.</p>
<p><b>Indication</b> : instabilités (SIJ, symphyse, lombaire) : « trt particulier avec ceinture et surtout contrôle moteur » (${ls(92)}).</p>`}
  );
  O.src["si-p92"] = O.src["si-p92"] || { t: "TM Sacro-iliaque (diapos Papalia 24-25) – p. 92", doc: S, p: 92 };

  // =====================================================================
  // QCM
  // =====================================================================
  let n = 0;
  const Q = (patho, tech, chap, src, q, a, d, expl) => add("qcm", { id: "tm-" + (++n), zone: "tm", patho, tech, chap, q, a, d, expl, src });
  const I = "tm-ch-intro", M = "tm-ch-mitchell", MO = "tm-ch-mobilisation", K = "tm-ch-kaltenborn", TR = "tm-ch-trigger", CM = "tm-ch-controle", MU = "tm-ch-mulligan";
  Q("", "", I, "si-p4", "Selon le cours de M. Papalia, la thérapie manuelle est…", ["Une spécialisation de la kinésithérapie qui « réharmonise » toute dysfonction du système neuro-musculo-squelettique"], ["Une technique réservée aux médecins", "Une méthode de renforcement musculaire", "Une technique d'électrothérapie"], "Diapo SI p. 4 : spécialisation de la kiné ; réharmoniser toute dysfonction NMS.");
  Q("", "", I, "si-p4", "Quelles techniques de TM sont formellement interdites aux étudiants ?", ["Les manipulations de type THRUST", "Les manipulations HVBA"], ["Les techniques myotensives de Mitchell", "Les mobilisations de Kaltenborn grade I", "Les tests de provocation de la douleur"], "Diapo SI p. 4 : thrust / HVBA interdits aux étudiants, quelle que soit la région.");
  Q("", "", I, "si-p4", "Les techniques directes de TM sont…", ["Les manipulations, non sans risque"], ["Les techniques myotensives", "Les techniques de contrôle moteur", "Les étirements passifs"], "Directes = manipulations ; indirectes = myotensives, plus douces.");
  Q("", "", I, "si-p4", "Chez qui les manipulations sont-elles surtout interdites ?", ["En phase aiguë", "Chez une personne cancéreuse", "Chez une personne ostéoporotique", "En cas de fracture"], ["Chez tout sportif de plus de 30 ans", "Chez un patient lombalgique chronique sans facteur de risque"], "Diapo SI p. 4.");
  Q("", "", I, "si-p4", "Quels patients demandent une attention particulière (sans être une interdiction listée) ?", ["Diabétiques", "Cortico-dépendants", "Femmes enceintes", "Enfants"], ["Patients ostéoporotiques", "Patients cancéreux"], "Ostéoporose et cancer sont dans la population à risque où les manipulations sont interdites ; diabète, corticoïdes, grossesse, enfants = attention particulière.");
  Q("", "", I, "si-p2", "Quelles notions l'étudiant doit-il maîtriser avant le cours de TM de la SI ?", ["L'anatomie de la SIJ (1re année)", "La biomécanique de la sacro-iliaque (2e année)"], ["La pharmacologie des AINS", "L'imagerie par IRM du bassin"], "Diapo SI p. 2 : pré-requis, interrogeables à l'examen.");
  Q("", "tm-t-mitchell", M, "si-p5", "Sur quoi repose la technique de Mitchell pour corriger une dysfonction ?", ["La contraction isométrique du muscle fixateur de la dysfonction suivie de son relâchement"], ["Une impulsion rapide de faible amplitude (thrust)", "Une contraction concentrique maximale répétée", "Un étirement passif maintenu 2 minutes"], "Diapo SI p. 5 : isométrique puis relâchement pour gagner une nouvelle BM.");
  Q("", "tm-t-mitchell", M, "si-p5", "Dans la technique de Mitchell, la barrière motrice doit être…", ["Atteinte directement sans jamais la forcer"], ["Forcée par une impulsion", "Dépassée de 10° à chaque répétition", "Évitée : on travaille loin de la barrière"], "Le positionnement dans la barrière sans la forcer conditionne l'efficacité.");
  Q("", "tm-t-mitchell", M, "si-p5", "Que permet la technique de Mitchell ?", ["Normaliser une dysfonction articulaire", "Renforcer un muscle faible", "Relâcher un muscle contracturé ou spasmé", "Faire régresser un œdème local"], ["Consolider une fracture", "Réduire une luxation"], "Diapo SI p. 5.");
  Q("", "tm-t-mitchell", M, "si-p6", "Quels mécanismes réflexes utilise la Muscle Energy de Mitchell ?", ["L'inhibition réciproque du muscle antagoniste", "Le système annulo-spiralé efférent de la boucle gamma"], ["Le réflexe myotatique inversé uniquement", "Le réflexe nociceptif de flexion", "La sommation temporelle des motoneurones alpha"], "Diapo SI p. 6.");
  Q("", "tm-t-mitchell", M, "si-p6", "Quelles sont les conséquences de la Muscle Energy de Mitchell sur les tissus ?", ["Augmentation de la viscoélasticité", "Diminution du tonus musculaire", "Inhibition des spasmes et contractures"], ["Augmentation du tonus musculaire", "Diminution de la viscoélasticité"], "Diapo SI p. 6.");
  Q("", "tm-t-mitchell", M, "si-p97", "Chez qui la technique myotensive est-elle surtout utilisée selon le cours ?", ["Les personnes à risque (femme enceinte, ostéoporose)"], ["Les sportifs de haut niveau uniquement", "Les patients en phase aiguë de fracture", "Les patients cancéreux en phase terminale exclusivement"], "Diapo SI p. 97 ; idéale pour les étudiants et comme technique préparatoire.");
  Q("", "tm-t-mitchell", M, "si-p97", "Comment s'appelle la barrière que l'on cherche à atteindre au bout des barrières motrices successives ?", ["La BMF (barrière motrice finale)"], ["La BMI (barrière motrice initiale)", "Le point mort", "La zone neutre"], "Diapo SI p. 97 : BMs successives jusqu'à la BMF (= BM restrictive).");
  Q("", "tm-t-cr", M, "tmc-avant", "Selon la synthèse TM complète, quels sont les paramètres du CR associé à la technique myotensive ?", ["5 s de contraction isométrique à 20-30 % de la 1RM, 5 s d'attente, puis on gagne"], ["30 s de contraction maximale puis étirement", "1 s de contraction à 100 % de la 1RM", "10 répétitions concentriques rapides"], "TM complète, iliaque antérieur.");
  Q("", "tm-t-cr", M, "si-p5", "Le contracté-relâché (CR) est-il une manipulation ?", ["Non, c'est une technique non manipulatrice (≈ Mitchell)"], ["Oui, c'est un thrust", "Oui, une HVBA"], "Diapo SI p. 5 : « il n'existe donc aucune manipulation dans cette technique ».");
  Q("", "tm-t-kaltenborn", MO, "hanche-p10", "Comment le cours définit-il une mobilisation ?", ["Moyen thérapeutique passif destiné à améliorer la mobilité des tissus mous et/ou d'une articulation"], ["Contraction active contre résistance", "Impulsion rapide en fin d'amplitude", "Technique d'électrostimulation"], "Diapo hanche p. 10.");
  Q("", "tm-t-kaltenborn", MO, "hanche-p10", "Que permettent les mobilisations spécifiques de Kaltenborn / Maitland ?", ["Lutter contre les restrictions de mobilité", "Augmenter les amplitudes articulaires", "Diminuer les douleurs", "Retarder les évolutions dégénératives"], ["Augmenter la masse musculaire", "Consolider un cal osseux"], "Diapo hanche p. 10.");
  Q("", "", MO, "hanche-p12", "Qu'est-ce qu'un mouvement accessoire ?", ["Un mouvement de petite amplitude que le sujet ne peut pas effectuer volontairement mais qui peut être induit par le thérapeute"], ["Un mouvement volontaire de grande amplitude", "Un mouvement réalisé par un muscle accessoire", "Une compensation lombaire"], "Diapo hanche p. 12.");
  Q("", "", MO, "hanche-p12", "Par quoi débute généralement une séance de mobilisation ?", ["Par les mouvements accessoires"], ["Par un étirement maximal", "Par une manipulation", "Par le renforcement contre résistance"], "Diapo hanche p. 12 ; et la traction débute généralement la séance (p. 14).");
  Q("", "tm-t-kaltenborn", MO, "hanche-p13", "La traction (décoaptation) se fait…", ["Dans l'axe de l'élément mobile"], ["Dans l'axe de l'élément fixe", "Perpendiculairement à l'élément mobile", "En rotation"], "Diapo hanche p. 13 ; la compression se fait dans l'axe de l'élément fixe.");
  Q("", "tm-t-kaltenborn", MO, "hanche-p13", "Le glissement (translation) se fait…", ["Dans un plan perpendiculaire à l'axe de l'élément mobile"], ["Dans l'axe de l'élément mobile", "Dans l'axe de l'élément fixe", "Toujours vers caudal"], "Diapo hanche p. 13.");
  Q("", "tm-t-kaltenborn", MO, "hanche-p13", "La compression (coaptation) se fait…", ["Dans l'axe de l'élément fixe"], ["Dans l'axe de l'élément mobile", "Perpendiculairement à l'élément mobile", "En circumduction"], "Diapo hanche p. 13.");
  Q("", "tm-t-kaltenborn", K, "hanche-p15", "Quelle est la fréquence des oscillations de Kaltenborn ?", ["2 à 3 cycles par seconde (2 à 3 Hz)"], ["10 Hz", "0,1 Hz", "50 Hz"], "Diapo hanche p. 15 : 2-3 Hz pendant 1 à 2 min.");
  Q("", "tm-t-kaltenborn", K, "hanche-p15", "Combien de temps dure une série d'oscillations selon Kaltenborn ?", ["1 à 2 minutes"], ["5 secondes", "10 minutes", "30 minutes"], "Diapo hanche p. 15.");
  Q("", "tm-t-kaltenborn", K, "hanche-p15", "Quels sont les 3 buts du mouvement oscillatoire de Kaltenborn ?", ["Diminuer la douleur par sollicitation des fibres de gros calibre", "Stimuler la trophicité par alternance pression-dépression", "Assouplir capsule et ligaments sans traumatiser le cartilage"], ["Renforcer les muscles stabilisateurs", "Provoquer une cavitation articulaire"], "Diapo hanche p. 15.");
  Q("", "tm-t-kaltenborn", K, "hanche-p16", "Le grade I de Kaltenborn correspond à…", ["L'annulation des forces de compression"], ["La tension des tissus péri-articulaires", "L'étirement des tissus péri-articulaires", "La manipulation"], "Diapo hanche p. 16 : relâcher (I), tendre (II), étirer (III).");
  Q("", "tm-t-kaltenborn", K, "hanche-p16", "Le grade II de Kaltenborn correspond à…", ["La tension des tissus péri-articulaires"], ["L'annulation des forces de compression", "L'étirement des tissus péri-articulaires", "Une impulsion"], "Diapo hanche p. 16.");
  Q("", "tm-t-kaltenborn", K, "hanche-p16", "Le grade III de Kaltenborn correspond à…", ["L'étirement des tissus péri-articulaires (gain d'amplitude)"], ["L'annulation des forces de compression", "La tension simple des tissus", "Un repos articulaire"], "Diapo hanche p. 16 ; TM complète : gagner de l'amplitude.");
  Q("", "tm-t-kaltenborn", K, "tmc-h-mobi", "Selon la synthèse TM complète, quel est le but principal du grade I ?", ["Antalgique"], ["Gagner de l'amplitude", "Renforcer", "Étirer la capsule"], "TM complète : grade I = antalgique (patients douloureux, irritables, post-op).");
  Q("", "tm-t-kaltenborn", K, "tmc-h-mobi", "Selon la synthèse TM complète, quel est le but principal du grade II ?", ["Trophique (anabolique, circulatoire, nutritif)"], ["Antalgique uniquement", "Gain d'amplitude maximal", "Manipulatif"], "TM complète : entre BM1 et BM2, plus grande amplitude, ~1 Hz, la synovie est brassée.");
  Q("", "", K, "hanche-p19", "Le centre du mouvement angulaire correspond…", ["Au centre de la courbe convexe"], ["Au centre de la courbe concave", "Au point de contact articulaire", "À l'insertion du muscle moteur"], "Diapo hanche p. 19.");
  Q("", "", K, "hanche-p19", "Le sens du roulement est…", ["Le même que le sens du mouvement angulaire"], ["Toujours opposé au mouvement angulaire", "Indépendant du mouvement angulaire", "Toujours vers caudal"], "Diapo hanche p. 19.");
  Q("", "", K, "hanche-p20", "Élément mobile concave sur élément fixe convexe : le glissement se fait…", ["Dans le même sens que le mouvement angulaire"], ["En sens opposé au mouvement angulaire", "Perpendiculairement au roulement", "Il n'y a pas de glissement"], "Diapo hanche p. 20 (ex. tibio-fémorale en CCO).");
  Q("", "", K, "hanche-p21", "Élément mobile convexe sur élément fixe concave : le glissement se fait…", ["En sens opposé au mouvement angulaire"], ["Dans le même sens que le mouvement angulaire", "Toujours vers le haut", "Il n'y a pas de glissement"], "Diapo hanche p. 21 (gléno-humérale, coxo-fémorale).");
  Q("", "", K, "hanche-p24", "Lors de l'abduction de la coxo-fémorale (convexe mobile), roulement et glissement se font…", ["Roulement vers le haut, glissement vers le bas"], ["Roulement vers le bas, glissement vers le haut", "Roulement et glissement vers le haut", "Roulement et glissement vers le bas"], "Diapo hanche p. 24.");
  Q("", "", K, "hanche-p23", "Lors de la flexion du genou en CCO (tibia concave mobile), le glissement se fait…", ["Vers l'arrière, comme le mouvement angulaire"], ["Vers l'avant", "Vers le haut", "Il n'y a pas de glissement"], "Diapo hanche p. 23.");
  Q("", "", K, "hanche-p18", "Qu'est-ce qu'un glissement pur ?", ["Le seul mouvement possible entre deux surfaces congruentes (roue qui patine)"], ["Une roue qui roule sans glisser", "Une rotation autour de l'axe longitudinal", "Un mouvement angulaire actif"], "Diapo hanche p. 18.");
  Q("", "tm-t-kaltenborn", K, "hanche-p30", "Selon Kaltenborn, quel est le responsable d'une restriction de mobilité ?", ["Un déficit du glissement (translation)"], ["Un déficit du roulement uniquement", "Une faiblesse musculaire", "Une rétraction cutanée"], "Diapo hanche p. 30.");
  Q("", "tm-t-kaltenborn", K, "hanche-p30", "Quel rythme de mobilisation propose le cours en application pratique ?", ["5 à 7 secondes toutes les 10 secondes"], ["1 seconde toutes les minutes", "30 secondes toutes les 30 secondes", "En continu pendant 10 minutes"], "Diapo hanche p. 30.");
  Q("", "tm-t-trigger", TR, "tmc-trigger", "Quelle règle de pression statique sur un trigger point est donnée ?", ["7 secondes × 3"], ["30 secondes × 1", "2 minutes en continu", "1 seconde × 10"], "TM complète : « Comment agir sur un trigger ? EXAM ».");
  Q("", "tm-t-trigger", TR, "tmc-trigger", "Comment réalise-t-on le « ponçage » d'un trigger ?", ["Petite amplitude, pression moyenne, circumductions lentes ~30 s ou jusqu'à ce que ce soit supportable"], ["Grande amplitude et pression maximale pendant 5 min", "Impulsion rapide unique", "Étirement maximal maintenu 2 min"], "TM complète.");
  Q("", "tm-t-trigger", TR, "tmc-trigger", "Comment fonctionne la technique d'inhibition / d'enfermement d'un trigger ?", ["Avec la respiration, sur les phases expiratoires avec apnée, 3 cycles"], ["Par une contraction concentrique maximale", "Par du froid uniquement", "Par une manipulation en thrust"], "TM complète : muscle rapproché → moins d'informations au cerveau.");
  Q("", "tm-t-trigger", TR, "tmc-trigger", "Quelles techniques sont citées pour agir sur un trigger ?", ["Pression statique", "Pression glissée", "Ponçage", "Étirement"], ["Thrust", "Électrothérapie excito-motrice"], "TM complète.");
  Q("", "tm-t-stabilizer", CM, "si-p107", "En DD, à combien gonfle-t-on le Stabilizer® sous les lombaires ?", ["40 mmHg"], ["70 mmHg", "20 mmHg", "100 mmHg"], "Diapo SI p. 107.");
  Q("", "tm-t-stabilizer", CM, "si-p107", "En DD, quelle variation de pression doit provoquer le patient en « rentrant le ventre » ?", ["Une augmentation de 2 à 4 mmHg"], ["Une diminution de 30 mmHg", "Aucune variation", "Une augmentation de 40 mmHg"], "Diapo SI p. 107 (⚠️ TM complète donne d'autres chiffres : voir remarques).");
  Q("", "tm-t-stabilizer", CM, "si-p108", "En DV, quelles sont les valeurs du Stabilizer® indiquées ?", ["Gonflé à 70 mmHg ; transverse OK si 64 à 60 mmHg"], ["Gonflé à 40 mmHg ; transverse OK si 44 mmHg", "Gonflé à 20 mmHg ; transverse OK si 30 mmHg", "Gonflé à 100 mmHg ; transverse OK si 120 mmHg"], "Diapo SI p. 108.");
  Q("", "tm-t-stabilizer", CM, "si-p108", "Quel dosage d'exercice au Stabilizer® en DV est proposé ?", ["10 × 10 s en respirant normalement"], ["3 × 1 min en apnée", "1 × 5 min", "20 × 2 s"], "Diapo SI p. 108.");
  Q("", "tm-t-stabilizer", CM, "si-p113", "Rééducation cervicale au Stabilizer® : quelle consigne ?", ["Tenir 10 s à chaque niveau de pression à partir de 20 → 30 mmHg"], ["Gonfler à 70 mmHg et tenir 1 min", "Tenir 2 s à 100 mmHg", "Gonfler à 40 mmHg et faire des flexions rapides"], "Diapo SI p. 113.");
  Q("", "tm-t-stabilizer", CM, "tmc-cm", "Le contrôle moteur est défini dans la synthèse comme…", ["Une reprogrammation neuro-musculaire, pas un renforcement musculaire"], ["Un renforcement en force maximale", "Une technique de manipulation", "Un étirement global"], "TM complète, « Le contrôle moteur ».");
  Q("", "tm-t-stabilizer", CM, "tmc-cm", "À quoi sert le Stabilizer® pendant l'ASLR ?", ["Voir si le patient creuse ou enfonce son dos : toute variation de pression signale un défaut de contrôle"], ["Mesurer la force du quadriceps", "Mesurer l'amplitude de flexion de hanche", "Comprimer les sacro-iliaques"], "TM complète.");
  Q("", "", MU, "tmc-h-tech", "Que dit le concept de Mulligan cité dans le cours ?", ["Le patient doit s'auto-mobiliser avec un mouvement"], ["Le patient doit rester au repos strict", "Le thérapeute seul mobilise, sans participation", "Il faut toujours manipuler en thrust"], "TM complète, hanche.");
  Q("", "", MU, "tmc-h-tech", "Pourquoi éviter trop de contrainte musculaire lors d'une auto-mobilisation ?", ["Toute contraction musculaire crée de la coaptation, ce qui rend le gain d'amplitude plus difficile"], ["Parce que la contraction provoque toujours une luxation", "Parce que le muscle n'a aucun effet sur l'articulation", "Parce que cela augmente le glissement"], "TM complète, exercices d'extension.");
  Q("", "", MU, "tmc-h-tech", "Pourquoi ne pas renforcer un patient dans un mouvement douloureux ?", ["La douleur est un disjoncteur : elle inhibe la contraction"], ["Parce que la douleur augmente la force", "Parce que le renforcement est interdit en TM", "Parce que la douleur disparaît toujours seule"], "TM complète, hanche (coxarthrose).");
  Q("tm-p-dysfonction", "", "", "si-p33", "Que signifie « iliaque postérieur » dans la terminologie du cours ?", ["Un manque de mobilité dans le sens de la correction (antérieur), terminologie conventionnelle"], ["Une subluxation postérieure de l'os iliaque", "Une fracture de l'aile iliaque", "Une luxation sacro-iliaque"], "Diapo SI p. 33 : iliaque postérieur ≠ sub- ou luxation.");
  Q("tm-p-dysfonction", "", "", "si-p33", "Qu'est-ce qui génère l'hypomobilité d'une dysfonction articulaire selon le cours ?", ["Les muscles et ligaments (réaction neuro-végétative)"], ["Les deux os de l'articulation", "Le cartilage uniquement", "La peau"], "Diapo SI p. 33.");
  Q("tm-p-dysfonction", "", "", "si-p34", "Quand les tests de TM sont-ils significatifs ?", ["Quand on peut les associer et les corréler entre eux (cluster)"], ["Toujours, même isolés", "Uniquement s'ils sont douloureux", "Uniquement en imagerie"], "Diapo SI p. 34.");

  // =====================================================================
  // REMARQUES
  // =====================================================================
  add("remarques",
  { g: "Papalia – contradictions entre supports", t: "Stabilizer® : chiffres différents selon le support", s: "si-p107", txt: "Diapos (p. 107-108) : en DD 40 mmHg et le patient provoque une AUGMENTATION de 2 à 4 mmHg ; en DV 70 mmHg, transverse OK à 64-60 mmHg, 10 × 10 s. Synthèse TM complète : DV 70 mmHg avec un « gap de 10 mmHg mini », DD 40 mmHg avec un « gap de 6-7 mmHg », et plus loin « il faut 10 mmHg de différence, il faut qu'apparaisse 60 mmHg ». Les chiffres de la diapo sont repris dans l'appli ; vérifie avec M. Papalia." },
  { g: "Papalia – contradictions entre supports", t: "Paramètres du CR / des contractions", s: "tmc-avant", txt: "Synthèse TM complète : CR = 5 s de contraction isométrique à 20-30 % de la 1RM, 5 s d'attente. Diapo SI p. 98 (iliaque antérieur) : 3 contractions de 3 s suivies de 3 s de relaxation (la synthèse y ajoute « 20 à 30 % de la 1RM »). Les deux sont cités ; ils correspondent à deux usages différents (CR générique / technique myotensive de l'iliaque antérieur)." },
  { g: "Papalia – informations manquantes", t: "Diapos non exhaustives", s: "si-p2", txt: "La diapo SI p. 2 précise : « Cette présentation de diapositives n'est pas la partie exhaustive du cours. D'autres aspects et points importants sont susceptibles d'être abordés en classe. » Ce qui a été dit oralement n'est connu ici que par la synthèse d'étudiant (TM complète), moins fiable." }
  );
})();
