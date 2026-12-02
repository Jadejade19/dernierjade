"use strict";
// Section « Kiné ortho » — zone RACHIS CERVICAL (cerv). Sources : Cervicalgie (0c7830efcc), Radiculalgies cervicales (3893deb961),
// Synthèse Desmet (528d581a5d, parties cervicales), Questions exam (0933ee895a, questions cervicales).
(function () {
  const O = window.ORTHO = window.ORTHO || { zones: [], src: {}, chapitres: [], pathos: [], qcm: [], questions: [], cas: [], remarques: [] };
  const add = (k, ...L) => O[k].push(...L);
  const C = "0c7830efcc", R = "3893deb961", SY = "528d581a5d", QE = "0933ee895a";

  // ---------- Sources : une clé par diapo ----------
  for (let p = 1; p <= 32; p++) O.src["cerv-c" + p] = { t: "Cours Cervicalgie (Desmet 24-25) – diapo " + p, doc: C, p };
  for (let p = 1; p <= 37; p++) O.src["cerv-r" + p] = { t: "Cours Radiculalgies cervicales (Desmet 24-25) – diapo " + p, doc: R, p };
  O.src["cerv-syn"] = { t: "Synthèse de kiné orthopédique Desmet – parties « La cervicalgie » et « Radiculopathie cervicale »", doc: SY };
  O.src["cerv-qe"] = { t: "Questions exam.docx – questions cervicales (réponses d'étudiants)", doc: QE };

  const lc = p => `<a href="#/ortho/doc/${C}/${p}">diapo p. ${p}</a>`;
  const lr = p => `<a href="#/ortho/doc/${R}/${p}">diapo p. ${p}</a>`;
  const rg = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const sc = (a, b) => rg(a, b).map(p => "cerv-c" + p);
  const sr = (a, b) => rg(a, b).map(p => "cerv-r" + p);

  // =====================================================================
  // CHAPITRES DE COURS (ordre du cours)
  // =====================================================================
  add("chapitres",
  { id: "cerv-ch-intro", zone: "cerv", titre: "Cervicalgie (1) – Introduction, rappel anatomique, épidémiologie", src: sc(1, 5).concat("cerv-syn"), html: `
<p>Cours « La cervicalgie », Kiné orthopédique 4.9, C. De Smet (ostéopathe D.O.), 2024-25 (${lc(1)}). Conseil de la prof : <b>revoir la neuro-anatomie périphérique</b>.</p>
<h3>Introduction (${lc(2)})</h3>
<ul>
<li><b>Fonctions principales du rachis cervical</b> : orientation de la tête dans l'espace pour <b>orienter la vision</b> ; <b>support de la tête</b>.</li>
<li>C'est la <b>région du rachis la plus mobile</b> → donc la plus vulnérable en termes de pathologies (arthrose…).</li>
<li>Tableaux cliniques <b>superposables aux lombalgies</b> (symptômes comparables) ; prises en charge comparables dans bien des cas.</li>
<li><b>NCB (névralgie cervico-brachiale)</b> : D+ radiculaires dans le MS, associée ou non à une D+ cervicale, un déficit moteur et/ou sensitif, une diminution des ROT. C'est une douleur qui suit le trajet d'un nerf, des cervicales jusqu'au bras.</li>
<li>Note de cours sur le traitement : travailler le schéma corporel (SC), agir sur la D+ avec de l'actif, lever les contractures musculaires.</li>
</ul>
<h3>Cervicalgies communes, NCB et cervicalgies symptomatiques (${lc(3)})</h3>
<ul>
<li>Distinction entre cervicalgies <b>« communes » ou « non spécifiques »</b> et <b>NCB</b>, causées par une <b>cervicarthrose</b> ou une <b>hernie discale</b> (plus rare).</li>
<li>Cervicalgies <b>« symptomatiques »</b> : causées par une affection <b>inflammatoire, infectieuse ou tumorale</b>.</li>
<li>NCB : symptôme majeur = <b>la douleur</b> ; dans certains cas paresthésies, troubles de la sensibilité, manque de force ; <b>souvent pas de position antalgique</b>. Attention aux diagnostics différentiels !</li>
<li>Une arthrose cervicale peut donner des D+ au bras : l'ostéophyte s'installe dans le foramen et vient comprimer le nerf. La hernie discale donne des symptômes plus sévères (D+ +++ au bras).</li>
<li>Pourquoi moins de hernies en cervical qu'en lombaire : les <b>processus unciformes</b> protègent / maintiennent les disques.</li>
</ul>
<h3>Rappel anatomique (${lc(4)})</h3>
<table class="mt"><tr><th></th><th>Rachis cervical supérieur</th><th>Rachis cervical inférieur</th></tr>
<tr><td>Étages</td><td>C0-C1 et C1-C2</td><td>C3 à C7</td></tr>
<tr><td>Symptomatologie</td><td>D+ vers le <b>crâne</b></td><td>D+ vers les <b>MS et les dorsales</b></td></tr></table>
<ul>
<li>La symptomatologie est différente car ce ne sont pas les mêmes nerfs touchés dans les 2 zones. Ex. : <b>névralgie d'Arnold</b> (sort en C2) → D+ « en casque » ; <b>racine C6</b> → D+ plutôt dans le biceps, pas dans le crâne.</li>
<li><b>Pathologie radiculaire</b> : une seule racine touchée (on teste un réflexe, un muscle et un dermatome précis). <b>Pathologie tronculaire</b> : atteinte d'un tronc nerveux = réunion de fibres issues de plusieurs étages. Ex. : canal carpien (nerf médian) → rien en amont de la compression, atteinte en aval. Ex. lombaire du cours : compression du nerf fibulaire à la tête de la fibula, le patient a l'impression d'avoir une hernie.</li>
<li>Synthèse : lors des rotations, D+ en début de mouvement → cervicales hautes ; en fin de mouvement → cervicales basses.</li>
</ul>
<h3>Épidémiologie (${lc(5)})</h3>
<ul>
<li>La plupart des gens présenteront une cervicalgie au cours de leur vie.</li>
<li><b>Taux de rechute près de 50 %</b> (à retenir : 1 patient sur 2 reviendra nous voir plus d'une fois).</li>
<li>Plus fréquente chez la <b>femme</b> que chez l'homme (notes : stress, part émotionnelle plus importante, système musculaire moins développé).</li>
<li><b>Pic d'apparition entre 40 et 60 ans</b>.</li>
<li>Pas rare chez l'enfant et l'adolescent (synthèse : défauts de posture, téléphone).</li>
<li>Synthèse : la NCB génère des problèmes médico-légaux (plus d'interventions chirurgicales, souvent moins bon pronostic) ; contexte psychologique → guérit moins vite.</li>
</ul>` },

  { id: "cerv-ch-etio", zone: "cerv", titre: "Cervicalgie (2) – Physiopathologie et étiologies", src: sc(6, 9).concat("cerv-syn"), html: `
<h3>Physiopathologie (${lc(6)})</h3>
<ul>
<li>Pas simple ! Région anatomique <b>mobile et complexe</b>.</li>
<li>Facteurs <b>traumatiques, microtraumatiques et positionnels</b> souvent invoqués mais pas toujours mis en évidence (beaucoup de métiers avec mauvais positionnement cervical).</li>
<li>Région <b>très riche en capteurs proprioceptifs</b> : régulation du tonus musculaire et des réflexes posturaux. Système proprioceptif défaillant → mauvaise régulation du tonus → hypertonie (trapèzes, paravertébraux…). Anomalies d'intégration des réflexes → troubles posturaux et du tonus → douleurs chroniques, troubles du sommeil.</li>
<li>Note : en cas d'échec de PEC (cervicale ou lombaire), les fascias et les réflexes archaïques pourraient intervenir (études en développement).</li>
</ul>
<h3>Étiologies – causes fréquentes : pathologie structurelle (${lc(7)})</h3>
<ul>
<li><b>Pathologie discale</b> : dégénérescence ; tassement, bombement ; discarthrose ; HD (protrusion, extrusion, fragment exclu).</li>
<li><b>Pathologie dégénérative</b> : arthrose facettaire ; uncarthrose, uncodiscarthrose…</li>
<li>La structure du rachis est elle-même lésée : on ne sait pas la modifier, mais elle joue dans la pathologie ; peut se vérifier à l'imagerie.</li>
</ul>
<h3>Causes fréquentes : pathologies fonctionnelles ; causes rares (${lc(8)})</h3>
<ul>
<li><b>Pathologies fonctionnelles</b> : dysfonction articulaire ; contractures musculaires (excès de tension, manque de performance musculaire, stress ; typiquement le <b>torticolis</b>) ; <b>syndrome whiplash</b> (= « coup du lapin », très complexe à soigner, composante émotionnelle importante).</li>
<li><b>Causes rares</b> : polyarthrite rhumatoïde, spondylarthrite ankylosante, arthrites microcristallines.</li>
</ul>
<h3>Causes rares mais graves (${lc(9)})</h3>
<ul><li>Tumeurs vertébrales ; discite ; arthrite septique ; hématome épidural ; pathologie de l'<b>artère vertébrale</b> (anévrisme, dissection).</li></ul>` },

  { id: "cerv-ch-clinique", zone: "cerv", titre: "Cervicalgie (3) – Clinique, bilans, douleurs projetées, drapeaux", src: sc(10, 14).concat("cerv-syn"), html: `
<h3>Anamnèse (${lc(10)})</h3>
<ul>
<li>Cervicalgie et NCB : installation <b>brutale</b> (ex. hernie après trauma ou mauvais mouvement) ou <b>progressive</b> (ex. arthrose).</li>
<li>Aiguë, subaiguë ou chronique, comme la lombalgie. Premier épisode ou récidive : on ne rééduque pas de la même manière.</li>
<li>Rechercher un <b>facteur déclenchant</b> (mouvement, geste spécifique).</li>
<li><b>Irradiations ?</b> vers le crâne ; vers la scapula (bord interne ou <b>région interscapulaire +++</b>) ; vers le moignon de l'épaule ou le MS. Toujours demander s'il a mal ailleurs. <b>Si irradiations → bilan neurologique</b> (si pas d'irradiation, bilan neuro inutile).</li>
<li>Type de douleur ; <b>attitude antalgique ?</b> (hernie : souvent bras au-dessus de la tête, qui raccourcit le plexus brachial et soulage le nerf).</li>
</ul>
<h3>Douleurs projetées (${lc(11)})</h3>
<ul>
<li>Topographie des douleurs projetées (referred pain) d'<b>origine facettaire ou discale</b> : schéma des territoires C2-3, C3-4, C4-5, C5-6, C6-7 (nuque, trapèze, région scapulaire / interscapulaire).</li>
<li>Une arthrose sur un étage peut donner des D+ projetées sur d'autres étages ; hernie C6-C7 : D+ à ces étages mais sûrement aussi en interscapulaire. Dans le rachis, facettaire ou discal, on peut avoir des D+ projetées à distance de la pathologie.</li>
</ul>
<h3>Médicaments et évolution (${lc(12)})</h3>
<ul>
<li>Prise de médicaments et résultats ? (à demander). Les antalgiques ne soulagent pas les hernies ; on donnera plutôt des anti-inflammatoires (voir aussi radiculalgies : AINS efficaces sur l'arthrose, pas sur la hernie).</li>
<li>En principe, la <b>cervicalgie aiguë guérit spontanément et rapidement</b>, mais des D+ prolongées d'intensité modérée restent fréquentes. <b>Rechute possible !</b></li>
</ul>
<h3>Drapeaux (${lc(13)})</h3>
<ul>
<li><b>Yellow flags</b> : ne semblent pas validés formellement (contrairement à la lombalgie) mais le principe reste identique (patient anxieux, catastrophisme).</li>
<li>Attention aux <b>red flags</b> (fractures dues aux traumas = les plus gros red flags).</li>
<li>Attention au risque de <b>passage à la chronicité</b> devant une cervicalgie qui « traîne ».</li>
<li><b>Whiplash syndrome</b> (souvent accident de voiture) : un an après le trauma, <b>la moitié des patients se plaignent encore</b>. L'importance de l'impact ne semble pas être un facteur péjoratif.</li>
</ul>
<h3>Red flags cervicaux (${lc(14)})</h3>
<table class="mt"><tr><th>Contexte</th><th>Risques</th></tr>
<tr><td>Traumatismes</td><td>lésions ligamentaires, fractures, hernie discale, luxation</td></tr>
<tr><td>Polyarthrite rhumatoïde</td><td>disjonction atloïdo-axoïdienne</td></tr>
<tr><td>Fièvre, immunodépresseurs, diabète, addictions</td><td>infections</td></tr>
<tr><td>Signes neurologiques d'étage ou sous-jacents</td><td>NCB, compression médullaire, maladie démyélinisante</td></tr>
<tr><td>Sensation de déchirure cervicale</td><td>dissection artérielle (artères carotidienne, vertébrale)</td></tr>
<tr><td>Douleur thoracique concomitante, sueurs, dyspnée</td><td>infarctus du myocarde</td></tr>
<tr><td>Antécédents de cancer viscéral ostéophile (sein, rein, thyroïde, prostate, poumon)</td><td>métastase osseuse</td></tr></table>
<p><b>À retenir (note de la prof)</b> : les <b>traumatismes</b> (système ligamentaire, atteinte neuro) ; <b>polyarthrite rhumatoïde, femmes enceintes, trisomie 21</b> → hyperlaxité du rachis cervical haut (C0-C1-C2) ; <b>métastases osseuses</b> → plus rares au niveau cervical. Synthèse : en PR, hyperlaxité C0-C1 → prudence en mobilisation (la dent peut aller toucher le tronc cérébral).</p>
<h3>Compléments de la synthèse (bilans)</h3>
<ul>
<li>Bilan morphostatique : inclinaison, muscles (trapèze, sous-occipitaux), scapulas ; plan sagittal : antéprojection de la tête souvent avec hypercyphose ; plan transversal : en DD, la tête ne fixe pas le plafond.</li>
<li>Bilan articulaire actif : flexion (menton au sternum) ; extension (si ça tire devant → musculaire, si D+ sur la colonne → articulaire, convergence facettaire) ; inclinaisons (coince en homolatéral → travail articulaire ; en hétérolatéral → extensibilité).</li>
<li>Bilan musculaire : trapèze, élévateur de la scapula, SCOM, sous-occipitaux ; tests d'endurance (décoller la tête en DD ou DV).</li>
<li>Bilan proprioceptif : laser sur la tête, rotation à 45° à reproduire yeux fermés ; labyrinthe/cible au laser.</li>
</ul>` },

  { id: "cerv-ch-commune", zone: "cerv", titre: "Cervicalgie (4) – Cervicalgie commune, articulaires postérieures, névralgie d'Arnold", src: sc(15, 21).concat("cerv-syn"), html: `
<h3>Cervicalgies communes – non spécifiques (${lc(15)})</h3>
<p>La cause n'est pas toujours facile à identifier. Étude de <b>143 patients</b> atteints de cervicalgies chroniques :</p>
<table class="mt"><tr><th>Origine de la D+</th><th>%</th></tr><tr><td>Discale</td><td>16 %</td></tr><tr><td>Articulaires postérieures</td><td><b>55 %</b></td></tr><tr><td>C1-C2</td><td>9 %</td></tr><tr><td>Indéterminée</td><td>30 %</td></tr></table>
<h3>Cervicalgie commune (${lc(16)})</h3>
<ul>
<li><b>Aucune lésion ou cause avérée</b> ne peut être retenue.</li>
<li>Douleurs musculaires associées : <b>trapèze, élévateur de la scapula, rhomboïdes, scalènes, SCOM</b> (synthèse : + sous-occipitaux).</li>
<li>Facteurs favorisant la contracture : <b>froid</b> et <b>stress ++++</b>. Plutôt des D+ dues à un spasme (muscle en allongement) chez les personnes cyphosées, tête vers l'avant ; plutôt dans les torticolis.</li>
</ul>
<h3>Examen clinique (${lc(17)})</h3>
<ul>
<li>Douleur <b>surtout en extension</b> (convergence facettaire).</li>
<li><b>Latéroflexion</b> (= inclinaison) : douleur du <b>même côté</b> et <b>traction du côté opposé</b> (en fin d'amplitude, ça tire dans les trapèzes).</li>
<li><b>Rotation</b> : douleur du même côté.</li>
<li>Douleur ++ en <b>combinaison extension + latéroflexion + rotation du même côté</b>.</li>
<li><b>Peu ou pas de douleur en flexion</b>.</li>
<li><b>Pas de D+ à la compression</b> (petite compression dans l'axe pour mettre une pression sur le disque).</li>
<li><b>Absence de radiculalgie</b>.</li>
<li><b>Examen clinique de l'épaule normal</b> : faire les différents mouvements de l'épaule ; si pas de D+, l'épaule peut être mise de côté (ne pas commencer directement par le test de Neer).</li>
</ul>
<h3>Traitement – aigu (${lc(18)})</h3>
<ul>
<li><b>Antalgiques</b> ; <b>anti-inflammatoires : pas au-delà de 10 jours</b> ; <b>pas de collier cervical</b> (minerve → fonte musculaire, perte de schéma corporel, kinésiophobie ; on ne demande le port de minerve qu'en cas de trauma).</li>
<li><b>Kinésithérapie</b> : trigger points, stretching doux (étirements CRAC ou CR plus efficaces que le passif) ; mobilisations articulaires ; proprioception (retrouver un chemin sur un tableau, retrouver une position du cou yeux fermés) ; renforcement musculaire progressif (érecteurs spinaux assis puis contre pesanteur, en CV puis avec élastique ; fléchisseurs cervicaux : relever la tête en CD ; ceinture scapulaire ; Pilates).</li>
<li>Vers J11-J12, ça doit aller mieux ; sinon, renvoyer au médecin.</li>
</ul>
<h3>Traitement – chronique (${lc(19)})</h3>
<ul><li>Idem + <b>la rééducation par l'exercice</b> → là où on trouve <b>le plus de preuves</b> ; <b>renforcement des muscles en isométrique</b> ; <b>rééducation proprioceptive</b>. Normalement le patient n'est pas hyperalgique.</li></ul>
<h3>Syndrome des articulaires postérieures (${lc(20)})</h3>
<ul>
<li>Palpation des articulaires postérieures <b>pas assez spécifique</b>.</li>
<li>Imagerie <b>non corrélée à la clinique</b> (dissociation radio-clinique) ; si arthrose présente, cela ne permet pas d'affirmer sa responsabilité dans la D+.</li>
<li>Fait partie des cervicalgies non spécifiques. Note : « pas à l'examen ».</li>
</ul>
<h3>Névralgie d'Arnold (${lc(21)})</h3>
<ul>
<li><b>Branche médiale du rameau dorsal de C2</b>, essentiellement <b>sensitive</b>.</li>
<li>D+ <b>« en casque »</b> dans un hémi-crâne, <b>unilatérale</b> le plus souvent (postérieure, peut venir en frontal mais ne descend pas dans les yeux ni la joue).</li>
<li>Connexions avec les nerfs crâniens → troubles visuels, acouphènes, vertiges, nausées, congestion nasale.</li>
<li>Causes : contractures musculaires (trapèze, sous-occipitaux), arthrose, posturales (travail de bureau, antéprojection de la tête)…</li>
<li>Le rachis bouge bien (pas de limitation au bilan articulaire) ; c'est la douleur qui pose problème.</li>
<li>À distinguer des <b>céphalées de tension</b> : pas de facteur neuro, plutôt stress, souvent bilatérales.</li>
</ul>` },

  { id: "cerv-ch-trauma", zone: "cerv", titre: "Cervicalgie (5) – Rachis cervical traumatique", src: sc(22, 28).concat("cerv-syn"), html: `
<h3>Anamnèse (${lc(22)})</h3>
<table class="mt"><tr><th>Colonne cervicale haute</th><th>Colonne cervicale basse</th></tr><tr><td>Nausées, vomissements ; vertiges ; céphalées</td><td>Troubles sensitifs dans les membres</td></tr></table>
<p>Le rachis cervical supérieur est plus dangereux que l'inférieur : le tronc cérébral est proche ; s'il est atteint, risque vital.</p>
<h3>Radiographies de profil (${lc(23)})</h3>
<ul><li>Suivre <b>6 lignes</b> d'avant en arrière : tissus mous ; mur vertébral antérieur ; mur vertébral postérieur ; massifs articulaires ; partie postérieure des lames ; apophyses épineuses.</li>
<li><b>Canal rachidien entre la 3e et la 5e ligne</b>.</li>
<li>Si symptômes neuros marqués : pas de radio, directement scanner ou IRM.</li></ul>
<h3>Trauma de la colonne cervicale haute : imagerie (${lc(24)})</h3>
<ul><li>Cliché dynamique centré sur C1-C2 ; de profil ou de face <b>bouche ouverte</b> ; scanner – IRM. On regarde si la dent est bien centrée entre les 2 masses latérales.</li></ul>
<h3>Fracture de C1 (${lc(25)})</h3>
<ul>
<li>Attention à l'<b>intégrité des structures ligamentaires</b> (IRM pour voir les ligaments).</li>
<li>Fracture de C1 : différentes classifications ; traitement conservateur, <b>sauf</b> la <b>fracture de Jefferson</b> : latéralisation des masses <b>&gt; 8 mm</b> → <b>ligament transverse rompu</b> → <b>instabilité</b> → traitement chirurgical.</li>
<li>Traitement conservateur ou chirurgical selon le type de fracture : <b>ostéosynthèse de C1</b> ; <b>fusion C1-C2</b> (arthrodèse) ; <b>halo-vest</b> (fixateur externe, lésions pluri-étagées).</li>
</ul>
<h3>Fracture de l'odontoïde (${lc(26)}, ${lc(27)})</h3>
<ul>
<li><b>Fracture la plus fréquente</b> ; <b>3 classifications</b> (selon l'endroit de la dent touché et le sens du trait).</li>
<li>Traitement choisi selon le type (classification) et les facteurs de risque du patient (âge, ostéoporose, tabac…). TTT conservateur ou chirurgical : <b>vissage antérieur de C2</b> ou <b>fusion C1-C2</b> (chirurgie si instabilité, ligaments rompus).</li>
<li>Désavantage de la fixation C1-C2 : <b>limitation importante de la rotation</b> (note : une grande partie de la rotation cervicale vient du RCS) ; mais en cas de <b>diagnostic tardif</b>, c'est souvent la seule option (le vissage antérieur n'est plus possible). ⚠️ voir remarques (chiffre de rotation).</li>
<li><b>Risque de pseudarthrose chez le sujet âgé</b> ; non traitée → tissu inflammatoire de granulation → <b>compression neurologique</b>.</li>
<li>Conclusion : l'<b>arthrodèse postérieure C1-C2 améliore le taux de consolidation</b> ; le risque évolutif principal reste la <b>pseudarthrose → instabilité</b>, qui peut à long terme donner une <b>myélopathie déficitaire</b> (compression du canal médullaire).</li>
</ul>
<h3>Montage C1-C2 (${lc(28)})</h3>
<ul><li>Image : montage C1-C2 selon Harms (scanner 3D). Voie antérieure compliquée (mandibule), voie postérieure : attention à la vascularisation → opération non sans risque.</li>
<li>Chute sur la tête avec vomissements → urgences (risque de trauma crânien).</li></ul>` },

  { id: "cerv-ch-imagerie", zone: "cerv", titre: "Cervicalgie (6) – Imagerie et EMG : quels critères ?", src: sc(29, 32).concat("cerv-syn"), html: `
<h3>Indications d'imagerie (${lc(29)}, ${lc(30)})</h3>
<table class="mt"><tr><th>Situation</th><th>Examen</th></tr>
<tr><td>Cervicalgie « simple » : pas de trauma, pas de signe d'alerte ni radiculalgie, évolution &lt; 3 mois</td><td><b>Pas d'imagerie</b></td></tr>
<tr><td>Cervicalgie avec UN des signes suivants (ce sont des « ou ») : post-traumatique, signe d'alerte, évolution &gt; 3 mois</td><td><b>Radios standards</b></td></tr>
<tr><td>Radiculalgie du MS associée à une cervicalgie ou à une dorsalgie haute</td><td><b>Scanner</b></td></tr>
<tr><td>Radiculalgie et scanner non contributif</td><td><b>IRM</b></td></tr></table>
<p>Note MSP : cervicalgie commune sans trauma depuis 10 jours → on ne demande pas s'il y a une radio (pas lieu) ; cervicalgie chronique → demander si une radio a été faite.</p>
<h3>Autres examens (${lc(31)})</h3>
<ul>
<li><b>Échographie</b> : sans intérêt (idem colonne lombaire ; utile pour tendons, muscles, tissus mous).</li>
<li><b>Scintigraphie osseuse</b> : plutôt dans le cadre d'un <b>bilan d'extension d'une néoplasie</b> (montre les zones à haute activité métabolique ; aussi fractures de stress, arthrites…).</li>
<li><b>EMG</b> : cervicalgie associée à des D+ et troubles sensitifs du MS (NCB) <b>sans territoire radiculaire</b>, <b>sans territoire tronculaire périphérique</b>, évoluant depuis <b>plus de 3 mois</b>, avec <b>scanner/IRM normal</b>.</li>
<li>Territoire radiculaire = compression du nerf à la sortie du trou de conjugaison ; tronculaire = compression d'un tronc nerveux → symptômes et traitements différents.</li>
</ul>
<h3>Objectifs de l'EMG (${lc(32)})</h3>
<ul><li>Confirmer ou infirmer l'atteinte neurologique ; préciser le site lésionnel ; établir la sévérité et l'évolution ; permettre le suivi neurologique.</li>
<li>Ex. : suspicion de canal carpien (tronculaire) → EMG. Pathologie tronculaire → neurodynamique.</li>
<li>Synthèse : l'EMG manque de sensibilité (radiculopathie détectée seulement au stade de perte axonale) ; l'innervation musculaire est pluriradiculaire → atteinte partielle d'une racine peu visible.</li></ul>` },

  { id: "cerv-ch-radic", zone: "cerv", titre: "Radiculalgies (1) – Radiculopathie cervicale : définition, étiologies, diagnostics différentiels", src: sr(1, 6).concat("cerv-syn"), html: `
<h3>Définition (${lr(2)})</h3>
<ul><li><b>Douleurs radiculaires dans le MS</b> associées ou non à une D+ cervicale, un <b>déficit moteur et/ou sensitif</b>, une <b>diminution des ROT</b>. Synonyme : <b>NCB</b>.</li>
<li>Notes de la prof : comparer hernie cervicale et radiculalgie sur arthrose (mouvements, facteurs aggravants/soulageants, médicaments) ; bilan neuro avec Spurling, testing racine par racine (attention aux dynatomes), connaître muscles et réflexes à tester.</li></ul>
<h3>Étiologies (${lr(3)}, ${lr(4)})</h3>
<ul><li><b>HD</b> ; <b>unco-discarthrose</b> ; <b>traumatique</b> ; <b>tumoral</b>…</li>
<li>La cause la plus fréquente (jusqu'à <b>75 %</b> des cas) est la <b>sténose foraminale</b> → compression radiculaire, résultat d'une combinaison de facteurs <b>ostéo-disco-ligamentaires</b>.</li>
<li>Ostéophytes dégénératifs des <b>articulations uncovertébrales</b> (compression <b>depuis l'avant</b>) et des <b>articulations facettaires</b> (compression <b>depuis l'arrière</b>).</li></ul>
<h3>Causes fréquentes – schéma (${lr(5)})</h3>
<p>Les causes les plus fréquentes sont les <b>sténoses foraminales</b> dues à des altérations dégénératives des articulations <b>uncovertébrales (a)</b> et <b>facettaires (c)</b> avec formation de spondylophytes, et les <b>hernies discales médiolatérales (b)</b>. ⚠️ voir remarques.</p>
<h3>Diagnostics différentiels (${lr(6)})</h3>
<table class="mt"><tr><th>Diagnostic</th><th>Anomalies</th></tr>
<tr><td>Syndrome de compression des nerfs périphériques (ex. canal carpien)</td><td>Hypoesthésie et parésie dans la zone d'innervation correspondante ; <b>ROT normaux</b> ; ENG pathologique</td></tr>
<tr><td>Lésion de la coiffe des rotateurs et de l'épaule</td><td>Douleurs dans les épaules, surtout lors du mouvement ; fonctions sensorielles et <b>ROT normaux</b></td></tr>
<tr><td>Névrite aiguë du plexus brachial (amyotrophie névralgique de l'épaule)</td><td>Douleurs intenses cervicales, épaules et bras, puis après quelques jours faiblesse marquée des bras (le plus souvent zone C5-C6) et déclin de la douleur</td></tr>
<tr><td>Syndrome du défilé thoracobrachial</td><td>Douleurs épaules/bras liées aux mouvements ; paresthésies intermittentes C8-T1 ; pas de déficit neuro ; ENG le plus souvent normale</td></tr>
<tr><td>Zona (herpès zoster)</td><td>Douleurs neuropathiques dermatomales avec éruption cutanée vésiculeuse typique</td></tr></table>
<ul><li>Notes : mettre la colonne cervicale dans différents sens : si ça modifie la D+ → radiculalgie ; sinon → canal carpien. Canal carpien : mobilisation de la voûte palmaire, renforcement surtout des 3 premiers doigts. Zona : se marque sur la peau, D+ dans un dermatome (en arc).</li>
<li>Synthèse : zona → TENS sur le dermatome touché ; compression d'un nerf périphérique → ce qui est proximal fonctionne, ce qui est distal non.</li></ul>` },

  { id: "cerv-ch-hd", zone: "cerv", titre: "Radiculalgies (2) – Hernie discale cervicale, Spurling, Bakody", src: sr(7, 11).concat("cerv-syn"), html: `
<h3>Hernie discale cervicale (${lr(7)})</h3>
<ul><li>Population : <b>adultes jeunes</b>.</li>
<li><b>DIV C5/C6 → racine C6</b> ; <b>DIV C6/C7 → racine C7 (la plus fréquente)</b> (C6 et C7 les plus fréquentes selon les sources).</li>
<li>Facteurs déclenchants : <b>aucun</b> ; <b>port de charges lourdes</b> ; <b>traumatisme cervical</b> (chute, accident de voiture). Mécanisme : dégénérescence discale → hernie.</li></ul>
<h3>Historique clinique (${lr(8)})</h3>
<ul><li><b>Dorsalgie haute intense latéralisée</b> : installation <b>rapide</b>, <b>non soulagée par AINS et antalgiques</b>, plus importante <b>en fin de journée</b>, <b>augmentée à la toux</b>.</li>
<li>Douleur de <b>localisation imprécise mais intense dans le bras</b>.</li>
<li><b>Troubles sensitifs dans la main</b> ; <b>diminution des ROT</b> ; <b>parésie musculaire</b>.</li></ul>
<h3>Examen clinique (${lr(9)})</h3>
<ul><li>Dorsalgie et radiculalgie provoquées par : <b>manœuvre de Valsalva</b> ; <b>flexion cervicale maximale</b> (synthèse : chasse le noyau vers l'arrière) ; <b>manœuvre visant à fermer le trou de conjugaison</b> ; <b>compression cervicale</b>.</li></ul>
<h3>Spurling test (${lr(10)})</h3>
<ul><li><b>Sensibilité 50 %, spécificité 86 %</b> → <b>valeur clinique modérée</b>. ⚠️ voir remarques.</li>
<li>Réalisation : <b>extension + inclinaison (SB) côté douloureux</b> ; parfois décrit avec une <b>rotation côté D+</b> en plus ; <b>compression dans l'axe si pas de D+</b>.</li>
<li><b>Positif s'il reproduit ou aggrave la D+</b> du patient. Met en évidence une radiculalgie (arthrose ou hernie).</li></ul>
<h3>Signe de Bakody – shoulder abduction sign (${lr(11)})</h3>
<ul><li><b>Sensibilité 46 %, spécificité 85 %</b>.</li>
<li>Atteinte du <b>plexus brachial</b> ou <b>radiculopathie (C4 à C6)</b>.</li>
<li>Patient : main posée sur la tête (épaule en abduction, coude fléchi). <b>Positif si la manœuvre DIMINUE les symptômes</b> (il faut donc une douleur au départ) : diminue la tension sur le plexus brachial.</li></ul>` },

  { id: "cerv-ch-racines", zone: "cerv", titre: "Radiculalgies (3) – Racines C5 à C8, dermatomes et dynatomes", src: sr(12, 16).concat("cerv-syn"), html: `
<table class="mt"><tr><th></th><th>C5 (HD C4-C5) ${lr(12)}</th><th>C6 (HD C5-C6) ${lr(13)}</th><th>C7 (HD C6-C7) ${lr(14)}</th><th>C8 (HD C7-D1) ${lr(15)}</th></tr>
<tr><td>Irritation douloureuse</td><td>Face latérale de l'épaule et du bras (pas sous le coude)</td><td>Face postéro-latérale du bras, bord radial de l'avant-bras</td><td>Face postérieure du bras, face dorsale de l'avant-bras</td><td>Face postéro-interne du bras, bord cubital de l'avant-bras</td></tr>
<tr><td>Sensibilité</td><td>Région du V deltoïdien</td><td>Bord radial du bras ; éminence thénar ; pouce et index</td><td>Majeur</td><td>Bord cubital de l'avant-bras ; éminence hypothénar ; annulaire ; auriculaire</td></tr>
<tr><td>Motricité</td><td>Deltoïde ; biceps brachial</td><td>Biceps brachial (avec C5)</td><td>Triceps ; fléchisseur du poignet ; extenseur des doigts</td><td>Fléchisseurs des doigts ; interosseux</td></tr>
<tr><td>Réflexe</td><td>Bicipital (C5, C6)</td><td>Stylo-radial ; bicipital</td><td>Tricipital</td><td><b>Aucun !</b></td></tr></table>
<ul><li>Retenir <b>un muscle par racine</b> (deltoïde C5, biceps C6, triceps C7…). C5 ne peut être comprimée que sur le DIV C4-C5. Repères : C7 = majeur, C8 = bord ulnaire de la main.</li></ul>
<h3>Dermatomes et dynatomes (${lr(16)})</h3>
<ul><li>Selon <b>Murphy et al.</b>, la douleur <b>ne suit pas les dermatomes chez 69,7 %</b> des patients atteints de radiculopathie cervicale.</li>
<li><b>Dynatome</b> : territoire douloureux réel, différent du dermatome classique. La douleur et la sensibilité peuvent sortir du cadre, mais <b>les muscles et réflexes testés restent ceux de la racine</b>.</li></ul>` },

  { id: "cerv-ch-arthrose", zone: "cerv", titre: "Radiculalgies (4) – Radiculalgie sur arthrose ; tableau arthrose vs hernie", src: sr(17, 19).concat("cerv-syn"), html: `
<h3>Radiculalgie sur arthrose (${lr(17)})</h3>
<ul><li><b>Adulte vieillissant ou personne âgée</b> ; colonne cervicale inférieure : <b>C5-C6, C6-C7 et C7-D1</b>.</li>
<li>Facteur déclenchant : <b>aucun</b>. <b>Améliorée par les anti-inflammatoires</b>.</li>
<li>Historique : <b>moins stéréotypé que la HD</b> ; <b>évolution lente sur terrain de cervicalgie chronique</b> ; douleur d'apparition <b>progressive et fluctuante</b> ; <b>trouble moteur si évolution longue</b>.</li>
<li>Note : on ne mobilise pas l'étage d'une arthrodèse.</li></ul>
<h3>Examen clinique (${lr(18)})</h3>
<ul><li>Douleur et/ou radiculalgie lors des <b>manœuvres de fermeture du trou de conjugaison</b>.</li>
<li>Testing segmentaire : douleur locale, radiculalgie (la prof : « on laisse tomber » le testing segmentaire).</li>
<li><b>Valsalva négatif</b> ; <b>compression cervicale : ne change rien</b> ; <b>mise en flexion des cervicales : soulagement</b> (divergence).</li></ul>
<h3>Tableau comparatif – EXAMEN (${lr(19)})</h3>
<table class="mt"><tr><th></th><th>Arthrose</th><th>Hernie discale</th></tr>
<tr><td>Âge</td><td>Adultes vieillissants</td><td>Jeunes aussi</td></tr>
<tr><td>Évolution</td><td>Lente</td><td>± rapide</td></tr>
<tr><td>D+ en flexion</td><td>Non</td><td>Oui</td></tr>
<tr><td>D+ en compression</td><td>Non</td><td>Oui</td></tr>
<tr><td>Valsalva D+</td><td>Non</td><td>Oui</td></tr>
<tr><td>Toux D+</td><td>Non</td><td>Oui</td></tr>
<tr><td>Réponse AINS</td><td>Oui</td><td>Non</td></tr>
<tr><td>Position soulageante du bras</td><td>Non</td><td>Oui (par-dessus la tête)</td></tr>
<tr><td>Geste déclenchant</td><td>Non</td><td>Oui</td></tr></table>` },

  { id: "cerv-ch-ttt", zone: "cerv", titre: "Radiculalgies (5) – Traitement des irritations radiculaires, chirurgie, arthrodèse", src: sr(20, 28).concat("cerv-syn"), html: `
<h3>Traitement des irritations radiculaires (${lr(20)})</h3>
<ol><li><b>Traitement médical</b> : AINS, antalgiques ; <b>repos : pas de port de charges</b> ; <b>collier cervical semi-rigide</b> ; kinésithérapie ; <b>pas de manipulations</b> (on pourrait aggraver une hernie).</li>
<li><b>Péridurale cervicale</b> : opérateur expérimenté ; <b>dépo-médrol : 3 péridurales</b> (pas besoin de retenir le nom du produit ; prévenir le patient que la 1re peut être sans effet).</li>
<li><b>Traitement chirurgical</b> : <b>6 mois d'évolution avec échec de tous les traitements</b> ; <b>attention si parésie/paralysie : traitement chirurgical rapide</b>. ⚠️ voir remarques (6 mois / 6 semaines).</li></ol>
<p>Note : minerve plus rare dans la cervicalgie commune, plus fréquente dans la radiculalgie.</p>
<h3>Traitement kiné (${lr(21)})</h3>
<ul><li>Intérêt des <b>exercices</b> : <b>activation et renforcement des muscles profonds du cou</b>.</li>
<li>D'abord <b>sans résistance en isométrique</b> (extenseurs et fléchisseurs du cou), puis ajout <b>progressif de résistance</b>.</li>
<li><b>Travail des stabilisateurs de la scapula</b> : efficace sur la douleur et la fonction.</li>
<li><b>Techniques neurodynamiques</b> : réduction de la douleur, amélioration de la fonction. Intérêt : modification des propriétés viscoélastiques du nerf, diminution de la pression intra-neurale, augmentation de la mobilité neurale, dispersion des substances pro-inflammatoires, mobilisation indirecte des articulations (on peut en parler en MSP mais la pratique ne sera pas demandée).</li>
<li>Synthèse : mobilisations qui ne reproduisent pas les symptômes (pas en flexion pour une hernie), antalgie (TENS), trigger points si contractures, proprioception, garder une grande partie de traitement actif.</li></ul>
<h3>Traitement chirurgical – prérequis (${lr(22)})</h3>
<ul><li>La plupart du temps : <b>échec d'un traitement conservateur</b> (pas de diminution des symptômes et/ou augmentation de la perte fonctionnelle) poursuivi <b>au moins 6 semaines</b> (délai variable, choisi par le médecin) ; <b>douleurs correspondantes</b> ; <b>souhait du patient</b>.</li>
<li><b>MAIS</b> : en cas de <b>myélocompression prononcée et déficits neurologiques importants</b>, décompression <b>le plus tôt possible</b> pour éviter des déficits permanents, potentiellement irréversibles.</li></ul>
<h3>Arthrodèse cervicale (${lr(23)}, ${lr(24)}, ${lr(25)})</h3>
<ul><li>Description (source institutdurachis.com citée dans le cours ; détails dans la synthèse) : fusion de 2 vertèbres par voie <b>antérieure</b> ; discectomie puis <b>cage remplie de greffe osseuse</b>. Ex. d'image : arthrodèse étendue pour cervicarthrose, restaure la lordose et libère les nerfs.</li>
<li>Kiné souvent <b>1 mois après</b> l'arthrodèse.</li>
<li>Synthèse : la D+ de NCB disparaît rapidement ; les douleurs cervicales postérieures s'estompent plus lentement ; risque de troubles de la déglutition (voie antérieure), sensation de quelque chose dans la gorge.</li>
<li><b>Indications</b> (« pourrait être à l'exam ») : <b>myélopathie cervico-arthrosique</b> ; <b>entorses graves et fractures du rachis cervical</b> ; <b>NCB sur hernie ou arthrose</b> ; <b>hernie discale cervicale compressive</b> ; <b>arthrose cervicale douloureuse</b>.</li></ul>
<h3>Techniques chirurgicales (${lr(26)}, ${lr(27)}, ${lr(28)}) – « pas à l'examen »</h3>
<ul><li>Techniques et accès selon le résultat pathologique et la localisation dans le canal ; risques et chances de succès exposés au patient.</li>
<li>Radiculopathie avec corrélat radiologique (hernie, sténose foraminale) : <b>microdiscectomie cervicale antérieure et fusion (DCAF)</b> avec cage ± plaque antérieure ; taux de succès jusqu'à <b>90 %</b>.</li>
<li><b>Prothèse discale</b> (même accès antérieur) : à privilégier chez les <b>patients jeunes</b> avec peu de lésions dégénératives ; efficacité équivalente à la DCAF jusqu'à 7 ans ; risque plus faible de dégénérescence consécutive.</li>
<li>Image : discectomie et fusion C5-C6 / C6-C7 (note : prothèse discale).</li></ul>` },

  { id: "cerv-ch-autres", zone: "cerv", titre: "Radiculalgies (6) – Autres pathologies : défilé thoracique, Parsonage-Turner", src: sr(29, 37).concat("cerv-syn"), html: `
<h3>Atteintes du plexus brachial (${lr(29)})</h3>
<ul><li><b>Mécanique</b> : syndrome du <b>défilé thoracique</b>. <b>Non mécanique</b> : syndrome de <b>Parsonage-Turner</b>.</li></ul>
<h3>Syndrome du défilé thoracique – TOS (${lr(30)})</h3>
<ul><li><b>Compression des structures vasculaires et nerveuses</b> au niveau du défilé cervico-thoracique. Symptômes : <b>troubles circulatoires, sensitifs et éventuellement moteurs</b>.</li>
<li><b>Causes</b> (bien les connaître) :
<ul><li>Cervicales : <b>mégatransverse de C7</b> ; <b>côte cervicale</b> au niveau de C7.</li>
<li><b>Scalènes</b> : hypertrophie, épaississement fibreux, hypertonie, spasme…</li>
<li><b>Petit pectoral</b>.</li>
<li><b>Clavicule</b> (cal vicieux) : syndrome de la <b>pince costo-claviculaire</b>.</li>
<li><b>Tête humérale</b> (abduction du bras) : syndrome du <b>billot huméral</b> sous la clavicule.</li></ul></li>
<li>Beaucoup de causes → PEC difficile ; certains sont opérés selon la cause.</li></ul>
<h3>Tests (${lr(31)} à ${lr(35)})</h3>
<table class="mt"><tr><th>Test</th><th>Structure visée</th><th>Réalisation</th><th>Positif si</th></tr>
<tr><td><b>Roos / EAST</b></td><td>TOS (global)</td><td>Bras à 90° d'abduction, fermeture/ouverture des poings pendant 3 min</td><td>Symptômes avant 3 min</td></tr>
<tr><td><b>Adson</b></td><td>Défilé <b>interscalénique</b> (scalènes)</td><td>Extension + rotation côté testé, inspiration profonde, pouls radial</td><td>Abolition du pouls radial ou symptômes à l'inspiration profonde (une diminution est normale)</td></tr>
<tr><td><b>Eden</b></td><td><b>Pince costo-claviculaire</b></td><td>Abaissement + rétropulsion de l'épaule en palpant le pouls radial pendant 1 min (en bilatéral ou avec Adson)</td><td>Symptômes reproduits ou pouls aboli/diminué</td></tr>
<tr><td><b>Wright</b></td><td><b>Tête humérale</b></td><td>Prise du pouls radial ; abduction – flexion de coude 90° puis hyper-abduction</td><td>Pouls aboli ou diminué, ou symptômes reproduits</td></tr></table>
<p>Lien de consultation (${lr(36)}) : « pas à l'examen ».</p>
<h3>Syndrome de Parsonage-Turner (${lr(37)})</h3>
<ul><li><b>Neuropathie du plexus brachial</b> : douleurs ++ puis période flasque = <b>névralgie amyotrophiante</b>.</li>
<li>Symptômes : <b>douleurs +++ d'apparition soudaine</b> du bras et de l'épaule ; <b>paralysie flasque de certains muscles (répartition inégale)</b> ; <b>récupération spontanée dans ¾ des cas</b>, mais peut être très longue.</li>
<li>Examens : <b>EMG</b> ; <b>IRM</b> pour les diagnostics différentiels.</li>
<li>Notes : amyotrophies +++, plusieurs muscles ; touche souvent les hommes et les personnes vieillissantes. Synthèse : 40-60 ans ; causes infection, trauma, chirurgie ; récupération en ±2 ans ; kiné : renforcement, électrostimulation.</li></ul>` }
  );

  // =====================================================================
  // PATHOLOGIES
  // =====================================================================
  add("pathos",
  { id: "cerv-p-commune", zone: "cerv", titre: "Cervicalgie commune (non spécifique)", court: "Aucune lésion avérée ; D+ en extension, pas en flexion ni en compression, pas de radiculalgie.", src: sc(15, 19).concat("cerv-c5", "cerv-c12", "cerv-c29", "cerv-qe"),
    resume: ["Aucune lésion ou cause avérée ; contractures (trapèze, élévateur de la scapula, rhomboïdes, scalènes, SCOM) favorisées par le <b>froid</b> et le <b>stress</b>.",
      "D+ surtout en <b>extension</b> ; latéroflexion : D+ homolatérale, traction controlatérale ; rotation : D+ homolatérale ; ++ en combinaison ext + latéroflexion + rotation même côté.",
      "<b>Pas</b> de D+ en flexion, à la compression ; pas de radiculalgie ; épaule normale.",
      "Aigu : antalgiques, AINS ≤ 10 j, <b>pas de collier</b>, kiné ; chronique : <b>rééducation par l'exercice</b> (le plus de preuves)."],
    sections: [
      { titre: "Définition", html: `<p>Cervicalgie pour laquelle <b>aucune lésion ou cause avérée ne peut être retenue</b> (${lc(16)}). Sur 143 cervicalgies chroniques : 16 % discales, 55 % articulaires postérieures, 9 % C1-C2, 30 % indéterminées (${lc(15)}).</p>` },
      { titre: "Épidémiologie", html: `<ul><li>La plupart des gens en feront une ; <b>rechute près de 50 %</b> ; femme &gt; homme ; pic <b>40-60 ans</b> ; pas rare chez l'enfant/ado (${lc(5)}).</li><li>La cervicalgie aiguë guérit en principe spontanément et rapidement, mais des D+ modérées prolongées sont fréquentes (${lc(12)}).</li></ul>` },
      { titre: "Clinique / examen", html: `<ul><li>Douleurs musculaires associées : trapèze, élévateur de la scapula, rhomboïdes, scalènes, SCOM ; facteurs favorisants : froid, stress (${lc(16)}).</li><li>D+ surtout en extension ; latéroflexion : D+ du même côté et traction du côté opposé ; rotation : D+ du même côté ; D+ ++ en extension + latéroflexion + rotation du même côté ; peu ou pas de D+ en flexion ; pas de D+ à la compression ; absence de radiculalgie ; examen de l'épaule normal (${lc(17)}).</li><li>Questions exam : pas de positivité en Valsalva/toux.</li></ul>` },
      { titre: "Imagerie", html: `<p>Cervicalgie simple (pas de trauma, pas de signe d'alerte ni de radiculalgie, &lt; 3 mois) → <b>pas d'imagerie</b> (${lc(29)}).</p>` },
      { titre: "Traitement kiné et médical", html: `<ul><li><b>Aigu</b> : antalgiques ; anti-inflammatoires pas au-delà de 10 jours ; <b>pas de collier cervical</b> ; kiné : trigger points, stretching doux, mobilisations articulaires, proprioception, renforcement musculaire progressif (${lc(18)}). Pas d'amélioration vers J11-J12 → renvoyer au médecin.</li><li><b>Chronique</b> : idem + rééducation par l'exercice (le plus de preuves), renforcement isométrique, rééducation proprioceptive (${lc(19)}).</li></ul>` },
      { titre: "Drapeaux", html: `<p>Attention aux red flags et au passage à la chronicité d'une cervicalgie qui « traîne » (${lc(13)}).</p>` }] },

  { id: "cerv-p-arnold", zone: "cerv", titre: "Névralgie d'Arnold", court: "Branche médiale du rameau dorsal de C2, sensitive : D+ « en casque » unilatérale.", src: ["cerv-c21", "cerv-c4", "cerv-syn", "cerv-qe"],
    resume: ["Nerf d'Arnold = <b>branche médiale du rameau dorsal de C2</b>, essentiellement <b>sensitive</b>.", "D+ <b>en casque</b> dans un hémi-crâne, <b>unilatérale</b> le plus souvent.", "Signes associés (nerfs crâniens) : troubles visuels, acouphènes, vertiges, nausées, congestion nasale.", "Causes : contractures (sous-occipitaux), arthrose, posture (bureau)."],
    sections: [
      { titre: "Définition / anatomie", html: `<p>Branche médiale du rameau dorsal de C2, essentiellement sensitive (${lc(21)}) ; appartient au rachis cervical supérieur (D+ vers le crâne, ${lc(4)}).</p>` },
      { titre: "Clinique", html: `<ul><li>D+ « en casque » dans un hémi-crâne, unilatérale le plus souvent ; postérieure, peut venir en frontal mais ne descend pas dans les yeux ni la joue.</li><li>Troubles visuels, acouphènes, vertiges, nausées, congestion nasale (connexions avec les nerfs crâniens).</li><li>Le rachis bouge bien : pas de limitation au bilan articulaire.</li><li>Différentiel : céphalées de tension (stress, souvent bilatérales, pas de facteur neuro).</li></ul>` },
      { titre: "Causes", html: `<p>Contractures musculaires (trapèze, sous-occipitaux), arthrose, posturales (travail de bureau : extension du rachis cervical supérieur, antéprojection de la tête)… (${lc(21)}).</p>` },
      { titre: "Traitement kiné (synthèse / questions exam)", html: `<ul><li>Poncer et étirer les sous-occipitaux ; mobilisations en ouvrant les espaces (flexion du rachis cervical supérieur) ; correction posturale et travail postural de renforcement.</li></ul><p>Ce traitement vient des supports d'étudiants (pas détaillé sur la diapo).</p>` }] },

  { id: "cerv-p-trauma", zone: "cerv", titre: "Rachis cervical traumatique (whiplash, fractures C1 et odontoïde)", court: "Haut : nausées, vertiges, céphalées ; bas : troubles sensitifs. Jefferson, odontoïde, pseudarthrose.", src: sc(22, 28).concat("cerv-c8", "cerv-c13", "cerv-c14", "cerv-c29"),
    resume: ["Anamnèse : colonne haute → nausées, vomissements, vertiges, céphalées ; colonne basse → troubles sensitifs des membres.", "Radio de profil : 6 lignes ; canal entre la 3e et la 5e ligne. Haut : cliché bouche ouverte, dynamique C1-C2, scanner-IRM.", "<b>Jefferson</b> (C1) : écart des masses &gt; 8 mm → ligament transverse rompu → instabilité.", "<b>Odontoïde</b> : fracture la plus fréquente ; vissage antérieur C2 ou fusion C1-C2 (perte de rotation) ; risque de pseudarthrose chez le sujet âgé.", "<b>Whiplash</b> : 1 an après, la moitié se plaint encore."],
    sections: [
      { titre: "Whiplash (coup du lapin)", html: `<p>Pathologie fonctionnelle (${lc(8)}), très complexe à soigner, composante émotionnelle importante. Un an après le trauma, la moitié des patients se plaignent encore ; l'importance de l'impact ne semble pas être un facteur péjoratif (${lc(13)}).</p>` },
      { titre: "Red flags", html: `<p>Traumatismes → lésions ligamentaires, fractures, hernie discale, luxation (${lc(14)}). Trauma = indication de radios standards (${lc(29)}).</p>` },
      { titre: "Anamnèse", html: `<ul><li>Colonne cervicale haute : nausées, vomissements, vertiges, céphalées.</li><li>Colonne cervicale basse : troubles sensitifs dans les membres (${lc(22)}).</li></ul>` },
      { titre: "Imagerie", html: `<ul><li>Radiographie de profil : 6 lignes d'avant en arrière (tissus mous, mur antérieur, mur postérieur, massifs articulaires, partie postérieure des lames, épineuses) ; canal entre 3e et 5e ligne (${lc(23)}).</li><li>Colonne haute : cliché dynamique centré sur C1-C2, de profil ou de face bouche ouverte ; scanner – IRM (${lc(24)}).</li></ul>` },
      { titre: "Fracture de C1 / Jefferson", html: `<p>Différentes classifications, traitement conservateur sauf fracture de Jefferson avec latéralisation des masses &gt; 8 mm → ligament transverse rompu → instabilité. Traitements : ostéosynthèse de C1, fusion C1-C2, halo-vest (${lc(25)}). ⚠️ voir remarques.</p>` },
      { titre: "Fracture de l'odontoïde", html: `<ul><li>Fracture la plus fréquente ; 3 classifications ; traitement selon le type et les facteurs de risque (âge, ostéoporose, tabac) : conservateur ou chirurgie (vissage antérieur C2 ou fusion C1-C2) (${lc(26)}).</li><li>Fixation C1-C2 : limitation importante de la rotation, mais souvent seule option en cas de diagnostic tardif.</li><li>Pseudarthrose chez le sujet âgé → tissu de granulation → compression neurologique ; l'arthrodèse postérieure C1-C2 améliore la consolidation ; risque principal : pseudarthrose → instabilité → myélopathie déficitaire à long terme (${lc(27)}).</li></ul>` }] },

  { id: "cerv-p-radic", zone: "cerv", titre: "Radiculopathie cervicale / NCB", court: "D+ radiculaire du MS ± cervicalgie, déficit moteur/sensitif, ↓ ROT. Sténose foraminale = 75 %.", src: sr(2, 6).concat("cerv-c2", "cerv-c3", "cerv-r20", "cerv-r21", "cerv-c30", "cerv-qe"),
    resume: ["Définition : D+ radiculaires dans le MS ± D+ cervicale, déficit moteur et/ou sensitif, ↓ ROT. Synonyme : NCB.", "Causes : HD, unco-discarthrose, traumatique, tumoral ; la plus fréquente : <b>sténose foraminale (jusqu'à 75 %)</b>.", "D.D. : compression nerveuse périphérique, coiffe des rotateurs, névrite du plexus brachial, défilé thoracique, zona.", "Imagerie : scanner, puis IRM si non contributif."],
    sections: [
      { titre: "Définition", html: `<p>Douleurs radiculaires dans le MS associées ou non à une D+ cervicale, un déficit moteur et/ou sensitif, une diminution des ROT ; synonyme NCB (${lr(2)}). Symptôme majeur : la douleur ; parfois paresthésies, troubles de la sensibilité, manque de force ; souvent pas de position antalgique (${lc(3)}).</p>` },
      { titre: "Étiologies / physiopathologie", html: `<ul><li>HD, unco-discarthrose, traumatique, tumoral (${lr(3)}).</li><li>Sténose foraminale (jusqu'à 75 %) par combinaison de facteurs ostéo-disco-ligamentaires : ostéophytes uncovertébraux (compression par l'avant) et facettaires (par l'arrière) (${lr(4)}) ; hernies discales médiolatérales (${lr(5)}).</li></ul>` },
      { titre: "Diagnostic différentiel", html: `<ul><li>Compression nerveuse périphérique (canal carpien) : ROT normaux, ENG pathologique.</li><li>Coiffe des rotateurs : D+ au mouvement de l'épaule, sensibilité et ROT normaux.</li><li>Névrite aiguë du plexus brachial : D+ intenses puis faiblesse (C5-C6).</li><li>Défilé thoracobrachial : paresthésies intermittentes C8-T1, pas de déficit neuro.</li><li>Zona : D+ neuropathiques dermatomales + éruption vésiculeuse (${lr(6)}).</li></ul>` },
      { titre: "Examen", html: `<p>Bilan neuro : Spurling, Bakody, testing racine par racine (dermatome/dynatome, myotome, réflexe) — voir hernie discale et racines C5-C8 (${lr(10)}, ${lr(11)}, ${lr(12)}).</p>` },
      { titre: "Imagerie", html: `<p>Radiculalgie du MS associée à une cervicalgie ou dorsalgie haute → scanner ; scanner non contributif → IRM (${lc(30)}).</p>` },
      { titre: "Traitement", html: `<ul><li>Médical : AINS, antalgiques, repos (pas de port de charges), collier semi-rigide, kiné, pas de manipulations ; puis péridurale (3 dépo-médrol) ; puis chirurgie (${lr(20)}).</li><li>Kiné : muscles profonds du cou en isométrique sans puis avec résistance ; stabilisateurs de la scapula ; neurodynamique (${lr(21)}).</li></ul>` }] },

  { id: "cerv-p-hd", zone: "cerv", titre: "Hernie discale cervicale", court: "Adulte jeune ; C6-C7 (racine C7) la plus fréquente ; dorsalgie haute intense, non soulagée par AINS, ↑ toux.", src: sr(7, 16).concat("cerv-r19", "cerv-r20", "cerv-r22", "cerv-c3", "cerv-c12", "cerv-qe"),
    resume: ["<b>Adultes jeunes</b> ; C5/C6 → C6 ; <b>C6/C7 → C7 (la plus fréquente)</b>.", "Déclencheurs : aucun, port de charges lourdes, trauma cervical.", "Dorsalgie haute intense latéralisée, rapide, <b>non soulagée par AINS/antalgiques</b>, ↑ en fin de journée et à la toux ; D+ imprécise mais intense du bras ; troubles sensitifs de la main, ↓ ROT, parésie.", "Provoquée par Valsalva, flexion maximale, fermeture du trou de conjugaison (Spurling), compression ; soulagée bras sur la tête (Bakody)."],
    sections: [
      { titre: "Épidémiologie / étages", html: `<p>Adultes jeunes ; DIV C5/C6 → C6 ; DIV C6/C7 → C7 (la plus fréquente) ; facteurs déclenchants : aucun, port de charges lourdes, traumatisme cervical (${lr(7)}). Plus rare qu'en lombaire grâce aux processus unciformes (${lc(3)}).</p>` },
      { titre: "Clinique", html: `<ul><li>Dorsalgie haute intense latéralisée : installation rapide, non soulagée par AINS et antalgiques, plus importante en fin de journée, augmentée à la toux.</li><li>Douleur de localisation imprécise mais intense dans le bras ; troubles sensitifs de la main ; diminution des ROT ; parésie musculaire (${lr(8)}).</li><li>Attitude antalgique : bras au-dessus de la tête (${lc(10)}).</li></ul>` },
      { titre: "Examen et tests", html: `<ul><li>Dorsalgie et radiculalgie à la manœuvre de Valsalva, en flexion cervicale maximale, aux manœuvres fermant le trou de conjugaison, à la compression cervicale (${lr(9)}).</li><li><b>Spurling</b> : extension + inclinaison côté D+ (± rotation côté D+), compression axiale si pas de D+ ; + si reproduit/aggrave la D+ ; Se 50 %, Sp 86 % (${lr(10)}).</li><li><b>Bakody</b> : main sur la tête ; + si diminue les symptômes ; Se 46 %, Sp 85 % ; plexus brachial ou radiculopathie C4-C6 (${lr(11)}).</li><li>Testing des racines C5-C8 (${lr(12)}–${lr(15)}).</li></ul>` },
      { titre: "Différentiel avec l'arthrose", html: `<p>HD : jeunes aussi, évolution ± rapide, D+ en flexion, compression, Valsalva, toux ; pas de réponse aux AINS ; position soulageante (bras au-dessus de la tête) ; geste déclenchant (${lr(19)}).</p>` },
      { titre: "Traitement", html: `<ul><li>AINS, antalgiques (peu efficaces ici), repos, collier semi-rigide, kiné sans manipulations ; péridurale ; chirurgie si échec ; <b>chirurgie rapide si parésie/paralysie</b> (${lr(20)}) ; décompression au plus tôt si myélocompression et déficits importants (${lr(22)}).</li><li>Synthèse : mobilisations qui ne reproduisent pas les symptômes (pas en flexion pour une hernie).</li></ul>` }] },

  { id: "cerv-p-arthrose", zone: "cerv", titre: "Radiculalgie sur arthrose (unco-discarthrose)", court: "Adulte vieillissant, C5-C7/D1, sans déclencheur, améliorée par les AINS, soulagée en flexion.", src: sr(17, 19).concat("cerv-r4", "cerv-r20", "cerv-qe"),
    resume: ["Adulte vieillissant ou PA ; C5-C6, C6-C7, C7-D1 ; aucun facteur déclenchant.", "<b>Améliorée par les anti-inflammatoires</b> ; évolution lente, progressive et fluctuante sur cervicalgie chronique ; trouble moteur si évolution longue.", "D+ aux manœuvres de fermeture du trou de conjugaison ; <b>Valsalva négatif</b> ; compression : ne change rien ; <b>flexion : soulage</b>."],
    sections: [
      { titre: "Physiopathologie", html: `<p>Sténose foraminale par ostéophytes uncovertébraux (avant) et facettaires (arrière) (${lr(4)}).</p>` },
      { titre: "Clinique", html: `<p>Adulte vieillissant ou PA ; colonne cervicale inférieure (C5-C6, C6-C7, C7-D1) ; aucun facteur déclenchant ; améliorée par les anti-inflammatoires ; historique moins stéréotypé que la HD ; évolution lente sur terrain de cervicalgie chronique ; douleur progressive et fluctuante ; trouble moteur si évolution longue (${lr(17)}).</p>` },
      { titre: "Examen", html: `<ul><li>D+ et/ou radiculalgie aux manœuvres de fermeture du trou de conjugaison ; testing segmentaire (D+ locale, radiculalgie) ; Valsalva négatif ; compression cervicale : ne change rien ; mise en flexion : soulagement (${lr(18)}).</li><li>Tableau arthrose vs hernie (${lr(19)}) : pas de D+ en flexion, compression, Valsalva, toux ; réponse aux AINS ; pas de position soulageante du bras ; pas de geste déclenchant.</li></ul>` },
      { titre: "Traitement", html: `<p>Comme les irritations radiculaires : AINS/antalgiques, repos, collier semi-rigide, kiné sans manipulations ; péridurale ; chirurgie (${lr(20)}). Indication d'arthrodèse : NCB sur arthrose, arthrose cervicale douloureuse, myélopathie cervico-arthrosique (${lr(25)}).</p>` }] },

  { id: "cerv-p-tos", zone: "cerv", titre: "Syndrome du défilé thoracique (TOS)", court: "Atteinte mécanique du plexus brachial : compression vasculo-nerveuse ; tests de Roos, Adson, Eden, Wright.", src: sr(29, 35).concat("cerv-r6", "cerv-syn"),
    resume: ["Compression des structures <b>vasculaires et nerveuses</b> du défilé cervico-thoracique → troubles circulatoires, sensitifs, éventuellement moteurs.", "Causes : mégatransverse/côte cervicale de C7, scalènes, petit pectoral, clavicule (pince costo-claviculaire), tête humérale (billot huméral).", "Tests : <b>Roos</b> (3 min), <b>Adson</b> (interscalénique), <b>Eden</b> (costo-claviculaire), <b>Wright</b> (tête humérale)."],
    sections: [
      { titre: "Définition", html: `<p>Atteinte <b>mécanique</b> du plexus brachial (${lr(29)}) : compression des structures vasculaires et nerveuses au niveau du défilé cervico-thoracique ; troubles circulatoires, sensitifs et éventuellement moteurs (${lr(30)}). Patients : crampes, signes d'allure vasculaire (${lr(31)}).</p>` },
      { titre: "Causes", html: `<ul><li>Cervicale : mégatransverse de C7 ; côte cervicale au niveau de C7.</li><li>Scalènes : hypertrophie, épaississement fibreux, hypertonie, spasme.</li><li>Petit pectoral.</li><li>Clavicule (cal vicieux) : pince costo-claviculaire.</li><li>Tête humérale (abduction) : billot huméral sous la clavicule (${lr(30)}).</li></ul>` },
      { titre: "Tests", html: `<ul><li><b>Roos/EAST</b> : bras à 90° d'abduction, ouverture/fermeture des poings 3 min ; + si symptômes avant 3 min (${lr(31)}, ${lr(33)}).</li><li><b>Adson</b> (défilé interscalénique) : extension + rotation côté testé ; + si abolition du pouls radial ou symptômes à l'inspiration profonde (${lr(32)}).</li><li><b>Eden</b> (pince costo-claviculaire) : rétropulsion + abaissement de l'épaule en palpant le pouls radial 1 min ; + si symptômes ou pouls aboli/diminué (${lr(35)}).</li><li><b>Wright</b> (tête humérale) : pouls radial, abduction – flexion coude 90° puis hyper-abduction ; + si pouls aboli/diminué ou symptômes reproduits (${lr(34)}).</li></ul>` },
      { titre: "Diagnostic différentiel avec la NCB", html: `<p>Douleurs épaules/bras liées aux mouvements, paresthésies intermittentes C8-T1, pas de déficit neuro, ENG le plus souvent normale (${lr(6)}) ; symptômes vasculaires en plus (questions exam).</p>` }] },

  { id: "cerv-p-pt", zone: "cerv", titre: "Syndrome de Parsonage-Turner", court: "Atteinte non mécanique du plexus brachial : D+ +++ soudaine puis paralysie flasque (névralgie amyotrophiante).", src: ["cerv-r29", "cerv-r37", "cerv-r6", "cerv-syn"],
    resume: ["Neuropathie du plexus brachial : D+ ++ puis période flasque = <b>névralgie amyotrophiante</b>.", "D+ +++ soudaines du bras et de l'épaule, puis paralysie flasque de certains muscles (répartition inégale).", "Récupération spontanée dans <b>¾ des cas</b>, parfois très longue. Examens : EMG, IRM (D.D.)."],
    sections: [
      { titre: "Définition", html: `<p>Atteinte <b>non mécanique</b> du plexus brachial (${lr(29)}) ; neuropathie marquée par des douleurs ++ puis une période flasque = névralgie amyotrophiante (${lr(37)}).</p>` },
      { titre: "Clinique", html: `<ul><li>Douleurs +++ d'apparition soudaine du bras et de l'épaule ; paralysie flasque de certains muscles (répartition inégale) ; amyotrophies +++ ; récupération spontanée dans ¾ des cas mais peut être très longue (${lr(37)}).</li><li>Tableau des D.D. : névrite aiguë du plexus brachial = douleurs intenses cervicales, épaules, bras puis, après quelques jours, faiblesse marquée (le plus souvent C5-C6) et déclin de la douleur (${lr(6)}).</li><li>Touche souvent les hommes et les personnes vieillissantes (note de cours) ; synthèse : 40-60 ans.</li></ul>` },
      { titre: "Examens", html: `<p>EMG ; IRM pour les diagnostics différentiels (${lr(37)}) (synthèse : ex. rupture de coiffe, tendons intacts à l'IRM).</p>` },
      { titre: "Causes, évolution, kiné (synthèse)", html: `<p>Infection, trauma, chirurgie ; récupération en ± 2 ans ; kiné : renforcement musculaire, électrostimulation.</p>` }] }
  );

  // =====================================================================
  // QCM (texte brut)
  // =====================================================================
  let n = 0;
  const Q = (patho, chap, src, q, a, d, expl) => add("qcm", { id: "cerv-" + (++n), zone: "cerv", patho, chap, q, a, d, expl, src });
  const I = "cerv-ch-intro", E = "cerv-ch-etio", K = "cerv-ch-clinique", M = "cerv-ch-commune", T = "cerv-ch-trauma", G = "cerv-ch-imagerie",
    RA = "cerv-ch-radic", H = "cerv-ch-hd", RC = "cerv-ch-racines", AR = "cerv-ch-arthrose", TT = "cerv-ch-ttt", AU = "cerv-ch-autres";

  // --- Introduction, anatomie, épidémiologie
  Q("", I, "cerv-c2", "Quelles sont les fonctions principales du rachis cervical ?", ["Orienter la tête dans l'espace pour orienter la vision", "Supporter la tête"], ["Protéger l'artère carotide", "Assurer la respiration diaphragmatique", "Transmettre les charges du tronc au bassin"], "Diapo 2 : orientation de la tête dans l'espace pour orienter la vision, et support de la tête.");
  Q("", I, "cerv-c2", "Quelle est la région la plus mobile du rachis ?", ["Le rachis cervical"], ["Le rachis thoracique", "Le rachis lombaire", "La charnière lombo-sacrée"], "Le rachis cervical est la région la plus mobile, donc la plus vulnérable (arthrose…).");
  Q("cerv-p-radic", I, "cerv-c2", "Que signifie NCB ?", ["Névralgie cervico-brachiale"], ["Névrite cervico-bulbaire", "Neuropathie compressive brachiale", "Névralgie costo-brachiale"], "NCB = névralgie cervico-brachiale : D+ radiculaires du MS ± D+ cervicale, déficit moteur et/ou sensitif, diminution des ROT.");
  Q("cerv-p-radic", I, "cerv-c2", "Quels éléments font partie de la définition de la NCB ?", ["D+ radiculaires dans le MS", "Déficit moteur et/ou sensitif possible", "Diminution des ROT possible"], ["Fièvre obligatoire", "D+ cervicale obligatoirement présente", "Raideur matinale de plus de 30 min"], "D+ radiculaires dans le MS associée OU NON à une D+ cervicale : la cervicalgie n'est pas obligatoire.");
  Q("", I, "cerv-c3", "Une NCB peut être causée par…", ["Une cervicarthrose", "Une hernie discale (plus rare)"], ["Une cervicalgie commune", "Une céphalée de tension"], "Diapo 3 : cervicalgies communes vs NCB causées par une cervicarthrose ou une HD (plus rare).");
  Q("", I, "cerv-c3", "Les cervicalgies « symptomatiques » sont causées par une affection…", ["Inflammatoire", "Infectieuse", "Tumorale"], ["Posturale", "Musculaire de stress"], "Diapo 3 : cervicalgies symptomatiques = affection inflammatoire, infectieuse ou tumorale.");
  Q("cerv-p-radic", I, "cerv-c3", "Dans la NCB, quel est le symptôme majeur ?", ["La douleur"], ["Les paresthésies", "Le manque de force", "La raideur"], "Le symptôme majeur est la D+ ; paresthésies, troubles sensitifs et manque de force seulement dans certains cas.");
  Q("cerv-p-radic", I, "cerv-c3", "Concernant la position antalgique dans la NCB, le cours dit :", ["Il n'y a souvent pas de position antalgique"], ["Il y a toujours une position antalgique en flexion", "La position antalgique est la rotation controlatérale"], "Diapo 3 : souvent pas de position antalgique (patients qui n'arrivent pas à être bien).");
  Q("cerv-p-hd", I, "cerv-c3", "Pourquoi y a-t-il moins de hernies discales en cervical qu'en lombaire ?", ["Les processus unciformes protègent/maintiennent les disques"], ["Les disques cervicaux n'ont pas d'annulus", "Le rachis cervical porte plus de charges", "Il n'y a pas de noyau pulpeux en cervical"], "Note diapo 3 : les processus unciformes protègent les disques en cervical.");
  Q("", I, "cerv-c4", "Quels étages forment le rachis cervical supérieur ?", ["C0-C1", "C1-C2"], ["C3-C4", "C6-C7"], "Rachis cervical supérieur : C0-C1 et C1-C2 ; inférieur : C3 à C7.");
  Q("", I, "cerv-c4", "Où irradient typiquement les douleurs du rachis cervical inférieur ?", ["Vers les MS et les dorsales"], ["Vers le crâne", "Vers les MI", "Vers la mâchoire uniquement"], "Supérieur : D+ vers le crâne ; inférieur : D+ vers les MS et dorsales.");
  Q("", I, "cerv-c4", "Où irradient typiquement les douleurs du rachis cervical supérieur ?", ["Vers le crâne"], ["Vers les MS", "Vers la région interscapulaire", "Vers le moignon de l'épaule"], "Diapo 4 : rachis cervical supérieur → D+ vers le crâne.");
  Q("", I, "cerv-c4", "Qu'est-ce qu'une pathologie radiculaire, par opposition à une pathologie tronculaire ?", ["Une seule racine est touchée"], ["Plusieurs racines réunies en tronc nerveux sont touchées", "Seul le muscle est touché", "La moelle épinière est comprimée"], "Pathologie radiculaire = une seule racine ; tronculaire = tronc nerveux réunissant des fibres de plusieurs étages.");
  Q("", I, "cerv-c4", "Dans le canal carpien (nerf médian), où se trouvent les déficits ?", ["En aval de la compression"], ["En amont de la compression", "Dans tout le territoire C5 à T1"], "Compression tronculaire : rien en amont, atteinte en aval.");
  Q("cerv-p-commune", I, "cerv-c5", "Quel est le taux de rechute des cervicalgies ?", ["Près de 50 %"], ["Près de 10 %", "Près de 25 %", "Près de 90 %"], "Diapo 5 : taux de rechute près de 50 % (1 patient sur 2 reviendra).");
  Q("cerv-p-commune", I, "cerv-c5", "Quel est le pic d'apparition des cervicalgies ?", ["Entre 40 et 60 ans"], ["Entre 20 et 30 ans", "Après 70 ans", "Avant 15 ans"], "Diapo 5 : pic entre 40 et 60 ans.");
  Q("cerv-p-commune", I, "cerv-c5", "Quelles affirmations sur l'épidémiologie des cervicalgies sont exactes ?", ["Plus fréquentes chez la femme", "Pas rares chez l'enfant et l'adolescent", "La plupart des gens en présenteront une au cours de leur vie"], ["Plus fréquentes chez l'homme", "Exceptionnelles avant 18 ans"], "Diapo 5.");

  // --- Physiopathologie, étiologies
  Q("", E, "cerv-c6", "Pourquoi la région cervicale joue-t-elle un rôle dans la régulation du tonus et des réflexes posturaux ?", ["Elle est très riche en capteurs proprioceptifs"], ["Elle contient le centre respiratoire", "Elle est peu mobile", "Elle ne contient que des muscles phasiques"], "Diapo 6 : région très riche en capteurs proprioceptifs.");
  Q("", E, "cerv-c6", "Quels facteurs sont souvent invoqués (mais pas toujours mis en évidence) dans la physiopathologie de la cervicalgie ?", ["Traumatiques", "Microtraumatiques", "Positionnels"], ["Génétiques exclusivement", "Alimentaires"], "Diapo 6.");
  Q("", E, "cerv-c7", "Parmi ces causes fréquentes, lesquelles sont des pathologies discales ?", ["Discarthrose", "Tassement, bombement", "Hernie discale"], ["Arthrose facettaire", "Torticolis"], "Diapo 7 : pathologie discale = dégénérescence, tassement/bombement, discarthrose, HD. L'arthrose facettaire est une pathologie dégénérative.");
  Q("", E, "cerv-c7", "Quelles pathologies dégénératives sont citées comme causes fréquentes de cervicalgie ?", ["Arthrose facettaire", "Uncarthrose, uncodiscarthrose"], ["Spondylarthrite ankylosante", "Arthrite septique"], "Diapo 7. La SPA est une cause rare, l'arthrite septique une cause rare mais grave.");
  Q("", E, "cerv-c8", "Quelles sont les pathologies fonctionnelles citées comme causes fréquentes ?", ["Dysfonction articulaire", "Contractures musculaires", "Syndrome whiplash"], ["Polyarthrite rhumatoïde", "Hématome épidural"], "Diapo 8.");
  Q("cerv-p-trauma", E, "cerv-c8", "Le syndrome whiplash correspond à…", ["Le « coup du lapin »"], ["Une hernie discale C6-C7", "Une fracture de Jefferson", "Un torticolis congénital"], "Diapo 8 : syndrome whiplash = le coup du lapin, très complexe à soigner, composante émotionnelle importante.");
  Q("", E, "cerv-c8", "Quelles sont les causes RARES (non graves) de cervicalgie ?", ["Polyarthrite rhumatoïde", "Spondylarthrite ankylosante", "Arthrites microcristallines"], ["Tumeurs vertébrales", "Dissection de l'artère vertébrale"], "Diapo 8 : causes rares ; tumeurs et dissection sont rares MAIS graves (diapo 9).");
  Q("", E, "cerv-c9", "Lesquelles sont des causes rares mais graves de cervicalgie ?", ["Discite", "Hématome épidural", "Dissection de l'artère vertébrale"], ["Arthrose facettaire", "Contracture du trapèze"], "Diapo 9 : tumeurs vertébrales, discite, arthrite septique, hématome épidural, pathologie de l'artère vertébrale (anévrisme, dissection).");
  Q("", E, "cerv-c9", "Selon la diapo, quelle artère est en cause parmi les causes rares mais graves ?", ["L'artère vertébrale"], ["L'aorte abdominale", "L'artère fémorale", "L'artère radiale"], "Diapo 9 : pathologie de l'artère vertébrale (anévrisme, dissection). La réponse d'étudiant parlant de l'aorte est une erreur.");

  // --- Clinique, bilans
  Q("", K, "cerv-c10", "Comment s'installent la cervicalgie et la NCB ?", ["De façon brutale ou progressive"], ["Toujours brutalement", "Toujours progressivement"], "Diapo 10 : installation brutale (ex. hernie après un mauvais mouvement) ou progressive (ex. arthrose).");
  Q("", K, "cerv-c10", "Vers où peuvent irradier les douleurs cervicales ?", ["Vers le crâne", "Vers la scapula (bord interne ou région interscapulaire)", "Vers le moignon de l'épaule ou le MS"], ["Vers le genou", "Vers le pied"], "Diapo 10.");
  Q("", K, "cerv-c10", "Que faut-il faire si le patient décrit des irradiations ?", ["Un bilan neurologique"], ["Rien de plus", "Une manipulation immédiate", "Un test de Lasègue cervical systématique sans bilan"], "Diapo 10 (note) : si irradiations → bilan neuro ; sans irradiation, il est inutile.");
  Q("cerv-p-hd", K, "cerv-c10", "Quelle attitude antalgique adopte souvent un patient avec une hernie discale cervicale ?", ["Bras au-dessus de la tête"], ["Bras le long du corps en rotation interne", "Tête en extension maximale", "Coude tendu derrière le dos"], "Le bras au-dessus de la tête raccourcit le plexus brachial et soulage le nerf.");
  Q("", K, "cerv-c11", "Les douleurs projetées (referred pain) cervicales sont d'origine…", ["Facettaire", "Discale"], ["Exclusivement musculaire", "Exclusivement cutanée"], "Diapo 11 : douleurs projetées d'origine facettaire ou discale, à distance de la pathologie.");
  Q("cerv-p-hd", K, "cerv-c11", "Selon la note de la diapo 11, une hernie C6-C7 donne des D+ à ces étages mais sûrement aussi…", ["En interscapulaire"], ["Dans le crâne en casque", "Dans la mâchoire", "Au genou"], "Diapo 11.");
  Q("cerv-p-commune", K, "cerv-c12", "Évolution habituelle d'une cervicalgie aiguë ?", ["Guérison spontanée et rapide en principe, mais D+ prolongées modérées fréquentes"], ["Chronicisation systématique", "Chirurgie dans la moitié des cas"], "Diapo 12. Rechute possible.");
  Q("", K, "cerv-c13", "Les yellow flags en cervical…", ["Ne semblent pas validés formellement, mais le principe reste identique à la lombalgie"], ["Sont validés et différents de la lombalgie", "N'ont aucune importance"], "Diapo 13.");
  Q("cerv-p-trauma", K, "cerv-c13", "Un an après un whiplash, quelle proportion de patients se plaint encore ?", ["La moitié"], ["Un quart", "10 %", "Aucun"], "Diapo 13 : un an après le trauma, la moitié des patients se plaignent encore.");
  Q("cerv-p-trauma", K, "cerv-c13", "Dans le whiplash, l'importance de l'impact…", ["Ne semble pas être un facteur péjoratif"], ["Est le principal facteur pronostique", "Est corrélée à la durée des douleurs"], "Diapo 13.");
  Q("", K, "cerv-c14", "Quels red flags la prof demande-t-elle de retenir ?", ["Les traumatismes", "PR, femmes enceintes, trisomie 21 (hyperlaxité du rachis cervical haut)", "Les métastases osseuses (plus rares en cervical)"], ["Le stress au travail", "La cervicalgie de moins de 10 jours"], "Diapo 14 : retenir traumatismes ; PR/grossesse/trisomie 21 → hyperlaxité C0-C1-C2 ; métastases osseuses.");
  Q("", K, "cerv-c14", "Dans le tableau des red flags, quel risque est associé à la polyarthrite rhumatoïde ?", ["Disjonction atloïdo-axoïdienne"], ["Infarctus du myocarde", "Zona", "Métastase osseuse"], "Diapo 14.");
  Q("", K, "cerv-c14", "Une sensation de déchirure cervicale doit faire craindre…", ["Une dissection artérielle (carotidienne, vertébrale)"], ["Une contracture du trapèze", "Une névralgie d'Arnold", "Une arthrose facettaire"], "Diapo 14.");
  Q("", K, "cerv-c14", "Douleur thoracique concomitante, sueurs, dyspnée : quel risque ?", ["Infarctus du myocarde"], ["Hernie discale", "Défilé thoracique", "Whiplash"], "Diapo 14.");
  Q("", K, "cerv-c14", "Fièvre, immunodépresseurs, diabète, addictions orientent vers…", ["Une infection"], ["Une arthrose", "Une métastase", "Une dissection"], "Diapo 14.");
  Q("", K, "cerv-c14", "Quels cancers viscéraux ostéophiles sont cités dans les red flags cervicaux ?", ["Sein", "Rein", "Thyroïde", "Prostate", "Poumon"], ["Pancréas", "Peau"], "Diapo 14 : sein, rein, thyroïde, prostate, poumon → métastase osseuse.");
  Q("", K, "cerv-c14", "Quels risques sont associés aux traumatismes dans le tableau des red flags ?", ["Lésions ligamentaires", "Fractures", "Luxation", "Hernie discale"], ["Zona", "Infarctus"], "Diapo 14.");

  // --- Cervicalgie commune, articulaires postérieures, Arnold
  Q("cerv-p-commune", M, "cerv-c15", "Étude de 143 cervicalgies chroniques : quelle origine est la plus fréquente ?", ["Les articulaires postérieures (55 %)"], ["Discale (16 %)", "C1-C2 (9 %)", "Indéterminée (30 %)"], "Diapo 15 : 16 % discale, 55 % articulaires postérieures, 9 % C1-C2, 30 % indéterminée.");
  Q("cerv-p-commune", M, "cerv-c15", "Dans cette étude, quel pourcentage d'origine discale ?", ["16 %"], ["55 %", "30 %", "9 %"], "Diapo 15.");
  Q("cerv-p-commune", M, "cerv-c15", "Dans cette étude, quelle proportion reste d'origine indéterminée ?", ["30 %"], ["9 %", "16 %", "55 %"], "Diapo 15 : 30 % d'origine indéterminée.");
  Q("cerv-p-commune", M, "cerv-c15", "Dans cette étude, quelle proportion provient de C1-C2 ?", ["9 %"], ["16 %", "30 %", "55 %"], "Diapo 15.");
  Q("cerv-p-commune", M, "cerv-c16", "Définition de la cervicalgie commune ?", ["Aucune lésion ou cause avérée ne peut être retenue"], ["Hernie discale confirmée à l'IRM", "Arthrose facettaire responsable prouvée", "Atteinte d'une racine"], "Diapo 16.");
  Q("cerv-p-commune", M, "cerv-c16", "Quels muscles sont cités comme douloureux dans la cervicalgie commune ?", ["Trapèze", "Élévateur de la scapula", "Rhomboïdes", "Scalènes, SCOM"], ["Deltoïde", "Grand dorsal"], "Diapo 16.");
  Q("cerv-p-commune", M, "cerv-c16", "Quels facteurs favorisent la contracture musculaire ?", ["Le froid", "Le stress"], ["La chaleur", "Le repos au lit"], "Diapo 16 : froid, stress ++++.");
  Q("cerv-p-commune", M, "cerv-c17", "Dans la cervicalgie commune, la douleur est surtout présente en…", ["Extension"], ["Flexion", "Compression axiale", "Traction"], "Diapo 17 : douleur surtout en extension (convergence facettaire) ; peu ou pas en flexion.");
  Q("cerv-p-commune", M, "cerv-c17", "Cervicalgie commune : que donne la latéroflexion ?", ["Douleur du même côté et traction du côté opposé"], ["Douleur du côté opposé uniquement", "Aucune douleur", "Radiculalgie dans le bras"], "Diapo 17.");
  Q("cerv-p-commune", M, "cerv-c17", "Cervicalgie commune : quelle combinaison est la plus douloureuse ?", ["Extension + latéroflexion + rotation du même côté"], ["Flexion + latéroflexion + rotation opposée", "Flexion pure", "Traction axiale"], "Diapo 17.");
  Q("cerv-p-commune", M, "cerv-c17", "Quels signes sont ABSENTS dans la cervicalgie commune ?", ["Douleur à la compression", "Radiculalgie", "Anomalie à l'examen de l'épaule"], ["Douleur en extension", "Douleur en rotation du même côté"], "Diapo 17 : pas de D+ à la compression, absence de radiculalgie, examen de l'épaule normal.");
  Q("cerv-p-commune", M, "cerv-c17", "Comment écarter une origine scapulaire chez un patient cervicalgique ?", ["Faire les différents mouvements de l'épaule : sans D+, on peut écarter l'épaule"], ["Commencer directement par le test de Neer", "Faire une IRM d'épaule systématique"], "Note diapo 17.");
  Q("cerv-p-commune", M, "cerv-c18", "Cervicalgie commune aiguë : durée maximale des anti-inflammatoires ?", ["Pas au-delà de 10 jours"], ["3 mois", "6 semaines", "Sans limite"], "Diapo 18.");
  Q("cerv-p-commune", M, "cerv-c18", "Cervicalgie commune aiguë : faut-il un collier cervical ?", ["Non"], ["Oui, rigide 6 semaines", "Oui, semi-rigide en permanence"], "Diapo 18 : pas de collier (fonte musculaire, perte du schéma corporel, kinésiophobie).");
  Q("cerv-p-commune", M, "cerv-c18", "Quelles techniques kiné sont citées pour la cervicalgie commune aiguë ?", ["Trigger points, stretching doux", "Mobilisations articulaires", "Proprioception", "Renforcement musculaire progressif"], ["Manipulation à haute vélocité systématique", "Immobilisation stricte"], "Diapo 18.");
  Q("cerv-p-commune", M, "cerv-c18", "Si une cervicalgie commune ne va pas mieux vers J11-J12, que faire ?", ["Renvoyer au médecin"], ["Poser un collier rigide", "Continuer indéfiniment le même traitement"], "Note diapo 18.");
  Q("cerv-p-commune", M, "cerv-c18", "Quels étirements sont plus efficaces que les étirements passifs selon la note de cours ?", ["CRAC ou CR (contracté-relâché)"], ["Balistiques", "Aucun étirement"], "Note diapo 18.");
  Q("cerv-p-commune", M, "cerv-c19", "Dans la cervicalgie chronique, où trouve-t-on le plus de preuves ?", ["La rééducation par l'exercice"], ["Le collier cervical", "Les manipulations", "Le repos"], "Diapo 19 : rééducation par l'exercice, renforcement isométrique, rééducation proprioceptive.");
  Q("cerv-p-commune", M, "cerv-c19", "Quel type de renforcement est cité pour la cervicalgie chronique ?", ["Isométrique"], ["Pliométrique", "Excentrique maximal"], "Diapo 19.");
  Q("", M, "cerv-c20", "Syndrome des articulaires postérieures : quelles affirmations sont exactes ?", ["La palpation des articulaires postérieures n'est pas assez spécifique", "L'imagerie n'est pas corrélée à la clinique", "Une arthrose visible ne permet pas d'affirmer sa responsabilité"], ["L'imagerie suffit au diagnostic", "La palpation est le test de référence"], "Diapo 20 : dissociation radio-clinique.");
  Q("cerv-p-arnold", M, "cerv-c21", "Le nerf d'Arnold correspond à…", ["La branche médiale du rameau dorsal de C2"], ["La branche ventrale de C5", "Le nerf phrénique", "Le rameau dorsal de C7"], "Diapo 21.");
  Q("cerv-p-arnold", M, "cerv-c21", "Le nerf d'Arnold est essentiellement…", ["Sensitif"], ["Moteur", "Végétatif", "Mixte à prédominance motrice"], "Diapo 21.");
  Q("cerv-p-arnold", M, "cerv-c21", "Topographie typique de la névralgie d'Arnold ?", ["Douleur « en casque » dans un hémi-crâne, unilatérale le plus souvent"], ["Douleur bilatérale en bandeau frontal", "Douleur dans la joue et l'œil", "Douleur dans le bras jusqu'au pouce"], "Diapo 21. Elle ne descend pas dans les yeux ni la joue.");
  Q("cerv-p-arnold", M, "cerv-c21", "Quels symptômes peuvent accompagner une névralgie d'Arnold ?", ["Troubles visuels", "Acouphènes", "Vertiges, nausées", "Congestion nasale"], ["Abolition du réflexe tricipital", "Paralysie du deltoïde"], "Diapo 21 : connexions avec les nerfs crâniens.");
  Q("cerv-p-arnold", M, "cerv-c21", "Quelles causes de névralgie d'Arnold sont citées ?", ["Contractures musculaires", "Arthrose", "Posturales (travail de bureau)"], ["Hernie C6-C7", "Côte cervicale"], "Diapo 21.");
  Q("cerv-p-arnold", M, "cerv-c21", "Qu'est-ce qui distingue une céphalée de tension d'une névralgie d'Arnold ?", ["Pas de facteur neuro, plutôt le stress, souvent bilatérale"], ["Toujours unilatérale en casque", "Toujours associée à un déficit moteur"], "Note diapo 21.");

  // --- Traumatique
  Q("cerv-p-trauma", T, "cerv-c22", "Trauma de la colonne cervicale HAUTE : quels signes à l'anamnèse ?", ["Nausées, vomissements", "Vertiges", "Céphalées"], ["Troubles sensitifs dans les membres", "Abolition du réflexe achilléen"], "Diapo 22 ; les troubles sensitifs des membres concernent la colonne basse.");
  Q("cerv-p-trauma", T, "cerv-c22", "Trauma de la colonne cervicale BASSE : quel signe à l'anamnèse ?", ["Troubles sensitifs dans les membres"], ["Vomissements", "Céphalées en casque"], "Diapo 22.");
  Q("cerv-p-trauma", T, "cerv-c22", "Pourquoi un trauma du rachis cervical supérieur est-il plus dangereux ?", ["Le tronc cérébral est proche"], ["Il y a plus de disques", "Il est moins mobile"], "Note diapo 22.");
  Q("cerv-p-trauma", T, "cerv-c23", "Sur une radiographie cervicale de profil, combien de lignes suit-on ?", ["6"], ["4", "3", "8"], "Diapo 23 : tissus mous, mur antérieur, mur postérieur, massifs articulaires, partie postérieure des lames, épineuses.");
  Q("cerv-p-trauma", T, "cerv-c23", "Le canal rachidien se situe entre quelles lignes ?", ["Entre la 3e et la 5e ligne"], ["Entre la 1re et la 2e", "Entre la 5e et la 6e", "Entre la 2e et la 3e"], "Diapo 23.");
  Q("cerv-p-trauma", T, "cerv-c23", "Si les symptômes neurologiques sont très marqués après un trauma…", ["On passe directement au scanner ou à l'IRM"], ["On fait d'abord une radio standard", "On ne fait aucune imagerie"], "Note diapo 23.");
  Q("cerv-p-trauma", T, "cerv-c24", "Imagerie d'un trauma de la colonne cervicale haute ?", ["Cliché dynamique centré sur C1-C2", "Cliché de profil ou de face bouche ouverte", "Scanner – IRM"], ["Échographie", "Scintigraphie en première intention"], "Diapo 24.");
  Q("cerv-p-trauma", T, "cerv-c25", "Fracture de Jefferson : quel seuil de latéralisation des masses signe la rupture du ligament transverse ?", ["Plus de 8 mm"], ["Plus de 2 mm", "Plus de 15 mm", "Plus de 4 mm"], "Diapo 25 : > 8 mm → ligament transverse rompu → instabilité.");
  Q("cerv-p-trauma", T, "cerv-c25", "La fracture de Jefferson concerne…", ["C1 (atlas)"], ["C2 (dent)", "C7", "C5"], "Diapo 25 : fracture de C1.");
  Q("cerv-p-trauma", T, "cerv-c25", "Quels traitements sont cités pour les fractures de C1 ?", ["Ostéosynthèse de C1", "Fusion C1-C2", "Halo-vest"], ["Prothèse discale", "Collier mousse 3 jours"], "Diapo 25.");
  Q("cerv-p-trauma", T, "cerv-c26", "Quelle est la fracture la plus fréquente de la colonne cervicale haute ?", ["La fracture de l'odontoïde"], ["La fracture de Jefferson", "La fracture de l'épineuse de C7"], "Diapo 26.");
  Q("cerv-p-trauma", T, "cerv-c26", "Combien de classifications sont citées pour la fracture de l'odontoïde ?", ["3"], ["2", "5"], "Diapo 26.");
  Q("cerv-p-trauma", T, "cerv-c26", "De quoi dépend le choix du traitement d'une fracture de l'odontoïde ?", ["Du type de fracture (classification)", "Des facteurs de risque du patient (âge, ostéoporose, tabac…)"], ["De la couleur des cheveux", "Uniquement du souhait du kiné"], "Diapo 26.");
  Q("cerv-p-trauma", T, "cerv-c26", "Quel est le désavantage principal de la fixation C1-C2 ?", ["La limitation importante de la rotation"], ["La perte de la flexion lombaire", "Le risque de pseudarthrose de L5"], "Diapo 26. Souvent seule option en cas de diagnostic tardif.");
  Q("cerv-p-trauma", T, "cerv-c26", "Pourquoi fait-on une fusion C1-C2 plutôt qu'un vissage antérieur de C2 en cas de diagnostic tardif ?", ["Le vissage antérieur n'est plus possible"], ["La fusion préserve la rotation", "La fusion évite toute pseudarthrose à coup sûr"], "Note diapo 26.");
  Q("cerv-p-trauma", T, "cerv-c27", "Chez le sujet âgé, quel est le risque d'une fracture de l'odontoïde ?", ["La pseudarthrose"], ["L'ossification hétérotopique du deltoïde", "La hernie discale lombaire"], "Diapo 27.");
  Q("cerv-p-trauma", T, "cerv-c27", "Une pseudarthrose non traitée peut engendrer…", ["Un tissu inflammatoire de granulation → compression neurologique"], ["Une guérison spontanée certaine", "Une hyperlaxité lombaire"], "Diapo 27.");
  Q("cerv-p-trauma", T, "cerv-c27", "Quelle intervention améliore le taux de consolidation ?", ["L'arthrodèse postérieure C1-C2"], ["Le halo-vest seul", "L'abstention"], "Diapo 27.");
  Q("cerv-p-trauma", T, "cerv-c27", "À long terme, la pseudarthrose instable peut provoquer…", ["Une myélopathie déficitaire"], ["Une névralgie d'Arnold", "Un syndrome du canal carpien"], "Diapo 27.");

  // --- Imagerie
  Q("cerv-p-commune", G, "cerv-c29", "Cervicalgie simple (pas de trauma, pas de signe d'alerte ni de radiculalgie, moins de 3 mois) : quelle imagerie ?", ["Aucune imagerie"], ["Radio standard", "Scanner", "IRM"], "Diapo 29.");
  Q("", G, "cerv-c29", "Quelles situations justifient des radios standards ?", ["Cervicalgie post-traumatique", "Cervicalgie avec signe d'alerte", "Cervicalgie évoluant depuis plus de 3 mois"], ["Cervicalgie simple de 10 jours", "Toute cervicalgie dès le 1er jour"], "Diapo 29 : il suffit d'UN des signes (« ou »).");
  Q("", G, "cerv-c29", "Pour demander des radios standards, il faut…", ["Au moins UN des critères (trauma OU signe d'alerte OU plus de 3 mois)"], ["Les trois critères réunis", "Deux critères sur trois"], "Note diapo 29 : ce sont des « ou » et non des « et ».");
  Q("cerv-p-radic", G, "cerv-c30", "Radiculalgie du MS associée à une cervicalgie ou une dorsalgie haute : quel examen ?", ["Scanner"], ["Échographie", "Aucun examen", "Scintigraphie"], "Diapo 30.");
  Q("cerv-p-radic", G, "cerv-c30", "Radiculalgie avec scanner non contributif : quel examen ?", ["IRM"], ["Radio standard", "Échographie"], "Diapo 30.");
  Q("", G, "cerv-c31", "Intérêt de l'échographie dans la cervicalgie ?", ["Sans intérêt"], ["Examen de première intention", "Examen de référence de la hernie"], "Diapo 31.");
  Q("", G, "cerv-c31", "Dans quel cadre utilise-t-on plutôt la scintigraphie osseuse ?", ["Bilan d'extension d'une néoplasie"], ["Cervicalgie commune aiguë", "Hernie discale cervicale"], "Diapo 31.");
  Q("", G, "cerv-c31", "Quels critères orientent vers un EMG ?", ["D+ et troubles sensitifs du MS sans territoire radiculaire", "Pas de territoire tronculaire périphérique", "Évolution depuis plus de 3 mois", "Scanner/IRM normal"], ["Cervicalgie simple de 5 jours", "Trauma avec fracture visible"], "Diapo 31.");
  Q("", G, "cerv-c32", "Quels sont les objectifs de l'exploration EMG ?", ["Confirmer ou infirmer l'atteinte neurologique", "Préciser le site lésionnel", "Établir la sévérité et l'évolution", "Permettre le suivi neurologique"], ["Visualiser le disque", "Mesurer la densité osseuse"], "Diapo 32.");

  // --- Radiculopathie : définition, causes, D.D.
  Q("cerv-p-radic", RA, "cerv-r2", "Quel est le synonyme de radiculopathie cervicale ?", ["NCB"], ["Névralgie d'Arnold", "Défilé thoracique", "Cervicalgie commune"], "Diapo 2.");
  Q("cerv-p-radic", RA, "cerv-r3", "Quelles étiologies de radiculopathie sont citées ?", ["HD", "Unco-discarthrose", "Traumatique", "Tumoral"], ["Torticolis", "Céphalée de tension"], "Diapo 3.");
  Q("cerv-p-radic", RA, "cerv-r4", "Quelle est la cause la plus fréquente de radiculopathie cervicale ?", ["La sténose foraminale (jusqu'à 75 % des cas)"], ["La tumeur vertébrale", "Le zona", "La fracture de l'odontoïde"], "Diapo 4.");
  Q("cerv-p-radic", RA, "cerv-r4", "Les ostéophytes uncovertébraux compriment la racine…", ["Depuis l'avant"], ["Depuis l'arrière", "Depuis le haut"], "Diapo 4 : uncovertébrales → avant ; facettaires → arrière.");
  Q("cerv-p-radic", RA, "cerv-r4", "Les ostéophytes facettaires compriment la racine…", ["Depuis l'arrière"], ["Depuis l'avant", "Depuis le bas uniquement"], "Diapo 4.");
  Q("cerv-p-radic", RA, "cerv-r4", "La sténose foraminale résulte d'une combinaison de facteurs…", ["Ostéo-disco-ligamentaires"], ["Uniquement musculaires", "Vasculaires"], "Diapo 4.");
  Q("cerv-p-radic", RA, "cerv-r6", "Dans le syndrome de compression d'un nerf périphérique (canal carpien), les ROT sont…", ["Normaux"], ["Abolis", "Vifs et diffusés"], "Diapo 6 : hypoesthésie et parésie dans la zone d'innervation, ROT normaux, ENG pathologique.");
  Q("cerv-p-radic", RA, "cerv-r6", "Lésion de la coiffe des rotateurs vs radiculopathie : qu'est-ce qui est normal dans la lésion de coiffe ?", ["Fonctions sensorielles", "ROT"], ["Amplitudes douloureuses de l'épaule", "Mobilité active sans douleur"], "Diapo 6 : douleurs aux mouvements de l'épaule, sensibilité et ROT normaux.");
  Q("cerv-p-radic", RA, "cerv-r6", "Quel diagnostic différentiel associe douleurs neuropathiques dermatomales et éruption vésiculeuse ?", ["Le zona"], ["Le défilé thoracique", "La coiffe des rotateurs"], "Diapo 6.");
  Q("cerv-p-tos", RA, "cerv-r6", "Syndrome du défilé thoracobrachial dans le tableau des D.D. : quelles paresthésies ?", ["Intermittentes C8-T1"], ["Permanentes C5", "Dans le territoire d'Arnold"], "Diapo 6 : pas de déficit neuro, ENG le plus souvent normale.");
  Q("cerv-p-radic", RA, "cerv-r6", "Selon la note de cours, comment différencier radiculalgie et canal carpien ?", ["Mettre la colonne cervicale dans différents sens : la D+ change dans la radiculalgie, pas dans le canal carpien"], ["Faire une radio du poignet", "Tester le réflexe achilléen"], "Note diapo 6.");
  Q("cerv-p-pt", RA, "cerv-r6", "Névrite aiguë du plexus brachial : quelle zone est le plus souvent touchée par la faiblesse ?", ["C5-C6"], ["C8-T1", "C2"], "Diapo 6.");

  // --- Hernie discale cervicale
  Q("cerv-p-hd", H, "cerv-r7", "Quelle population est typiquement touchée par la hernie discale cervicale ?", ["Adultes jeunes"], ["Personnes âgées uniquement", "Enfants"], "Diapo 7.");
  Q("cerv-p-hd", H, "cerv-r7", "Quelle hernie cervicale est la plus fréquente ?", ["DIV C6/C7 (racine C7)"], ["DIV C4/C5 (racine C5)", "DIV C7/D1 (racine C8)", "DIV C2/C3"], "Diapo 7.");
  Q("cerv-p-hd", H, "cerv-r7", "Une hernie du DIV C5/C6 irrite quelle racine ?", ["C6"], ["C5", "C7", "C4"], "Diapo 7 : la racine porte le numéro de la vertèbre inférieure (C5/C6 → C6).");
  Q("cerv-p-hd", H, "cerv-r7", "Quels facteurs déclenchants de la HD cervicale sont cités ?", ["Aucun", "Port de charges lourdes", "Traumatisme cervical"], ["Froid", "Infection virale"], "Diapo 7.");
  Q("cerv-p-hd", H, "cerv-r8", "Quelles caractéristiques de la dorsalgie haute dans la HD cervicale ?", ["Intense et latéralisée", "Installation rapide", "Non soulagée par AINS et antalgiques", "Plus importante en fin de journée, augmentée à la toux"], ["Soulagée par les AINS", "Lente et fluctuante"], "Diapo 8.");
  Q("cerv-p-hd", H, "cerv-r8", "Comment est la douleur du bras dans la HD cervicale ?", ["De localisation imprécise mais intense"], ["Précise mais faible", "Absente"], "Diapo 8.");
  Q("cerv-p-hd", H, "cerv-r8", "Quels signes neurologiques dans la HD cervicale ?", ["Troubles sensitifs dans la main", "Diminution des ROT", "Parésie musculaire"], ["Signe de Babinski obligatoire", "Hyperréflexie"], "Diapo 8.");
  Q("cerv-p-hd", H, "cerv-r9", "Quelles manœuvres réveillent la dorsalgie et la radiculalgie de la HD ?", ["Manœuvre de Valsalva", "Flexion cervicale maximale", "Manœuvre fermant le trou de conjugaison", "Compression cervicale"], ["Traction cervicale", "Bras sur la tête"], "Diapo 9. Le bras sur la tête (Bakody) SOULAGE.");
  Q("cerv-p-hd", H, "cerv-r10", "Quelles sont la sensibilité et la spécificité du test de Spurling (diapo) ?", ["Sensibilité 50 %, spécificité 86 %"], ["Sensibilité 86 %, spécificité 50 %", "Sensibilité 46 %, spécificité 85 %", "Sensibilité 90 %, spécificité 90 %"], "Diapo 10 → valeur clinique modérée. 46/85 = Bakody.");
  Q("cerv-p-hd", H, "cerv-r10", "Comment réaliser le Spurling ?", ["Extension + inclinaison côté douloureux (parfois + rotation côté douloureux), compression axiale si pas de D+"], ["Flexion + inclinaison côté sain", "Traction axiale bras sur la tête", "Rotation controlatérale seule"], "Diapo 10.");
  Q("cerv-p-hd", H, "cerv-r10", "Quand le Spurling est-il positif ?", ["S'il reproduit ou aggrave la D+ du patient"], ["S'il diminue la D+", "S'il provoque une douleur controlatérale à la nuque seulement"], "Diapo 10.");
  Q("cerv-p-hd", H, "cerv-r10", "Quelle est la valeur clinique du Spurling ?", ["Modérée"], ["Excellente", "Nulle"], "Diapo 10.");
  Q("cerv-p-hd", H, "cerv-r11", "Quel est l'autre nom du signe de Bakody ?", ["Shoulder abduction sign"], ["Empty can test", "Upper limb tension test", "Signe de Lhermitte"], "Diapo 11.");
  Q("cerv-p-hd", H, "cerv-r11", "Quand le signe de Bakody est-il positif ?", ["Si la manœuvre diminue les symptômes"], ["Si la manœuvre augmente les symptômes", "Si le pouls radial disparaît"], "Diapo 11 : il faut donc une douleur de base.");
  Q("cerv-p-hd", H, "cerv-r11", "Sensibilité et spécificité du signe de Bakody ?", ["46 % et 85 %"], ["50 % et 86 %", "85 % et 46 %"], "Diapo 11.");
  Q("cerv-p-hd", H, "cerv-r11", "Le signe de Bakody explore…", ["Une atteinte du plexus brachial ou une radiculopathie C4 à C6"], ["Une radiculopathie C8", "Une névralgie d'Arnold", "Un défilé costo-claviculaire"], "Diapo 11.");

  // --- Racines
  Q("cerv-p-radic", RC, "cerv-r12", "Racine C5 : quel disque est en cause ?", ["C4-C5"], ["C5-C6", "C6-C7"], "Diapo 12 : C5 ne peut être comprimée que sur le DIV C4-C5.");
  Q("cerv-p-radic", RC, "cerv-r12", "Territoire sensitif de C5 ?", ["Région du V deltoïdien"], ["Majeur", "Pouce et index", "Auriculaire"], "Diapo 12.");
  Q("cerv-p-radic", RC, "cerv-r12", "Irritation douloureuse de C5 ?", ["Face latérale de l'épaule et du bras, pas sous le coude"], ["Bord cubital de l'avant-bras", "Face dorsale de l'avant-bras", "Bord radial de l'avant-bras"], "Diapo 12.");
  Q("cerv-p-radic", RC, "cerv-r12", "Muscles testés pour C5 ?", ["Deltoïde", "Biceps brachial"], ["Triceps", "Interosseux"], "Diapo 12.");
  Q("cerv-p-radic", RC, "cerv-r12", "Réflexe de C5 ?", ["Bicipital"], ["Tricipital", "Aucun", "Achilléen"], "Diapo 12 : bicipital (C5, C6).");
  Q("cerv-p-radic", RC, "cerv-r13", "Racine C6 : territoire sensitif ?", ["Bord radial du bras, éminence thénar, pouce et index"], ["Majeur", "Annulaire et auriculaire", "V deltoïdien"], "Diapo 13.");
  Q("cerv-p-radic", RC, "cerv-r13", "Racine C6 : réflexes ?", ["Stylo-radial", "Bicipital"], ["Tricipital", "Rotulien"], "Diapo 13.");
  Q("cerv-p-radic", RC, "cerv-r13", "Racine C6 : irritation douloureuse ?", ["Face postéro-latérale du bras, bord radial de l'avant-bras"], ["Face postérieure du bras et dorsale de l'avant-bras", "Face postéro-interne du bras"], "Diapo 13.");
  Q("cerv-p-radic", RC, "cerv-r13", "Racine C6 : muscle testé ?", ["Biceps brachial (avec C5)"], ["Triceps", "Fléchisseurs des doigts"], "Diapo 13.");
  Q("cerv-p-radic", RC, "cerv-r14", "Racine C7 : territoire sensitif ?", ["Le majeur"], ["Le pouce", "L'auriculaire", "Le V deltoïdien"], "Diapo 14.");
  Q("cerv-p-radic", RC, "cerv-r14", "Racine C7 : réflexe ?", ["Tricipital"], ["Bicipital", "Stylo-radial", "Aucun"], "Diapo 14.");
  Q("cerv-p-radic", RC, "cerv-r14", "Racine C7 : muscles testés ?", ["Triceps", "Fléchisseur du poignet", "Extenseur des doigts"], ["Deltoïde", "Interosseux"], "Diapo 14.");
  Q("cerv-p-radic", RC, "cerv-r14", "Racine C7 : quel disque est en cause ?", ["C6-C7"], ["C7-D1", "C5-C6"], "Diapo 14.");
  Q("cerv-p-radic", RC, "cerv-r15", "Racine C8 : quel réflexe ?", ["Aucun"], ["Tricipital", "Stylo-radial", "Bicipital"], "Diapo 15 : réflexe aucun !");
  Q("cerv-p-radic", RC, "cerv-r15", "Racine C8 : territoire sensitif ?", ["Bord cubital de l'avant-bras, hypothénar, annulaire, auriculaire"], ["Pouce et index", "Majeur seul", "V deltoïdien"], "Diapo 15.");
  Q("cerv-p-radic", RC, "cerv-r15", "Racine C8 : muscles testés ?", ["Fléchisseurs des doigts", "Interosseux"], ["Deltoïde", "Biceps"], "Diapo 15.");
  Q("cerv-p-radic", RC, "cerv-r15", "Racine C8 : quel disque est en cause ?", ["C7-D1"], ["C6-C7", "C8-D1"], "Diapo 15.");
  Q("cerv-p-radic", RC, "cerv-r16", "Selon Murphy et al., chez quel pourcentage des radiculopathies cervicales la douleur ne suit pas les dermatomes ?", ["69,7 %"], ["10 %", "30 %", "95 %"], "Diapo 16.");
  Q("cerv-p-radic", RC, "cerv-r16", "Dans un dynatome, qu'est-ce qui reste identique au schéma de la racine ?", ["Les muscles et les réflexes"], ["La localisation exacte de la douleur", "Le territoire de paresthésies"], "Note diapo 16.");

  // --- Arthrose
  Q("cerv-p-arthrose", AR, "cerv-r17", "Radiculalgie sur arthrose : quelle population ?", ["Adulte vieillissant ou personne âgée"], ["Adulte jeune sportif", "Enfant"], "Diapo 17.");
  Q("cerv-p-arthrose", AR, "cerv-r17", "Quels étages sont concernés par la radiculalgie sur arthrose ?", ["C5-C6", "C6-C7", "C7-D1"], ["C0-C1", "C1-C2"], "Diapo 17 : colonne cervicale inférieure.");
  Q("cerv-p-arthrose", AR, "cerv-r17", "Radiculalgie sur arthrose : réponse aux anti-inflammatoires ?", ["Améliorée"], ["Aucune réponse", "Aggravée"], "Diapo 17. À l'inverse, la HD n'est pas soulagée par les AINS.");
  Q("cerv-p-arthrose", AR, "cerv-r17", "Comment évolue la radiculalgie sur arthrose ?", ["Lentement, sur un terrain de cervicalgie chronique", "Douleur progressive et fluctuante"], ["Installation brutale après un geste", "Toujours sur un trauma"], "Diapo 17.");
  Q("cerv-p-arthrose", AR, "cerv-r17", "Dans la radiculalgie sur arthrose, quand un trouble moteur apparaît-il ?", ["Si l'évolution est longue"], ["Dès le premier jour", "Jamais"], "Diapo 17.");
  Q("cerv-p-arthrose", AR, "cerv-r18", "Radiculalgie sur arthrose : que donne le Valsalva ?", ["Négatif"], ["Positif", "Abolit le pouls radial"], "Diapo 18.");
  Q("cerv-p-arthrose", AR, "cerv-r18", "Radiculalgie sur arthrose : effet de la mise en flexion cervicale ?", ["Soulagement"], ["Aggravation", "Aucun effet"], "Diapo 18 (divergence) ; dans la HD, la flexion aggrave.");
  Q("cerv-p-arthrose", AR, "cerv-r18", "Radiculalgie sur arthrose : effet de la compression cervicale ?", ["Ne change rien"], ["Reproduit la radiculalgie", "Soulage"], "Diapo 18.");
  Q("cerv-p-arthrose", AR, "cerv-r18", "Radiculalgie sur arthrose : quelles manœuvres déclenchent la douleur ?", ["Les manœuvres de fermeture du trou de conjugaison"], ["La flexion cervicale", "La manœuvre de Valsalva"], "Diapo 18.");
  Q("cerv-p-arthrose", AR, "cerv-r19", "Tableau arthrose vs hernie : lesquelles sont « Oui » pour la HERNIE ?", ["D+ en flexion", "D+ en compression", "Valsalva et toux douloureux", "Position soulageante du bras", "Geste déclenchant"], ["Réponse aux AINS", "Évolution lente"], "Diapo 19.");
  Q("cerv-p-arthrose", AR, "cerv-r19", "Tableau arthrose vs hernie : laquelle répond aux AINS ?", ["L'arthrose"], ["La hernie", "Les deux", "Aucune"], "Diapo 19.");
  Q("cerv-p-hd", AR, "cerv-r19", "Quelle position soulageante du bras est décrite pour la hernie ?", ["Par-dessus la tête"], ["Derrière le dos", "Le long du corps", "En adduction horizontale"], "Diapo 19.");

  // --- Traitement
  Q("cerv-p-radic", TT, "cerv-r20", "Traitement médical des irritations radiculaires : quels éléments ?", ["AINS, antalgiques", "Repos : pas de port de charges", "Collier cervical semi-rigide", "Kinésithérapie sans manipulations"], ["Manipulations cervicales", "Port de charges pour renforcer"], "Diapo 20.");
  Q("cerv-p-radic", TT, "cerv-r20", "Quel type de collier dans les irritations radiculaires ?", ["Semi-rigide"], ["Rigide permanent", "Aucun collier n'est jamais prescrit"], "Diapo 20.");
  Q("cerv-p-radic", TT, "cerv-r20", "Pourquoi pas de manipulations en cas d'irritation radiculaire ?", ["On pourrait aggraver le problème (hernie)"], ["Elles sont trop lentes", "Elles sont réservées au lombaire"], "Note diapo 20.");
  Q("cerv-p-radic", TT, "cerv-r20", "Combien de péridurales de dépo-médrol sont citées ?", ["3"], ["1", "10"], "Diapo 20 : opérateur expérimenté, 3 péridurales.");
  Q("cerv-p-radic", TT, "cerv-r20", "Indication chirurgicale selon la diapo 20 ?", ["Six mois d'évolution avec échec de tous les traitements", "Parésie/paralysie : chirurgie rapide"], ["Toute douleur au-delà de 10 jours", "Premier épisode de cervicalgie commune"], "Diapo 20.");
  Q("cerv-p-radic", TT, "cerv-r21", "Comment progresser dans les exercices des muscles profonds du cou ?", ["D'abord en isométrique sans résistance, puis ajouter progressivement de la résistance"], ["D'abord en charge maximale", "Uniquement en excentrique"], "Diapo 21 : extenseurs et fléchisseurs du cou.");
  Q("cerv-p-radic", TT, "cerv-r21", "Quel travail semble efficace sur la douleur et la fonction dans la radiculopathie ?", ["Le travail des stabilisateurs de la scapula"], ["L'immobilisation stricte", "Le travail des fléchisseurs de hanche"], "Diapo 21.");
  Q("cerv-p-radic", TT, "cerv-r21", "Quels sont les intérêts de la neurodynamique ?", ["Modifier les propriétés viscoélastiques du nerf", "Diminuer la pression intra-neurale", "Augmenter la mobilité neurale", "Disperser les substances pro-inflammatoires"], ["Allonger le disque", "Consolider une fracture"], "Diapo 21 ; aussi mobilisation indirecte des articulations.");
  Q("cerv-p-radic", TT, "cerv-r22", "Prérequis habituels à la chirurgie ?", ["Échec d'un traitement conservateur d'au moins 6 semaines", "Douleurs correspondantes", "Souhait du patient"], ["Âge de plus de 70 ans", "Simple demande du kiné"], "Diapo 22.");
  Q("cerv-p-radic", TT, "cerv-r22", "Quand faut-il décomprimer le plus tôt possible ?", ["Myélocompression prononcée et déficits neurologiques importants"], ["Cervicalgie commune de 3 semaines", "Névralgie d'Arnold"], "Diapo 22 : éviter des déficits permanents et irréversibles.");
  Q("cerv-p-radic", TT, "cerv-r23", "Quand commence souvent la kiné après une arthrodèse cervicale ?", ["Environ 1 mois après"], ["Le lendemain", "Après 1 an"], "Note diapo 23.");
  Q("cerv-p-radic", TT, "cerv-r25", "Quelles sont les indications de l'arthrodèse cervicale ?", ["Myélopathie cervico-arthrosique", "Entorses graves et fractures du rachis cervical", "NCB sur hernie ou arthrose", "Hernie discale cervicale compressive", "Arthrose cervicale douloureuse"], ["Cervicalgie commune aiguë", "Névralgie d'Arnold"], "Diapo 25 (« pourrait être à l'exam »).");
  Q("cerv-p-radic", TT, "cerv-r27", "Quel taux de succès de la DCAF est mentionné dans la littérature ?", ["Jusqu'à 90 %"], ["Environ 30 %", "Environ 50 %"], "Diapo 27 (pas à l'examen).");
  Q("cerv-p-radic", TT, "cerv-r27", "Chez qui privilégier la prothèse discale cervicale ?", ["Patients jeunes avec peu de lésions dégénératives"], ["Personnes âgées très arthrosiques", "Patients avec fracture de Jefferson"], "Diapo 27.");

  // --- Autres pathologies
  Q("cerv-p-tos", AU, "cerv-r29", "Atteinte MÉCANIQUE du plexus brachial ?", ["Syndrome du défilé thoracique"], ["Syndrome de Parsonage-Turner", "Zona"], "Diapo 29.");
  Q("cerv-p-pt", AU, "cerv-r29", "Atteinte NON mécanique du plexus brachial ?", ["Syndrome de Parsonage-Turner"], ["Syndrome du défilé thoracique", "Hernie C6-C7"], "Diapo 29.");
  Q("cerv-p-tos", AU, "cerv-r30", "Le syndrome du défilé thoracique est une compression…", ["Des structures vasculaires et nerveuses du défilé cervico-thoracique"], ["De la moelle épinière en C1", "Du nerf d'Arnold"], "Diapo 30.");
  Q("cerv-p-tos", AU, "cerv-r30", "Quelles causes cervicales du défilé thoracique sont citées ?", ["Mégatransverse de C7", "Côte cervicale au niveau de C7"], ["Hernie C4-C5", "Fracture de l'odontoïde"], "Diapo 30.");
  Q("cerv-p-tos", AU, "cerv-r30", "Le syndrome de la pince costo-claviculaire est lié à…", ["La clavicule (cal vicieux)"], ["La tête humérale", "Les scalènes"], "Diapo 30.");
  Q("cerv-p-tos", AU, "cerv-r30", "Le syndrome du billot huméral est lié à…", ["La tête humérale en abduction du bras"], ["La clavicule", "Le petit pectoral"], "Diapo 30.");
  Q("cerv-p-tos", AU, "cerv-r30", "Quelles anomalies des scalènes peuvent causer un défilé thoracique ?", ["Hypertrophie", "Épaississement fibreux", "Hypertonie, spasme"], ["Atrophie congénitale", "Calcification du disque"], "Diapo 30.");
  Q("cerv-p-tos", AU, "cerv-r30", "Quels symptômes dans le défilé thoracique ?", ["Troubles circulatoires", "Troubles sensitifs", "Éventuellement troubles moteurs"], ["Céphalée en casque", "Fièvre"], "Diapo 30.");
  Q("cerv-p-tos", AU, "cerv-r31", "Test de Roos : réalisation ?", ["Bras à 90° d'abduction, fermeture/ouverture des poings pendant 3 min"], ["Extension + rotation de la tête avec inspiration", "Abaissement et rétropulsion de l'épaule 1 min"], "Diapo 31 et 33.");
  Q("cerv-p-tos", AU, "cerv-r33", "Test de Roos/EAST positif si…", ["Symptômes avant 3 minutes"], ["Symptômes après 10 minutes", "Diminution des symptômes"], "Diapo 33.");
  Q("cerv-p-tos", AU, "cerv-r31", "Quel test explore le défilé interscalénique ?", ["Test d'Adson"], ["Test d'Eden", "Test de Wright", "Spurling"], "Diapo 31.");
  Q("cerv-p-tos", AU, "cerv-r31", "Quel test explore la pince costo-claviculaire ?", ["Test d'Eden"], ["Test d'Adson", "Test de Roos"], "Diapo 31.");
  Q("cerv-p-tos", AU, "cerv-r31", "Quel test explore la responsabilité de la tête humérale ?", ["Test de Wright"], ["Test d'Eden", "Test d'Adson"], "Diapo 31 et 34.");
  Q("cerv-p-tos", AU, "cerv-r32", "Test d'Adson : réalisation et positivité ?", ["Extension + rotation côté testé ; positif si abolition du pouls radial ou symptômes à l'inspiration profonde"], ["Flexion + rotation opposée ; positif si diminution légère du pouls", "Bras sur la tête ; positif si soulagement"], "Diapo 32 : une diminution du pouls est normale, une disparition non.");
  Q("cerv-p-tos", AU, "cerv-r34", "Test de Wright : réalisation ?", ["Prise du pouls radial, abduction – flexion de coude 90° puis hyper-abduction"], ["Ouverture/fermeture des poings 3 min", "Compression axiale de la tête"], "Diapo 34.");
  Q("cerv-p-tos", AU, "cerv-r35", "Test d'Eden : réalisation ?", ["Rétropulsion et abaissement de l'épaule en palpant le pouls radial pendant 1 min"], ["Extension + rotation de la tête", "Abduction 90° et poings 3 min"], "Diapo 35.");
  Q("cerv-p-pt", AU, "cerv-r37", "Le syndrome de Parsonage-Turner est aussi appelé…", ["Névralgie amyotrophiante"], ["Névralgie d'Arnold", "Syndrome de la traversée thoraco-brachiale"], "Diapo 37.");
  Q("cerv-p-pt", AU, "cerv-r37", "Quels symptômes caractérisent le Parsonage-Turner ?", ["Douleurs +++ d'apparition soudaine du bras et de l'épaule", "Paralysie flasque de certains muscles (répartition inégale)"], ["Douleur en casque", "Pouls radial aboli au Wright"], "Diapo 37.");
  Q("cerv-p-pt", AU, "cerv-r37", "Pronostic du Parsonage-Turner ?", ["Récupération spontanée dans ¾ des cas, mais parfois très longue"], ["Paralysie définitive dans tous les cas", "Guérison en 48 h"], "Diapo 37.");
  Q("cerv-p-pt", AU, "cerv-r37", "Examens du Parsonage-Turner ?", ["EMG", "IRM pour les diagnostics différentiels"], ["Scintigraphie", "Échographie cardiaque"], "Diapo 37.");

  // --- Questions exam
  Q("cerv-p-commune", M, "cerv-qe", "Au niveau cervical, dans quelles situations les AINS/paracétamol font-ils effet ?", ["Arthrose", "Cervicalgie commune"], ["Hernie discale", "Aucune pathologie cervicale"],"Questions exam : ils font effet dans l'arthrose ou la cervicalgie commune, pas dans la hernie discale (diapo 19 du cours radiculalgies : réponse AINS oui/non).");
  // =====================================================================
  // QUESTIONS D'EXAMEN (Questions exam.docx + celles suggérées par le cours)
  // =====================================================================
  let m = 0;
  const X = (src, q, r) => add("questions", { id: "cerv-q" + (++m), zone: "cerv", q, r, src: ["cerv-qe"].concat(src) });
  const RACINES = `<table class="mt"><tr><th></th><th>C5 (HD C4-C5)</th><th>C6 (HD C5-C6)</th><th>C7 (HD C6-C7)</th><th>C8 (HD C7-D1)</th></tr>
<tr><td>Irritation douloureuse</td><td>Face latérale de l'épaule et du bras (pas sous le coude)</td><td>Face postéro-latérale du bras, bord radial de l'avant-bras</td><td>Face postérieure du bras, face dorsale de l'avant-bras</td><td>Face postéro-interne du bras, bord cubital de l'avant-bras</td></tr>
<tr><td>Sensibilité</td><td>V deltoïdien</td><td>Bord radial du bras, thénar, pouce et index</td><td>Majeur</td><td>Bord cubital de l'avant-bras, hypothénar, annulaire, auriculaire</td></tr>
<tr><td>Motricité</td><td>Deltoïde (+ biceps)</td><td>Biceps (avec C5)</td><td>Triceps, fléchisseur du poignet, extenseur des doigts</td><td>Fléchisseurs des doigts, interosseux</td></tr>
<tr><td>Réflexe</td><td>Bicipital</td><td>Stylo-radial, bicipital</td><td>Tricipital</td><td>Aucun</td></tr></table>`;
  const ARTHvsHD = `<table class="mt"><tr><th></th><th>Arthrose</th><th>Hernie discale</th></tr><tr><td>Âge</td><td>Adultes vieillissants</td><td>Jeunes aussi</td></tr><tr><td>Évolution</td><td>Lente (progressive, fluctuante)</td><td>± rapide</td></tr><tr><td>D+ en flexion</td><td>Non (la flexion soulage)</td><td>Oui</td></tr><tr><td>D+ en compression</td><td>Non (ne change rien)</td><td>Oui</td></tr><tr><td>Valsalva / toux</td><td>Non</td><td>Oui</td></tr><tr><td>Réponse AINS</td><td>Oui</td><td>Non</td></tr><tr><td>Position soulageante du bras</td><td>Non</td><td>Oui (par-dessus la tête : Bakody)</td></tr><tr><td>Geste déclenchant</td><td>Non</td><td>Oui</td></tr></table>`;
  const TTTRAD = `<ol><li><b>Traitement médical</b> : AINS, antalgiques (peu efficaces dans la hernie) ; repos (pas de port de charges) ; collier cervical semi-rigide ; kinésithérapie ; <b>pas de manipulations</b>.</li>
<li><b>Kiné</b> : activation et renforcement des muscles profonds du cou, d'abord en isométrique sans résistance (extenseurs et fléchisseurs), puis résistance progressive ; travail des stabilisateurs de la scapula ; techniques neurodynamiques (propriétés viscoélastiques du nerf, ↓ pression intra-neurale, ↑ mobilité neurale, dispersion des substances pro-inflammatoires, mobilisation indirecte des articulations) ; antalgie ; mobilisations articulaires ne reproduisant pas les symptômes ; proprioception.</li>
<li><b>Péridurale cervicale</b> : opérateur expérimenté, dépo-médrol, 3 péridurales (prévenir que la 1re peut être sans effet).</li>
<li><b>Chirurgie</b> : échec du traitement conservateur (diapo 20 : 6 mois ; diapo 22 : au moins 6 semaines, délai fixé par le médecin), douleurs correspondantes, souhait du patient. <b>Parésie/paralysie, myélocompression avec déficits importants → chirurgie rapide</b>. Techniques : DCAF (microdiscectomie antérieure + fusion avec cage, succès jusqu'à 90 %), prothèse discale (jeunes, peu dégénératifs), arthrodèse cervicale antérieure (indications : myélopathie cervico-arthrosique, entorses graves et fractures, NCB sur hernie ou arthrose, hernie compressive, arthrose douloureuse ; risque de troubles de la déglutition ; kiné ~1 mois après).</li></ol>`;
  const DD = `<ul><li><b>Lésion de la coiffe des rotateurs / épaule</b> : douleurs à l'épaule surtout au mouvement ; sensibilité et ROT normaux ; examen de l'épaule anormal.</li><li><b>Compression d'un nerf périphérique</b> (ex. canal carpien) : hypoesthésie et parésie dans le territoire du nerf, rien en amont de la lésion, ROT normaux, ENG pathologique ; mouvoir le cou ne modifie pas la D+.</li><li><b>Névrite aiguë du plexus brachial</b> (Parsonage-Turner) : douleurs intenses puis faiblesse marquée (C5-C6).</li><li><b>Défilé thoracique</b> : paresthésies intermittentes C8-T1 liées aux mouvements, signes vasculaires en plus, pas de déficit neuro.</li><li><b>Zona</b> : D+ neuropathiques dermatomales + éruption vésiculeuse.</li></ul>`;

  X(["cerv-r13", "cerv-r14"], "Décrire les racines C6 et C7.", `<p><b>C6 (HD C5-C6)</b> : irritation douloureuse face postéro-latérale du bras et bord radial de l'avant-bras ; sensibilité : bord radial du bras, éminence thénar, pouce et index ; motricité : biceps brachial (avec C5) ; réflexes : stylo-radial et bicipital.</p><p><b>C7 (HD C6-C7, la plus fréquente)</b> : irritation douloureuse face postérieure du bras et face dorsale de l'avant-bras ; sensibilité : majeur ; motricité : triceps, fléchisseur du poignet, extenseur des doigts ; réflexe : tricipital.</p><p>⚠️ La réponse d'étudiant indique « fléchisseur poignet et doigt » pour C7 et « bord radial de l'avant-bras » pour la sensibilité C6 : la diapo dit <b>extenseur des doigts</b> et <b>bord radial du bras</b> (voir remarques).</p>`);
  X(["cerv-r12", "cerv-r13", "cerv-r14", "cerv-r15", "cerv-r16"], "Décrire toutes les racines en cervical.", RACINES + `<p>Retenir un muscle par racine (deltoïde, biceps, triceps, interosseux). Attention aux <b>dynatomes</b> : selon Murphy et al., la douleur ne suit pas les dermatomes chez 69,7 % des patients, mais muscles et réflexes restent ceux de la racine.</p>`);
  X(["cerv-c25"], "Parler de la fracture de Jefferson.", `<ul><li>Fracture de <b>C1 (atlas)</b>, rachis cervical supérieur ; la réponse d'étudiant (« fracture des arcs antérieur et postérieur de C1 ») est incomplète.</li><li>Cours : les fractures de C1 ont différentes classifications et un traitement conservateur, <b>sauf</b> la fracture de Jefferson avec <b>latéralisation des masses latérales &gt; 8 mm</b> → <b>ligament transverse rompu</b> → <b>instabilité</b> → traitement chirurgical.</li><li>Attention à l'intégrité ligamentaire (IRM).</li><li>Traitements : ostéosynthèse de C1, fusion C1-C2 (arthrodèse), halo-vest.</li><li>Clinique d'un trauma haut : nausées, vomissements, vertiges, céphalées ; imagerie : cliché bouche ouverte, dynamique C1-C2, scanner-IRM.</li></ul>`);
  X(["cerv-r11"], "Tout ce que tu sais sur le signe de Bakody.", `<ul><li>= <b>Shoulder abduction sign</b>.</li><li>Le patient place la main sur la tête (épaule en abduction, coude fléchi).</li><li><b>Positif si les douleurs diminuent</b> (il faut donc une douleur au départ) : la position diminue la tension sur le plexus brachial et les racines.</li><li>Explore une atteinte du <b>plexus brachial</b> ou une <b>radiculopathie C4 à C6</b>.</li><li>Manœuvre soulageante dans la hernie discale, pas dans l'arthrose (tableau diapo 19 : position soulageante du bras oui/non).</li><li><b>Sensibilité 46 %, spécificité 85 %</b>.</li></ul>`);
  X(["cerv-r17", "cerv-r18", "cerv-r19", "cerv-r7", "cerv-r8", "cerv-r9"], "Différencier les radiculopathies sur arthrose et sur hernie discale en cervical.", ARTHvsHD + `<p><b>Arthrose</b> : adulte vieillissant, C5-C6/C6-C7/C7-D1, aucun facteur déclenchant, évolution lente sur cervicalgie chronique, D+ progressive et fluctuante, trouble moteur si évolution longue ; D+ aux manœuvres de fermeture du trou de conjugaison, Valsalva négatif, compression sans effet, flexion soulageante.</p><p><b>Hernie</b> : adulte jeune, C6-C7 (C7) la plus fréquente, déclenchée par charges lourdes ou trauma (ou aucun facteur) ; dorsalgie haute intense latéralisée, rapide, non soulagée par AINS, ↑ fin de journée et toux ; D+ du bras imprécise mais intense ; troubles sensitifs de la main, ↓ ROT, parésie ; provoquée par Valsalva, flexion maximale, fermeture du foramen, compression.</p>`);
  X(["cerv-r20", "cerv-r21", "cerv-r22", "cerv-r25", "cerv-r27"], "Citer les traitements des radiculopathies cervicales.", TTTRAD);
  X(["cerv-c16", "cerv-c17", "cerv-c18", "cerv-c19"], "Signes cliniques de la cervicalgie commune et traitement.", `<p><b>Signes</b> : aucune lésion avérée ; douleurs musculaires (trapèze, élévateur de la scapula, rhomboïdes, scalènes, SCOM), favorisées par le froid et le stress ; D+ surtout en <b>extension</b> (convergence) ; latéroflexion : D+ homolatérale (convergence) et traction hétérolatérale ; rotation : D+ homolatérale ; D+ ++ en extension + latéroflexion + rotation du même côté ; <b>peu ou pas de D+ en flexion</b> ; <b>pas de D+ à la compression</b> ; pas de radiculalgie ; examen de l'épaule normal (pas de Valsalva/toux positif).</p>
<p><b>Traitement aigu</b> : antalgiques ; AINS pas au-delà de 10 jours ; <b>pas de collier cervical</b> ; kiné : trigger points, stretching doux, mobilisations articulaires, proprioception, renforcement progressif. Pas mieux vers J11-J12 → médecin.</p><p><b>Chronique</b> : idem + rééducation par l'exercice (le plus de preuves), renforcement isométrique, rééducation proprioceptive.</p><p>⚠️ Le tableau d'étudiant mentionne « repos et éducation au collier cervical » : le cours dit <b>pas de collier</b> (voir remarques).</p>`);
  X(["cerv-r7", "cerv-r8", "cerv-r9"], "Signes cliniques de la hernie discale cervicale.", `<ul><li>Adulte jeune ; DIV C5/C6 → C6, <b>C6/C7 → C7 (la plus fréquente)</b> ; facteurs : aucun, charges lourdes, trauma.</li><li><b>Dorsalgie haute intense latéralisée</b> : installation rapide, non soulagée par AINS et antalgiques, plus importante en fin de journée, augmentée à la toux.</li><li>D+ de localisation imprécise mais intense dans le bras ; troubles sensitifs dans la main ; diminution des ROT ; parésie musculaire.</li><li>Examen : dorsalgie et radiculalgie à la manœuvre de Valsalva, en flexion cervicale maximale, aux manœuvres de fermeture du trou de conjugaison (Spurling), à la compression cervicale ; soulagement bras sur la tête (Bakody).</li></ul>`);
  X(["cerv-r7"], "Hernie cervicale : signes cliniques et cause la plus fréquente chez le sujet jeune.", `<p>Signes : voir question précédente (dorsalgie haute intense latéralisée, non soulagée par les AINS, ↑ toux et fin de journée ; D+ intense mais imprécise du bras, troubles sensitifs de la main, ↓ ROT, parésie).</p><p>Facteurs déclenchants cités par le cours : <b>traumatisme cervical</b> (chute, accident de voiture), <b>port de charges lourdes</b>, ou <b>aucun</b>. Le cours ne hiérarchise pas ces causes ; la synthèse précise que pour avoir une hernie cervicale, c'est souvent un trauma important (⚠️ voir remarques).</p>`);
  X(["cerv-r2", "cerv-r3", "cerv-r4", "cerv-r6"], "Définir la radiculalgie cervicale, ses causes et son diagnostic différentiel.", `<p><b>Définition</b> : douleurs radiculaires dans le MS, associées ou non à une cervicalgie, un déficit moteur et/ou sensitif et/ou une diminution des ROT (irritation d'une racine). Synonyme : NCB.</p><p><b>Causes</b> : HD, unco-discarthrose, traumatique, tumoral. La plus fréquente (jusqu'à 75 %) : sténose foraminale (ostéophytes uncovertébraux par l'avant, facettaires par l'arrière, facteurs ostéo-disco-ligamentaires).</p><p><b>Diagnostic différentiel</b> :</p>` + DD);
  X(["cerv-r2", "cerv-r4", "cerv-r6", "cerv-r19", "cerv-r20"], "Tout expliquer sur la radiculopathie cervicale (NCB).", `<p><b>Définition</b> : D+ radiculaires dans le MS ± D+ cervicale, déficit moteur et/ou sensitif, ↓ ROT.</p><p><b>Causes</b> : HD, tumeurs, traumatique, dégénératif ; la plus fréquente = sténose foraminale (ostéophytes facettaires et uncovertébraux ; la réponse d'étudiant ajoute l'hypertrophie des ligaments jaunes, non citée sur la diapo). Sur hernie ou sur arthrose (tableau ci-dessous).</p>` + ARTHvsHD + `<p><b>Diagnostic différentiel</b> :</p>` + DD + `<p><b>Bilan neuro</b> : Spurling, Bakody, racine par racine (dermatome/dynatome, myotome, réflexe). <b>Imagerie</b> : scanner, IRM si non contributif.</p><p><b>Traitement</b> :</p>` + TTTRAD);
  X(["cerv-c2", "cerv-c3", "cerv-c7", "cerv-c8", "cerv-c9", "cerv-r3", "cerv-r4"], "Définir la NCB, les signes cliniques et donner des exemples de ce qui peut comprimer la racine.", `<p><b>Définition</b> : D+ radiculaires dans le MS associées ou non à une cervicalgie, des déficits moteurs, sensitifs et/ou une diminution des ROT.</p><p><b>Signes</b> : symptôme majeur = la douleur ; dans certains cas paresthésies, troubles de la sensibilité, manque de force ; souvent pas de position antalgique.</p><p><b>Ce qui comprime la racine</b> (cours radiculalgies) : <b>hernie discale</b> ; <b>ostéophytes</b> d'unco-discarthrose (uncovertébraux, compression par l'avant) et d'arthrose facettaire (par l'arrière) → sténose foraminale (75 %) ; causes traumatiques ; tumeurs.</p><p>⚠️ La réponse d'étudiant recopie la liste des étiologies de la <b>cervicalgie</b> (diapos 7-9 : discale, dégénérative, fonctionnelle, causes rares et graves) et écrit « pathologies de l'aorte » alors que la diapo dit « pathologie de l'<b>artère vertébrale</b> » (voir remarques).</p>`);
  X(["cerv-c21", "cerv-c4"], "Tout ce qu'on sait sur le nerf d'Arnold.", `<ul><li><b>Branche médiale (interne) du rameau dorsal de C2</b> (branche postérieure), rachis cervical supérieur.</li><li>Essentiellement <b>sensitif</b>.</li><li>D+ <b>en casque</b> dans un hémi-crâne, <b>unilatérale</b> le plus souvent.</li><li>Connexions avec les nerfs crâniens : troubles visuels, acouphènes, vertiges, nausées, congestion nasale.</li><li>Causes : contractures musculaires (sous-occipitaux, trapèze), arthrose, posture (travail de bureau).</li><li>Le rachis bouge bien ; différentiel : céphalée de tension (stress, souvent bilatérale).</li><li>Traitement (réponse d'étudiant / synthèse, non détaillé sur la diapo) : poncer et étirer les sous-occipitaux, mobilisations ouvrant les espaces, correction posturale.</li></ul>`);
  X(["cerv-c29", "cerv-c30", "cerv-c31", "cerv-c32"], "Les examens complémentaires de la colonne cervicale.", `<ul><li>Cervicalgie simple (pas de trauma, pas de signe d'alerte, pas de radiculalgie, &lt; 3 mois) : <b>pas d'imagerie</b>.</li><li>Post-traumatique OU signe d'alerte OU &gt; 3 mois : <b>radios standards</b>.</li><li>Radiculalgie du MS + cervicalgie ou dorsalgie haute : <b>scanner</b> ; scanner non contributif : <b>IRM</b>.</li><li>Échographie : sans intérêt. Scintigraphie osseuse : bilan d'extension d'une néoplasie.</li><li><b>EMG</b> : NCB sans territoire radiculaire ni tronculaire périphérique, &gt; 3 mois, scanner/IRM normal. Objectifs : confirmer/infirmer l'atteinte neuro, préciser le site, la sévérité et l'évolution, suivi. Limites (synthèse) : positif seulement au stade de perte axonale ; innervation pluriradiculaire.</li><li>Trauma : radio de profil (6 lignes, canal entre 3e et 5e) ; haut : bouche ouverte, dynamique C1-C2, scanner-IRM ; signes neuro marqués → directement scanner/IRM.</li></ul>`);
  X(["cerv-c12", "cerv-r17", "cerv-r19"], "Au niveau cervical, quand les AINS / le paracétamol font-ils effet ?", `<p>Ils font effet dans l'<b>arthrose</b> (radiculalgie sur arthrose « améliorée par les anti-inflammatoires », diapo 17 ; réponse AINS : oui) et dans la <b>cervicalgie commune</b> (antalgiques, AINS ≤ 10 jours). Ils ne soulagent pas la <b>hernie discale</b> (dorsalgie « non soulagée par AINS et antalgiques ») : on passe aux corticoïdes (péridurale de dépo-médrol).</p>`);
  X(["cerv-r10"], "Comment réaliser le Spurling test ?", `<ul><li>Patient assis ; <b>extension + inclinaison (side-bending) du côté douloureux</b>.</li><li>Parfois décrit avec une <b>rotation du côté douloureux</b> en plus.</li><li>S'il n'y a pas de D+ : <b>compression dans l'axe</b>.</li><li><b>Positif s'il reproduit ou aggrave la D+</b> du patient (radiculalgie : hernie ou arthrose, par fermeture du foramen).</li><li><b>Sensibilité 50 %, spécificité 86 %</b> → valeur clinique modérée.</li></ul>`);
  X(["cerv-r29", "cerv-r37", "cerv-r6"], "Le syndrome de Parsonage-Turner.", `<ul><li>Atteinte <b>non mécanique</b> du plexus brachial ; neuropathie du plexus brachial : douleurs ++ puis période flasque = <b>névralgie amyotrophiante</b>.</li><li>Symptômes : D+ +++ d'apparition soudaine du bras et de l'épaule ; paralysie flasque de certains muscles (répartition inégale) ; amyotrophies.</li><li>Récupération spontanée dans <b>¾ des cas</b> mais peut être très longue (synthèse : ± 2 ans).</li><li>Examens : EMG ; IRM pour les diagnostics différentiels (ex. rupture de coiffe).</li><li>Touche souvent les hommes et les personnes vieillissantes (synthèse : 40-60 ans ; causes : infection, trauma, chirurgie). Kiné : renforcement, électrostimulation.</li></ul>`);
  X(["cerv-r29", "cerv-r30", "cerv-r31"], "Le syndrome du défilé thoracique : définition et causes.", `<ul><li>Atteinte <b>mécanique</b> du plexus brachial : <b>compression des structures vasculaires et nerveuses</b> au niveau du défilé cervico-thoracique.</li><li>Symptômes : troubles circulatoires (lourdeur, crampes), sensitifs, éventuellement moteurs.</li><li><b>Causes</b> : cervicales (mégatransverse de C7, côte cervicale) ; scalènes (hypertrophie, épaississement fibreux, hypertonie, spasme) ; petit pectoral ; clavicule (cal vicieux : pince costo-claviculaire) ; tête humérale en abduction (billot huméral sous la clavicule).</li><li>Tests : Roos, Adson, Eden, Wright.</li></ul>`);
  X(["cerv-r31", "cerv-r32", "cerv-r33", "cerv-r34", "cerv-r35"], "Les tests du défilé thoracique.", `<ul><li><b>Roos / EAST</b> : bras à 90° d'abduction, fermeture/ouverture des poings 3 min ; + si symptômes avant 3 min.</li><li><b>Adson</b> (défilé interscalénique) : extension + rotation côté testé, inspiration profonde, pouls radial ; + si abolition du pouls ou symptômes à l'inspiration profonde (une diminution est normale).</li><li><b>Eden</b> (pince costo-claviculaire) : abaissement + rétropulsion de l'épaule en palpant le pouls radial 1 min ; + si symptômes reproduits ou pouls aboli/diminué.</li><li><b>Wright</b> (tête humérale) : pouls radial, abduction – flexion de coude 90° puis hyper-abduction ; + si pouls aboli/diminué ou symptômes reproduits.</li></ul>`);
  X(["cerv-c14", "cerv-c13"], "Les red flags cervicaux.", `<table class="mt"><tr><th>Contexte</th><th>Risques</th></tr><tr><td>Traumatismes</td><td>Lésions ligamentaires, fractures, hernie discale, luxation</td></tr><tr><td>Polyarthrite rhumatoïde</td><td>Disjonction atloïdo-axoïdienne</td></tr><tr><td>Fièvre, immunodépresseurs, diabète, addictions</td><td>Infections</td></tr><tr><td>Signes neurologiques d'étage ou sous-jacents</td><td>NCB, compression médullaire, maladie démyélinisante</td></tr><tr><td>Sensation de déchirure cervicale</td><td>Dissection artérielle (carotide, vertébrale)</td></tr><tr><td>Douleur thoracique, sueurs, dyspnée</td><td>Infarctus du myocarde</td></tr><tr><td>Antécédent de cancer ostéophile (sein, rein, thyroïde, prostate, poumon)</td><td>Métastase osseuse</td></tr></table><p>À retenir selon la prof : traumatismes ; PR, femmes enceintes, trisomie 21 (hyperlaxité C0-C1-C2) ; métastases osseuses (plus rares en cervical). Aussi : risque de chronicité, whiplash (la moitié se plaint encore à 1 an).</p>`);
  X(["cerv-c10", "cerv-c12", "cerv-c18", "cerv-c19"], "Comment différencier une cervicalgie aiguë et chronique ?", `<p>Le cours dit que la cervicalgie peut être aiguë, subaiguë ou chronique « comme la lombalgie » (diapo 10) sans donner de seuils. Réponse d'étudiant : 1 mois et 3 mois (⚠️ à vérifier avec la prof). Repère du cours : le seuil de <b>3 mois</b> apparaît pour l'imagerie (évolution &gt; 3 mois → radio).</p><p>Différences de PEC : aigu → antalgiques, AINS ≤ 10 j, pas de collier, kiné (trigger, stretching doux, mobilisations, proprioception, renforcement progressif) ; guérison en principe spontanée et rapide. Chronique → idem + rééducation par l'exercice (le plus de preuves), isométrique, proprioception ; attention aux facteurs de chronicité (yellow flags, whiplash).</p>`);
  X(["cerv-c15", "cerv-c16", "cerv-c17", "cerv-r7", "cerv-r8", "cerv-r9", "cerv-r19"], "Comparer la cervicalgie commune avec la hernie discale cervicale.", `<table class="mt"><tr><th></th><th>Cervicalgie commune</th><th>Hernie discale cervicale</th></tr>
<tr><td>Cause</td><td>Aucune lésion avérée (55 % articulaires post., 30 % indéterminée) ; froid, stress</td><td>Aucun facteur, charges lourdes, trauma</td></tr>
<tr><td>Population</td><td>Pic 40-60 ans, femmes</td><td>Adultes jeunes</td></tr>
<tr><td>Douleur</td><td>Cervicale, muscles (trapèze, élévateur…)</td><td>Dorsalgie haute intense latéralisée + D+ du bras intense, imprécise</td></tr>
<tr><td>Neuro</td><td>Pas de radiculalgie</td><td>Troubles sensitifs de la main, ↓ ROT, parésie</td></tr>
<tr><td>Mouvements</td><td>D+ en extension, latéroflexion, rotation, combinés ; peu/pas en flexion</td><td>D+ en flexion maximale, fermeture du foramen</td></tr>
<tr><td>Compression / Valsalva / toux</td><td>Négatifs</td><td>Positifs</td></tr>
<tr><td>AINS</td><td>Efficaces (≤ 10 jours)</td><td>Pas soulagée → péridurale</td></tr>
<tr><td>Collier</td><td>Non</td><td>Semi-rigide possible</td></tr>
<tr><td>Évolution</td><td>Guérison spontanée, rechute ~50 %</td><td>Installation rapide ; chirurgie si déficit</td></tr></table>`);
  X(["cerv-c11", "cerv-r4"], "Donner deux structures en cause dans les douleurs d'irradiation et expliquer au patient.", `<p>Les deux structures : le <b>disque intervertébral</b> et les <b>facettes articulaires</b> (douleurs projetées d'origine facettaire ou discale, diapo 11). Au niveau cervical, une arthrose d'un étage peut donner des D+ projetées sur d'autres étages ; une hernie C6-C7 donne des D+ aussi en interscapulaire.</p><p>Différence avec la radiculalgie : si la racine est comprimée (hernie, ostéophytes uncovertébraux en avant ou facettaires en arrière → sténose foraminale), la douleur suit le territoire de la racine dans le bras avec éventuels troubles sensitifs, moteurs, ↓ ROT. Explication au patient : le nerf sort par un petit trou entre deux vertèbres ; si un disque ou un « bec » d'arthrose le rétrécit, le nerf est irrité et la douleur descend le long du bras.</p>`);
  // Questions suggérées par le cours
  X(["cerv-r25"], "Quelles sont les indications de l'arthrodèse cervicale ? (« pourrait être à l'exam »)", `<ul><li>Myélopathie cervico-arthrosique.</li><li>Entorses graves et fractures du rachis cervical.</li><li>NCB sur hernie ou arthrose.</li><li>Hernie discale cervicale compressive.</li><li>Arthrose cervicale douloureuse.</li></ul><p>Principe : fusion de 2 vertèbres par voie antérieure, discectomie + cage remplie de greffe osseuse ; kiné souvent 1 mois après ; on ne mobilise pas l'étage arthrodésé.</p>`);
  X(["cerv-r6", "cerv-syn"], "Citer et expliquer 2 diagnostics différentiels de la NCB. (EXAM selon la synthèse)", DD);
  X(["cerv-c26", "cerv-c27"], "La fracture de l'odontoïde.", `<ul><li>Fracture la plus fréquente de la colonne cervicale haute ; 3 classifications (localisation, sens du trait).</li><li>Traitement selon la classification et les facteurs de risque (âge, ostéoporose, tabac) : conservateur ou chirurgical (vissage antérieur de C2, fusion C1-C2).</li><li>Fixation C1-C2 : limitation importante de la rotation, mais souvent seule option en cas de diagnostic tardif.</li><li>Sujet âgé : risque de pseudarthrose → tissu de granulation → compression neurologique ; arthrodèse postérieure C1-C2 améliore la consolidation ; pseudarthrose → instabilité → myélopathie déficitaire.</li></ul>`);
  X(["cerv-c11", "cerv-syn"], "Les douleurs projetées en cervical (SAVOIR).", `<p>Douleurs projetées (referred pain) d'origine <b>facettaire ou discale</b>, à distance de la lésion, selon les territoires C2-3 à C6-7 (nuque, trapèze, scapula, interscapulaire). Une arthrose d'un étage peut donner des D+ projetées sur d'autres étages ; hernie C6-C7 → D+ aussi interscapulaires. Ex. de la synthèse : une D+ du trapèze n'est pas forcément musculaire, ce peut être le territoire de l'étage irrité.</p>`);

  // =====================================================================
  // REMARQUES
  // =====================================================================
  const RM = (g, t, s, txt) => add("remarques", { g, t, s, txt });
  RM("Contradictions entre supports", "Spurling : spécificité 86 % ou 83 % ?", "cerv-r10", "La diapo 10 (Radiculalgies) donne sensibilité 50 %, spécificité 86 %. La synthèse écrit 83 %. On retient la diapo : 86 %.");
  RM("Contradictions entre supports", "Spurling : ordre de réalisation", "cerv-r10", "Diapo : extension + inclinaison côté D+, parfois + rotation côté D+, puis compression axiale si pas de D+. La synthèse donne d'abord un ordre inverse (compression d'abord, puis inclinaison, puis extension-rotation) avant de redonner l'ordre de la diapo. On retient l'ordre de la diapo.");
  RM("Contradictions entre supports", "Hernie cervicale : y a-t-il des hernies postéro-latérales ?", "cerv-r5", "La synthèse affirme « il n'y a pas d'hernie foraminale ou postéro-latérale en cervicale ». Or la figure de la diapo 5 (Radiculalgies) cite les « hernies discales médiolatérales » parmi les causes les plus fréquentes de radiculopathie. Ne pas réciter la phrase de la synthèse ; à vérifier avec la prof.");
  RM("Erreurs repérées", "NCB : « pathologies de l'aorte »", "cerv-c9", "La réponse d'étudiant (question NCB) cite « pathologies de l'aorte (dissection, anévrysme) ». La diapo 9 dit « pathologie de l'artère vertébrale : anévrisme, dissection ». Elle oublie aussi la discite.");
  RM("Réponses d'étudiants incomplètes", "NCB : causes de compression de la racine", "cerv-r4", "La réponse d'étudiant « Définir la NCB… ce qui peut comprimer la racine » recopie les étiologies de la cervicalgie (contractures, whiplash, dysfonction…), qui ne compriment pas une racine. Le cours radiculalgies donne : HD, unco-discarthrose (sténose foraminale 75 %), traumatique, tumoral.");
  RM("Erreurs repérées", "Racine C7 : extenseur ou fléchisseur des doigts ?", "cerv-r14", "Questions exam : myotome C7 = « triceps, fléchisseur poignet et doigt ». Diapo 14 : triceps, fléchisseur du poignet, EXTENSEUR des doigts. Les fléchisseurs des doigts sont donnés pour C8 (diapo 15).");
  RM("Erreurs repérées", "Racine C6 : sensibilité « bord radial du bras »", "cerv-r13", "Questions exam (texte et tableau) : sensibilité C6 = bord radial de l'avant-bras. Diapo 13 : sensibilité = bord radial du BRAS, éminence thénar, pouce et index (le bord radial de l'avant-bras figure dans l'irritation douloureuse).");
  RM("Réponses d'étudiants incomplètes", "Tableau des racines : myotomes C5 et C8 incomplets", "cerv-r15", "Le tableau de Questions exam ne donne que deltoïde pour C5 (diapo : deltoïde + biceps) et interosseux pour C8 (diapo : fléchisseurs des doigts + interosseux). La synthèse attribue les interosseux à D1 et ajoute l'abducteur du pouce pour C8 : non présent sur la diapo.");
  RM("Erreurs repérées", "Cervicalgie commune : collier cervical", "cerv-c18", "Le tableau d'étudiant comparant cervicalgie commune et hernie (Questions exam) indique « repos et éducation au collier cervical » pour la cervicalgie commune. La diapo 18 dit clairement « pas de collier cervical » (fonte musculaire, perte de schéma corporel, kinésiophobie). Le collier semi-rigide concerne les irritations radiculaires (diapo 20 Radiculalgies).");
  RM("Réponses d'étudiants incomplètes", "Fracture de Jefferson", "cerv-c25", "Réponse d'étudiant : « Pas vu mais fracture des arcs antérieur et postérieur de C1 ». Le cours (diapo 25) en parle : latéralisation des masses > 8 mm → ligament transverse rompu → instabilité ; traitements : ostéosynthèse de C1, fusion C1-C2, halo-vest. La description « arcs antérieur et postérieur » ne figure pas dans le cours.");
  RM("Contradictions entre supports", "Délai avant chirurgie : 6 mois ou 6 semaines ?", "cerv-r22", "Diapo 20 : « six mois d'évolution avec échec de tous les traitements ». Diapo 22 : échec d'un traitement conservateur poursuivi « au moins 6 semaines » ; la note dit que c'est variable et choisi par le médecin. Questions exam donne 6 mois. À l'oral : citer les deux et préciser que le délai dépend du chirurgien ; chirurgie rapide si déficit.");
  RM("Contradictions entre supports", "Rotation perdue après fusion C1-C2", "cerv-c26", "Note de la diapo 26 : « 45° de la rotation cervicale vient du RCS ». Synthèse : « C1-C2 : 30-40° de rotation sur les 90° ». Chiffres non issus du texte des diapos ; retenir surtout : limitation importante de la rotation.");
  RM("À vérifier avec ta prof", "Seuils aiguë / chronique en cervical", "cerv-c10", "Questions exam répond « 1 mois et 3 mois ». Le cours dit seulement « aiguë, subaiguë ou chronique comme la lombalgie », sans chiffres.");
  RM("À vérifier avec ta prof", "Cause la plus fréquente de hernie cervicale chez le jeune", "cerv-r7", "La réponse d'étudiant liste trauma, charges lourdes, aucune cause sans hiérarchie. Le cours ne dit pas laquelle est la plus fréquente ; la synthèse dit « pour avoir une hernie cervicale, c'est souvent un trauma important ».");
  RM("Prudence", "Odontoïde : critères opératoires de la synthèse", "cerv-syn", "La synthèse indique « > 5 mm de déplacement, surtout chez les > 50 ans → arthrodèse ». Ces seuils ne sont pas sur les diapos (qui disent : selon la classification et les facteurs de risque). Non repris comme règle.");
  RM("Prudence", "Radiculalgie sur arthrose : âge", "cerv-syn", "La synthèse écrit « adulte vieillissant ou PA → s'installe ++ rapidement vers âge 30-35 ans », phrase confuse et contraire à « évolution lente ». On retient la diapo 17 : adulte vieillissant ou PA, évolution lente.");
  RM("Prudence", "Spurling et arthrose", "cerv-r19", "Le Spurling « met en évidence une arthrose ou une hernie » (note diapo 10) car il ferme le foramen, alors que le tableau diapo 19 dit « D+ en compression : non » pour l'arthrose. Pas une contradiction : l'arthrose réagit à la fermeture du trou de conjugaison (extension + inclinaison), pas à la compression axiale seule.");
  RM("Réponses d'étudiants incomplètes", "Radiculopathie : hypertrophie des ligaments jaunes", "cerv-r4", "La réponse d'étudiant « Tout expliquer radiculopathie cervicale » ajoute l'hypertrophie des ligaments jaunes comme cause de sténose foraminale : la diapo 4 parle seulement d'ostéophytes uncovertébraux et facettaires (facteurs ostéo-disco-ligamentaires).");
  RM("Prudence", "Défilé thoracique : moteur ou pas ?", "cerv-r6", "Diapo 30 : troubles circulatoires, sensitifs et « éventuellement moteurs ». Tableau des D.D. (diapo 6) : « pas de déficits neurologiques, ENG le plus souvent normale ». Retenir : surtout vasculaire et sensitif, moteur rare.");

  // FIN
})();
