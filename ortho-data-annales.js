"use strict";
// Section « Kiné ortho » — ANNALES Papalia (document « Annales de kiné ortho.docx », 8721dbf05d).
// Chaque question d'ancien examen reçoit une réponse construite UNIQUEMENT à partir des cours (diapos hanche / SI + synthèse TM complète).
// Ce que le cours ne permet pas de répondre est signalé, avec une remarque.
(function () {
  const O = window.ORTHO = window.ORTHO || { zones: [], src: {}, chapitres: [], pathos: [], qcm: [], questions: [], cas: [], remarques: [] };
  ["techniques", "annales"].forEach(k => { O[k] = O[k] || []; });
  const add = (k, ...L) => O[k].push(...L);
  const ZD = { hanche: ["Hanche (TM)", "🦵"], si: ["Sacro-iliaque (TM)", "🦴"] };
  for (const [id, [nom, ico]] of Object.entries(ZD)) if (!O.zones.some(z => z.id === id)) O.zones.push({ id, nom, ico, prof: "Papalia" });

  const A = "8721dbf05d", H = "2359c18c94", S = "333dc6e14e", D = "6726f1aeaf";
  O.src["annales"] = { t: "Annales de kiné ortho (questions d'anciens examens, réponses d'étudiants)", doc: A };
  for (let p = 1; p <= 116; p++) O.src["hanche-p" + p] = O.src["hanche-p" + p] || { t: "TM Hanche (diapos Papalia 24-25) – p. " + p, doc: H, p };
  for (let p = 1; p <= 113; p++) O.src["si-p" + p] = O.src["si-p" + p] || { t: "TM Sacro-iliaque (diapos Papalia 24-25) – p. " + p, doc: S, p };
  const T = (k, t) => { O.src[k] = O.src[k] || { t: "Kiné-ortho-TM complète (synthèse d'étudiant) – " + t, doc: D }; };
  T("tmc-h-tech", "Hanche : techniques structurelles (traitement)"); T("tmc-h-mob", "Hanche : examen des mobilités articulaires"); T("tmc-h-red", "Hanche : testing manuel, red flags, coxarthrose"); T("tmc-h-intro", "Hanche : introduction, biomécanique, CFA, coxarthrose, boiteries"); T("tmc-h-tests", "Hanche : tests de diagnostic différentiel (FABER, FADIR, Ober, Thomas)"); T("tmc-h-tab", "Hanche : tableaux récapitulatifs (tableaux 4 à 17)");
  T("tmc-si-tfd", "SI : tests fonctionnels (TFD, TFA, Gillet-Rucklaüft, longueur de jambe, Downing, balance)"); T("tmc-si-instab", "SI : instabilité lombo-pelvienne"); T("tmc-si-ilant", "SI : réharmonisation de l'iliaque antérieur"); T("tmc-si-ilpost", "SI : réharmonisation de l'iliaque postérieur"); T("tmc-si-prov", "SI : tests de provocation de la douleur (cluster)");

  const lh = p => `<a href="#/ortho/doc/${H}/${p}">diapo hanche p. ${p}</a>`;
  const ls = p => `<a href="#/ortho/doc/${S}/${p}">diapo SI p. ${p}</a>`;
  const ld = `<a href="#/ortho/doc/${D}">TM complète</a>`;
  const an = `<a href="#/ortho/doc/${A}">annales</a>`;
  let k = 0;
  const Y = (zone, q, r, pathos, src) => add("annales", { id: "an-" + (++k), zone, q, r, annee: "", pathos, src: ["annales"].concat(src) });

  // ----------------------------- SACRO-ILIAQUE -----------------------------
  Y("si", "TFA et TFD : à quoi servent-ils, comment les réaliser et les interpréter ?", `
<ul><li><b>TFD</b> (debout) : mobilité de l'<b>iliaque par rapport au sacrum</b> ; <b>TFA</b> (assis sur un tabouret, pieds à plat, bras croisés) : mobilité du <b>sacrum</b>, le parasitage des MI étant éliminé (${ls(50)}, ${ls(54)}).</li>
<li>Après les tests de provocation ; « effacer le tableau » avant le TFD (${ls(49)}).</li>
<li>TM derrière, <b>pouces sous les EIPS</b> ; flexion complète débutant par la tête.</li>
<li>Côté en dysfonction : <b>balistique</b> de l'EIPS plus importante ; ils donnent le <b>côté</b>, pas le <b>type</b> (${ls(52)}).</li>
<li>4 possibilités : TFD+/TFA− → ilium ; TFD−/TFA+ → sacrum ; TFD+/TFA+ → sacrum en priorité ; TFD−/TFA− → investiguer ailleurs (${ls(55)}).</li></ul>`, ["si-p-ilant", "si-p-ilpost", "si-p-sacrum"], ["si-p49", "si-p50", "si-p52", "si-p54", "si-p55"]);
  Y("si", "L'ASLR : dans quels contextes, comment le réaliser et l'interpréter ?", `
<p>Le test apparaît à deux endroits du cours : <b>instabilité SIJ</b> (${ls(80)}) et <b>red flag de hanche</b> (« test d'élévation active horizontale », ${lh(70)}).</p>
<h3>Instabilité SIJ (${ls(80)}–${ls(83)})</h3>
<ul><li>DD ; lever la jambe activement (20-30 cm max, diapo ; « 20-30° » selon la synthèse et les annales) genou tendu, pied neutre, sans s'accrocher ni compenser.</li>
<li>Positif : EIAS <b>hétéro</b> qui part vers l'avant ; ${ld} et ${an} : stratégies d'aide (pieds ou bras qui s'enfoncent, tremblements…) ; l'asymétrie compte.</li>
<li>Le patient cote l'<b>effort (0-5)</b> et la <b>douleur</b>. Se 90 %, Sp 94 % : le test le plus discriminant.</li>
<li>Faciliter : grand dorsal (ADD isométrique d'épaule), chaîne antérieure (antépulsion) ; puis <b>pelvic belt test</b> (ceinture, compression, transverse).</li></ul>
<h3>Red flag de hanche (${lh(69)}, ${lh(70)})</h3>
<ul><li>Signe clinostatique : impossibilité de décoller et maintenir la jambe tendue à moins de 30°. Avec le test de la clé et la flexion croisée : médecin si <b>2 signes chez l'adulte, 1 chez l'enfant</b>.</li></ul>`, ["si-p-instab-sij", "hanche-p-redflags"], ["si-p80", "si-p81", "si-p82", "hanche-p69", "hanche-p70", "tmc-si-instab"]);
  Y("si", "Décrire et exécuter le test de Downing.", `
<ul><li>Test qui met le plus en évidence la mobilité SI mais <b>sans validité seul</b> (${ls(60)}) ; après avoir effacé le tableau et fait le test de longueur de jambe (même position).</li>
<li>Pieds retenus en position neutre par les cuisses du TM ; marquage ; tester d'abord la jambe saine ; triple flexion entre les manœuvres.</li>
<li><b>Allongement</b> : <b>ADD + RE</b> (+ traction dans l'axe ; « impaction » en plus) → ligament de <b>Bertin</b> → antériorise. Refus d'allonger → <b>dysfonction postérieure</b> (0 = primaire ; &lt; raccourcissement = secondaire) (${ls(61)}, ${ls(62)}).</li>
<li><b>Raccourcissement</b> : <b>ABD + RI</b> (+ impaction) → ligament <b>ischio-fémoral</b> → postériorise. Refus de raccourcir → <b>dysfonction antérieure</b> (${ls(63)}, ${ls(64)}).</li>
<li>Normal : 15 à 20 mm.</li></ul>
<p>⚠️ La réponse d'étudiant dit « compression » pour l'allongement et « ligaments de Berlin » ; la diapo dit traction pour l'allongement, impaction pour le raccourcissement, et ligaments de Bertin / ischio-fémoral.</p>`, ["si-p-ilant", "si-p-ilpost"], ["si-p60", "si-p61", "si-p62", "si-p63", "si-p64"]);
  Y("si", "Stork test : décrire et interpréter.", `
<ul><li>= <b>Gillet inversé</b> (Hungerford 2007), test d'<b>instabilité SIJ</b> (${ls(84)}).</li>
<li>Patient debout face au mur ; pouces sous l'EIPS de la <b>jambe portante</b> et S2 ; il lève la cuisse hétéro à 90°.</li>
<li>Normal : l'EIPS en charge bascule vers <b>postérieur</b>. Positif : bascule vers <b>antérieur</b> = manque d'activation = instabilité ; <b>fasciculations</b> = positif.</li></ul>`, ["si-p-instab-sij"], ["si-p84", "tmc-si-instab"]);
  Y("si", "La technique myotensive pour un iliaque postérieur.", `
<ul><li>Patient en <b>DD oblique</b>, jambe concernée <b>pendante hors de la table</b> ; TM entre les jambes ; main interne fixe l'hémi-bassin hétéro (EIAS), ou le patient se tient et replie sa jambe hétéro (${ls(103)}).</li>
<li>Main externe : <b>extension</b> de hanche jusqu'à une 1<sup>re</sup> BM ; <b>3 cycles inspi-expi</b> (nouvelle BM à l'expiration, maintien à l'inspiration) ; variante CR ; maintenir l'EIAS hétéro en postérieur (${ls(104)}).</li>
<li>Reposer le MI passivement ; 2-3×.</li></ul>
<p>⚠️ La réponse d'étudiant parle de « 2 CR en flexion » : le cours décrit un cycle respiratoire (variante CR) avec mise en <b>extension</b>.</p>`, ["si-p-ilpost"], ["si-p103", "si-p104", "tmc-si-ilpost"]);
  Y("si", "Technique myotensive de l'iliaque antérieur.", `
<ul><li>Patient en <b>DL côté sain</b>, pied en appui sur la hanche du praticien ; main céphalique au genou, main caudale empaume la <b>crête iliaque</b> (${ls(98)}).</li>
<li>Amener à la BM (appuis vers l'avant, arc de cercle, genou à 90°) ; <b>3 contractions de 3 s</b> d'extension de hanche contre résistance, 3 s de relâchement ; gagner en postériorisant.</li>
<li>À la fin de la 3<sup>e</sup> expiration : <b>extension puissante</b> (grand fessier) pour fixer ; ${ld} : pas jusqu'au bout ; reposer passivement ; 2-3× (${ls(99)}).</li>
<li>${ld} : précorrection en fixant l'autre SIJ (CF opposée en extension) ; « seule technique myotensive à se finir par une contraction concentrique ».</li></ul>`, ["si-p-ilant"], ["si-p97", "si-p98", "si-p99", "tmc-si-ilant"]);
  Y("si", "Contextualiser et montrer le test de Gaenslen.", `
<ul><li>Fait partie du <b>cluster de provocation</b> de la SI (${ls(21)}) ; Se 0,71, Sp 0,26 : à faire après le thigh thrust (le plus sensible) et la distraction (la plus spécifique) (${ls(24)}).</li>
<li>DD au bord de la table, une jambe fléchie, l'autre pendante ; TM latéral ; hyperflexion d'un côté (nutation, lig. ant.) et extension de l'autre (contre-nutation, lig. post.) ; 5 s ou 5 à-coups ; bilatéral.</li>
<li>Positif s'il reproduit la douleur du patient.</li></ul>`, ["si-p-ilant", "si-p-ilpost"], ["si-p21", "si-p24", "tmc-si-prov"]);
  Y("si", "Contextualiser et montrer le prone instability test.", `
<ul><li>Test d'<b>instabilité lombaire</b> (${ls(79)}).</li>
<li>1° DV en bord de table, pieds au sol ; pression P/A sur les épineuses → étage douloureux (${ls(86)}).</li>
<li>2° Le patient lève les 2 jambes et le TM appuie sur la même épineuse ; positif si la <b>D+ diminue</b> (stabilisation par les érecteurs) (${ls(87)}).</li></ul>`, ["si-p-instab-lomb"], ["si-p86", "si-p87", "tmc-si-instab"]);
  Y("si", "Technique directe pour l'iliaque postérieur.", `
<ul><li>Procubitus, <b>coussin sous la cuisse</b>, jambe croisée (pré-correction d'extension) ; TM du côté opposé de préférence (aussi en homolatéral), fente avant à la tête (${ls(105)}, ${ls(106)}).</li>
<li>Contact sur l'<b>EIPS</b> en <b>double pisiforme</b> ; recherche de la BMF/BMR puis <b>Kaltenborn grade III 60 s (2 × 30″)</b> ; aucun thrust.</li>
<li>Erreur : privilégier la profondeur de l'appui (extension lombaire dangereuse). Uniquement sous la direction du maître de stage.</li></ul>
<p>⚠️ La réponse d'étudiant place le coussin « sous l'EIAS » ; la diapo dit « au niveau de la cuisse ».</p>`, ["si-p-ilpost"], ["si-p105", "si-p106", "tmc-si-ilpost"]);
  Y("si", "Test de Gillet-Rucklaüft.", `
<ul><li>Mobilité physiologique des iliaques / sacrum lors de la flexion-extension du MI ; appui léger contre un mur ; pouce sur l'EIPS, l'autre sous S1 ou sur S2 (${ls(56)}).</li>
<li><b>Gillet</b> (flexion de hanche ≥ 90°) : iliaque vers postérieur, EIPS vers le bas et l'arrière, sillon qui se creuse ; s'il ne descend pas → <b>iliaque antérieur</b>.</li>
<li><b>Rucklaüft</b> (extension glissée) : iliaque vers antérieur, EIPS vers le haut et l'avant, sillon qui se comble ; s'il ne remonte pas → <b>iliaque postérieur</b> (${ls(57)}, ${ls(95)}, ${ls(102)}).</li></ul>`, ["si-p-ilant", "si-p-ilpost"], ["si-p56", "si-p57", "si-p95", "si-p102"]);
  Y("si", "Pelvic belt test.", `
<ul><li>Test d'<b>instabilité SIJ</b>, réalisé <b>après l'ASLR</b> : ASLR refait avec une <b>ceinture compressive</b> (sangle de Mulligan) (${ls(82)}).</li>
<li>Positif si l'exercice s'améliore sensiblement et/ou la D+ diminue.</li>
<li>Variantes : compression des ailes iliaques par le TM ; contraction du transverse (${ls(83)}). Traitement : ceinture et surtout contrôle moteur (${ls(92)}).</li></ul>`, ["si-p-instab-sij"], ["si-p82", "si-p83", "si-p92"]);

  // ----------------------------- HANCHE -----------------------------
  Y("hanche", "Technique de décompression latérale : indications, contre-indications, variantes.", `
<ul><li><b>Indications</b> : arthrose du pôle médial ; D+ au test de flexion-adduction (dysfonction médiale) ; ostéonécrose ; algodystrophie (SDRC I) (${lh(108)}).</li>
<li><b>CI</b> : traumatisme vasculaire ; pathologie chirurgicale du pli de l'aine (canal inguinal).</li>
<li>(1) main dans l'aine (au plus près), main sur le genou ; (2) contre-appui du <b>thorax</b>, la <b>RI aide</b> au glissement latéral (${lh(109)}) ; (3) avec <b>sangle</b>, plus large, forte et confortable (${lh(110)}).</li>
<li>On fixe le roulement et on travaille le glide, ou l'inverse (roulement en ADD) ; Kaltenborn.</li></ul>`, ["hanche-p-dysf-med", "hanche-p-coxarthrose"], ["hanche-p108", "hanche-p109", "hanche-p110", "tmc-h-tech"]);
  Y("hanche", "Parler des 2 types de coxarthrose.", `
<ul><li><b>Expulsive</b> : insuffisance de couverture du toit → hyperpression du toit de la tête → traction <b>caudale</b> dans l'axe du fémur (${lh(5)}).</li>
<li><b>Protrusive</b> : tête en appui profond → hyperpression <b>médiale</b> → traction <b>latérale</b> dans l'axe du col.</li>
<li>Traction en début de séance (${lh(14)}).</li></ul>`, ["hanche-p-coxarthrose"], ["hanche-p5", "hanche-p14"]);
  Y("hanche", "Investiguer les rotations de hanche.", `
<ul><li>Positions : DD hanche à 90° ; DD genoux en bout de table, pieds pendants ; DV genou à 90° ; appréciation subjective (${lh(59)}–${lh(61)}).</li>
<li>Bilan qualitatif : course fluide ? ressaut (tendon, labrum) ? craquement (articulaire) ? ; fin de course : dur = osseux, ferme et élastique = capsulo-ligamentaire, mou = musculaire (${lh(44)}).</li>
<li>Normales : RE ≈ 45°, RI ≈ 30° (${lh(66)}) ; plus amples à 90° de flexion par relâchement du ligament de <b>Bertin</b> (${lh(63)}).</li>
<li>Pièges : coup d'œil trompeur (${lh(62)}), laxité du genou (${lh(66)}).</li>
<li>Déficit de RI : articulaire ou piriforme ? (${lh(64)}) ; ${ld} : bump antérieur, rétraction des rotateurs externes, coxarthrose polaire antéro-inférieure, ostéochondromatose. Déficit de RE : bump postérieur, rétraction des RI, coxarthrose postérieure, ostéochondromatose.</li></ul>`, ["hanche-p-dysf-re", "hanche-p-dysf-ri", "hanche-p-piriforme"], ["hanche-p44", "hanche-p59", "hanche-p63", "hanche-p64", "hanche-p66", "tmc-h-tab"]);
  Y("hanche", "Décrire les signes de la douleur pour un conflit articulaire.", `
<p><b>Le document d'annales ne donne pas de réponse (« ??? »).</b> Éléments du cours :</p>
<ul><li>CFA : anomalies morphologiques osseuses → contact anormal durant le mouvement (came / tenaille) ; à rechercher chez le <b>jeune adulte</b> (${lh(2)}, ${lh(4)}).</li>
<li>Douleur intra-articulaire : <b>pli de l'aine</b>, face antérieure de cuisse, jamais vers la crête ; <b>signe du C</b> (${lh(8)}).</li>
<li>Accroupissement → conflit antérieur, déficit de flexion (${lh(32)}) ; fin de course en <b>arrêt dur</b> = contact osseux (${lh(44)}).</li>
<li><b>FADIR</b> à 90° : D+ au pli de l'aine → CFA ou lésion labrale (${lh(78)}, ${lh(79)}) ; ${ld} : tests dynamiques en RE et en RI ; flexion croisée (ne pas arriver à l'aplomb de l'autre hanche = conflit).</li></ul>`, ["hanche-p-cfa"], ["hanche-p2", "hanche-p4", "hanche-p8", "hanche-p32", "hanche-p44", "hanche-p78", "hanche-p79", "tmc-h-tab"]);
  Y("hanche", "Quelle correction pour un déficit d'extension ? En faire une.", `
<ul><li>Correction d'un déficit d'extension : glide <b>haut et avant</b> (${lh(29)}) ; dysfonction postérieure → antériorisation (${lh(91)}).</li>
<li><b>Antériorisation (1)</b> : glissement antérieur pendant une extension, homo ou hétéro, coussin pour fixer la SIJ (${lh(102)}–${lh(104)}) ; <b>(2)</b> en RE en DV (position luxante, pas de PTH) (${ld}) ; <b>(3)</b> jeunes/sportifs, jambe hors de la table (${lh(105)}).</li>
<li>CI : <b>ostéonécrose</b>.</li></ul>`, ["hanche-p-dysf-post"], ["hanche-p29", "hanche-p91", "hanche-p102", "hanche-p104", "hanche-p105", "tmc-h-tech"]);
  Y("hanche", "Test d'Ober.", `
<ul><li>Latérocubitus côté sain ; main crâniale maintient <b>fermement</b> le bassin ; main caudale amène le MI en <b>ABD + extension</b>, genou à 90°, puis le laisse descendre (${lh(81)}).</li>
<li>Reste en abduction → <b>hypoextensibilité / contracture du TFL</b> ; D+ à l'abaissement → tendinopathie / faiblesse.</li>
<li>Test de <b>Noble</b> : cité diapo p. 9 avec Rennes pour l'ITB/TFL ; ${ld} le décrit comme un Ober « modifié ».</li></ul>`, ["hanche-p-extra"], ["hanche-p9", "hanche-p81", "tmc-h-tests"]);
  Y("hanche", "Un patient avec un manque d'amplitude en adduction : que faire ?", `
<ul><li>Déficit d'ADD = <b>dysfonction médiale</b> (tête logée médialement, refuse le glide latéral) (${lh(89)}) ; correction : glide <b>haut et latéral</b> (${lh(29)}).</li>
<li>Traitement : <b>décompression latérale</b> (glissement latéral) et ses variantes (${lh(91)}, ${lh(108)}–${lh(110)}).</li></ul>`, ["hanche-p-dysf-med"], ["hanche-p29", "hanche-p89", "hanche-p91", "hanche-p108"]);
  Y("hanche", "Déficit en rotation latérale : quelle technique ?", `
<ul><li>Correction d'un déficit de RE : glide <b>avant et médial</b> (${lh(29)}).</li>
<li><b>Restriction de RL (1)</b> : sangle de décoaptation latérale (« même si en contradiction avec Kaltenborn ») (${lh(113)}).</li>
<li><b>(2)</b> : homo ou hétéro ; a. roulement en RE (CR), contre-appui sur le bord post. du grand trochanter, prise sus-malléolaire ; b. glide postéro-antérieur juste sous le bord post. du trochanter en maintenant la RE ; c. les deux (${lh(114)}). On fixe le glide ou le roulement.</li></ul>`, ["hanche-p-dysf-ri"], ["hanche-p29", "hanche-p113", "hanche-p114", "tmc-h-tech"]);
  Y("hanche", "Manœuvre pour un déficit d'abduction.", `
<ul><li>Déficit d'ABD = <b>dysfonction latérale</b> ; correction <b>bas et médial</b> → <b>glissement médial</b> (${lh(29)}, ${lh(91)}).</li>
<li>Lors d'une ABD, poussée perpendiculaire au fémur <b>sur</b> le grand trochanter (ou <b>sous</b> si douloureux) ; la RE aide (${lh(106)}) ; variante grand bras de levier avec contraction des adducteurs (${lh(107)}).</li>
<li>CI : arthrose évoluée, ostéonécrose.</li></ul>`, ["hanche-p-dysf-lat"], ["hanche-p29", "hanche-p91", "hanche-p106", "hanche-p107"]);
  Y("hanche", "Donner les caractéristiques de la douleur extra-articulaire de hanche.", `
<ul><li>Plus souvent à la <b>fesse</b> ou à la <b>face postérieure du grand trochanter</b> ; tendinopathie glutéale (boiterie…), ITB / TFL (Noble, Rennes…) ; l'irradiation peut descendre <b>sous le genou</b> (${lh(9)}).</li>
<li>À opposer à l'intra-articulaire : aine, face antérieure de cuisse, jusqu'au genou mais pas en dessous, signe du C (${lh(8)}).</li></ul>`, ["hanche-p-extra"], ["hanche-p8", "hanche-p9"]);
  Y("hanche", "Montrer le log roll.", `
<ul><li>= <b>test de la clé</b> = test de <b>Freiberg</b> (« Log-Roll ») : un des 3 tests red flags (${lh(69)}).</li>
<li>DD jambes tendues ; main sur la cuisse, l'autre au-dessus du genou (pas sur le pied : laxité, valgus/varus de cheville) ; RE/RI maximales puis relâchement : <b>retour élastique</b> (${lh(71)}, ${lh(72)}).</li>
<li>Positif : D+ en rotation médiale et latérale ; click ou ressaut (${lh(73)}).</li></ul>
<p>⚠️ La réponse d'étudiant écrit « Feidberg ».</p>`, ["hanche-p-redflags"], ["hanche-p69", "hanche-p71", "hanche-p72", "hanche-p73"]);
  Y("hanche", "Test de Thomas et Thomas modifié.", `
<ul><li><b>Original</b> : DD, le patient amène un genou vers le tronc (assez pour effacer la lordose, pas maximal) ; la cuisse testée qui décolle → ilio-psoas ou rétraction capsulo-ligamentaire (${lh(84)}, ${lh(87)}).</li>
<li><b>Modifié</b> : DD en bord de table, MI testé non soutenu (${lh(85)}) ; normal (${ld}) : cuisse horizontale, tibia vertical.</li>
<li>Interprétation (${lh(87)}) : flexion de hanche non réductible par l'extension passive du genou → ilio-psoas / capsule ; gain d'extension de hanche quand on étend le genou, ou majoration de la flexion quand on fléchit le genou → <b>droit fémoral</b> ; ABD + RE spontanées → TFL.</li></ul>`, ["hanche-p-dysf-post"], ["hanche-p84", "hanche-p85", "hanche-p87", "tmc-h-tests"]);
  Y("hanche", "Les critères d'exclusion de la prise en charge.", `
<ul><li>Red flags (${lh(68)}) : D+ <b>inflammatoire non mécanique</b> (coxite, ostéonécrose, fissure) ; D+ à l'appui avec limitation sur <b>2-3 plans</b> (≠ schéma capsulaire).</li>
<li>3 tests (${lh(69)}) : <b>élévation active horizontale</b> (signe clinostatique), <b>test de la clé</b> (log roll / Freiberg), <b>flexion croisée</b>.</li>
<li>Médecin si <b>2 signes chez l'adulte, 1 chez l'enfant</b>.</li></ul>`, ["hanche-p-redflags"], ["hanche-p68", "hanche-p69", "hanche-p70", "hanche-p74"]);
  Y("hanche", "Les techniques pour gagner en flexion de hanche.", `
<ul><li>Correction d'un déficit de flexion : <b>bas et arrière</b> (${lh(29)}).</li>
<li>Décompression du pôle supérieur (${lh(92)}) ; glissement caudal hanche à 90° (${lh(94)}).</li>
<li>Postériorisation 1 à 4 (glide post., + traction caudale, + flexion ; jeunes/sportifs) (${lh(95)}–${lh(99)}).</li>
<li>Cumul de techniques (${ld}) ; cumul (2) assis, contre-prise sur l'EIPS : <b>CR des extenseurs de hanche</b> ; cumul (3) patient sanglé à la table, roulement avec l'épaule (${lh(100)}) ; traction sanglée (limitations proches de 90°) (${lh(101)}).</li>
<li>Ajouter une <b>RI</b> pour favoriser le glide postérieur (${ld}).</li></ul>
<p>Le document d'annales laisse « Technique de CR : ?? » : selon la synthèse, il s'agit du CR des <b>extenseurs</b> de hanche dans le cumul (2).</p>`, ["hanche-p-dysf-ant"], ["hanche-p29", "hanche-p92", "hanche-p95", "hanche-p96", "hanche-p100", "hanche-p101", "tmc-h-tech"]);
  Y("hanche", "Expliquer la boiterie de Trendelenburg.", `
<ul><li>Inclinaison du bassin du <b>côté opposé à l'appui</b> + inclinaison compensatrice des épaules du côté de l'appui → insuffisance du <b>moyen et petit fessier</b> (et TFL) <b>du côté de l'appui</b> (${lh(33)}).</li>
<li>Boiterie par <b>faiblesse musculaire</b>, sans arthrose (${lh(34)}) ; ${ld} : « démarche du top model » ; en unipodal le MF doit fournir 3 à 3,5 × le poids du corps.</li>
<li>Ne pas confondre avec <b>Duchenne</b> (tronc penché du côté algique, coxarthrose) (${lh(37)}).</li></ul>
<p>⚠️ La réponse d'étudiant dit « chute du bassin du côté de l'appui » : c'est faux selon la diapo p. 33.</p>`, ["hanche-p-boiterie"], ["hanche-p33", "hanche-p34", "hanche-p37", "tmc-h-intro"]);
  Y("hanche", "Expliquer les 2 CFA.", `
<ul><li>CFA = ensemble d'anomalies morphologiques osseuses → <b>contact anormal</b> durant le mouvement (${lh(4)}).</li>
<li><b>Came</b> : proéminence osseuse non sphérique du col proximal ou de la jonction tête-col.</li>
<li><b>Tenaille</b> : couverture acétabulaire excessive par-dessus la tête (diverses variantes morphologiques).</li></ul>`, ["hanche-p-cfa"], ["hanche-p4"]);
  Y("hanche", "Tester l'adduction de hanche.", `
<ul><li>Comme l'abduction ; membre controlatéral neutre, en ABD ou en ADD (préférence) ; main sur le bassin ; <b>15 à 20°</b> (${lh(56)}).</li>
<li>Qualité de la course et sensation de fin de course (${lh(44)}).</li>
<li>Correction d'un déficit : <b>haut et latéral</b> (${lh(29)}).</li></ul>`, ["hanche-p-dysf-med"], ["hanche-p29", "hanche-p44", "hanche-p56"]);
  Y("hanche", "Techniques de postériorisation.", `
<ul><li>(1) Glissement postérieur simple, tête à 2 travers de doigt sous l'EIAS et 2 en dedans (${lh(95)}) ;</li>
<li>(2) glide post. + traction caudale + flexion (double glide + roulement) (${lh(96)}, ${lh(97)}) ; variante en <b>RI</b> (${ld}) ;</li>
<li>(3) avec traction caudale (${lh(99)}) ; (4) sujets jeunes / sportifs, en limite de flexion (${lh(98)}).</li>
<li>Indications : dysfonction antérieure, limitation de flexion ; CI : bursite rétro-trochantérienne hyperalgique, compression du paquet vasculo-nerveux.</li></ul>
<p>⚠️ « Technique Julien » et « technique Papalia (prise étranglement) » citées dans les annales ne sont décrites ni dans les diapos ni dans la synthèse sous ces noms.</p>`, ["hanche-p-dysf-ant"], ["hanche-p95", "hanche-p96", "hanche-p97", "hanche-p98", "hanche-p99", "tmc-h-tech"]);

  // =====================================================================
  // QCM tirés des annales
  // =====================================================================
  let n = 0;
  const Q = (zone, patho, tech, q, a, d, expl, src) => add("qcm", { id: "an-q" + (++n), zone, patho, tech, chap: "", q, a, d, expl, src });
  Q("si", "si-p-ilant", "si-t-tfd", "Annales – Que permettent de démontrer le TFA et le TFD ?", ["Le côté de la dysfonction, mais pas son sens (type)"], ["Le type de dysfonction mais pas le côté", "Une instabilité SIJ", "Une coxarthrose"], "Diapo SI p. 52.", "si-p52");
  Q("si", "", "si-t-tfd", "Annales – Quand réalise-t-on le TFD et le TFA ?", ["Après les tests de provocation de la douleur"], ["Avant toute anamnèse", "Après la technique myotensive", "Uniquement en fin de traitement"], "Diapo SI p. 48 ; annales.", "si-p48");
  Q("si", "", "si-t-tfd", "Annales – Au TFD, que signifie une balistique plus grande d'une EIPS ?", ["C'est le côté de la dysfonction"], ["C'est le côté sain", "C'est une instabilité", "Le test est raté"], "Diapo SI p. 51.", "si-p51");
  Q("hanche", "hanche-p-dysf-med", "hanche-t-decomplat1", "Annales – Contre-indications de la décompression latérale ?", ["Pathologie chirurgicale de l'aine", "Traumatisme vasculaire"], ["Arthrose du pôle médial", "Douleur en flexion-adduction"], "Diapo hanche p. 108.", "hanche-p108");
  Q("hanche", "hanche-p-dysf-med", "hanche-t-decomplat2", "Annales – Dans la décompression latérale, quelle rotation augmente le glissement latéral ?", ["La rotation interne"], ["La rotation externe", "Aucune", "L'extension"], "Diapo hanche p. 109-110.", "hanche-p109");
  Q("hanche", "hanche-p-coxarthrose", "", "Annales – Coxarthrose extrusive (expulsive) : quelle solution ?", ["Décoapter vers caudal, dans l'axe du fémur"], ["Décompression vers latéral dans l'axe du col", "Compression du pôle médial", "Glissement médial"], "Diapo hanche p. 5.", "hanche-p5");
  Q("hanche", "hanche-p-coxarthrose", "", "Annales – Coxarthrose protrusive : quelle solution ?", ["Décompression vers latéral, dans l'axe du col fémoral"], ["Décoaptation caudale dans l'axe du fémur", "Antériorisation", "Thrust"], "Diapo hanche p. 5.", "hanche-p5");
  Q("si", "si-p-instab-sij", "si-t-aslr", "Annales – Dans quels deux contextes retrouve-t-on l'ASLR ?", ["Tests d'instabilité de la sacro-iliaque", "Tests red flags de la coxo-fémorale"], ["Tests de provocation de la douleur SI", "Tests de conflit fémoro-acétabulaire"], "Diapo SI p. 79-80 et hanche p. 69-70.", "si-p80");
  Q("si", "si-p-instab-sij", "si-t-aslr", "Annales – ASLR : quelles compensations rendent le test positif ?", ["EIAS hétéro qui se lève", "Pied ou membres supérieurs qui s'enfoncent dans la table", "Tremblements"], ["Genou qui reste tendu", "Respiration calme"], "Diapo SI p. 80 et synthèse TM complète.", "tmc-si-instab");
  Q("si", "si-p-instab-sij", "si-t-aslr", "Annales – ASLR : qu'est-ce qui est important à comparer ?", ["L'asymétrie entre les 2 côtés"], ["La vitesse de levée", "La couleur de la peau", "La fréquence cardiaque"], "Synthèse TM complète : l'asymétrie est recherchée.", "tmc-si-instab");
  Q("hanche", "hanche-p-redflags", "hanche-t-clino", "Annales – Red flags de hanche : combien de signes imposent un avis médical chez l'adulte ?", ["2"], ["1", "3", "Aucun"], "Diapo hanche p. 69 (1 chez l'enfant).", "hanche-p69");
  Q("hanche", "hanche-p-dysf-re", "hanche-t-mob-rot", "Annales – Une RI limitée peut être due à…", ["Un conflit antérieur", "Une rétraction des rotateurs externes (piriforme)", "Une coxarthrose du pôle antéro-inférieur", "Une ostéochondromatose"], ["Une rétraction des rotateurs internes", "Un conflit postérieur"], "Synthèse TM complète, tableau 16 ; diapo hanche p. 64.", "tmc-h-tab");
  Q("hanche", "hanche-p-dysf-ri", "hanche-t-mob-rot", "Annales – Une RE limitée peut être due à…", ["Un conflit postérieur", "Une rétraction des rotateurs internes", "Une coxarthrose postérieure"], ["Un conflit antérieur", "Une rétraction du piriforme"], "Synthèse TM complète, tableau 16.", "tmc-h-tab");
  Q("si", "si-p-ilpost", "si-t-downing", "Annales – Downing : si la jambe refuse de s'allonger, quelle dysfonction ?", ["Dysfonction postérieure"], ["Dysfonction antérieure", "Instabilité", "Sacro-iliite"], "Diapo SI p. 61-62.", "si-p62");
  Q("si", "si-p-ilant", "si-t-downing", "Annales – Downing : si la jambe refuse de se raccourcir, quelle dysfonction ?", ["Dysfonction antérieure"], ["Dysfonction postérieure", "Instabilité", "Aucune"], "Diapo SI p. 63-64.", "si-p64");
  Q("si", "si-p-instab-sij", "si-t-stork", "Annales – Stork test : où se placent les pouces ?", ["Sous l'EIPS de la jambe portante et sur S1/S2"], ["Sur les EIAS", "Sous l'EIPS de la jambe qui se lève", "Sur les ischions"], "Diapo SI p. 84 (EIPS et S2).", "si-p84");
  Q("hanche", "hanche-p-dysf-post", "hanche-t-ant2", "Annales – Pourquoi la technique d'antériorisation en DV avec RE est-elle délicate ?", ["C'est une position luxante"], ["Elle comprime le paquet vasculo-nerveux", "Elle est trop facile", "Elle tend le ligament rond"], "Synthèse TM complète : pas en cas de prothèse.", "tmc-h-tech");
  Q("hanche", "hanche-p-extra", "hanche-t-ober", "Annales – Test d'Ober : quand est-il positif ?", ["Quand la cuisse reste horizontale (ne descend pas) : hypoextensibilité du TFL"], ["Quand la cuisse tombe sous le plan de la table", "Quand le genou s'étend", "Quand le pied part en RI"], "Diapo hanche p. 81.", "hanche-p81");
  Q("hanche", "hanche-p-dysf-ri", "hanche-t-rotlat2", "Annales – Déficit de rotation latérale : quel glide travaille-t-on ?", ["Le glide antérieur (avec médial)"], ["Le glide postérieur", "Le glide caudal seul", "Aucun glide"], "Diapo hanche p. 29 et p. 114.", "hanche-p114");
  Q("si", "", "si-t-gaenslen", "Annales – Pourquoi réaliser Gaenslen après le cisaillement et la distraction ?", ["Il est moins sensible et moins spécifique"], ["Il est plus douloureux", "Il est contre-indiqué en premier", "Il nécessite le patient debout"], "Diapo SI p. 21 et 24.", "si-p24");
  Q("si", "si-p-instab-lomb", "si-t-prone", "Annales – Prone instability test : que recherche-t-on à la palpation de L5 à L1 ?", ["Une douleur, pas forcément LA douleur du patient"], ["LA douleur exacte du patient obligatoirement", "Une crépitation", "Une hypermobilité visible"], "Synthèse TM complète et annales.", "tmc-si-instab");
  Q("hanche", "hanche-p-dysf-lat", "hanche-t-glissmed1", "Annales – Déficit d'abduction : quel glide recherche-t-on ?", ["Le glide vers médial (interne)"], ["Le glide vers latéral", "Le glide postérieur", "Le glide crânial"], "Diapo hanche p. 29 et p. 106.", "hanche-p106");
  Q("hanche", "hanche-p-extra", "", "Annales – Douleur extra-articulaire de hanche : à quoi pense-t-on ?", ["Tendinopathie glutéale", "Tendinopathie de la bandelette ilio-tibiale / TFL"], ["Coxarthrose protrusive", "Conflit fémoro-acétabulaire"], "Diapo hanche p. 9.", "hanche-p9");
  Q("hanche", "hanche-p-redflags", "hanche-t-logroll", "Annales – Log roll : où cherche-t-on la douleur ?", ["Dans l'aine"], ["Dans la fesse", "Au genou", "Dans le dos"], "Annales ; diapo hanche p. 71-73.", "hanche-p71");
  Q("hanche", "hanche-p-dysf-post", "hanche-t-thomasmod", "Annales – Thomas modifié : si la cuisse descend quand on étend le genou, qu'en déduit-on ?", ["Hypoextensibilité du droit fémoral"], ["Hypoextensibilité du psoas", "Faiblesse du quadriceps", "Rétraction capsulaire"], "Diapo hanche p. 87.", "hanche-p87");
  Q("hanche", "hanche-p-dysf-ant", "hanche-t-cumul2", "Annales – Quel CR utilise-t-on pour gagner en flexion de hanche ?", ["Un CR des extenseurs de hanche"], ["Un CR des fléchisseurs", "Un CR des adducteurs", "Aucun CR"], "Synthèse TM complète (cumul de techniques 2).", "tmc-h-tech");
  Q("hanche", "hanche-p-dysf-ant", "", "Annales – Que peut-on ajouter pour favoriser le glide postérieur lors du gain de flexion ?", ["Une rotation interne"], ["Une rotation externe", "Une abduction", "Une extension"], "Synthèse TM complète.", "tmc-h-tech");
  Q("hanche", "hanche-p-boiterie", "hanche-t-trendelenburg", "Annales – Trendelenburg : de quel côté le bassin chute-t-il réellement selon les diapos ?", ["Du côté opposé à l'appui"], ["Du côté de l'appui", "En avant", "Il ne chute pas"], "Diapo hanche p. 33 (la réponse d'étudiant des annales est fausse).", "hanche-p33");
  Q("hanche", "hanche-p-boiterie", "hanche-t-trendelenburg", "Annales – Trendelenburg : de quel côté s'inclinent les épaules ?", ["Du côté de l'appui"], ["Du côté opposé à l'appui", "Vers l'avant", "Elles restent horizontales"], "Diapo hanche p. 33.", "hanche-p33");
  Q("hanche", "hanche-p-dysf-med", "hanche-t-mob-add", "Annales – Amplitude normale d'adduction de hanche ?", ["15 à 20°"], ["45°", "30 à 40°", "5°"], "Diapo hanche p. 56.", "hanche-p56");
  Q("si", "si-p-instab-sij", "si-t-belt", "Annales – Quand réalise-t-on le pelvic belt test ?", ["Dans les tests d'instabilité SIJ, après l'ASLR"], ["Avant les tests de provocation", "Dans les tests de coxarthrose", "Uniquement en cas de TFA +"], "Diapo SI p. 82.", "si-p82");
  Q("si", "si-p-ilant", "si-t-mitchell-ant", "Annales – Technique myotensive de l'iliaque antérieur : comment fixe-t-on la position à la fin ?", ["Contraction concentrique du grand fessier en extension, sans aller jusqu'au bout"], ["Thrust en flexion", "Contraction des fléchisseurs", "Étirement du droit fémoral"], "Diapo SI p. 99 ; synthèse : pas jusqu'au bout.", "si-p99");

  // =====================================================================
  // REMARQUES (annales)
  // =====================================================================
  const R = (t, s, txt) => add("remarques", { g: "Papalia – annales : erreurs et trous", t, s, txt });
  R("Trendelenburg : chute du bassin du mauvais côté", "hanche-p33", "Réponse d'étudiant des annales : « chute du bassin du côté de l'appui ». Diapo hanche p. 33 : inclinaison du bassin du côté OPPOSÉ à l'appui, épaules penchées du côté de l'appui.");
  R("Conflit articulaire : question sans réponse", "hanche-p4", "Les annales laissent « Décrire les signes de la douleur pour un conflit articulaire » sans réponse (« ??? »). Le cours ne contient pas de liste « signes du conflit » ; la réponse de l'appli rassemble les éléments épars (aine, signe du C, arrêt dur, FADIR, accroupissement, tests dynamiques de la synthèse)." );
  R("« Technique de CR ?? » pour la flexion", "tmc-h-tech", "Les annales écrivent « Technique de CR : ?? ». Seule la synthèse TM complète décrit un CR pour gagner la flexion : le CR des extenseurs de hanche dans le « cumul de techniques (2) ». Aucune diapo ne le précise.");
  R("Techniques « Julien » et « Papalia (prise étranglement) »", "annales", "Citées dans les annales pour la postériorisation ; aucun support du cours ne les décrit sous ces noms. Elles ne sont donc pas expliquées dans l'appli.");
  R("Myotensive de l'iliaque postérieur : « 2 CR en flexion » ?", "si-p103", "Annales : « BM1 puis 2 CR en flexion ». Diapo SI p. 103 : extension de hanche, puis cycle de 3 inspi-expi (variante CR). Même écart pour l'iliaque antérieur : annales « 2 CR jusque BM3 », diapo p. 98 « 3 contractions de 3 s ». La position décrite dans les annales (DL face à nous, jambe supra-latérale sur notre crête iliaque) diffère aussi de la diapo (pied en appui sur la hanche du praticien).");
  R("Log roll : « Feidberg »", "hanche-p69", "Annales : « test de Feidberg ». Diapo hanche p. 69 : test de Freiberg (« Log-Roll »), synthèse : « Freidberg ».");
  R("Stork test : S1/S2 ou S2 ?", "si-p84", "Annales : pouce « sur S1/S2 ». Diapo SI p. 84 : « pouces sous EIPS et S2 ». Pour le Gillet (p. 56) : « sous S1 ou sur S2 ».");
  R("Gaenslen « moins sensible et moins spécifique »", "si-p24", "Annales : Gaenslen se fait après cisaillement et distraction car « moins sensible et moins spécifique ». Les diapos donnent Se 0,71 / Sp 0,26 pour Gaenslen, contre « le plus sensible » (thigh thrust) et « le plus spécifique » (distraction, Se 0,91 / Sp 0,78) ; l'ordre de Laslett (p. 24) ne cite pas Gaenslen.");
  R("Iliaque postérieur, technique directe : coussin sous l'EIAS ?", "si-p105", "Annales : « petit coussin sous EIAS ». Diapo SI p. 105 : « coussin au niveau de la cuisse » ; la synthèse ajoute « un petit essuie sous la cuisse du côté traité ».");
  R("Annales sans année ni source", "annales", "Le document d'annales ne donne ni l'année des questions ni l'auteur des réponses : ce sont des réponses d'étudiants, parfois incomplètes ou fausses. L'appli les remplace par des réponses tirées des cours.");
})();
