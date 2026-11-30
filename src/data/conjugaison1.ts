import type { Chapter } from '../types/curriculum';

export const CONJUGAISON_PART_1: Chapter[] = [
  // =========================================================================
  // CHAPITRE 17 : L'infinitif du verbe et les trois groupes de conjugaison
  // =========================================================================
  {
    id: 17,
    themeId: 'conjugaison',
    subsection: 'Le verbe',
    title: 'L’infinitif du verbe et les trois groupes de conjugaison',
    pageRef: 50,
    summary: 'Retrouver l’infinitif d’un verbe conjugué et classer les verbes dans le 1er, le 2e ou le 3e groupe.',
    badge: {
      id: 'badge-ch-17',
      name: 'Classeur des Trois Groupes',
      motto: 'Je reconnais l’infinitif et le groupe de chaque verbe d’entraide.',
      icon: 'compass',
    },
    lesson: {
      intro:
        'L’infinitif est le « nom » du verbe tel qu’on le trouve dans le dictionnaire. En français, on classe presque tous les verbes dans trois grands groupes de conjugaison.',
      rules: [
        {
          title: 'Le 1er groupe (-er)',
          content:
            'Tous les verbes terminés par -er à l’infinitif (aider, écouter, partager, respecter), SAUF le verbe « aller » qui appartient au 3e groupe !',
        },
        {
          title: 'Le 2e groupe (-ir / -issons)',
          content:
            'Les verbes en -ir qui font « -issons » avec « nous » au présent : agir (nous agissons), réfléchir (nous réfléchissons), grandir (nous grandissons).',
        },
        {
          title: 'Le 3e groupe',
          content:
            'Tous les autres verbes : « aller », les autres verbes en -ir (venir, partir, offrir), les verbes en -oir (voir, pouvoir, vouloir) et en -re (dire, faire, prendre, défendre). Note : être et avoir sont des auxiliaires à part.',
        },
      ],
      examples: [
        {
          sentence: 'Nous réfléchissons avant d’envoyer un message.',
          highlight: 'réfléchissons → réfléchir',
          note: 'Se termine par -ir et fait « -issons » avec nous : 2e groupe !',
        },
        {
          sentence: 'Tu défends ton camarade face aux moqueries.',
          highlight: 'défends → défendre',
          note: 'Se termine par -re : 3e groupe !',
        },
      ],
      tip: 'Pour retrouver l’infinitif d’un verbe conjugué, utilise la formule « Il faut + ... » : « Il écoute » → « Il faut écouter ».',
      civicNote:
        'Aider (1er groupe), agir (2e groupe) et défendre (3e groupe) : tous les groupes de verbes servent à construire une école bienveillante !',
    },
    exercises: [
      {
        id: 'ch17-ex1',
        type: 'classify',
        title: 'Classer les verbes dans les 3 groupes',
        instruction: 'Range chaque verbe à l’infinitif dans son groupe de conjugaison.',
        categories: ['1er groupe', '2e groupe', '3e groupe'],
        items: [
          {
            text: 'consoler',
            categoryIndex: 0,
            explanation: 'Se termine par -er (différent de « aller ») → 1er groupe.',
          },
          {
            text: 'agir',
            categoryIndex: 1,
            explanation: 'En -ir et fait « nous agissons » → 2e groupe.',
          },
          {
            text: 'aller',
            categoryIndex: 2,
            explanation: 'Piège classique ! « aller » est irrégulier et appartient au 3e groupe.',
          },
          {
            text: 'venir',
            categoryIndex: 2,
            explanation: 'On dit « nous venons » (et non « venissons ») → 3e groupe.',
          },
        ],
      },
      {
        id: 'ch17-ex2',
        type: 'choice',
        title: 'Piège du 2e ou du 3e groupe en -ir',
        instruction: 'Dis si chaque verbe en -ir appartient au 2e ou au 3e groupe (teste avec « nous » !).',
        items: [
          {
            prompt: '« choisir » (de belles paroles)',
            options: ['2e groupe (nous choisissons)', '3e groupe'],
            correctIndex: 0,
            explanation: 'On dit « nous choisissons » → 2e groupe.',
          },
          {
            prompt: '« offrir » (son amitié)',
            options: ['2e groupe', '3e groupe (nous offrons)'],
            correctIndex: 1,
            explanation: 'On dit « nous offrons » (pas -issons) → 3e groupe.',
          },
          {
            prompt: '« réunir » (tous les camarades)',
            options: ['2e groupe (nous réunissons)', '3e groupe'],
            correctIndex: 0,
            explanation: 'On dit « nous réunissons » → 2e groupe.',
          },
        ],
      },
      {
        id: 'ch17-ex3',
        type: 'fill-blank',
        title: 'Retrouver l’infinitif avec « Il faut... »',
        instruction: 'Écris ou choisis l’infinitif du verbe conjugué dans la phrase.',
        items: [
          {
            before: '« Tu protèges ton voisin. » → Infinitif : ',
            after: '',
            answer: 'protéger',
            choices: ['protéger', 'protège', 'protection'],
            explanation: 'Il faut « protéger » (1er groupe).',
          },
          {
            before: '« Ils disent non aux insultes. » → Infinitif : ',
            after: '',
            answer: 'dire',
            choices: ['dire', 'diser', 'disent'],
            explanation: 'Il faut « dire » (3e groupe).',
          },
          {
            before: '« Nous applaudissons ce geste courageux. » → Infinitif : ',
            after: '',
            answer: 'applaudir',
            choices: ['applaudir', 'applauder', 'applaudissons'],
            explanation: 'Il faut « applaudir » (2e groupe).',
          },
        ],
      },
      {
        id: 'ch17-ex4',
        type: 'word-click',
        title: 'Repérer les verbes à l’infinitif',
        instruction: 'Clique sur le verbe à l’infinitif dans chaque conseil de la charte de classe.',
        items: [
          {
            sentence: 'Il faut écouter son camarade sans le couper.',
            targetWords: ['écouter', 'couper'],
            explanation: '« écouter » et « couper » sont deux infinitifs du 1er groupe.',
          },
          {
            sentence: 'On doit réagir vite face aux moqueries.',
            targetWords: ['réagir'],
            explanation: '« réagir » est un infinitif du 2e groupe.',
          },
          {
            sentence: 'Chacun peut défendre un ami isolé.',
            targetWords: ['défendre'],
            explanation: '« défendre » est un infinitif du 3e groupe.',
          },
        ],
      },
      {
        id: 'ch17-ex5',
        type: 'match',
        title: 'Relier la forme conjuguée à son infinitif',
        instruction: 'Associe chaque verbe conjugué à son infinitif.',
        leftTitle: 'Forme conjuguée',
        rightTitle: 'Infinitif',
        pairs: [
          {
            left: 'nous faisons',
            right: 'faire (3e groupe)',
            explanation: '« faisons » vient de « faire ».',
          },
          {
            left: 'vous grandissez',
            right: 'grandir (2e groupe)',
            explanation: '« grandissez » vient de « grandir ».',
          },
          {
            left: 'ils rassurent',
            right: 'rassurer (1er groupe)',
            explanation: '« rassurent » vient de « rassurer ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 18 : La conjugaison du verbe
  // =========================================================================
  {
    id: 18,
    themeId: 'conjugaison',
    subsection: 'Le verbe',
    title: 'La conjugaison du verbe',
    pageRef: 52,
    summary: 'Comprendre que le verbe varie selon le temps (passé, présent, futur) et la personne, avec un radical et une terminaison.',
    badge: {
      id: 'badge-ch-18',
      name: 'Horloger des Temps',
      motto: 'Je distingue le passé, le présent et le futur avec précision.',
      icon: 'sun',
    },
    lesson: {
      intro:
        'Un verbe conjugué se compose de deux parties : le radical (qui porte le sens du verbe) et la terminaison (qui change selon le sujet et le temps).',
      rules: [
        {
          title: 'Les trois grandes époques',
          content:
            'Le passé (hier, avant), le présent (aujourd’hui, en ce moment) et le futur (demain, bientôt).',
        },
        {
          title: 'Radical et terminaison',
          content:
            'Dans « nous parl-ons » ou « ils aid-eront », le début (« parl- », « aid- ») est le radical et la fin (« -ons », « -eront ») est la terminaison.',
        },
        {
          title: 'Les six personnes de conjugaison',
          content:
            'Singulier : 1re (je), 2e (tu), 3e (il / elle / on). Pluriel : 1re (nous), 2e (vous), 3e (ils / elles).',
        },
      ],
      examples: [
        {
          sentence: 'Hier, Léo écoutait son ami. Aujourd’hui, il l’écoute. Demain, il l’écoutera.',
          highlight: 'écoutait / écoute / écoutera',
          note: 'Le radical « écout- » reste identique, seule la terminaison change avec le temps !',
        },
      ],
      tip: 'Utilise les repères temporels « Hier », « Maintenant » et « Demain » pour trouver immédiatement l’époque d’une phrase.',
      civicNote:
        'Même si un enfant a subi des moqueries hier (passé), en parler aujourd’hui (présent) permet de retrouver la sérénité demain (futur) !',
    },
    exercises: [
      {
        id: 'ch18-ex1',
        type: 'classify',
        title: 'Passé, Présent ou Futur ?',
        instruction: 'Situe chaque phrase sur la frise du temps.',
        categories: ['Passé', 'Présent', 'Futur'],
        items: [
          {
            text: 'Hier, Nora a prévenu le directeur.',
            categoryIndex: 0,
            explanation: '« Hier » et « a prévenu » indiquent le passé.',
          },
          {
            text: 'En ce moment, les élèves créent une boîte à mots doux.',
            categoryIndex: 1,
            explanation: '« En ce moment » et « créent » indiquent le présent.',
          },
          {
            text: 'La semaine prochaine, nous accueillerons un nouvel élève.',
            categoryIndex: 2,
            explanation: '« La semaine prochaine » et « accueillerons » indiquent le futur.',
          },
          {
            text: 'Autrefois, il n’osait pas demander de l’aide.',
            categoryIndex: 0,
            explanation: '« Autrefois » et « osait » marquent le passé.',
          },
        ],
      },
      {
        id: 'ch18-ex2',
        type: 'choice',
        title: 'Identifier radical et terminaison',
        instruction: 'Repère correctement la terminaison de chaque verbe.',
        items: [
          {
            prompt: 'Dans « nous respectons », quelle est la terminaison ?',
            options: ['-t', '-ons', '-tons'],
            correctIndex: 1,
            explanation: 'Radical « respect- » + terminaison « -ons ».',
          },
          {
            prompt: 'Dans « elles protégeront », quel est le radical ?',
            options: ['protég-', 'protéger-', 'eront'],
            correctIndex: 0,
            explanation: 'Le radical du verbe protéger est « protég- » (ou « protèg- »).',
          },
          {
            prompt: 'Quelle personne correspond au sujet « Maya et toi » ?',
            options: ['1re personne du pluriel (nous)', '2e personne du pluriel (vous)', '3e personne du pluriel (ils)'],
            correctIndex: 1,
            explanation: '« Maya et toi » = « vous » (2e personne du pluriel).',
          },
        ],
      },
      {
        id: 'ch18-ex3',
        type: 'fill-blank',
        title: 'Adapter le verbe au repère de temps',
        instruction: 'Choisis la forme conjuguée qui correspond au moment indiqué.',
        items: [
          {
            before: 'Demain, toute la classe ',
            after: ' la charte du respect.',
            answer: 'signera',
            choices: ['signait', 'signe', 'signera'],
            explanation: '« Demain » appelle le futur → « signera ».',
          },
          {
            before: 'Autrefois, Sami ',
            after: ' seul dans un coin de la cour.',
            answer: 'restait',
            choices: ['restait', 'reste', 'restera'],
            explanation: '« Autrefois » appelle le passé (imparfait) → « restait ».',
          },
          {
            before: 'Aujourd’hui, il ',
            after: ' joyeusement avec ses amis.',
            answer: 'joue',
            choices: ['jouait', 'joue', 'jouera'],
            explanation: '« Aujourd’hui » appelle le présent → « joue ».',
          },
        ],
      },
      {
        id: 'ch18-ex4',
        type: 'word-click',
        title: 'Repérer l’indicateur de temps',
        instruction: 'Clique sur le mot qui t’indique si la phrase est au passé, au présent ou au futur.',
        items: [
          {
            sentence: 'Bientôt, notre école fêtera la journée de l’amitié.',
            targetWords: ['Bientôt'],
            explanation: '« Bientôt » est un indicateur du futur.',
          },
          {
            sentence: 'Hier, les délégués ont résolu un malentendu.',
            targetWords: ['Hier'],
            explanation: '« Hier » est un indicateur du passé.',
          },
          {
            sentence: 'Maintenant, chacun se sent écouté.',
            targetWords: ['Maintenant'],
            explanation: '« Maintenant » est un indicateur du présent.',
          },
        ],
      },
      {
        id: 'ch18-ex5',
        type: 'match',
        title: 'Associer le sujet à la bonne personne grammaticale',
        instruction: 'Relie chaque sujet à sa personne de conjugaison.',
        leftTitle: 'Sujet',
        rightTitle: 'Personne de conjugaison',
        pairs: [
          {
            left: 'Mon ami et moi',
            right: '1re personne du pluriel (nous)',
            explanation: '« Mon ami et moi » peut être remplacé par « nous ».',
          },
          {
            left: 'Ta voisine et toi',
            right: '2e personne du pluriel (vous)',
            explanation: '« Ta voisine et toi » peut être remplacé par « vous ».',
          },
          {
            left: 'Les élèves de CM1',
            right: '3e personne du pluriel (ils/elles)',
            explanation: '« Les élèves » se remplace par « ils » ou « elles ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 19 : Les terminaisons régulières des verbes conjugués
  // =========================================================================
  {
    id: 19,
    themeId: 'conjugaison',
    subsection: 'Le verbe',
    title: 'Les terminaisons régulières des verbes conjugués',
    pageRef: 54,
    summary: 'Reconnaître les régularités des terminaisons selon la personne (tu → -s, nous → -ons, vous → -ez, ils/elles → -nt).',
    badge: {
      id: 'badge-ch-19',
      name: 'Expert des Terminaisons',
      motto: 'Je connais les grandes régularités qui guident ma conjugaison.',
      icon: 'star',
    },
    lesson: {
      intro:
        'Bonne nouvelle en conjugaison : même si les temps changent, les terminaisons suivent de grandes régularités selon la personne sujet !',
      rules: [
        {
          title: 'Avec « tu »',
          content:
            'Le verbe se termine presque toujours par un -s (tu aides, tu aidais, tu aideras) ou parfois -x (tu peux, tu veux).',
        },
        {
          title: 'Avec « nous » et « vous »',
          content:
            'Avec « nous », la terminaison est presque toujours -ons (nous parlons, nous agissions, nous irons). Avec « vous », c’est presque toujours -ez (vous écoutez, vous direz — exceptions : vous êtes, vous faites, vous dites).',
        },
        {
          title: 'Avec « ils » ou « elles »',
          content:
            'La terminaison finit TOUJOURS par -nt (ils soutiennent, elles aidaient, ils défendront). Attention : « -nt » est muet mais obligatoire !',
        },
      ],
      examples: [
        {
          sentence: 'Tu écoutes, nous agissons, vous rassurez, ils respectent.',
          highlight: '-s / -ons / -ez / -nt',
          note: 'Les quatre repères de personnes les plus fiables en français !',
        },
      ],
      tip: 'Ne mets JAMAIS un -s au bout d’un verbe avec « ils/elles » ! Un verbe au pluriel (3e personne) se termine par -nt, jamais par -s !',
      civicNote:
        'Avec « nous » (-ons) et « vous » (-ez), la conjugaison rappelle que la lutte contre le harcèlement est un travail d’équipe.',
    },
    exercises: [
      {
        id: 'ch19-ex1',
        type: 'match',
        title: 'Relier la personne à sa terminaison régulière',
        instruction: 'Associe chaque pronom sujet à sa terminaison habituelle.',
        leftTitle: 'Pronom sujet',
        rightTitle: 'Terminaison régulière',
        pairs: [
          {
            left: 'Tu',
            right: '-s (ou -x)',
            explanation: 'Avec « tu », on trouve presque toujours un -s final.',
          },
          {
            left: 'Nous',
            right: '-ons',
            explanation: 'Avec « nous », la terminaison régulière est -ons.',
          },
          {
            left: 'Vous',
            right: '-ez',
            explanation: 'Avec « vous », la terminaison régulière est -ez.',
          },
          {
            left: 'Ils / Elles',
            right: '-nt',
            explanation: 'À la 3e personne du pluriel, le verbe finit toujours par -nt.',
          },
        ],
      },
      {
        id: 'ch19-ex2',
        type: 'fill-blank',
        title: 'Choisir la bonne terminaison',
        instruction: 'Complète chaque verbe en respectant la terminaison régulière du sujet.',
        items: [
          {
            before: 'Les élèves refus',
            after: ' les rumeurs blessantes.',
            answer: 'ent',
            choices: ['e', 'es', 'ent'],
            explanation: 'Sujet pluriel « Les élèves » (= ils) → terminaison -ent.',
          },
          {
            before: 'Tu rassur',
            after: ' ton camarade avant le contrôle.',
            answer: 'es',
            choices: ['e', 'es', 'ent'],
            explanation: 'Avec « Tu », le verbe prend -es.',
          },
          {
            before: 'Vous écout',
            after: ' le témoignage avec sérieux.',
            answer: 'ez',
            choices: ['ons', 'ez', 'ent'],
            explanation: 'Avec « Vous », terminaison régulière -ez.',
          },
        ],
      },
      {
        id: 'ch19-ex3',
        type: 'choice',
        title: 'Débusquer l’intrus !',
        instruction: 'Parmi ces phrases, repère la forme verbale qui respecte la bonne terminaison.',
        items: [
          {
            prompt: 'Complète : « Tes camarades ___ un message gentil. »',
            options: ['écris', 'écrivent', 'écrivez'],
            correctIndex: 1,
            explanation: '« Tes camarades » = ils → terminaison -nt : « écrivent ».',
          },
          {
            prompt: 'Complète : « Nous ___ toujours ensemble à la récréation. »',
            options: ['jouons', 'jouez', 'jouent'],
            correctIndex: 0,
            explanation: '« Nous » appelle la terminaison -ons → « jouons ».',
          },
          {
            prompt: 'Complète : « Tu ___ dire non aux insultes. »',
            options: ['peut', 'peux', 'peuvent'],
            correctIndex: 1,
            explanation: 'Avec « Tu », le verbe « pouvoir » prend un -x → « peux ».',
          },
        ],
      },
      {
        id: 'ch19-ex4',
        type: 'classify',
        title: 'Singulier ou pluriel ?',
        instruction: 'Observe la terminaison de chaque verbe pour savoir s’il s’accorde au singulier ou au pluriel.',
        categories: ['Sujet singulier', 'Sujet pluriel'],
        items: [
          {
            text: 'protègent',
            categoryIndex: 1,
            explanation: 'Terminaison -ent → 3e personne du pluriel.',
          },
          {
            text: 'protèges',
            categoryIndex: 0,
            explanation: 'Terminaison -es → 2e personne du singulier (tu).',
          },
          {
            text: 'aidions',
            categoryIndex: 1,
            explanation: 'Terminaison -ions → 1re personne du pluriel (nous).',
          },
          {
            text: 'parlera',
            categoryIndex: 0,
            explanation: 'Terminaison -a → 3e personne du singulier (il/elle).',
          },
        ],
      },
      {
        id: 'ch19-ex5',
        type: 'word-click',
        title: 'Repérer les verbes au pluriel (-ons, -ez, -nt)',
        instruction: 'Clique sur le verbe conjugué au pluriel dans chaque phrase.',
        items: [
          {
            sentence: 'Les enfants soutiennent le nouvel élève.',
            targetWords: ['soutiennent'],
            explanation: '« soutiennent » finit par -nt (pluriel).',
          },
          {
            sentence: 'Nous organisons un jeu coopératif.',
            targetWords: ['organisons'],
            explanation: '« organisons » finit par -ons (pluriel).',
          },
          {
            sentence: 'Vous préparez une affiche pour la paix.',
            targetWords: ['préparez'],
            explanation: '« préparez » finit par -ez (pluriel).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 20 : Le présent des verbes du 1er groupe
  // =========================================================================
  {
    id: 20,
    themeId: 'conjugaison',
    subsection: 'Le présent',
    title: 'Le présent des verbes du 1er groupe',
    pageRef: 56,
    summary: 'Conjuguer au présent les verbes du 1er groupe (-e, -es, -e, -ons, -ez, -ent).',
    badge: {
      id: 'badge-ch-20',
      name: 'Allié du Présent',
      motto: 'Au présent, je conjugue des actions qui aident dès aujourd’hui.',
      icon: 'heart',
    },
    lesson: {
      intro:
        'Les verbes du 1er groupe (en -er, sauf aller) sont très réguliers au présent de l’indicatif !',
      rules: [
        {
          title: 'Les terminaisons du 1er groupe au présent',
          content:
            'On garde le radical de l’infinitif (sans -er) et on ajoute : je -e, tu -es, il/elle/on -e, nous -ons, vous -ez, ils/elles -ent.',
        },
        {
          title: 'Attention aux terminaisons muettes !',
          content:
            '« je parle », « tu parles », « il parle » et « ils parlent » se prononcent pareil, mais s’écrivent différemment selon le sujet !',
        },
      ],
      examples: [
        {
          sentence: 'J’écoute, tu écoutes, elle écoute, nous écoutons, vous écoutez, ils écoutent.',
          highlight: '-e, -es, -e, -ons, -ez, -ent',
          note: 'Les 6 terminaisons régulières du 1er groupe au présent.',
        },
      ],
      tip: 'Pense toujours à vérifier ton sujet avant d’écrire la fin d’un verbe en -er : « tu » → -es, « ils/elles » → -ent !',
      civicNote:
        'Aider, consoler, inviter, respecter : conjuguer ces verbes au présent, c’est agir tout de suite dans la cour !',
    },
    exercises: [
      {
        id: 'ch20-ex1',
        type: 'fill-blank',
        title: 'Conjuguer au présent (1er groupe)',
        instruction: 'Écris ou choisis la forme exacte du verbe au présent.',
        items: [
          {
            before: '(respecter) Nous ',
            after: ' chaque camarade de la classe.',
            answer: 'respectons',
            choices: ['respectons', 'respectez', 'respectent'],
            explanation: 'Avec « Nous », terminaison -ons → « respectons ».',
          },
          {
            before: '(inviter) Tu ',
            after: ' le nouvel élève à jouer au ballon.',
            answer: 'invites',
            choices: ['invite', 'invites', 'invitent'],
            explanation: 'Avec « Tu », terminaison -es → « invites ».',
          },
          {
            before: '(consoler) Les amis ',
            after: ' Maïa après une remarque méchante.',
            answer: 'consolent',
            choices: ['console', 'consoles', 'consolent'],
            explanation: '« Les amis » (= ils) → terminaison -ent : « consolent ».',
          },
        ],
      },
      {
        id: 'ch20-ex2',
        type: 'choice',
        title: 'Choisir la terminaison muette correcte',
        instruction: 'Attention à l’orthographe des finales muettes (-e, -es, -ent) !',
        items: [
          {
            prompt: '« Je ___ toujours la vérité à l’adulte. » (raconter)',
            options: ['raconte', 'racontes', 'racontent'],
            correctIndex: 0,
            explanation: 'Avec « Je », au 1er groupe, jamais de -s → « raconte ».',
          },
          {
            prompt: '« Les délégués ___ une réunion de médiation. » (préparer)',
            options: ['prépare', 'prépares', 'préparent'],
            correctIndex: 2,
            explanation: 'Sujet pluriel « Les délégués » → « préparent ».',
          },
          {
            prompt: '« On ___ les bousculades dans les escaliers. » (refuser)',
            options: ['refuse', 'refuses', 'refusent'],
            correctIndex: 0,
            explanation: 'Le pronom « On » se conjugue toujours comme « il/elle » (singulier) → « refuse ».',
          },
        ],
      },
      {
        id: 'ch20-ex3',
        type: 'match',
        title: 'Associer le pronom au bon verbe conjugué',
        instruction: 'Relie chaque sujet au verbe du 1er groupe correctement conjugué.',
        leftTitle: 'Sujet',
        rightTitle: 'Verbe au présent',
        pairs: [
          {
            left: 'Tu',
            right: 'encourages ton voisin',
            explanation: 'Tu + -es → encourages.',
          },
          {
            left: 'Vous',
            right: 'stoppez la rumeur',
            explanation: 'Vous + -ez → stoppez.',
          },
          {
            left: 'Elles',
            right: 'aident leur copine',
            explanation: 'Elles + -ent → aident.',
          },
        ],
      },
      {
        id: 'ch20-ex4',
        type: 'word-click',
        title: 'Repérer les verbes du 1er groupe au présent',
        instruction: 'Clique sur le verbe du 1er groupe conjugué au présent dans chaque phrase.',
        items: [
          {
            sentence: 'Clara dessine une affiche pour l’amitié.',
            targetWords: ['dessine'],
            explanation: '« dessine » est le verbe « dessiner » (1er groupe) au présent.',
          },
          {
            sentence: 'Les enfants réconfortent leur ami.',
            targetWords: ['réconfortent'],
            explanation: '« réconfortent » vient de « réconforter » (1er groupe).',
          },
          {
            sentence: 'Nous discutons calmement de nos émotions.',
            targetWords: ['discutons'],
            explanation: '« discutons » vient de « discuter » (1er groupe).',
          },
        ],
      },
      {
        id: 'ch20-ex5',
        type: 'classify',
        title: 'Vérifier l’accord au présent',
        instruction: 'Indique si chaque verbe conjugué est bien écrit ou contient une erreur.',
        categories: ['Bien conjugué', 'Contient une erreur'],
        items: [
          {
            text: 'Tu donne ton aide.',
            categoryIndex: 1,
            explanation: 'Erreur ! Avec « Tu », il faut un -s : « Tu donnes ».',
          },
          {
            text: 'Elles parlent gentiment.',
            categoryIndex: 0,
            explanation: 'Correct ! « Elles » + -ent.',
          },
          {
            text: 'Je respectes les autres.',
            categoryIndex: 1,
            explanation: 'Erreur ! Avec « Je » au 1er groupe, on n’écrit pas de -s : « Je respecte ».',
          },
          {
            text: 'On écoute le témoin.',
            categoryIndex: 0,
            explanation: 'Correct ! « On » se conjugue à la 3e personne du singulier (-e).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 21 : Le présent des verbes en -cer, -ger, -ier, -uer, -ouer
  // =========================================================================
  {
    id: 21,
    themeId: 'conjugaison',
    subsection: 'Le présent',
    title: 'Le présent des verbes en -cer, -ger, -ier, -uer, -ouer',
    pageRef: 58,
    summary: 'Maîtriser les particularités d’orthographe des verbes en -cer (ç), -ger (ge) et ne pas oublier le -e muet des verbes en -ier, -uer, -ouer.',
    badge: {
      id: 'badge-ch-21',
      name: 'Maître des Nuances',
      motto: 'Je n’oublie ni la cédille, ni le e, ni les terminaisons muettes !',
      icon: 'feather',
    },
    lesson: {
      intro:
        'Certains verbes du 1er groupe demandent une petite attention particulière au présent pour garder le bon son ou la bonne terminaison muette.',
      rules: [
        {
          title: 'Les verbes en -cer (lancer, avancer, effacer)',
          content:
            'Avec « nous », on met une cédille sous le c (ç) devant -ons pour garder le son [s] : nous lançons, nous avançons, nous effaçons.',
        },
        {
          title: 'Les verbes en -ger (partager, protéger, encourager)',
          content:
            'Avec « nous », on garde un e après le g devant -ons pour garder le son [ʒ] : nous partageons, nous protégeons, nous encourageons.',
        },
        {
          title: 'Les verbes en -ier, -uer, -ouer (crier, saluer, jouer)',
          content:
            'Les terminaisons -e, -es, -ent ne s’entendent pas après la voyelle, mais il faut absolument les écrire : je joue, tu salues, il crie, ils continuent.',
        },
      ],
      examples: [
        {
          sentence: 'Nous partageons nos jeux et nous encourageons les timides.',
          highlight: 'partageons / encourageons',
          note: 'Le « e » après le « g » est indispensable devant « -ons » !',
        },
        {
          sentence: 'Nous lançons une campagne contre le cyberharcèlement.',
          highlight: 'lançons',
          note: 'Sans cédille, on lirait « lancons » [k] !',
        },
      ],
      tip: 'Relis toujours « nous » pour les verbes en -cer (ç-ons) et -ger (ge-ons) ! Et pour « jouer / saluer / remercier », n’oublie jamais le -e, -es, -ent !',
      civicNote:
        '« Nous protégeons », « nous partageons », « nous saluons » : ces verbes particuliers sont au cœur de la bienveillance quotidienne.',
    },
    exercises: [
      {
        id: 'ch21-ex1',
        type: 'fill-blank',
        title: 'Réussir le « nous » des verbes en -cer et -ger',
        instruction: 'Complète au présent avec « nous » en pensant à la cédille ou au « e » !',
        items: [
          {
            before: '(partager) Nous ',
            after: ' le ballon avec tout le monde.',
            answer: 'partageons',
            choices: ['partagons', 'partageons'],
            explanation: 'Verbe en -ger → on garde le « e » devant -ons : « partageons ».',
          },
          {
            before: '(effacer) Nous ',
            after: ' les insultes écrites au tableau.',
            answer: 'effaçons',
            choices: ['effacons', 'effaçons'],
            explanation: 'Verbe en -cer → on ajoute une cédille devant -ons : « effaçons ».',
          },
          {
            before: '(protéger) Nous ',
            after: ' les élèves plus jeunes.',
            answer: 'protégeons',
            choices: ['protégons', 'protégeons'],
            explanation: 'Verbe en -ger → « nous protégeons ».',
          },
        ],
      },
      {
        id: 'ch21-ex2',
        type: 'choice',
        title: 'Les terminaisons muettes de -ier, -uer, -ouer',
        instruction: 'Choisis l’orthographe exacte au présent.',
        items: [
          {
            prompt: '« Je ___ mon voisin chaque matin. » (saluer)',
            options: ['salu', 'salue', 'salues'],
            correctIndex: 1,
            explanation: 'Avec « Je », terminaison -e muette obligatoire → « salue ».',
          },
          {
            prompt: '« Tu ___ avec le nouvel élève à la récréation. » (jouer)',
            options: ['jou', 'joue', 'joues'],
            correctIndex: 2,
            explanation: 'Avec « Tu », terminaison -es obligatoire → « joues ».',
          },
          {
            prompt: '« Ils ___ la maîtresse pour son écoute. » (remercier)',
            options: ['remerci', 'remercie', 'remercient'],
            correctIndex: 2,
            explanation: 'Avec « Ils », terminaison -ent obligatoire → « remercient ».',
          },
        ],
      },
      {
        id: 'ch21-ex3',
        type: 'classify',
        title: 'Quelle règle appliquer avec « nous » ?',
        instruction: 'Classe chaque verbe selon la règle à utiliser avec « nous » au présent.',
        categories: ['Prend un ç (-çons)', 'Prend un e (-geons)', 'Règle simple (-ons)'],
        items: [
          {
            text: 'commencer',
            categoryIndex: 0,
            explanation: 'Nous commençons (cédille sous le c).',
          },
          {
            text: 'encourager',
            categoryIndex: 1,
            explanation: 'Nous encourageons (e après le g).',
          },
          {
            text: 'saluer',
            categoryIndex: 2,
            explanation: 'Nous saluons (pas de cédille ni de e ajouté).',
          },
          {
            text: 'déranger',
            categoryIndex: 1,
            explanation: 'Nous ne dérangeons pas (e après le g).',
          },
        ],
      },
      {
        id: 'ch21-ex4',
        type: 'word-click',
        title: 'Repérer les verbes en -cer, -ger, -ier, -uer, -ouer',
        instruction: 'Clique sur le verbe conjugué dans chaque phrase.',
        items: [
          {
            sentence: 'Nous avançons ensemble vers une école sereine.',
            targetWords: ['avançons'],
            explanation: '« avançons » vient du verbe « avancer » (en -cer).',
          },
          {
            sentence: 'Nina confie son inquiétude à son papa.',
            targetWords: ['confie'],
            explanation: '« confie » vient du verbe « confier » (en -ier).',
          },
          {
            sentence: 'Vous changez l’ambiance par votre gentillesse.',
            targetWords: ['changez'],
            explanation: '« changez » vient du verbe « changer » (en -ger).',
          },
        ],
      },
      {
        id: 'ch21-ex5',
        type: 'match',
        title: 'Associer l’infinitif à la forme bien orthographiée',
        instruction: 'Relie chaque infinitif + pronom à sa bonne écriture au présent.',
        leftTitle: 'Infinitif et sujet',
        rightTitle: 'Forme correcte',
        pairs: [
          {
            left: 'lancer (nous)',
            right: 'nous lançons',
            explanation: 'Cédille devant -ons.',
          },
          {
            left: 'changer (nous)',
            right: 'nous changeons',
            explanation: 'E après le g devant -ons.',
          },
          {
            left: 'continuer (ils)',
            right: 'ils continuent',
            explanation: 'Terminaison -ent muette.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 22 : Le présent des verbes du 2e groupe
  // =========================================================================
  {
    id: 22,
    themeId: 'conjugaison',
    subsection: 'Le présent',
    title: 'Le présent des verbes du 2e groupe',
    pageRef: 60,
    summary: 'Conjuguer au présent les verbes du 2e groupe (-is, -is, -it, -issons, -issez, -issent).',
    badge: {
      id: 'badge-ch-22',
      name: 'Force du 2e Groupe',
      motto: 'Je réfléchis, j’agis et nous choisissons toujours le respect.',
      icon: 'shield',
    },
    lesson: {
      intro:
        'Les verbes du 2e groupe (agir, choisir, réfléchir, grandir, réunir, applaudir) sont tous réguliers au présent !',
      rules: [
        {
          title: 'Les 6 terminaisons du 2e groupe au présent',
          content:
            'je -is, tu -is, il/elle/on -it, nous -issons, vous -issez, ils/elles -issent.',
        },
        {
          title: 'Le double « ss » au pluriel',
          content:
            'Avec nous, vous, ils et elles, on entend et on écrit toujours « -iss- » : nous agissons, vous réfléchissez, ils grandissent.',
        },
      ],
      examples: [
        {
          sentence: 'Nous choisissons nos mots pour ne blesser personne.',
          highlight: 'choisissons',
          note: 'Radical « chois- » + terminaison « -issons ».',
        },
        {
          sentence: 'Le médiateur réussit à ramener le calme.',
          highlight: 'réussit',
          note: 'Avec « Le médiateur » (il), on écrit -it.',
        },
      ],
      tip: 'N’écris jamais « il agi » sans le -t ! Au singulier, c’est toujours -is, -is, -it !',
      civicNote:
        '« Réfléchir » avant de parler et « agir » quand un camarade souffre : deux verbes du 2e groupe essentiels !',
    },
    exercises: [
      {
        id: 'ch22-ex1',
        type: 'fill-blank',
        title: 'Conjuguer les verbes du 2e groupe au présent',
        instruction: 'Complète chaque phrase avec le verbe conjugué au présent.',
        items: [
          {
            before: '(agir) Face aux moqueries, nous ',
            after: ' tout de suite.',
            answer: 'agissons',
            choices: ['agissons', 'agisons', 'agissent'],
            explanation: '2e groupe avec « nous » → double s : « agissons ».',
          },
          {
            before: '(réfléchir) Tu ',
            after: ' avant de poster un commentaire.',
            answer: 'réfléchis',
            choices: ['réfléchi', 'réfléchis', 'réfléchit'],
            explanation: 'Avec « Tu », terminaison -is → « réfléchis ».',
          },
          {
            before: '(réunir) La directrice ',
            after: ' les élèves pour dialoguer.',
            answer: 'réunit',
            choices: ['réunis', 'réunit', 'réunissent'],
            explanation: 'Sujet singulier « La directrice » → terminaison -it : « réunit ».',
          },
        ],
      },
      {
        id: 'ch22-ex2',
        type: 'choice',
        title: 'Choisir la bonne terminaison (-is, -it, -issent)',
        instruction: 'Sélectionne la forme correcte pour chaque phrase.',
        items: [
          {
            prompt: '« Les enfants ___ d’aider le nouvel arrivant. » (choisir)',
            options: ['choisit', 'choisissent', 'choisissez'],
            correctIndex: 1,
            explanation: '« Les enfants » (= ils) → « choisissent ».',
          },
          {
            prompt: '« J’___ quand je vois une belle action d’entraide. » (applaudir)',
            options: ['applaudis', 'applaudit', 'applaudie'],
            correctIndex: 0,
            explanation: 'Avec « J’ » (je), on écrit -is → « applaudis ».',
          },
          {
            prompt: '« Vous ___ la confiance dans notre classe. » (bâtir)',
            options: ['bâtissons', 'bâtissez', 'bâtissent'],
            correctIndex: 1,
            explanation: 'Avec « Vous », terminaison -issez → « bâtissez ».',
          },
        ],
      },
      {
        id: 'ch22-ex3',
        type: 'classify',
        title: 'Singulier (-is / -it) ou Pluriel (-issons / -issez / -issent) ?',
        instruction: 'Classe chaque verbe du 2e groupe selon son nombre.',
        categories: ['Singulier', 'Pluriel'],
        items: [
          {
            text: 'nous grandissons',
            categoryIndex: 1,
            explanation: '« nous » + -issons → pluriel.',
          },
          {
            text: 'elle réagit',
            categoryIndex: 0,
            explanation: '« elle » + -it → singulier.',
          },
          {
            text: 'ils finissent',
            categoryIndex: 1,
            explanation: '« ils » + -issent → pluriel.',
          },
          {
            text: 'je choisis',
            categoryIndex: 0,
            explanation: '« je » + -is → singulier.',
          },
        ],
      },
      {
        id: 'ch22-ex4',
        type: 'word-click',
        title: 'Repérer le verbe du 2e groupe au présent',
        instruction: 'Clique sur le verbe du 2e groupe dans chaque phrase.',
        items: [
          {
            sentence: 'Les témoins réagissent avec courage.',
            targetWords: ['réagissent'],
            explanation: '« réagissent » est le verbe « réagir » au présent.',
          },
          {
            sentence: 'Notre amitié grandit chaque semaine.',
            targetWords: ['grandit'],
            explanation: '« grandit » est le verbe « grandir » au présent.',
          },
          {
            sentence: 'Vous obéissez aux règles de bienveillance.',
            targetWords: ['obéissez'],
            explanation: '« obéissez » est le verbe « obéir » au présent.',
          },
        ],
      },
      {
        id: 'ch22-ex5',
        type: 'match',
        title: 'Compléter le tableau du présent du 2e groupe',
        instruction: 'Relie chaque sujet au verbe « unir » conjugué au présent.',
        leftTitle: 'Sujet',
        rightTitle: 'Verbe unir au présent',
        pairs: [
          {
            left: 'On',
            right: 'unit nos forces',
            explanation: 'On + -it → unit.',
          },
          {
            left: 'Nous',
            right: 'unissons nos forces',
            explanation: 'Nous + -issons → unissons.',
          },
          {
            left: 'Elles',
            right: 'unissent leurs forces',
            explanation: 'Elles + -issent → unissent.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 23 : Le présent des verbes être, avoir, aller, faire, savoir, dire
  // =========================================================================
  {
    id: 23,
    themeId: 'conjugaison',
    subsection: 'Le présent',
    title: 'Le présent des verbes être, avoir, aller, faire, savoir, dire',
    pageRef: 62,
    summary: 'Maîtriser au présent six verbes très fréquents et irréguliers : être, avoir, aller, faire, savoir, dire.',
    badge: {
      id: 'badge-ch-23',
      name: 'Héros des Verbes Fréquents',
      motto: 'Je sais dire et faire ce qui est juste au présent !',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Les verbes être, avoir, aller, faire, savoir et dire s’utilisent tous les jours. Comme ils sont irréguliers, il faut bien connaître leurs formes au présent.',
      rules: [
        {
          title: 'Être et Avoir',
          content:
            'Être : je suis, tu es, il est, nous sommes, vous êtes, ils sont. Avoir : j’ai, tu as, il a, nous avons, vous avez, ils ont.',
        },
        {
          title: 'Aller et Faire',
          content:
            'Aller : je vais, tu vas, il va, nous allons, vous allez, ils vont. Faire : je fais, tu fais, il fait, nous faisons, vous faites, ils font.',
        },
        {
          title: 'Savoir et Dire',
          content:
            'Savoir : je sais, tu sais, il sait, nous savons, vous savez, ils savent. Dire : je dis, tu dis, il dit, nous disons, vous dites, ils disent.',
        },
      ],
      examples: [
        {
          sentence: 'Vous dites stop et vous faites preuve d’un grand courage !',
          highlight: 'dites / faites',
          note: 'Attention aux deux célèbres exceptions avec « vous » : vous dites, vous faites (jamais -ez) !',
        },
        {
          sentence: 'Nous savons à qui parler si un camarade va mal.',
          highlight: 'savons / va',
          note: '« savoir » (nous savons) et « aller » (il va).',
        },
      ],
      tip: 'Retiens le trio magique en -tes avec « vous » : vous êtes, vous faites, vous dites !',
      civicNote:
        '« Je sais demander de l’aide », « nous sommes solidaires », « tu dis non » : des phrases simples qui protègent !',
    },
    exercises: [
      {
        id: 'ch23-ex1',
        type: 'fill-blank',
        title: 'Conjuguer être, avoir, aller, faire, savoir, dire',
        instruction: 'Complète chaque phrase au présent.',
        items: [
          {
            before: '(faire) Vous ',
            after: ' un très beau geste en l’invitant à jouer.',
            answer: 'faites',
            choices: ['faisez', 'faites', 'font'],
            explanation: 'Avec « Vous », le verbe « faire » s’écrit « vous faites ».',
          },
          {
            before: '(dire) Vous ',
            after: ' la vérité à l’adulte.',
            answer: 'dites',
            choices: ['disez', 'dites', 'disent'],
            explanation: 'Avec « Vous », le verbe « dire » s’écrit « vous dites ».',
          },
          {
            before: '(aller) Les élèves ',
            after: ' chercher la surveillante.',
            answer: 'vont',
            choices: ['allent', 'vont', 'font'],
            explanation: '« Aller » à la 3e personne du pluriel → « ils vont ».',
          },
        ],
      },
      {
        id: 'ch23-ex2',
        type: 'choice',
        title: 'Ne pas confondre les verbes fréquents',
        instruction: 'Choisis la bonne forme conjuguée au présent.',
        items: [
          {
            prompt: '« Nous ___ tous responsables du respect en classe. » (être)',
            options: ['sont', 'sommes', 'avons'],
            correctIndex: 1,
            explanation: 'Être avec « Nous » → « nous sommes ».',
          },
          {
            prompt: '« Tu ___ que tu peux appeler le 3018 gratuitement. » (savoir)',
            options: ['sait', 'sais', 'savez'],
            correctIndex: 1,
            explanation: 'Savoir avec « Tu » → « tu sais ».',
          },
          {
            prompt: '« Ils ___ beaucoup de respect pour les nouveaux élèves. » (avoir)',
            options: ['sont', 'ont', 'vont'],
            correctIndex: 1,
            explanation: 'Avoir avec « Ils » → « ils ont ».',
          },
        ],
      },
      {
        id: 'ch23-ex3',
        type: 'match',
        title: 'Relier l’infinitif à la forme conjuguée',
        instruction: 'Associe chaque verbe au présent avec « ils ».',
        leftTitle: 'Infinitif',
        rightTitle: 'Avec « ils » au présent',
        pairs: [
          {
            left: 'être',
            right: 'ils sont',
            explanation: 'Être → ils sont.',
          },
          {
            left: 'faire',
            right: 'ils font',
            explanation: 'Faire → ils font.',
          },
          {
            left: 'aller',
            right: 'ils vont',
            explanation: 'Aller → ils vont.',
          },
          {
            left: 'savoir',
            right: 'ils savent',
            explanation: 'Savoir → ils savent.',
          },
        ],
      },
      {
        id: 'ch23-ex4',
        type: 'word-click',
        title: 'Repérer les verbes fréquents au présent',
        instruction: 'Clique sur le verbe conjugué dans chaque phrase.',
        items: [
          {
            sentence: 'Je vais près de mon camarade triste.',
            targetWords: ['vais'],
            explanation: '« vais » est le verbe « aller » au présent.',
          },
          {
            sentence: 'Elle sait écouter sans juger.',
            targetWords: ['sait'],
            explanation: '« sait » est le verbe « savoir » au présent.',
          },
          {
            sentence: 'Nous faisons une place sur le banc.',
            targetWords: ['faisons'],
            explanation: '« faisons » est le verbe « faire » au présent.',
          },
        ],
      },
      {
        id: 'ch23-ex5',
        type: 'classify',
        title: 'Bien conjugué ou piège ?',
        instruction: 'Vérifie si la conjugaison au présent est correcte.',
        categories: ['Correct', 'Erreur à corriger'],
        items: [
          {
            text: 'Vous dites non aux moqueries.',
            categoryIndex: 0,
            explanation: 'Exact : « vous dites » !',
          },
          {
            text: 'Vous faisez un dessin pour lui.',
            categoryIndex: 1,
            explanation: 'Erreur ! On dit « vous faites ».',
          },
          {
            text: 'Tu vas parler à la directrice.',
            categoryIndex: 0,
            explanation: 'Exact : « tu vas » !',
          },
          {
            text: 'Je sait comment aider un ami.',
            categoryIndex: 1,
            explanation: 'Erreur ! Avec « Je », on écrit « je sais » (avec un s).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 24 : Le présent des verbes voir, vouloir, pouvoir, prendre, venir
  // =========================================================================
  {
    id: 24,
    themeId: 'conjugaison',
    subsection: 'Le présent',
    title: 'Le présent des verbes voir, vouloir, pouvoir, prendre, venir',
    pageRef: 64,
    summary: 'Conjuguer au présent cinq verbes clés du 3e groupe : voir, vouloir, pouvoir, prendre, venir.',
    badge: {
      id: 'badge-ch-24',
      name: 'Pouvoir d’Agir',
      motto: 'Je vois, je veux et je peux aider mes camarades au présent.',
      icon: 'sun',
    },
    lesson: {
      intro:
        'Les verbes voir, vouloir, pouvoir, prendre et venir appartiennent au 3e groupe et changent parfois de radical au présent.',
      rules: [
        {
          title: 'Pouvoir et Vouloir (terminaisons en -x, -x, -t)',
          content:
            'Pouvoir : je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent. Vouloir : je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent.',
        },
        {
          title: 'Voir et Venir',
          content:
            'Voir : je vois, tu vois, il voit, nous voyons, vous voyez, ils voient. Venir : je viens, tu viens, il vient, nous venons, vous venez, ils viennent.',
        },
        {
          title: 'Prendre (garde le « d » au singulier !)',
          content:
            'je prends, tu prends, il prend (pas de -t !), nous prenons, vous prenez, ils prennent.',
        },
      ],
      examples: [
        {
          sentence: 'Si tu vois une injustice, tu peux venir m’en parler.',
          highlight: 'vois / peux',
          note: '« voir » prend -s avec tu, tandis que « pouvoir » prend -x avec tu !',
        },
        {
          sentence: 'Les délégués prennent soin de tous les élèves.',
          highlight: 'prennent',
          note: 'Attention au double « n » : ils prennent, ils viennent !',
        },
      ],
      tip: 'Retiens que « il prend » ne prend JAMAIS de -t (le d est déjà là), et « je peux / tu peux / je veux / tu veux » prennent un -x !',
      civicNote:
        '« Je vois », « je veux aider », « je peux agir », « je prends la défense d’un ami » : des verbes pleins d’empathie !',
    },
    exercises: [
      {
        id: 'ch24-ex1',
        type: 'fill-blank',
        title: 'Conjuguer pouvoir, vouloir, prendre, venir, voir',
        instruction: 'Complète chaque phrase au présent.',
        items: [
          {
            before: '(pouvoir) Je ',
            after: ' t’accompagner pour parler à la maîtresse.',
            answer: 'peux',
            choices: ['peus', 'peux', 'peut'],
            explanation: 'Avec « Je », « pouvoir » prend un -x → « je peux ».',
          },
          {
            before: '(prendre) Léo ',
            after: ' la défense de son camarade.',
            answer: 'prend',
            choices: ['prends', 'prend', 'prendt'],
            explanation: 'À la 3e personne du singulier, « il prend » ne prend ni -s ni -t.',
          },
          {
            before: '(venir) Nos amis ',
            after: ' jouer avec nous.',
            answer: 'viennent',
            choices: ['venent', 'vient', 'viennent'],
            explanation: 'Avec « ils », « venir » double le n → « viennent ».',
          },
        ],
      },
      {
        id: 'ch24-ex2',
        type: 'choice',
        title: 'Choisir la forme exacte au présent',
        instruction: 'Trouve la bonne conjugaison pour chaque phrase.',
        items: [
          {
            prompt: '« Nous ___ tous une cour de récréation paisible. » (vouloir)',
            options: ['veulons', 'voulons', 'voulez'],
            correctIndex: 1,
            explanation: 'Avec « Nous », le radical change → « nous voulons ».',
          },
          {
            prompt: '« Vous ___ que ce jeu exclut Samir. » (voir)',
            options: ['voiez', 'voyez', 'voient'],
            correctIndex: 1,
            explanation: 'Avec « nous » et « vous », le « i » de « voir » devient « y » → « vous voyez ».',
          },
          {
            prompt: '« Ils ___ toujours le temps d’écouter. » (prendre)',
            options: ['prenent', 'prennent', 'prendent'],
            correctIndex: 1,
            explanation: '« Prendre » avec « ils » s’écrit avec deux « n » → « prennent ».',
          },
        ],
      },
      {
        id: 'ch24-ex3',
        type: 'match',
        title: 'Associer le verbe à sa forme avec « ils/elles »',
        instruction: 'Relie chaque infinitif à sa 3e personne du pluriel au présent.',
        leftTitle: 'Infinitif',
        rightTitle: 'Avec « ils / elles »',
        pairs: [
          {
            left: 'voir',
            right: 'ils voient',
            explanation: 'Voir → ils voient.',
          },
          {
            left: 'pouvoir',
            right: 'ils peuvent',
            explanation: 'Pouvoir → ils peuvent.',
          },
          {
            left: 'vouloir',
            right: 'ils veulent',
            explanation: 'Vouloir → ils veulent.',
          },
          {
            left: 'prendre',
            right: 'ils prennent',
            explanation: 'Prendre → ils prennent.',
          },
        ],
      },
      {
        id: 'ch24-ex4',
        type: 'classify',
        title: 'Terminaison en -x ou en -s avec « tu » ?',
        instruction: 'Classe chaque verbe selon sa terminaison avec « tu » au présent.',
        categories: ['Finit par -x avec tu', 'Finit par -s avec tu'],
        items: [
          {
            text: 'pouvoir',
            categoryIndex: 0,
            explanation: 'Tu peux (-x).',
          },
          {
            text: 'voir',
            categoryIndex: 1,
            explanation: 'Tu vois (-s).',
          },
          {
            text: 'vouloir',
            categoryIndex: 0,
            explanation: 'Tu veux (-x).',
          },
          {
            text: 'venir',
            categoryIndex: 1,
            explanation: 'Tu viens (-s).',
          },
        ],
      },
      {
        id: 'ch24-ex5',
        type: 'word-click',
        title: 'Repérer les verbes au présent dans le récit',
        instruction: 'Clique sur le verbe conjugué au présent dans chaque phrase.',
        items: [
          {
            sentence: 'Maya voit son voisin pleurer en silence.',
            targetWords: ['voit'],
            explanation: '« voit » est le verbe « voir » au présent.',
          },
          {
            sentence: 'Elle vient aussitôt près de lui.',
            targetWords: ['vient'],
            explanation: '« vient » est le verbe « venir » au présent.',
          },
          {
            sentence: 'Ensemble, ils prennent la décision d’avertir un adulte.',
            targetWords: ['prennent'],
            explanation: '« prennent » est le verbe « prendre » au présent.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 25 : Le futur des verbes du 1er et du 2e groupe
  // =========================================================================
  {
    id: 25,
    themeId: 'conjugaison',
    subsection: 'Le futur',
    title: 'Le futur des verbes du 1er et du 2e groupe',
    pageRef: 66,
    summary: 'Former le futur des verbes des 1er et 2e groupes en ajoutant -ai, -as, -a, -ons, -ez, -ont à l’infinitif.',
    badge: {
      id: 'badge-ch-25',
      name: 'Bâtisseur d’Avenir',
      motto: 'Demain, nous bâtirons ensemble une école encore plus douce.',
      icon: 'star',
    },
    lesson: {
      intro:
        'Le futur simple sert à exprimer une action qui se déroulera plus tard (demain, bientôt, l’an prochain). Pour les 1er et 2e groupes, c’est super facile !',
      rules: [
        {
          title: 'La règle d’or : Infinitif complet + terminaison',
          content:
            'On garde TOUT l’infinitif (avec son -er ou son -ir) et on ajoute : -ai, -as, -a, -ons, -ez, -ont. Exemple : aider → j’aiderai, tu aideras, il aidera, nous aiderons, vous aiderez, ils aideront.',
        },
        {
          title: 'Attention au « e » muet des verbes en -ier, -uer, -ouer !',
          content:
            'On n’entend pas le « e » dans « je jouerai », « tu salueras », « nous remercierons », mais il DOIT être écrit car on garde l’infinitif entier !',
        },
      ],
      examples: [
        {
          sentence: 'Demain, nous jouerons tous ensemble sans exclure personne.',
          highlight: 'jouerons',
          note: 'Infinitif « jouer » + « -ons » : on garde bien le « e » !',
        },
        {
          sentence: 'Tu réfléchiras avant d’écrire un message sur une tablette.',
          highlight: 'réfléchiras',
          note: 'Infinitif « réfléchir » + « -as ».',
        },
      ],
      tip: 'Au futur, on entend TOUJOURS le son [R] juste avant la terminaison : -rai, -ras, -ra, -rons, -rez, -ront !',
      civicNote:
        'Se promettre au futur (« Demain, je réagirai, nous accueillerons chacun ») aide à s’engager concrètement contre le harcèlement.',
    },
    exercises: [
      {
        id: 'ch25-ex1',
        type: 'fill-blank',
        title: 'Conjuguer au futur (1er et 2e groupes)',
        instruction: 'Écris ou choisis la forme exacte au futur simple.',
        items: [
          {
            before: '(respecter) Demain, les élèves ',
            after: ' toutes les règles du jeu.',
            answer: 'respecteront',
            choices: ['respecteront', 'respectent', 'respectera'],
            explanation: 'Infinitif « respecter » + « -ont » → « respecteront ».',
          },
          {
            before: '(agir) Si je vois une moquerie, j’',
            after: ' sans attendre.',
            answer: 'agirai',
            choices: ['agirai', 'agiras', 'agis'],
            explanation: 'Infinitif « agir » + « -ai » → « j’agirai ».',
          },
          {
            before: '(jouer) Bientôt, tu ',
            after: ' avec toute la classe.',
            answer: 'joueras',
            choices: ['jouras', 'joueras', 'jouera'],
            explanation: 'On garde l’infinitif « jouer » (avec le e !) + « -as » → « joueras ».',
          },
        ],
      },
      {
        id: 'ch25-ex2',
        type: 'choice',
        title: 'Ne pas oublier le « e » muet au futur !',
        instruction: 'Choisis la seule orthographe correcte au futur.',
        items: [
          {
            prompt: '« Nous ___ nos camarades pour leur soutien. » (remercier)',
            options: ['remercirons', 'remercierons', 'remercions'],
            correctIndex: 1,
            explanation: 'Infinitif « remercier » + « -ons » → « remercierons ».',
          },
          {
            prompt: '« Elle ___ son nouveau voisin dès le matin. » (saluer)',
            options: ['salura', 'saluera', 'salue'],
            correctIndex: 1,
            explanation: 'Infinitif « saluer » + « -a » → « saluera ».',
          },
          {
            prompt: '« Vous ___ des solutions ensemble. » (choisir)',
            options: ['choisirez', 'choisissez', 'choisirai'],
            correctIndex: 0,
            explanation: 'Infinitif « choisir » + « -ez » → « choisirez ».',
          },
        ],
      },
      {
        id: 'ch25-ex3',
        type: 'classify',
        title: 'Présent ou Futur ?',
        instruction: 'Observe bien les terminaisons pour distinguer le présent du futur.',
        categories: ['Présent', 'Futur'],
        items: [
          {
            text: 'nous parlons',
            categoryIndex: 0,
            explanation: 'Pas de « r » avant -ons → présent.',
          },
          {
            text: 'nous parlerons',
            categoryIndex: 1,
            explanation: 'Infinitif + -ons → futur.',
          },
          {
            text: 'ils grandiront',
            categoryIndex: 1,
            explanation: 'Infinitif « grandir » + -ont → futur.',
          },
          {
            text: 'ils grandissent',
            categoryIndex: 0,
            explanation: 'Terminaison -issent → présent du 2e groupe.',
          },
        ],
      },
      {
        id: 'ch25-ex4',
        type: 'word-click',
        title: 'Repérer les verbes au futur',
        instruction: 'Clique sur le verbe conjugué au futur dans chaque phrase.',
        items: [
          {
            sentence: 'Demain, la classe affichera sa charte.',
            targetWords: ['affichera'],
            explanation: '« affichera » est au futur (afficher + a).',
          },
          {
            sentence: 'Nous réussirons grâce à la solidarité.',
            targetWords: ['réussirons'],
            explanation: '« réussirons » est au futur (réussir + ons).',
          },
          {
            sentence: 'Les enfants partageront leurs idées.',
            targetWords: ['partageront'],
            explanation: '« partageront » est au futur (partager + ont).',
          },
        ],
      },
      {
        id: 'ch25-ex5',
        type: 'match',
        title: 'Associer le présent au futur',
        instruction: 'Relie chaque phrase au présent à sa transformation au futur.',
        leftTitle: 'Aujourd’hui (Présent)',
        rightTitle: 'Demain (Futur)',
        pairs: [
          {
            left: 'Je console mon ami.',
            right: 'Je consolerai mon ami.',
            explanation: 'Je + consoler + ai.',
          },
          {
            left: 'Tu réagis vite.',
            right: 'Tu réagiras vite.',
            explanation: 'Tu + réagir + as.',
          },
          {
            left: 'Ils écoutent le médiateur.',
            right: 'Ils écouteront le médiateur.',
            explanation: 'Ils + écouter + ont.',
          },
        ],
      },
    ],
  },
];
