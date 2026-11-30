import type { Chapter } from '../types/curriculum';

export const GRAMMAIRE_PART_1: Chapter[] = [
  // =========================================================================
  // CHAPITRE 1 : Les phrases déclarative, interrogative et impérative
  // =========================================================================
  {
    id: 1,
    themeId: 'grammaire',
    subsection: 'La phrase',
    title: 'Les phrases déclarative, interrogative et impérative',
    pageRef: 12,
    summary: 'Reconnaître et construire les trois types de phrases pour informer, questionner ou donner un conseil.',
    badge: {
      id: 'badge-ch-1',
      name: 'Architecte des Phrases',
      motto: 'Je choisis le bon type de phrase pour dialoguer.',
      icon: 'message',
    },
    lesson: {
      intro:
        'En français, une phrase commence par une majuscule, a un sens et se termine par un signe de ponctuation. Selon ce que l’on veut exprimer, on utilise trois grands types de phrases.',
      rules: [
        {
          title: 'La phrase déclarative',
          content:
            'Elle sert à donner une information, raconter un fait ou exprimer un avis. Elle se termine par un point (.) ou parfois par des points de suspension (...).',
        },
        {
          title: 'La phrase interrogative',
          content:
            'Elle sert à poser une question. Elle se termine toujours par un point d’interrogation (?). Elle peut commencer par un mot interrogatif (Est-ce que, Pourquoi, Comment, Qui...).',
        },
        {
          title: 'La phrase impérative (ou injonctive)',
          content:
            'Elle sert à donner un ordre, un conseil ou une interdiction. Le verbe est à l’impératif (sans sujet exprimé) et elle se termine par un point (.) ou un point d’exclamation (!).',
        },
      ],
      examples: [
        {
          sentence: 'Lina invite le nouvel élève à jouer avec son groupe.',
          highlight: '.',
          note: 'Phrase déclarative : elle raconte une action bienveillante.',
        },
        {
          sentence: 'Veux-tu venir t’asseoir à côté de nous à la cantine ?',
          highlight: '?',
          note: 'Phrase interrogative : elle pose une question pour inclure un camarade.',
        },
        {
          sentence: 'Parle tout de suite à un adulte si tu es témoin de moqueries !',
          highlight: 'Parle',
          note: 'Phrase impérative : le verbe est à l’impératif pour donner un conseil important.',
        },
      ],
      tip: 'Dans une phrase impérative, on ne voit jamais le pronom sujet (tu, nous, vous) devant le verbe : « Écoute ton camarade. »',
      civicNote:
        'Poser une question gentille (« Est-ce que ça va ? ») ou donner un conseil clair (« Arrête, ce n’est pas drôle ! ») aide concrètement à stopper une situation de harcèlement.',
    },
    exercises: [
      {
        id: 'ch1-ex1',
        type: 'choice',
        title: 'Identifier le type de phrase',
        instruction: 'Lis chaque phrase prononcée dans la cour et indique son type.',
        items: [
          {
            prompt: '« Pourquoi restes-tu tout seul près du mur ? »',
            options: ['Phrase déclarative', 'Phrase interrogative', 'Phrase impérative'],
            correctIndex: 1,
            explanation: 'Elle pose une question et se termine par un point d’interrogation (?).',
          },
          {
            prompt: '« Aide ton camarade à ramasser ses cahiers. »',
            options: ['Phrase déclarative', 'Phrase interrogative', 'Phrase impérative'],
            correctIndex: 2,
            explanation: 'Le verbe « Aide » est à l’impératif sans sujet : c’est un conseil/ordre.',
          },
          {
            prompt: '« Notre classe a signé une charte contre le harcèlement. »',
            options: ['Phrase déclarative', 'Phrase interrogative', 'Phrase impérative'],
            correctIndex: 0,
            explanation: 'Elle donne une information et se termine par un point simple.',
          },
        ],
      },
      {
        id: 'ch1-ex2',
        type: 'classify',
        title: 'Trier les phrases de la cour de récréation',
        instruction: 'Range chaque phrase dans la bonne colonne selon son type.',
        categories: ['Déclarative', 'Interrogative', 'Impérative'],
        items: [
          {
            text: 'Tout le monde a le droit de se sentir en sécurité.',
            categoryIndex: 0,
            explanation: 'C’est une affirmation qui informe : phrase déclarative.',
          },
          {
            text: 'Est-ce que quelqu’un t’embête depuis plusieurs jours ?',
            categoryIndex: 1,
            explanation: 'Elle pose une question avec « Est-ce que » et « ? ».',
          },
          {
            text: 'Respectons les différences de chacun !',
            categoryIndex: 2,
            explanation: '« Respectons » est à l’impératif : c’est un conseil collectif.',
          },
          {
            text: 'Stoppe les rumeurs dès que tu les entends.',
            categoryIndex: 2,
            explanation: '« Stoppe » donne une consigne claire sans sujet exprimé.',
          },
        ],
      },
      {
        id: 'ch1-ex3',
        type: 'word-click',
        title: 'Repérer le verbe à l’impératif ou le mot interrogatif',
        instruction: 'Clique sur le mot clé qui indique que la phrase est interrogative ou impérative.',
        items: [
          {
            sentence: 'Préviens la maîtresse lorsque tu vois une injustice.',
            targetWords: ['Préviens'],
            explanation: '« Préviens » est le verbe à l’impératif en tête de phrase.',
          },
          {
            sentence: 'Comment pouvons-nous accueillir le nouvel élève ?',
            targetWords: ['Comment'],
            explanation: '« Comment » est le mot interrogatif qui ouvre la question.',
          },
          {
            sentence: 'Écoutez votre ami sans vous moquer.',
            targetWords: ['Écoutez'],
            explanation: '« Écoutez » est un verbe conjugué à l’impératif.',
          },
        ],
      },
      {
        id: 'ch1-ex4',
        type: 'fill-blank',
        title: 'Compléter la ponctuation et les débuts de phrases',
        instruction: 'Choisis ou écris l’élément manquant pour respecter le type demandé.',
        items: [
          {
            before: '(Interrogative) ',
            after: ' peux-tu aider un camarade triste ?',
            answer: 'Comment',
            choices: ['Comment', 'Aide', 'Bravo'],
            explanation: '« Comment » permet de former une phrase interrogative.',
          },
          {
            before: '(Impérative) ',
            after: ' gentiment à tes voisins de table.',
            answer: 'Parle',
            choices: ['Tu parles', 'Parle', 'Qui parle'],
            explanation: 'À l’impératif, le verbe s’emploie sans sujet : « Parle ».',
          },
          {
            before: '(Déclarative) Les témoins ont un grand rôle pour défendre la victime',
            after: '',
            answer: '.',
            choices: ['.', '?', '!'],
            explanation: 'Une phrase déclarative neutre se termine par un point.',
          },
        ],
      },
      {
        id: 'ch1-ex5',
        type: 'match',
        title: 'Associer chaque intention au bon exemple',
        instruction: 'Relie chaque intention de communication à la phrase correspondante.',
        leftTitle: 'Intention',
        rightTitle: 'Phrase',
        pairs: [
          {
            left: 'Poser une question à un ami isolé',
            right: 'As-tu envie de jouer au ballon avec nous ?',
            explanation: 'C’est une phrase interrogative.',
          },
          {
            left: 'Donner un conseil pour réagir au harcèlement',
            right: 'Confie-toi vite à un adulte de confiance !',
            explanation: 'C’est une phrase impérative.',
          },
          {
            left: 'Informer sur les règles de la classe',
            right: 'Dans cette école, on refuse les moqueries répétées.',
            explanation: 'C’est une phrase déclarative.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 2 : Les formes négative et exclamative
  // =========================================================================
  {
    id: 2,
    themeId: 'grammaire',
    subsection: 'La phrase',
    title: 'Les formes négative et exclamative',
    pageRef: 14,
    summary: 'Reconnaître et employer les formes négative (ne... pas, ne... jamais) et exclamative (!).',
    badge: {
      id: 'badge-ch-2',
      name: 'Voix Claire du Respect',
      motto: 'Je sais dire non au harcèlement et exprimer mes émotions.',
      icon: 'shield',
    },
    lesson: {
      intro:
        'En plus de son type (déclarative, interrogative, impérative), chaque phrase peut prendre différentes formes : affirmative ou négative, et aussi la forme exclamative.',
      rules: [
        {
          title: 'La forme négative',
          content:
            'Elle sert à dire « non », à nier un fait ou à exprimer une interdiction. Elle utilise deux mots de négation qui encadrent le verbe : ne... pas, n’... jamais, ne... plus, ne... rien, ne... personne.',
        },
        {
          title: 'La forme exclamative',
          content:
            'Elle exprime une émotion forte (joie, colère, surprise, indignation). Elle se termine par un point d’exclamation (!) et commence souvent par Comme, Quel(le), Que...',
        },
        {
          title: 'Cumuler les formes',
          content:
            'Une phrase peut être à la fois négative ET exclamative ! Exemple : « Ne te moque jamais de lui ! »',
        },
      ],
      examples: [
        {
          sentence: 'Nous ne laissons jamais un élève seul face aux moqueries.',
          highlight: 'ne ... jamais',
          note: 'Forme négative : les mots « ne » et « jamais » encadrent le verbe « laissons ».',
        },
        {
          sentence: 'Quelle belle preuve d’amitié tu viens de montrer !',
          highlight: 'Quelle ... !',
          note: 'Forme exclamative : elle exprime l’admiration et se termine par « ! ».',
        },
        {
          sentence: 'Il n’accepte plus les surnoms méchants !',
          highlight: 'n’ ... plus !',
          note: 'Cette phrase combine la forme négative et la forme exclamative.',
        },
      ],
      tip: 'À l’oral, on oublie parfois le « ne » ou « n’ », mais à l’écrit il faut TOUJOURS les deux mots de négation !',
      civicNote:
        'Savoir formuler une phrase négative ferme (« Non, je ne participe pas à cette rumeur ! ») donne de la force pour poser des limites face au harcèlement.',
    },
    exercises: [
      {
        id: 'ch2-ex1',
        type: 'classify',
        title: 'Affirmative ou négative ?',
        instruction: 'Classe chaque phrase selon qu’elle est à la forme affirmative ou négative.',
        categories: ['Forme affirmative', 'Forme négative'],
        items: [
          {
            text: 'Je ne répète jamais une méchante rumeur.',
            categoryIndex: 1,
            explanation: '« ne... jamais » marque la forme négative.',
          },
          {
            text: 'Les élèves écoutent le point de vue de chacun.',
            categoryIndex: 0,
            explanation: 'Il n’y a aucun mot de négation : elle est affirmative.',
          },
          {
            text: 'Personne ne doit subir des insultes à l’école.',
            categoryIndex: 1,
            explanation: '« Personne ne » exprime la négation.',
          },
          {
            text: 'Nous protégeons les plus fragiles dans la cour.',
            categoryIndex: 0,
            explanation: 'Elle affirme un comportement positif : forme affirmative.',
          },
        ],
      },
      {
        id: 'ch2-ex2',
        type: 'word-click',
        title: 'Repérer les mots de la négation',
        instruction: 'Clique sur les DEUX mots de négation dans chaque phrase.',
        items: [
          {
            sentence: 'Léo ne rit pas des blagues blessantes.',
            targetWords: ['ne', 'pas'],
            explanation: '« ne » et « pas » encadrent le verbe « rit ».',
          },
          {
            sentence: 'Maïa ne garde plus ce secret triste.',
            targetWords: ['ne', 'plus'],
            explanation: '« ne » et « plus » forment la négation autour de « garde ».',
          },
          {
            sentence: 'On ne partage jamais de photo sans autorisation.',
            targetWords: ['ne', 'jamais'],
            explanation: '« ne » et « jamais » encadrent le verbe « partage ».',
          },
        ],
      },
      {
        id: 'ch2-ex3',
        type: 'choice',
        title: 'Reconnaître la forme exclamative',
        instruction: 'Indique si chaque phrase est exclamative, négative, ou les deux à la fois.',
        items: [
          {
            prompt: '« Comme c’est courageux d’avoir défendu Samir ! »',
            options: ['Uniquement exclamative', 'Uniquement négative', 'Négative et exclamative'],
            correctIndex: 0,
            explanation: 'Elle exprime une forte émotion avec « Comme... ! » sans négation.',
          },
          {
            prompt: '« Ne cache pas tes larmes, viens en parler ! »',
            options: ['Uniquement exclamative', 'Uniquement négative', 'Négative et exclamative'],
            correctIndex: 2,
            explanation: 'Elle contient « Ne... pas » (négative) et se termine par « ! » (exclamative).',
          },
          {
            prompt: '« Cette moquerie n’est pas drôle du tout. »',
            options: ['Uniquement exclamative', 'Uniquement négative', 'Négative et exclamative'],
            correctIndex: 1,
            explanation: 'Elle contient « n’... pas » mais se termine par un point simple.',
          },
        ],
      },
      {
        id: 'ch2-ex4',
        type: 'fill-blank',
        title: 'Compléter les négations et exclamations',
        instruction: 'Complète chaque phrase avec le bon mot.',
        items: [
          {
            before: 'Je ',
            after: ' tolère jamais les bousculades volontaires.',
            answer: 'ne',
            choices: ['ne', 'n’', 'pas'],
            explanation: 'Devant une consonne (« tolère »), on écrit « ne ».',
          },
          {
            before: 'Il ',
            after: ' a plus peur d’aller en récréation depuis qu’il en a parlé.',
            answer: "n'",
            acceptedAnswers: ['n’'],
            choices: ["n'", 'ne', 'jamais'],
            explanation: 'Devant une voyelle (« a »), « ne » devient « n’ ».',
          },
          {
            before: '',
            after: ' soulagement de retrouver des amis bienveillants !',
            answer: 'Quel',
            choices: ['Quel', 'Quelle', 'Ne'],
            explanation: '« Soulagement » est masculin singulier : on écrit « Quel ».',
          },
        ],
      },
      {
        id: 'ch2-ex5',
        type: 'match',
        title: 'Transformer en phrase négative',
        instruction: 'Associe chaque phrase affirmative à sa transformation négative exacte.',
        leftTitle: 'Phrase affirmative',
        rightTitle: 'Phrase négative',
        pairs: [
          {
            left: 'Il se moque encore de ses lunettes.',
            right: 'Il ne se moque plus de ses lunettes.',
            explanation: 'Le contraire de « encore » à la forme négative est « ne... plus ».',
          },
          {
            left: 'Elle reste toujours seule.',
            right: 'Elle ne reste jamais seule.',
            explanation: 'Le contraire de « toujours » est « ne... jamais ».',
          },
          {
            left: 'Ils cachent quelque chose à l’adulte.',
            right: 'Ils ne cachent rien à l’adulte.',
            explanation: 'Le contraire de « quelque chose » est « ne... rien ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 3 : Reconnaitre un verbe conjugué à un temps simple (1)
  // =========================================================================
  {
    id: 3,
    themeId: 'grammaire',
    subsection: 'Le verbe',
    title: 'Reconnaitre un verbe conjugué à un temps simple (1)',
    pageRef: 16,
    summary: 'Repérer le verbe conjugué dans une phrase en changeant le temps ou en utilisant la forme négative.',
    badge: {
      id: 'badge-ch-3',
      name: 'Détective de l’Action',
      motto: 'Je repère les verbes qui font bouger la bienveillance.',
      icon: 'compass',
    },
    lesson: {
      intro:
        'Le verbe est le cœur de la phrase : il exprime le plus souvent une action (aider, parler, écouter) ou un état (être, sembler, devenir). À un temps simple, il est formé d’un seul mot.',
      rules: [
        {
          title: 'L’astuce du changement de temps',
          content:
            'Si on ajoute « Hier » ou « Demain » au début de la phrase, le verbe conjugué est le mot qui change de forme ! Exemple : « Aujourd’hui, Tom aide Lina » → « Demain, Tom aidera Lina. »',
        },
        {
          title: 'L’astuce de la négation « ne... pas »',
          content:
            'À un temps simple, le verbe conjugué se place exactement entre « ne » et « pas ». Exemple : « L’élève parle » → « L’élève ne parle pas. »',
        },
      ],
      examples: [
        {
          sentence: 'Camille console son ami dans la cour.',
          highlight: 'console',
          note: '« Camille ne console pas son ami » : « console » est le verbe conjugué.',
        },
        {
          sentence: 'Les délégués organisent un conseil de classe.',
          highlight: 'organisent',
          note: 'Demain, les délégués organiseront : « organisent » varie avec le temps.',
        },
        {
          sentence: 'Ce climat scolaire semble très apaisé.',
          highlight: 'semble',
          note: '« semble » est un verbe d’état conjugué au présent.',
        },
      ],
      tip: 'Attention aux noms qui ressemblent à des verbes ! Dans « Le respect compte beaucoup », « respect » est un nom (précédé de « Le ») et « compte » est le verbe.',
      civicNote:
        'Les verbes d’action comme écouter, soutenir, défendre et prévenir montrent que chacun peut agir contre le harcèlement.',
    },
    exercises: [
      {
        id: 'ch3-ex1',
        type: 'word-click',
        title: 'Cliquer sur le verbe conjugué',
        instruction: 'Dans chaque phrase, clique sur le verbe conjugué à un temps simple.',
        items: [
          {
            sentence: 'Noa partage son goûter avec le nouvel élève.',
            targetWords: ['partage'],
            explanation: '« Noa ne partage pas... » : « partage » est le verbe conjugué.',
          },
          {
            sentence: 'La directrice écoute attentivement le témoignage.',
            targetWords: ['écoute'],
            explanation: 'Demain, la directrice écoutera : « écoute » est le verbe.',
          },
          {
            sentence: 'Les camarades protègent leur ami.',
            targetWords: ['protègent'],
            explanation: '« protègent » est le verbe conjugué au présent.',
          },
        ],
      },
      {
        id: 'ch3-ex2',
        type: 'choice',
        title: 'Utiliser l’astuce du changement de temps',
        instruction: 'Quel mot change si on commence la phrase par « Demain » ?',
        items: [
          {
            prompt: '« Aujourd’hui, nous défendons le calme en classe. »',
            options: ['nous', 'défendons', 'calme'],
            correctIndex: 1,
            explanation: '« Demain, nous défendrons... » : c’est le verbe « défendons » qui change.',
          },
          {
            prompt: '« Aujourd’hui, cette parole blesse ton voisin. »',
            options: ['parole', 'blesse', 'voisin'],
            correctIndex: 1,
            explanation: '« Demain, cette parole blessera... » : « blesse » est le verbe.',
          },
          {
            prompt: '« Aujourd’hui, les enfants respectent la règle du jeu. »',
            options: ['enfants', 'respectent', 'règle'],
            correctIndex: 1,
            explanation: '« Demain, les enfants respecteront... » : « respectent » est le verbe.',
          },
        ],
      },
      {
        id: 'ch3-ex3',
        type: 'classify',
        title: 'Verbe conjugué ou nom ?',
        instruction: 'Attention aux pièges ! Classe chaque mot souligné entre guillemets.',
        categories: ['Verbe conjugué', 'Nom'],
        items: [
          {
            text: 'L’« aide » d’un adulte rassure toujours.',
            categoryIndex: 1,
            explanation: 'Précédé de « L’ », « aide » est un nom (le verbe est « rassure »).',
          },
          {
            text: 'Inès « aide » sa voisine à porter son cartable.',
            categoryIndex: 0,
            explanation: 'Inès n’aide pas : ici « aide » est bien le verbe conjugué.',
          },
          {
            text: 'Le « respect » grandit quand on s’écoute.',
            categoryIndex: 1,
            explanation: 'Précédé de « Le », « respect » est un nom.',
          },
          {
            text: 'Le témoin « parle » à l’enseignant.',
            categoryIndex: 0,
            explanation: 'Demain, le témoin parlera : « parle » est le verbe conjugué.',
          },
        ],
      },
      {
        id: 'ch3-ex4',
        type: 'fill-blank',
        title: 'Choisir le bon verbe conjugué',
        instruction: 'Complète chaque phrase avec un verbe conjugué au temps simple qui convient.',
        items: [
          {
            before: 'Les élèves ',
            after: ' une affiche contre le harcèlement.',
            answer: 'préparent',
            choices: ['préparent', 'préparation', 'préparer'],
            explanation: '« préparent » est le verbe conjugué au présent avec « Les élèves ».',
          },
          {
            before: 'Le surveillant ',
            after: ' les deux enfants pour régler le conflit.',
            answer: 'réunit',
            choices: ['réunion', 'réunit', 'réunir'],
            explanation: '« réunit » est le verbe conjugué à un temps simple.',
          },
          {
            before: 'Un sourire sincère ',
            after: ' la journée d’un camarade.',
            answer: 'illumine',
            choices: ['lumière', 'illuminer', 'illumine'],
            explanation: '« illumine » varie avec le temps (illuminera) : c’est le verbe conjugué.',
          },
        ],
      },
      {
        id: 'ch3-ex5',
        type: 'match',
        title: 'Relier le verbe conjugué à son infinitif',
        instruction: 'Associe chaque verbe conjugué tiré d’une phrase à son infinitif.',
        leftTitle: 'Verbe conjugué',
        rightTitle: 'Infinitif',
        pairs: [
          {
            left: 'Nous agissons vite.',
            right: 'agir',
            explanation: '« agissons » est le verbe « agir » conjugué au présent.',
          },
          {
            left: 'Tu dis stop aux moqueries.',
            right: 'dire',
            explanation: '« dis » est le verbe « dire » conjugué au présent.',
          },
          {
            left: 'Ils deviennent amis.',
            right: 'devenir',
            explanation: '« deviennent » est le verbe « devenir » conjugué au présent.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 4 : Reconnaitre un verbe conjugué à un temps simple (2)
  // =========================================================================
  {
    id: 4,
    themeId: 'grammaire',
    subsection: 'Le verbe',
    title: 'Reconnaitre un verbe conjugué à un temps simple (2)',
    pageRef: 18,
    summary: 'Repérer plusieurs verbes conjugués dans une même phrase et les distinguer des verbes à l’infinitif.',
    badge: {
      id: 'badge-ch-4',
      name: 'Maître des Verbes Simples',
      motto: 'Je distingue chaque verbe conjugué même dans les longues phrases.',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Une phrase peut contenir plusieurs verbes conjugués (lorsque plusieurs actions s’enchaînent) et aussi des verbes à l’infinitif qui, eux, ne se conjuguent pas.',
      rules: [
        {
          title: 'Plusieurs verbes conjugués dans une phrase',
          content:
            'Si une phrase raconte deux actions successives, elle comporte deux verbes conjugués. Exemple : « Léa remarque la scène et appelle un adulte. »',
        },
        {
          title: 'Distinguer verbe conjugué et verbe à l’infinitif',
          content:
            'Le verbe conjugué change selon la personne et le temps. Le verbe à l’infinitif (finissant par -er, -ir, -re, -oir) reste invariable : « Il veut aider son camarade. » (« veut » est conjugué, « aider » est à l’infinitif).',
        },
      ],
      examples: [
        {
          sentence: 'Adam s’approche, sourit et propose un jeu.',
          highlight: 'approche / sourit / propose',
          note: 'Cette phrase contient trois verbes conjugués au présent.',
        },
        {
          sentence: 'Nous devons refuser les moqueries en ligne.',
          highlight: 'devons',
          note: '« devons » est conjugué ; « refuser » est à l’infinitif.',
        },
      ],
      tip: 'Quand deux verbes se suivent, le premier est conjugué et le second est à l’infinitif : « Je peux parler. »',
      civicNote:
        'Face au harcèlement, plusieurs actions s’enchaînent souvent : on observe, on soutient la victime et on prévient un adulte.',
    },
    exercises: [
      {
        id: 'ch4-ex1',
        type: 'word-click',
        title: 'Trouver les DEUX verbes conjugués',
        instruction: 'Dans chaque phrase, clique sur les deux verbes conjugués.',
        items: [
          {
            sentence: 'Clara entend une insulte et réagit aussitôt.',
            targetWords: ['entend', 'réagit'],
            explanation: '« entend » et « réagit » sont tous deux conjugués au présent.',
          },
          {
            sentence: 'Le groupe accueille Sami puis commence la partie.',
            targetWords: ['accueille', 'commence'],
            explanation: '« accueille » et « commence » changent au futur (accueillera, commencera).',
          },
          {
            sentence: 'Les témoins refusent le silence et alertent le directeur.',
            targetWords: ['refusent', 'alertent'],
            explanation: '« refusent » et « alertent » sont les deux verbes conjugués.',
          },
        ],
      },
      {
        id: 'ch4-ex2',
        type: 'classify',
        title: 'Verbe conjugué ou verbe à l’infinitif ?',
        instruction: 'Classe le mot entre guillemets dans la bonne catégorie.',
        categories: ['Verbe conjugué', 'Verbe à l’infinitif'],
        items: [
          {
            text: 'Chacun peut « agir » pour le bien-être de tous.',
            categoryIndex: 1,
            explanation: '« agir » suit le verbe « peut » et ne varie pas : c’est un infinitif.',
          },
          {
            text: 'Chacun « peut » agir pour le bien-être de tous.',
            categoryIndex: 0,
            explanation: '« peut » varie avec le sujet (nous pouvons) : il est conjugué.',
          },
          {
            text: 'Il faut « écouter » avant de juger.',
            categoryIndex: 1,
            explanation: '« écouter » est à l’infinitif après « Il faut ».',
          },
          {
            text: 'L’enseignante « rassure » l’élève inquiet.',
            categoryIndex: 0,
            explanation: '« rassure » est conjugué au présent.',
          },
        ],
      },
      {
        id: 'ch4-ex3',
        type: 'choice',
        title: 'Compter les verbes conjugués',
        instruction: 'Combien y a-t-il de verbes conjugués (sans compter les infinitifs) dans chaque phrase ?',
        items: [
          {
            prompt: '« Zoé veut protéger son petit frère. »',
            options: ['1 verbe conjugué', '2 verbes conjugués', '3 verbes conjugués'],
            correctIndex: 0,
            explanation: 'Seul « veut » est conjugué ; « protéger » est à l’infinitif.',
          },
          {
            prompt: '« Le médiateur arrive, calme les esprits et écoute chacun. »',
            options: ['1 verbe conjugué', '2 verbes conjugués', '3 verbes conjugués'],
            correctIndex: 2,
            explanation: 'Les trois verbes conjugués sont : arrive, calme, écoute.',
          },
          {
            prompt: '« Nous discutons calmement et trouvons une solution. »',
            options: ['1 verbe conjugué', '2 verbes conjugués', '3 verbes conjugués'],
            correctIndex: 1,
            explanation: 'Il y a deux verbes conjugués : discutons et trouvons.',
          },
        ],
      },
      {
        id: 'ch4-ex4',
        type: 'fill-blank',
        title: 'Choisir entre forme conjuguée et infinitif',
        instruction: 'Complète chaque phrase avec la bonne forme du verbe.',
        items: [
          {
            before: 'Nous voulons ',
            after: ' une classe où personne n’a peur.',
            answer: 'construire',
            choices: ['construisons', 'construire'],
            explanation: 'Après le verbe conjugué « voulons », le second verbe est à l’infinitif.',
          },
          {
            before: 'Tu ',
            after: ' le courage de dire non aux moqueries.',
            answer: 'trouves',
            choices: ['trouves', 'trouver'],
            explanation: 'Directement après le sujet « Tu », le verbe se conjugue : « trouves ».',
          },
          {
            before: 'Pour ',
            after: ' un ami, il suffit parfois de s’asseoir près de lui.',
            answer: 'réconforter',
            choices: ['réconforte', 'réconforter'],
            explanation: 'Après la préposition « Pour », le verbe est toujours à l’infinitif.',
          },
        ],
      },
      {
        id: 'ch4-ex5',
        type: 'match',
        title: 'Associer les paires d’actions solidaires',
        instruction: 'Relie le début de chaque phrase à la suite qui contient le bon verbe conjugué.',
        leftTitle: 'Début de phrase',
        rightTitle: 'Suite avec verbe conjugué',
        pairs: [
          {
            left: 'L’élève ouvre son cahier',
            right: 'et écrit un message gentil.',
            explanation: '« écrit » s’accorde avec « L’élève ».',
          },
          {
            left: 'Les amis se rassemblent',
            right: 'et invitent le nouveau venu.',
            explanation: '« invitent » s’accorde avec « Les amis ».',
          },
          {
            left: 'Tu vois une dispute',
            right: 'et préviens vite un adulte.',
            explanation: '« préviens » s’accorde avec « Tu ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 5 : Le nom et le groupe nominal
  // =========================================================================
  {
    id: 5,
    themeId: 'grammaire',
    subsection: 'Le groupe nominal',
    title: 'Le nom et le groupe nominal',
    pageRef: 20,
    summary: 'Distinguer nom commun et nom propre, et repérer le nom noyau dans un groupe nominal.',
    badge: {
      id: 'badge-ch-5',
      name: 'Bâtisseur de Groupes Nominaux',
      motto: 'Je reconnais le cœur de chaque groupe nominal.',
      icon: 'book',
    },
    lesson: {
      intro:
        'Le nom désigne une personne, un animal, un objet, un lieu ou une émotion. Accompagné de son déterminant (et parfois d’autres mots), il forme un groupe nominal (GN).',
      rules: [
        {
          title: 'Nom commun et nom propre',
          content:
            'Le nom commun désigne une catégorie générale et a un déterminant (un ami, la bienveillance, le respect). Le nom propre désigne une personne ou un lieu précis et commence toujours par une majuscule (Nadia, Lyon, France).',
        },
        {
          title: 'Le groupe nominal (GN) et son nom noyau',
          content:
            'Un groupe nominal est formé au minimum d’un déterminant + un nom (un camarade). On peut l’enrichir avec des adjectifs ou un complément du nom (un camarade attentif de CM1), mais le nom noyau reste le mot principal.',
        },
      ],
      examples: [
        {
          sentence: 'Le respect mutuel transforme la cour.',
          highlight: 'Le respect mutuel',
          note: 'Groupe nominal dont le nom noyau est « respect ».',
        },
        {
          sentence: 'Yanis écoute son amie inquiète.',
          highlight: 'Yanis',
          note: '« Yanis » est un nom propre ; « son amie inquiète » est un GN (noyau : amie).',
        },
      ],
      tip: 'Pour trouver le nom noyau dans un groupe nominal, demande-toi : « De qui ou de quoi parle-t-on exactement ? » Dans « une grande affiche colorée », on parle d’une « affiche ».',
      civicNote:
        'Nommer précisément ses émotions (la tristesse, la colère, la confiance, l’amitié) grâce aux noms communs aide à demander de l’aide sans honte.',
    },
    exercises: [
      {
        id: 'ch5-ex1',
        type: 'classify',
        title: 'Nom commun ou nom propre ?',
        instruction: 'Classe chaque nom dans la bonne colonne.',
        categories: ['Nom commun', 'Nom propre'],
        items: [
          {
            text: 'Camille',
            categoryIndex: 1,
            explanation: 'C’est un prénom : il prend une majuscule, c’est un nom propre.',
          },
          {
            text: 'bienveillance',
            categoryIndex: 0,
            explanation: 'C’est une qualité générale précédée de « la » : nom commun.',
          },
          {
            text: 'Marseille',
            categoryIndex: 1,
            explanation: 'C’est le nom d’une ville précise : nom propre.',
          },
          {
            text: 'camarade',
            categoryIndex: 0,
            explanation: 'Il désigne n’importe quel élève ami : nom commun.',
          },
        ],
      },
      {
        id: 'ch5-ex2',
        type: 'word-click',
        title: 'Repérer le nom noyau du groupe nominal',
        instruction: 'Clique sur le nom noyau (le mot chef) dans chaque groupe nominal souligné dans la phrase.',
        items: [
          {
            sentence: 'Une grande solidarité règne ici.',
            targetWords: ['solidarité'],
            explanation: 'Dans « Une grande solidarité », le nom noyau est « solidarité ».',
          },
          {
            sentence: 'Un message blessant blesse durablement.',
            targetWords: ['message'],
            explanation: 'Dans « Un message blessant », le nom noyau est « message ».',
          },
          {
            sentence: 'Nos précieux amis arrivent vite.',
            targetWords: ['amis'],
            explanation: 'Dans « Nos précieux amis », le nom noyau est « amis ».',
          },
        ],
      },
      {
        id: 'ch5-ex3',
        type: 'choice',
        title: 'Identifier le groupe nominal complet',
        instruction: 'Sélectionne le groupe nominal le plus complet dans chaque phrase.',
        items: [
          {
            prompt: '« Le jeune témoin rassure son camarade. » Quel est le GN sujet ?',
            options: ['Le jeune', 'Le jeune témoin', 'jeune témoin rassure'],
            correctIndex: 1,
            explanation: 'Un GN inclut le déterminant, le nom noyau et son adjectif : « Le jeune témoin ».',
          },
          {
            prompt: '« Elle écrit une lettre très douce. » Quel est le GN après le verbe ?',
            options: ['une lettre très douce', 'écrit une lettre', 'très douce'],
            correctIndex: 0,
            explanation: '« une lettre très douce » forme un groupe nominal complet autour de « lettre ».',
          },
          {
            prompt: '« Ces paroles gentilles apaisent la dispute. » Quel est le premier GN ?',
            options: ['Ces paroles', 'Ces paroles gentilles', 'gentilles apaisent'],
            correctIndex: 1,
            explanation: 'Le déterminant « Ces », le nom « paroles » et l’adjectif « gentilles » vont ensemble.',
          },
        ],
      },
      {
        id: 'ch5-ex4',
        type: 'fill-blank',
        title: 'Compléter un groupe nominal bienveillant',
        instruction: 'Ajoute le nom commun qui donne du sens au groupe nominal.',
        items: [
          {
            before: 'Un geste de ',
            after: ' réchauffe le cœur d’un élève timide.',
            answer: 'gentillesse',
            choices: ['gentillesse', 'courir', 'doucement'],
            explanation: '« gentillesse » est un nom commun qui complète le GN.',
          },
          {
            before: 'Le ',
            after: ' scolaire ne doit jamais être gardé secret.',
            answer: 'harcèlement',
            choices: ['harcèlement', 'harceler', 'tristement'],
            explanation: 'Précédé de « Le », on attend le nom commun « harcèlement ».',
          },
          {
            before: 'La ',
            after: ' entre les élèves rend la classe joyeuse.',
            answer: 'confiance',
            choices: ['confiance', 'confiant', 'écouter'],
            explanation: '« confiance » est un nom commun féminin.',
          },
        ],
      },
      {
        id: 'ch5-ex5',
        type: 'match',
        title: 'Relier le GN minimal au GN enrichi',
        instruction: 'Associe chaque petit groupe nominal à sa version enrichie ayant le même nom noyau.',
        leftTitle: 'GN minimal',
        rightTitle: 'GN enrichi',
        pairs: [
          {
            left: 'un adulte',
            right: 'un adulte de confiance à l’écoute',
            explanation: 'Le nom noyau reste « adulte ».',
          },
          {
            left: 'une cour',
            right: 'une cour de récréation paisible',
            explanation: 'Le nom noyau reste « cour ».',
          },
          {
            left: 'des mots',
            right: 'des mots doux et encourageants',
            explanation: 'Le nom noyau reste « mots ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 6 : Les articles
  // =========================================================================
  {
    id: 6,
    themeId: 'grammaire',
    subsection: 'Le groupe nominal',
    title: 'Les articles',
    pageRef: 22,
    summary: 'Reconnaître et choisir les articles définis (le, la, l’, les, au, aux, du, des) et indéfinis (un, une, des).',
    badge: {
      id: 'badge-ch-6',
      name: 'Spécialiste des Articles',
      motto: 'Je choisis l’article exact devant chaque nom.',
      icon: 'feather',
    },
    lesson: {
      intro:
        'Les articles sont des petits mots placés devant le nom. Ils font partie des déterminants et nous renseignent sur le genre (masculin/féminin) et le nombre (singulier/pluriel) du nom.',
      rules: [
        {
          title: 'Les articles définis',
          content:
            'le, la, l’, les. Ils désignent une personne ou une chose précise, déjà connue. Attention aux articles définis contractés : au (= à le), aux (= à les), du (= de le), des (= de les).',
        },
        {
          title: 'Les articles indéfinis',
          content:
            'un, une, des. Ils désignent une personne ou une chose quelconque, pas encore précisée.',
        },
      ],
      examples: [
        {
          sentence: 'Un élève demande de l’aide à la maîtresse.',
          highlight: 'Un / l’ / la',
          note: '« Un » est un article indéfini ; « l’ » et « la » sont des articles définis.',
        },
        {
          sentence: 'Les enfants parlent au directeur de l’école.',
          highlight: 'Les / au',
          note: '« au » est un article défini contracté (= à + le).',
        },
      ],
      tip: 'Devant un nom qui commence par une voyelle ou un h muet, « le » et « la » s’élident en « l’ » : l’amitié, l’écoute, l’histoire.',
      civicNote:
        'Dire « un camarade » ou « l’ensemble de la classe » rappelle que la lutte contre le harcèlement concerne tout le monde.',
    },
    exercises: [
      {
        id: 'ch6-ex1',
        type: 'classify',
        title: 'Article défini ou article indéfini ?',
        instruction: 'Classe chaque groupe nominal selon le type d’article qu’il contient.',
        categories: ['Article défini', 'Article indéfini'],
        items: [
          {
            text: 'la tolérance',
            categoryIndex: 0,
            explanation: '« la » est un article défini féminin singulier.',
          },
          {
            text: 'un témoin courageux',
            categoryIndex: 1,
            explanation: '« un » est un article indéfini masculin singulier.',
          },
          {
            text: 'les règles de la cour',
            categoryIndex: 0,
            explanation: '« les » est un article défini pluriel.',
          },
          {
            text: 'une parole réconfortante',
            categoryIndex: 1,
            explanation: '« une » est un article indéfini féminin singulier.',
          },
        ],
      },
      {
        id: 'ch6-ex2',
        type: 'fill-blank',
        title: 'Choisir le bon article défini ou contracté',
        instruction: 'Complète chaque phrase avec l’article qui convient.',
        items: [
          {
            before: 'Jules confie son problème ',
            after: ' directeur.',
            answer: 'au',
            choices: ['au', 'à le', 'aux'],
            explanation: 'On ne dit jamais « à le » : on utilise l’article contracté « au ».',
          },
          {
            before: 'Nous parlons ',
            after: ' élèves de la classe voisine.',
            answer: 'aux',
            choices: ['au', 'aux', 'les'],
            explanation: '« à + les » se contracte en « aux » devant un nom pluriel.',
          },
          {
            before: 'L’écoute est le début de ',
            after: 'entraide.',
            answer: "l'",
            acceptedAnswers: ['l’'],
            choices: ["l'", 'la', 'le'],
            explanation: 'Devant la voyelle « e » de « entraide », on utilise l’article élidé « l’ ».',
          },
        ],
      },
      {
        id: 'ch6-ex3',
        type: 'word-click',
        title: 'Repérer les articles dans la phrase',
        instruction: 'Clique sur les DEUX articles présents dans chaque phrase.',
        items: [
          {
            sentence: 'Une fille défend le nouvel arrivant.',
            targetWords: ['Une', 'le'],
            explanation: '« Une » (indéfini) et « le » (défini) sont les deux articles.',
          },
          {
            sentence: 'Les camarades organisent un jeu collectif.',
            targetWords: ['Les', 'un'],
            explanation: '« Les » (défini) et « un » (indéfini) accompagnent les noms.',
          },
          {
            sentence: 'La classe prépare des affiches solidaires.',
            targetWords: ['La', 'des'],
            explanation: '« La » et « des » sont les deux articles de la phrase.',
          },
        ],
      },
      {
        id: 'ch6-ex4',
        type: 'choice',
        title: 'Trouver le genre et le nombre grâce à l’article',
        instruction: 'Observe l’article pour identifier le genre et le nombre du nom.',
        items: [
          {
            prompt: 'Dans « une médiatrice attentive », l’article indique :',
            options: ['Masculin singulier', 'Féminin singulier', 'Féminin pluriel'],
            correctIndex: 1,
            explanation: '« une » est un article indéfini féminin singulier.',
          },
          {
            prompt: 'Dans « les conseils utiles », l’article indique :',
            options: ['Singulier', 'Pluriel', 'Invariable'],
            correctIndex: 1,
            explanation: '« les » accompagne toujours un nom au pluriel.',
          },
          {
            prompt: 'Dans « au téléphone d’écoute 3018 », « au » est :',
            options: [
              'Un article indéfini',
              'Un article défini contracté (à + le)',
              'Un nom commun',
            ],
            correctIndex: 1,
            explanation: '« au » est la contraction de « à + le ».',
          },
        ],
      },
      {
        id: 'ch6-ex5',
        type: 'match',
        title: 'Associer l’article au bon nom',
        instruction: 'Relie chaque article au nom qui s’accorde parfaitement avec lui.',
        leftTitle: 'Article',
        rightTitle: 'Nom',
        pairs: [
          {
            left: 'l’',
            right: 'empathie',
            explanation: '« empathie » commence par une voyelle → « l’empathie ».',
          },
          {
            left: 'un',
            right: 'soutien',
            explanation: '« soutien » est masculin singulier → « un soutien ».',
          },
          {
            left: 'des',
            right: 'excuses',
            explanation: '« excuses » est au pluriel → « des excuses ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 7 : Les déterminants possessifs et démonstratifs
  // =========================================================================
  {
    id: 7,
    themeId: 'grammaire',
    subsection: 'Le groupe nominal',
    title: 'Les déterminants possessifs et démonstratifs',
    pageRef: 24,
    summary: 'Employer les déterminants possessifs (mon, ton, son, notre...) et démonstratifs (ce, cet, cette, ces).',
    badge: {
      id: 'badge-ch-7',
      name: 'Guide des Déterminants',
      motto: 'Je distingue ce qui appartient à chacun et ce que je montre.',
      icon: 'sun',
    },
    lesson: {
      intro:
        'En plus des articles, on utilise d’autres déterminants devant le nom pour préciser à qui appartient une chose (déterminants possessifs) ou pour la désigner précisément (déterminants démonstratifs).',
      rules: [
        {
          title: 'Les déterminants possessifs',
          content:
            'mon, ton, son, ma, ta, sa, mes, tes, ses, notre, votre, leur, nos, vos, leurs. Ils indiquent la possession ou le lien (mon ami, notre classe, leurs droits).',
        },
        {
          title: 'Les déterminants démonstratifs',
          content:
            'ce, cet, cette, ces. Ils servent à montrer quelqu’un ou quelque chose dont on parle (ce jeu, cet élève, cette affiche, ces paroles).',
        },
        {
          title: 'Attention à « cet » !',
          content:
            'Devant un nom masculin singulier commençant par une voyelle ou un h muet, « ce » devient « cet » : cet ami, cet homme.',
        },
      ],
      examples: [
        {
          sentence: 'Notre école protège chaque élève.',
          highlight: 'Notre',
          note: '« Notre » est un déterminant possessif (l’école qui est à nous tous).',
        },
        {
          sentence: 'Cet enfant a eu raison de prévenir sa maîtresse.',
          highlight: 'Cet / sa',
          note: '« Cet » est démonstratif (devant voyelle) et « sa » est possessif.',
        },
      ],
      tip: 'Devant un nom féminin singulier commençant par une voyelle, on dit « mon, ton, son » au lieu de « ma, ta, sa » : mon amie, son écoute.',
      civicNote:
        'Dire « notre classe » et « nos règles » rappelle que nous sommes tous responsables du climat de respect à l’école.',
    },
    exercises: [
      {
        id: 'ch7-ex1',
        type: 'classify',
        title: 'Déterminant possessif ou démonstratif ?',
        instruction: 'Classe chaque groupe nominal selon la nature de son déterminant.',
        categories: ['Déterminant possessif', 'Déterminant démonstratif'],
        items: [
          {
            text: 'cette parole rassurante',
            categoryIndex: 1,
            explanation: '« cette » montre la parole dont on parle : démonstratif.',
          },
          {
            text: 'mon camarade de banc',
            categoryIndex: 0,
            explanation: '« mon » indique un lien personnel : possessif.',
          },
          {
            text: 'cet élève courageux',
            categoryIndex: 1,
            explanation: '« cet » est le déterminant démonstratif devant voyelle.',
          },
          {
            text: 'leurs belles idées',
            categoryIndex: 0,
            explanation: '« leurs » indique ce qui leur appartient : possessif.',
          },
        ],
      },
      {
        id: 'ch7-ex2',
        type: 'fill-blank',
        title: 'Choisir entre ce, cet, cette et ces',
        instruction: 'Complète avec le déterminant démonstratif correct.',
        items: [
          {
            before: '',
            after: ' enfant se sent mieux grâce à ton aide.',
            answer: 'Cet',
            choices: ['Ce', 'Cet', 'Cette'],
            explanation: '« enfant » (masculin) commence par une voyelle → « Cet ».',
          },
          {
            before: 'Arrêtez ',
            after: ' moqueries répétées immédiatement !',
            answer: 'ces',
            choices: ['ce', 'cette', 'ces'],
            explanation: '« moqueries » est au pluriel → « ces ».',
          },
          {
            before: '',
            after: ' affiche rappelle le numéro 3018.',
            answer: 'Cette',
            choices: ['Cet', 'Cette', 'Ce'],
            explanation: '« affiche » est féminin singulier → « Cette ».',
          },
        ],
      },
      {
        id: 'ch7-ex3',
        type: 'word-click',
        title: 'Repérer les déterminants possessifs',
        instruction: 'Clique sur le déterminant possessif dans chaque phrase.',
        items: [
          {
            sentence: 'Lina console son voisin très triste.',
            targetWords: ['son'],
            explanation: '« son » est le déterminant possessif devant « voisin ».',
          },
          {
            sentence: 'Respectons toujours nos camarades.',
            targetWords: ['nos'],
            explanation: '« nos » est un déterminant possessif pluriel.',
          },
          {
            sentence: 'Tu peux compter sur mon soutien.',
            targetWords: ['mon'],
            explanation: '« mon » est un déterminant possessif singulier.',
          },
        ],
      },
      {
        id: 'ch7-ex4',
        type: 'choice',
        title: 'Attention aux homophones ces / ses !',
        instruction: 'Choisis le bon déterminant (démonstratif « ces » ou possessif « ses »).',
        items: [
          {
            prompt: '« Hugo range ___ affaires qu’on avait cachées. » (les siennes)',
            options: ['ces', 'ses'],
            correctIndex: 1,
            explanation: 'Ce sont les affaires d’Hugo (les siennes) → déterminant possessif « ses ».',
          },
          {
            prompt: '« Regarde ___ dessins d’amitié sur le mur ! » (ceux-là)',
            options: ['ces', 'ses'],
            correctIndex: 0,
            explanation: 'On montre les dessins du doigt (ceux-là) → déterminant démonstratif « ces ».',
          },
          {
            prompt: '« Maya explique ___ inquiétudes à sa maman. » (les siennes)',
            options: ['ces', 'ses'],
            correctIndex: 1,
            explanation: 'Ce sont ses propres inquiétudes → déterminant possessif « ses ».',
          },
        ],
      },
      {
        id: 'ch7-ex5',
        type: 'match',
        title: 'Associer le déterminant au nom adapté',
        instruction: 'Relie chaque déterminant au groupe qui lui correspond.',
        leftTitle: 'Déterminant',
        rightTitle: 'Nom',
        pairs: [
          {
            left: 'mon',
            right: 'amie bienveillante',
            explanation: 'Devant le féminin « amie » commençant par une voyelle, on emploie « mon ».',
          },
          {
            left: 'cet',
            right: 'adulte attentif',
            explanation: 'Masculin singulier commençant par une voyelle → « cet ».',
          },
          {
            left: 'notre',
            right: 'charte de classe',
            explanation: 'Féminin singulier appartenant à nous tous → « notre ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 8 : Les adjectifs
  // =========================================================================
  {
    id: 8,
    themeId: 'grammaire',
    subsection: 'Le groupe nominal',
    title: 'Les adjectifs',
    pageRef: 26,
    summary: 'Reconnaître l’adjectif qualificatif qui précise le nom et s’accorde avec lui en genre et en nombre.',
    badge: {
      id: 'badge-ch-8',
      name: 'Peintre des Qualités',
      motto: 'J’utilise des adjectifs positifs pour valoriser les autres.',
      icon: 'heart',
    },
    lesson: {
      intro:
        'L’adjectif qualificatif est un mot qui donne des précisions sur un nom : comment est une personne, une parole ou une ambiance ? Il peut être placé avant ou après le nom.',
      rules: [
        {
          title: 'Le rôle de l’adjectif',
          content:
            'Il enrichit le groupe nominal en décrivant les qualités, les émotions ou l’apparence (un ami fidèle, une parole douce, des élèves solidaires).',
        },
        {
          title: 'L’accord de l’adjectif',
          content:
            'L’adjectif s’accorde toujours en genre (masculin/féminin) et en nombre (singulier/pluriel) avec le nom qu’il précise : un geste gentil → une parole gentille → des paroles gentilles.',
        },
      ],
      examples: [
        {
          sentence: 'Une classe soudée rejette les moqueries.',
          highlight: 'soudée',
          note: '« soudée » est un adjectif qui qualifie le nom féminin singulier « classe ».',
        },
        {
          sentence: 'Ces petits gestes quotidiens rassurent tout le monde.',
          highlight: 'petits / quotidiens',
          note: 'Un même nom (« gestes ») peut être accompagné de deux adjectifs !',
        },
      ],
      tip: 'Si on peut supprimer le mot tout en gardant un groupe nominal correct (« un ami fidèle » → « un ami »), c’est souvent un adjectif !',
      civicNote:
        'Dans la cour, nos adjectifs peuvent blesser ou au contraire donner confiance : choisissons des mots qui encouragent !',
    },
    exercises: [
      {
        id: 'ch8-ex1',
        type: 'word-click',
        title: 'Repérer l’adjectif qualificatif',
        instruction: 'Clique sur l’adjectif qualificatif dans chaque phrase.',
        items: [
          {
            sentence: 'Une parole douce calme la tristesse.',
            targetWords: ['douce'],
            explanation: '« douce » précise comment est la « parole ».',
          },
          {
            sentence: 'Le témoin courageux prévient la maîtresse.',
            targetWords: ['courageux'],
            explanation: '« courageux » décrit le « témoin ».',
          },
          {
            sentence: 'Des élèves solidaires entourent leur camarade.',
            targetWords: ['solidaires'],
            explanation: '« solidaires » qualifie le nom « élèves ».',
          },
        ],
      },
      {
        id: 'ch8-ex2',
        type: 'choice',
        title: 'Quel nom l’adjectif précise-t-il ?',
        instruction: 'Indique le nom qualifié par l’adjectif entre guillemets.',
        items: [
          {
            prompt: '« Le jeune garçon retrouve un sourire "radieux". »',
            options: ['garçon', 'sourire', 'retrouve'],
            correctIndex: 1,
            explanation: 'C’est le « sourire » qui est radieux.',
          },
          {
            prompt: '« Cette "belle" affiche rappelle le respect. »',
            options: ['affiche', 'respect', 'rappelle'],
            correctIndex: 0,
            explanation: 'L’adjectif féminin « belle » est placé devant le nom « affiche ».',
          },
          {
            prompt: '« Les adultes "attentifs" aident chaque enfant. »',
            options: ['enfant', 'adultes', 'aident'],
            correctIndex: 1,
            explanation: '« attentifs » est au pluriel et qualifie « adultes ».',
          },
        ],
      },
      {
        id: 'ch8-ex3',
        type: 'fill-blank',
        title: 'Accorder l’adjectif avec le nom',
        instruction: 'Choisis ou écris la bonne forme de l’adjectif.',
        items: [
          {
            before: 'Une ambiance ',
            after: ' permet de bien apprendre.',
            answer: 'calme',
            choices: ['calme', 'calmes'],
            explanation: '« ambiance » est singulier → « calme ».',
          },
          {
            before: 'Des remarques ',
            after: ' font beaucoup de mal.',
            answer: 'méchantes',
            choices: ['méchant', 'méchante', 'méchantes'],
            explanation: '« remarques » est féminin pluriel → « méchantes ».',
          },
          {
            before: 'Un ami ',
            after: ' ne te laisse jamais tomber.',
            answer: 'fidèle',
            choices: ['fidèle', 'fidèles'],
            explanation: '« ami » est masculin singulier → « fidèle ».',
          },
        ],
      },
      {
        id: 'ch8-ex4',
        type: 'classify',
        title: 'Adjectif ou nom ?',
        instruction: 'Trie chaque mot selon sa nature grammaticale.',
        categories: ['Adjectif qualificatif', 'Nom commun'],
        items: [
          {
            text: 'bienveillant',
            categoryIndex: 0,
            explanation: '« bienveillant » qualifie une personne : c’est un adjectif.',
          },
          {
            text: 'bienveillance',
            categoryIndex: 1,
            explanation: 'On peut dire « la bienveillance » : c’est un nom.',
          },
          {
            text: 'respectueux',
            categoryIndex: 0,
            explanation: '« respectueux » décrit une attitude : c’est un adjectif.',
          },
          {
            text: 'amitié',
            categoryIndex: 1,
            explanation: 'On dit « l’amitié » : c’est un nom commun.',
          },
        ],
      },
      {
        id: 'ch8-ex5',
        type: 'match',
        title: 'Associer le nom à un adjectif qui s’accorde',
        instruction: 'Relie chaque groupe nominal à l’adjectif correctement accordé.',
        leftTitle: 'Nom',
        rightTitle: 'Adjectif accordé',
        pairs: [
          {
            left: 'une classe',
            right: 'accueillante',
            explanation: 'Féminin singulier → « accueillante ».',
          },
          {
            left: 'des copains',
            right: 'généreux',
            explanation: 'Masculin pluriel → « généreux ».',
          },
          {
            left: 'des paroles',
            right: 'apaisantes',
            explanation: 'Féminin pluriel → « apaisantes ».',
          },
        ],
      },
    ],
  },
];
