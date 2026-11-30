import type { Chapter } from '../types/curriculum';

export const CONJUGAISON_PART_2: Chapter[] = [
  // =========================================================================
  // CHAPITRE 26 : Le futur des verbes prendre, venir, dire, aller, être, faire
  // =========================================================================
  {
    id: 26,
    themeId: 'conjugaison',
    subsection: 'Le futur',
    title: 'Le futur des verbes prendre, venir, dire, aller, être, faire',
    pageRef: 68,
    summary: 'Connaître les radicaux particuliers au futur de prendre, venir, dire, aller, être et faire.',
    badge: {
      id: 'badge-ch-26',
      name: 'Éclaireur du Futur (1)',
      motto: 'Je conjugue être, aller, faire, dire, prendre et venir au futur !',
      icon: 'compass',
    },
    lesson: {
      intro:
        'Au futur simple, les terminaisons sont TOUJOURS les mêmes (-rai, -ras, -ra, -rons, -rez, -ront), mais certains verbes très utilisés changent de radical !',
      rules: [
        {
          title: 'Être, Aller et Faire',
          content:
            'Être → je serai, tu seras, il sera, nous serons... Aller → j’irai, tu iras, nous irons... Faire → je ferai, tu feras, nous ferons...',
        },
        {
          title: 'Prendre, Dire et Venir',
          content:
            'Prendre → je prendrai, nous prendrons (on enlève le -e final). Dire → je dirai, vous direz. Venir → je viendrai, ils viendront.',
        },
      ],
      examples: [
        {
          sentence: 'Demain, nous irons voir la directrice et nous dirons toute la vérité.',
          highlight: 'irons / dirons',
          note: 'Aller → ir- ; Dire → dir-.',
        },
        {
          sentence: 'Tu seras plus serein quand tu en auras parlé.',
          highlight: 'seras',
          note: 'Être au futur → radical « ser- ».',
        },
      ],
      tip: 'Attention à « faire » au futur : on écrit « je ferai » (avec un « e »), jamais « je fairai » !',
      civicNote:
        '« J’irai chercher de l’aide », « je dirai stop », « nous serons là pour toi » : des promesses rassurantes au futur.',
    },
    exercises: [
      {
        id: 'ch26-ex1',
        type: 'match',
        title: 'Associer chaque verbe à son radical du futur',
        instruction: 'Relie chaque infinitif à sa forme avec « je » au futur.',
        leftTitle: 'Infinitif',
        rightTitle: 'Futur avec « je »',
        pairs: [
          {
            left: 'être',
            right: 'je serai',
            explanation: 'Être → radical ser-.',
          },
          {
            left: 'aller',
            right: 'j’irai',
            explanation: 'Aller → radical ir-.',
          },
          {
            left: 'faire',
            right: 'je ferai',
            explanation: 'Faire → radical fer-.',
          },
          {
            left: 'venir',
            right: 'je viendrai',
            explanation: 'Venir → radical viendr-.',
          },
        ],
      },
      {
        id: 'ch26-ex2',
        type: 'fill-blank',
        title: 'Compléter au futur simple',
        instruction: 'Conjugue le verbe entre parenthèses au futur.',
        items: [
          {
            before: '(faire) Demain, nous ',
            after: ' un cercle de parole bienveillant.',
            answer: 'ferons',
            choices: ['fairons', 'ferons', 'faisons'],
            explanation: 'Faire au futur s’écrit avec « e » : « nous ferons ».',
          },
          {
            before: '(venir) Tes amis ',
            after: ' t’attendre devant le portail.',
            answer: 'viendront',
            choices: ['veniront', 'viendront', 'viennent'],
            explanation: 'Venir au futur → « ils viendront ».',
          },
          {
            before: '(prendre) Tu ',
            after: ' soin du nouvel élève.',
            answer: 'prendras',
            choices: ['prenderas', 'prendras', 'prends'],
            explanation: 'Prendre au futur perd son e final → « tu prendras ».',
          },
        ],
      },
      {
        id: 'ch26-ex3',
        type: 'choice',
        title: 'Choisir la bonne forme au futur',
        instruction: 'Sélectionne la phrase correctement conjuguée au futur.',
        items: [
          {
            prompt: '« Bientôt, vous ___ tous rassurés. » (être)',
            options: ['êtrez', 'serez', 'seront'],
            correctIndex: 1,
            explanation: 'Être avec « vous » au futur → « vous serez ».',
          },
          {
            prompt: '« Si quelqu’un te menace, tu le ___ à un adulte. » (dire)',
            options: ['diras', 'dis', 'dira'],
            correctIndex: 0,
            explanation: 'Dire avec « tu » au futur → « tu diras ».',
          },
          {
            prompt: '« Ensemble, ils ___ jouer sur le terrain de basket. » (aller)',
            options: ['alleront', 'iront', 'vont'],
            correctIndex: 1,
            explanation: 'Aller avec « ils » au futur → « ils iront ».',
          },
        ],
      },
      {
        id: 'ch26-ex4',
        type: 'word-click',
        title: 'Repérer les verbes au futur dans les promesses',
        instruction: 'Clique sur le verbe conjugué au futur dans chaque phrase.',
        items: [
          {
            sentence: 'Je serai toujours un témoin courageux.',
            targetWords: ['serai'],
            explanation: '« serai » est le verbe « être » au futur.',
          },
          {
            sentence: 'Nous prendrons le temps de nous écouter.',
            targetWords: ['prendrons'],
            explanation: '« prendrons » est le verbe « prendre » au futur.',
          },
          {
            sentence: 'Vous irez voir l’infirmière scolaire.',
            targetWords: ['irez'],
            explanation: '« irez » est le verbe « aller » au futur.',
          },
        ],
      },
      {
        id: 'ch26-ex5',
        type: 'classify',
        title: 'Futur juste ou erreur fréquente ?',
        instruction: 'Trie chaque forme conjuguée au futur.',
        categories: ['Forme correcte', 'Piège à éviter'],
        items: [
          {
            text: 'je fairai attention',
            categoryIndex: 1,
            explanation: 'Piège ! On écrit « je ferai » (avec un e).',
          },
          {
            text: 'elle viendra t’aider',
            categoryIndex: 0,
            explanation: 'Exact : « elle viendra » !',
          },
          {
            text: 'nous allerons ensemble',
            categoryIndex: 1,
            explanation: 'Piège ! On écrit « nous irons ».',
          },
          {
            text: 'ils diront stop',
            categoryIndex: 0,
            explanation: 'Exact : « ils diront » !',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 27 : Le futur des verbes avoir, savoir, voir, pouvoir, vouloir
  // =========================================================================
  {
    id: 27,
    themeId: 'conjugaison',
    subsection: 'Le futur',
    title: 'Le futur des verbes avoir, savoir, voir, pouvoir, vouloir',
    pageRef: 70,
    summary: 'Maîtriser au futur avoir (aur-), savoir (saur-), voir (verr-), pouvoir (pourr-) et vouloir (voudr-).',
    badge: {
      id: 'badge-ch-27',
      name: 'Éclaireur du Futur (2)',
      motto: 'Je connais même les doubles « r » de voir et pouvoir au futur !',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Cinq verbes en -oir très fréquents ont un radical spécial au futur. Deux d’entre eux prennent même DEUX « r » !',
      rules: [
        {
          title: 'Avoir et Savoir (en -aur-)',
          content:
            'Avoir → j’aurai, tu auras, il aura, nous aurons, vous aurez, ils auront. Savoir → je saurai, tu sauras, nous saurons...',
        },
        {
          title: 'Voir et Pouvoir (les deux « r » !)',
          content:
            'Voir → je verrai, tu verras, nous verrons, ils verront. Pouvoir → je pourrai, tu pourras, nous pourrons, ils pourront.',
        },
        {
          title: 'Vouloir (en -voudr-)',
          content:
            'Vouloir → je voudrai, tu voudras, il voudra, nous voudrons, vous voudrez, ils voudront.',
        },
      ],
      examples: [
        {
          sentence: 'Demain, tu verras que tu pourras compter sur tes amis !',
          highlight: 'verras / pourras',
          note: 'Deux « r » à « voir » et « pouvoir » au futur !',
        },
        {
          sentence: 'Nous aurons le courage de défendre les plus timides.',
          highlight: 'aurons',
          note: 'Avoir au futur → radical « aur- ».',
        },
      ],
      tip: 'Astuce mémo : pour VOIR et POUVOIR au futur, on ouvre grand ses DEUX yeux → DEUX « r » (verrai, pourrai) !',
      civicNote:
        '« Tu pourras toujours trouver un adulte qui t’écoute, et tu sauras réagir ! »',
    },
    exercises: [
      {
        id: 'ch27-ex1',
        type: 'fill-blank',
        title: 'Réussir le futur de avoir, savoir, voir, pouvoir, vouloir',
        instruction: 'Choisis ou écris le verbe conjugué au futur.',
        items: [
          {
            before: '(pouvoir) Grâce au dialogue, nous ',
            after: ' apaiser ce conflit.',
            answer: 'pourrons',
            choices: ['pourons', 'pourrons', 'pouvons'],
            explanation: 'Pouvoir au futur prend deux « r » → « pourrons ».',
          },
          {
            before: '(voir) Tu ',
            after: ' ton camarade retrouver le sourire.',
            answer: 'verras',
            choices: ['voiras', 'veras', 'verras'],
            explanation: 'Voir au futur prend deux « r » → « verras ».',
          },
          {
            before: '(savoir) Les élèves ',
            after: ' reconnaître le cyberharcèlement.',
            answer: 'sauront',
            choices: ['savront', 'sauront', 'savent'],
            explanation: 'Savoir au futur → radical « saur- » : « sauront ».',
          },
        ],
      },
      {
        id: 'ch27-ex2',
        type: 'match',
        title: 'Relier l’infinitif à son futur',
        instruction: 'Associe chaque verbe à sa conjugaison avec « nous » au futur.',
        leftTitle: 'Infinitif',
        rightTitle: 'Avec « nous » au futur',
        pairs: [
          {
            left: 'avoir',
            right: 'nous aurons',
            explanation: 'Avoir → nous aurons.',
          },
          {
            left: 'vouloir',
            right: 'nous voudrons',
            explanation: 'Vouloir → nous voudrons.',
          },
          {
            left: 'voir',
            right: 'nous verrons',
            explanation: 'Voir → nous verrons (deux r).',
          },
          {
            left: 'pouvoir',
            right: 'nous pourrons',
            explanation: 'Pouvoir → nous pourrons (deux r).',
          },
        ],
      },
      {
        id: 'ch27-ex3',
        type: 'classify',
        title: 'Un seul « r » ou deux « r » au futur ?',
        instruction: 'Classe ces verbes selon leur orthographe au futur simple.',
        categories: ['Deux « r » (-rr-)', 'Un seul « r » (-r-)'],
        items: [
          {
            text: 'pouvoir (je pourrai)',
            categoryIndex: 0,
            explanation: 'Pouvoir s’écrit avec deux « r ».',
          },
          {
            text: 'avoir (j’aurai)',
            categoryIndex: 1,
            explanation: 'Avoir n’a qu’un seul « r ».',
          },
          {
            text: 'voir (tu verras)',
            categoryIndex: 0,
            explanation: 'Voir s’écrit avec deux « r ».',
          },
          {
            text: 'vouloir (elle voudra)',
            categoryIndex: 1,
            explanation: 'Vouloir n’a qu’un seul « r ».',
          },
        ],
      },
      {
        id: 'ch27-ex4',
        type: 'choice',
        title: 'Trouver la bonne phrase au futur',
        instruction: 'Choisis la forme verbale exacte.',
        items: [
          {
            prompt: '« J’___ toujours du respect pour mes camarades. » (avoir)',
            options: ['aurai', 'auras', 'ai'],
            correctIndex: 0,
            explanation: 'Avec « J’ », terminaison -ai → « j’aurai ».',
          },
          {
            prompt: '« Ils ___ créer un club d’entraide à la rentrée. » (vouloir)',
            options: ['voudront', 'vouleront', 'veulent'],
            correctIndex: 0,
            explanation: 'Vouloir au futur avec « ils » → « voudront ».',
          },
          {
            prompt: '« Vous ___ aider un camarade en difficulté. » (savoir)',
            options: ['saverez', 'saurez', 'savez'],
            correctIndex: 1,
            explanation: 'Savoir au futur avec « vous » → « saurez ».',
          },
        ],
      },
      {
        id: 'ch27-ex5',
        type: 'word-click',
        title: 'Repérer les verbes au futur',
        instruction: 'Clique sur le verbe conjugué au futur dans chaque phrase.',
        items: [
          {
            sentence: 'Bientôt, chacun aura sa place dans le jeu.',
            targetWords: ['aura'],
            explanation: '« aura » est le verbe « avoir » au futur.',
          },
          {
            sentence: 'Vous verrez combien l’amitié rend plus fort.',
            targetWords: ['verrez'],
            explanation: '« verrez » est le verbe « voir » au futur.',
          },
          {
            sentence: 'Elle pourra parler sans crainte.',
            targetWords: ['pourra'],
            explanation: '« pourra » est le verbe « pouvoir » au futur.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 28 : L'imparfait des verbes du 1er et du 2e groupe
  // =========================================================================
  {
    id: 28,
    themeId: 'conjugaison',
    subsection: 'L’imparfait',
    title: 'L’imparfait des verbes du 1er et du 2e groupe',
    pageRef: 72,
    summary: 'Conjuguer à l’imparfait les verbes des 1er et 2e groupes (-ais, -ais, -ait, -ions, -iez, -aient).',
    badge: {
      id: 'badge-ch-28',
      name: 'Conteur de l’Imparfait',
      motto: 'Je maîtrise les terminaisons de l’imparfait et le -iss- du 2e groupe !',
      icon: 'book',
    },
    lesson: {
      intro:
        'L’imparfait est un temps du passé qui sert à décrire une scène, une habitude ou une action qui dure. Bonne nouvelle : ses terminaisons sont IDENTIQUES pour TOUS les verbes !',
      rules: [
        {
          title: 'Les 6 terminaisons de l’imparfait',
          content:
            'je -ais, tu -ais, il/elle/on -ait, nous -ions, vous -iez, ils/elles -aient.',
        },
        {
          title: '1er groupe et pièges en -cer, -ger, -ier',
          content:
            'Aider → j’aidais, nous aidions. Attention : avec -cer, cédille devant « a » (je lançais, mais nous lancions) ; avec -ger, « e » devant « a » (je partageais, mais nous partagions) ; avec -ier, deux « i » avec nous/vous (nous criions, vous remerciiez).',
        },
        {
          title: '2e groupe : toujours « -iss- » !',
          content:
            'À l’imparfait, les verbes du 2e groupe gardent « -iss- » à TOUTES les personnes : j’agissais, tu réfléchissais, il grandissait, nous choisissions, vous réunissiez, ils applaudissaient.',
        },
      ],
      examples: [
        {
          sentence: 'Avant, Noé restait seul, mais ses voisins réfléchissaient à comment l’inclure.',
          highlight: 'restait / réfléchissaient',
          note: '1er groupe (-ait) et 2e groupe (-issaient).',
        },
      ],
      tip: 'Pour trouver le radical de l’imparfait, pense à « nous » au présent : nous choisiss-ons → je choisiss-ais !',
      civicNote:
        'Raconter à l’imparfait comment une situation difficile s’est transformée montre que le harcèlement n’est jamais une fatalité !',
    },
    exercises: [
      {
        id: 'ch28-ex1',
        type: 'fill-blank',
        title: 'Conjuguer à l’imparfait (1er et 2e groupes)',
        instruction: 'Complète chaque phrase à l’imparfait.',
        items: [
          {
            before: '(écouter) Chaque soir, sa maman l’',
            after: ' avec attention.',
            answer: 'écoutait',
            choices: ['écoutais', 'écoutait', 'écoutaient'],
            explanation: 'Sujet singulier « sa maman » → terminaison -ait : « écoutait ».',
          },
          {
            before: '(agir) Les délégués ',
            after: ' dès qu’une dispute éclatait.',
            answer: 'agissaient',
            choices: ['agisaient', 'agissaient', 'agissait'],
            explanation: '2e groupe à l’imparfait → « -iss- » + « -aient » : « agissaient ».',
          },
          {
            before: '(partager) Autrefois, nous ',
            after: ' toujours nos billes.',
            answer: 'partagions',
            choices: ['partageons', 'partagions', 'partageions'],
            explanation: 'Devant « -ions », le « g » fait déjà [ʒ] → « nous partagions » (sans e).',
          },
        ],
      },
      {
        id: 'ch28-ex2',
        type: 'choice',
        title: 'Déjouer les pièges de l’imparfait',
        instruction: 'Choisis la forme correctement orthographiée à l’imparfait.',
        items: [
          {
            prompt: '« Je ___ toujours mon camarade dans le bus. » (protéger)',
            options: ['protégais', 'protégeais', 'protégeait'],
            correctIndex: 1,
            explanation: 'Devant le « a » de -ais, on garde le « e » après le g → « protégeais ».',
          },
          {
            prompt: '« Autrefois, tu ___ vite face aux moqueries. » (réagir)',
            options: ['réagis', 'réagissais', 'réagissait'],
            correctIndex: 1,
            explanation: '2e groupe avec « tu » à l’imparfait → « réagissais ».',
          },
          {
            prompt: '« Nous ___ nos amis pour leur gentillesse. » (remercier)',
            options: ['remercions', 'remerciions', 'remerciionss'],
            correctIndex: 1,
            explanation: 'Radical « remerci- » + terminaison « -ions » → deux « i » : « remerciions » !',
          },
        ],
      },
      {
        id: 'ch28-ex3',
        type: 'classify',
        title: '1er groupe ou 2e groupe à l’imparfait ?',
        instruction: 'Classe chaque verbe conjugué à l’imparfait.',
        categories: ['1er groupe à l’imparfait', '2e groupe à l’imparfait'],
        items: [
          {
            text: 'elle choisissait',
            categoryIndex: 1,
            explanation: '« -iss- » + -ait → « choisir » (2e groupe).',
          },
          {
            text: 'ils rassuraient',
            categoryIndex: 0,
            explanation: '« rassurer » (1er groupe).',
          },
          {
            text: 'vous grandissiez',
            categoryIndex: 1,
            explanation: '« -iss- » + -iez → « grandir » (2e groupe).',
          },
          {
            text: 'je lançais',
            categoryIndex: 0,
            explanation: '« lancer » (1er groupe, avec cédille).',
          },
        ],
      },
      {
        id: 'ch28-ex4',
        type: 'word-click',
        title: 'Repérer les verbes à l’imparfait',
        instruction: 'Clique sur le verbe à l’imparfait dans chaque phrase.',
        items: [
          {
            sentence: 'L’an dernier, Léa aidait déjà les plus jeunes.',
            targetWords: ['aidait'],
            explanation: '« aidait » est à l’imparfait (-ait).',
          },
          {
            sentence: 'Nous réfléchissions ensemble aux règles de la cour.',
            targetWords: ['réfléchissions'],
            explanation: '« réfléchissions » est à l’imparfait du 2e groupe.',
          },
          {
            sentence: 'Les enfants jouaient dans le calme.',
            targetWords: ['jouaient'],
            explanation: '« jouaient » est à l’imparfait (-aient).',
          },
        ],
      },
      {
        id: 'ch28-ex5',
        type: 'match',
        title: 'Passer du présent à l’imparfait',
        instruction: 'Relie chaque phrase au présent à son équivalent à l’imparfait.',
        leftTitle: 'Présent',
        rightTitle: 'Imparfait',
        pairs: [
          {
            left: 'Tu consoles ton ami.',
            right: 'Tu consolais ton ami.',
            explanation: 'Tu → -ais.',
          },
          {
            left: 'Il finit par en parler.',
            right: 'Il finissait par en parler.',
            explanation: '2e groupe → -issait.',
          },
          {
            left: 'Elles encouragent la classe.',
            right: 'Elles encourageaient la classe.',
            explanation: 'Verbe en -ger → -geaient.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 29 : L'imparfait des verbes être, aller, venir, prendre, dire, faire
  // =========================================================================
  {
    id: 29,
    themeId: 'conjugaison',
    subsection: 'L’imparfait',
    title: 'L’imparfait des verbes être, aller, venir, prendre, dire, faire',
    pageRef: 74,
    summary: 'Conjuguer à l’imparfait six verbes essentiels : être, aller, venir, prendre, dire, faire.',
    badge: {
      id: 'badge-ch-29',
      name: 'Gardien du Récit (1)',
      motto: 'Je conjugue sans faute les verbes fréquents à l’imparfait.',
      icon: 'feather',
    },
    lesson: {
      intro:
        'À l’imparfait, même les verbes irréguliers deviennent faciles ! Il suffit de connaître le radical de « nous » au présent (sauf pour « être ») et d’ajouter -ais, -ais, -ait, -ions, -iez, -aient.',
      rules: [
        {
          title: 'Être (seule exception de radical)',
          content: 'j’étais, tu étais, il était, nous étions, vous étiez, ils étaient.',
        },
        {
          title: 'Aller, Venir, Prendre, Dire, Faire',
          content:
            'Aller → j’allais (nous all-ons). Venir → je venais (nous ven-ons). Prendre → je prenais (nous pren-ons). Dire → je disais (nous dis-ons). Faire → je faisais (nous fais-ons).',
        },
      ],
      examples: [
        {
          sentence: 'Nous étions attentifs et nous faisions attention à chacun.',
          highlight: 'étions / faisions',
          note: 'On prononce [fəzjɔ̃] mais on écrit « faisions » avec « ai » !',
        },
      ],
      tip: 'Attention à l’orthographe de « faire » à l’imparfait : je faisais, tu faisais, il faisait... Toujours avec « ai » (comme « faisons »), jamais « fesais » !',
      civicNote:
        '« J’étais témoin, alors je suis allé chercher un adulte » : savoir raconter le passé aide à expliquer clairement un événement.',
    },
    exercises: [
      {
        id: 'ch29-ex1',
        type: 'fill-blank',
        title: 'Conjuguer à l’imparfait',
        instruction: 'Complète avec la bonne forme à l’imparfait.',
        items: [
          {
            before: '(être) Avant, la cour ',
            after: ' parfois bruyante.',
            answer: 'était',
            choices: ['étais', 'était', 'étaient'],
            explanation: 'Sujet « la cour » (elle) → « était ».',
          },
          {
            before: '(faire) Nous ',
            after: ' des jeux d’équipe chaque vendredi.',
            answer: 'faisions',
            choices: ['fesions', 'faisions', 'faisons'],
            explanation: 'Le radical de « faire » à l’imparfait est « fais- » → « faisions ».',
          },
          {
            before: '(prendre) Les médiateurs ',
            after: ' le temps d’écouter chaque élève.',
            answer: 'prenaient',
            choices: ['prendaient', 'prenaient', 'prennaient'],
            explanation: '« Nous pren-ons » → « ils prenaient » (un seul n, pas de d !).',
          },
        ],
      },
      {
        id: 'ch29-ex2',
        type: 'choice',
        title: 'Choisir l’orthographe exacte à l’imparfait',
        instruction: 'Attention aux pièges d’orthographe !',
        items: [
          {
            prompt: '« Tu ___ toujours des mots gentils à ton voisin. » (dire)',
            options: ['disais', 'disait', 'diais'],
            correctIndex: 0,
            explanation: 'Dire avec « tu » à l’imparfait → « disais ».',
          },
          {
            prompt: '« Vous ___ souvent nous voir sur le banc de l’amitié. » (venir)',
            options: ['venez', 'veniez', 'vienniez'],
            correctIndex: 1,
            explanation: 'Venir avec « vous » à l’imparfait → « veniez ».',
          },
          {
            prompt: '« Ils ___ ensemble jusqu’au portail. » (aller)',
            options: ['allait', 'allaient', 'iraient'],
            correctIndex: 1,
            explanation: 'Aller avec « ils » à l’imparfait → « allaient ».',
          },
        ],
      },
      {
        id: 'ch29-ex3',
        type: 'match',
        title: 'Associer le présent (nous) à l’imparfait (il)',
        instruction: 'Relie chaque indice du présent à la bonne forme à l’imparfait.',
        leftTitle: 'Indice au présent',
        rightTitle: 'Imparfait avec « il / elle »',
        pairs: [
          {
            left: 'nous faisons',
            right: 'elle faisait',
            explanation: 'Radical « fais- » + -ait.',
          },
          {
            left: 'nous prenons',
            right: 'il prenait',
            explanation: 'Radical « pren- » + -ait.',
          },
          {
            left: 'nous disons',
            right: 'elle disait',
            explanation: 'Radical « dis- » + -ait.',
          },
        ],
      },
      {
        id: 'ch29-ex4',
        type: 'word-click',
        title: 'Repérer les verbes à l’imparfait',
        instruction: 'Clique sur le verbe conjugué à l’imparfait dans chaque phrase.',
        items: [
          {
            sentence: 'Clara venait toujours avec le sourire.',
            targetWords: ['venait'],
            explanation: '« venait » est le verbe « venir » à l’imparfait.',
          },
          {
            sentence: 'Nous allions voir la maîtresse ensemble.',
            targetWords: ['allions'],
            explanation: '« allions » est le verbe « aller » à l’imparfait.',
          },
          {
            sentence: 'Vous étiez très solidaires ce jour-là.',
            targetWords: ['étiez'],
            explanation: '« étiez » est le verbe « être » à l’imparfait.',
          },
        ],
      },
      {
        id: 'ch29-ex5',
        type: 'classify',
        title: 'Bien orthographié ou erreur ?',
        instruction: 'Vérifie l’orthographe de chaque verbe à l’imparfait.',
        categories: ['Correct', 'Erreur'],
        items: [
          {
            text: 'je fesais attention',
            categoryIndex: 1,
            explanation: 'Erreur ! On écrit « je faisais ».',
          },
          {
            text: 'tu prenais sa défense',
            categoryIndex: 0,
            explanation: 'Exact ! « tu prenais ».',
          },
          {
            text: 'ils étaient amis',
            categoryIndex: 0,
            explanation: 'Exact ! « ils étaient ».',
          },
          {
            text: 'elle disais la vérité',
            categoryIndex: 1,
            explanation: 'Erreur ! Avec « elle », on écrit -ait : « elle disait ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 30 : L'imparfait des verbes avoir, savoir, voir, pouvoir, vouloir
  // =========================================================================
  {
    id: 30,
    themeId: 'conjugaison',
    subsection: 'L’imparfait',
    title: 'L’imparfait des verbes avoir, savoir, voir, pouvoir, vouloir',
    pageRef: 76,
    summary: 'Conjuguer à l’imparfait avoir, savoir, voir, pouvoir et vouloir avec le radical régulier de l’imparfait.',
    badge: {
      id: 'badge-ch-30',
      name: 'Gardien du Récit (2)',
      motto: 'Je raconte le passé avec justesse grâce aux verbes en -oir.',
      icon: 'sun',
    },
    lesson: {
      intro:
        'Contrairement au futur, les verbes avoir, savoir, voir, pouvoir et vouloir sont très faciles à l’imparfait !',
      rules: [
        {
          title: 'Les 5 radicaux à retenir',
          content:
            'Avoir → j’avais, nous avions. Savoir → je savais, nous savions. Voir → je voyais, nous voyions. Pouvoir → je pouvais, nous pouvions. Vouloir → je voulais, nous voulions.',
        },
        {
          title: 'Attention à « voir » avec nous et vous !',
          content:
            'On garde le « y » ET on ajoute le « i » de la terminaison : nous voyions, vous voyiez !',
        },
      ],
      examples: [
        {
          sentence: 'Avant, il avait peur, mais il savait qu’il pouvait compter sur sa classe.',
          highlight: 'avait / savait / pouvait',
          note: 'Les trois verbes suivent exactement la terminaison -ait.',
        },
      ],
      tip: 'Ne confonds pas « nous voyons » (présent) et « nous voyions » (imparfait, avec y + i) !',
      civicNote:
        'Comprendre ce qu’un camarade « voulait » ou ce qu’il « avait » sur le cœur est la clé de l’empathie.',
    },
    exercises: [
      {
        id: 'ch30-ex1',
        type: 'fill-blank',
        title: 'Conjuguer avoir, savoir, voir, pouvoir, vouloir à l’imparfait',
        instruction: 'Complète chaque phrase à l’imparfait.',
        items: [
          {
            before: '(vouloir) Le nouvel élève ',
            after: ' se faire des amis.',
            answer: 'voulait',
            choices: ['voulais', 'voulait', 'voulaient'],
            explanation: 'Sujet singulier « Le nouvel élève » → « voulait ».',
          },
          {
            before: '(voir) Nous ',
            after: ' bien qu’il était triste.',
            answer: 'voyions',
            choices: ['voyons', 'voyions', 'voions'],
            explanation: 'À l’imparfait, « voir » prend y + i → « nous voyions ».',
          },
          {
            before: '(pouvoir) Les élèves ',
            after: ' déposer un mot dans la boîte à écoute.',
            answer: 'pouvaient',
            choices: ['pouvaient', 'pouvait', 'pourraient'],
            explanation: 'Sujet pluriel « Les élèves » → « pouvaient ».',
          },
        ],
      },
      {
        id: 'ch30-ex2',
        type: 'choice',
        title: 'Présent ou imparfait ?',
        instruction: 'Choisis la forme conjuguée à l’IMPARFAIT.',
        items: [
          {
            prompt: '« Autrefois, vous ___ déjà réagir calmement. » (savoir)',
            options: ['savez', 'saviez', 'saurez'],
            correctIndex: 1,
            explanation: 'Imparfait avec « vous » → « saviez ».',
          },
          {
            prompt: '« J’___ envie que tout le monde se sente bien. » (avoir)',
            options: ['ai', 'avais', 'aurai'],
            correctIndex: 1,
            explanation: 'Imparfait avec « J’ » → « avais ».',
          },
          {
            prompt: '« Tu ___ toujours le côté positif chez les autres. » (voir)',
            options: ['vois', 'voyais', 'verras'],
            correctIndex: 1,
            explanation: 'Imparfait avec « Tu » → « voyais ».',
          },
        ],
      },
      {
        id: 'ch30-ex3',
        type: 'match',
        title: 'Relier l’infinitif à sa forme à l’imparfait',
        instruction: 'Associe chaque infinitif à la forme avec « nous » à l’imparfait.',
        leftTitle: 'Infinitif',
        rightTitle: 'Avec « nous » à l’imparfait',
        pairs: [
          {
            left: 'avoir',
            right: 'nous avions',
            explanation: 'Avoir → nous avions.',
          },
          {
            left: 'savoir',
            right: 'nous savions',
            explanation: 'Savoir → nous savions.',
          },
          {
            left: 'pouvoir',
            right: 'nous pouvions',
            explanation: 'Pouvoir → nous pouvions.',
          },
          {
            left: 'voir',
            right: 'nous voyions',
            explanation: 'Voir → nous voyions.',
          },
        ],
      },
      {
        id: 'ch30-ex4',
        type: 'word-click',
        title: 'Repérer les verbes à l’imparfait',
        instruction: 'Clique sur le verbe à l’imparfait dans chaque phrase.',
        items: [
          {
            sentence: 'Yanis savait que les moqueries sont interdites.',
            targetWords: ['savait'],
            explanation: '« savait » est « savoir » à l’imparfait.',
          },
          {
            sentence: 'Vous vouliez protéger votre camarade.',
            targetWords: ['vouliez'],
            explanation: '« vouliez » est « vouloir » à l’imparfait.',
          },
          {
            sentence: 'Elles avaient confiance en leur enseignante.',
            targetWords: ['avaient'],
            explanation: '« avaient » est « avoir » à l’imparfait.',
          },
        ],
      },
      {
        id: 'ch30-ex5',
        type: 'classify',
        title: 'Imparfait ou Futur ?',
        instruction: 'Attention à ne pas confondre les formes ! Classe chaque verbe.',
        categories: ['Imparfait', 'Futur'],
        items: [
          {
            text: 'je pouvais',
            categoryIndex: 0,
            explanation: 'Terminaison -ais → imparfait.',
          },
          {
            text: 'je pourrai',
            categoryIndex: 1,
            explanation: 'Deux « r » + -ai → futur.',
          },
          {
            text: 'nous saurons',
            categoryIndex: 1,
            explanation: 'Radical saur- + -ons → futur.',
          },
          {
            text: 'nous savions',
            categoryIndex: 0,
            explanation: 'Radical sav- + -ions → imparfait.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 31 : Le passé composé formé avec l'auxiliaire avoir
  // =========================================================================
  {
    id: 31,
    themeId: 'conjugaison',
    subsection: 'Les temps simples et composés',
    title: 'Le passé composé formé avec l’auxiliaire avoir',
    pageRef: 78,
    summary: 'Former le passé composé en deux mots : l’auxiliaire avoir au présent + le participe passé du verbe.',
    badge: {
      id: 'badge-ch-31',
      name: 'Maître du Passé Composé (Avoir)',
      motto: 'J’ai écouté, tu as aidé : je maîtrise l’auxiliaire avoir !',
      icon: 'award',
    },
    lesson: {
      intro:
        'Le passé composé exprime une action passée et terminée. On l’appelle temps « composé » car le verbe est formé de DEUX mots !',
      rules: [
        {
          title: 'Formation avec l’auxiliaire avoir',
          content:
            'Auxiliaire AVOIR au présent (ai, as, a, avons, avez, ont) + participe passé du verbe conjugué.',
        },
        {
          title: 'La fin du participe passé',
          content:
            '1er groupe → -é (j’ai aidé, ils ont parlé). 2e groupe → -i (nous avons agi, elle a choisi). 3e groupe → -u, -i, -s ou -t (j’ai vu, tu as pris, il a dit, nous avons fait).',
        },
        {
          title: 'Règle d’accord en CM1 avec « avoir »',
          content:
            'Avec l’auxiliaire « avoir », le participe passé NE S’ACCORDE PAS avec le sujet ! Ex : « Elles ont défendu leur ami » (jamais -es).',
        },
      ],
      examples: [
        {
          sentence: 'Les élèves ont écrit une chanson contre le harcèlement.',
          highlight: 'ont écrit',
          note: 'Auxiliaire « ont » + participe passé « écrit » (invariable avec le sujet).',
        },
        {
          sentence: 'Tu as choisi des mots bienveillants.',
          highlight: 'as choisi',
          note: 'Auxiliaire « as » + participe passé « choisi » (2e groupe en -i).',
        },
      ],
      tip: 'Pour vérifier si un participe passé du 3e groupe se termine par une lettre muette (-s ou -t), mets-le au féminin dans ta tête : « pris » → « prise » (donc un -s !), « dit » → « dite » (donc un -t !).',
      civicNote:
        '« J’ai osé parler », « Nous avons soutenu notre ami » : chaque bonne action accomplie fait grandir la confiance de toute la classe.',
    },
    exercises: [
      {
        id: 'ch31-ex1',
        type: 'fill-blank',
        title: 'Former le passé composé avec avoir',
        instruction: 'Complète chaque phrase au passé composé.',
        items: [
          {
            before: '(consoler) Hier, Emma ',
            after: ' son voisin triste.',
            answer: 'a consolé',
            choices: ['a consolé', 'a consoler', 'est consolé'],
            explanation: 'Auxiliaire « a » + participe passé « consolé » (-é).',
          },
          {
            before: '(réagir) Les témoins ',
            after: ' avec beaucoup de courage.',
            answer: 'ont réagi',
            choices: ['ont réagi', 'ont réagis', 'sont réagi'],
            explanation: 'Avec « avoir », « réagi » ne s’accorde pas avec « Les témoins ».',
          },
          {
            before: '(dire) Nous ',
            after: ' stop aux moqueries.',
            answer: 'avons dit',
            choices: ['avons di', 'avons dit', 'avons dis'],
            explanation: 'Féminin « dite » → le participe passé « dit » prend un -t.',
          },
        ],
      },
      {
        id: 'ch31-ex2',
        type: 'choice',
        title: 'Trouver la bonne lettre finale du participe passé',
        instruction: 'Choisis le participe passé correctement orthographié.',
        items: [
          {
            prompt: '« Ils ont ___ la défense de leur camarade. » (prendre)',
            options: ['pri', 'pris', 'prit'],
            correctIndex: 1,
            explanation: 'Au féminin on dit « prise » → donc « pris » avec un -s.',
          },
          {
            prompt: '« Vous avez ___ une très belle affiche. » (faire)',
            options: ['fai', 'fais', 'fait'],
            correctIndex: 2,
            explanation: 'Au féminin on dit « faite » → donc « fait » avec un -t.',
          },
          {
            prompt: '« Elles ont ___ toute la scène dans la cour. » (voir)',
            options: ['vu', 'vues', 'vus'],
            correctIndex: 0,
            explanation: 'Avec « avoir », le participe passé ne s’accorde pas avec le sujet « Elles » → « vu ».',
          },
        ],
      },
      {
        id: 'ch31-ex3',
        type: 'word-click',
        title: 'Repérer les DEUX mots du passé composé',
        instruction: 'Clique sur l’auxiliaire ET le participe passé dans chaque phrase.',
        items: [
          {
            sentence: 'Léo a écouté son camarade.',
            targetWords: ['a', 'écouté'],
            explanation: 'Le passé composé est formé des deux mots « a écouté ».',
          },
          {
            sentence: 'Nous avons protégé le nouvel élève.',
            targetWords: ['avons', 'protégé'],
            explanation: 'Auxiliaire « avons » + participe passé « protégé ».',
          },
          {
            sentence: 'Tu as choisi la gentillesse.',
            targetWords: ['as', 'choisi'],
            explanation: 'Auxiliaire « as » + participe passé « choisi ».',
          },
        ],
      },
      {
        id: 'ch31-ex4',
        type: 'match',
        title: 'Relier l’infinitif à son participe passé',
        instruction: 'Associe chaque verbe à son participe passé exact.',
        leftTitle: 'Infinitif',
        rightTitle: 'Participe passé',
        pairs: [
          {
            left: 'pouvoir',
            right: 'pu',
            explanation: 'J’ai pu aider.',
          },
          {
            left: 'vouloir',
            right: 'voulu',
            explanation: 'Il a voulu dialoguer.',
          },
          {
            left: 'écrire',
            right: 'écrit',
            explanation: 'Elle a écrit un mot gentil.',
          },
          {
            left: 'savoir',
            right: 'su',
            explanation: 'Tu as su réagir.',
          },
        ],
      },
      {
        id: 'ch31-ex5',
        type: 'classify',
        title: 'Terminaison du participe passé : -é, -i ou autre ?',
        instruction: 'Classe chaque participe passé selon sa finale.',
        categories: ['Finit par -é', 'Finit par -i', 'Finit par -u / -s / -t'],
        items: [
          {
            text: 'partagé',
            categoryIndex: 0,
            explanation: 'Verbe du 1er groupe → -é.',
          },
          {
            text: 'réfléchi',
            categoryIndex: 1,
            explanation: 'Verbe du 2e groupe → -i.',
          },
          {
            text: 'compris',
            categoryIndex: 2,
            explanation: 'Verbe du 3e groupe → -s.',
          },
          {
            text: 'voulu',
            categoryIndex: 2,
            explanation: 'Verbe du 3e groupe → -u.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 32 : Le passé composé formé avec l'auxiliaire être
  // =========================================================================
  {
    id: 32,
    themeId: 'conjugaison',
    subsection: 'Les temps simples et composés',
    title: 'Le passé composé formé avec l’auxiliaire être',
    pageRef: 80,
    summary: 'Conjuguer au passé composé avec être et accorder le participe passé en genre et en nombre avec le sujet.',
    badge: {
      id: 'badge-ch-32',
      name: 'Maître du Passé Composé (Être)',
      motto: 'Avec l’auxiliaire être, j’accorde toujours le participe passé avec le sujet !',
      icon: 'shield',
    },
    lesson: {
      intro:
        'Environ quatorze verbes de mouvement ou de changement d’état (aller, venir, arriver, partir, entrer, sortir, rester, tomber, devenir...) forment leur passé composé avec l’auxiliaire ÊTRE.',
      rules: [
        {
          title: 'La règle d’or de l’accord avec « être »',
          content:
            'Avec l’auxiliaire ÊTRE, le participe passé s’accorde TOUJOURS en genre (masculin/féminin) et en nombre (singulier/pluriel) avec le SUJET !',
        },
        {
          title: 'Les 4 terminaisons possibles',
          content:
            'Masculin singulier : il est allé. Féminin singulier : elle est allée (+e). Masculin pluriel : ils sont allés (+s). Féminin pluriel : elles sont allées (+es).',
        },
      ],
      examples: [
        {
          sentence: 'Clara est allée voir la directrice avec son amie.',
          highlight: 'est allée',
          note: '« Clara » est féminin singulier → on ajoute un « e » à « allé ».',
        },
        {
          sentence: 'Les deux enfants sont devenus de vrais amis.',
          highlight: 'sont devenus',
          note: '« Les deux enfants » est masculin pluriel → on ajoute un « s » à « devenu ».',
        },
      ],
      tip: 'Dès que tu vois « suis, es, est, sommes, êtes, sont » devant un participe passé, allume ton radar d’accord avec le sujet !',
      civicNote:
        '« Elle est venue l’aider », « Ils sont restés à ses côtés » : ne jamais laisser une victime isolée change tout !',
    },
    exercises: [
      {
        id: 'ch32-ex1',
        type: 'fill-blank',
        title: 'Accorder le participe passé avec « être »',
        instruction: 'Choisis le participe passé correctement accordé avec le sujet.',
        items: [
          {
            before: '(arriver) Maïa est ',
            after: ' en souriant ce matin.',
            answer: 'arrivée',
            choices: ['arrivé', 'arrivée', 'arrivées'],
            explanation: '« Maïa » (féminin singulier) + auxiliaire « être » → « arrivée ».',
          },
          {
            before: '(venir) Les filles de CM1 sont ',
            after: ' soutenir leur camarade.',
            answer: 'venues',
            choices: ['venu', 'venus', 'venues'],
            explanation: '« Les filles » (féminin pluriel) → « venues ».',
          },
          {
            before: '(rester) Tom et Hugo sont ',
            after: ' à côté du nouvel élève.',
            answer: 'restés',
            choices: ['resté', 'restés', 'restées'],
            explanation: '« Tom et Hugo » (masculin pluriel) → « restés ».',
          },
        ],
      },
      {
        id: 'ch32-ex2',
        type: 'choice',
        title: 'Auxiliaire être ou avoir ?',
        instruction: 'Choisis l’auxiliaire qui convient pour chaque verbe au passé composé.',
        items: [
          {
            prompt: '« Lina ___ allée prévenir un adulte. »',
            options: ['a', 'est'],
            correctIndex: 1,
            explanation: 'Le verbe « aller » se conjugue toujours avec « être » → « est allée ».',
          },
          {
            prompt: '« Les élèves ___ parlé du respect en classe. »',
            options: ['ont', 'sont'],
            correctIndex: 0,
            explanation: 'Le verbe « parler » se conjugue avec « avoir » → « ont parlé ».',
          },
          {
            prompt: '« Le conflit ___ devenu un souvenir grâce au dialogue. »',
            options: ['a', 'est'],
            correctIndex: 1,
            explanation: 'Le verbe « devenir » se conjugue avec « être » → « est devenu ».',
          },
        ],
      },
      {
        id: 'ch32-ex3',
        type: 'classify',
        title: 'Accord correct ou erreur ?',
        instruction: 'Vérifie l’accord du participe passé employé avec « être ».',
        categories: ['Accord correct', 'Erreur d’accord'],
        items: [
          {
            text: 'Elles sont parties chercher la maîtresse.',
            categoryIndex: 0,
            explanation: 'Féminin pluriel + être → « parties » est exact !',
          },
          {
            text: 'Zoé est tombé dans la cour.',
            categoryIndex: 1,
            explanation: 'Erreur ! « Zoé » est féminin → « est tombée ».',
          },
          {
            text: 'Ils sont entrés calmement en classe.',
            categoryIndex: 0,
            explanation: 'Masculin pluriel + être → « entrés » est exact !',
          },
          {
            text: 'Les déléguées sont venu aider.',
            categoryIndex: 1,
            explanation: 'Erreur ! « Les déléguées » est féminin pluriel → « sont venues ».',
          },
        ],
      },
      {
        id: 'ch32-ex4',
        type: 'word-click',
        title: 'Repérer le participe passé accordé',
        instruction: 'Clique sur le participe passé dans chaque phrase au passé composé.',
        items: [
          {
            sentence: 'Inès est venue consoler son amie.',
            targetWords: ['venue'],
            explanation: '« venue » est le participe passé accordé au féminin singulier.',
          },
          {
            sentence: 'Nos camarades sont arrivés à temps.',
            targetWords: ['arrivés'],
            explanation: '« arrivés » est accordé au masculin pluriel.',
          },
          {
            sentence: 'Les deux classes sont devenues partenaires.',
            targetWords: ['devenues'],
            explanation: '« devenues » est accordé au féminin pluriel.',
          },
        ],
      },
      {
        id: 'ch32-ex5',
        type: 'match',
        title: 'Associer le sujet au bon participe passé',
        instruction: 'Relie chaque sujet au passé composé correctement accordé.',
        leftTitle: 'Sujet',
        rightTitle: 'Passé composé avec être',
        pairs: [
          {
            left: 'La directrice',
            right: 'est sortie dans la cour.',
            explanation: 'Féminin singulier → sortie.',
          },
          {
            left: 'Les deux garçons',
            right: 'sont sortis ensemble.',
            explanation: 'Masculin pluriel → sortis.',
          },
          {
            left: 'Les deux amies',
            right: 'sont sorties en riant.',
            explanation: 'Féminin pluriel → sorties.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 33 : Les temps simples et les temps composés
  // =========================================================================
  {
    id: 33,
    themeId: 'conjugaison',
    subsection: 'Les temps simples et composés',
    title: 'Les temps simples et les temps composés',
    pageRef: 82,
    summary: 'Distinguer un temps simple (1 mot : présent, imparfait, futur) d’un temps composé (2 mots : auxiliaire + participe passé).',
    badge: {
      id: 'badge-ch-33',
      name: 'Capitaine de Tous les Temps',
      motto: 'Je reconnais immédiatement un temps simple d’un temps composé !',
      icon: 'compass',
    },
    lesson: {
      intro:
        'En conjugaison, chaque temps appartient à l’une des deux grandes familles : les temps simples et les temps composés.',
      rules: [
        {
          title: 'Les temps simples (1 seul mot)',
          content:
            'Le verbe conjugué est formé d’un seul mot : le présent (j’aide), l’imparfait (j’aidais), le futur (j’aiderai).',
        },
        {
          title: 'Les temps composés (2 mots)',
          content:
            'Le verbe conjugué est formé de deux mots : l’auxiliaire être ou avoir + le participe passé. Exemple : le passé composé (j’ai aidé, elle est venue).',
        },
        {
          title: 'Attention au piège de « être » et « avoir » seuls !',
          content:
            'Dans « Il est gentil » ou « Nous avons du courage », « est » et « avons » sont seuls (sans participe passé) : c’est du PRÉSENT (temps simple) !',
        },
      ],
      examples: [
        {
          sentence: 'Lina est courageuse (temps simple) : elle est intervenue (temps composé).',
          highlight: 'est / est intervenue',
          note: '« est » seul = présent ; « est intervenue » = passé composé !',
        },
      ],
      tip: 'Compte les mots qui forment le verbe ! 1 mot = temps simple ; 2 mots (auxiliaire + participe passé) = temps composé.',
      civicNote:
        'Qu’on parle au passé composé (« tu as agi »), au présent (« tu aides ») ou au futur (« nous protégerons »), chaque temps sert la bienveillance !',
    },
    exercises: [
      {
        id: 'ch33-ex1',
        type: 'classify',
        title: 'Temps simple ou temps composé ?',
        instruction: 'Classe chaque phrase dans la bonne colonne.',
        categories: ['Temps simple (1 mot)', 'Temps composé (2 mots)'],
        items: [
          {
            text: 'Nous écoutons le témoignage.',
            categoryIndex: 0,
            explanation: '« écoutons » (1 mot, présent) → temps simple.',
          },
          {
            text: 'Nous avons écouté le témoignage.',
            categoryIndex: 1,
            explanation: '« avons écouté » (2 mots, passé composé) → temps composé.',
          },
          {
            text: 'Elle est très bienveillante.',
            categoryIndex: 0,
            explanation: 'Piège ! « est » est seul (présent de être) → temps simple.',
          },
          {
            text: 'Elle est venue nous aider.',
            categoryIndex: 1,
            explanation: '« est venue » (auxiliaire + participe passé) → temps composé.',
          },
        ],
      },
      {
        id: 'ch33-ex2',
        type: 'choice',
        title: 'Identifier le temps exact de la phrase',
        instruction: 'Indique à quel temps est conjugué le verbe de chaque phrase.',
        items: [
          {
            prompt: '« Hier, les élèves ont fabriqué une boîte à compliments. »',
            options: ['Présent (temps simple)', 'Imparfait (temps simple)', 'Passé composé (temps composé)'],
            correctIndex: 2,
            explanation: '« ont fabriqué » comporte 2 mots → passé composé.',
          },
          {
            prompt: '« Autrefois, il n’osait pas demander de l’aide. »',
            options: ['Imparfait (temps simple)', 'Passé composé (temps composé)', 'Futur (temps simple)'],
            correctIndex: 0,
            explanation: '« osait » (1 mot en -ait) → imparfait.',
          },
          {
            prompt: '« Demain, nous accueillerons un nouveau camarade. »',
            options: ['Présent (temps simple)', 'Futur (temps simple)', 'Passé composé (temps composé)'],
            correctIndex: 1,
            explanation: '« accueillerons » (1 mot au futur) → temps simple.',
          },
        ],
      },
      {
        id: 'ch33-ex3',
        type: 'word-click',
        title: 'Cliquer sur le verbe complet (1 ou 2 mots)',
        instruction: 'Clique sur le verbe conjugué entier (1 mot si temps simple, 2 mots si temps composé).',
        items: [
          {
            sentence: 'Clara a défendu son ami.',
            targetWords: ['a', 'défendu'],
            explanation: 'Temps composé : les deux mots « a défendu » forment le verbe.',
          },
          {
            sentence: 'Les enfants respectent la charte.',
            targetWords: ['respectent'],
            explanation: 'Temps simple : un seul mot « respectent ».',
          },
          {
            sentence: 'Ils sont devenus amis.',
            targetWords: ['sont', 'devenus'],
            explanation: 'Temps composé avec être : « sont devenus ».',
          },
        ],
      },
      {
        id: 'ch33-ex4',
        type: 'fill-blank',
        title: 'Passer d’un temps simple à un temps composé',
        instruction: 'Transforme le verbe au passé composé (temps composé).',
        items: [
          {
            before: '« Tu aides ton voisin. » → Au passé composé : Tu ',
            after: ' ton voisin.',
            answer: 'as aidé',
            choices: ['as aidé', 'aidais', 'aideras'],
            explanation: 'Temps composé = auxiliaire « as » + « aidé ».',
          },
          {
            before: '« Elles arrivent ensemble. » → Au passé composé : Elles ',
            after: ' ensemble.',
            answer: 'sont arrivées',
            choices: ['arrivaient', 'sont arrivées', 'arriveront'],
            explanation: 'Temps composé avec être accordé au féminin pluriel → « sont arrivées ».',
          },
          {
            before: '« Nous choisissons la paix. » → Au passé composé : Nous ',
            after: ' la paix.',
            answer: 'avons choisi',
            choices: ['choisissions', 'avons choisi', 'choisirons'],
            explanation: 'Temps composé avec avoir → « avons choisi ».',
          },
        ],
      },
      {
        id: 'ch33-ex5',
        type: 'match',
        title: 'Relier chaque verbe à sa famille de temps',
        instruction: 'Associe chaque exemple à la description qui correspond.',
        leftTitle: 'Exemple',
        rightTitle: 'Analyse',
        pairs: [
          {
            left: 'Nous avons du courage.',
            right: 'Temps simple (verbe avoir au présent)',
            explanation: '« avons » n’est pas suivi d’un participe passé.',
          },
          {
            left: 'Nous avons eu du courage.',
            right: 'Temps composé (passé composé de avoir)',
            explanation: 'Auxiliaire « avons » + participe passé « eu ».',
          },
          {
            left: 'Nous aurons du courage.',
            right: 'Temps simple (verbe avoir au futur)',
            explanation: 'Un seul mot « aurons ».',
          },
        ],
      },
    ],
  },
];
