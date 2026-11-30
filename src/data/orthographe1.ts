import type { Chapter } from '../types/curriculum';

export const ORTHOGRAPHE_PART_1: Chapter[] = [
  // =========================================================================
  // CHAPITRE 34 : Écrire le son [s]
  // =========================================================================
  {
    id: 34,
    themeId: 'orthographe',
    subsection: 'L’orthographe lexicale',
    title: 'Écrire le son [s]',
    pageRef: 90,
    summary: 'Maîtriser les différentes graphies du son [s] : s, ss, c, ç, t (tion) et x.',
    badge: {
      id: 'badge-ch-34',
      name: 'Expert du Son [s]',
      motto: 'Je sais choisir entre s, ss, c, ç et t pour écrire sans erreur.',
      icon: 'feather',
    },
    lesson: {
      intro:
        'En français, le son [s] (comme dans « sourire » ou « bienveillance ») peut s’écrire de plusieurs façons selon les lettres qui l’entourent.',
      rules: [
        {
          title: 's ou ss ?',
          content:
            'Au début d’un mot ou à côté d’une consonne, on écrit un seul « s » (soutien, conseil, respect). Entre DEUX VOYELLES, un seul « s » fait le son [z] (poison) : il faut donc écrire « ss » pour obtenir [s] (classe, tristesse, message) !',
        },
        {
          title: 'c ou ç ?',
          content:
            'Devant e, i, y, la lettre « c » se prononce [s] (douceur, silence, merci). Devant a, o, u, il faut ajouter une cédille « ç » (leçon, garçon, façon, aperçu).',
        },
        {
          title: 't et x',
          content:
            'Dans de nombreux noms en -tion, la lettre « t » se prononce [s] (attention, solution, protection). Dans quelques mots rares, « x » fait [s] (dix, six).',
        },
      ],
      examples: [
        {
          sentence: 'Une classe bienveillante cherche une solution avec douceur.',
          highlight: 'classe / bienveillante / solution / douceur',
          note: 'Quatre mots du vivre-ensemble qui illustrent ss, c et t !',
        },
      ],
      tip: 'Regarde toujours les deux lettres voisines du son [s] : entre deux voyelles → double « ss » (rassurer, blesser) ; devant a, o, u → « ç » (garçon, avançons) !',
      civicNote:
        '« Solidarité », « soutien », « sécurité », « solution » : les grands mots qui protègent contre le harcèlement commencent souvent par le son [s] !',
    },
    exercises: [
      {
        id: 'ch34-ex1',
        type: 'fill-blank',
        title: 'Choisir entre s, ss, c et ç',
        instruction: 'Complète chaque mot avec la bonne graphie du son [s].',
        items: [
          {
            before: 'L’adulte ra',
            after: 'ure l’élève inquiet.',
            answer: 'ss',
            choices: ['s', 'ss', 'c'],
            explanation: 'Entre les voyelles « a » et « u », il faut deux « s » → « rassure ».',
          },
          {
            before: 'Ce gar',
            after: 'on défend toujours ses amis.',
            answer: 'ç',
            choices: ['c', 'ç', 's'],
            explanation: 'Devant « o », on met une cédille sous le c → « garçon ».',
          },
          {
            before: 'Nous avons trouvé une bonne solu',
            after: 'ion ensemble.',
            answer: 't',
            choices: ['s', 'c', 't'],
            explanation: 'Les noms en -tion s’écrivent avec un « t » → « solution ».',
          },
        ],
      },
      {
        id: 'ch34-ex2',
        type: 'classify',
        title: 'Comment s’écrit le son [s] ?',
        instruction: 'Classe chaque mot selon la lettre qui produit le son [s].',
        categories: ['s / ss', 'c / ç', 't (-tion)'],
        items: [
          {
            text: 'tristesse',
            categoryIndex: 0,
            explanation: '« ss » entre deux voyelles.',
          },
          {
            text: 'douceur',
            categoryIndex: 1,
            explanation: '« c » devant « e » fait le son [s].',
          },
          {
            text: 'protection',
            categoryIndex: 2,
            explanation: '« t » suivi de « ion » fait le son [s].',
          },
          {
            text: 'leçon',
            categoryIndex: 1,
            explanation: '« ç » devant « o » fait le son [s].',
          },
        ],
      },
      {
        id: 'ch34-ex3',
        type: 'choice',
        title: 'Déjouer les pièges du son [s]',
        instruction: 'Choisis le mot correctement orthographié.',
        items: [
          {
            prompt: 'Un mot méchant peut vraiment ___ un camarade.',
            options: ['bleser', 'blesser', 'blecer'],
            correctIndex: 1,
            explanation: 'Entre « e » et « e », on écrit « ss » → « blesser ».',
          },
          {
            prompt: 'Dans notre école, il faut briser le ___ face au harcèlement.',
            options: ['silense', 'silence', 'çilence'],
            correctIndex: 1,
            explanation: '« silence » s’écrit avec « s » au début et « c » devant « e ».',
          },
          {
            prompt: 'Les élèves font ___ aux sentiments des autres.',
            options: ['attension', 'attention', 'attencion'],
            correctIndex: 1,
            explanation: '« attention » prend un « t » devant « -ion ».',
          },
        ],
      },
      {
        id: 'ch34-ex4',
        type: 'word-click',
        title: 'Repérer les mots contenant le son [s]',
        instruction: 'Clique sur le mot qui contient le son [s] écrit avec « c », « ç » ou « ss ».',
        items: [
          {
            sentence: 'Une grande bienveillance règne dans le groupe.',
            targetWords: ['bienveillance'],
            explanation: '« bienveillance » contient le son [s] écrit « c » devant « e ».',
          },
          {
            sentence: 'Nous apercevons un ami isolé près du mur.',
            targetWords: ['apercevons'],
            explanation: '« apercevons » contient « c » devant « e ».',
          },
          {
            sentence: 'Ce message positif redonne le moral.',
            targetWords: ['message'],
            explanation: '« message » contient « ss » entre deux voyelles.',
          },
        ],
      },
      {
        id: 'ch34-ex5',
        type: 'match',
        title: 'Associer la règle au bon exemple',
        instruction: 'Relie chaque règle du son [s] à l’exemple qui l’illustre.',
        leftTitle: 'Règle',
        rightTitle: 'Exemple',
        pairs: [
          {
            left: '« ss » entre deux voyelles',
            right: 'la classe / rassurer',
            explanation: 'Un seul « s » ferait le son [z].',
          },
          {
            left: '« ç » devant a, o, u',
            right: 'une façon / nous avançons',
            explanation: 'La cédille évite le son [k].',
          },
          {
            left: '« t » dans -tion',
            right: 'la médiation / la solution',
            explanation: 'Terminaison très fréquente en -tion.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 35 : Écrire le son [k]
  // =========================================================================
  {
    id: 35,
    themeId: 'orthographe',
    subsection: 'L’orthographe lexicale',
    title: 'Écrire le son [k]',
    pageRef: 92,
    summary: 'Reconnaître et orthographier le son [k] avec c, qu, q, k ou ch.',
    badge: {
      id: 'badge-ch-35',
      name: 'Maître du Son [k]',
      motto: 'Je distingue c, qu, q, k et ch pour écrire mes mots avec soin.',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Le son [k] (comme dans « courage », « équipe » ou « école ») s’écrit le plus souvent avec la lettre « c » ou les lettres « qu ».',
      rules: [
        {
          title: 'La lettre « c »',
          content:
            'Devant a, o, u, une consonne ou en fin de mot, on écrit « c » : camarade, courage, écouter, classe, avec.',
        },
        {
          title: 'Les lettres « qu » (et parfois « q » final)',
          content:
            'Devant e, i, y, la lettre « c » ferait [s] : on écrit donc « qu » pour garder le son [k] : équipe, moquerie, expliquer, inquiet, quelqu’un. À la fin d’un mot, « q » est seul dans « cinq » et « coq ».',
        },
        {
          title: 'Les écritures plus rares : « k » et « ch »',
          content:
            '« k » se trouve dans des mots d’origine étrangère (kilo, karaté, kayak). « ch » se prononce [k] dans quelques mots d’origine grecque (chorale, écho, orchestre).',
        },
      ],
      examples: [
        {
          sentence: 'Chacun explique calmement ce qu’il ressent dans l’équipe.',
          highlight: 'Chacun / explique / calmement / équipe',
          note: '« c » devant u/a, et « qu » devant e/i !',
        },
      ],
      tip: 'Devant « e » et « i », pense presque toujours à « qu » (inquiétude, remarque, moquerie) !',
      civicNote:
        'S’expliquer en équipe et écouter chaque camarade avec calme évite bien des conflits.',
    },
    exercises: [
      {
        id: 'ch35-ex1',
        type: 'fill-blank',
        title: 'Choisir entre c, qu et ch',
        instruction: 'Complète chaque mot avec la bonne graphie du son [k].',
        items: [
          {
            before: 'Les mo',
            after: 'eries répétées sont du harcèlement.',
            answer: 'qu',
            choices: ['c', 'qu', 'k'],
            explanation: 'Devant « e », il faut « qu » pour entendre [k] → « moqueries ».',
          },
          {
            before: 'L’adulte é',
            after: 'oute l’élève avec calme.',
            answer: 'c',
            choices: ['c', 'qu', 'k'],
            explanation: 'Devant « o », la lettre « c » suffit → « écoute ».',
          },
          {
            before: 'Nous chantons ensemble dans la ',
            after: 'orale de l’école.',
            answer: 'ch',
            choices: ['c', 'qu', 'ch'],
            explanation: '« chorale » est un mot d’origine grecque où « ch » se prononce [k].',
          },
        ],
      },
      {
        id: 'ch35-ex2',
        type: 'classify',
        title: 'Trier les graphies du son [k]',
        instruction: 'Classe chaque mot selon la façon dont s’écrit le son [k].',
        categories: ['Son [k] écrit « c »', 'Son [k] écrit « qu »'],
        items: [
          {
            text: 'camarade',
            categoryIndex: 0,
            explanation: '« c » devant « a ».',
          },
          {
            text: 'équipe',
            categoryIndex: 1,
            explanation: '« qu » devant « i ».',
          },
          {
            text: 'inquiétude',
            categoryIndex: 1,
            explanation: '« qu » devant « i ».',
          },
          {
            text: 'courage',
            categoryIndex: 0,
            explanation: '« c » devant « o ».',
          },
        ],
      },
      {
        id: 'ch35-ex3',
        type: 'choice',
        title: 'Trouver la bonne orthographe',
        instruction: 'Sélectionne le mot correctement écrit.',
        items: [
          {
            prompt: 'Un élève ___ peut toujours venir parler à la maîtresse.',
            options: ['inciet', 'inquiet', 'inkiet'],
            correctIndex: 1,
            explanation: 'Devant « i », on écrit « qu » → « inquiet ».',
          },
          {
            prompt: 'Faire une ___ méchante sur le physique est blessant.',
            options: ['remarce', 'remarque', 'remarke'],
            correctIndex: 1,
            explanation: 'Devant « e », on écrit « qu » → « remarque ».',
          },
          {
            prompt: 'Le ___ de la classe veille au respect de tous.',
            options: ['collectif', 'quollectif', 'kollectif'],
            correctIndex: 0,
            explanation: 'Devant « o », on écrit « c » → « collectif ».',
          },
        ],
      },
      {
        id: 'ch35-ex4',
        type: 'word-click',
        title: 'Repérer les mots avec le son [k]',
        instruction: 'Clique sur le mot qui contient le son [k] dans chaque phrase.',
        items: [
          {
            sentence: 'Je vais expliquer mon problème à un adulte.',
            targetWords: ['expliquer'],
            explanation: '« expliquer » contient le son [k] écrit « qu » (et dans x = ks).',
          },
          {
            sentence: 'Le respect grandit dans notre école.',
            targetWords: ['école'],
            explanation: '« école » contient le son [k] écrit « c ».',
          },
          {
            sentence: 'Personne ne doit subir des moqueries.',
            targetWords: ['moqueries'],
            explanation: '« moqueries » contient le son [k] écrit « qu ».',
          },
        ],
      },
      {
        id: 'ch35-ex5',
        type: 'match',
        title: 'Associer chaque mot à son écriture du son [k]',
        instruction: 'Relie chaque mot à la graphie du son [k] qu’il utilise.',
        leftTitle: 'Mot',
        rightTitle: 'Graphie du son [k]',
        pairs: [
          {
            left: 'conflit / calme',
            right: 'lettre c (devant o, a)',
            explanation: 'Devant a, o, u, on utilise « c ».',
          },
          {
            left: 'dialogue / bloquer',
            right: 'lettres qu (devant e)',
            explanation: 'Dans « bloquer », « qu » devant e fait [k].',
          },
          {
            left: 'chorale / orchestre',
            right: 'lettres ch',
            explanation: 'Mots particuliers où « ch » se lit [k].',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 36 : Écrire le son [j] : i, y, ll, ill, il, ille
  // =========================================================================
  {
    id: 36,
    themeId: 'orthographe',
    subsection: 'L’orthographe lexicale',
    title: 'Écrire le son [j] : i, y, ll, ill, il, ille',
    pageRef: 94,
    summary: 'Orthographier le son [j] (comme dans « bienveillance », « conseil », « famille ») et appliquer la règle -il (masculin) / -ille (féminin).',
    badge: {
      id: 'badge-ch-36',
      name: 'Artisan du Son [j]',
      motto: 'Je maîtrise le son [j] dans bienveillance, conseil et famille !',
      icon: 'sun',
    },
    lesson: {
      intro:
        'Le son [j] (« yod ») s’entend dans des mots très importants pour la vie de classe : bienveillance, accueil, conseil, famille, essayer, travailler.',
      rules: [
        {
          title: 'En fin de nom : -il (masculin) et -ille (féminin)',
          content:
            'Après une voyelle, un nom MASCULIN finit par -il (un conseil, un accueil, le travail, le soleil) ; un nom FÉMININ finit par -ille (une famille, une feuille, une oreille, une abeille).',
        },
        {
          title: 'Dans le mot : i, y, ll ou ill',
          content:
            '« i » (amitié, cahier, soutien), « y » entre deux voyelles (essayer, joyeux, envoyer), « ill » après consonne ou voyelle (bienveillance, meilleur, surveillant, fille).',
        },
        {
          title: 'Attention aux pièges après « c » et « g » !',
          content:
            'Dans « accueil » et « orgueil », on écrit « ueil » (et non « euil ») pour que le « c » se prononce [k] !',
        },
      ],
      examples: [
        {
          sentence: 'L’accueil joyeux et les conseils du surveillant aident toute la famille.',
          highlight: 'accueil / joyeux / conseils / surveillant / famille',
          note: 'Cinq façons d’écrire le son [j] dans une même phrase !',
        },
      ],
      tip: 'Pour savoir si un nom en [ɛj] ou [aj] finit par -il ou -ille, regarde son genre : UN conseil (masculin → -il), UNE oreille (féminin → -ille) !',
      civicNote:
        'Prêter une « oreille » attentive, donner un bon « conseil » et offrir un « accueil » chaleureux : le son [j] brille dans la bienveillance !',
    },
    exercises: [
      {
        id: 'ch36-ex1',
        type: 'fill-blank',
        title: 'Choisir entre -il (masculin) et -ille (féminin)',
        instruction: 'Regarde le déterminant et complète la fin du mot.',
        items: [
          {
            before: 'L’enseignant donne un bon conse',
            after: ' à l’élève.',
            answer: 'il',
            choices: ['il', 'ille'],
            explanation: '« un conseil » est masculin → terminaison -il.',
          },
          {
            before: 'Elle prête une ore',
            after: ' attentive à son amie.',
            answer: 'ille',
            choices: ['il', 'ille'],
            explanation: '« une oreille » est féminin → terminaison -ille.',
          },
          {
            before: 'Nous faisons un trava',
            after: ' d’équipe sur le respect.',
            answer: 'il',
            choices: ['il', 'ille'],
            explanation: '« un travail » est masculin → terminaison -il.',
          },
        ],
      },
      {
        id: 'ch36-ex2',
        type: 'choice',
        title: 'Déjouer les pièges du son [j]',
        instruction: 'Choisis l’orthographe exacte.',
        items: [
          {
            prompt: 'Réservons un bel ___ au nouvel élève !',
            options: ['acceuil', 'accueil', 'accueille'],
            correctIndex: 1,
            explanation: 'Le nom masculin s’écrit « accueil » (u avant e pour le son [k]).',
          },
          {
            prompt: 'Le ___ de la cour aide à résoudre la dispute.',
            options: ['surveiant', 'surveillant', 'survéyant'],
            correctIndex: 1,
            explanation: '« surveillant » s’écrit avec « ill ».',
          },
          {
            prompt: 'Un message ___ redonne le sourire.',
            options: ['joieux', 'joyeux', 'joilleux'],
            correctIndex: 1,
            explanation: '« joyeux » s’écrit avec un « y » entre les voyelles.',
          },
        ],
      },
      {
        id: 'ch36-ex3',
        type: 'classify',
        title: 'Trier les graphies du son [j]',
        instruction: 'Classe chaque mot selon la façon dont s’écrit le son [j].',
        categories: ['Écrit avec « y »', 'Écrit avec « ill / ll »', 'Écrit avec « i »'],
        items: [
          {
            text: 'essayer',
            categoryIndex: 0,
            explanation: 'Son [j] écrit « y » dans « essayer ».',
          },
          {
            text: 'bienveillance',
            categoryIndex: 1,
            explanation: 'Son [j] écrit « ill » dans « bienveillance ».',
          },
          {
            text: 'amitié',
            categoryIndex: 2,
            explanation: 'Son [j] écrit « i » devant « é ».',
          },
          {
            text: 'famille',
            categoryIndex: 1,
            explanation: 'Son [j] écrit « ll / ill » dans « famille ».',
          },
        ],
      },
      {
        id: 'ch36-ex4',
        type: 'word-click',
        title: 'Repérer les mots qui contiennent le son [j]',
        instruction: 'Clique sur le mot où l’on entend le son [j] dans chaque phrase.',
        items: [
          {
            sentence: 'Nous devons veiller sur nos camarades.',
            targetWords: ['veiller'],
            explanation: '« veiller » contient le son [j] écrit « ill ».',
          },
          {
            sentence: 'Il faut envoyer des messages polis.',
            targetWords: ['envoyer'],
            explanation: '« envoyer » contient le son [j] écrit « y ».',
          },
          {
            sentence: 'La gentillesse rend la classe plus forte.',
            targetWords: ['gentillesse'],
            explanation: '« gentillesse » contient le son [j] écrit « ll » après « i ».',
          },
        ],
      },
      {
        id: 'ch36-ex5',
        type: 'match',
        title: 'Relier le mot à son genre et sa terminaison',
        instruction: 'Associe chaque nom à la bonne terminaison en -il ou -ille.',
        leftTitle: 'Début du nom',
        rightTitle: 'Mot complet',
        pairs: [
          {
            left: 'un (masculin) + conse...',
            right: 'un conseil (-il)',
            explanation: 'Nom masculin → -il.',
          },
          {
            left: 'une (féminin) + feu...',
            right: 'une feuille (-ille)',
            explanation: 'Nom féminin → -ille.',
          },
          {
            left: 'un (masculin) + sole...',
            right: 'un soleil (-il)',
            explanation: 'Nom masculin → -il.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 37 : Écrire les noms féminins terminés par -ée, -té, -tée, -tié
  // =========================================================================
  {
    id: 37,
    themeId: 'orthographe',
    subsection: 'L’orthographe lexicale',
    title: 'Écrire les noms féminins terminés par -ée, -té, -tée, -tié',
    pageRef: 96,
    summary: 'Savoir quand les noms féminins en [e] prennent un « e » final (-ée, -tée) ou n’en prennent pas (-té, -tié).',
    badge: {
      id: 'badge-ch-37',
      name: 'Gardien de l’Amitié',
      motto: 'Je n’oublie jamais comment écrire amitié, solidarité et journée !',
      icon: 'heart',
    },
    lesson: {
      intro:
        'Beaucoup de noms féminins se terminent par le son [e] : une idée, la solidarité, l’amitié, une dictée. Faut-il un « e » muet à la fin ? La règle est très claire !',
      rules: [
        {
          title: 'Les noms féminins en -ée (avec un « e »)',
          content:
            'La grande majorité des noms féminins qui finissent par le son [e] prennent « -ée » : une idée, une journée, une rentrée, une pensée, une assemblée. (Exception : la clé / la clef).',
        },
        {
          title: 'Les noms féminins en -té et -tié (SANS « e » !)',
          content:
            'Les noms féminins en -té et -tié ne prennent PAS de « e » final : l’amitié, la pitié, la solidarité, la fraternité, la bonté, la sécurité, la liberté, la vérité.',
        },
        {
          title: 'Les exceptions en -tée (avec un « e »)',
          content:
            'Prennent « -tée » : les noms qui indiquent un contenu (une assiettée, une pelletée) et quelques mots courants à connaître par cœur : une dictée, une montée, une portée, une jetée, une pâtée.',
        },
      ],
      examples: [
        {
          sentence: 'L’amitié, la solidarité et la vérité éclairent chaque journée d’école.',
          highlight: 'amitié / solidarité / vérité / journée',
          note: '-tié et -té sans « e », mais « journée » en -ée avec un « e » !',
        },
      ],
      tip: 'Retiens les 4 valeurs de la cour sans « e » final : amitié, solidarité, bonté, sécurité ! Et « la dictée / la montée » avec un « e » !',
      civicNote:
        'La fraternité, l’égalité, la sécurité et l’amitié : tous ces noms en -té / -tié sont les piliers d’une école sans harcèlement.',
    },
    exercises: [
      {
        id: 'ch37-ex1',
        type: 'classify',
        title: 'Sans « e » (-té / -tié) ou avec « e » (-ée / -tée) ?',
        instruction: 'Classe chaque nom féminin dans la bonne colonne.',
        categories: ['Sans « e » (-té, -tié)', 'Avec « e » (-ée, -tée)'],
        items: [
          {
            text: 'la solidarité',
            categoryIndex: 0,
            explanation: 'Nom de qualité en -té → pas de « e » final.',
          },
          {
            text: 'une idée',
            categoryIndex: 1,
            explanation: 'Nom féminin en -ée → prend un « e » final.',
          },
          {
            text: 'l’amitié',
            categoryIndex: 0,
            explanation: 'Nom en -tié → jamais de « e » final.',
          },
          {
            text: 'la dictée',
            categoryIndex: 1,
            explanation: 'Exception célèbre en -tée → prend un « e » final.',
          },
        ],
      },
      {
        id: 'ch37-ex2',
        type: 'fill-blank',
        title: 'Compléter la terminaison des noms féminins',
        instruction: 'Choisis la bonne finale (-é, -ée, -té, -tée, -tié).',
        items: [
          {
            before: 'Chacun a droit à la sécuri',
            after: ' dans la cour.',
            answer: 'té',
            choices: ['té', 'tée'],
            explanation: '« la sécurité » ne prend pas de « e » final.',
          },
          {
            before: 'Nous avons passé une excellente journ',
            after: ' sans aucune dispute.',
            answer: 'ée',
            choices: ['é', 'ée'],
            explanation: '« une journée » est un nom féminin en -ée.',
          },
          {
            before: 'L’ami',
            after: ' rend les élèves plus forts face aux moqueries.',
            answer: 'tié',
            choices: ['tié', 'tiée'],
            explanation: '« l’amitié » ne prend jamais de « e » final.',
          },
        ],
      },
      {
        id: 'ch37-ex3',
        type: 'choice',
        title: 'Débusquer la bonne orthographe',
        instruction: 'Sélectionne le mot correctement orthographié.',
        items: [
          {
            prompt: 'Dire la ___ à un adulte permet d’aider la victime.',
            options: ['vérité', 'véritée'],
            correctIndex: 0,
            explanation: '« la vérité » est un nom féminin en -té sans « e ».',
          },
          {
            prompt: 'Pour la ___ scolaire, accueillons bien les nouveaux !',
            options: ['rentré', 'rentrée'],
            correctIndex: 1,
            explanation: '« la rentrée » prend « -ée ».',
          },
          {
            prompt: 'À la cantine, il a partagé une ___ de pâtes ? Non, plutôt : la maîtresse a donné une ___ sur le respect.',
            options: ['dicté', 'dictée'],
            correctIndex: 1,
            explanation: '« la dictée » est une exception en -tée avec un « e ».',
          },
        ],
      },
      {
        id: 'ch37-ex4',
        type: 'word-click',
        title: 'Repérer les noms féminins en -té / -tié / -ée',
        instruction: 'Clique sur le nom féminin terminé par le son [e] dans chaque phrase.',
        items: [
          {
            sentence: 'La fraternité unit tous les élèves.',
            targetWords: ['fraternité'],
            explanation: '« fraternité » est un nom féminin en -té.',
          },
          {
            sentence: 'Une belle pensée apaise le cœur.',
            targetWords: ['pensée'],
            explanation: '« pensée » est un nom féminin en -ée.',
          },
          {
            sentence: 'Le respect de la diversité est essentiel.',
            targetWords: ['diversité'],
            explanation: '« diversité » est un nom féminin en -té.',
          },
        ],
      },
      {
        id: 'ch37-ex5',
        type: 'match',
        title: 'Relier chaque mot à sa règle',
        instruction: 'Associe chaque nom féminin à la règle qui explique sa fin.',
        leftTitle: 'Nom féminin',
        rightTitle: 'Règle d’orthographe',
        pairs: [
          {
            left: 'la bonté / la liberté',
            right: 'Nom en -té sans « e »',
            explanation: 'Les noms de qualités en -té ne prennent pas de « e ».',
          },
          {
            left: 'la dictée / la montée',
            right: 'Exception en -tée avec « e »',
            explanation: 'Exceptions à connaître par cœur.',
          },
          {
            left: 'une idée / une assemblée',
            right: 'Nom féminin en -ée',
            explanation: 'Règle générale des noms féminins en [e].',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 38 : Orthographier les mots invariables les plus fréquents
  // =========================================================================
  {
    id: 38,
    themeId: 'orthographe',
    subsection: 'L’orthographe lexicale',
    title: 'Orthographier les mots invariables les plus fréquents',
    pageRef: 98,
    summary: 'Mémoriser l’orthographe exacte des mots invariables fréquents (toujours, jamais, beaucoup, ensemble, aussitôt, bientôt, parfois...).',
    badge: {
      id: 'badge-ch-38',
      name: 'Champion des Mots Invariables',
      motto: 'Je connais par cœur les mots invariables qui ne changent jamais !',
      icon: 'book',
    },
    lesson: {
      intro:
        'Les mots invariables (adverbes, prépositions, conjonctions) ont un grand avantage : leur orthographe ne change JAMAIS ! Une fois appris, on ne fait plus d’erreur.',
      rules: [
        {
          title: 'Les mots invariables avec un -s final muet',
          content:
            'toujours, jamais, parfois, alors, depuis, vers, dès, après, très, dans, sans, moins, puis.',
        },
        {
          title: 'Les mots invariables avec une autre lettre muette (-t, -p, -d)',
          content:
            'bientôt, aussitôt, plutôt, pourtant, souvent, maintenant, beaucoup, trop, quand, tard.',
        },
        {
          title: 'Les mots invariables avec accent ou double consonne',
          content:
            'ensemble, encore, déjà, voilà, aujourd’hui, ailleurs, soudain, comme, comment.',
        },
      ],
      examples: [
        {
          sentence: 'Nous restons toujours ensemble et nous ne laissons jamais un ami de côté.',
          highlight: 'toujours / ensemble / jamais',
          note: 'Ces trois mots invariables gardent toujours exactement cette orthographe !',
        },
      ],
      tip: 'Fais bien attention à « beaucoup » (-p final), « toujours » (-s final), « aussitôt » (accent circonflexe + -t) et « ensemble » (em devant b) !',
      civicNote:
        '« Toujours » écouter, « jamais » se moquer, agir « aussitôt », rester « ensemble » : quatre mots invariables qui résument l’entraide !',
    },
    exercises: [
      {
        id: 'ch38-ex1',
        type: 'fill-blank',
        title: 'Orthographier les mots invariables sans erreur',
        instruction: 'Choisis ou écris l’orthographe exacte du mot invariable.',
        items: [
          {
            before: 'Les camarades jouent ',
            after: ' dans la cour.',
            answer: 'ensemble',
            choices: ['enssemble', 'ensemble', 'ansemble'],
            explanation: '« ensemble » s’écrit en-sem-ble (un seul s, em devant b).',
          },
          {
            before: 'Il a eu ',
            after: ' de courage pour en parler.',
            answer: 'beaucoup',
            choices: ['bocou', 'beaucou', 'beaucoup'],
            explanation: '« beaucoup » s’écrit avec eau et un -p final muet.',
          },
          {
            before: 'Dès qu’il a vu la bousculade, il a prévenu l’adulte ',
            after: '.',
            answer: 'aussitôt',
            choices: ['ausitot', 'aussitôt', 'aussito'],
            explanation: '« aussitôt » prend deux « s », un « ô » et un « t » final.',
          },
        ],
      },
      {
        id: 'ch38-ex2',
        type: 'choice',
        title: 'Trouver la seule orthographe correcte',
        instruction: 'Attention aux lettres muettes finales !',
        items: [
          {
            prompt: 'Un ami bienveillant est ___ prêt à t’écouter.',
            options: ['toujour', 'toujours', 'toujoure'],
            correctIndex: 1,
            explanation: '« toujours » prend toujours un -s final !',
          },
          {
            prompt: '___, l’élève triste se sentait seul avant d’en parler.',
            options: ['Parfoi', 'Parfois', 'Parfoie'],
            correctIndex: 1,
            explanation: '« parfois » prend toujours un -s final.',
          },
          {
            prompt: '___, toute la classe connaît le numéro 3018.',
            options: ['Maintenant', 'Maintenan', 'Meintenant'],
            correctIndex: 0,
            explanation: '« maintenant » se termine par -ant.',
          },
        ],
      },
      {
        id: 'ch38-ex3',
        type: 'classify',
        title: 'Quelle est la lettre finale muette ?',
        instruction: 'Classe chaque mot invariable selon sa dernière lettre.',
        categories: ['Finit par -s', 'Finit par -t', 'Finit par -p'],
        items: [
          {
            text: 'jamais',
            categoryIndex: 0,
            explanation: '« jamais » finit par -s.',
          },
          {
            text: 'souvent',
            categoryIndex: 1,
            explanation: '« souvent » finit par -t.',
          },
          {
            text: 'beaucoup',
            categoryIndex: 2,
            explanation: '« beaucoup » finit par -p.',
          },
          {
            text: 'bientôt',
            categoryIndex: 1,
            explanation: '« bientôt » finit par -t.',
          },
        ],
      },
      {
        id: 'ch38-ex4',
        type: 'word-click',
        title: 'Repérer les mots invariables dans la phrase',
        instruction: 'Clique sur le mot invariable de chaque phrase.',
        items: [
          {
            sentence: 'Nous agissons toujours avec respect.',
            targetWords: ['toujours', 'avec'],
            explanation: '« toujours » et « avec » sont deux mots invariables.',
          },
          {
            sentence: 'Personne ne reste dehors sans surveillance.',
            targetWords: ['dehors', 'sans'],
            explanation: '« dehors » et « sans » sont deux mots invariables.',
          },
          {
            sentence: 'Soudain, Clara propose un nouveau jeu.',
            targetWords: ['Soudain'],
            explanation: '« Soudain » est un mot invariable.',
          },
        ],
      },
      {
        id: 'ch38-ex5',
        type: 'match',
        title: 'Associer chaque sens au bon mot invariable',
        instruction: 'Relie chaque définition au mot invariable bien orthographié.',
        leftTitle: 'Sens',
        rightTitle: 'Mot invariable',
        pairs: [
          {
            left: 'À chaque fois, sans exception',
            right: 'toujours',
            explanation: 'Toujours avec un -s final.',
          },
          {
            left: 'Tout de suite, immédiatement',
            right: 'aussitôt',
            explanation: 'Aussitôt avec ss, ô et t.',
          },
          {
            left: 'Dans un futur très proche',
            right: 'bientôt',
            explanation: 'Bientôt avec ô et t.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 39 : Le singulier et le pluriel des noms
  // =========================================================================
  {
    id: 39,
    themeId: 'orthographe',
    subsection: 'Le nombre et le genre du nom',
    title: 'Le singulier et le pluriel des noms',
    pageRef: 100,
    summary: 'Former le pluriel régulier des noms (+s), les noms invariables en -s, -x, -z et les noms en -eau, -au (+x).',
    badge: {
      id: 'badge-ch-39',
      name: 'Maître du Pluriel (1)',
      motto: 'Plusieurs amis, des mots doux : j’accorde chaque nom au pluriel.',
      icon: 'users',
    },
    lesson: {
      intro:
        'Un nom est au singulier quand il désigne une seule personne ou chose, et au pluriel quand il y en a plusieurs.',
      rules: [
        {
          title: 'La règle générale : on ajoute un -s',
          content:
            'un ami → des amis, une parole → des paroles, un conseil → des conseils.',
        },
        {
          title: 'Les noms terminés par -s, -x, -z',
          content:
            'Ils ne changent PAS au pluriel ! un avis → des avis, une voix → des voix, un nez → des nez, un tapis → des tapis.',
        },
        {
          title: 'Les noms terminés par -eau et -au',
          content:
            'Ils prennent un -x au pluriel : un tableau → des tableaux, un préau → des préaux, un noyau → des noyaux (exception rare : un landau → des landaus).',
        },
      ],
      examples: [
        {
          sentence: 'Sous les préaux, des voix bienveillantes partagent leurs avis.',
          highlight: 'préaux / voix / avis',
          note: '« préau » prend -x ; « voix » (-x) et « avis » (-s) restent invariables !',
        },
      ],
      tip: 'Regarde toujours le déterminant devant le nom (les, des, ces, mes, plusieurs, deux...) : s’il est au pluriel, vérifie la fin du nom !',
      civicNote:
        'Un seul élève peut se sentir fragile, mais « des amis » (au pluriel !) créent un vrai bouclier de solidarité.',
    },
    exercises: [
      {
        id: 'ch39-ex1',
        type: 'fill-blank',
        title: 'Mettre les noms au pluriel',
        instruction: 'Écris ou choisis la forme exacte au pluriel.',
        items: [
          {
            before: 'un bureau → Les élèves rangent leurs ',
            after: '.',
            answer: 'bureaux',
            choices: ['bureaus', 'bureaux'],
            explanation: 'Les noms en -eau prennent un -x au pluriel → « bureaux ».',
          },
          {
            before: 'une voix → Plusieurs ',
            after: ' s’élèvent contre les moqueries.',
            answer: 'voix',
            choices: ['voix', 'voixs'],
            explanation: 'Un nom terminé par -x ne change pas au pluriel → « voix ».',
          },
          {
            before: 'un témoin → Des ',
            after: ' ont prévenu la directrice.',
            answer: 'témoins',
            choices: ['témoin', 'témoins'],
            explanation: 'Règle générale : on ajoute un -s → « témoins ».',
          },
        ],
      },
      {
        id: 'ch39-ex2',
        type: 'classify',
        title: 'Quelle marque du pluriel ?',
        instruction: 'Classe chaque nom selon la manière dont il forme son pluriel.',
        categories: ['Prend -s', 'Prend -x', 'Ne change pas (-s, -x, -z)'],
        items: [
          {
            text: 'un préau',
            categoryIndex: 1,
            explanation: 'Nom en -au → des préaux (-x).',
          },
          {
            text: 'un refus',
            categoryIndex: 2,
            explanation: 'Finit déjà par -s → des refus (invariable).',
          },
          {
            text: 'une excuse',
            categoryIndex: 0,
            explanation: 'Règle générale → des excuses (-s).',
          },
          {
            text: 'un cadeau',
            categoryIndex: 1,
            explanation: 'Nom en -eau → des cadeaux (-x).',
          },
        ],
      },
      {
        id: 'ch39-ex3',
        type: 'choice',
        title: 'Choisir le pluriel correct',
        instruction: 'Sélectionne le nom correctement orthographié au pluriel.',
        items: [
          {
            prompt: 'Les délégués recueillent tous les ___. (un avis)',
            options: ['avis', 'aviss', 'avix'],
            correctIndex: 0,
            explanation: '« avis » se termine déjà par -s : il ne change pas au pluriel.',
          },
          {
            prompt: 'Nous accrochons nos ___ dans le couloir. (un panneau)',
            options: ['panneaus', 'panneaux', 'panneau'],
            correctIndex: 1,
            explanation: 'Nom en -eau → « panneaux ».',
          },
          {
            prompt: 'Il existe des ___ gratuits pour aider les victimes. (un numéro)',
            options: ['numéros', 'numérox', 'numéro'],
            correctIndex: 0,
            explanation: 'Règle générale : on ajoute -s → « numéros ».',
          },
        ],
      },
      {
        id: 'ch39-ex4',
        type: 'word-click',
        title: 'Repérer les noms au pluriel',
        instruction: 'Clique sur le nom au pluriel dans chaque phrase.',
        items: [
          {
            sentence: 'Des rumeurs peuvent blesser un enfant.',
            targetWords: ['rumeurs'],
            explanation: '« rumeurs » est au pluriel (déterminant « Des » + -s).',
          },
          {
            sentence: 'Le respect protège tous les camarades.',
            targetWords: ['camarades'],
            explanation: '« camarades » est au pluriel.',
          },
          {
            sentence: 'Les tableaux affichent nos règles de vie.',
            targetWords: ['tableaux', 'règles'],
            explanation: '« tableaux » (-x) et « règles » (-s) sont au pluriel.',
          },
        ],
      },
      {
        id: 'ch39-ex5',
        type: 'match',
        title: 'Associer le singulier au pluriel',
        instruction: 'Relie chaque nom singulier à son pluriel exact.',
        leftTitle: 'Singulier',
        rightTitle: 'Pluriel',
        pairs: [
          {
            left: 'un choix',
            right: 'des choix',
            explanation: 'Finit par -x → invariable.',
          },
          {
            left: 'un drapeau',
            right: 'des drapeaux',
            explanation: 'Finit par -eau → +x.',
          },
          {
            left: 'un sourire',
            right: 'des sourires',
            explanation: 'Règle générale → +s.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 40 : Le singulier et le pluriel des noms en -al, -eu, -ail, -ou
  // =========================================================================
  {
    id: 40,
    themeId: 'orthographe',
    subsection: 'Le nombre et le genre du nom',
    title: 'Le singulier et le pluriel des noms en -al, -eu, -ail, -ou',
    pageRef: 102,
    summary: 'Maîtriser les règles et exceptions célèbres des pluriels en -al (-aux), -eu (-eux), -ail (-ails/-aux) et -ou (-ous/-oux).',
    badge: {
      id: 'badge-ch-40',
      name: 'Maître du Pluriel (2)',
      motto: 'Je connais même les exceptions en -al, -eu, -ail et -ou !',
      icon: 'star',
    },
    lesson: {
      intro:
        'Les noms terminés par -al, -eu, -ail et -ou suivent des règles spéciales au pluriel, avec quelques exceptions célèbres à connaître en CM1 !',
      rules: [
        {
          title: 'Les noms en -al → -aux',
          content:
            'Un journal → des journaux, un signal → des signaux. Exceptions en -als : bal, carnaval, festival, chacal, régal, récital.',
        },
        {
          title: 'Les noms en -eu → -eux',
          content:
            'Un jeu → des jeux, un vœu → des vœux. Exceptions en -eus : pneu (des pneus), bleu (des bleus).',
        },
        {
          title: 'Les noms en -ou → -ous (sauf 7 mots en -oux !)',
          content:
            'Un verrou → des verrous, un clou → des clous. Les 7 célèbres exceptions en -oux : bijou, caillou, chou, genou, hibou, joujou, pou !',
        },
        {
          title: 'Les noms en -ail → -ails (sauf quelques mots en -aux)',
          content:
            'Un portail → des portails, un détail → des détails. Exceptions en -aux : travail → travaux, corail → coraux, vitrail → vitraux, bail, émail, soupirail.',
        },
      ],
      examples: [
        {
          sentence: 'Nous organisons des jeux collectifs et des travaux d’équipe près des portails.',
          highlight: 'jeux / travaux / portails',
          note: 'jeu → jeux (-x), travail → travaux (exception en -aux), portail → portails (-s) !',
        },
      ],
      tip: 'Retiens la comptine des 7 mots en -oux : « Viens mon chou, mon bijou, mon joujou, sur mes genoux, jeter des cailloux à ce hibou plein de poux ! »',
      civicNote:
        'Partager des « jeux » collectifs et repérer les « signaux » de tristesse chez un camarade : deux grands réflexes contre le harcèlement.',
    },
    exercises: [
      {
        id: 'ch40-ex1',
        type: 'fill-blank',
        title: 'Mettre au pluriel les noms en -al, -eu, -ail, -ou',
        instruction: 'Complète avec le pluriel exact du nom entre parenthèses.',
        items: [
          {
            before: '(un jeu) À la récréation, nous inventons des ',
            after: ' où tout le monde participe.',
            answer: 'jeux',
            choices: ['jeus', 'jeux'],
            explanation: 'Les noms en -eu prennent un -x → « jeux ».',
          },
          {
            before: '(un travail) Nos ',
            after: ' de groupe sur le respect sont exposés.',
            answer: 'travaux',
            choices: ['travails', 'travaux'],
            explanation: '« travail » est une exception en -ail → « travaux ».',
          },
          {
            before: '(un signal) Il faut repérer les ',
            after: ' de détresse d’un camarade.',
            answer: 'signaux',
            choices: ['signals', 'signaux'],
            explanation: 'Les noms en -al font leur pluriel en -aux → « signaux ».',
          },
        ],
      },
      {
        id: 'ch40-ex2',
        type: 'classify',
        title: 'Pluriel en -s ou en -x ?',
        instruction: 'Attention aux exceptions ! Range chaque nom selon son pluriel.',
        categories: ['Pluriel en -s', 'Pluriel en -x (-aux / -eux / -oux)'],
        items: [
          {
            text: 'un festival',
            categoryIndex: 0,
            explanation: 'Exception en -al → des festivals (-s).',
          },
          {
            text: 'un caillou',
            categoryIndex: 1,
            explanation: 'Fait partie des 7 mots en -oux → des cailloux.',
          },
          {
            text: 'un portail',
            categoryIndex: 0,
            explanation: 'Règle générale des noms en -ail → des portails (-s).',
          },
          {
            text: 'un journal',
            categoryIndex: 1,
            explanation: 'Règle générale des noms en -al → des journaux (-aux).',
          },
        ],
      },
      {
        id: 'ch40-ex3',
        type: 'choice',
        title: 'Déjouer les exceptions au pluriel',
        instruction: 'Choisis le pluriel correct dans chaque phrase.',
        items: [
          {
            prompt: 'Les enfants jouent ensemble avec leurs ___. (un joujou)',
            options: ['joujous', 'joujoux'],
            correctIndex: 1,
            explanation: '« joujou » fait partie des 7 exceptions → « joujoux ».',
          },
          {
            prompt: 'Il faut vérifier tous les ___ de l’histoire pour comprendre. (un détail)',
            options: ['détails', 'détaux'],
            correctIndex: 0,
            explanation: '« détail » suit la règle générale → « détails ».',
          },
          {
            prompt: 'L’école organise des ___ de théâtre sur l’amitié. (un festival)',
            options: ['festivals', 'festivaux'],
            correctIndex: 0,
            explanation: '« festival » est une exception en -al → « festivals ».',
          },
        ],
      },
      {
        id: 'ch40-ex4',
        type: 'word-click',
        title: 'Repérer les pluriels spéciaux',
        instruction: 'Clique sur le nom au pluriel en -aux, -eux ou -oux dans chaque phrase.',
        items: [
          {
            sentence: 'Des journaux scolaires parlent du respect.',
            targetWords: ['journaux'],
            explanation: '« journaux » est le pluriel de « journal ».',
          },
          {
            sentence: 'Chloé s’est écorché les genoux et Tom l’a aidée.',
            targetWords: ['genoux'],
            explanation: '« genoux » est une des 7 exceptions en -oux.',
          },
          {
            sentence: 'Nous formulons des vœux de paix pour notre classe.',
            targetWords: ['vœux'],
            explanation: '« vœux » est un pluriel en -eux.',
          },
        ],
      },
      {
        id: 'ch40-ex5',
        type: 'match',
        title: 'Associer chaque singulier à son pluriel',
        instruction: 'Relie chaque nom singulier à sa forme exacte au pluriel.',
        leftTitle: 'Singulier',
        rightTitle: 'Pluriel',
        pairs: [
          {
            left: 'un carnaval',
            right: 'des carnavals',
            explanation: 'Exception en -al → -als.',
          },
          {
            left: 'un travail',
            right: 'des travaux',
            explanation: 'Exception en -ail → -aux.',
          },
          {
            left: 'un pneu',
            right: 'des pneus',
            explanation: 'Exception en -eu → -eus.',
          },
          {
            left: 'un hibou',
            right: 'des hiboux',
            explanation: 'Exception en -ou → -oux.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 41 : Le féminin et le masculin des noms
  // =========================================================================
  {
    id: 41,
    themeId: 'orthographe',
    subsection: 'Le nombre et le genre du nom',
    title: 'Le féminin et le masculin des noms',
    pageRef: 104,
    summary: 'Former le féminin des noms de personnes et d’animaux (+e, -er/-ère, -eur/-euse, -teur/-trice, doublement de consonne...).',
    badge: {
      id: 'badge-ch-41',
      name: 'Égalité des Genres',
      motto: 'Filles et garçons, je sais écrire chaque nom au masculin et au féminin.',
      icon: 'users',
    },
    lesson: {
      intro:
        'En français, les noms ont un genre : masculin (un, le) ou féminin (une, la). Pour les noms de personnes ou de métiers, on peut souvent passer du masculin au féminin.',
      rules: [
        {
          title: 'Règle générale : ajouter un -e',
          content: 'un ami → une amie, un voisin → une voisine, un enseignant → une enseignante.',
        },
        {
          title: 'Les noms qui ne changent pas',
          content:
            'Les noms déjà terminés par -e gardent la même forme : un élève / une élève, un camarade / une camarade.',
        },
        {
          title: 'Les transformations régulières',
          content:
            '-er → -ère (écolier / écolière) ; -eur → -euse (défenseur / danseuse) ; -teur → -trice (directeur / directrice, médiateur / médiatrice) ; consonne doublée (gardien / gardienne, champion / championne).',
        },
      ],
      examples: [
        {
          sentence: 'Le médiateur et la médiatrice aident tous les camarades.',
          highlight: 'médiateur / médiatrice',
          note: 'Terminaison -teur au masculin → -trice au féminin !',
        },
      ],
      tip: 'Pense toujours à l’accent grave sur le « è » pour les noms en -er → -ère (un infirmier → une infirmière) !',
      civicNote:
        'À l’école, filles et garçons ont exactement les mêmes droits au respect, aux mêmes jeux et aux mêmes métiers.',
    },
    exercises: [
      {
        id: 'ch41-ex1',
        type: 'fill-blank',
        title: 'Mettre les noms au féminin',
        instruction: 'Écris ou choisis la forme féminine de chaque nom.',
        items: [
          {
            before: 'un directeur → La ',
            after: ' de l’école reçoit les familles.',
            answer: 'directrice',
            choices: ['directeuse', 'directrice', 'directeure'],
            explanation: 'Directeur (-teur) → directrice (-trice).',
          },
          {
            before: 'un gardien → Elle est la ',
            after: ' de la paix dans la cour.',
            answer: 'gardienne',
            choices: ['gardiene', 'gardienne'],
            explanation: 'Les noms en -ien doublent le « n » au féminin → « gardienne ».',
          },
          {
            before: 'un infirmier → L’',
            after: ' scolaire écoute les élèves en toute confidentialité.',
            answer: 'infirmière',
            choices: ['infirmiere', 'infirmière'],
            explanation: 'Les noms en -ier font leur féminin en -ière (avec accent grave).',
          },
        ],
      },
      {
        id: 'ch41-ex2',
        type: 'match',
        title: 'Relier chaque nom masculin à son féminin',
        instruction: 'Associe chaque nom masculin à son équivalent féminin.',
        leftTitle: 'Masculin',
        rightTitle: 'Féminin',
        pairs: [
          {
            left: 'un médiateur',
            right: 'une médiatrice',
            explanation: '-teur → -trice.',
          },
          {
            left: 'un copain',
            right: 'une copine',
            explanation: 'Transformation particulière : copain / copine.',
          },
          {
            left: 'un écolier',
            right: 'une écolière',
            explanation: '-ier → -ière.',
          },
          {
            left: 'un camarade',
            right: 'une camarade',
            explanation: 'Déjà terminé par -e : identique au féminin !',
          },
        ],
      },
      {
        id: 'ch41-ex3',
        type: 'classify',
        title: 'Comment se forme le féminin ?',
        instruction: 'Classe chaque paire selon sa règle de formation du féminin.',
        categories: ['Simple +e', 'Consonne doublée +e', 'Changement de finale (-trice / -ière)'],
        items: [
          {
            text: 'un ami → une amie',
            categoryIndex: 0,
            explanation: 'On ajoute simplement un « e ».',
          },
          {
            text: 'un champion → une championne',
            categoryIndex: 1,
            explanation: 'On double le « n » avant le « e ».',
          },
          {
            text: 'un protecteur → une protectrice',
            categoryIndex: 2,
            explanation: 'La finale -teur devient -trice.',
          },
          {
            text: 'un enseignant → une enseignante',
            categoryIndex: 0,
            explanation: 'On ajoute simplement un « e ».',
          },
        ],
      },
      {
        id: 'ch41-ex4',
        type: 'choice',
        title: 'Choisir le bon nom féminin',
        instruction: 'Complète chaque phrase avec le nom féminin exact.',
        items: [
          {
            prompt: 'Ma ___ de table m’a prêté sa règle avec le sourire. (voisin)',
            options: ['voisine', 'voisinne', 'voisin'],
            correctIndex: 0,
            explanation: 'Voisin → voisine (un seul n).',
          },
          {
            prompt: 'C’est une excellente ___ pour apaiser les disputes. (conseiller)',
            options: ['conseillere', 'conseillère', 'conseilleuse'],
            correctIndex: 1,
            explanation: 'Conseiller (-er) → conseillère (-ère).',
          },
          {
            prompt: 'Une ___ courageuse a raconté ce qu’elle avait vu. (témoin / spectateur)',
            options: ['spectateuse', 'spectatrice', 'spectateure'],
            correctIndex: 1,
            explanation: 'Spectateur → spectatrice.',
          },
        ],
      },
      {
        id: 'ch41-ex5',
        type: 'word-click',
        title: 'Repérer les noms féminins dans la phrase',
        instruction: 'Clique sur le nom de personne au féminin dans chaque phrase.',
        items: [
          {
            sentence: 'La maîtresse organise un débat sur le respect.',
            targetWords: ['maîtresse'],
            explanation: '« maîtresse » est le féminin de « maître ».',
          },
          {
            sentence: 'Notre déléguée défend tous les élèves.',
            targetWords: ['déléguée'],
            explanation: '« déléguée » est le féminin de « délégué » (+e).',
          },
          {
            sentence: 'Une animatrice encadre les jeux coopératifs.',
            targetWords: ['animatrice'],
            explanation: '« animatrice » est le féminin de « animateur ».',
          },
        ],
      },
    ],
  },
];
