import type { Chapter } from '../types/curriculum';

export const ORTHOGRAPHE_PART_2: Chapter[] = [
  // =========================================================================
  // CHAPITRE 42 : Le genre et le nombre des noms
  // =========================================================================
  {
    id: 42,
    themeId: 'orthographe',
    subsection: 'Le nombre et le genre du nom',
    title: 'Le genre et le nombre des noms',
    pageRef: 106,
    summary: 'Combiner les accords en genre (masculin/féminin) et en nombre (singulier/pluriel) dans le groupe nominal.',
    badge: {
      id: 'badge-ch-42',
      name: 'Maître du Genre et du Nombre',
      motto: 'Je vérifie toujours le genre ET le nombre de chaque nom.',
      icon: 'award',
    },
    lesson: {
      intro:
        'Dans un texte, il faut vérifier en même temps le genre (masculin ou féminin) ET le nombre (singulier ou pluriel) des noms et de leurs déterminants.',
      rules: [
        {
          title: 'D’abord le genre, puis le nombre',
          content:
            'Pour mettre un nom au féminin pluriel, on forme d’abord le féminin, puis on ajoute la marque du pluriel (-s) : un ami → une amie → des amies ; un médiateur → une médiatrice → des médiatrices.',
        },
        {
          title: 'Accorder le déterminant avec le nom',
          content:
            'Le déterminant porte souvent l’indice du genre et du nombre : un/une/des, ce/cet/cette/ces, mon/ma/mes.',
        },
      ],
      examples: [
        {
          sentence: 'Les nouvelles écolières et les anciens élèves partagent leurs jeux.',
          highlight: 'écolières / élèves / jeux',
          note: 'Féminin pluriel (-ières), masculin pluriel (-s) et pluriel en -x (-eux).',
        },
      ],
      tip: 'Si tu dois écrire un nom au féminin pluriel, passe d’abord par le féminin singulier dans ta tête, puis ajoute -s !',
      civicNote:
        '« Tous les élèves, filles et garçons, méritent respect et bienveillance » : l’accord juste inclut tout le monde !',
    },
    exercises: [
      {
        id: 'ch42-ex1',
        type: 'fill-blank',
        title: 'Mettre au féminin pluriel',
        instruction: 'Transforme chaque nom masculin singulier au féminin pluriel.',
        items: [
          {
            before: 'un voisin → Mes ',
            after: ' m’ont invité à déjeuner avec elles.',
            answer: 'voisines',
            choices: ['voisin', 'voisine', 'voisines'],
            explanation: 'Féminin « voisine » + pluriel « -s » → « voisines ».',
          },
          {
            before: 'un délégué → Les ',
            after: ' de classe présentent le projet anti-harcèlement.',
            answer: 'déléguées',
            choices: ['délégués', 'déléguée', 'déléguées'],
            explanation: 'Féminin « déléguée » + pluriel « -s » → « déléguées ».',
          },
          {
            before: 'un animateur → Les ',
            after: ' veillent au calme dans la cour.',
            answer: 'animatrices',
            choices: ['animateurs', 'animatrice', 'animatrices'],
            explanation: 'Féminin « animatrice » + pluriel « -s » → « animatrices ».',
          },
        ],
      },
      {
        id: 'ch42-ex2',
        type: 'classify',
        title: 'Identifier le genre et le nombre',
        instruction: 'Classe chaque groupe nominal selon son genre et son nombre.',
        categories: ['Féminin singulier', 'Masculin pluriel', 'Féminin pluriel'],
        items: [
          {
            text: 'la bienveillance',
            categoryIndex: 0,
            explanation: '« la » indique le féminin singulier.',
          },
          {
            text: 'des médiateurs',
            categoryIndex: 1,
            explanation: '« médiateur » est masculin ; « des » + -s = pluriel.',
          },
          {
            text: 'ces amies',
            categoryIndex: 2,
            explanation: '« amie » est féminin ; « ces » + -s = pluriel.',
          },
          {
            text: 'des journaux',
            categoryIndex: 1,
            explanation: '« un journal » (masculin) au pluriel.',
          },
        ],
      },
      {
        id: 'ch42-ex3',
        type: 'choice',
        title: 'Repérer la bonne chaîne d’accord',
        instruction: 'Choisis le groupe nominal parfaitement accordé.',
        items: [
          {
            prompt: 'Quel groupe nominal est au féminin pluriel ?',
            options: ['des gardiens attentifs', 'des gardiennes attentives', 'une gardienne attentive'],
            correctIndex: 1,
            explanation: '« gardiennes » (-es) est au féminin pluriel.',
          },
          {
            prompt: 'Complète : « Plusieurs ___ ont aidé le nouvel élève. »',
            options: ['copine', 'copines', 'copain'],
            correctIndex: 1,
            explanation: '« Plusieurs » impose le pluriel → « copines ».',
          },
          {
            prompt: 'Quel est le genre et le nombre de « cette directrice » ?',
            options: ['Masculin singulier', 'Féminin singulier', 'Féminin pluriel'],
            correctIndex: 1,
            explanation: '« cette » et « directrice » sont au féminin singulier.',
          },
        ],
      },
      {
        id: 'ch42-ex4',
        type: 'word-click',
        title: 'Repérer les noms au féminin pluriel',
        instruction: 'Clique sur le nom au féminin pluriel dans chaque phrase.',
        items: [
          {
            sentence: 'Nos amies préparent des affiches colorées.',
            targetWords: ['amies', 'affiches'],
            explanation: '« amies » et « affiches » sont deux noms au féminin pluriel.',
          },
          {
            sentence: 'Ces paroles gentilles font beaucoup de bien.',
            targetWords: ['paroles'],
            explanation: '« paroles » est un nom féminin pluriel.',
          },
          {
            sentence: 'Les surveillantes rassurent le petit garçon.',
            targetWords: ['surveillantes'],
            explanation: '« surveillantes » est au féminin pluriel.',
          },
        ],
      },
      {
        id: 'ch42-ex5',
        type: 'match',
        title: 'Relier les 4 formes d’un même nom',
        instruction: 'Associe chaque étiquette à la bonne forme du nom « ami » ou « écolier ».',
        leftTitle: 'Genre et nombre',
        rightTitle: 'Groupe nominal',
        pairs: [
          {
            left: 'Masculin singulier',
            right: 'un écolier',
            explanation: 'Singulier masculin.',
          },
          {
            left: 'Féminin singulier',
            right: 'une écolière',
            explanation: 'Féminin en -ière.',
          },
          {
            left: 'Masculin pluriel',
            right: 'des écoliers',
            explanation: 'Masculin + s.',
          },
          {
            left: 'Féminin pluriel',
            right: 'des écolières',
            explanation: 'Féminin + s.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 43 : L'accord du verbe avec le sujet (1)
  // =========================================================================
  {
    id: 43,
    themeId: 'orthographe',
    subsection: 'L’accord du verbe',
    title: 'L’accord du verbe avec le sujet (1)',
    pageRef: 108,
    summary: 'Accorder correctement le verbe avec un sujet simple (nom, groupe nominal ou pronom) et ne pas confondre -s et -nt.',
    badge: {
      id: 'badge-ch-43',
      name: 'Bouclier des Accords (1)',
      motto: 'Je vérifie toujours le sujet avant d’accorder mon verbe.',
      icon: 'shield',
    },
    lesson: {
      intro:
        'Le verbe s’accorde TOUJOURS en personne et en nombre avec son sujet. C’est l’une des règles les plus importantes de l’orthographe en CM1 !',
      rules: [
        {
          title: 'Sujet singulier → verbe au singulier',
          content:
            '« Le camarade aide son voisin. » (il aide). « La classe discute du respect. » (elle discute). Attention : « tout le monde » et « chacun » sont au SINGULIER !',
        },
        {
          title: 'Sujet pluriel → verbe au pluriel',
          content:
            '« Les camarades aident leur voisin. » (ils aident → -nt, JAMAIS -s !). Deux sujets reliés par « et » forment un pluriel : « Lina et Tom écoutent. »',
        },
      ],
      examples: [
        {
          sentence: 'Tout le monde respecte la charte, et les élèves protègent les plus jeunes.',
          highlight: 'Tout le monde respecte / les élèves protègent',
          note: '« Tout le monde » = singulier (-e) ; « les élèves » = pluriel (-ent) !',
        },
      ],
      tip: 'Remplace le groupe sujet par « il/elle » ou « ils/elles » dans ta tête pour être sûr de la terminaison du verbe !',
      civicNote:
        '« Tout le monde agit » (singulier) et « Tous les élèves agissent » (pluriel) : deux manières justes d’exprimer la même solidarité !',
    },
    exercises: [
      {
        id: 'ch43-ex1',
        type: 'fill-blank',
        title: 'Accorder le verbe avec son sujet',
        instruction: 'Choisis la forme verbale correctement accordée.',
        items: [
          {
            before: 'Les élèves de CM1 ',
            after: ' les moqueries.',
            answer: 'refusent',
            choices: ['refuse', 'refuses', 'refusent'],
            explanation: 'Sujet « Les élèves » (= ils) → « refusent ».',
          },
          {
            before: 'Tout le monde ',
            after: ' le droit d’être respecté.',
            answer: 'a',
            choices: ['a', 'ont'],
            explanation: 'Piège classique ! « Tout le monde » est toujours singulier (= il) → « a ».',
          },
          {
            before: 'Nora et Samy ',
            after: ' un jeu pour inclure le nouvel élève.',
            answer: 'inventent',
            choices: ['invente', 'inventent'],
            explanation: 'Deux sujets réunis par « et » (= ils) → pluriel « inventent ».',
          },
        ],
      },
      {
        id: 'ch43-ex2',
        type: 'choice',
        title: 'Piège : -s (nom) ou -ent (verbe) ?',
        instruction: 'Sélectionne la phrase sans aucune faute d’accord.',
        items: [
          {
            prompt: 'Quelle phrase est correctement écrite ?',
            options: [
              'Les amis consoles leur voisin.',
              'Les amis consolent leur voisin.',
              'Les amis console leur voisin.',
            ],
            correctIndex: 1,
            explanation: 'Le pluriel d’un verbe à la 3e personne est -ent, jamais -s !',
          },
          {
            prompt: 'Quelle phrase est correctement écrite ?',
            options: [
              'Chacun peuvent parler à un adulte.',
              'Chacun peut parler à un adulte.',
              'Chacun peux parler à un adulte.',
            ],
            correctIndex: 1,
            explanation: '« Chacun » est singulier (= il) → « peut ».',
          },
          {
            prompt: 'Quelle phrase est correctement écrite ?',
            options: [
              'La classe prépare une affiche.',
              'La classe préparent une affiche.',
              'La classe prépares une affiche.',
            ],
            correctIndex: 0,
            explanation: '« La classe » est singulier (= elle) → « prépare ».',
          },
        ],
      },
      {
        id: 'ch43-ex3',
        type: 'classify',
        title: 'Sujet singulier ou sujet pluriel ?',
        instruction: 'Classe chaque sujet selon qu’il commande un verbe au singulier ou au pluriel.',
        categories: ['Verbe au singulier', 'Verbe au pluriel'],
        items: [
          {
            text: 'Tout le monde',
            categoryIndex: 0,
            explanation: '« Tout le monde » = il (singulier).',
          },
          {
            text: 'Léo et Maïa',
            categoryIndex: 1,
            explanation: 'Deux personnes = ils (pluriel).',
          },
          {
            text: 'Le groupe de CM1',
            categoryIndex: 0,
            explanation: 'Le nom noyau est « groupe » (singulier).',
          },
          {
            text: 'Les délégués de l’école',
            categoryIndex: 1,
            explanation: 'Le nom noyau est « délégués » (pluriel).',
          },
        ],
      },
      {
        id: 'ch43-ex4',
        type: 'word-click',
        title: 'Repérer le sujet qui commande le verbe',
        instruction: 'Clique sur le nom noyau du sujet qui commande l’accord du verbe.',
        items: [
          {
            sentence: 'Les enfants écoutent attentivement le médiateur.',
            targetWords: ['enfants'],
            explanation: '« enfants » (pluriel) commande « écoutent ».',
          },
          {
            sentence: 'Chacun respecte le règlement.',
            targetWords: ['Chacun'],
            explanation: '« Chacun » (singulier) commande « respecte ».',
          },
          {
            sentence: 'Nos camarades défendent toujours la vérité.',
            targetWords: ['camarades'],
            explanation: '« camarades » (pluriel) commande « défendent ».',
          },
        ],
      },
      {
        id: 'ch43-ex5',
        type: 'match',
        title: 'Relier le sujet au verbe bien accordé',
        instruction: 'Associe chaque sujet à sa suite correctement accordée.',
        leftTitle: 'Sujet',
        rightTitle: 'Suite accordée',
        pairs: [
          {
            left: 'Tout le monde',
            right: 'soutient l’élève isolé.',
            explanation: 'Singulier → soutient.',
          },
          {
            left: 'Tous les élèves',
            right: 'soutiennent l’élève isolé.',
            explanation: 'Pluriel → soutiennent.',
          },
          {
            left: 'Ma voisine et moi',
            right: 'soutenons l’élève isolé.',
            explanation: 'Nous → soutenons.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 44 : L'accord du verbe avec le sujet (2)
  // =========================================================================
  {
    id: 44,
    themeId: 'orthographe',
    subsection: 'L’accord du verbe',
    title: 'L’accord du verbe avec le sujet (2)',
    pageRef: 110,
    summary: 'Accorder le verbe dans les cas délicats : sujet inversé, sujet avec complément du nom, pronom écran (les, leur, nous) et plusieurs verbes pour un même sujet.',
    badge: {
      id: 'badge-ch-44',
      name: 'Bouclier des Accords (2)',
      motto: 'Même face aux pièges d’accord, je trouve toujours le vrai sujet !',
      icon: 'shield',
    },
    lesson: {
      intro:
        'Parfois, un mot placé juste devant le verbe essaie de nous tromper ! Il faut garder son calme et chercher le VRAI sujet.',
      rules: [
        {
          title: 'Piège n°1 : le pronom écran (le, la, les, nous, vous)',
          content:
            'Dans « La maîtresse les rassure », « les » est un pronom complément ! Qui est-ce qui rassure ? « La maîtresse » (singulier) → « rassure » (sans -nt !).',
        },
        {
          title: 'Piège n°2 : le complément du nom dans le sujet',
          content:
            'Dans « Le chef des harceleurs recule », le nom noyau du sujet est « Le chef » (singulier), pas « harceleurs » → « recule » !',
        },
        {
          title: 'Piège n°3 : le sujet inversé ou éloigné',
          content:
            'Dans « Dans la cour retentissent des rires joyeux », le sujet est après le verbe (« des rires joyeux » = pluriel) → « retentissent ».',
        },
      ],
      examples: [
        {
          sentence: 'L’amie des enfants les écoute, sourit et propose son aide.',
          highlight: 'L’amie ... écoute / sourit / propose',
          note: 'Les trois verbes s’accordent au singulier avec « L’amie » (malgré « des enfants » et « les ») !',
        },
      ],
      tip: 'Pose toujours la question « Qui est-ce qui + verbe ? » et ne te laisse jamais distraire par le mot collé juste devant le verbe !',
      civicNote:
        'Ne pas se laisser tromper par les apparences, c’est utile en orthographe comme face aux rumeurs dans la cour !',
    },
    exercises: [
      {
        id: 'ch44-ex1',
        type: 'fill-blank',
        title: 'Déjouer les 3 pièges de l’accord sujet-verbe',
        instruction: 'Trouve le vrai sujet et choisis le verbe bien accordé.',
        items: [
          {
            before: 'Le directeur les ',
            after: ' avec bienveillance.',
            answer: 'écoute',
            choices: ['écoute', 'écoutent'],
            explanation: 'C’est « Le directeur » (singulier) qui écoute (pas « les ») → « écoute ».',
          },
          {
            before: 'La maîtresse des élèves de CM1 ',
            after: ' un atelier sur l’empathie.',
            answer: 'anime',
            choices: ['anime', 'animent'],
            explanation: 'Le noyau du sujet est « La maîtresse » (singulier) → « anime ».',
          },
          {
            before: 'Sur le mur de l’école ',
            after: ' nos affiches contre le harcèlement.',
            answer: 'brillent',
            choices: ['brille', 'brillent'],
            explanation: 'Sujet inversé pluriel « nos affiches » → « brillent ».',
          },
        ],
      },
      {
        id: 'ch44-ex2',
        type: 'choice',
        title: 'Repérer la phrase sans erreur d’accord',
        instruction: 'Lis attentivement et choisis la phrase correctement accordée.',
        items: [
          {
            prompt: 'Avec un pronom écran :',
            options: [
              'Ton amie nous appellent pour jouer.',
              'Ton amie nous appelle pour jouer.',
              'Ton amie nous appelons pour jouer.',
            ],
            correctIndex: 1,
            explanation: 'C’est « Ton amie » (singulier) qui appelle → « appelle ».',
          },
          {
            prompt: 'Avec un sujet commun à deux verbes :',
            options: [
              'Les délégués arrivent et calme la dispute.',
              'Les délégués arrivent et calment la dispute.',
              'Les délégués arrive et calment la dispute.',
            ],
            correctIndex: 1,
            explanation: 'Les deux verbes s’accordent avec « Les délégués » → arrivent et calment.',
          },
          {
            prompt: 'Avec un complément du nom dans le sujet :',
            options: [
              'Les parents de Léo remercient la classe.',
              'Les parents de Léo remercie la classe.',
            ],
            correctIndex: 0,
            explanation: 'Le noyau du sujet est « Les parents » (pluriel) → « remercient ».',
          },
        ],
      },
      {
        id: 'ch44-ex3',
        type: 'word-click',
        title: 'Identifier le vrai noyau du sujet',
        instruction: 'Clique sur le mot chef (noyau) du sujet qui décide de l’accord du verbe.',
        items: [
          {
            sentence: 'La sœur de mes voisins protège les plus petits.',
            targetWords: ['sœur'],
            explanation: '« sœur » est singulier → « protège ».',
          },
          {
            sentence: 'Clara les invite toujours à sa table.',
            targetWords: ['Clara'],
            explanation: '« Clara » est le vrai sujet (singulier) → « invite ».',
          },
          {
            sentence: 'Dans le couloir avancent deux camarades.',
            targetWords: ['camarades'],
            explanation: 'Sujet inversé pluriel « camarades » → « avancent ».',
          },
        ],
      },
      {
        id: 'ch44-ex4',
        type: 'classify',
        title: 'L’accord est-il juste ?',
        instruction: 'Examine chaque phrase piège et vérifie son accord.',
        categories: ['Accord juste', 'Piège non évité (erreur)'],
        items: [
          {
            text: 'L’adulte les écoutent calmement.',
            categoryIndex: 1,
            explanation: 'Piège du « les » ! Sujet = « L’adulte » → « écoute ».',
          },
          {
            text: 'Le groupe de délégués propose une idée.',
            categoryIndex: 0,
            explanation: 'Exact ! Noyau = « Le groupe » (singulier) → « propose ».',
          },
          {
            text: 'Dans la classe règnent le calme et le respect.',
            categoryIndex: 0,
            explanation: 'Exact ! Sujet inversé double (« le calme et le respect ») → pluriel « règnent ».',
          },
          {
            text: 'Les amis de Tom le rassure.',
            categoryIndex: 1,
            explanation: 'Piège du « le » ! Sujet = « Les amis » (pluriel) → « rassurent ».',
          },
        ],
      },
      {
        id: 'ch44-ex5',
        type: 'match',
        title: 'Relier chaque sujet piège au bon verbe',
        instruction: 'Associe chaque début de phrase au verbe bien accordé.',
        leftTitle: 'Sujet (attention aux pièges !)',
        rightTitle: 'Verbe accordé',
        pairs: [
          {
            left: 'La directrice les',
            right: 'félicite pour leur entraide.',
            explanation: 'Sujet singulier « La directrice ».',
          },
          {
            left: 'Les camarades de Julie la',
            right: 'défendent avec courage.',
            explanation: 'Sujet pluriel « Les camarades ».',
          },
          {
            left: 'L’ensemble des élèves',
            right: 'signe la charte de la cour.',
            explanation: 'Noyau singulier « L’ensemble ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 45 : Le singulier et le pluriel des adjectifs
  // =========================================================================
  {
    id: 45,
    themeId: 'orthographe',
    subsection: 'L’accord de l’adjectif et la formation de l’adverbe',
    title: 'Le singulier et le pluriel des adjectifs',
    pageRef: 112,
    summary: 'Former le pluriel des adjectifs (+s, invariables en -s/-x, -eau → -eaux, -al → -aux).',
    badge: {
      id: 'badge-ch-45',
      name: 'Accordeur d’Adjectifs (1)',
      motto: 'J’accorde chaque adjectif au pluriel sans oublier -x et -aux.',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Comme le nom, l’adjectif qualificatif change au pluriel selon sa terminaison au singulier.',
      rules: [
        {
          title: 'Règle générale : on ajoute -s',
          content: 'un élève attentif → des élèves attentifs ; une parole douce → des paroles douces.',
        },
        {
          title: 'Les adjectifs en -s ou -x',
          content:
            'Ils ne changent PAS au masculin pluriel : un geste généreux → des gestes généreux ; un enfant heureux → des enfants heureux.',
        },
        {
          title: 'Les adjectifs en -eau et en -al',
          content:
            '-eau → -eaux (nouveau → nouveaux, beau → beaux). -al → -aux (loyal → loyaux, amical → amicaux, égal → égaux). Exception célèbre : banal → banals.',
        },
      ],
      examples: [
        {
          sentence: 'Les nouveaux élèves apprécient ces gestes amicaux et généreux.',
          highlight: 'nouveaux / amicaux / généreux',
          note: '-eau → -eaux ; -al → -aux ; -x reste invariable !',
        },
      ],
      tip: 'Attention : un adjectif féminin en -ale fait simplement -ales au pluriel (une parole amicale → des paroles amicales) ! Le -aux est uniquement pour le masculin !',
      civicNote:
        'Des mots « loyaux », « amicaux » et « généreux » rendent l’école accueillante pour tous les « nouveaux » élèves.',
    },
    exercises: [
      {
        id: 'ch45-ex1',
        type: 'fill-blank',
        title: 'Accorder les adjectifs au pluriel',
        instruction: 'Écris ou choisis le pluriel exact de l’adjectif.',
        items: [
          {
            before: '(amical) Ils échangent des sourires ',
            after: '.',
            answer: 'amicaux',
            choices: ['amicals', 'amicaux'],
            explanation: 'Masculin pluriel de « amical » → « amicaux ».',
          },
          {
            before: '(nouveau) Nous accueillons les ',
            after: ' camarades.',
            answer: 'nouveaux',
            choices: ['nouveaus', 'nouveaux'],
            explanation: 'Les adjectifs en -eau prennent -x → « nouveaux ».',
          },
          {
            before: '(courageux) Des témoins ',
            after: ' ont prévenu la directrice.',
            answer: 'courageux',
            choices: ['courageux', 'courageuxs'],
            explanation: 'Déjà terminé par -x → invariable au masculin pluriel : « courageux ».',
          },
        ],
      },
      {
        id: 'ch45-ex2',
        type: 'classify',
        title: 'Comment se forme le pluriel de l’adjectif ?',
        instruction: 'Classe chaque adjectif masculin selon sa règle au pluriel.',
        categories: ['Prend -s', 'Prend -x ou -aux', 'Ne change pas (-s / -x)'],
        items: [
          {
            text: 'loyal',
            categoryIndex: 1,
            explanation: 'loyal → loyaux.',
          },
          {
            text: 'solidaire',
            categoryIndex: 0,
            explanation: 'solidaire → solidaires.',
          },
          {
            text: 'respectueux',
            categoryIndex: 2,
            explanation: 'Déjà terminé par -x → respectueux.',
          },
          {
            text: 'beau',
            categoryIndex: 1,
            explanation: 'beau → beaux.',
          },
        ],
      },
      {
        id: 'ch45-ex3',
        type: 'choice',
        title: 'Masculin pluriel (-aux) ou Féminin pluriel (-ales) ?',
        instruction: 'Regarde bien le genre du nom avant de choisir !',
        items: [
          {
            prompt: '« Nous entretenons des relations ___ en classe. » (amical)',
            options: ['amicaux', 'amicales'],
            correctIndex: 1,
            explanation: '« relations » est féminin pluriel → « amicales ».',
          },
          {
            prompt: '« Tous les élèves sont ___ face aux règles. » (égal)',
            options: ['égaux', 'égales'],
            correctIndex: 0,
            explanation: '« Tous les élèves » (masculin pluriel) → « égaux ».',
          },
          {
            prompt: '« Ces ___ dessins décorent le couloir. » (beau)',
            options: ['beaus', 'beaux'],
            correctIndex: 1,
            explanation: '« beau » au masculin pluriel → « beaux ».',
          },
        ],
      },
      {
        id: 'ch45-ex4',
        type: 'word-click',
        title: 'Repérer les adjectifs au pluriel',
        instruction: 'Clique sur l’adjectif au pluriel dans chaque phrase.',
        items: [
          {
            sentence: 'Des enfants heureux jouent ensemble.',
            targetWords: ['heureux'],
            explanation: '« heureux » est au pluriel avec « enfants ».',
          },
          {
            sentence: 'Les nouveaux élèves trouvent vite des amis.',
            targetWords: ['nouveaux'],
            explanation: '« nouveaux » est l’adjectif au pluriel.',
          },
          {
            sentence: 'Ces gestes loyaux renforcent la confiance.',
            targetWords: ['loyaux'],
            explanation: '« loyaux » est le pluriel de « loyal ».',
          },
        ],
      },
      {
        id: 'ch45-ex5',
        type: 'match',
        title: 'Relier l’adjectif singulier à son pluriel',
        instruction: 'Associe chaque adjectif masculin singulier à son pluriel.',
        leftTitle: 'Singulier',
        rightTitle: 'Pluriel',
        pairs: [
          {
            left: 'un geste égal',
            right: 'des gestes égaux',
            explanation: '-al → -aux.',
          },
          {
            left: 'un beau message',
            right: 'de beaux messages',
            explanation: '-eau → -eaux.',
          },
          {
            left: 'un ami doux',
            right: 'des amis doux',
            explanation: '-x reste invariable.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 46 : Le féminin et le masculin des adjectifs
  // =========================================================================
  {
    id: 46,
    themeId: 'orthographe',
    subsection: 'L’accord de l’adjectif et la formation de l’adverbe',
    title: 'Le féminin et le masculin des adjectifs',
    pageRef: 114,
    summary: 'Former le féminin des adjectifs (+e, -eux/-euse, -if/-ive, -er/-ère, -el/-elle, -en/-enne, -et/-ette, -c/-che...).',
    badge: {
      id: 'badge-ch-46',
      name: 'Accordeur d’Adjectifs (2)',
      motto: 'Je maîtrise toutes les transformations d’adjectifs au féminin.',
      icon: 'heart',
    },
    lesson: {
      intro:
        'Pour accorder un adjectif avec un nom féminin, on ajoute souvent un -e, mais certaines finales se transforment !',
      rules: [
        {
          title: 'Les transformations très fréquentes',
          content:
            '-eux → -euse (courageux / courageuse, respectueux / respectueuse) ; -if → -ive (attentif / attentive, positif / positive) ; -er → -ère (fier / fière, sincère déjà en -e).',
        },
        {
          title: 'Les consonnes doublées au féminin',
          content:
            '-el → -elle (fraternel / fraternelle) ; -en → -enne (ancien / ancienne) ; -on → -onne (bon / bonne) ; gentil → gentille.',
        },
        {
          title: 'Quelques féminins particuliers à retenir',
          content:
            'doux → douce, nouveau → nouvelle, beau → belle, blanc → blanche, public → publique, long → longue.',
        },
      ],
      examples: [
        {
          sentence: 'Une classe attentive, courageuse et gentille protège la nouvelle élève.',
          highlight: 'attentive / courageuse / gentille / nouvelle',
          note: 'Quatre grandes règles du féminin des adjectifs réunies !',
        },
      ],
      tip: 'Quand un adjectif se termine déjà par un -e au masculin (calme, juste, fidèle, solidaire), il ne change PAS au féminin !',
      civicNote:
        'Être « attentif / attentive », « bienveillant / bienveillante » et « courageux / courageuse » : des qualités qui vont à tout le monde !',
    },
    exercises: [
      {
        id: 'ch46-ex1',
        type: 'fill-blank',
        title: 'Mettre l’adjectif au féminin',
        instruction: 'Accorde chaque adjectif au féminin singulier.',
        items: [
          {
            before: '(attentif) La maîtresse reste toujours ',
            after: ' aux élèves silencieux.',
            answer: 'attentive',
            choices: ['attentife', 'attentive'],
            explanation: 'Les adjectifs en -if font leur féminin en -ive → « attentive ».',
          },
          {
            before: '(respectueux) C’est une attitude très ',
            after: '.',
            answer: 'respectueuse',
            choices: ['respectueue', 'respectueuse'],
            explanation: 'Les adjectifs en -eux font leur féminin en -euse → « respectueuse ».',
          },
          {
            before: '(doux) Une parole ',
            after: ' calme la colère.',
            answer: 'douce',
            choices: ['douxe', 'douce'],
            explanation: 'Féminin particulier de « doux » → « douce ».',
          },
        ],
      },
      {
        id: 'ch46-ex2',
        type: 'match',
        title: 'Relier le masculin au féminin',
        instruction: 'Associe chaque adjectif masculin à sa forme féminine.',
        leftTitle: 'Masculin',
        rightTitle: 'Féminin',
        pairs: [
          {
            left: 'gentil',
            right: 'gentille',
            explanation: 'Double « l » + e.',
          },
          {
            left: 'nouveau',
            right: 'nouvelle',
            explanation: 'Nouveau → nouvelle.',
          },
          {
            left: 'positif',
            right: 'positive',
            explanation: '-if → -ive.',
          },
          {
            left: 'fier',
            right: 'fière',
            explanation: '-er → -ère.',
          },
        ],
      },
      {
        id: 'ch46-ex3',
        type: 'classify',
        title: 'Féminin régulier (+e) ou transformation ?',
        instruction: 'Classe chaque adjectif selon sa formation au féminin.',
        categories: ['Simple +e (ou identique)', 'Change de finale (-ive, -euse, -elle...)'],
        items: [
          {
            text: 'bienveillant → bienveillante',
            categoryIndex: 0,
            explanation: 'On ajoute simplement un « e ».',
          },
          {
            text: 'courageux → courageuse',
            categoryIndex: 1,
            explanation: 'La finale -eux devient -euse.',
          },
          {
            text: 'solidaire → solidaire',
            categoryIndex: 0,
            explanation: 'Déjà terminé par « e », il ne change pas.',
          },
          {
            text: 'fraternel → fraternelle',
            categoryIndex: 1,
            explanation: 'La finale -el devient -elle.',
          },
        ],
      },
      {
        id: 'ch46-ex4',
        type: 'choice',
        title: 'Choisir la bonne forme féminine',
        instruction: 'Complète chaque phrase avec l’adjectif correctement accordé au féminin.',
        items: [
          {
            prompt: '« Une ___ élève est arrivée ce matin. » (nouveau)',
            options: ['nouveaue', 'nouvelle', 'nouvele'],
            correctIndex: 1,
            explanation: 'Féminin de « nouveau » → « nouvelle ».',
          },
          {
            prompt: '« Elle a eu une ___ réaction face aux moqueries. » (bon)',
            options: ['bone', 'bonne'],
            correctIndex: 1,
            explanation: '« bon » double le « n » au féminin → « bonne ».',
          },
          {
            prompt: '« La cour est un lieu où une ambiance ___ doit régner. » (joyeux)',
            options: ['joyeuse', 'joyeux', 'joyeue'],
            correctIndex: 0,
            explanation: '« joyeux » → « joyeuse ».',
          },
        ],
      },
      {
        id: 'ch46-ex5',
        type: 'word-click',
        title: 'Repérer les adjectifs au féminin',
        instruction: 'Clique sur l’adjectif au féminin dans chaque phrase.',
        items: [
          {
            sentence: 'Une attitude positive encourage toute la classe.',
            targetWords: ['positive'],
            explanation: '« positive » est le féminin de « positif ».',
          },
          {
            sentence: 'Lina est une amie fidèle et généreuse.',
            targetWords: ['fidèle', 'généreuse'],
            explanation: '« fidèle » et « généreuse » qualifient le nom féminin « amie ».',
          },
          {
            sentence: 'Cette belle affiche rappelle le 3018.',
            targetWords: ['belle'],
            explanation: '« belle » est le féminin de « beau ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 47 : L'accord de l'adjectif en genre et en nombre
  // =========================================================================
  {
    id: 47,
    themeId: 'orthographe',
    subsection: 'L’accord de l’adjectif et la formation de l’adverbe',
    title: 'L’accord de l’adjectif en genre et en nombre',
    pageRef: 116,
    summary: 'Réaliser la chaîne d’accord complète dans le groupe nominal et avec les verbes d’état (être, sembler, devenir).',
    badge: {
      id: 'badge-ch-47',
      name: 'Orfèvre de l’Accord',
      motto: 'Je réussis l’accord de l’adjectif en genre ET en nombre partout !',
      icon: 'award',
    },
    lesson: {
      intro:
        'L’adjectif s’accorde toujours en genre ET en nombre avec le nom ou le pronom qu’il qualifie, même s’il est séparé du nom par un verbe d’état (être, devenir, sembler, rester).',
      rules: [
        {
          title: 'La chaîne d’accord dans le groupe nominal',
          content:
            'Déterminant + Nom + Adjectif(s) portent tous les mêmes marques : « des paroles gentilles et rassurantes » (tout est féminin pluriel !).',
        },
        {
          title: 'L’adjectif après un verbe d’état',
          content:
            '« Ces élèves semblent heureux. » / « Les deux amies sont devenues inséparables. » L’adjectif s’accorde avec le sujet !',
        },
        {
          title: 'Un adjectif pour deux noms de genres différents',
          content:
            'Si un adjectif qualifie un nom féminin et un nom masculin ensemble, l’accord se fait au masculin pluriel : « Lina et Tom sont contents. »',
        },
      ],
      examples: [
        {
          sentence: 'Les nouvelles déléguées sont très attentives et courageuses.',
          highlight: 'nouvelles / attentives / courageuses',
          note: 'Les trois adjectifs s’accordent au féminin pluriel avec « déléguées ».',
        },
      ],
      tip: 'Pose deux questions avant d’écrire la fin d’un adjectif : 1) Masculin ou féminin ? 2) Singulier ou pluriel ?',
      civicNote:
        '« Des classes unies et solidaires » : quand tous les mots s’accordent, le message de respect est encore plus fort !',
    },
    exercises: [
      {
        id: 'ch47-ex1',
        type: 'fill-blank',
        title: 'Accorder l’adjectif en genre et en nombre',
        instruction: 'Choisis la forme exacte de l’adjectif.',
        items: [
          {
            before: '(bienveillant) Des remarques ',
            after: ' donnent confiance.',
            answer: 'bienveillantes',
            choices: ['bienveillants', 'bienveillante', 'bienveillantes'],
            explanation: '« remarques » = féminin pluriel → « bienveillantes ».',
          },
          {
            before: '(rassuré) Après en avoir parlé, les filles semblent ',
            after: '.',
            answer: 'rassurées',
            choices: ['rassuré', 'rassurés', 'rassurées'],
            explanation: 'Sujet « les filles » (féminin pluriel) après le verbe d’état « semblent » → « rassurées ».',
          },
          {
            before: '(attentif) Maya et Hugo restent ',
            after: ' aux autres.',
            answer: 'attentifs',
            choices: ['attentives', 'attentifs', 'attentif'],
            explanation: 'Féminin + masculin ensemble → accord au masculin pluriel « attentifs ».',
          },
        ],
      },
      {
        id: 'ch47-ex2',
        type: 'choice',
        title: 'Repérer la phrase parfaitement accordée',
        instruction: 'Choisis la phrase sans aucune erreur d’accord d’adjectif.',
        items: [
          {
            prompt: 'Avec un nom féminin pluriel :',
            options: [
              'De belles idées solidaires naissent en classe.',
              'De beaux idées solidaires naissent en classe.',
              'De belles idées solidaire naissent en classe.',
            ],
            correctIndex: 0,
            explanation: '« idées » est féminin pluriel → « belles » et « solidaires ».',
          },
          {
            prompt: 'Avec un verbe d’état :',
            options: [
              'Nos nouvelles camarades sont très gentilles.',
              'Nos nouvelles camarades sont très gentils.',
              'Nos nouveaux camarades sont très gentilles.',
            ],
            correctIndex: 0,
            explanation: 'Toute la chaîne est au féminin pluriel : nouvelles → gentilles.',
          },
          {
            prompt: 'Avec un groupe masculin pluriel :',
            options: [
              'Ces gestes amicaux sont précieux.',
              'Ces gestes amicales sont précieux.',
              'Ces gestes amicaux sont précieuses.',
            ],
            correctIndex: 0,
            explanation: '« gestes » est masculin pluriel → « amicaux » et « précieux ».',
          },
        ],
      },
      {
        id: 'ch47-ex3',
        type: 'classify',
        title: 'Identifier le genre et le nombre de l’adjectif',
        instruction: 'Classe chaque adjectif accordé dans la bonne catégorie.',
        categories: ['Masculin pluriel', 'Féminin singulier', 'Féminin pluriel'],
        items: [
          {
            text: 'courageuses',
            categoryIndex: 2,
            explanation: 'Féminin (-euse) + pluriel (-s).',
          },
          {
            text: 'nouveaux',
            categoryIndex: 0,
            explanation: 'Masculin pluriel de « nouveau ».',
          },
          {
            text: 'fraternelle',
            categoryIndex: 1,
            explanation: 'Féminin singulier de « fraternel ».',
          },
          {
            text: 'positives',
            categoryIndex: 2,
            explanation: 'Féminin (-ive) + pluriel (-s).',
          },
        ],
      },
      {
        id: 'ch47-ex4',
        type: 'word-click',
        title: 'Repérer tous les adjectifs accordés',
        instruction: 'Clique sur les DEUX adjectifs accordés dans chaque phrase.',
        items: [
          {
            sentence: 'Des paroles douces et sincères apaisent la peine.',
            targetWords: ['douces', 'sincères'],
            explanation: '« douces » et « sincères » s’accordent au féminin pluriel.',
          },
          {
            sentence: 'Les élèves solidaires deviennent forts.',
            targetWords: ['solidaires', 'forts'],
            explanation: '« solidaires » et « forts » s’accordent au masculin pluriel.',
          },
          {
            sentence: 'Notre classe calme reste accueillante.',
            targetWords: ['calme', 'accueillante'],
            explanation: '« calme » et « accueillante » s’accordent au féminin singulier.',
          },
        ],
      },
      {
        id: 'ch47-ex5',
        type: 'match',
        title: 'Associer le nom à ses adjectifs accordés',
        instruction: 'Relie chaque sujet ou nom à la paire d’adjectifs qui convient.',
        leftTitle: 'Nom / Sujet',
        rightTitle: 'Adjectifs accordés',
        pairs: [
          {
            left: 'Des enfants',
            right: 'loyaux et respectueux',
            explanation: 'Masculin pluriel.',
          },
          {
            left: 'Des affiches',
            right: 'claires et colorées',
            explanation: 'Féminin pluriel.',
          },
          {
            left: 'Une cour',
            right: 'paisible et sereine',
            explanation: 'Féminin singulier.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 48 : Écrire les adverbes en -ment
  // =========================================================================
  {
    id: 48,
    themeId: 'orthographe',
    subsection: 'L’accord de l’adjectif et la formation de l’adverbe',
    title: 'Écrire les adverbes en -ment',
    pageRef: 118,
    summary: 'Former et orthographier les adverbes en -ment (féminin + -ment, adjectifs en voyelle + -ment, et adverbes en -amment / -emment).',
    badge: {
      id: 'badge-ch-48',
      name: 'Maître des Adverbes en -ment',
      motto: 'J’écris calmement, poliment et prudemment sans aucune faute !',
      icon: 'feather',
    },
    lesson: {
      intro:
        'De nombreux adverbes de manière se forment à partir d’un adjectif en ajoutant le suffixe -ment. Leur orthographe suit trois règles très logiques !',
      rules: [
        {
          title: 'Règle 1 : Adjectif au féminin + -ment',
          content:
            'doux → douce → doucement ; courageux → courageuse → courageusement ; attentif → attentive → attentivement ; calme → calmement.',
        },
        {
          title: 'Règle 2 : Adjectif masculin fini par une voyelle (i, u, é) + -ment',
          content:
            'poli → poliment (pas de « e » !) ; vrai → vraiment ; absolu → absolument.',
        },
        {
          title: 'Règle 3 : Adjectifs en -ant → -amment / en -ent → -emment',
          content:
            'méchant → méchamment (deux « m » !) ; patient → patiemment ; prudent → prudemment. On entend [amɑ̃] dans les deux cas, alors regarde l’adjectif d’origine (-ant → a, -ent → e) ! Exception : lent → lentement.',
        },
      ],
      examples: [
        {
          sentence: 'L’adulte écoute patiemment et répond poliment mais fermement.',
          highlight: 'patiemment / poliment / fermement',
          note: 'patient → patiemment (-emment) ; poli → poliment (sans e) ; ferme → fermement !',
        },
      ],
      tip: 'Un piège rigolo : « gentil » donne « gentiment » (sans « l ») ! Retiens bien : « parler gentiment ».',
      civicNote:
        'Répondre « poliment », écouter « patiemment » et agir « courageusement » : trois adverbes qui changent la vie de classe.',
    },
    exercises: [
      {
        id: 'ch48-ex1',
        type: 'fill-blank',
        title: 'Former l’adverbe en -ment',
        instruction: 'Transforme l’adjectif entre parenthèses en adverbe en -ment.',
        items: [
          {
            before: '(poli) Nous nous adressons ',
            after: ' à nos camarades.',
            answer: 'poliment',
            choices: ['poliement', 'poliment'],
            explanation: '« poli » finit par la voyelle « i » → « poliment » (sans e).',
          },
          {
            before: '(patient) La maîtresse écoute ',
            after: ' chaque version.',
            answer: 'patiemment',
            choices: ['patiament', 'patiemment', 'patientement'],
            explanation: '« patient » finit par -ent → « patiemment » (-emment).',
          },
          {
            before: '(gentil) Elle accueille ',
            after: ' le nouvel élève.',
            answer: 'gentiment',
            choices: ['gentillement', 'gentiment'],
            explanation: 'Exception célèbre : « gentil » → « gentiment » !',
          },
        ],
      },
      {
        id: 'ch48-ex2',
        type: 'classify',
        title: 'En -ment, -amment ou -emment ?',
        instruction: 'Classe chaque adjectif selon la finale de son adverbe.',
        categories: ['Adverbe en -ment', 'Adverbe en -amment', 'Adverbe en -emment'],
        items: [
          {
            text: 'méchant',
            categoryIndex: 1,
            explanation: 'méchant (-ant) → méchamment.',
          },
          {
            text: 'prudent',
            categoryIndex: 2,
            explanation: 'prudent (-ent) → prudemment.',
          },
          {
            text: 'sincère',
            categoryIndex: 0,
            explanation: 'sincère → sincèrement.',
          },
          {
            text: 'brillant',
            categoryIndex: 1,
            explanation: 'brillant (-ant) → brillamment.',
          },
        ],
      },
      {
        id: 'ch48-ex3',
        type: 'choice',
        title: 'Choisir la bonne orthographe de l’adverbe',
        instruction: 'Sélectionne l’adverbe bien orthographié.',
        items: [
          {
            prompt: '« Il est ___ important de ne pas rester silencieux. » (vrai)',
            options: ['vraiement', 'vraiment'],
            correctIndex: 1,
            explanation: '« vrai » finit par une voyelle → « vraiment ».',
          },
          {
            prompt: '« Les élèves ont réagi ___ face à la rumeur. » (intelligent)',
            options: ['intelligemment', 'intelligamment', 'intelligentement'],
            correctIndex: 0,
            explanation: '« intelligent » (-ent) → « intelligemment ».',
          },
          {
            prompt: '« Maya défend ___ son ami. » (courageux)',
            options: ['courageuxment', 'courageusement'],
            correctIndex: 1,
            explanation: 'Féminin « courageuse » + -ment → « courageusement ».',
          },
        ],
      },
      {
        id: 'ch48-ex4',
        type: 'word-click',
        title: 'Repérer les adverbes en -ment',
        instruction: 'Clique sur l’adverbe en -ment dans chaque phrase.',
        items: [
          {
            sentence: 'Les médiateurs interviennent calmement.',
            targetWords: ['calmement'],
            explanation: '« calmement » est un adverbe formé sur « calme ».',
          },
          {
            sentence: 'Personne ne doit parler méchamment à un voisin.',
            targetWords: ['méchamment'],
            explanation: '« méchamment » est un adverbe en -amment.',
          },
          {
            sentence: 'Nous respectons fidèlement la charte.',
            targetWords: ['fidèlement'],
            explanation: '« fidèlement » est formé sur « fidèle ».',
          },
        ],
      },
      {
        id: 'ch48-ex5',
        type: 'match',
        title: 'Associer l’adjectif à son adverbe',
        instruction: 'Relie chaque adjectif à l’adverbe bien orthographié.',
        leftTitle: 'Adjectif',
        rightTitle: 'Adverbe en -ment',
        pairs: [
          {
            left: 'attentif',
            right: 'attentivement',
            explanation: 'Féminin « attentive » + -ment.',
          },
          {
            left: 'prudent',
            right: 'prudemment',
            explanation: '-ent → -emment.',
          },
          {
            left: 'courant',
            right: 'couramment',
            explanation: '-ant → -amment.',
          },
          {
            left: 'doux',
            right: 'doucement',
            explanation: 'Féminin « douce » + -ment.',
          },
        ],
      },
    ],
  },
];
