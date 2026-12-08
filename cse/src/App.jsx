import React, { useState, useMemo, useEffect } from 'react';
import {
  ShieldCheck,
  HardHat,
  Activity,
  Briefcase,
  TrendingDown,
  Wrench,
  Award,
  CheckCircle2,
  XCircle,
  HelpCircle,
  ArrowRight,
  RotateCcw,
  Plus,
  Trash2,
  Edit3,
  Download,
  Upload,
  Settings,
  Eye,
  BookOpen,
  AlertTriangle,
  Sparkles,
  Layers,
  Target,
  Users,
  ChevronLeft,
  Save,
  Copy,
  Check
} from 'lucide-react';

// ============================================================================
// VERSION STAGIAIRE
// Compilée avec --define:__TRAINEE__=true : pas de mode Architecte (qui expose
// les corrigés et l'export JSON), contenu figé, bilan à montrer au formateur.
// ============================================================================
const TRAINEE = typeof __TRAINEE__ !== 'undefined' && __TRAINEE__ === true;

// ============================================================================
// DONNÉES PÉDAGOGIQUES INITIALES (5 MODULES - 33 CAS : 6 + 7 + 8 + 6 + 6)
// ============================================================================

const INITIAL_DATA = {
  settings: {
    academyName: "Mission CSE : L'Académie SSCT",
    trainerName: "Formateur Référent SSCT",
    learningMode: true, // Affiche des indices méthodologiques avant de valider
    streakBonus: true,  // Bonus de points en cas de bonnes réponses consécutives
    targetDiplomaScore: 1500, // Score cible pour le diplôme Expert SSCT
    enabledModules: {
      mod1: true,
      mod2: true,
      mod3: true,
      mod4: true,
      mod5: true,
    }
  },

  // MODULE 1 : Du Danger au Dommage + Typologie des risques (Direct, Différé, Caché)
  mod1: [
    {
      id: 'm1-1',
      context: "Entrepôt Logistique - Allée de préparation B",
      icon: "forklift",
      story: "Une flaque d'huile hydraulique s'est formée au sol près du quai. Karim traverse rapidement l'allée les bras chargés de colis, son pied glisse sur l'huile et il chute lourdement sur le poignet.",
      elements: {
        danger: "Flaque d'huile hydraulique rendant le sol glissant",
        situation: "Salarié marchant dans l'allée encombrée à proximité de la flaque",
        declencheur: "Perte d'adhérence de la chaussure au contact de l'huile",
        dommage: "Fracture du poignet droit et contusions"
      },
      optionsPool: [
        "Flaque d'huile hydraulique rendant le sol glissant",
        "Salarié marchant dans l'allée encombrée à proximité de la flaque",
        "Perte d'adhérence de la chaussure au contact de l'huile",
        "Fracture du poignet droit et contusions"
      ],
      riskType: "direct", // direct | differe | cache
      hint: "Le Danger est la propriété intrinsèque qui peut causer un tort. L'événement déclencheur fait basculer la situation en accident immédiat.",
      explanation: "Mécanisme classique d'accident : le danger (huile) + l'exposition d'un opérateur (situation dangereuse) = Risque de chute de plain-pied. Il s'agit d'un Risque Direct car le dommage (fracture) survient instantanément lors de l'événement."
    },
    {
      id: 'm1-2',
      context: "Atelier Menuiserie & Usinage",
      icon: "factory",
      story: "Depuis 8 ans, Sophie travaille près d'une défonceuse émettant 92 dB(A) sans capotage acoustique. À force de micro-traumatismes sonores quotidiens, le médecin du travail diagnostique une hypoacousie irréversible.",
      elements: {
        danger: "Émission sonore intense de la machine (92 dB(A))",
        situation: "Opératrice travaillant quotidiennement à son poste sans insonorisation",
        declencheur: "Dépassement prolongé et répété du seuil lésionnel auditif sur plusieurs années",
        dommage: "Surdité professionnelle bilatérale (Tableau MP n°42)"
      },
      optionsPool: [
        "Émission sonore intense de la machine (92 dB(A))",
        "Opératrice travaillant quotidiennement à son poste sans insonorisation",
        "Dépassement prolongé et répété du seuil lésionnel auditif sur plusieurs années",
        "Surdité professionnelle bilatérale (Tableau MP n°42)"
      ],
      riskType: "differe",
      hint: "Observez la temporalité entre l'exposition quotidienne à la nuisance physique et l'apparition de la pathologie.",
      explanation: "C'est un Risque Différé : l'exposition chronique au bruit ne blesse pas visiblement le premier jour, mais détruit progressivement les cellules ciliées de l'oreille interne (Maladie Professionnelle). En CSE, surveillez les expositions > 80 dB(A)."
    },
    {
      id: 'm1-3',
      context: "Maintenance Industrielle - Presse Hydraulique",
      icon: "wrench",
      story: "L'électricité de la presse a bien été coupée pour maintenance, mais un accumulateur hydraulique interne est resté sous haute pression sans manomètre visible. En desserrant un raccord, le vérin se détend brutalement et percute la main du technicien.",
      elements: {
        danger: "Énergie hydraulique résiduelle stockée dans l'accumulateur sous haute pression",
        situation: "Technicien démontant un organe mécanique non purgé",
        declencheur: "Desserrage du raccord libérant brutalement la pression du vérin",
        dommage: "Écrasement sévère de la main"
      },
      optionsPool: [
        "Énergie hydraulique résiduelle stockée dans l'accumulateur sous haute pression",
        "Technicien démontant un organe mécanique non purgé",
        "Desserrage du raccord libérant brutalement la pression du vérin",
        "Écrasement sévère de la main"
      ],
      riskType: "cache",
      hint: "La machine semblait à l'arrêt et sécurisée, l'énergie dangereuse n'était pas perceptible à l'œil nu.",
      explanation: "Exemple typique de Risque Caché (latent/invisible) : l'énergie résiduelle (pneumatique, hydraulique, condensateur, ressort comprimé). La procédure de consignation complète (LOTO : séparation, condamnation, dissipation/purge et vérification d'absence d'énergie) est indispensable."
    },
    {
      id: 'm1-4',
      context: "Laboratoire Contrôle Qualité & Chimie",
      icon: "flask",
      story: "Un opérateur manipule régulièrement un solvant dégraissant classé CMR sans sorbonne aspirante. Dix-huit ans plus tard, une pathologie hématologique grave est reconnue en maladie professionnelle.",
      elements: {
        danger: "Solvant chimique toxique classé CMR (Cancérogène, Mutagène, Reprotoxique)",
        situation: "Transvasement manuel à l'air libre avec inhalation de vapeurs",
        declencheur: "Accumulation toxique cellulaire liée aux inhalations répétées",
        dommage: "Pathologie grave reconnue en Maladie Professionnelle"
      },
      optionsPool: [
        "Solvant chimique toxique classé CMR (Cancérogène, Mutagène, Reprotoxique)",
        "Transvasement manuel à l'air libre avec inhalation de vapeurs",
        "Accumulation toxique cellulaire liée aux inhalations répétées",
        "Pathologie grave reconnue en Maladie Professionnelle"
      ],
      riskType: "differe",
      hint: "Les agents CMR ont souvent un temps de latence de plusieurs années, voire décennies.",
      explanation: "Risque Différé majeur ! Le Code du travail impose à l'employeur de rechercher en priorité absolue la substitution de tout agent CMR (Art. R.4412-66). Le CSE doit vérifier les Fiches de Données de Sécurité (FDS) et le DUERP."
    },
    {
      id: 'm1-5',
      context: "Open-Space Tertiaire & Relation Client",
      icon: "monitor",
      story: "Suite à une réorganisation logicielle non accompagnée, Clara subit des injonctions contradictoires invisibles dans les tableaux de bord. Après des mois de surmenage silencieux, un conflit client anodin déclenche un effondrement émotionnel aigu au poste.",
      elements: {
        danger: "Organisation du travail délétère (surcharge cognitive et injonctions contradictoires)",
        situation: "Salariée isolée gérant des flux tendus sans marge de manœuvre",
        declencheur: "Altercation téléphonique de trop dépassant ses capacités d'adaptation",
        dommage: "Épuisement professionnel aigu / Choc psychologique"
      },
      optionsPool: [
        "Organisation du travail délétère (surcharge cognitive et injonctions contradictoires)",
        "Salariée isolée gérant des flux tendus sans marge de manœuvre",
        "Altercation téléphonique de trop dépassant ses capacités d'adaptation",
        "Épuisement professionnel aigu / Choc psychologique"
      ],
      riskType: "cache",
      hint: "Les Risques Psychosociaux (RPS) couvent souvent sous la surface d'indicateurs de productivité apparemment normaux.",
      explanation: "Risque Caché (et souvent à effet différé) : la surcharge cognitive et les RPS sont fréquemment masqués par l'investissement des salariés qui compensent jusqu'à la rupture. Le CSE doit analyser l'organisation réelle du travail avant tout projet important (Art. L.2312-8)."
    },
    {
      id: 'm1-6',
      context: "Chantier BTP - Réfection de toiture",
      icon: "hardhat",
      story: "Un couvreur intervient à 5 mètres de hauteur en bordure de toit dépourvue de garde-corps. Une rafale de vent soudaine le déséquilibre alors qu'il porte une tôle, provoquant sa chute en contrebas.",
      elements: {
        danger: "Travail en hauteur (différence de niveau de 5 mètres)",
        situation: "Opérateur évoluant en bordure du vide sans protection périphérique",
        declencheur: "Prise au vent dans la tôle entraînant la perte d'équilibre",
        dommage: "Polytraumatisme grave suite à la chute de hauteur"
      },
      optionsPool: [
        "Travail en hauteur (différence de niveau de 5 mètres)",
        "Opérateur évoluant en bordure du vide sans protection périphérique",
        "Prise au vent dans la tôle entraînant la perte d'équilibre",
        "Polytraumatisme grave suite à la chute de hauteur"
      ],
      riskType: "direct",
      hint: "L'énergie gravitationnelle agit sans délai dès la perte d'équilibre.",
      explanation: "Risque Direct critique : les chutes de hauteur restent l'une des premières causes d'accidents mortels au travail. La mise en place de protections collectives (garde-corps, filets) prime légalement sur le port d'un harnais (Art. R.4323-59)."
    }
  ],

  // MODULE 2 : L'Arsenal Prévention (Primaire/Secondaire/Tertiaire + EPC/EPI/Organisationnel)
  mod2: [
    {
      id: 'm2-1',
      riskTitle: "Poussières de silice lors du ponçage en atelier",
      action: "Installer un système de captage et d'aspiration des poussières directement à la source sur le poste de travail.",
      level: "primaire", // primaire | secondaire | tertiaire
      protectionType: "epc", // epc | epi | org
      hint: "Ce dispositif protège tous les opérateurs présents dans la zone sans dépendre d'un équipement porté sur soi, et empêche la dispersion du polluant.",
      explanation: "C'est un EPC (Équipement de Protection Collective) agissant à la source sur l'environnement de travail (Prévention Primaire / réduction collective directe de l'exposition avant dispersion). Selon l'art. L.4121-2 (8e principe), les mesures de protection collective ont toujours la priorité sur les mesures individuelles !"
    },
    {
      id: 'm2-2',
      riskTitle: "Exposition résiduelle aux aérosols lors d'un nettoyage ponctuel",
      action: "Fournir des demi-masques filtrants FFP3 ajustés et former chaque salarié à vérifier l'étanchéité avant d'entrer en zone.",
      level: "secondaire",
      protectionType: "epi",
      hint: "Le danger est toujours présent dans l'air ambiant ; on interpose une barrière individuelle sur le salarié pour limiter l'inhalation.",
      explanation: "C'est un EPI (Équipement de Protection Individuelle) relevant de la Prévention Secondaire : le danger n'est pas supprimé, on protège l'individu exposé pour éviter ou réduire l'atteinte à sa santé. L'EPI ne doit intervenir qu'en complément d'un EPC ou lorsque l'EPC est techniquement impossible. Nuance pour le débriefing : en santé publique (OMS), un EPI relève de la prévention primaire puisqu'il vise à éviter l'apparition de la maladie. Le classement dépend du cadre retenu : annoncez-le aux stagiaires."
    },
    {
      id: 'm2-3',
      riskTitle: "Risque chimique lié à une colle solvantée toxique",
      action: "Remplacer définitivement la colle solvantée par une colle aqueuse sans composé organique volatil dangereux.",
      level: "primaire",
      protectionType: "org",
      hint: "Le danger initial existe-t-il encore après cette décision technique ?",
      explanation: "Prévention Primaire par excellence (Suppression / Substitution du danger à la source - principes 1 et 6 de l'article L.4121-2 du Code du travail). On élimine la cause même du risque : plus besoin d'EPI spécifique contre ce solvant !"
    },
    {
      id: 'm2-4',
      riskTitle: "Salarié souffrant d'une hernie discale opérée suite à des manutentions",
      action: "Aménager son poste avec le médecin du travail, organiser un temps partiel thérapeutique et installer une table élévatrice dédiée pour son maintien dans l'emploi.",
      level: "tertiaire",
      protectionType: "org",
      hint: "Le dommage sur la santé a déjà eu lieu : l'objectif est d'éviter l'aggravation, la rechute ou la désinsertion professionnelle.",
      explanation: "Prévention Tertiaire ! On intervient APRÈS la survenue du dommage pour accompagner, réparer, prévenir la rechute et favoriser le maintien en emploi (rôle clé de la commission SSCT/CSE et du médecin du travail sur les propositions d'aménagement)."
    },
    {
      id: 'm2-5',
      riskTitle: "Risque de chute depuis une mezzanine de stockage à 3,5 m",
      action: "Fixer un garde-corps rigide (lisse, sous-lisse, plinthe) sur tout le périmètre de la mezzanine avec barrière écluse à palettes.",
      level: "primaire",
      protectionType: "epc",
      hint: "L'ouvrage sécurise collectivement la zone de travail pour toute personne circulant sur la mezzanine.",
      explanation: "EPC exemplaire + Prévention intégrée à la conception du lieu (Primaire). Contrairement au harnais (EPI) qui nécessite un point d'ancrage, une formation et n'empêche pas toujours le déclenchement de la chute, la barrière écluse et le garde-corps protègent tout le monde en permanence."
    },
    {
      id: 'm2-6',
      riskTitle: "Braquage ou agression verbale violente à l'accueil d'une agence",
      action: "Déployer immédiatement une cellule de soutien psychologique post-traumatique et accompagner la déclaration d'accident du travail.",
      level: "tertiaire",
      protectionType: "org",
      hint: "L'événement violent s'est produit ; on cherche à limiter le syndrome de stress post-traumatique.",
      explanation: "Prévention Tertiaire organisationnelle et médicale : prise en charge rapide des victimes pour limiter les séquelles psychologiques durables. En parallèle, le CSE demandera une enquête pour revenir à de la prévention primaire (aménagement sécurisé de l'accueil, procédures)."
    },
    {
      id: 'm2-7',
      riskTitle: "Manutentions répétitives de bacs de 15 kg sur ligne de conditionnement",
      action: "Organiser une formation « gestes et postures » centrée sur les techniques de port de charge, et un suivi médical renforcé pour détecter précocement les premières douleurs articulaires.",
      level: "secondaire",
      protectionType: "org",
      hint: "Les bacs pèsent toujours 15 kg, mais on donne aux salariés des outils pour mieux faire face au risque et dépister tôt les TMS.",
      explanation: "Prévention Secondaire (Mesure organisationnelle/humaine) : on ne supprime pas le poids des bacs (qui relèverait du primaire via mécanisation ou réduction du conditionnement), mais on outille les salariés pour réduire l'impact et on dépiste précocement les premiers symptômes. Attention : ne pas confondre avec la formation PRAP (INRS), qui vise à rendre le salarié acteur de la prévention, capable d'analyser sa situation de travail et de proposer des améliorations."
    }
  ],

  // MODULE 3 : Le Radar des Indicateurs (Réactifs, Actifs, Proactifs, QVT)
  mod3: [
    {
      id: 'm3-1',
      label: "Taux de Fréquence (TF) et Taux de Gravité (TG) des accidents avec arrêt sur les 12 derniers mois",
      category: "reactif", // reactif | actif | proactif | qvt
      hint: "Cet indicateur mesure-t-il ce qui est déjà cassé hier, ou ce que l'on fait aujourd'hui pour demain ?",
      explanation: "Indicateur Réactif : il comptabilise les dommages a posteriori (une fois que les salariés sont déjà blessés). Utile pour le bilan annuel du CSE, mais insuffisant pour piloter la prévention avant l'accident !"
    },
    {
      id: 'm3-2',
      label: "Taux d'avancement des actions du PAPRIPACT (78 % des mesures prévues réalisées dans les délais)",
      category: "actif",
      hint: "Il mesure l'effort opérationnel concret déployé actuellement pour exécuter le plan de prévention.",
      explanation: "Indicateur Actif (de pilotage/moyens) : il permet aux élus du CSE de vérifier en réunion trimestrielle que le programme annuel de prévention (PAPRIPACT) avance réellement sur le terrain."
    },
    {
      id: 'm3-3',
      label: "Nombre de presqu'accidents (near-miss) et situations dangereuses remontés et traités avant tout dommage",
      category: "proactif",
      hint: "Pyramide de Bird : capter les signaux faibles à la base avant qu'ils ne deviennent un accident grave (les ratios de Bird restent discutés).",
      explanation: "Indicateur Proactif majeur ! Un nombre élevé de remontées de presqu'accidents (suivies d'actions correctives) est signe d'une excellente vigilance anticipative et d'un climat de confiance (pas de sanction pour qui signale)."
    },
    {
      id: 'm3-4',
      label: "Score au baromètre interne sur l'équilibre vie pro / vie perso, l'autonomie décisionnelle et le sens du travail",
      category: "qvt",
      hint: "Cet indicateur évalue le vécu du travail, l'organisation et l'épanouissement durable des collectifs.",
      explanation: "Indicateur QVT / QVCT (Qualité de Vie et des Conditions de Travail) : il éclaire le climat social, la marge de manœuvre des salariés et la soutenabilité du travail au quotidien."
    },
    {
      id: 'm3-5',
      label: "Réalisation systématique d'une étude d'impact ergonomique associant les opérateurs AVANT tout achat de nouvelle machine",
      category: "proactif",
      hint: "On agit en amont de l'introduction d'un équipement pour supprimer les risques dès la conception.",
      explanation: "Indicateur Proactif : anticiper les risques avant même que la machine n'entre dans l'atelier (ergonomie de conception). Le CSE doit être consulté en amont de l'introduction de nouvelles technologies !"
    },
    {
      id: 'm3-6',
      label: "Nombre d'inspections communes SSCT réalisées sur le terrain par les élus du CSE cette année (4 sur 4 prévues)",
      category: "actif",
      hint: "Suivi de la réalisation effective des missions légales régulières de contrôle et de prévention.",
      explanation: "Indicateur Actif : l'article L.2312-13 prévoit que le CSE procède « à intervalles réguliers » à des inspections en matière de santé, sécurité et conditions de travail, sans en fixer le nombre. Le chiffre de 4 correspond aux réunions annuelles minimales portant sur la SSCT (L.2315-27) : le CSE fixe lui-même son calendrier d'inspections."
    },
    {
      id: 'm3-7',
      label: "Nombre total de journées perdues pour Maladies Professionnelles reconnues par la CPAM cette année",
      category: "reactif",
      hint: "C'est le constat chiffré de pathologies déjà déclarées et reconnues.",
      explanation: "Indicateur Réactif : il mesure les conséquences humaines et financières d'expositions passées (souvent plusieurs années auparavant)."
    },
    {
      id: 'm3-8',
      label: "Évolution du turnover volontaire et du micro-absentéisme de courte durée (1 à 3 jours) dans un service donné",
      category: "qvt",
      hint: "En démographie sociale, la fuite ou les courtes absences répétées dans une équipe signalent souvent un mal-être organisationnel.",
      explanation: "Indicateur QVT / Alerte RPS : un turnover anormal ou un absentéisme de courte durée localisé est un thermomètre précieux de dégradation des conditions de travail ou du management pour les élus CSE. Nuance : c'est aussi un indicateur de résultat (constat a posteriori) appliqué au champ QVCT."
    }
  ],

  // MODULE 4 : Commission d'Enquête : Accident du Travail (AT), Accident de Trajet ou Vie Privée ?
  mod4: [
    {
      id: 'm4-1',
      title: "Dossier #101 : Glissade sur le parking privé de l'entreprise",
      scenario: "À 7h52, soit 8 minutes avant sa prise de poste, Nadia gare son véhicule sur le parking réservé aux salariés à l'intérieur de l'enceinte de l'entreprise. En descendant de voiture, elle glisse sur une plaque de verglas et se fracture la malléole.",
      verdict: "at", // at | trajet | prive
      bonusQuestion: "Quelle est la conséquence directe de la qualification en Accident du Travail (AT) sur le contrat de travail de Nadia ?",
      bonusOptions: [
        "Elle bénéficie d'une protection renforcée contre le licenciement pendant toute la durée de l'arrêt (sauf faute grave ou impossibilité de maintenir le contrat non liée à l'AT).",
        "Aucune différence avec un arrêt maladie ordinaire concernant le licenciement.",
        "Le contrat de travail est automatiquement rompu puis recréé à la reprise."
      ],
      bonusCorrectIndex: 0,
      hint: "Le trajet s'arrête dès que le salarié franchit les limites de l'enceinte placée sous l'autorité et le contrôle de l'employeur.",
      explanation: "C'est un Accident du Travail (Art. L.411-1 CSS) et NON un accident de trajet ! Dès que le salarié pénètre dans les dépendances de l'entreprise (parking privé de l'employeur, cour, vestiaires), il est sous l'autorité de l'employeur. Différence majeure : l'AT ouvre droit à la protection spéciale contre le licenciement (L.1226-9 Code du travail) et impacte le taux de cotisation AT/MP de l'employeur."
    },
    {
      id: 'm4-2',
      title: "Dossier #102 : L'arrêt boulangerie du soir",
      scenario: "En rentrant directement de l'usine à son domicile à 17h30, Thomas s'arrête 5 minutes acheter une baguette pour le dîner dans la boulangerie située exactement sur sa rue habituelle. En ressortant sur le trottoir public pour regagner sa voiture, il trébuche et se luxe l'épaule.",
      verdict: "trajet",
      bonusQuestion: "Cet accident de trajet va-t-il augmenter directement le taux individualisé de cotisation AT/MP de son employeur ?",
      bonusOptions: [
        "Oui, exactement comme un accident survenu sur une machine de l'usine.",
        "Non, les accidents de trajet sont mutualisés via une majoration forfaitaire nationale et n'entrent pas dans le calcul du taux propre de l'entreprise.",
        "Oui, mais uniquement si la boulangerie est à moins de 500 mètres de l'entreprise."
      ],
      bonusCorrectIndex: 1,
      hint: "L'article L.411-2 du Code de la Sécurité Sociale autorise les interruptions dictées par les nécessités essentielles de la vie courante (se nourrir, déposer un enfant à l'école...).",
      explanation: "C'est un Accident de Trajet (Art. L.411-2 CSS) ! L'itinéraire peut être interrompu pour une nécessité essentielle de la vie courante (achat alimentaire, garde d'enfant, covoiturage régulier) tant que l'accident survient sur le parcours (trottoir public) et non à l'intérieur du commerce privé. Côté cotisations : le trajet est mutualisé nationalement, mais côté indemnisation CPAM, le salarié perçoit les mêmes IJSS majorées qu'en AT !"
    },
    {
      id: 'm4-3',
      title: "Dossier #103 : Détour prolongé pour motifs personnels",
      scenario: "Après avoir quitté le bureau à 18h00, Julien fait un détour de 15 km à l'opposé de son domicile pour passer 2 heures à l'apéritif chez un ami d'enfance. En repartant à 20h30 vers chez lui, il a un accrochage routier et souffre d'une entorse cervicale.",
      verdict: "prive",
      bonusQuestion: "Que se passe-t-il en matière de prise en charge Sécurité Sociale pour cet accident ?",
      bonusOptions: [
        "Il relève de l'assurance maladie ordinaire (vie privée) avec délai de carence légal, et non de la législation professionnelle AT/MP.",
        "L'employeur est condamné pour faute inexcusable.",
        "C'est un accident de trajet car il finissait quand même par rentrer dormir chez lui."
      ],
      bonusCorrectIndex: 0,
      hint: "Le parcours protégé doit rester le trajet normal dans un temps normal lié au travail, sans détour dicté par un pur intérêt personnel étranger aux nécessités essentielles.",
      explanation: "Hors AT / Hors Trajet (Accident de vie privée) ! Un détour important dicté par un intérêt purement personnel (loisir, visite amicale prolongée) rompt le lien avec le travail et fait perdre la qualification d'accident de trajet."
    },
    {
      id: 'm4-4',
      title: "Dossier #104 : Chute à l'hôtel lors d'un déplacement professionnel",
      scenario: "Envoyée par son employeur auditer un fournisseur à Lyon pendant deux jours, Claire glisse le soir dans l'escalier de l'hôtel réservé pour sa mission et se fracture le tibia.",
      verdict: "at",
      bonusQuestion: "Quel principe juridique protège le salarié en déplacement professionnel (mission) ?",
      bonusOptions: [
        "Durant toute la mission (trajets et actes de la vie courante à l'hôtel inclus), le salarié bénéficie de la présomption d'Accident du Travail, sauf s'il a interrompu sa mission pour un motif purement personnel.",
        "Seules les heures passées dans les bureaux du fournisseur comptent en AT ; le soir à l'hôtel c'est toujours du trajet.",
        "Les déplacements hors département ne sont jamais couverts par la CPAM."
      ],
      bonusCorrectIndex: 0,
      hint: "Jurisprudence constante de la Cour de cassation sur le salarié en mission : tant qu'il n'interrompt pas sa mission pour un acte personnel indépendant (ex: sortie touristique nocturne sans rapport), il est protégé en AT.",
      explanation: "Accident du Travail (Salarié en mission) ! La Cour de cassation juge que le salarié en mission a droit à la protection AT pendant tout le temps de la mission, aussi bien lors des actes professionnels que des actes de la vie courante (repas, nuitée à l'hôtel), sauf preuve par l'employeur/CPAM d'une interruption pour motif personnel."
    },
    {
      id: 'm4-5',
      title: "Dossier #105 : Renversé pendant la pause déjeuner",
      scenario: "À 12h35, Marc se rend à pied au restaurant habituel où il déjeune tous les midis pendant sa pause méridienne. En traversant le passage piéton sur l'avenue entre son bureau et ce lieu habituel de repas, il est renversé par une trottinette électrique.",
      verdict: "trajet",
      bonusQuestion: "Quelle différence majeure existe entre l'Accident de Trajet et l'Accident du Travail concernant la protection contre le licenciement ?",
      bonusOptions: [
        "L'accident de trajet NE donne PAS droit à la protection spécifique contre le licenciement ni aux règles d'inaptitude professionnelle (contrairement à l'AT), même si l'indemnisation CPAM est identique.",
        "L'accident de trajet offre une protection double pendant 5 ans.",
        "Il n'existe strictement aucune différence juridique en droit du travail."
      ],
      bonusCorrectIndex: 0,
      hint: "Relisez l'article L.411-2 du CSS : quelles sont les trois extrémités couvertes par le trajet ? 1) Résidence, 2) Lieu de travail, 3) Lieu où le salarié prend habituellement ses repas !",
      explanation: "Accident de Trajet ! L'article L.411-2 couvre le parcours entre le lieu de travail et le restaurant, la cantine externe ou tout lieu où le salarié prend habituellement ses repas. Attention élus CSE : point juridique fondamental, en droit du travail (Code du travail), le salarié en arrêt pour accident de trajet est assimilé à un arrêt maladie simple (pas de protection spéciale licenciement L.1226-9), alors qu'en droit de la Sécurité Sociale il est indemnisé comme un AT !"
    },
    {
      id: 'm4-6',
      title: "Dossier #106 : Malaise cardiaque en réunion sous haute tension",
      scenario: "En pleine réunion professionnelle tendue dans les locaux de l'entreprise à 14h30, un cadre commercial est victime d'un malaise cardiaque soudain nécessitant l'intervention du SAMU.",
      verdict: "at",
      bonusQuestion: "Qu'appelle-t-on la 'présomption d'imputabilité' de l'article L.411-1 CSS ?",
      bonusOptions: [
        "Toute lésion survenue brusquement au temps et au lieu du travail est présumée imputable au travail (sauf preuve que la lésion a une cause totalement étrangère au travail).",
        "Le salarié doit toujours prouver devant un juge la faute personnelle de son manager avant d'être soigné.",
        "La CPAM refuse systématiquement tout malaise médical au bureau."
      ],
      bonusCorrectIndex: 0,
      hint: "Le fait soudain a-t-il eu lieu au temps et au lieu du travail ?",
      explanation: "Accident du Travail par application de la présomption d'imputabilité ! Dès lors qu'une lésion (physique ou psychologique, y compris un malaise) survient au temps et au lieu du travail, elle est présumée être un AT. Pour renverser cette présomption, l'employeur ou la CPAM devrait démontrer une cause *totalement* étrangère au travail (ce qui est très rare lorsqu'une réunion tendue a pu jouer un rôle déclencheur)."
    }
  ],

  // MODULE 5 : La Courbe de Bradley (Culture Sécurité : Réactif, Dépendant, Indépendant, Interdépendant)
  mod5: [
    {
      id: 'm5-1',
      verbatim: "« Franchement, les accidents, c'est la faute à pas de chance ! On a toujours fait comme ça, et quand il y a un blessé on met une affiche de rappel pendant quinze jours puis ça repart comme avant. »",
      context: "Observation terrain - Atelier Tôlerie",
      stage: "reactif", // reactif | dependant | independant | interdependant
      hint: "Ici, la sécurité repose uniquement sur l'instinct naturel et l'on n'agit qu'après le coup dur, avec fatalisme.",
      explanation: "Stade 1 : Culture RÉACTIVE (Sécurité par l'instinct naturel). On subit les événements, on croit à la fatalité ('pas de chance') et l'objectif zéro accident paraît utopique. Levier CSE/Entreprise pour progresser : structurer des règles claires, analyser méthodiquement les causes racines et engager visiblement l'encadrement."
    },
    {
      id: 'm5-2',
      verbatim: "« Attention, le responsable HSE arrive dans l'allée, remettez vite vos lunettes de protection ! Dès qu'il est reparti dans son bureau, on les enlève parce que ça tient chaud. »",
      context: "Verbatim recueilli lors d'une visite d'atelier",
      stage: "dependant",
      hint: "Les règles existent, mais pourquoi les salariés les appliquent-ils ? Par conviction personnelle ou par peur du gendarme ?",
      explanation: "Stade 2 : Culture DÉPENDANTE (Sécurité par la supervision et la contrainte). On respecte la règle uniquement parce que le chef surveille ou sanctionne. Dès que le contrôle disparaît, les prises de risque reviennent. Levier pour passer au stade suivant : donner du sens aux règles, former à la perception des risques et responsabiliser chaque opérateur."
    },
    {
      id: 'm5-3',
      verbatim: "« Moi, chef présent ou pas, je vérifie systématiquement ma consignation et mes EPI avant de démarrer ma machine. Ma santé est précieuse, je sais pourquoi je me protège. »",
      context: "Entretien avec un technicien lors d'une inspection CSE",
      stage: "independant",
      hint: "L'opérateur a intériorisé la valeur sécurité pour lui-même de manière autonome ('Je prends soin de MOI').",
      explanation: "Stade 3 : Culture INDÉPENDANTE (Engagement personnel & Autonomie). Le salarié comprend le sens de la prévention et applique les bonnes pratiques de sa propre initiative, même seul. Levier ultime pour viser l'excellence : passer du 'Je me protège' au 'Nous veillons les uns sur les autres' (écoute, partage, entraide inter-métiers)."
    },
    {
      id: 'm5-4',
      verbatim: "« Un intérimaire nouvellement arrivé allait soulever seul une charge mal équilibrée. Un collègue d'une autre ligne s'est arrêté avec bienveillance pour l'aider, lui montrer le palan d'assistance et ils ont signalé ensemble un défaut d'étiquetage du poids. »",
      context: "Retour d'expérience en réunion SSCT",
      stage: "interdependant",
      hint: "Fierté collective, vigilance partagée sans jugement, entraide au-delà de son propre périmètre ('Nous prenons soin les uns des autres').",
      explanation: "Stade 4 : Culture INTERDÉPENDANTE (L'équipe et la solidarité). C'est le niveau de maturité où le taux d'accidents est le plus bas ! Chacun se sent légitime pour alerter un pair avec bienveillance (et chacun accepte la remarque positivement comme un signe d'attention). Le CSE y contribue en valorisant le dialogue réel sur le travail."
    },
    {
      id: 'm5-5',
      verbatim: "« Nous avons un classeur de 400 pages de procédures sécurité signées par tout le monde et des audits disciplinaires chaque lundi. Tant que les gens obéissent aux ordres à la lettre, le management considère que le travail est fait. »",
      context: "Discours de direction lors d'un audit documentaire",
      stage: "dependant",
      hint: "Une accumulation descendante (top-down) de procédures, de contrôles et d'obéissance passive caractérise quel stade ?",
      explanation: "Stade 2 : Culture DÉPENDANTE. La sécurité repose exclusivement sur la hiérarchie, la procédure descendante et la discipline. On atteint vite un 'plafond de verre' du taux d'accidents tant que les salariés ne sont pas acteurs de l'élaboration des solutions (intelligence collective)."
    },
    {
      id: 'm5-6',
      verbatim: "« Lors du quart d'heure sécurité, le directeur d'usine a remercié un opérateur qui lui a fait remarquer hier qu'il traversait l'atelier en regardant son téléphone sans tenir la rampe d'escalier. Tout le monde en discute librement pour améliorer nos circulations. »",
      context: "Causerie terrain hebdomadaire",
      stage: "interdependant",
      hint: "La vigilance mutuelle fonctionne dans les deux sens, quel que soit le niveau hiérarchique, dans un climat de sécurité psychologique.",
      explanation: "Stade 4 : Culture INTERDÉPENDANTE ! Pouvoir interpeller sereinement un collègue ou même un dirigeant sur sa sécurité — et être remercié pour cette attention — prouve que la sécurité est une valeur collective partagée par tous."
    }
  ]
};

// ============================================================================
// UTILITAIRES : MÉLANGE DÉTERMINISTE & SAUVEGARDE LOCALE
// ============================================================================
const seededShuffle = (arr, seed) => {
  const a = [...arr];
  let x = Math.floor(seed * 2147483646) + 1;
  const rnd = () => {
    x = (x * 16807) % 2147483647;
    return (x - 1) / 2147483646;
  };
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

const STORAGE_KEY = TRAINEE ? 'osd_mission_cse_ssct_stagiaire_v1' : 'osd_mission_cse_ssct_v1';
const EMPTY_PROGRESS = { mod1: [], mod2: [], mod3: [], mod4: [], mod5: [] };

const loadSaved = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    const d = parsed && parsed.gameData;
    if (!d || !d.settings || !['mod1', 'mod2', 'mod3', 'mod4', 'mod5'].every((k) => Array.isArray(d[k]))) return null;
    return parsed;
  } catch (e) {
    return null;
  }
};

// Adresse du script Google Apps Script qui reçoit les bilans (version stagiaire).
// Vide = envoi automatique désactivé : le bouton copie alors le bilan.
const RESULTS_ENDPOINT = '';

// Libellés lisibles des réponses (bilan et Google Sheet)
const LABELS = {
  riskType: { direct: 'Risque direct', differe: 'Risque différé', cache: 'Risque caché' },
  level: { primaire: 'Prévention primaire', secondaire: 'Prévention secondaire', tertiaire: 'Prévention tertiaire' },
  protectionType: { epc: 'EPC (protection collective)', epi: 'EPI (protection individuelle)', org: 'Substitution / organisation / humain' },
  category: { reactif: 'Indicateur réactif', actif: 'Indicateur actif', proactif: 'Indicateur proactif', qvt: 'Indicateur QVT / QVCT' },
  verdict: { at: 'Accident du travail', trajet: 'Accident de trajet', prive: 'Hors AT / hors trajet' },
  stage: { reactif: '1. Réactif', dependant: '2. Dépendant', independant: '3. Indépendant', interdependant: '4. Interdépendant' }
};

// Une ligne de correction : question, réponse donnée, réponse attendue, juste ou non
const mkLine = (q, given, expected, map) => ({
  q,
  given: given === '' || given === null || given === undefined ? '—' : String(map ? (map[given] ?? given) : given),
  expected: String(map ? (map[expected] ?? expected) : expected),
  ok: given === expected
});

const caseLabel = (modId, item) =>
  ({ mod1: item.context, mod2: item.riskTitle, mod3: item.label, mod4: item.title, mod5: item.context }[modId] || item.id);

const r1 = (n) => Math.round(n * 10) / 10;
const fmt1 = (n) => n.toLocaleString('fr-FR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

const countCases = (data) => ['mod1', 'mod2', 'mod3', 'mod4', 'mod5'].reduce((n, k) => n + data[k].length, 0);

// ============================================================================
// UTILITAIRES DE RANGS & BADGES CSE
// ============================================================================
const getBadgeInfo = (score, targetScore) => {
  const ratio = score / Math.max(targetScore, 500);
  if (ratio >= 1) {
    return { title: "Expert Référent SSCT", color: "text-emerald-400", bg: "bg-emerald-500/20 border-emerald-400/40", level: 4 };
  }
  if (ratio >= 0.65) {
    return { title: "Enquêteur CSE Confirmé", color: "text-amber-400", bg: "bg-amber-500/20 border-amber-400/40", level: 3 };
  }
  if (ratio >= 0.3) {
    return { title: "Sentinelle Prévention", color: "text-sky-400", bg: "bg-sky-500/20 border-sky-400/40", level: 2 };
  }
  return { title: "Nouvel Élu CSE", color: "text-slate-300", bg: "bg-slate-700/60 border-slate-500/40", level: 1 };
};

// ============================================================================
// COMPOSANT SVG INTERACTIF : LA COURBE DE BRADLEY (MODULE 5)
// ============================================================================
const BradleyCurveSVG = ({ selectedStage, onSelectStage, correctStage, isSubmitted }) => {
  const stages = [
    {
      id: 'reactif',
      num: '1',
      title: 'RÉACTIF',
      subtitle: 'Instinct naturel',
      desc: 'Fatalisme, action après accident',
      x: 55,
      width: 170,
      color: '#ef4444', // red-500
      lightBg: '#fef2f2'
    },
    {
      id: 'dependant',
      num: '2',
      title: 'DÉPENDANT',
      subtitle: 'Supervision & Règles',
      desc: 'Contrôle chef, discipline',
      x: 225,
      width: 170,
      color: '#f59e0b', // amber-500
      lightBg: '#fffbeb'
    },
    {
      id: 'independant',
      num: '3',
      title: 'INDÉPENDANT',
      subtitle: 'Engagement personnel',
      desc: 'Autonomie : "Je me protège"',
      x: 395,
      width: 170,
      color: '#0ea5e9', // sky-500
      lightBg: '#f0f9ff'
    },
    {
      id: 'interdependant',
      num: '4',
      title: 'INTERDÉPENDANT',
      subtitle: 'Équipe & Entraide',
      desc: 'Collectif : "Nous veillons sur tous"',
      x: 565,
      width: 175,
      color: '#10b981', // emerald-500
      lightBg: '#ecfdf5'
    }
  ];

  return (
    <div className="w-full overflow-x-auto bg-white rounded-2xl border border-slate-200 p-3 sm:p-5 shadow-sm">
      <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-2 flex items-center justify-between">
        <span>Cliquez directement sur le stade de la Courbe de Bradley correspondant :</span>
        <span className="text-slate-400 hidden sm:inline">Modèle DuPont / Bradley</span>
      </div>
      <svg viewBox="0 0 760 320" className="w-full h-auto min-w-[540px] select-none">
        <defs>
          <linearGradient id="bradleyCurveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" />
            <stop offset="35%" stopColor="#f59e0b" />
            <stop offset="70%" stopColor="#0ea5e9" />
            <stop offset="100%" stopColor="#10b981" />
          </linearGradient>
          <linearGradient id="areaGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ef4444" stopOpacity="0.16" />
            <stop offset="35%" stopColor="#f59e0b" stopOpacity="0.14" />
            <stop offset="70%" stopColor="#0ea5e9" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0.18" />
          </linearGradient>
        </defs>

        {/* Colonnes interactives pour les 4 stades */}
        {stages.map((st) => {
          const isSelected = selectedStage === st.id;
          const isCorrect = isSubmitted && correctStage === st.id;
          const isWrongSelection = isSubmitted && isSelected && correctStage !== st.id;

          let strokeColor = isSelected ? st.color : '#e2e8f0';
          let strokeWidth = isSelected ? 3 : 1;
          let fillOpacity = isSelected ? 1 : 0.45;

          if (isCorrect) {
            strokeColor = '#10b981';
            strokeWidth = 3.5;
            fillOpacity = 1;
          } else if (isWrongSelection) {
            strokeColor = '#ef4444';
            strokeWidth = 3;
          }

          return (
            <g
              key={st.id}
              onClick={() => !isSubmitted && onSelectStage(st.id)}
              className={!isSubmitted ? 'cursor-pointer transition-opacity hover:opacity-95' : ''}
            >
              <rect
                x={st.x}
                y={22}
                width={st.width - 6}
                height={245}
                rx={12}
                fill={st.lightBg}
                fillOpacity={fillOpacity}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
              />
              {/* Badge numéro */}
              <circle cx={st.x + 24} cy={46} r={14} fill={st.color} />
              <text x={st.x + 24} y={51} textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="bold">
                {st.num}
              </text>

              {/* Titres du stade */}
              <text x={st.x + 46} y={45} fill="#0f172a" fontSize="12.5" fontWeight="800">
                {st.title}
              </text>
              <text x={st.x + 46} y={60} fill="#475569" fontSize="10.5" fontWeight="600">
                {st.subtitle}
              </text>

              {/* Description basse */}
              <text x={st.x + (st.width - 6) / 2} y={252} textAnchor="middle" fill="#334155" fontSize="10" fontWeight="500">
                {st.desc}
              </text>

              {/* Indicateur sélection ou correction */}
              {isSelected && !isSubmitted && (
                <g>
                  <rect x={st.x + (st.width - 6) / 2 - 42} y={214} width={84} height={22} rx={11} fill={st.color} />
                  <text x={st.x + (st.width - 6) / 2} y={229} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">
                    Sélectionné
                  </text>
                </g>
              )}
              {isCorrect && (
                <g>
                  <rect x={st.x + (st.width - 6) / 2 - 48} y={214} width={96} height={22} rx={11} fill="#059669" />
                  <text x={st.x + (st.width - 6) / 2} y={229} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">
                    ✓ Bon stade !
                  </text>
                </g>
              )}
              {isWrongSelection && (
                <g>
                  <rect x={st.x + (st.width - 6) / 2 - 46} y={214} width={92} height={22} rx={11} fill="#dc2626" />
                  <text x={st.x + (st.width - 6) / 2} y={229} textAnchor="middle" fill="#fff" fontSize="10.5" fontWeight="bold">
                    ✕ Votre choix
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Zone sous la courbe */}
        <path
          d="M 65 82 C 190 88, 260 135, 390 168 C 510 198, 600 206, 725 208 L 725 235 L 65 235 Z"
          fill="url(#areaGrad)"
          pointerEvents="none"
        />

        {/* Courbe décroissante du taux d'accidents */}
        <path
          d="M 65 82 C 190 88, 260 135, 390 168 C 510 198, 600 206, 725 208"
          fill="none"
          stroke="url(#bradleyCurveGrad)"
          strokeWidth="6"
          strokeLinecap="round"
          pointerEvents="none"
        />

        {/* Points repères sur la courbe */}
        <circle cx="137" cy="88" r="6" fill="#ef4444" stroke="#fff" strokeWidth="2" pointerEvents="none" />
        <circle cx="307" cy="144" r="6" fill="#f59e0b" stroke="#fff" strokeWidth="2" pointerEvents="none" />
        <circle cx="477" cy="184" r="6" fill="#0ea5e9" stroke="#fff" strokeWidth="2" pointerEvents="none" />
        <circle cx="650" cy="206" r="7" fill="#10b981" stroke="#fff" strokeWidth="2" pointerEvents="none" />
        <text x="650" y="193" textAnchor="middle" fill="#047857" fontSize="10.5" fontWeight="800" pointerEvents="none">
          Objectif 0 Accident
        </text>

        {/* Axe Vertical : Taux d'accidents */}
        <line x1="48" y1="268" x2="48" y2="22" stroke="#64748b" strokeWidth="2" />
        <polygon points="48,16 43,26 53,26" fill="#64748b" />
        <text
          x="18"
          y="148"
          transform="rotate(-90, 18, 148)"
          textAnchor="middle"
          fill="#334155"
          fontSize="11.5"
          fontWeight="700"
        >
          TAUX D'ACCIDENTS (Fréquence / Gravité)
        </text>

        {/* Axe Horizontal : Maturité Culture Sécurité */}
        <line x1="48" y1="268" x2="742" y2="268" stroke="#64748b" strokeWidth="2" />
        <polygon points="748,268 738,263 738,273" fill="#64748b" />
        <text x="395" y="294" textAnchor="middle" fill="#334155" fontSize="12" fontWeight="700">
          FORCE DE LA CULTURE SÉCURITÉ & MATURITÉ COLLECTIVE →
        </text>
      </svg>
      <p className="text-[11px] text-slate-500 mt-2">
        Courbe de Bradley : modèle développé par DuPont (marque déposée) à partir de ses données internes. C'est une grille de lecture de la culture sécurité, pas une loi empirique validée.
      </p>
    </div>
  );
};

// ==========================================================================
// COMPOSANT : MODE ARCHITECTE (ÉDITEUR COMPLET & RÉGLAGES FORMATEUR)
// Déclaré hors de App pour ne pas être recréé (perte de saisie et d'onglet) à chaque rendu
// ==========================================================================
const ArchitectWorkshop = ({ gameData, setGameData, showToast, modulesMeta, totalEnabledQuestions, setActiveView }) => {
  const [archTab, setArchTab] = useState('settings'); // 'settings' | 'mod1' | 'mod2' | 'mod3' | 'mod4' | 'mod5' | 'export'
  const [importJsonText, setImportJsonText] = useState('');
  const [copiedJson, setCopiedJson] = useState(false);

  // États des formulaires de création rapide pour chaque module
  const [newM1, setNewM1] = useState({
    context: '',
    story: '',
    danger: '',
    situation: '',
    declencheur: '',
    dommage: '',
    riskType: 'direct',
    hint: '',
    explanation: ''
  });

  const [newM2, setNewM2] = useState({
    riskTitle: '',
    action: '',
    level: 'primaire',
    protectionType: 'epc',
    hint: '',
    explanation: ''
  });

  const [newM3, setNewM3] = useState({
    label: '',
    category: 'proactif',
    hint: '',
    explanation: ''
  });

  const [newM4, setNewM4] = useState({
    title: '',
    scenario: '',
    verdict: 'at',
    bonusQuestion: '',
    opt0: '',
    opt1: '',
    opt2: '',
    bonusCorrectIndex: 0,
    hint: '',
    explanation: ''
  });

  const [newM5, setNewM5] = useState({
    context: '',
    verbatim: '',
    stage: 'dependant',
    hint: '',
    explanation: ''
  });

  // Mise à jour des paramètres généraux
  const updateSetting = (key, value) => {
    setGameData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        [key]: value
      }
    }));
  };

  const toggleModuleActive = (modKey) => {
    setGameData((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        enabledModules: {
          ...prev.settings.enabledModules,
          [modKey]: !prev.settings.enabledModules[modKey]
        }
      }
    }));
  };

  const deleteQuestion = (modKey, id) => {
    if (gameData[modKey].length <= 1) {
      showToast("Gardez au moins 1 cas dans ce module (ou désactivez le module dans les réglages).", "error");
      return;
    }
    setGameData((prev) => ({
      ...prev,
      [modKey]: prev[modKey].filter((q) => q.id !== id)
    }));
    showToast("Cas supprimé du module.", "success");
  };

  // Ajout cas Module 1
  const handleAddM1 = (e) => {
    e.preventDefault();
    if (!newM1.context || !newM1.story || !newM1.danger || !newM1.situation || !newM1.declencheur || !newM1.dommage) {
      showToast("Veuillez remplir le scénario et les 4 éléments du mécanisme d'accident.", "error");
      return;
    }
    const created = {
      id: `m1-custom-${Date.now()}`,
      context: newM1.context,
      icon: 'hardhat',
      story: newM1.story,
      elements: {
        danger: newM1.danger,
        situation: newM1.situation,
        declencheur: newM1.declencheur,
        dommage: newM1.dommage
      },
      optionsPool: [newM1.danger, newM1.situation, newM1.declencheur, newM1.dommage],
      riskType: newM1.riskType,
      hint: newM1.hint || "Identifiez d'abord la source intrinsèque du dommage (Danger) puis l'exposition de l'opérateur.",
      explanation: newM1.explanation || "Cas personnalisé ajouté par le formateur SSCT."
    };
    setGameData((prev) => ({ ...prev, mod1: [...prev.mod1, created] }));
    setNewM1({ context: '', story: '', danger: '', situation: '', declencheur: '', dommage: '', riskType: 'direct', hint: '', explanation: '' });
    showToast("Nouveau cas ajouté dans l'Atelier 1 !", "success");
  };

  // Ajout cas Module 2
  const handleAddM2 = (e) => {
    e.preventDefault();
    if (!newM2.riskTitle || !newM2.action) {
      showToast("Veuillez indiquer le risque identifié et la mesure de prévention.", "error");
      return;
    }
    const created = {
      id: `m2-custom-${Date.now()}`,
      riskTitle: newM2.riskTitle,
      action: newM2.action,
      level: newM2.level,
      protectionType: newM2.protectionType,
      hint: newM2.hint || "Demandez-vous si l'action supprime la cause à la source, protège collectivement ou répare après coup.",
      explanation: newM2.explanation || "Mesure de prévention personnalisée ajoutée par l'architecte du jeu."
    };
    setGameData((prev) => ({ ...prev, mod2: [...prev.mod2, created] }));
    setNewM2({ riskTitle: '', action: '', level: 'primaire', protectionType: 'epc', hint: '', explanation: '' });
    showToast("Nouvelle mesure ajoutée dans l'Atelier 2 !", "success");
  };

  // Ajout cas Module 3
  const handleAddM3 = (e) => {
    e.preventDefault();
    if (!newM3.label) {
      showToast("Veuillez saisir l'intitulé de l'indicateur.", "error");
      return;
    }
    const created = {
      id: `m3-custom-${Date.now()}`,
      label: newM3.label,
      category: newM3.category,
      hint: newM3.hint || "Cet indicateur regarde-t-il le passé (réactif), le plan en cours (actif), l'amont (proactif) ou le vécu (QVT) ?",
      explanation: newM3.explanation || "Indicateur personnalisé intégré pour la formation du CSE."
    };
    setGameData((prev) => ({ ...prev, mod3: [...prev.mod3, created] }));
    setNewM3({ label: '', category: 'proactif', hint: '', explanation: '' });
    showToast("Nouvel indicateur ajouté dans l'Atelier 3 !", "success");
  };

  // Ajout cas Module 4
  const handleAddM4 = (e) => {
    e.preventDefault();
    if (!newM4.title || !newM4.scenario || !newM4.bonusQuestion || !newM4.opt0 || !newM4.opt1) {
      showToast("Veuillez remplir le scénario, la question bonus et au moins 2 propositions.", "error");
      return;
    }
    const options = [newM4.opt0, newM4.opt1, newM4.opt2].filter((o) => o.trim() !== '');
    const created = {
      id: `m4-custom-${Date.now()}`,
      title: newM4.title,
      scenario: newM4.scenario,
      verdict: newM4.verdict,
      bonusQuestion: newM4.bonusQuestion,
      bonusOptions: options,
      bonusCorrectIndex: Math.min(Number(newM4.bonusCorrectIndex), options.length - 1),
      hint: newM4.hint || "Vérifiez le lieu exact de l'événement et si le salarié était sous l'autorité de l'employeur.",
      explanation: newM4.explanation || "Dossier d'enquête personnalisé par le formateur."
    };
    setGameData((prev) => ({ ...prev, mod4: [...prev.mod4, created] }));
    setNewM4({ title: '', scenario: '', verdict: 'at', bonusQuestion: '', opt0: '', opt1: '', opt2: '', bonusCorrectIndex: 0, hint: '', explanation: '' });
    showToast("Nouveau dossier d'enquête ajouté dans l'Atelier 4 !", "success");
  };

  // Ajout cas Module 5
  const handleAddM5 = (e) => {
    e.preventDefault();
    if (!newM5.verbatim) {
      showToast("Veuillez saisir le verbatim ou l'observation terrain.", "error");
      return;
    }
    const created = {
      id: `m5-custom-${Date.now()}`,
      context: newM5.context || "Observation terrain personnalisée",
      verbatim: newM5.verbatim,
      stage: newM5.stage,
      hint: newM5.hint || "Analysez le moteur du comportement : instinct, peur du chef, autonomie individuelle ou entraide collective.",
      explanation: newM5.explanation || "Verbatim de culture sécurité ajouté par l'architecte."
    };
    setGameData((prev) => ({ ...prev, mod5: [...prev.mod5, created] }));
    setNewM5({ context: '', verbatim: '', stage: 'dependant', hint: '', explanation: '' });
    showToast("Nouveau cas Bradley ajouté dans l'Atelier 5 !", "success");
  };

  // Export / Import JSON
  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(JSON.stringify(gameData, null, 2));
      setCopiedJson(true);
      showToast("Configuration complète copiée dans le presse-papiers !", "success");
      setTimeout(() => setCopiedJson(false), 2500);
    } catch (err) {
      showToast("Impossible de copier automatiquement, sélectionnez le texte JSON ci-dessous.", "error");
    }
  };

  const handleDownloadJson = () => {
    const blob = new Blob([JSON.stringify(gameData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mission-cse-ssct-config.json';
    a.click();
    URL.revokeObjectURL(url);
    showToast("Fichier JSON téléchargé avec succès !", "success");
  };

  const handleImportConfig = () => {
    try {
      const parsed = JSON.parse(importJsonText);
      if (!parsed.settings || !parsed.mod1 || !parsed.mod2 || !parsed.mod3 || !parsed.mod4 || !parsed.mod5) {
        showToast("Format JSON invalide : assurez-vous qu'il contient settings et mod1 à mod5.", "error");
        return;
      }
      setGameData(parsed);
      setImportJsonText('');
      showToast("Pack pédagogique importé et appliqué avec succès !", "success");
    } catch (err) {
      showToast("Erreur de syntaxe JSON lors de l'importation.", "error");
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
      {/* En-tête Mode Architecte */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 mb-6 shadow-lg border border-slate-700 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-bold uppercase tracking-wide mb-2">
            <Wrench className="w-3.5 h-3.5" /> Atelier de l'Architecte Formateur
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Construisez votre parcours SSCT sur-mesure
          </h1>
          <p className="text-slate-300 text-sm mt-1">
            Activez les ateliers souhaités, réglez la difficulté pédagogique, créez vos propres cas d'entreprise et exportez votre session.
          </p>
        </div>
        <button
          onClick={() => setActiveView('hub')}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold shadow-md transition shrink-0"
        >
          <Eye className="w-4 h-4" /> Tester le jeu au QG
        </button>
      </div>

      {/* Barre d'onglets Architecte */}
      <div className="flex flex-wrap gap-2 mb-6 bg-white p-2 rounded-xl border border-slate-200 shadow-sm">
        {[
          { id: 'settings', label: '⚙️ Réglages & Modules' },
          { id: 'mod1', label: `1. Danger/Dommage (${gameData.mod1.length})` },
          { id: 'mod2', label: `2. Prévention/EPC-EPI (${gameData.mod2.length})` },
          { id: 'mod3', label: `3. Indicateurs & QVT (${gameData.mod3.length})` },
          { id: 'mod4', label: `4. AT vs Trajet (${gameData.mod4.length})` },
          { id: 'mod5', label: `5. Courbe Bradley (${gameData.mod5.length})` },
          { id: 'export', label: '💾 Sauvegarde JSON' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setArchTab(tab.id)}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-bold transition ${
              archTab === tab.id
                ? 'bg-slate-900 text-white shadow-sm'
                : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* ONGLET 1 : RÉGLAGES GÉNÉRAUX & ACTIVATION DES MODULES */}
      {archTab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Settings className="w-5 h-5 text-amber-500" /> Paramètres de la session de formation
            </h2>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Titre personnalisé de votre Académie / Entreprise
              </label>
              <input
                type="text"
                value={gameData.settings.academyName}
                onChange={(e) => updateSetting('academyName', e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1">
                Objectif de points pour le diplôme "Expert Référent SSCT"
              </label>
              <input
                type="number"
                step="100"
                min="300"
                max="5000"
                value={gameData.settings.targetDiplomaScore}
                onChange={(e) => updateSetting('targetDiplomaScore', Number(e.target.value) || 1000)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
              <p className="text-xs text-slate-500 mt-1">
                Astuce : comptez environ 100 pts par cas activé (ex: 500 pts pour une session flash d'1 seul atelier, 1500+ pts pour le parcours complet).
              </p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <div className="font-bold text-slate-800 text-sm">Mode Apprentissage (Indices disponibles)</div>
                  <div className="text-xs text-slate-500">
                    Désactivez pour passer en "Mode Examen CSE" sans bouton d'indice.
                  </div>
                </div>
                <button
                  onClick={() => updateSetting('learningMode', !gameData.settings.learningMode)}
                  className={`w-14 h-8 rounded-full transition p-1 flex items-center ${
                    gameData.settings.learningMode ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-white shadow" />
                </button>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-50 border border-slate-200">
                <div>
                  <div className="font-bold text-slate-800 text-sm">Bonus de série (Streak)</div>
                  <div className="text-xs text-slate-500">
                    Récompense la régularité des bonnes réponses consécutives (+20 à +60 pts).
                  </div>
                </div>
                <button
                  onClick={() => updateSetting('streakBonus', !gameData.settings.streakBonus)}
                  className={`w-14 h-8 rounded-full transition p-1 flex items-center ${
                    gameData.settings.streakBonus ? 'bg-emerald-500 justify-end' : 'bg-slate-300 justify-start'
                  }`}
                >
                  <span className="w-6 h-6 rounded-full bg-white shadow" />
                </button>
              </div>
            </div>
          </div>

          {/* Activation / Désactivation à la carte des 5 ateliers */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <Layers className="w-5 h-5 text-emerald-600" /> Modules activés dans la session
              </h2>
              <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-slate-100 text-slate-700">
                {totalEnabledQuestions} cas actifs au total
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Composez votre séquence pédagogique : activez 1 ou 2 modules pour un atelier flash de 15 minutes, ou les 5 pour une journée complète SSCT.
            </p>

            <div className="space-y-2.5">
              {modulesMeta.map((m) => {
                const isOn = gameData.settings.enabledModules[m.id];
                return (
                  <div
                    key={m.id}
                    className={`flex items-center justify-between p-3.5 rounded-xl border transition ${
                      isOn ? 'bg-white border-slate-300' : 'bg-slate-50 border-slate-200 opacity-60'
                    }`}
                  >
                    <div className="pr-3">
                      <div className="text-xs font-bold uppercase text-slate-400">{m.num}</div>
                      <div className="font-bold text-slate-900 text-sm">{m.title}</div>
                      <div className="text-xs text-slate-500">{m.itemsCount} cas disponibles</div>
                    </div>
                    <button
                      onClick={() => toggleModuleActive(m.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition shrink-0 ${
                        isOn
                          ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                          : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
                      }`}
                    >
                      {isOn ? '✓ Activé' : 'Désactivé'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ÉDITEUR MODULE 1 */}
      {archTab === 'mod1' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddM1} className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3.5">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-amber-500" /> Créer un nouveau scénario terrain (Module 1)
            </h3>
            <input
              type="text"
              placeholder="Lieu / Contexte (ex: Quai de déchargement n°3)"
              value={newM1.context}
              onChange={(e) => setNewM1({ ...newM1, context: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Récit de la scène observée sur le terrain..."
              value={newM1.story}
              onChange={(e) => setNewM1({ ...newM1, story: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <input
                type="text"
                placeholder="1. Le Danger (source intrinsèque)"
                value={newM1.danger}
                onChange={(e) => setNewM1({ ...newM1, danger: e.target.value })}
                className="px-3 py-2 rounded-lg border border-amber-300 bg-amber-50/40 text-sm"
              />
              <input
                type="text"
                placeholder="2. La Situation dangereuse (exposition)"
                value={newM1.situation}
                onChange={(e) => setNewM1({ ...newM1, situation: e.target.value })}
                className="px-3 py-2 rounded-lg border border-sky-300 bg-sky-50/40 text-sm"
              />
              <input
                type="text"
                placeholder="3. L'Événement déclencheur"
                value={newM1.declencheur}
                onChange={(e) => setNewM1({ ...newM1, declencheur: e.target.value })}
                className="px-3 py-2 rounded-lg border border-orange-300 bg-orange-50/40 text-sm"
              />
              <input
                type="text"
                placeholder="4. Le Dommage (lésion / pathologie)"
                value={newM1.dommage}
                onChange={(e) => setNewM1({ ...newM1, dommage: e.target.value })}
                className="px-3 py-2 rounded-lg border border-rose-300 bg-rose-50/40 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Typologie du risque :</label>
              <select
                value={newM1.riskType}
                onChange={(e) => setNewM1({ ...newM1, riskType: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm font-medium"
              >
                <option value="direct">Risque Direct (effet immédiat)</option>
                <option value="differe">Risque Différé (effet à long terme / chronique / MP)</option>
                <option value="cache">Risque Caché (latent / énergie résiduelle / RPS invisible)</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Explication pédagogique & rappel CSE affichés après validation..."
              value={newM1.explanation}
              onChange={(e) => setNewM1({ ...newM1, explanation: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition"
            >
              + Ajouter ce cas à l'Atelier 1
            </button>
          </form>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3 max-h-[600px] overflow-y-auto">
            <h3 className="text-base font-extrabold text-slate-900">Cas existants ({gameData.mod1.length})</h3>
            {gameData.mod1.map((item, idx) => (
              <div key={item.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-amber-700 uppercase">
                    Cas #{idx + 1} • Risque {item.riskType}
                  </div>
                  <div className="font-bold text-slate-900 text-sm">{item.context}</div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.story}</p>
                </div>
                <button
                  onClick={() => deleteQuestion('mod1', item.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition self-start"
                  title="Supprimer ce cas"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ÉDITEUR MODULE 2 */}
      {archTab === 'mod2' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddM2} className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3.5">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-emerald-600" /> Ajouter une action de prévention (Module 2)
            </h3>
            <input
              type="text"
              placeholder="Risque ciblé (ex: Bruit 90 dB sur presse d'emboutissage)"
              value={newM2.riskTitle}
              onChange={(e) => setNewM2({ ...newM2, riskTitle: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Mesure proposée à classer par les élus..."
              value={newM2.action}
              onChange={(e) => setNewM2({ ...newM2, action: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Niveau de prévention :</label>
                <select
                  value={newM2.level}
                  onChange={(e) => setNewM2({ ...newM2, level: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                >
                  <option value="primaire">Prévention Primaire (Causes / Source)</option>
                  <option value="secondaire">Prévention Secondaire (Limiter / Dépister)</option>
                  <option value="tertiaire">Prévention Tertiaire (Réparer / Maintien)</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-600 mb-1">Famille de mesure :</label>
                <select
                  value={newM2.protectionType}
                  onChange={(e) => setNewM2({ ...newM2, protectionType: e.target.value })}
                  className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
                >
                  <option value="epc">EPC (Protection Collective)</option>
                  <option value="epi">EPI (Protection Individuelle)</option>
                  <option value="org">Mesure Organisationnelle / Humaine / Substitution</option>
                </select>
              </div>
            </div>
            <textarea
              rows={2}
              placeholder="Explication réglementaire (ex: Art. L.4121-2)..."
              value={newM2.explanation}
              onChange={(e) => setNewM2({ ...newM2, explanation: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition"
            >
              + Ajouter cette mesure à l'Atelier 2
            </button>
          </form>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3 max-h-[600px] overflow-y-auto">
            <h3 className="text-base font-extrabold text-slate-900">Mesures existantes ({gameData.mod2.length})</h3>
            {gameData.mod2.map((item, idx) => (
              <div key={item.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-emerald-700 uppercase">
                    #{idx + 1} • {item.level} • {item.protectionType.toUpperCase()}
                  </div>
                  <div className="font-bold text-slate-900 text-sm">{item.riskTitle}</div>
                  <p className="text-xs text-slate-600 mt-1">{item.action}</p>
                </div>
                <button
                  onClick={() => deleteQuestion('mod2', item.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ÉDITEUR MODULE 3 */}
      {archTab === 'mod3' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddM3} className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3.5">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-sky-600" /> Ajouter une carte Indicateur (Module 3)
            </h3>
            <textarea
              rows={3}
              placeholder="Intitulé de l'indicateur présenté au CSE (ex: Nombre de remontées d'alertes RPS traitées en moins de 15 jours)..."
              value={newM3.label}
              onChange={(e) => setNewM3({ ...newM3, label: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Catégorie de l'indicateur :</label>
              <select
                value={newM3.category}
                onChange={(e) => setNewM3({ ...newM3, category: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              >
                <option value="reactif">Indicateur Réactif (Constat a posteriori : TF, TG, AT)</option>
                <option value="actif">Indicateur Actif (Suivi opérationnel des actions & formations)</option>
                <option value="proactif">Indicateur Proactif (Anticipation, presqu'accidents, signaux faibles)</option>
                <option value="qvt">Indicateur QVT / QVCT (Climat social, charge perçue, turnover)</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Explication méthodologique pour les élus..."
              value={newM3.explanation}
              onChange={(e) => setNewM3({ ...newM3, explanation: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition"
            >
              + Ajouter cet indicateur à l'Atelier 3
            </button>
          </form>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3 max-h-[600px] overflow-y-auto">
            <h3 className="text-base font-extrabold text-slate-900">Indicateurs existants ({gameData.mod3.length})</h3>
            {gameData.mod3.map((item, idx) => (
              <div key={item.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-sky-700 uppercase">
                    #{idx + 1} • {item.category.toUpperCase()}
                  </div>
                  <div className="font-medium text-slate-900 text-sm mt-0.5">{item.label}</div>
                </div>
                <button
                  onClick={() => deleteQuestion('mod3', item.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ÉDITEUR MODULE 4 */}
      {archTab === 'mod4' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddM4} className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-rose-600" /> Créer un dossier AT / Trajet (Module 4)
            </h3>
            <input
              type="text"
              placeholder="Titre du dossier (ex: Dossier #107 : Chute en télétravail)"
              value={newM4.title}
              onChange={(e) => setNewM4({ ...newM4, title: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Faits détaillés soumis à la commission CSE..."
              value={newM4.scenario}
              onChange={(e) => setNewM4({ ...newM4, scenario: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Qualification attendue (celle que retiendrait la CPAM) :</label>
              <select
                value={newM4.verdict}
                onChange={(e) => setNewM4({ ...newM4, verdict: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              >
                <option value="at">Accident du Travail (AT - Art. L.411-1 CSS)</option>
                <option value="trajet">Accident de Trajet (Art. L.411-2 CSS)</option>
                <option value="prive">Hors AT / Hors Trajet (Vie privée)</option>
              </select>
            </div>
            <input
              type="text"
              placeholder="Sous-question juridique bonus..."
              value={newM4.bonusQuestion}
              onChange={(e) => setNewM4({ ...newM4, bonusQuestion: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              type="text"
              placeholder="Option A"
              value={newM4.opt0}
              onChange={(e) => setNewM4({ ...newM4, opt0: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              type="text"
              placeholder="Option B"
              value={newM4.opt1}
              onChange={(e) => setNewM4({ ...newM4, opt1: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <input
              type="text"
              placeholder="Option C (facultative)"
              value={newM4.opt2}
              onChange={(e) => setNewM4({ ...newM4, opt2: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Bonne réponse à la sous-question :</label>
              <select
                value={newM4.bonusCorrectIndex}
                onChange={(e) => setNewM4({ ...newM4, bonusCorrectIndex: Number(e.target.value) })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              >
                <option value={0}>Option A</option>
                <option value={1}>Option B</option>
                <option value={2}>Option C</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Explication juridique complète..."
              value={newM4.explanation}
              onChange={(e) => setNewM4({ ...newM4, explanation: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition"
            >
              + Ajouter ce dossier à l'Atelier 4
            </button>
          </form>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3 max-h-[650px] overflow-y-auto">
            <h3 className="text-base font-extrabold text-slate-900">Dossiers existants ({gameData.mod4.length})</h3>
            {gameData.mod4.map((item) => (
              <div key={item.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-rose-700 uppercase">
                    Verdict : {item.verdict.toUpperCase()}
                  </div>
                  <div className="font-bold text-slate-900 text-sm">{item.title}</div>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{item.scenario}</p>
                </div>
                <button
                  onClick={() => deleteQuestion('mod4', item.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ÉDITEUR MODULE 5 */}
      {archTab === 'mod5' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form onSubmit={handleAddM5} className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3.5">
            <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
              <Plus className="w-5 h-5 text-indigo-600" /> Ajouter un verbatim Courbe de Bradley (Module 5)
            </h3>
            <input
              type="text"
              placeholder="Contexte d'audit (ex: Équipe maintenance de nuit)"
              value={newM5.context}
              onChange={(e) => setNewM5({ ...newM5, context: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <textarea
              rows={3}
              placeholder="Citation ou comportement observé sur le terrain..."
              value={newM5.verbatim}
              onChange={(e) => setNewM5({ ...newM5, verbatim: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <div>
              <label className="block text-xs font-bold text-slate-600 mb-1">Stade sur la Courbe de Bradley :</label>
              <select
                value={newM5.stage}
                onChange={(e) => setNewM5({ ...newM5, stage: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
              >
                <option value="reactif">1. Réactif (Instinct naturel / Fatalisme)</option>
                <option value="dependant">2. Dépendant (Supervision / Règles / Contrôle)</option>
                <option value="independant">3. Indépendant (Engagement personnel / Autonomie)</option>
                <option value="interdependant">4. Interdépendant (Équipe / Entraide / Vigilance partagée)</option>
              </select>
            </div>
            <textarea
              rows={2}
              placeholder="Conseil pour faire progresser la culture sécurité..."
              value={newM5.explanation}
              onChange={(e) => setNewM5({ ...newM5, explanation: e.target.value })}
              className="w-full px-3 py-2 rounded-lg border border-slate-300 text-sm"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm transition"
            >
              + Ajouter ce cas à l'Atelier 5
            </button>
          </form>

          <div className="lg:col-span-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-3 max-h-[600px] overflow-y-auto">
            <h3 className="text-base font-extrabold text-slate-900">Verbatims existants ({gameData.mod5.length})</h3>
            {gameData.mod5.map((item, idx) => (
              <div key={item.id} className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex justify-between gap-3">
                <div>
                  <div className="text-xs font-bold text-indigo-700 uppercase">
                    #{idx + 1} • Stade {item.stage.toUpperCase()}
                  </div>
                  <div className="text-xs text-slate-500 font-semibold">{item.context}</div>
                  <p className="text-xs text-slate-700 italic mt-1">{item.verbatim}</p>
                </div>
                <button
                  onClick={() => deleteQuestion('mod5', item.id)}
                  className="p-2 text-slate-400 hover:text-rose-600 transition self-start"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ONGLET EXPORT / IMPORT JSON */}
      {archTab === 'export' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Download className="w-5 h-5 text-emerald-600" /> Exporter votre pack de formation
            </h3>
            <p className="text-xs text-slate-600">
              Sauvegardez vos réglages et toutes vos questions personnalisées dans un fichier JSON pour les réutiliser lors de vos prochaines sessions CSE.
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={handleDownloadJson}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm transition"
              >
                <Download className="w-4 h-4" /> Télécharger le fichier .JSON
              </button>
              <button
                onClick={handleCopyConfig}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-sm transition"
              >
                {copiedJson ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                {copiedJson ? 'Copié !' : 'Copier le JSON'}
              </button>
            </div>
            <textarea
              readOnly
              rows={8}
              value={JSON.stringify(gameData, null, 2)}
              className="w-full p-3 rounded-xl bg-slate-900 text-emerald-300 font-mono text-xs border border-slate-700"
            />
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
              <Upload className="w-5 h-5 text-amber-500" /> Importer un pack personnalisé
            </h3>
            <p className="text-xs text-slate-600">
              Collez ci-dessous une configuration JSON précédemment exportée pour restaurer instantanément vos cas d'entreprise.
            </p>
            <textarea
              rows={8}
              placeholder='Collez votre JSON ici : { "settings": { ... }, "mod1": [ ... ] }'
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              className="w-full p-3 rounded-xl bg-slate-50 text-slate-800 font-mono text-xs border border-slate-300"
            />
            <div className="flex flex-wrap justify-between gap-3">
              <button
                onClick={handleImportConfig}
                disabled={!importJsonText.trim()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-bold text-sm transition"
              >
                <Save className="w-4 h-4" /> Charger cette configuration
              </button>
              <button
                onClick={() => {
                  setGameData(INITIAL_DATA);
                  showToast("Contenu officiel par défaut restauré.", "success");
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-slate-700 font-semibold text-xs transition"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Restaurer les {countCases(INITIAL_DATA)} cas d'origine
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// ============================================================================
// COMPOSANT PRINCIPAL DE L'APPLICATION
// ============================================================================
export default function App() {
  // Sauvegarde locale (données éditées + progression), relue une seule fois au chargement
  const [saved] = useState(loadSaved);

  // State global des données (éditables dans le Mode Architecte)
  const [gameData, setGameData] = useState(saved && !TRAINEE ? saved.gameData : INITIAL_DATA);

  // Navigation : 'hub' | 'mod1' | 'mod2' | 'mod3' | 'mod4' | 'mod5' | 'architect'
  const [activeView, setActiveView] = useState('hub');

  // Progression joueur
  const [score, setScore] = useState(saved && typeof saved.score === 'number' ? saved.score : 0);
  const [streak, setStreak] = useState(0);
  const [completedCases, setCompletedCases] = useState(
    saved && saved.completedCases ? { ...EMPTY_PROGRESS, ...saved.completedCases } : EMPTY_PROGRESS
  );

  // Points obtenus au premier passage de chaque cas (pour le bilan)
  const [caseScores, setCaseScores] = useState(saved && saved.caseScores ? saved.caseScores : {});
  const [traineeName, setTraineeName] = useState(saved && saved.traineeName ? saved.traineeName : '');
  const [bilanText, setBilanText] = useState('');

  // Réponses détaillées au premier passage de chaque cas : { [caseId]: { ratio, lines } }
  const [caseResults, setCaseResults] = useState(saved && saved.caseResults ? saved.caseResults : {});
  const [sentAt, setSentAt] = useState(saved && saved.sentAt ? saved.sentAt : '');
  const [sendStatus, setSendStatus] = useState('idle'); // idle | sending | sent | error
  const [confirmPartial, setConfirmPartial] = useState(false);
  const [scrollToBilan, setScrollToBilan] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ gameData, score, completedCases, caseScores, traineeName, caseResults, sentAt }));
    } catch (e) {
      // Stockage indisponible (navigation privée, iframe) : le jeu fonctionne sans sauvegarde
    }
  }, [gameData, score, completedCases, caseScores, traineeName, caseResults, sentAt]);

  // États internes de jeu pour le module actif
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [lastPointsEarned, setLastPointsEarned] = useState(0);
  const [lastResultCorrect, setLastResultCorrect] = useState(false);
  const [lastWasReplay, setLastWasReplay] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(() => Math.random());

  // Réponses spécifiques aux modules
  // Mod 1 : association des 4 éléments + type de risque
  const [m1Answers, setM1Answers] = useState({
    danger: '',
    situation: '',
    declencheur: '',
    dommage: '',
    riskType: ''
  });

  // Mod 2 : niveau prévention (primaire/secondaire/tertiaire) + type (epc/epi/org)
  const [m2Answers, setM2Answers] = useState({
    level: '',
    protectionType: ''
  });

  // Mod 3 : catégorie d'indicateur
  const [m3Answer, setM3Answer] = useState('');

  // Mod 4 : verdict (at/trajet/prive) + sous-question juridique
  const [m4Answers, setM4Answers] = useState({
    verdict: '',
    verdictLocked: false,
    bonusIndex: null
  });

  // Mod 5 : stade sur la courbe de Bradley
  const [m5Answer, setM5Answer] = useState('');

  // Notification toast non bloquante (remplace tout alert/confirm)
  const [toast, setToast] = useState(null);
  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToast({ message, type, id });
    setTimeout(() => setToast((t) => (t && t.id === id ? null : t)), 3500);
  };

  // Confirmation de réinitialisation inline
  const [confirmReset, setConfirmReset] = useState(false);

  // ==========================================================================
  // MÉTADONNÉES DES 5 MODULES
  // ==========================================================================
  const modulesMeta = useMemo(() => [
    {
      id: 'mod1',
      num: 'Atelier 1',
      title: 'Diagnostic Terrain : Du Danger au Dommage',
      subtitle: 'Mécanisme de l’accident & Risques Direct, Différé ou Caché',
      icon: AlertTriangle,
      accent: 'amber',
      badgeBg: 'bg-amber-100 text-amber-800 border-amber-300',
      cardBorder: 'hover:border-amber-400',
      iconBg: 'bg-amber-500 text-white',
      itemsCount: gameData.mod1.length
    },
    {
      id: 'mod2',
      num: 'Atelier 2',
      title: 'L’Arsenal Prévention : Niveaux & EPC / EPI',
      subtitle: 'Prévention Primaire, Secondaire, Tertiaire & Priorité collective (L.4121-2)',
      icon: HardHat,
      accent: 'emerald',
      badgeBg: 'bg-emerald-100 text-emerald-800 border-emerald-300',
      cardBorder: 'hover:border-emerald-400',
      iconBg: 'bg-emerald-600 text-white',
      itemsCount: gameData.mod2.length
    },
    {
      id: 'mod3',
      num: 'Atelier 3',
      title: 'Le Radar des Indicateurs SSCT & QVT',
      subtitle: 'Distinguer Indicateurs Réactifs, Actifs, Proactifs et QVCT en CSE',
      icon: Activity,
      accent: 'sky',
      badgeBg: 'bg-sky-100 text-sky-800 border-sky-300',
      cardBorder: 'hover:border-sky-400',
      iconBg: 'bg-sky-600 text-white',
      itemsCount: gameData.mod3.length
    },
    {
      id: 'mod4',
      num: 'Atelier 4',
      title: 'Analyse de dossiers : AT, Trajet ou Vie privée ?',
      subtitle: 'Anticiper la qualification par la CPAM & maîtriser les enjeux juridiques',
      icon: Briefcase,
      accent: 'rose',
      badgeBg: 'bg-rose-100 text-rose-800 border-rose-300',
      cardBorder: 'hover:border-rose-400',
      iconBg: 'bg-rose-600 text-white',
      itemsCount: gameData.mod4.length
    },
    {
      id: 'mod5',
      num: 'Atelier 5',
      title: 'La Courbe de Bradley : Cultiver la Sécurité',
      subtitle: 'Positionner la maturité sécurité : Réactif, Dépendant, Indépendant, Interdépendant',
      icon: Users,
      accent: 'indigo',
      badgeBg: 'bg-indigo-100 text-indigo-800 border-indigo-300',
      cardBorder: 'hover:border-indigo-400',
      iconBg: 'bg-indigo-600 text-white',
      itemsCount: gameData.mod5.length
    }
  ], [gameData]);

  // Calcul progression globale
  const totalEnabledQuestions = useMemo(() => {
    return modulesMeta.reduce((acc, m) => {
      return gameData.settings.enabledModules[m.id] ? acc + gameData[m.id].length : acc;
    }, 0);
  }, [modulesMeta, gameData]);

  const totalCompletedEnabled = useMemo(() => {
    return modulesMeta.reduce((acc, m) => {
      return gameData.settings.enabledModules[m.id] ? acc + completedCases[m.id].length : acc;
    }, 0);
  }, [modulesMeta, gameData, completedCases]);

  const globalProgressPct = totalEnabledQuestions > 0
    ? Math.min(100, Math.round((totalCompletedEnabled / totalEnabledQuestions) * 100))
    : 0;

  const badge = getBadgeInfo(score, gameData.settings.targetDiplomaScore);

  // ==========================================================================
  // LANCEMENT & RÉINITIALISATION D'UNE QUESTION
  // ==========================================================================
  const resetTurnState = () => {
    setIsSubmitted(false);
    setShowHint(false);
    setLastPointsEarned(0);
    setLastResultCorrect(false);
    setLastWasReplay(false);
    setShuffleSeed(Math.random());
    setM1Answers({ danger: '', situation: '', declencheur: '', dommage: '', riskType: '' });
    setM2Answers({ level: '', protectionType: '' });
    setM3Answer('');
    setM4Answers({ verdict: '', verdictLocked: false, bonusIndex: null });
    setM5Answer('');
  };

  const startModule = (modId) => {
    if (!gameData[modId] || gameData[modId].length === 0) {
      showToast("Ce module ne contient aucune question. Ajoutez-en dans le Mode Architecte !", "error");
      return;
    }
    setActiveView(modId);
    setCurrentIndex(0);
    resetTurnState();
  };

  const handleNextCase = (modId) => {
    const list = gameData[modId];
    if (currentIndex + 1 < list.length) {
      setCurrentIndex(currentIndex + 1);
      resetTurnState();
    } else {
      const allDone = modulesMeta.every(
        (m) => !gameData.settings.enabledModules[m.id] || gameData[m.id].every((it) => completedCases[m.id].includes(it.id))
      );
      if (TRAINEE && allDone) {
        showToast("Test terminé ! Découvrez votre note sur 20 et envoyez votre bilan au formateur.", "success");
        setScrollToBilan(true);
      } else {
        showToast("Bravo ! Vous avez terminé cet atelier terrain.", "success");
      }
      setActiveView('hub');
    }
  };

  useEffect(() => {
    if (scrollToBilan && activeView === 'hub') {
      const el = document.getElementById('bilan');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setScrollToBilan(false);
    }
  }, [scrollToBilan, activeView]);

  const registerOutcome = (modId, caseId, isFullSuccess, partialRatio = 0, lines = []) => {
    const basePoints = 100;
    let earned = 0;
    const alreadyDone = completedCases[modId].includes(caseId);

    if (alreadyDone) {
      // Cas rejoué : entraînement sans points, la série n'est pas affectée
      earned = 0;
    } else if (isFullSuccess) {
      const bonus = gameData.settings.streakBonus ? Math.min(streak * 20, 60) : 0;
      earned = basePoints + bonus;
      setStreak((s) => s + 1);
    } else if (partialRatio > 0) {
      earned = Math.round(basePoints * partialRatio);
      setStreak(0);
    } else {
      setStreak(0);
    }

    // On ajoute les points et on enregistre le cas comme complété
    setScore((prev) => prev + earned);
    setLastPointsEarned(earned);
    setLastResultCorrect(isFullSuccess);
    setLastWasReplay(alreadyDone);
    setIsSubmitted(true);

    if (!alreadyDone) {
      setCaseScores((prev) => ({ ...prev, [caseId]: earned }));
      setCaseResults((prev) => ({ ...prev, [caseId]: { ratio: isFullSuccess ? 1 : partialRatio, lines } }));
      setCompletedCases((prev) => ({
        ...prev,
        [modId]: [...prev[modId], caseId]
      }));
    }
  };

  // ==========================================================================
  // VALIDATIONS PAR MODULE
  // ==========================================================================

  // Validation Module 1
  const submitMod1 = () => {
    const item = gameData.mod1[currentIndex];
    let goodCount = 0;
    if (m1Answers.danger === item.elements.danger) goodCount++;
    if (m1Answers.situation === item.elements.situation) goodCount++;
    if (m1Answers.declencheur === item.elements.declencheur) goodCount++;
    if (m1Answers.dommage === item.elements.dommage) goodCount++;
    const typeOk = m1Answers.riskType === item.riskType;

    const totalParts = 5;
    const scoreParts = goodCount + (typeOk ? 1 : 0);
    const isPerfect = scoreParts === totalParts;
    const lines = [
      mkLine('Danger', m1Answers.danger, item.elements.danger),
      mkLine('Situation dangereuse', m1Answers.situation, item.elements.situation),
      mkLine('Événement déclencheur', m1Answers.declencheur, item.elements.declencheur),
      mkLine('Dommage', m1Answers.dommage, item.elements.dommage),
      mkLine('Type de risque', m1Answers.riskType, item.riskType, LABELS.riskType)
    ];
    registerOutcome('mod1', item.id, isPerfect, scoreParts / totalParts, lines);
  };

  // Validation Module 2
  const submitMod2 = () => {
    const item = gameData.mod2[currentIndex];
    const levelOk = m2Answers.level === item.level;
    const typeOk = m2Answers.protectionType === item.protectionType;
    const isPerfect = levelOk && typeOk;
    const partial = (levelOk ? 0.5 : 0) + (typeOk ? 0.5 : 0);
    const lines = [
      mkLine('Niveau de prévention', m2Answers.level, item.level, LABELS.level),
      mkLine('Nature de la mesure', m2Answers.protectionType, item.protectionType, LABELS.protectionType)
    ];
    registerOutcome('mod2', item.id, isPerfect, partial, lines);
  };

  // Validation Module 3
  const submitMod3 = () => {
    const item = gameData.mod3[currentIndex];
    const ok = m3Answer === item.category;
    registerOutcome('mod3', item.id, ok, 0, [mkLine("Famille d'indicateur", m3Answer, item.category, LABELS.category)]);
  };

  // Validation Module 4
  const submitMod4 = () => {
    const item = gameData.mod4[currentIndex];
    const verdictOk = m4Answers.verdict === item.verdict;
    const bonusOk = m4Answers.bonusIndex === item.bonusCorrectIndex;
    const isPerfect = verdictOk && bonusOk;
    const partial = (verdictOk ? 0.6 : 0) + (bonusOk ? 0.4 : 0);
    const lines = [
      mkLine('Qualification', m4Answers.verdict, item.verdict, LABELS.verdict),
      mkLine('Question bonus', m4Answers.bonusIndex, item.bonusCorrectIndex, item.bonusOptions)
    ];
    registerOutcome('mod4', item.id, isPerfect, partial, lines);
  };

  // Validation Module 5
  const submitMod5 = () => {
    const item = gameData.mod5[currentIndex];
    const ok = m5Answer === item.stage;
    registerOutcome('mod5', item.id, ok, 0, [mkLine('Stade de culture sécurité', m5Answer, item.stage, LABELS.stage)]);
  };

  // ==========================================================================
  // RENDU DES BARRES COMMUNES D'UN ATELIER EN COURS
  // ==========================================================================
  const renderModuleHeader = (modId, title, subtitle, listLength) => (
    <div className="mb-6">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <button
          onClick={() => setActiveView('hub')}
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-600 hover:text-slate-900 transition"
        >
          <ChevronLeft className="w-4 h-4" /> Retour au QG du CSE
        </button>
        <div className="flex items-center gap-2">
          {streak >= 2 && gameData.settings.streakBonus && (
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 border border-amber-300 text-xs font-extrabold">
              🔥 Série x{streak}
            </span>
          )}
          <span className="px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold">
            Cas {currentIndex + 1} / {listLength}
          </span>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
          <div>
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">{title}</h1>
            <p className="text-xs sm:text-sm text-slate-500">{subtitle}</p>
          </div>
          {gameData.settings.learningMode && !isSubmitted && (
            <button
              onClick={() => setShowHint(!showHint)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold transition self-start"
            >
              <HelpCircle className="w-4 h-4" /> {showHint ? 'Masquer l’indice' : 'Indice méthodologique'}
            </button>
          )}
        </div>
        {/* Barre de progression dans le module */}
        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
          <div
            className="h-full bg-slate-900 transition-all duration-300"
            style={{ width: `${Math.round(((currentIndex + (isSubmitted ? 1 : 0)) / listLength) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );

  // Bloc de feedback pédagogique immédiat
  const renderFeedbackBanner = (modId, explanation) => {
    if (!isSubmitted) return null;
    return (
      <div
        className={`mt-6 rounded-2xl p-5 border-2 shadow-md transition-all ${
          lastResultCorrect
            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
            : 'bg-amber-50 border-amber-400 text-slate-900'
        }`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2 font-extrabold text-base sm:text-lg">
            {lastResultCorrect ? (
              <>
                <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                <span>
                  Analyse SSCT exacte ! {lastWasReplay ? '(cas déjà résolu : entraînement sans points)' : `(+${lastPointsEarned} pts)`}
                </span>
              </>
            ) : (
              <>
                <AlertTriangle className="w-6 h-6 text-amber-600 shrink-0" />
                <span>
                  Point de vigilance à consolider{' '}
                  {lastWasReplay ? '(cas déjà résolu : entraînement sans points)' : lastPointsEarned > 0 ? `(+${lastPointsEarned} pts partiels)` : ''}
                </span>
              </>
            )}
          </div>
          <span className="text-xs font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/80 border border-slate-200 text-slate-700 self-start">
            Mémo Élu CSE
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-800 mb-4">{explanation}</p>
        <div className="flex justify-end">
          <button
            onClick={() => handleNextCase(modId)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm shadow transition"
          >
            {currentIndex + 1 < gameData[modId].length ? 'Cas suivant' : 'Terminer l’atelier'}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    );
  };

  // ==========================================================================
  // RENDU DES 5 MINI-JEUX
  // ==========================================================================

  // 1. MODULE 1 : DU DANGER AU DOMMAGE & TYPOLOGIE DU RISQUE
  const renderMod1 = () => {
    const item = gameData.mod1[currentIndex];
    const shuffledOptions = seededShuffle(item.optionsPool, shuffleSeed);
    const allFilled =
      m1Answers.danger &&
      m1Answers.situation &&
      m1Answers.declencheur &&
      m1Answers.dommage &&
      m1Answers.riskType;

    const fields = [
      { key: 'danger', label: '1. DANGER', desc: 'Propriété ou source intrinsèque pouvant causer un dommage', badge: 'bg-amber-100 text-amber-900 border-amber-300' },
      { key: 'situation', label: '2. SITUATION DANGEREUSE', desc: 'Opérateur exposé à proximité du danger', badge: 'bg-sky-100 text-sky-900 border-sky-300' },
      { key: 'declencheur', label: '3. ÉVÉNEMENT DÉCLENCHEUR', desc: 'Fait qui fait basculer la situation en dommage', badge: 'bg-orange-100 text-orange-900 border-orange-300' },
      { key: 'dommage', label: '4. DOMMAGE', desc: 'Atteinte physique ou psychologique (lésion, MP)', badge: 'bg-rose-100 text-rose-900 border-rose-300' }
    ];

    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        {renderModuleHeader(
          'mod1',
          'Atelier 1 : Diagnostic Terrain — Du Danger au Dommage',
          'Décomposez le mécanisme d’apparition du dommage (INRS) et qualifiez la nature du risque.',
          gameData.mod1.length
        )}

        {showHint && !isSubmitted && (
          <div className="mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
            <strong>💡 Indice CSE :</strong> {item.hint}
          </div>
        )}

        {/* Scénario illustré */}
        <div className="bg-slate-900 text-white rounded-2xl p-5 sm:p-6 mb-6 shadow-md border border-slate-800">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400 mb-1.5">
            <Target className="w-4 h-4" /> Inspection Terrain : {item.context}
          </div>
          <p className="text-base sm:text-lg font-medium leading-relaxed text-slate-100">
            « {item.story} »
          </p>
          <div className="mt-3 pt-3 border-t border-slate-700/80 text-xs text-slate-300">
            <strong className="text-amber-300">Rappel notion de RISQUE :</strong> Le <em>Risque</em> est la combinaison de la probabilité d'occurrence d'un dommage et de sa gravité lorsqu'un salarié est exposé au <em>Danger</em>.
          </div>
        </div>

        {/* Étape A : Association des 4 éléments */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-5 shadow-sm">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-4">
            Étape A — Reconstituez la chaîne du mécanisme accidentel :
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fields.map((f) => {
              const userVal = m1Answers[f.key];
              const correctVal = item.elements[f.key];
              const isFieldCorrect = isSubmitted && userVal === correctVal;
              const isFieldWrong = isSubmitted && userVal !== correctVal;

              return (
                <div
                  key={f.key}
                  className={`p-3.5 rounded-xl border transition ${
                    isFieldCorrect
                      ? 'bg-emerald-50 border-emerald-400'
                      : isFieldWrong
                      ? 'bg-rose-50 border-rose-400'
                      : 'bg-slate-50 border-slate-200'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-extrabold px-2 py-0.5 rounded border ${f.badge}`}>
                      {f.label}
                    </span>
                    {isFieldCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    {isFieldWrong && <XCircle className="w-4 h-4 text-rose-600" />}
                  </div>
                  <p className="text-xs text-slate-500 mb-2">{f.desc}</p>
                  <select
                    disabled={isSubmitted}
                    value={userVal}
                    onChange={(e) => setM1Answers({ ...m1Answers, [f.key]: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-slate-900"
                  >
                    <option value="">-- Sélectionner l'élément correspondant --</option>
                    {shuffledOptions.map((opt, i) => (
                      <option key={i} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                  {isFieldWrong && (
                    <p className="text-xs text-emerald-800 font-semibold mt-2">
                      ✓ Attendu : {correctVal}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Étape B : Typologie du risque */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-3">
            Étape B — Qualifiez la typologie principale de ce risque :
          </h2>
          <p className="text-xs text-slate-500 -mt-2 mb-3">
            Ces catégories peuvent se cumuler (un risque peut être à la fois caché et différé) : retenez la caractéristique dominante.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                id: 'direct',
                title: 'Risque Direct',
                desc: 'Effet traumatique immédiat (chute, coupure, choc)'
              },
              {
                id: 'differe',
                title: 'Risque Différé',
                desc: 'Effet cumulatif à long terme (TMS, surdité, CMR)'
              },
              {
                id: 'cache',
                title: 'Risque Caché',
                desc: 'Latent / non visible (énergie résiduelle, RPS sourd)'
              }
            ].map((rt) => {
              const selected = m1Answers.riskType === rt.id;
              const isCorrectChoice = isSubmitted && item.riskType === rt.id;
              const isWrongChoice = isSubmitted && selected && item.riskType !== rt.id;

              return (
                <button
                  key={rt.id}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => setM1Answers({ ...m1Answers, riskType: rt.id })}
                  className={`p-3.5 rounded-xl border-2 text-left transition ${
                    isCorrectChoice
                      ? 'bg-emerald-50 border-emerald-500'
                      : isWrongChoice
                      ? 'bg-rose-50 border-rose-500'
                      : selected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                  }`}
                >
                  <div className="font-extrabold text-sm flex items-center justify-between">
                    <span>{rt.title}</span>
                    {isCorrectChoice && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </div>
                  <div className={`text-xs mt-1 ${selected && !isSubmitted ? 'text-slate-300' : 'text-slate-500'}`}>
                    {rt.desc}
                  </div>
                </button>
              );
            })}
          </div>

          {!isSubmitted && (
            <div className="mt-5 flex justify-end">
              <button
                onClick={submitMod1}
                disabled={!allFilled}
                className="px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 disabled:opacity-40 text-slate-950 font-extrabold text-sm shadow transition"
              >
                Valider mon diagnostic terrain
              </button>
            </div>
          )}
        </div>

        {renderFeedbackBanner('mod1', item.explanation)}
      </div>
    );
  };

  // 2. MODULE 2 : L'ARSENAL PRÉVENTION (PRIMAIRE/SECONDAIRE/TERTIAIRE & EPC/EPI)
  const renderMod2 = () => {
    const item = gameData.mod2[currentIndex];
    const ready = m2Answers.level && m2Answers.protectionType;

    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        {renderModuleHeader(
          'mod2',
          'Atelier 2 : L’Arsenal Prévention — Niveaux & EPC / EPI',
          'Classez chaque action soumise à l’avis du CSE selon son niveau d’intervention et sa nature.',
          gameData.mod2.length
        )}

        {showHint && !isSubmitted && (
          <div className="mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
            <strong>💡 Indice CSE :</strong> {item.hint}
          </div>
        )}

        {/* Carte de la mesure proposée */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 mb-6 shadow-md border border-slate-800">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-400 mb-1">
            Risque inscrit au DUERP : {item.riskTitle}
          </div>
          <div className="text-xs text-slate-400 mb-2">Mesure inscrite au plan d'action (PAPRIPACT) :</div>
          <p className="text-lg sm:text-xl font-bold text-white leading-snug">
            « {item.action} »
          </p>
        </div>

        <div className="space-y-5">
          {/* Question 1 : Niveau Primaire / Secondaire / Tertiaire */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-3">
              1. À quel niveau de prévention se situe cette action ?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'primaire',
                  title: 'Prévention Primaire',
                  desc: 'Agir en amont sur les causes / à la source pour éviter ou supprimer l’exposition au risque'
                },
                {
                  id: 'secondaire',
                  title: 'Prévention Secondaire',
                  desc: 'Réduire les effets de l’exposition résiduelle, protéger l’individu ou dépister précocement'
                },
                {
                  id: 'tertiaire',
                  title: 'Prévention Tertiaire',
                  desc: 'Réparer, accompagner après le dommage et favoriser le maintien en emploi'
                }
              ].map((lv) => {
                const selected = m2Answers.level === lv.id;
                const isCorrect = isSubmitted && item.level === lv.id;
                const isWrong = isSubmitted && selected && item.level !== lv.id;

                return (
                  <button
                    key={lv.id}
                    type="button"
                    disabled={isSubmitted}
                    onClick={() => setM2Answers({ ...m2Answers, level: lv.id })}
                    className={`p-4 rounded-xl border-2 text-left transition ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-slate-900'
                        : isWrong
                        ? 'bg-rose-50 border-rose-500 text-slate-900'
                        : selected
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="font-extrabold text-sm flex items-center justify-between">
                      <span>{lv.title}</span>
                      {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    </div>
                    <p className={`text-xs mt-1.5 leading-relaxed ${selected && !isSubmitted ? 'text-slate-300' : 'text-slate-500'}`}>
                      {lv.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Question 2 : EPC vs EPI vs Organisationnel/Substitution */}
          <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-3">
              2. Quelle est la nature technique ou organisationnelle de ce dispositif ?
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                {
                  id: 'epc',
                  title: 'EPC (Protection Collective)',
                  desc: 'Dispositif technique protégeant collectivement toute la zone (prioritaire selon L.4121-2)'
                },
                {
                  id: 'epi',
                  title: 'EPI (Protection Individuelle)',
                  desc: 'Équipement porté par le salarié pour le protéger personnellement d’un risque résiduel'
                },
                {
                  id: 'org',
                  title: 'Substitution / Organisation / Humain',
                  desc: 'Suppression du produit, formation, suivi médical, organisation ou maintien en emploi'
                }
              ].map((pt) => {
                const selected = m2Answers.protectionType === pt.id;
                const isCorrect = isSubmitted && item.protectionType === pt.id;
                const isWrong = isSubmitted && selected && item.protectionType !== pt.id;

                return (
                  <button
                    key={pt.id}
                    type="button"
                    disabled={isSubmitted}
                    onClick={() => setM2Answers({ ...m2Answers, protectionType: pt.id })}
                    className={`p-4 rounded-xl border-2 text-left transition ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-500 text-slate-900'
                        : isWrong
                        ? 'bg-rose-50 border-rose-500 text-slate-900'
                        : selected
                        ? 'bg-emerald-700 text-white border-emerald-700'
                        : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                    }`}
                  >
                    <div className="font-extrabold text-sm flex items-center justify-between">
                      <span>{pt.title}</span>
                      {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                    </div>
                    <p className={`text-xs mt-1.5 leading-relaxed ${selected && !isSubmitted ? 'text-emerald-100' : 'text-slate-500'}`}>
                      {pt.desc}
                    </p>
                  </button>
                );
              })}
            </div>

            {!isSubmitted && (
              <div className="mt-5 flex justify-end">
                <button
                  onClick={submitMod2}
                  disabled={!ready}
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white font-extrabold text-sm shadow transition"
                >
                  Valider le classement prévention
                </button>
              </div>
            )}
          </div>
        </div>

        {renderFeedbackBanner('mod2', item.explanation)}
      </div>
    );
  };

  // 3. MODULE 3 : LE RADAR DES INDICATEURS (RÉACTIFS, ACTIFS, PROACTIFS, QVT)
  const renderMod3 = () => {
    const item = gameData.mod3[currentIndex];

    const categories = [
      {
        id: 'reactif',
        title: 'Indicateur RÉACTIF',
        tag: 'Constat a posteriori',
        desc: 'Mesure les dommages déjà survenus (TF, TG, jours d’arrêt AT/MP). Regarde dans le rétroviseur.',
        accent: 'border-rose-300 hover:border-rose-500'
      },
      {
        id: 'actif',
        title: 'Indicateur ACTIF',
        tag: 'Pilotage des moyens en cours',
        desc: 'Suit l’exécution opérationnelle du plan de prévention (% PAPRIPACT, inspections CSE, formations tenues).',
        accent: 'border-sky-300 hover:border-sky-500'
      },
      {
        id: 'proactif',
        title: 'Indicateur PROACTIF',
        tag: 'Anticipation & Signaux faibles',
        desc: 'Capte les alertes avant tout accident (presqu’accidents remontés, ergonomie dès la conception).',
        accent: 'border-emerald-300 hover:border-emerald-500'
      },
      {
        id: 'qvt',
        title: 'Indicateur QVT / QVCT',
        tag: 'Climat social & Vécu du travail',
        desc: 'Éclaire la soutenabilité du travail, l’autonomie, l’équilibre des temps, le turnover ou le micro-absentéisme.',
        accent: 'border-amber-300 hover:border-amber-500'
      }
    ];

    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        {renderModuleHeader(
          'mod3',
          'Atelier 3 : Le Radar des Indicateurs SSCT & QVT',
          'En réunion trimestrielle CSE, classez chaque carte d’indicateur dans la bonne famille de pilotage.',
          gameData.mod3.length
        )}

        {showHint && !isSubmitted && (
          <div className="mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
            <strong>💡 Indice CSE :</strong> {item.hint}
          </div>
        )}

        {/* Carte d'indicateur à trier */}
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 sm:p-8 mb-6 shadow-lg border border-slate-700 text-center">
          <span className="inline-block px-3 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/30 text-xs font-bold uppercase tracking-wider mb-3">
            Carte Tableau de Bord CSE #{currentIndex + 1}
          </span>
          <p className="text-lg sm:text-2xl font-extrabold leading-snug max-w-2xl mx-auto">
            « {item.label} »
          </p>
        </div>

        {/* Grille des 4 familles d'indicateurs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {categories.map((cat) => {
            const selected = m3Answer === cat.id;
            const isCorrect = isSubmitted && item.category === cat.id;
            const isWrong = isSubmitted && selected && item.category !== cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => setM3Answer(cat.id)}
                className={`p-5 rounded-2xl border-2 text-left transition shadow-sm ${
                  isCorrect
                    ? 'bg-emerald-50 border-emerald-500'
                    : isWrong
                    ? 'bg-rose-50 border-rose-500'
                    : selected
                    ? 'bg-slate-900 text-white border-slate-900'
                    : `bg-white ${cat.accent} text-slate-900`
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-extrabold text-base">{cat.title}</span>
                  {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
                  {isWrong && <XCircle className="w-5 h-5 text-rose-600" />}
                </div>
                <div className={`text-xs font-bold uppercase mb-2 ${selected && !isSubmitted ? 'text-sky-300' : 'text-slate-400'}`}>
                  {cat.tag}
                </div>
                <p className={`text-xs leading-relaxed ${selected && !isSubmitted ? 'text-slate-300' : 'text-slate-600'}`}>
                  {cat.desc}
                </p>
              </button>
            );
          })}
        </div>

        {!isSubmitted && (
          <div className="mt-6 flex justify-end">
            <button
              onClick={submitMod3}
              disabled={!m3Answer}
              className="px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white font-extrabold text-sm shadow transition"
            >
              Classer cet indicateur
            </button>
          </div>
        )}

        {renderFeedbackBanner('mod3', item.explanation)}
      </div>
    );
  };

  // 4. MODULE 4 : COMMISSION D'ENQUÊTE AT vs TRAJET vs VIE PRIVÉE
  const renderMod4 = () => {
    const item = gameData.mod4[currentIndex];
    const ready = m4Answers.verdictLocked && m4Answers.bonusIndex !== null;

    return (
      <div className="max-w-4xl mx-auto px-4 py-6">
        {renderModuleHeader(
          'mod4',
          'Atelier 4 : Analyse de dossiers — AT, Trajet ou Vie privée ?',
          'Anticipez la qualification que retiendrait la CPAM et maîtrisez les conséquences pour le salarié et l’employeur.',
          gameData.mod4.length
        )}

        {showHint && !isSubmitted && (
          <div className="mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
            <strong>💡 Indice Juridique :</strong> {item.hint}
          </div>
        )}

        {/* Dossier d'enquête */}
        <div className="bg-white rounded-2xl border-2 border-slate-800 p-5 sm:p-6 mb-6 shadow-md">
          <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
            <span className="text-xs font-extrabold uppercase tracking-wider px-2.5 py-1 rounded bg-rose-100 text-rose-800">
              Dossier d'analyse
            </span>
            <span className="text-xs font-semibold text-slate-400">Code Sécurité Sociale L.411-1 & L.411-2</span>
          </div>
          <h2 className="text-lg font-extrabold text-slate-900 mb-2">{item.title}</h2>
          <p className="text-sm sm:text-base text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
            {item.scenario}
          </p>
          <p className="mt-3 text-xs text-slate-600 bg-amber-50 border border-amber-200 rounded-lg p-3">
            <strong>Rappel des rôles :</strong> la qualification (AT, trajet ou non professionnel) relève de la CPAM ; l’employeur déclare l’accident et peut émettre des réserves motivées. Le CSE, lui, enquête sur les causes pour prévenir (L.2312-13) : il ne qualifie pas l’accident.
          </p>
        </div>

        {/* Étape 1 : Qualification */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 mb-5 shadow-sm">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-3">
            1. Quelle qualification la CPAM retiendrait-elle probablement ?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              {
                id: 'at',
                title: 'Accident du Travail (AT)',
                desc: 'Fait soudain au temps et au lieu du travail (ou mission), sous l’autorité de l’employeur'
              },
              {
                id: 'trajet',
                title: 'Accident de Trajet',
                desc: 'Aller-retour normal résidence ↔ travail ou travail ↔ lieu habituel de repas'
              },
              {
                id: 'prive',
                title: 'Hors AT / Hors Trajet',
                desc: 'Accident de vie privée (détour personnel étranger aux nécessités essentielles)'
              }
            ].map((v) => {
              const selected = m4Answers.verdict === v.id;
              const isCorrect = isSubmitted && item.verdict === v.id;
              const isWrong = isSubmitted && selected && item.verdict !== v.id;

              return (
                <button
                  key={v.id}
                  type="button"
                  disabled={isSubmitted || m4Answers.verdictLocked}
                  onClick={() => setM4Answers({ ...m4Answers, verdict: v.id })}
                  className={`p-4 rounded-xl border-2 text-left transition ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-500 text-slate-900'
                      : isWrong
                      ? 'bg-rose-50 border-rose-500 text-slate-900'
                      : selected
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-900'
                  }`}
                >
                  <div className="font-extrabold text-sm flex items-center justify-between">
                    <span>{v.title}</span>
                    {isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </div>
                  <p className={`text-xs mt-1.5 ${selected && !isSubmitted ? 'text-slate-300' : 'text-slate-500'}`}>
                    {v.desc}
                  </p>
                </button>
              );
            })}
          </div>
          {!m4Answers.verdictLocked && (
            <div className="mt-4 flex justify-end">
              <button
                onClick={() => setM4Answers({ ...m4Answers, verdictLocked: true })}
                disabled={!m4Answers.verdict}
                className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white font-extrabold text-sm shadow transition"
              >
                Confirmer ma qualification
              </button>
            </div>
          )}
        </div>

        {/* Étape 2 : Sous-question juridique, affichée après le verdict pour ne pas le dévoiler */}
        {m4Answers.verdictLocked && (
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
          <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-700 mb-2">
            2. Question Bonus Juridique CSE :
          </h3>
          <p className="text-sm font-bold text-slate-900 mb-3">{item.bonusQuestion}</p>
          <div className="space-y-2.5">
            {item.bonusOptions.map((opt, idx) => {
              const selected = m4Answers.bonusIndex === idx;
              const isCorrect = isSubmitted && item.bonusCorrectIndex === idx;
              const isWrong = isSubmitted && selected && item.bonusCorrectIndex !== idx;

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={isSubmitted}
                  onClick={() => setM4Answers({ ...m4Answers, bonusIndex: idx })}
                  className={`w-full p-3.5 rounded-xl border-2 text-left text-xs sm:text-sm font-medium transition flex items-center justify-between gap-3 ${
                    isCorrect
                      ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold'
                      : isWrong
                      ? 'bg-rose-50 border-rose-500 text-rose-950'
                      : selected
                      ? 'bg-rose-600 text-white border-rose-600'
                      : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-800'
                  }`}
                >
                  <span>{opt}</span>
                  {isCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {isWrong && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {!isSubmitted && (
            <div className="mt-5 flex justify-end">
              <button
                onClick={submitMod4}
                disabled={!ready}
                className="px-6 py-3 rounded-xl bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white font-extrabold text-sm shadow transition"
              >
                Valider mon analyse
              </button>
            </div>
          )}
        </div>
        )}

        {renderFeedbackBanner('mod4', item.explanation)}
      </div>
    );
  };

  // 5. MODULE 5 : LA COURBE DE BRADLEY (CULTURE SÉCURITÉ)
  const renderMod5 = () => {
    const item = gameData.mod5[currentIndex];

    return (
      <div className="max-w-5xl mx-auto px-4 py-6">
        {renderModuleHeader(
          'mod5',
          'Atelier 5 : La Courbe de Bradley — Cultiver la Sécurité',
          'Écoutez les verbatims terrain et positionnez la maturité de la culture sécurité en cliquant sur la courbe.',
          gameData.mod5.length
        )}

        {showHint && !isSubmitted && (
          <div className="mb-4 p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs sm:text-sm">
            <strong>💡 Indice Culture Sécurité :</strong> {item.hint}
          </div>
        )}

        {/* Verbatim d'audit */}
        <div className="bg-slate-900 text-white rounded-2xl p-6 mb-5 shadow-md border border-slate-800">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-1.5">
            🎙️ {item.context}
          </div>
          <p className="text-base sm:text-xl font-semibold italic leading-relaxed text-slate-100">
            {item.verbatim}
          </p>
        </div>

        {/* Courbe de Bradley Interactive en SVG */}
        <BradleyCurveSVG
          selectedStage={m5Answer}
          onSelectStage={(st) => setM5Answer(st)}
          correctStage={item.stage}
          isSubmitted={isSubmitted}
        />

        {/* Boutons alternatifs accessibles sur mobile + bouton Valider */}
        <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'reactif', label: '1. Réactif' },
              { id: 'dependant', label: '2. Dépendant' },
              { id: 'independant', label: '3. Indépendant' },
              { id: 'interdependant', label: '4. Interdépendant' }
            ].map((b) => (
              <button
                key={b.id}
                type="button"
                disabled={isSubmitted}
                onClick={() => setM5Answer(b.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
                  m5Answer === b.id
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>

          {!isSubmitted && (
            <button
              onClick={submitMod5}
              disabled={!m5Answer}
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 text-white font-extrabold text-sm shadow transition"
            >
              Valider le positionnement Bradley
            </button>
          )}
        </div>

        {renderFeedbackBanner('mod5', item.explanation)}
      </div>
    );
  };

  // ==========================================================================
  // BILAN STAGIAIRE (À MONTRER OU ENVOYER AU FORMATEUR)
  // ==========================================================================
  // Note sur 20 : chaque atelier activé pèse la même part (4 pts sur 5 ateliers).
  // Seul le premier passage compte ; un cas non traité compte zéro.
  const computeGrade = (enabledList) => {
    const perAtelier = enabledList.length ? 20 / enabledList.length : 0;
    const ateliers = enabledList.map((m) => {
      const results = gameData[m.id].map((item) => ({ item, res: caseResults[item.id] || null }));
      const sum = results.reduce((acc, r) => acc + (r.res ? r.res.ratio : 0), 0);
      return {
        m,
        max: perAtelier,
        note: results.length ? r1((perAtelier * sum) / results.length) : 0,
        done: results.filter((r) => r.res).length,
        perfect: results.filter((r) => r.res && r.res.ratio >= 1).length,
        total: results.length,
        results
      };
    });
    const done = ateliers.reduce((acc, x) => acc + x.done, 0);
    const total = ateliers.reduce((acc, x) => acc + x.total, 0);
    return {
      ateliers,
      note20: r1(ateliers.reduce((acc, x) => acc + x.note, 0)),
      done,
      total,
      perfect: ateliers.reduce((acc, x) => acc + x.perfect, 0),
      complete: total > 0 && done === total
    };
  };

  const buildBilanText = (g) => {
    const errors = [];
    g.ateliers.forEach((a) =>
      a.results.forEach((r, i) => {
        if (!r.res) {
          errors.push(`${a.m.num} · Cas ${i + 1} (${caseLabel(a.m.id, r.item)}) : non traité`);
          return;
        }
        r.res.lines.filter((l) => !l.ok).forEach((l) => {
          errors.push(`${a.m.num} · Cas ${i + 1} (${caseLabel(a.m.id, r.item)}) – ${l.q} : répondu « ${l.given} », attendu « ${l.expected} »`);
        });
      })
    );
    return [
      `${gameData.settings.academyName} – Bilan stagiaire`,
      `Prénom : ${traineeName.trim() || '(non renseigné)'}`,
      `Date : ${new Date().toLocaleString('fr-FR')}`,
      `Note : ${fmt1(g.note20)} / 20 (${g.complete ? 'test terminé' : 'test incomplet'} – ${g.done}/${g.total} cas traités, ${g.perfect} entièrement justes)`,
      '',
      ...g.ateliers.map((a) => `${a.m.num} – ${a.m.title} : ${fmt1(a.note)} / ${fmt1(a.max)} (${a.perfect}/${a.total} cas entièrement justes)`),
      '',
      errors.length ? 'Erreurs et cas non traités :' : 'Aucune erreur.',
      ...errors
    ].join('\n');
  };

  const buildPayload = (g) => ({
    app: 'mission-cse-ssct',
    v: 1,
    envoiId: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    prenom: traineeName.trim().slice(0, 40),
    dateAppareil: new Date().toLocaleString('fr-FR'),
    statut: g.complete ? 'Terminé' : 'Incomplet',
    note20: g.note20,
    casFaits: g.done,
    casTotal: g.total,
    casReussis: g.perfect,
    points: score,
    ateliers: g.ateliers.map((a) => ({
      atelier: a.m.num,
      titre: a.m.title,
      note: a.note,
      max: r1(a.max),
      casFaits: a.done,
      casTotal: a.total,
      casReussis: a.perfect
    })),
    detail: g.ateliers.flatMap((a) =>
      a.results.flatMap((r, i) =>
        r.res
          ? r.res.lines.map((l) => ({
              atelier: a.m.num,
              cas: i + 1,
              intitule: caseLabel(a.m.id, r.item),
              question: l.q,
              reponse: l.given,
              attendu: l.expected,
              resultat: l.ok ? 'Juste' : 'Faux'
            }))
          : [{ atelier: a.m.num, cas: i + 1, intitule: caseLabel(a.m.id, r.item), question: '—', reponse: '—', attendu: '—', resultat: 'Non traité' }]
      )
    )
  });

  const renderBilan = (enabledList) => {
    const g = computeGrade(enabledList);

    const copyBilan = async (silent = false) => {
      const txt = buildBilanText(g);
      try {
        await navigator.clipboard.writeText(txt);
        setBilanText('');
        if (!silent) showToast("Bilan copié : collez-le dans un message au formateur.", "success");
        return true;
      } catch (e) {
        setBilanText(txt);
        if (!silent) showToast("Copie automatique impossible : sélectionnez le texte affiché.", "error");
        return false;
      }
    };

    const handleSend = async (force = false) => {
      if (!traineeName.trim()) {
        showToast("Indiquez d'abord votre prénom.", "error");
        const el = document.getElementById('trainee-name');
        if (el) el.focus();
        return;
      }
      if (!g.complete && !force) {
        setConfirmPartial(true);
        return;
      }
      setConfirmPartial(false);
      if (!RESULTS_ENDPOINT) {
        const ok = await copyBilan(true);
        showToast(
          ok
            ? "Envoi automatique pas encore activé : bilan copié, collez-le dans un message au formateur."
            : "Envoi automatique pas encore activé : copiez le texte affiché et envoyez-le au formateur.",
          "error"
        );
        return;
      }
      setSendStatus('sending');
      try {
        await fetch(RESULTS_ENDPOINT, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(buildPayload(g))
        });
        setSentAt(new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }));
        setSendStatus('sent');
        showToast("Bilan envoyé au formateur. Merci !", "success");
      } catch (e) {
        setSendStatus('error');
        showToast("Envoi impossible : vérifiez la connexion internet.", "error");
      }
    };

    const status = (res) => {
      if (!res) return { label: 'Non traité', cls: 'bg-slate-100 text-slate-500' };
      if (res.ratio >= 1) return { label: 'Juste', cls: 'bg-emerald-100 text-emerald-800' };
      if (res.ratio > 0) return { label: 'Partiel', cls: 'bg-amber-100 text-amber-800' };
      return { label: 'Faux', cls: 'bg-rose-100 text-rose-800' };
    };

    return (
      <div id="bilan" className="mt-8 mb-8 bg-white rounded-2xl border-2 border-slate-200 p-5 sm:p-6 shadow-sm scroll-mt-20">
        <div className="flex items-center gap-2 mb-1">
          <Award className="w-5 h-5 text-amber-500" />
          <h2 className="text-lg font-extrabold text-slate-900">Mon bilan</h2>
        </div>
        <p className="text-xs text-slate-500 mb-4">
          Seul le premier passage de chaque cas compte. Chaque atelier vaut {fmt1(enabledList.length ? 20 / enabledList.length : 0)} points.
        </p>

        <div
          className={`rounded-xl p-4 mb-4 border ${
            g.complete ? 'bg-emerald-50 border-emerald-300' : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className={`text-xs font-extrabold uppercase tracking-wider ${g.complete ? 'text-emerald-700' : 'text-slate-500'}`}>
            {g.complete ? 'Note finale' : 'Note provisoire'}
          </div>
          <div className="text-4xl font-extrabold text-slate-900 mt-1">
            {fmt1(g.note20)} <span className="text-lg font-bold text-slate-500">/ 20</span>
          </div>
          <p className="text-xs text-slate-600 mt-1">
            {g.complete
              ? `Test terminé : ${g.perfect} cas entièrement justes sur ${g.total}.`
              : `${g.done} cas traités sur ${g.total} : les cas non traités comptent zéro. Terminez tous les ateliers pour obtenir votre note finale.`}
          </p>
        </div>

        <label className="block text-xs font-bold uppercase text-slate-500 mb-1" htmlFor="trainee-name">
          Votre prénom (ou un pseudo)
        </label>
        <input
          id="trainee-name"
          type="text"
          maxLength={40}
          value={traineeName}
          onChange={(e) => setTraineeName(e.target.value)}
          placeholder="Ex. : Camille"
          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-900 font-medium mb-4 focus:outline-none focus:ring-2 focus:ring-amber-500"
        />

        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm">
            <thead>
              <tr className="text-left text-slate-500 border-b border-slate-200">
                <th className="py-2 pr-2 font-bold">Atelier</th>
                <th className="py-2 px-2 font-bold text-center">Traités</th>
                <th className="py-2 px-2 font-bold text-center">Justes</th>
                <th className="py-2 pl-2 font-bold text-right">Note</th>
              </tr>
            </thead>
            <tbody>
              {g.ateliers.map((a) => (
                <tr key={a.m.id} className="border-b border-slate-100">
                  <td className="py-2 pr-2">
                    <div className="font-bold text-slate-900">{a.m.num}</div>
                    <div className="text-slate-500 text-[11px] leading-tight">{a.m.title}</div>
                  </td>
                  <td className="py-2 px-2 text-center font-semibold">{a.done}/{a.total}</td>
                  <td className="py-2 px-2 text-center font-semibold">{a.perfect}</td>
                  <td className="py-2 pl-2 text-right font-extrabold whitespace-nowrap">
                    {fmt1(a.note)} / {fmt1(a.max)}
                  </td>
                </tr>
              ))}
              <tr>
                <td className="py-2 pr-2 font-extrabold text-slate-900">Total</td>
                <td className="py-2 px-2 text-center font-extrabold">{g.done}/{g.total}</td>
                <td className="py-2 px-2 text-center font-extrabold">{g.perfect}</td>
                <td className="py-2 pl-2 text-right font-extrabold text-amber-600 whitespace-nowrap">{fmt1(g.note20)} / 20</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="mt-5">
          <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-600 mb-2">Détail des réponses</h3>
          {g.ateliers.map((a) => (
            <details key={a.m.id} className="mb-2 rounded-xl border border-slate-200 bg-slate-50">
              <summary className="cursor-pointer px-3.5 py-2.5 text-sm font-bold text-slate-900">
                {a.m.num} · {a.perfect}/{a.total} justes · {fmt1(a.note)} / {fmt1(a.max)}
              </summary>
              <div className="px-3 pb-3 space-y-2.5">
                {a.results.map((r, i) => {
                  const st = status(r.res);
                  return (
                    <div key={r.item.id} className="bg-white rounded-lg border border-slate-200 p-3">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-xs font-bold text-slate-900">
                          Cas {i + 1} · {caseLabel(a.m.id, r.item)}
                        </div>
                        <span className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full shrink-0 ${st.cls}`}>{st.label}</span>
                      </div>
                      {r.res && (
                        <ul className="mt-2 space-y-1.5">
                          {r.res.lines.map((l, k) => (
                            <li key={k} className="text-xs leading-snug">
                              <span className={`font-bold ${l.ok ? 'text-emerald-700' : 'text-rose-700'}`}>
                                {l.ok ? '✓' : '✗'} {l.q} :
                              </span>{' '}
                              <span className="text-slate-800">{l.given}</span>
                              {!l.ok && <div className="pl-4 text-emerald-800">Attendu : {l.expected}</div>}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            </details>
          ))}
        </div>

        <div className="mt-5 pt-4 border-t border-slate-200">
          {confirmPartial ? (
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3.5">
              <p className="text-sm font-semibold text-amber-900">
                Vous n'avez pas terminé le test ({g.done}/{g.total} cas) : les cas non traités compteront zéro. Envoyer quand même ?
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  onClick={() => handleSend(true)}
                  className="px-4 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm"
                >
                  Oui, envoyer
                </button>
                <button
                  onClick={() => setConfirmPartial(false)}
                  className="px-4 py-2 rounded-lg bg-white border border-slate-300 text-slate-700 font-semibold text-sm"
                >
                  Non, je continue
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => handleSend(false)}
                disabled={sendStatus === 'sending'}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white font-extrabold text-sm shadow transition"
              >
                <Upload className="w-4 h-4" />
                {sendStatus === 'sending' ? 'Envoi en cours…' : sentAt ? 'Renvoyer mon bilan' : 'Envoyer mon bilan au formateur'}
              </button>
              <button
                onClick={() => copyBilan(false)}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 font-bold text-sm transition"
              >
                <Copy className="w-4 h-4" /> Copier mon bilan
              </button>
            </div>
          )}
          {sentAt && sendStatus !== 'error' && (
            <p className="mt-2 text-xs font-semibold text-emerald-700">✓ Bilan envoyé le {sentAt}.</p>
          )}
          {sendStatus === 'error' && (
            <p className="mt-2 text-xs font-semibold text-rose-700">
              L'envoi n'a pas abouti. Vérifiez la connexion et réessayez, ou copiez votre bilan pour l'envoyer par message.
            </p>
          )}
          <p className="mt-2 text-[11px] text-slate-500">
            Seuls votre prénom (ou pseudo) et vos résultats sont transmis à OSD Formation, pour le suivi et l'archivage de la formation.
          </p>
          {bilanText && (
            <textarea
              readOnly
              rows={8}
              value={bilanText}
              onFocus={(e) => e.target.select()}
              className="mt-3 w-full p-3 rounded-xl bg-slate-50 text-slate-800 font-mono text-xs border border-slate-300"
            />
          )}
        </div>
      </div>
    );
  };

  // ==========================================================================
  // RENDU DU TABLEAU DE BORD D'ACCUEIL ("QG DU CSE")
  // ==========================================================================
  const renderHub = () => {
    const enabledList = modulesMeta.filter((m) => gameData.settings.enabledModules[m.id]);
    const testComplete = TRAINEE && computeGrade(enabledList).complete;

    return (
      <div className="max-w-6xl mx-auto px-4 py-6 sm:py-8">
        {/* Bannière héro QG du CSE */}
        <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-3xl p-6 sm:p-8 mb-8 shadow-xl border border-slate-700">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-bold uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4" /> QG du CSE • Formation Santé, Sécurité & Conditions de Travail
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
                {gameData.settings.academyName}
              </h1>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Entraînez votre regard d'élu du CSE sur le terrain : identifiez les dangers et risques cachés, priorisez les EPC, pilotez les indicateurs proactifs & QVT, tranchez les enquêtes AT/Trajet et élevez la culture sécurité sur la Courbe de Bradley.
              </p>
            </div>

            {/* Carte Score & Grade */}
            <div className="bg-slate-950/60 backdrop-blur rounded-2xl p-5 border border-slate-700/80 min-w-[260px] shrink-0">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase font-bold text-slate-400">Grade actuel</span>
                <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${badge.bg} ${badge.color}`}>
                  Niveau {badge.level}/4
                </span>
              </div>
              <div className="flex items-center gap-2.5 mb-3">
                <Award className={`w-7 h-7 ${badge.color} shrink-0`} />
                <div className="font-extrabold text-base text-white">{badge.title}</div>
              </div>
              <div className="flex items-baseline justify-between text-xs text-slate-300 mb-1.5">
                <span>
                  Score : <strong className="text-white text-base">{score} pts</strong>
                </span>
                <span>Diplôme : {gameData.settings.targetDiplomaScore} pts</span>
              </div>
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-amber-400 to-emerald-400 transition-all duration-500"
                  style={{ width: `${Math.min(100, Math.round((score / gameData.settings.targetDiplomaScore) * 100))}%` }}
                />
              </div>
              <div className="text-[11px] text-slate-400 flex justify-between">
                <span>Cas résolus : {totalCompletedEnabled} / {totalEnabledQuestions}</span>
                <span>{globalProgressPct}% du parcours</span>
              </div>
            </div>
          </div>

          {/* Barre d'actions rapides : Mode Architecte & Remise à zéro */}
          <div className="mt-6 pt-5 border-t border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
              <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700">
                {gameData.settings.learningMode ? '🎓 Mode Apprentissage (indices actifs)' : '📝 Mode Examen CSE'}
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-slate-700">
                {enabledList.length} atelier(s) actif(s)
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {!confirmReset ? (
                <button
                  onClick={() => setConfirmReset(true)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Réinitialiser le score
                </button>
              ) : (
                <div className="inline-flex items-center gap-2 bg-rose-950/90 border border-rose-500/50 px-3 py-1.5 rounded-xl">
                  <span className="text-xs text-rose-200 font-semibold">Remettre le score à 0 ?</span>
                  <button
                    onClick={() => {
                      setScore(0);
                      setStreak(0);
                      setCompletedCases({ mod1: [], mod2: [], mod3: [], mod4: [], mod5: [] });
                      setCaseScores({});
                      setCaseResults({});
                      setSentAt('');
                      setSendStatus('idle');
                      setConfirmPartial(false);
                      setBilanText('');
                      setConfirmReset(false);
                      showToast(TRAINEE ? "Progression remise à zéro." : "Progression remise à zéro pour une nouvelle équipe d'élus !", "success");
                    }}
                    className="px-2.5 py-1 rounded bg-rose-600 text-white text-xs font-bold"
                  >
                    Oui
                  </button>
                  <button
                    onClick={() => setConfirmReset(false)}
                    className="px-2 py-1 rounded bg-slate-700 text-slate-200 text-xs"
                  >
                    Annuler
                  </button>
                </div>
              )}

              {!TRAINEE && (
              <button
                onClick={() => setActiveView('architect')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition"
              >
                <Wrench className="w-4 h-4" /> Mode Architecte (Éditeur & Réglages)
              </button>
              )}
            </div>
          </div>
        </div>

        {/* Diplôme débloqué si objectif atteint */}
        {score >= gameData.settings.targetDiplomaScore && (
          <div className="mb-8 p-5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="p-3 rounded-2xl bg-white/15">
                <Sparkles className="w-8 h-8 text-amber-300" />
              </div>
              <div>
                <div className="text-xs font-extrabold uppercase tracking-wider text-emerald-200">
                  Certification Académie atteinte !
                </div>
                <h2 className="text-lg sm:text-xl font-extrabold">
                  Félicitations ! Vous avez validé le grade d'Expert Référent SSCT du CSE.
                </h2>
              </div>
            </div>
            <span className="px-4 py-2 rounded-xl bg-white text-emerald-900 font-extrabold text-sm shrink-0">
              🏆 {score} pts
            </span>
          </div>
        )}

        {/* Test terminé : le bilan passe en tête de page */}
        {testComplete && renderBilan(enabledList)}

        {/* Grille des 5 Ateliers Terrain */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-slate-700" /> Choisissez votre Atelier Terrain
          </h2>
          <span className="text-xs font-semibold text-slate-500">Accès libre & modulaire</span>
        </div>

        {enabledList.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <p className="text-slate-600 font-medium mb-4">
              Aucun module n'est actuellement activé pour cette session.
            </p>
            {!TRAINEE && (
            <button
              onClick={() => setActiveView('architect')}
              className="px-5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-sm"
            >
              Ouvrir le Mode Architecte pour activer des modules
            </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {enabledList.map((mod) => {
              const IconComp = mod.icon;
              const doneCount = completedCases[mod.id].length;
              const totalCount = mod.itemsCount;
              const isAllDone = doneCount >= totalCount && totalCount > 0;

              return (
                <div
                  key={mod.id}
                  onClick={() => startModule(mod.id)}
                  className={`group cursor-pointer bg-white rounded-2xl border-2 border-slate-200 ${mod.cardBorder} p-6 shadow-sm hover:shadow-md transition-all flex flex-col justify-between`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-12 h-12 rounded-2xl ${mod.iconBg} flex items-center justify-center shadow-sm`}>
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className={`text-xs font-extrabold px-2.5 py-1 rounded-full border ${mod.badgeBg}`}>
                        {mod.num}
                      </span>
                    </div>

                    <h3 className="text-base sm:text-lg font-extrabold text-slate-900 group-hover:text-slate-700 transition mb-1.5">
                      {mod.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-500 leading-relaxed mb-5">
                      {mod.subtitle}
                    </p>
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-xs font-bold text-slate-600 mb-1.5">
                      <span>Progression : {doneCount} / {totalCount} cas</span>
                      {isAllDone && <span className="text-emerald-600">✓ Complété</span>}
                    </div>
                    <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden mb-4">
                      <div
                        className="h-full bg-emerald-500 transition-all"
                        style={{ width: `${totalCount > 0 ? Math.min(100, Math.round((doneCount / totalCount) * 100)) : 0}%` }}
                      />
                    </div>
                    <div className="w-full py-2.5 rounded-xl bg-slate-900 group-hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition">
                      <span>{doneCount > 0 ? 'Rejouer / Continuer' : 'Lancer l’atelier'}</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Carte d'accès direct au Mode Architecte dans la grille */}
            {!TRAINEE && (
            <div
              onClick={() => setActiveView('architect')}
              className="cursor-pointer bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl border-2 border-dashed border-amber-300 hover:border-amber-500 p-6 shadow-sm transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-2xl bg-amber-500 text-slate-950 flex items-center justify-center shadow-sm">
                    <Edit3 className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-amber-200/80 text-amber-950">
                    Espace Créateur
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mb-1.5">
                  Atelier de l’Architecte
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-5">
                  Personnalisez votre jeu : ajoutez vos propres cas d’entreprise, activez ou masquez des ateliers, basculez en mode examen et sauvegardez votre pack JSON.
                </p>
              </div>
              <div className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 transition">
                <Wrench className="w-4 h-4" /> Configurer & Créer des cas
              </div>
            </div>
            )}
          </div>
        )}

        {TRAINEE && !testComplete && renderBilan(enabledList)}
      </div>
    );
  };

  // ==========================================================================
  // RENDU GLOBAL & NAVIGATION (SANS ROUTER EXTERNE)
  // ==========================================================================
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col">
      {/* Barre supérieure persistante */}
      <header className="bg-slate-950 text-white border-b border-slate-800 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between gap-3">
          <button
            onClick={() => setActiveView('hub')}
            className="flex items-center gap-2.5 text-left hover:opacity-90 transition"
          >
            <div className="w-8 h-8 rounded-lg bg-amber-500 text-slate-950 flex items-center justify-center font-black">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs sm:text-sm font-extrabold leading-tight truncate max-w-[180px] sm:max-w-xs">
                {gameData.settings.academyName}
              </div>
              <div className="text-[10px] text-slate-400 hidden sm:block">
                Simulateur pédagogique CSE • Santé, Sécurité & Conditions de Travail
              </div>
            </div>
          </button>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-xs font-extrabold text-amber-400">
              {score} pts
            </div>
            {!TRAINEE && (
            <button
              onClick={() => setActiveView(activeView === 'architect' ? 'hub' : 'architect')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                activeView === 'architect'
                  ? 'bg-emerald-500 text-slate-950'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
              }`}
            >
              <Wrench className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {activeView === 'architect' ? 'Quitter l’Architecte' : 'Mode Architecte'}
              </span>
            </button>
            )}
          </div>
        </div>
      </header>

      {/* Notification Toast non bloquante */}
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 max-w-sm animate-bounce">
          <div
            className={`px-4 py-3 rounded-xl shadow-xl border text-xs sm:text-sm font-bold flex items-center gap-2.5 ${
              toast.type === 'error'
                ? 'bg-rose-950 text-rose-100 border-rose-500'
                : 'bg-slate-900 text-emerald-300 border-emerald-500/50'
            }`}
          >
            {toast.type === 'error' ? (
              <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            )}
            <span>{toast.message}</span>
          </div>
        </div>
      )}

      {/* Contenu principal selon la vue active */}
      <main className="flex-1">
        {(() => {
          switch (activeView) {
            case 'mod1':
              return renderMod1();
            case 'mod2':
              return renderMod2();
            case 'mod3':
              return renderMod3();
            case 'mod4':
              return renderMod4();
            case 'mod5':
              return renderMod5();
            case 'architect':
              if (TRAINEE) return renderHub();
              return (
                <ArchitectWorkshop
                  gameData={gameData}
                  setGameData={setGameData}
                  showToast={showToast}
                  modulesMeta={modulesMeta}
                  totalEnabledQuestions={totalEnabledQuestions}
                  setActiveView={setActiveView}
                />
              );
            case 'hub':
            default:
              return renderHub();
          }
        })()}
      </main>

      {/* Pied de page synthétique */}
      <footer className="bg-white border-t border-slate-200 py-4 mt-10">
        <div className="max-w-6xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            <strong>Mission CSE : L'Académie SSCT</strong> — Référentiels Code du travail (L.4121-1 et s., L.2312-8) & Code de la Sécurité Sociale (L.411-1, L.411-2).
          </span>
          {TRAINEE ? (
            <span>OSD Formation · Version stagiaire</span>
          ) : (
          <button
            onClick={() => setActiveView('architect')}
            className="text-slate-700 font-bold hover:underline"
          >
            Personnaliser la session dans l’Atelier de l’Architecte →
          </button>
          )}
        </div>
      </footer>
    </div>
  );
}