import type { Chapter } from '../types/curriculum';

export const GRAMMAIRE_PART_2: Chapter[] = [
  // =========================================================================
  // CHAPITRE 9 : Le complément du nom
  // =========================================================================
  {
    id: 9,
    themeId: 'grammaire',
    subsection: 'Le groupe nominal',
    title: 'Le complément du nom',
    pageRef: 28,
    summary: 'Enrichir un nom avec un complément du nom introduit par une préposition (de, à, en, sans, pour...).',
    badge: {
      id: 'badge-ch-9',
      name: 'Précision Solidaire',
      motto: 'Je précise chaque détail de mes groupes nominaux.',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Pour préciser un nom dans un groupe nominal, on peut lui ajouter un adjectif, mais aussi un complément du nom (CDN) placé juste après lui.',
      rules: [
        {
          title: 'Comment se forme le complément du nom ?',
          content:
            'Il est introduit par un petit mot invariable appelé préposition : de, d’, du, des, à, en, sans, pour, avec... Exemple : « une boîte à compliments », « un adulte de confiance ».',
        },
        {
          title: 'Ce qu’il ne faut pas confondre',
          content:
            'Contrairement à l’adjectif, le complément du nom est toujours placé APRÈS le nom et ne s’accorde pas avec lui.',
        },
      ],
      examples: [
        {
          sentence: 'Nous avons installé un banc de l’amitié dans la cour.',
          highlight: 'de l’amitié',
          note: '« de l’amitié » est le complément du nom « banc » (introduit par « de »).',
        },
        {
          sentence: 'Une école sans harcèlement rend chaque élève heureux.',
          highlight: 'sans harcèlement',
          note: '« sans harcèlement » complète le nom « école » grâce à la préposition « sans ».',
        },
      ],
      tip: 'Repère d’abord la préposition (de, à, en, sans, pour...) juste après le nom pour trouver le complément du nom !',
      civicNote:
        'Un « banc de l’amitié » ou une « boîte à mots doux » sont des idées concrètes utilisées dans de nombreuses écoles CM1 pour que personne ne reste seul.',
    },
    exercises: [
      {
        id: 'ch9-ex1',
        type: 'word-click',
        title: 'Repérer la préposition du complément du nom',
        instruction: 'Clique sur la préposition (de, à, sans, en...) qui introduit le complément du nom.',
        items: [
          {
            sentence: 'Un adulte de confiance écoute toujours.',
            targetWords: ['de'],
            explanation: '« de » introduit le complément du nom « de confiance ».',
          },
          {
            sentence: 'Nous rêvons d’une cour sans disputes.',
            targetWords: ['sans'],
            explanation: '« sans » introduit le complément du nom « sans disputes ».',
          },
          {
            sentence: 'La boîte à messages positifs est pleine.',
            targetWords: ['à'],
            explanation: '« à » introduit le complément du nom « à messages positifs ».',
          },
        ],
      },
      {
        id: 'ch9-ex2',
        type: 'choice',
        title: 'Identifier le complément du nom',
        instruction: 'Sélectionne le complément du nom présent dans chaque groupe nominal.',
        items: [
          {
            prompt: '« la charte de la classe »',
            options: ['la charte', 'de la classe', 'classe'],
            correctIndex: 1,
            explanation: '« de la classe » complète le nom « charte ».',
          },
          {
            prompt: '« un geste d’entraide »',
            options: ['un geste', 'd’entraide', 'un'],
            correctIndex: 1,
            explanation: '« d’entraide » précise quel genre de geste c’est.',
          },
          {
            prompt: '« un jeu en équipe »',
            options: ['un jeu', 'jeu en', 'en équipe'],
            correctIndex: 2,
            explanation: '« en équipe » complète le nom « jeu » avec la préposition « en ».',
          },
        ],
      },
      {
        id: 'ch9-ex3',
        type: 'classify',
        title: 'Adjectif ou complément du nom ?',
        instruction: 'Comment le nom est-il précisé ? Classe chaque groupe nominal.',
        categories: ['Avec un adjectif', 'Avec un complément du nom'],
        items: [
          {
            text: 'un ami fidèle',
            categoryIndex: 0,
            explanation: '« fidèle » est un adjectif (pas de préposition).',
          },
          {
            text: 'un ami de classe',
            categoryIndex: 1,
            explanation: '« de classe » est introduit par « de » : complément du nom.',
          },
          {
            text: 'une journée sans moquerie',
            categoryIndex: 1,
            explanation: '« sans moquerie » est un complément du nom.',
          },
          {
            text: 'une journée joyeuse',
            categoryIndex: 0,
            explanation: '« joyeuse » est un adjectif qualificatif.',
          },
        ],
      },
      {
        id: 'ch9-ex4',
        type: 'fill-blank',
        title: 'Choisir la bonne préposition',
        instruction: 'Complète le complément du nom avec la préposition qui convient.',
        items: [
          {
            before: 'Le conseil ',
            after: ' élèves discute du bien-être à l’école.',
            answer: 'des',
            choices: ['des', 'sans', 'en'],
            explanation: '« conseil des élèves » utilise l’article contracté « des ».',
          },
          {
            before: 'Une cour ',
            after: ' violence est un droit pour tous.',
            answer: 'sans',
            choices: ['sans', 'à', 'en'],
            explanation: '« sans violence » exprime l’absence de violence.',
          },
          {
            before: 'Un cahier ',
            after: ' compliments circule dans la classe.',
            answer: 'de',
            choices: ['de', 'en', 'avec'],
            explanation: 'On dit « un cahier de compliments ».',
          },
        ],
      },
      {
        id: 'ch9-ex5',
        type: 'match',
        title: 'Construire des groupes nominaux solidaires',
        instruction: 'Associe chaque nom à son complément du nom.',
        leftTitle: 'Nom',
        rightTitle: 'Complément du nom',
        pairs: [
          {
            left: 'le banc',
            right: 'de l’amitié',
            explanation: '« le banc de l’amitié » accueille les élèves qui cherchent un partenaire de jeu.',
          },
          {
            left: 'un numéro',
            right: 'd’écoute gratuit',
            explanation: 'Le 3018 est un numéro d’écoute gratuit contre le harcèlement.',
          },
          {
            left: 'un débat',
            right: 'sur le respect',
            explanation: '« sur le respect » complète le nom « débat ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 10 : Le sujet (1)
  // =========================================================================
  {
    id: 10,
    themeId: 'grammaire',
    subsection: 'Les fonctions',
    title: 'Le sujet (1)',
    pageRef: 30,
    summary: 'Trouver le sujet du verbe en posant la question « Qui est-ce qui ? » ou en l’encadrant par « C’est... qui ».',
    badge: {
      id: 'badge-ch-10',
      name: 'Repère du Sujet',
      motto: 'Je sais qui accomplit chaque action bienveillante.',
      icon: 'users',
    },
    lesson: {
      intro:
        'Dans une phrase, le sujet indique qui fait l’action ou qui est dans l’état exprimé par le verbe. C’est lui qui commande l’accord du verbe !',
      rules: [
        {
          title: 'L’astuce « Qui est-ce qui... ? »',
          content:
            'Repère d’abord le verbe, puis pose la question « Qui est-ce qui + verbe ? » ou « Qu’est-ce qui + verbe ? ». Exemple : « Léo aide Maya. » → Qui est-ce qui aide Maya ? C’est Léo !',
        },
        {
          title: 'L’encadrement par « C’est... qui »',
          content:
            'On peut vérifier en encadrant le sujet : « C’est Léo qui aide Maya. » ou « Ce sont les élèves qui préparent l’affiche. »',
        },
      ],
      examples: [
        {
          sentence: 'Les médiateurs apaisent la dispute.',
          highlight: 'Les médiateurs',
          note: 'Ce sont « les médiateurs » qui apaisent : c’est le groupe sujet.',
        },
        {
          sentence: 'Tu écoutes toujours ton ami.',
          highlight: 'Tu',
          note: 'Le sujet peut être un simple pronom personnel (« Tu »).',
        },
      ],
      tip: 'N’oublie pas de prendre TOUT le groupe nominal sujet ! Dans « La petite fille sourit », le sujet est « La petite fille », pas seulement « fille ».',
      civicNote:
        'Quand on demande « Qui peut agir contre le harcèlement ? », le sujet de la réponse est : « Nous tous ! »',
    },
    exercises: [
      {
        id: 'ch10-ex1',
        type: 'word-click',
        title: 'Cliquer sur le sujet du verbe',
        instruction: 'Clique sur le (ou les) mot(s) qui forment le sujet du verbe.',
        items: [
          {
            sentence: 'Sami défend son camarade.',
            targetWords: ['Sami'],
            explanation: 'C’est « Sami » qui défend son camarade.',
          },
          {
            sentence: 'Nous refusons les moqueries.',
            targetWords: ['Nous'],
            explanation: 'Le pronom personnel « Nous » est le sujet de « refusons ».',
          },
          {
            sentence: 'La classe écoute le récit.',
            targetWords: ['La', 'classe'],
            explanation: 'C’est « La classe » qui écoute le récit.',
          },
        ],
      },
      {
        id: 'ch10-ex2',
        type: 'choice',
        title: 'Identifier le groupe sujet complet',
        instruction: 'Choisis le sujet exact du verbe dans chaque phrase.',
        items: [
          {
            prompt: '« Le nouvel élève de CM1 cherche des amis. »',
            options: ['Le nouvel élève', 'Le nouvel élève de CM1', 'des amis'],
            correctIndex: 1,
            explanation: 'C’est « Le nouvel élève de CM1 » qui cherche des amis.',
          },
          {
            prompt: '« Des paroles gentilles donnent du courage. »',
            options: ['Des paroles gentilles', 'du courage', 'gentilles'],
            correctIndex: 0,
            explanation: 'Ce sont « Des paroles gentilles » qui donnent du courage.',
          },
          {
            prompt: '« Emma et Lucas accompagnent Noé chez la directrice. »',
            options: ['Emma', 'Lucas', 'Emma et Lucas'],
            correctIndex: 2,
            explanation: 'Les deux prénoms réunis « Emma et Lucas » forment le sujet.',
          },
        ],
      },
      {
        id: 'ch10-ex3',
        type: 'fill-blank',
        title: 'Remplacer le sujet par un pronom personnel',
        instruction: 'Par quel pronom sujet (Il, Elle, Ils, Elles) peut-on remplacer le sujet ?',
        items: [
          {
            before: '« Les filles de CM1 » préparent une pièce sur le respect → ',
            after: ' préparent une pièce.',
            answer: 'Elles',
            choices: ['Ils', 'Elles', 'Elle'],
            explanation: '« Les filles de CM1 » est féminin pluriel → « Elles ».',
          },
          {
            before: '« Le directeur » écoute les témoins → ',
            after: ' écoute les témoins.',
            answer: 'Il',
            choices: ['Il', 'Elle', 'Ils'],
            explanation: '« Le directeur » est masculin singulier → « Il ».',
          },
          {
            before: '« Lina et Tom » soutiennent leur ami → ',
            after: ' soutiennent leur ami.',
            answer: 'Ils',
            choices: ['Ils', 'Elles', 'Il'],
            explanation: 'Un groupe mixte (féminin + masculin) se remplace par « Ils ».',
          },
        ],
      },
      {
        id: 'ch10-ex4',
        type: 'classify',
        title: 'Nature du sujet',
        instruction: 'Indique si le sujet entre guillemets est un pronom, un nom propre ou un groupe nominal.',
        categories: ['Pronom personnel', 'Nom propre', 'Groupe nominal'],
        items: [
          {
            text: '« Vous » aidez un camarade isolé.',
            categoryIndex: 0,
            explanation: '« Vous » est un pronom personnel sujet.',
          },
          {
            text: '« Chloé » propose de jouer ensemble.',
            categoryIndex: 1,
            explanation: '« Chloé » est un nom propre.',
          },
          {
            text: '« Les élèves attentifs » repèrent la tristesse.',
            categoryIndex: 2,
            explanation: '« Les élèves attentifs » est un groupe nominal.',
          },
          {
            text: '« On » n’accepte pas les insultes ici.',
            categoryIndex: 0,
            explanation: '« On » est un pronom sujet.',
          },
        ],
      },
      {
        id: 'ch10-ex5',
        type: 'match',
        title: 'Associer chaque sujet au verbe qui lui correspond',
        instruction: 'Relie chaque sujet à la bonne fin de phrase.',
        leftTitle: 'Sujet',
        rightTitle: 'Verbe et suite',
        pairs: [
          {
            left: 'La maîtresse',
            right: 'explique la différence entre dispute et harcèlement.',
            explanation: 'Sujet singulier → verbe « explique ».',
          },
          {
            left: 'Les deux témoins',
            right: 'racontent la vérité calmement.',
            explanation: 'Sujet pluriel → verbe « racontent ».',
          },
          {
            left: 'Nous',
            right: 'choisissons la bienveillance chaque jour.',
            explanation: 'Sujet « Nous » → verbe « choisissons ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 11 : Le sujet (2)
  // =========================================================================
  {
    id: 11,
    themeId: 'grammaire',
    subsection: 'Les fonctions',
    title: 'Le sujet (2)',
    pageRef: 32,
    summary: 'Repérer un sujet inversé (après le verbe), éloigné du verbe ou commun à plusieurs verbes.',
    badge: {
      id: 'badge-ch-11',
      name: 'Chasseur de Sujets Cachés',
      motto: 'Même inversé ou éloigné, je retrouve toujours le sujet !',
      icon: 'compass',
    },
    lesson: {
      intro:
        'Le sujet se trouve le plus souvent juste devant le verbe, mais il existe des cas particuliers à bien connaître en CM1 !',
      rules: [
        {
          title: 'Le sujet inversé',
          content:
            'Dans certaines phrases (surtout interrogatives ou après un lieu), le sujet se trouve APRÈS le verbe : « Veux-tu jouer avec moi ? » ou « Dans la cour résonnent des rires joyeux. »',
        },
        {
          title: 'Le sujet éloigné du verbe',
          content:
            'Un pronom ou un groupe de mots peut s’intercaler entre le sujet et le verbe : « L’élève, malgré sa peur, parle à l’adulte. » ou « Tes amis te soutiennent. »',
        },
        {
          title: 'Un seul sujet pour plusieurs verbes',
          content:
            'Un même sujet peut commander plusieurs verbes : « Maya observe la scène, s’approche et aide son voisin. »',
        },
      ],
      examples: [
        {
          sentence: 'Dans le couloir avancent les délégués de classe.',
          highlight: 'les délégués de classe',
          note: 'Sujet inversé : ce sont « les délégués de classe » qui avancent.',
        },
        {
          sentence: 'Tes camarades te respectent sincèrement.',
          highlight: 'Tes camarades',
          note: 'Attention au piège ! « te » n’est pas le sujet ; le sujet est « Tes camarades ».',
        },
      ],
      tip: 'Méfie-toi des petits pronoms « le, la, les, te, nous » placés juste avant le verbe ! Pose toujours la question « Qui est-ce qui... ? »',
      civicNote:
        'Dans « Tes amis t’écoutent », c’est bien l’amitié qui agit pour te protéger !',
    },
    exercises: [
      {
        id: 'ch11-ex1',
        type: 'choice',
        title: 'Trouver le sujet inversé',
        instruction: 'Dans chaque phrase, le sujet est placé APRÈS le verbe. Trouve-le !',
        items: [
          {
            prompt: '« Pourquoi pleures-tu dans ce coin ? »',
            options: ['Pourquoi', 'tu', 'coin'],
            correctIndex: 1,
            explanation: 'C’est « tu » qui pleures : sujet inversé dans une question.',
          },
          {
            prompt: '« Sur le mur brillent nos affiches bienveillantes. »',
            options: ['le mur', 'brillent', 'nos affiches bienveillantes'],
            correctIndex: 2,
            explanation: 'Ce sont « nos affiches bienveillantes » qui brillent.',
          },
          {
            prompt: '« Pouvez-vous m’aider à porter ces livres ? »',
            options: ['vous', 'm’', 'ces livres'],
            correctIndex: 0,
            explanation: 'C’est « vous » qui pouvez m’aider.',
          },
        ],
      },
      {
        id: 'ch11-ex2',
        type: 'word-click',
        title: 'Déjouer le piège du pronom écran',
        instruction: 'Clique sur le VRAI sujet du verbe (ne clique pas sur le pronom juste devant le verbe !).',
        items: [
          {
            sentence: 'Clara les encourage avant le match.',
            targetWords: ['Clara'],
            explanation: 'C’est « Clara » qui encourage (« les » désigne ceux qu’elle encourage).',
          },
          {
            sentence: 'La directrice nous rassure gentiment.',
            targetWords: ['La', 'directrice'],
            explanation: 'C’est « La directrice » qui rassure (« nous » est complément).',
          },
          {
            sentence: 'Mes voisins me prêtent leurs crayons.',
            targetWords: ['Mes', 'voisins'],
            explanation: 'Ce sont « Mes voisins » qui prêtent.',
          },
        ],
      },
      {
        id: 'ch11-ex3',
        type: 'classify',
        title: 'Position du sujet',
        instruction: 'Observe où se place le sujet par rapport au verbe.',
        categories: ['Sujet avant le verbe', 'Sujet inversé (après le verbe)'],
        items: [
          {
            text: 'Avez-vous vu le nouveau camarade ?',
            categoryIndex: 1,
            explanation: '« vous » est placé après le verbe « Avez ».',
          },
          {
            text: 'Les enfants, avec calme, discutent du problème.',
            categoryIndex: 0,
            explanation: '« Les enfants » est éloigné mais bien avant le verbe « discutent ».',
          },
          {
            text: 'Dans la classe règne une grande entraide.',
            categoryIndex: 1,
            explanation: '« une grande entraide » est placé après le verbe « règne ».',
          },
          {
            text: 'L’adulte les écoute sans interrompre.',
            categoryIndex: 0,
            explanation: '« L’adulte » est placé avant le verbe « écoute ».',
          },
        ],
      },
      {
        id: 'ch11-ex4',
        type: 'fill-blank',
        title: 'Accorder le verbe avec un sujet particulier',
        instruction: 'Repère bien le vrai sujet puis choisis le verbe correctement accordé.',
        items: [
          {
            before: 'L’amie de mes cousins ',
            after: ' toujours les autres.',
            answer: 'défend',
            choices: ['défend', 'défendent'],
            explanation: 'Le noyau du sujet est « L’amie » (singulier), pas « cousins » → « défend ».',
          },
          {
            before: 'Dans cette école ',
            after: ' des élèves très solidaires.',
            answer: 'grandissent',
            choices: ['grandit', 'grandissent'],
            explanation: 'Le sujet inversé est « des élèves très solidaires » (pluriel) → « grandissent ».',
          },
          {
            before: 'Le professeur les ',
            after: ' à parler librement.',
            answer: 'invite',
            choices: ['invite', 'invitent'],
            explanation: 'Le sujet est « Le professeur » (singulier), pas « les » → « invite ».',
          },
        ],
      },
      {
        id: 'ch11-ex5',
        type: 'match',
        title: 'Un sujet pour plusieurs verbes',
        instruction: 'Associe chaque sujet à la série d’actions qui s’accorde avec lui.',
        leftTitle: 'Sujet',
        rightTitle: 'Verbes conjugués',
        pairs: [
          {
            left: 'Le témoin',
            right: 'voit la scène, refuse de rire et cherche un adulte.',
            explanation: 'Trois verbes au singulier commandés par « Le témoin ».',
          },
          {
            left: 'Les délégués',
            right: 'écoutent, notent les idées et proposent des solutions.',
            explanation: 'Trois verbes au pluriel commandés par « Les délégués ».',
          },
          {
            left: 'Tu',
            right: 'souris, tends la main et welcomes ton camarade.',
            explanation: 'Vérifions le français : on dit « accueilles » !',
          },
        ].map((p, i) =>
          i === 2
            ? {
                left: 'Tu',
                right: 'souris, tends la main et accueilles ton camarade.',
                explanation: 'Trois verbes accordés avec « Tu ».',
              }
            : p
        ),
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 12 : Les compléments d'objet
  // =========================================================================
  {
    id: 12,
    themeId: 'grammaire',
    subsection: 'Les fonctions',
    title: 'Les compléments d’objet',
    pageRef: 34,
    summary: 'Reconnaître les compléments d’objet (COD et COI) qui complètent directement ou indirectement le verbe.',
    badge: {
      id: 'badge-ch-12',
      name: 'Maître des Compléments',
      motto: 'Je sais qui reçoit l’aide et la bienveillance dans la phrase.',
      icon: 'award',
    },
    lesson: {
      intro:
        'Le complément d’objet (CO) complète le verbe : il est indispensable au sens de la phrase et on ne peut généralement ni le supprimer ni le déplacer.',
      rules: [
        {
          title: 'Le complément d’objet direct (COD)',
          content:
            'Il est relié directement au verbe (sans préposition). On le trouve en posant la question « qui ? » ou « quoi ? » après le verbe. Exemple : « Léo aide [qui ?] son camarade. »',
        },
        {
          title: 'Le complément d’objet indirect (COI)',
          content:
            'Il est relié au verbe par une préposition (à, de, au, aux, du...). On le trouve en posant « à qui ? », « à quoi ? », « de qui ? », « de quoi ? ». Exemple : « Maya parle [à qui ?] à la maîtresse. »',
        },
      ],
      examples: [
        {
          sentence: 'Nous respectons les différences.',
          highlight: 'les différences',
          note: 'Nous respectons QUOI ? → « les différences » (COD).',
        },
        {
          sentence: 'L’élève se confie à ses parents.',
          highlight: 'à ses parents',
          note: 'L’élève se confie À QUI ? → « à ses parents » (COI).',
        },
      ],
      tip: 'Attention : ne confonds pas un COD avec un sujet ! Pose la question APRÈS le verbe : « Sujet + verbe + qui / quoi ? »',
      civicNote:
        'Se confier À UN ADULTE (COI) et défendre UN CAMARADE (COD) sont les deux réflexes essentiels contre le harcèlement.',
    },
    exercises: [
      {
        id: 'ch12-ex1',
        type: 'classify',
        title: 'COD ou COI ?',
        instruction: 'Indique si le groupe entre guillemets est un COD ou un COI.',
        categories: ['COD (qui ? / quoi ?)', 'COI (à qui ? / de quoi ?)'],
        items: [
          {
            text: 'Noah rassure « son petit frère ».',
            categoryIndex: 0,
            explanation: 'Noah rassure QUI ? son petit frère → COD.',
          },
          {
            text: 'Inès téléphone « au numéro 3018 ».',
            categoryIndex: 1,
            explanation: 'Inès téléphone À QUI / À QUOI ? au numéro 3018 → COI.',
          },
          {
            text: 'La classe rédige « une charte du respect ».',
            categoryIndex: 0,
            explanation: 'La classe rédige QUOI ? une charte du respect → COD.',
          },
          {
            text: 'Les élèves parlent « de leurs émotions ».',
            categoryIndex: 1,
            explanation: 'Les élèves parlent DE QUOI ? de leurs émotions → COI.',
          },
        ],
      },
      {
        id: 'ch12-ex2',
        type: 'word-click',
        title: 'Repérer le complément d’objet dans la phrase',
        instruction: 'Clique sur les mots qui forment le COD ou le COI dans chaque phrase.',
        items: [
          {
            sentence: 'Julie protège son ami.',
            targetWords: ['son', 'ami'],
            explanation: 'Julie protège QUI ? « son ami » (COD).',
          },
          {
            sentence: 'Tom sourit à Lina.',
            targetWords: ['à', 'Lina'],
            explanation: 'Tom sourit À QUI ? « à Lina » (COI).',
          },
          {
            sentence: 'Nous refusons la violence.',
            targetWords: ['la', 'violence'],
            explanation: 'Nous refusons QUOI ? « la violence » (COD).',
          },
        ],
      },
      {
        id: 'ch12-ex3',
        type: 'choice',
        title: 'Quelle question poser pour trouver le complément ?',
        instruction: 'Choisis la bonne question correspondant au groupe en gras (entre guillemets).',
        items: [
          {
            prompt: '« Le médiateur écoute "les deux versions". »',
            options: ['écoute quoi ?', 'écoute à qui ?', 'écoute où ?'],
            correctIndex: 0,
            explanation: '« les deux versions » répond à la question « quoi ? » (COD).',
          },
          {
            prompt: '« L’enfant pense "à sa rentrée". »',
            options: ['pense quoi ?', 'pense à quoi ?', 'pense comment ?'],
            correctIndex: 1,
            explanation: 'Introduit par « à », c’est un COI qui répond à « à quoi ? ».',
          },
          {
            prompt: '« Tu remercies "ta camarade". »',
            options: ['remercies qui ?', 'remercies de qui ?', 'remercies quand ?'],
            correctIndex: 0,
            explanation: 'Directement après le verbe, « ta camarade » répond à « qui ? » (COD).',
          },
        ],
      },
      {
        id: 'ch12-ex4',
        type: 'fill-blank',
        title: 'Compléter avec un COD ou un COI adapté',
        instruction: 'Complète chaque phrase pour qu’elle ait un complément d’objet correct.',
        items: [
          {
            before: 'L’élève raconte toute l’histoire ',
            after: ' maîtresse.',
            answer: 'à la',
            choices: ['à la', 'la', 'de la'],
            explanation: 'On raconte quelque chose À quelqu’un → « à la maîtresse » (COI).',
          },
          {
            before: 'Les camarades accueillent ',
            after: ' avec le sourire.',
            answer: 'le nouvel élève',
            choices: ['le nouvel élève', 'au nouvel élève', 'du nouvel élève'],
            explanation: '« accueillir » se construit directement avec un COD : « le nouvel élève ».',
          },
          {
            before: 'Nous discutons ',
            after: ' pour mieux le combattre.',
            answer: 'du harcèlement',
            choices: ['le harcèlement', 'du harcèlement', 'au harcèlement'],
            explanation: 'On discute DE quelque chose → « du harcèlement » (COI).',
          },
        ],
      },
      {
        id: 'ch12-ex5',
        type: 'match',
        title: 'Relier chaque verbe à son complément d’objet',
        instruction: 'Associe chaque début de phrase au complément d’objet qui le complète.',
        leftTitle: 'Sujet + Verbe',
        rightTitle: 'Complément d’objet',
        pairs: [
          {
            left: 'Elle soutient',
            right: 'son camarade isolé (COD)',
            explanation: 'Soutenir quelqu’un → COD.',
          },
          {
            left: 'Il obéit',
            right: 'aux règles de respect (COI)',
            explanation: 'Obéir à quelque chose → COI.',
          },
          {
            left: 'Nous parlons',
            right: 'de notre projet d’entraide (COI)',
            explanation: 'Parler de quelque chose → COI.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 13 : Les compléments circonstanciels
  // =========================================================================
  {
    id: 13,
    themeId: 'grammaire',
    subsection: 'Les fonctions',
    title: 'Les compléments circonstanciels',
    pageRef: 36,
    summary: 'Reconnaître les compléments circonstanciels de lieu (CCL), de temps (CCT) et de manière (CCM).',
    badge: {
      id: 'badge-ch-13',
      name: 'Observateur des Circonstances',
      motto: 'Je sais dire où, quand et comment agir avec bienveillance.',
      icon: 'compass',
    },
    lesson: {
      intro:
        'Les compléments circonstanciels (CC) précisent les circonstances de l’action : le lieu, le temps ou la manière. Ils peuvent le plus souvent être déplacés ou supprimés !',
      rules: [
        {
          title: 'Complément circonstanciel de lieu (CCL)',
          content:
            'Il répond à la question « Où ? » : dans la cour, près du banc, à la cantine, sur Internet.',
        },
        {
          title: 'Complément circonstanciel de temps (CCT)',
          content:
            'Il répond à la question « Quand ? » : chaque matin, pendant la récréation, dès aujourd’hui.',
        },
        {
          title: 'Complément circonstanciel de manière (CCM)',
          content:
            'Il répond à la question « Comment ? » : avec douceur, calmement, sans crier.',
        },
      ],
      examples: [
        {
          sentence: 'Pendant la récréation, les élèves jouent ensemble dans la cour.',
          highlight: 'Pendant la récréation / dans la cour',
          note: 'CCT (Quand ?) + CCL (Où ?). On peut les déplacer dans la phrase.',
        },
        {
          sentence: 'L’adulte règle le conflit avec bienveillance.',
          highlight: 'avec bienveillance',
          note: 'CCM : comment l’adulte règle-t-il le conflit ? Avec bienveillance.',
        },
      ],
      tip: 'Pour vérifier que c’est un complément circonstanciel, essaie de le déplacer au début de la phrase ! Si la phrase reste correcte, c’est gagné !',
      civicNote:
        'Le harcèlement peut avoir lieu dans la cour, mais aussi sur les écrans (cyberharcèlement) : savoir préciser où et quand aide l’adulte à intervenir vite.',
    },
    exercises: [
      {
        id: 'ch13-ex1',
        type: 'classify',
        title: 'Lieu, Temps ou Manière ?',
        instruction: 'Classe chaque complément circonstanciel dans la bonne colonne.',
        categories: ['Lieu (Où ?)', 'Temps (Quand ?)', 'Manière (Comment ?)'],
        items: [
          {
            text: 'dans la cour de récréation',
            categoryIndex: 0,
            explanation: 'Répond à « Où ? » → Complément circonstanciel de lieu.',
          },
          {
            text: 'dès le premier jour',
            categoryIndex: 1,
            explanation: 'Répond à « Quand ? » → Complément circonstanciel de temps.',
          },
          {
            text: 'avec beaucoup de respect',
            categoryIndex: 2,
            explanation: 'Répond à « Comment ? » → Complément circonstanciel de manière.',
          },
          {
            text: 'sur les réseaux sociaux',
            categoryIndex: 0,
            explanation: 'Répond à « Où ? » → Complément circonstanciel de lieu.',
          },
        ],
      },
      {
        id: 'ch13-ex2',
        type: 'word-click',
        title: 'Repérer le complément circonstanciel',
        instruction: 'Clique sur le complément circonstanciel demandé dans chaque phrase.',
        items: [
          {
            sentence: 'Chaque matin, Tom salue ses voisins.',
            targetWords: ['Chaque', 'matin'],
            explanation: '« Chaque matin » est le complément circonstanciel de temps (Quand ?).',
          },
          {
            sentence: 'Lina répond calmement aux provocations.',
            targetWords: ['calmement'],
            explanation: '« calmement » indique comment elle répond (CCM).',
          },
          {
            sentence: 'Les enfants discutent ici.',
            targetWords: ['ici'],
            explanation: '« ici » indique le lieu (CCL).',
          },
        ],
      },
      {
        id: 'ch13-ex3',
        type: 'choice',
        title: 'Distinguons COD et Complément circonstanciel',
        instruction: 'Indique si le groupe entre guillemets peut être supprimé (CC) ou est indispensable (COD).',
        items: [
          {
            prompt: '« Les élèves débattent "dans la bibliothèque". »',
            options: ['Complément circonstanciel de lieu', 'COD'],
            correctIndex: 0,
            explanation: 'On peut le déplacer et il répond à « Où ? » → CCL.',
          },
          {
            prompt: '« Maël défend "son ami". »',
            options: ['Complément circonstanciel', 'COD'],
            correctIndex: 1,
            explanation: 'On ne peut pas déplacer « son ami » ; il répond à « qui ? » → COD.',
          },
          {
            prompt: '« "À midi", nous invitons le nouvel élève à notre table. »',
            options: ['Complément circonstanciel de temps', 'COD'],
            correctIndex: 0,
            explanation: '« À midi » répond à « Quand ? » → CCT.',
          },
        ],
      },
      {
        id: 'ch13-ex4',
        type: 'fill-blank',
        title: 'Compléter avec la bonne circonstance',
        instruction: 'Choisis le complément circonstanciel qui répond à la question entre parenthèses.',
        items: [
          {
            before: '(Comment ?) Le témoin explique les faits ',
            after: '.',
            answer: 'courageusement',
            choices: ['courageusement', 'dans le couloir', 'hier'],
            explanation: '« courageusement » répond à « Comment ? » (CCM).',
          },
          {
            before: '(Quand ?) ',
            after: ', la classe fête la journée de la bienveillance.',
            answer: 'Jeudi',
            choices: ['Jeudi', 'Avec joie', 'Sous le préau'],
            explanation: '« Jeudi » indique le moment (CCT).',
          },
          {
            before: '(Où ?) Les enfants jouent au ballon ',
            after: '.',
            answer: 'sous le préau',
            choices: ['sous le préau', 'tous les jours', 'gentiment'],
            explanation: '« sous le préau » indique le lieu (CCL).',
          },
        ],
      },
      {
        id: 'ch13-ex5',
        type: 'match',
        title: 'Associer chaque question à son complément',
        instruction: 'Relie chaque question circonstancielle au bon groupe de mots.',
        leftTitle: 'Question',
        rightTitle: 'Complément circonstanciel',
        pairs: [
          {
            left: 'Où ? (Lieu)',
            right: 'près du banc de l’amitié',
            explanation: 'Précise le lieu de la scène.',
          },
          {
            left: 'Quand ? (Temps)',
            right: 'pendant la pause de midi',
            explanation: 'Précise le moment de la scène.',
          },
          {
            left: 'Comment ? (Manière)',
            right: 'sans hausser la voix',
            explanation: 'Précise la manière de parler.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 14 : Les constituants d'une phrase
  // =========================================================================
  {
    id: 14,
    themeId: 'grammaire',
    subsection: 'Les fonctions',
    title: 'Les constituants d’une phrase',
    pageRef: 38,
    summary: 'Analyser une phrase complète en distinguant groupe sujet, groupe verbal et compléments circonstanciels.',
    badge: {
      id: 'badge-ch-14',
      name: 'Stratège de la Phrase',
      motto: 'Je comprends l’équilibre de tous les groupes dans la phrase.',
      icon: 'star',
    },
    lesson: {
      intro:
        'Une phrase bien construite est comme une équipe où chaque groupe a un rôle précis : le groupe sujet (GS), le groupe verbal (GV) et parfois un ou plusieurs compléments circonstanciels (CC).',
      rules: [
        {
          title: 'Les constituants obligatoires',
          content:
            'Le groupe sujet (de qui on parle) et le groupe verbal (le verbe et ses compléments d’objet indispensables) forment le noyau minimal de la phrase.',
        },
        {
          title: 'Les constituants facultatifs',
          content:
            'Les compléments circonstanciels (de temps, de lieu, de manière) enrichissent la phrase mais peuvent être supprimés ou déplacés.',
        },
      ],
      examples: [
        {
          sentence: 'Chaque semaine, / notre classe / organise un conseil d’entraide.',
          highlight: 'CCT / GS / GV',
          note: 'Phrase minimale : « Notre classe organise un conseil d’entraide. »',
        },
        {
          sentence: 'Les témoins / protègent leur ami / avec courage.',
          highlight: 'GS / GV / CCM',
          note: '« Les témoins » = GS ; « protègent leur ami » = GV ; « avec courage » = CCM.',
        },
      ],
      tip: 'Pour trouver la phrase minimale, enlève tous les compléments circonstanciels déplaçables et garde uniquement le Sujet + le Verbe (et son COD/COI).',
      civicNote:
        'Comme dans une phrase où chaque constituant a sa place, chaque élève a sa place dans la classe !',
    },
    exercises: [
      {
        id: 'ch14-ex1',
        type: 'choice',
        title: 'Identifier la fonction du groupe',
        instruction: 'Dans chaque phrase, trouve la fonction du groupe entre guillemets.',
        items: [
          {
            prompt: '« "Ce matin", les délégués présentent le projet. »',
            options: ['Groupe sujet', 'Groupe verbal', 'Complément circonstanciel'],
            correctIndex: 2,
            explanation: '« Ce matin » est déplaçable et indique le temps → CC de temps.',
          },
          {
            prompt: '« Dans la cour, "les camarades" forment un cercle. »',
            options: ['Groupe sujet', 'Groupe verbal', 'Complément circonstanciel'],
            correctIndex: 0,
            explanation: 'Ce sont « les camarades » qui forment un cercle → Groupe sujet.',
          },
          {
            prompt: '« Zoé "rassure le nouvel élève" avec un grand sourire. »',
            options: ['Groupe sujet', 'Groupe verbal', 'Complément circonstanciel'],
            correctIndex: 1,
            explanation: 'Il contient le verbe et son COD : c’est le groupe verbal.',
          },
        ],
      },
      {
        id: 'ch14-ex2',
        type: 'classify',
        title: 'Indispensable ou supprimable ?',
        instruction: 'Indique si le groupe entre guillemets est indispensable (GS/GV) ou facultatif (CC).',
        categories: ['Indispensable (GS ou GV)', 'Facultatif (CC)'],
        items: [
          {
            text: 'L’enseignante écoute les élèves « attentivement ».',
            categoryIndex: 1,
            explanation: '« attentivement » est un CC de manière : on peut le supprimer.',
          },
          {
            text: '« L’enseignante » écoute les élèves attentivement.',
            categoryIndex: 0,
            explanation: 'C’est le groupe sujet : on ne peut pas le supprimer.',
          },
          {
            text: 'Nous accueillons « notre voisin » dans la cour.',
            categoryIndex: 0,
            explanation: '« notre voisin » est le COD dans le groupe verbal : indispensable.',
          },
          {
            text: 'Nous accueillons notre voisin « dans la cour ».',
            categoryIndex: 1,
            explanation: '« dans la cour » est un CC de lieu : facultatif.',
          },
        ],
      },
      {
        id: 'ch14-ex3',
        type: 'word-click',
        title: 'Repérer le verbe au cœur du groupe verbal',
        instruction: 'Clique sur le verbe conjugué qui dirige le groupe verbal de chaque phrase.',
        items: [
          {
            sentence: 'Hier, toute la classe a parlé du respect.',
            targetWords: ['a', 'parlé'],
            explanation: '« a parlé » est le verbe au passé composé au cœur du groupe verbal.',
          },
          {
            sentence: 'Avec gentillesse, Maïa invite Yassine.',
            targetWords: ['invite'],
            explanation: '« invite » est le verbe du groupe verbal « invite Yassine ».',
          },
          {
            sentence: 'Dans le couloir, les élèves marchent calmement.',
            targetWords: ['marchent'],
            explanation: '« marchent » est le verbe conjugué de la phrase.',
          },
        ],
      },
      {
        id: 'ch14-ex4',
        type: 'fill-blank',
        title: 'Reconstituer la phrase minimale',
        instruction: 'Complète la phrase minimale (en gardant seulement GS + GV).',
        items: [
          {
            before: '« Le mardi, les élèves préparent une affiche dans la salle. » → Phrase minimale : Les élèves ',
            after: '.',
            answer: 'préparent une affiche',
            choices: ['préparent une affiche', 'le mardi', 'dans la salle'],
            explanation: 'On enlève les CC (« Le mardi » et « dans la salle ») et on garde le GV.',
          },
          {
            before: '« Sans hésiter, Léo aide sa voisine. » → Phrase minimale : ',
            after: ' aide sa voisine.',
            answer: 'Léo',
            choices: ['Léo', 'Sans hésiter', 'Sans hésiter, Léo'],
            explanation: 'On supprime le CCM « Sans hésiter » pour garder « Léo aide sa voisine ».',
          },
          {
            before: '« À la cantine, Nina partage sa table avec joie. » → Phrase minimale : Nina ',
            after: '.',
            answer: 'partage sa table',
            choices: ['partage sa table', 'à la cantine', 'avec joie'],
            explanation: '« partage sa table » est le groupe verbal indispensable.',
          },
        ],
      },
      {
        id: 'ch14-ex5',
        type: 'match',
        title: 'Assembler les trois constituants',
        instruction: 'Associe chaque étiquette grammaticale au bon morceau de la phrase : « Demain, notre groupe présentera sa charte. »',
        leftTitle: 'Constituant',
        rightTitle: 'Morceau de la phrase',
        pairs: [
          {
            left: 'Complément circonstanciel de temps',
            right: 'Demain',
            explanation: '« Demain » répond à « Quand ? » et peut être déplacé.',
          },
          {
            left: 'Groupe sujet (GS)',
            right: 'notre groupe',
            explanation: 'C’est « notre groupe » qui présentera la charte.',
          },
          {
            left: 'Groupe verbal (GV)',
            right: 'présentera sa charte',
            explanation: 'Contient le verbe « présentera » et son COD « sa charte ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 15 : Les adverbes
  // =========================================================================
  {
    id: 15,
    themeId: 'grammaire',
    subsection: 'Les mots invariables',
    title: 'Les adverbes',
    pageRef: 40,
    summary: 'Reconnaître les adverbes (mots invariables) qui précisent le sens d’un verbe, d’un adjectif ou d’une phrase.',
    badge: {
      id: 'badge-ch-15',
      name: 'Nuance & Douceur',
      motto: 'J’emploie des adverbes précis pour exprimer des attitudes apaisées.',
      icon: 'feather',
    },
    lesson: {
      intro:
        'L’adverbe est un mot INVARIABLE : il s’écrit toujours de la même façon, quel que soit le genre ou le nombre des autres mots de la phrase.',
      rules: [
        {
          title: 'Ce que précise un adverbe',
          content:
            'Il peut indiquer la manière (doucement, gentiment, vite), le temps (toujours, jamais, bientôt, aujourd’hui), le lieu (ici, partout, loin) ou la quantité/intensité (très, trop, beaucoup, assez).',
        },
        {
          title: 'Le rôle de l’adverbe',
          content:
            'Il modifie le sens d’un verbe (« Il parle calmement »), d’un adjectif (« Elle est très courageuse ») ou d’un autre adverbe (« Il réagit très vite »).',
        },
      ],
      examples: [
        {
          sentence: 'Les délégués écoutent patiemment chaque témoignage.',
          highlight: 'patiemment',
          note: '« patiemment » est un adverbe de manière invariable.',
        },
        {
          sentence: 'Nous ne laissons jamais un ami tout seul.',
          highlight: 'jamais',
          note: '« jamais » est un adverbe de négation/temps invariable.',
        },
      ],
      tip: 'Beaucoup d’adverbes de manière se terminent par -ment (calmement, poliment, sincèrement). Ils ne prennent jamais de -s au pluriel !',
      civicNote:
        'Agir « vite », écouter « attentivement » et parler « respectueusement » : les adverbes décrivent exactement les bons gestes face au harcèlement !',
    },
    exercises: [
      {
        id: 'ch15-ex1',
        type: 'word-click',
        title: 'Repérer l’adverbe invariable',
        instruction: 'Clique sur l’adverbe dans chaque phrase.',
        items: [
          {
            sentence: 'Lina rassure doucement son camarade.',
            targetWords: ['doucement'],
            explanation: '« doucement » est un adverbe de manière invariable.',
          },
          {
            sentence: 'Aujourd’hui, nous célébrons le respect.',
            targetWords: ['Aujourd’hui'],
            explanation: '« Aujourd’hui » est un adverbe de temps.',
          },
          {
            sentence: 'Ce message est très encourageant.',
            targetWords: ['très'],
            explanation: '« très » est un adverbe d’intensité qui précise « encourageant ».',
          },
        ],
      },
      {
        id: 'ch15-ex2',
        type: 'classify',
        title: 'Temps, Lieu, Manière ou Intensité ?',
        instruction: 'Range chaque adverbe dans la bonne catégorie.',
        categories: ['Manière', 'Temps', 'Lieu'],
        items: [
          {
            text: 'poliment',
            categoryIndex: 0,
            explanation: 'Indique comment on parle : adverbe de manière.',
          },
          {
            text: 'bientôt',
            categoryIndex: 1,
            explanation: 'Indique quand cela arrive : adverbe de temps.',
          },
          {
            text: 'partout',
            categoryIndex: 2,
            explanation: 'Indique où cela se passe : adverbe de lieu.',
          },
          {
            text: 'ensemble',
            categoryIndex: 0,
            explanation: 'Indique de quelle manière on agit : adverbe de manière.',
          },
        ],
      },
      {
        id: 'ch15-ex3',
        type: 'fill-blank',
        title: 'Choisir le bon adverbe invariable',
        instruction: 'Complète chaque phrase avec l’adverbe qui convient.',
        items: [
          {
            before: 'Face à une injustice, il faut réagir ',
            after: ' en prévenant un adulte.',
            answer: 'vite',
            choices: ['vite', 'vites', 'rapide'],
            explanation: '« vite » est un adverbe invariable (jamais de -s).',
          },
          {
            before: 'Ces élèves sont ',
            after: ' heureux de retrouver la paix dans la cour.',
            answer: 'très',
            choices: ['très', 'beaucoup', 'demain'],
            explanation: 'Devant un adjectif (« heureux »), on emploie « très ».',
          },
          {
            before: 'Nous devons ',
            after: ' respecter la vie privée des autres en ligne.',
            answer: 'toujours',
            choices: ['toujours', 'toujour', 'loin'],
            explanation: '« toujours » s’écrit invariablement avec un -s final.',
          },
        ],
      },
      {
        id: 'ch15-ex4',
        type: 'choice',
        title: 'Adverbe ou adjectif ?',
        instruction: 'Indique la nature du mot entre guillemets (rappel : l’adjectif s’accorde, l’adverbe est invariable).',
        items: [
          {
            prompt: '« Les médiateurs parlent "calmement". »',
            options: ['Adverbe invariable', 'Adjectif qualificatif'],
            correctIndex: 0,
            explanation: '« calmement » précise le verbe « parlent » et ne s’accorde pas.',
          },
          {
            prompt: '« Les médiateurs restent "calmes". »',
            options: ['Adverbe invariable', 'Adjectif qualificatif'],
            correctIndex: 1,
            explanation: '« calmes » s’accorde au pluriel avec « médiateurs » : c’est un adjectif.',
          },
          {
            prompt: '« Il aide "souvent" ses camarades. »',
            options: ['Adverbe invariable', 'Adjectif qualificatif'],
            correctIndex: 0,
            explanation: '« souvent » est un adverbe de temps invariable.',
          },
        ],
      },
      {
        id: 'ch15-ex5',
        type: 'match',
        title: 'Former l’adverbe à partir de l’adjectif',
        instruction: 'Relie chaque adjectif à l’adverbe de manière correspondant.',
        leftTitle: 'Adjectif',
        rightTitle: 'Adverbe',
        pairs: [
          {
            left: 'doux / douce',
            right: 'doucement',
            explanation: 'Féminin « douce » + -ment → « doucement ».',
          },
          {
            left: 'courageux / courageuse',
            right: 'courageusement',
            explanation: 'Féminin « courageuse » + -ment → « courageusement ».',
          },
          {
            left: 'sincère',
            right: 'sincèrement',
            explanation: '« sincère » + -ment → « sincèrement ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 16 : Les conjonctions de coordination
  // =========================================================================
  {
    id: 16,
    themeId: 'grammaire',
    subsection: 'Les mots invariables',
    title: 'Les conjonctions de coordination',
    pageRef: 42,
    summary: 'Connaître et employer les sept conjonctions de coordination : mais, ou, et, donc, or, ni, car.',
    badge: {
      id: 'badge-ch-16',
      name: 'Lien d’Amitié',
      motto: 'Je relie mes idées avec logique grâce aux 7 conjonctions.',
      icon: 'heart',
    },
    lesson: {
      intro:
        'Les conjonctions de coordination sont de petits mots invariables qui relient deux mots, deux groupes de mots ou deux phrases en précisant le lien logique entre eux.',
      rules: [
        {
          title: 'La phrase magique pour les retenir !',
          content:
            'Il y en a sept : mais, ou, et, donc, or, ni, car. Retiens la phrase astuce : « Mais où est donc Ornicar ? »',
        },
        {
          title: 'Le sens de chaque conjonction',
          content:
            '« et » (addition), « mais / or » (opposition), « ou » (choix), « car » (cause/explication), « donc » (conséquence), « ni » (négation).',
        },
      ],
      examples: [
        {
          sentence: 'J’ai prévenu la maîtresse car mon ami se faisait embêter.',
          highlight: 'car',
          note: '« car » explique la cause de mon action.',
        },
        {
          sentence: 'Nous sommes différents mais nous nous respectons tous.',
          highlight: 'mais',
          note: '« mais » exprime une opposition constructive.',
        },
      ],
      tip: 'Ne confonds pas « ou » (le choix, sans accent : « jouer ou discuter ») et « où » (le lieu, avec accent : « où es-tu ? »).',
      civicNote:
        'Expliquer son ressenti avec « car » et chercher une solution avec « donc » permet de transformer un conflit en dialogue !',
    },
    exercises: [
      {
        id: 'ch16-ex1',
        type: 'word-click',
        title: 'Repérer la conjonction de coordination',
        instruction: 'Clique sur la conjonction de coordination (mais, ou, et, donc, or, ni, car) dans chaque phrase.',
        items: [
          {
            sentence: 'Il avait peur mais il a osé en parler.',
            targetWords: ['mais'],
            explanation: '« mais » relie les deux propositions en marquant une opposition.',
          },
          {
            sentence: 'Nous sommes témoins donc nous réagissons.',
            targetWords: ['donc'],
            explanation: '« donc » indique la conséquence.',
          },
          {
            sentence: 'Je ne tolère ni les coups ni les moqueries.',
            targetWords: ['ni', 'ni'],
            explanation: '« ni » est la conjonction de coordination utilisée à la forme négative.',
          },
        ],
      },
      {
        id: 'ch16-ex2',
        type: 'fill-blank',
        title: 'Choisir la conjonction logique',
        instruction: 'Complète chaque phrase avec la bonne conjonction de coordination.',
        items: [
          {
            before: 'Léo s’est confié à sa maman ',
            after: ' il se sentait triste depuis lundi.',
            answer: 'car',
            choices: ['car', 'ou', 'ni'],
            explanation: 'On donne la cause de sa démarche → « car ».',
          },
          {
            before: 'Le groupe a discuté calmement, ',
            after: ' le problème a été résolu.',
            answer: 'donc',
            choices: ['donc', 'mais', 'ni'],
            explanation: 'On exprime la conséquence → « donc ».',
          },
          {
            before: 'Préfères-tu jouer à la balle ',
            after: ' dessiner avec nous ?',
            answer: 'ou',
            choices: ['ou', 'car', 'donc'],
            explanation: 'On propose un choix → « ou ».',
          },
        ],
      },
      {
        id: 'ch16-ex3',
        type: 'choice',
        title: 'Quel sens exprime la conjonction ?',
        instruction: 'Identifie le lien logique exprimé par la conjonction entre guillemets.',
        items: [
          {
            prompt: '« Samir "et" Clara accueillent le nouvel élève. »',
            options: ['Une addition', 'Une opposition', 'Une cause'],
            correctIndex: 0,
            explanation: '« et » relie deux personnes qui agissent ensemble (addition).',
          },
          {
            prompt: '« Ce surnom semblait drôle à certains, "mais" il blessait vraiment Tom. »',
            options: ['Un choix', 'Une opposition', 'Une conséquence'],
            correctIndex: 1,
            explanation: '« mais » marque l’opposition entre l’apparence et la réalité.',
          },
          {
            prompt: '« Parler à un adulte n’est pas rapporter, "car" c’est protéger quelqu’un en danger. »',
            options: ['Une cause / explication', 'Un choix', 'Une négation'],
            correctIndex: 0,
            explanation: '« car » introduit une explication essentielle contre le harcèlement.',
          },
        ],
      },
      {
        id: 'ch16-ex4',
        type: 'classify',
        title: 'Conjonction de coordination ou autre mot ?',
        instruction: 'Trie ces mots : font-ils partie de « mais, ou, et, donc, or, ni, car » ?',
        categories: ['Conjonction de coordination', 'Autre mot invariable'],
        items: [
          {
            text: 'donc',
            categoryIndex: 0,
            explanation: '« donc » fait partie des 7 conjonctions de coordination.',
          },
          {
            text: 'doucement',
            categoryIndex: 1,
            explanation: '« doucement » est un adverbe, pas une conjonction.',
          },
          {
            text: 'car',
            categoryIndex: 0,
            explanation: '« car » est une conjonction de coordination.',
          },
          {
            text: 'toujours',
            categoryIndex: 1,
            explanation: '« toujours » est un adverbe de temps.',
          },
        ],
      },
      {
        id: 'ch16-ex5',
        type: 'match',
        title: 'Relier chaque conjonction à son rôle',
        instruction: 'Associe chaque conjonction de coordination à ce qu’elle exprime.',
        leftTitle: 'Conjonction',
        rightTitle: 'Rôle',
        pairs: [
          {
            left: 'et',
            right: 'Ajouter un élément',
            explanation: 'Ex : respect et amitié.',
          },
          {
            left: 'mais',
            right: 'Marquer une opposition',
            explanation: 'Ex : timide mais courageux.',
          },
          {
            left: 'car',
            right: 'Expliquer la cause',
            explanation: 'Ex : j’interviens car c’est injuste.',
          },
          {
            left: 'donc',
            right: 'Annoncer la conséquence',
            explanation: 'Ex : il a demandé de l’aide donc il va mieux.',
          },
        ],
      },
    ],
  },
];
