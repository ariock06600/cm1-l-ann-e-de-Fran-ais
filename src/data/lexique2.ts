import type { Chapter } from '../types/curriculum';

export const LEXIQUE_PART_2: Chapter[] = [
  // =========================================================================
  // CHAPITRE 59 : Le champ lexical de la peur
  // =========================================================================
  {
    id: 59,
    themeId: 'lexique',
    subsection: 'Le champ lexical',
    title: 'Le champ lexical de la peur',
    pageRef: 150,
    summary: 'Nommer précisément les degrés de la peur (inquiétude, crainte, angoisse, terreur) et ses manifestations pour savoir exprimer ses émotions.',
    badge: {
      id: 'badge-ch-59',
      name: 'Maître des Émotions',
      motto: 'Mettre des mots précis sur la peur aide à la dépasser !',
      icon: 'heart',
    },
    lesson: {
      intro:
        'La peur est une émotion normale qui protège et alerte. Connaître le champ lexical de la peur permet de décrire exactement ce que l’on ressent (d’une petite inquiétude à une grande angoisse).',
      rules: [
        {
          title: 'Les degrés d’intensité de la peur',
          content:
            'Peur légère : l’appréhension, l’inquiétude, le trac. Peur moyenne : la crainte, la frayeur, l’angoisse. Peur très forte : la panique, la terreur, l’effroi.',
        },
        {
          title: 'Les verbes et sensations de la peur',
          content:
            'Verbes : craindre, redouter, trembler, frissonner, s’inquiéter, paniquer. Adjectifs : inquiet, craintif, effrayé, terrifié, paralysé.',
        },
      ],
      examples: [
        {
          sentence: 'L’élève inquiet redoutait la récréation, puis son angoisse a disparu quand il s’est confié.',
          highlight: 'inquiet / redoutait / angoisse',
          note: 'Un adjectif, un verbe et un nom appartenant tous au champ lexical de la peur.',
        },
      ],
      tip: 'Avoir peur n’est jamais une honte ! Dire à un adulte « Je ressens de l’angoisse le matin » l’aide à comprendre que la situation est sérieuse.',
      civicNote:
        'Une victime de harcèlement ressent souvent de la peur ou de l’appréhension avant de venir à l’école : repérer ces signes chez un camarade permet d’agir vite !',
    },
    exercises: [
      {
        id: 'ch59-ex1',
        type: 'classify',
        title: 'Petite inquiétude ou très grande peur ?',
        instruction: 'Classe chaque mot selon son degré d’intensité.',
        categories: ['Peur légère ou modérée', 'Peur très forte'],
        items: [
          {
            text: 'l’inquiétude',
            categoryIndex: 0,
            explanation: 'L’inquiétude est une peur légère ou modérée.',
          },
          {
            text: 'la terreur',
            categoryIndex: 1,
            explanation: 'La terreur désigne une peur extrême.',
          },
          {
            text: 'l’appréhension',
            categoryIndex: 0,
            explanation: 'L’appréhension est une petite crainte avant un moment difficile.',
          },
          {
            text: 'la panique',
            categoryIndex: 1,
            explanation: 'La panique est une peur soudaine et très intense.',
          },
        ],
      },
      {
        id: 'ch59-ex2',
        type: 'word-click',
        title: 'Repérer les mots du champ lexical de la peur',
        instruction: 'Clique sur le mot du champ lexical de la peur dans chaque phrase.',
        items: [
          {
            sentence: 'Sami redoute le moment de sortir dans la cour.',
            targetWords: ['redoute'],
            explanation: '« redoute » (craindre) appartient au champ lexical de la peur.',
          },
          {
            sentence: 'Sa voix tremble quand il raconte les moqueries.',
            targetWords: ['tremble'],
            explanation: '« tremble » exprime une manifestation physique de la peur.',
          },
          {
            sentence: 'L’enseignante calme son angoisse avec douceur.',
            targetWords: ['angoisse'],
            explanation: '« angoisse » est un nom du champ lexical de la peur.',
          },
        ],
      },
      {
        id: 'ch59-ex3',
        type: 'choice',
        title: 'Choisir le mot le plus précis',
        instruction: 'Sélectionne le mot du champ lexical de la peur qui correspond à la situation.',
        items: [
          {
            prompt: 'Un petit stress juste avant de parler devant toute la classe s’appelle :',
            options: ['le trac', 'la terreur', 'l’effroi'],
            correctIndex: 0,
            explanation: 'Le trac est la petite appréhension avant de prendre la parole en public.',
          },
          {
            prompt: 'Quel adjectif décrit un enfant qui a peur d’être à nouveau moqué ?',
            options: ['craintif', 'joyeux', 'serein'],
            correctIndex: 0,
            explanation: '« craintif » appartient au champ lexical de la peur.',
          },
          {
            prompt: 'Quel verbe signifie « faire partir la peur » (contraire de la peur) ?',
            options: ['effrayer', 'rassurer', 'menacer'],
            correctIndex: 1,
            explanation: '« rassurer » signifie redonner confiance et apaiser la peur.',
          },
        ],
      },
      {
        id: 'ch59-ex4',
        type: 'fill-blank',
        title: 'Nommer l’émotion avec précision',
        instruction: 'Complète chaque phrase avec un mot du champ lexical de la peur.',
        items: [
          {
            before: 'L’enfant ne doit jamais garder son ',
            after: ' pour lui tout seul.',
            answer: 'angoisse',
            choices: ['angoisse', 'sourire', 'cahier'],
            explanation: '« angoisse » nomme une peur profonde dont il faut parler à un adulte.',
          },
          {
            before: 'Personne ne doit ',
            after: ' de venir à l’école le matin.',
            answer: 'craindre',
            choices: ['craindre', 'chanter', 'oublier'],
            explanation: '« craindre » signifie avoir peur.',
          },
          {
            before: 'L’élève ',
            after: ' retrouve le calme dès que la maîtresse l’écoute.',
            answer: 'inquiet',
            choices: ['inquiet', 'moqueur', 'bruyant'],
            explanation: '« inquiet » est un adjectif du champ lexical de la peur.',
          },
        ],
      },
      {
        id: 'ch59-ex5',
        type: 'match',
        title: 'Associer chaque mot de la peur à sa classe grammaticale',
        instruction: 'Relie chaque mot du champ lexical de la peur à sa nature.',
        leftTitle: 'Mot',
        rightTitle: 'Classe grammaticale',
        pairs: [
          {
            left: 'frayeur',
            right: 'Nom commun',
            explanation: 'Une frayeur.',
          },
          {
            left: 'frissonner',
            right: 'Verbe',
            explanation: 'Verbe du 1er groupe.',
          },
          {
            left: 'effrayé',
            right: 'Adjectif qualificatif',
            explanation: 'Qualifie une personne qui a peur.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 60 : Construction de deux arbres-outils (Champ lexical)
  // =========================================================================
  {
    id: 60,
    themeId: 'lexique',
    subsection: 'Le champ lexical',
    title: 'Construction de deux arbres-outils (Champs lexicaux)',
    pageRef: 152,
    summary: 'Construire deux arbres-outils opposés et complémentaires : l’arbre de la peur/inquiétude et l’arbre de la confiance/sécurité.',
    badge: {
      id: 'badge-ch-60',
      name: 'Bâtisseur de Sérénité',
      motto: 'Je sais classer les mots de la peur et ceux de la confiance !',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Pour bien raconter une histoire où un personnage surmonte une difficulté, construire DEUX arbres-outils de champs lexicaux est très utile : l’arbre de la peur et l’arbre de la sérénité !',
      rules: [
        {
          title: 'Arbre 1 : Le champ lexical de la peur',
          content:
            'Branche Noms (angoisse, crainte, frayeur) · Branche Verbes (craindre, redouter, trembler) · Branche Adjectifs (inquiet, effrayé, craintif).',
        },
        {
          title: 'Arbre 2 : Le champ lexical de la confiance et de la sécurité',
          content:
            'Branche Noms (sérénité, apaisement, protection, refuge) · Branche Verbes (rassurer, protéger, apaiser, soutenir) · Branche Adjectifs (serein, confiant, protégé, rassuré).',
        },
      ],
      examples: [
        {
          sentence: 'Passer de l’Arbre 1 (« inquiet, redouter ») à l’Arbre 2 (« rassuré, protéger ») raconte comment l’entraide résout le harcèlement !',
          highlight: 'inquiet → rassuré',
          note: 'Les deux arbres-outils se répondent feuille par feuille.',
        },
      ],
      tip: 'Quand tu écris une rédaction, pioche dans l’Arbre 1 au début du problème, puis dans l’Arbre 2 quand les amis et adultes interviennent !',
      civicNote:
        'Passer de la peur à la confiance, c’est le chemin que permet l’écoute d’un adulte ou le soutien des camarades.',
    },
    exercises: [
      {
        id: 'ch60-ex1',
        type: 'classify',
        title: 'Arbre de la Peur ou Arbre de la Confiance ?',
        instruction: 'Range chaque feuille sur le bon arbre-outil.',
        categories: ['Arbre de la Peur', 'Arbre de la Confiance'],
        items: [
          {
            text: 'apaisement',
            categoryIndex: 1,
            explanation: '« apaisement » appartient à l’arbre de la confiance.',
          },
          {
            text: 'frayeur',
            categoryIndex: 0,
            explanation: '« frayeur » appartient à l’arbre de la peur.',
          },
          {
            text: 'serein',
            categoryIndex: 1,
            explanation: '« serein » signifie calme et confiant.',
          },
          {
            text: 'redouter',
            categoryIndex: 0,
            explanation: '« redouter » appartient à l’arbre de la peur.',
          },
        ],
      },
      {
        id: 'ch60-ex2',
        type: 'match',
        title: 'Relier une feuille de la peur à sa réponse de confiance',
        instruction: 'Associe chaque mot de l’Arbre 1 au mot de l’Arbre 2 qui le transforme positivement.',
        leftTitle: 'Arbre de la Peur',
        rightTitle: 'Arbre de la Confiance',
        pairs: [
          {
            left: 'effrayer',
            right: 'rassurer',
            explanation: 'Deux verbes opposés.',
          },
          {
            left: 'l’angoisse',
            right: 'la sérénité',
            explanation: 'Deux noms d’émotions opposés.',
          },
          {
            left: 'inquiet',
            right: 'confiant',
            explanation: 'Deux adjectifs opposés.',
          },
        ],
      },
      {
        id: 'ch60-ex3',
        type: 'fill-blank',
        title: 'Compléter un récit grâce aux deux arbres',
        instruction: 'Choisis le mot adapté à l’étape du récit.',
        items: [
          {
            before: '(Arbre Peur) Au début de la semaine, Noé ressentait de l’',
            after: ' en entrant dans la cour.',
            answer: 'appréhension',
            choices: ['appréhension', 'sérénité', 'joie'],
            explanation: 'L’appréhension appartient à l’arbre de la peur.',
          },
          {
            before: '(Arbre Confiance) Ses camarades l’ont entouré pour le ',
            after: '.',
            answer: 'protéger',
            choices: ['effrayer', 'protéger', 'isoler'],
            explanation: '« protéger » appartient à l’arbre de la confiance.',
          },
          {
            before: '(Arbre Confiance) Aujourd’hui, il se sent parfaitement ',
            after: '.',
            answer: 'serein',
            choices: ['terrifié', 'serein', 'craintif'],
            explanation: '« serein » exprime le calme retrouvé.',
          },
        ],
      },
      {
        id: 'ch60-ex4',
        type: 'choice',
        title: 'Vérifier la branche grammaticale',
        instruction: 'Sur quelle branche de l’arbre « Confiance » doit-on placer chaque mot ?',
        items: [
          {
            prompt: 'Le mot « réconfort » :',
            options: ['Branche Noms', 'Branche Verbes', 'Branche Adjectifs'],
            correctIndex: 0,
            explanation: 'On dit « le réconfort » → Branche Noms.',
          },
          {
            prompt: 'Le mot « apaiser » :',
            options: ['Branche Noms', 'Branche Verbes', 'Branche Adjectifs'],
            correctIndex: 1,
            explanation: '« apaiser » est un verbe du 1er groupe.',
          },
          {
            prompt: 'Le mot « rassuré » :',
            options: ['Branche Noms', 'Branche Verbes', 'Branche Adjectifs'],
            correctIndex: 2,
            explanation: '« rassuré » qualifie un élève → Branche Adjectifs.',
          },
        ],
      },
      {
        id: 'ch60-ex5',
        type: 'word-click',
        title: 'Repérer le passage de la peur à la confiance',
        instruction: 'Clique sur le mot de la peur PUIS sur le mot de la confiance dans chaque phrase.',
        items: [
          {
            sentence: 'La crainte recule devant le courage.',
            targetWords: ['crainte', 'courage'],
            explanation: '« crainte » (Arbre Peur) et « courage » (Arbre Confiance).',
          },
          {
            sentence: 'Cet enfant inquiet devient serein.',
            targetWords: ['inquiet', 'serein'],
            explanation: '« inquiet » (Arbre Peur) et « serein » (Arbre Confiance).',
          },
          {
            sentence: 'Son angoisse laisse place au soulagement.',
            targetWords: ['angoisse', 'soulagement'],
            explanation: '« angoisse » (Arbre Peur) et « soulagement » (Arbre Confiance).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 61 : Les synonymes
  // =========================================================================
  {
    id: 61,
    themeId: 'lexique',
    subsection: 'Les synonymes',
    title: 'Les synonymes',
    pageRef: 154,
    summary: 'Reconnaître et employer des synonymes (mots de même sens ou de sens proche et de même classe grammaticale) pour éviter les répétitions.',
    badge: {
      id: 'badge-ch-61',
      name: 'Maître des Synonymes',
      motto: 'Je varie mon vocabulaire avec des synonymes justes et précis.',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Les synonymes sont des mots qui ont le même sens ou un sens très proche. Ils servent à éviter les répétitions et à choisir une nuance plus précise !',
      rules: [
        {
          title: 'Toujours la même classe grammaticale !',
          content:
            'Le synonyme d’un nom est un nom (camarade = copain), le synonyme d’un verbe est un verbe (aider = soutenir), le synonyme d’un adjectif est un adjectif (calme = paisible).',
        },
        {
          title: 'Le synonyme dépend du contexte',
          content:
            'Une parole « douce » = « gentille / apaisante » (et non « sucrée » !). Vérifie toujours que le synonyme garde du sens dans la phrase.',
        },
      ],
      examples: [
        {
          sentence: 'Léo soutient (aide / défend) son camarade (copain / ami) qui semble triste (chagriné / peiné).',
          highlight: 'soutient / camarade / triste',
          note: 'Les synonymes enrichissent la phrase tout en conservant exactement la classe grammaticale.',
        },
      ],
      tip: 'Remplace le mot par son synonyme dans la phrase et relis à voix haute : la phrase doit rester grammaticalement correcte !',
      civicNote:
        'Trouver des synonymes à « gentil » (bienveillant, attentif, généreux, chaleureux) permet de faire des compliments encore plus précis !',
    },
    exercises: [
      {
        id: 'ch61-ex1',
        type: 'match',
        title: 'Relier les paires de synonymes',
        instruction: 'Associe chaque mot à son synonyme de même classe grammaticale.',
        leftTitle: 'Mot',
        rightTitle: 'Synonyme',
        pairs: [
          {
            left: 'consoler (v.)',
            right: 'réconforter (v.)',
            explanation: 'Deux verbes signifiant apaiser la peine.',
          },
          {
            left: 'un conflit (n.)',
            right: 'une dispute (n.)',
            explanation: 'Deux noms désignant un désaccord.',
          },
          {
            left: 'courageux (adj.)',
            right: 'brave (adj.)',
            explanation: 'Deux adjectifs de sens proche.',
          },
          {
            left: 'aussitôt (adv.)',
            right: 'immédiatement (adv.)',
            explanation: 'Deux adverbes signifiant « tout de suite ».',
          },
        ],
      },
      {
        id: 'ch61-ex2',
        type: 'choice',
        title: 'Choisir le synonyme adapté au contexte',
        instruction: 'Quel synonyme peut remplacer le mot entre guillemets dans cette phrase ?',
        items: [
          {
            prompt: '« Maya "protège" le petit CP dans la cour. »',
            options: ['défend', 'défense', 'abandonne'],
            correctIndex: 0,
            explanation: '« défend » est un verbe synonyme de « protège » (« défense » est un nom !).',
          },
          {
            prompt: '« Cette moquerie répétée est vraiment "blessante". »',
            options: ['méchante', 'drôle', 'gentillesse'],
            correctIndex: 0,
            explanation: '« méchante » est un adjectif féminin de sens proche.',
          },
          {
            prompt: '« Il a raconté son problème à un adulte "fiable". »',
            options: ['de confiance', 'lointain', 'pressé'],
            correctIndex: 0,
            explanation: '« fiable » signifie en qui on peut avoir confiance.',
          },
        ],
      },
      {
        id: 'ch61-ex3',
        type: 'fill-blank',
        title: 'Éviter les répétitions avec un synonyme',
        instruction: 'Remplace le mot répété par un synonyme plus précis.',
        items: [
          {
            before: 'Lina est gentille avec tous : c’est une élève vraiment ',
            after: '.',
            answer: 'bienveillante',
            choices: ['bienveillante', 'moqueuse', 'bruyante'],
            explanation: '« bienveillante » est un synonyme riche de « gentille ».',
          },
          {
            before: 'Stoppe cette rumeur ! Il faut ',
            after: ' ces fausses nouvelles.',
            answer: 'arrêter',
            choices: ['arrêter', 'répéter', 'inventer'],
            explanation: '« arrêter » est synonyme de « stopper ».',
          },
          {
            before: 'Ce camarade est seul ; allons voir cet enfant ',
            after: '.',
            answer: 'isolé',
            choices: ['isolé', 'entouré', 'rapide'],
            explanation: '« isolé » est synonyme de « seul / mis à l’écart ».',
          },
        ],
      },
      {
        id: 'ch61-ex4',
        type: 'classify',
        title: 'Synonyme de « aider » ou synonyme de « embêter » ?',
        instruction: 'Trie chaque verbe dans la bonne colonne de synonymes.',
        categories: ['Synonymes d’aider', 'Synonymes d’embêter / harceler'],
        items: [
          {
            text: 'soutenir',
            categoryIndex: 0,
            explanation: 'Soutenir quelqu’un = l’aider.',
          },
          {
            text: 'tourmenter',
            categoryIndex: 1,
            explanation: 'Tourmenter quelqu’un = l’embêter cruellement.',
          },
          {
            text: 'secourir',
            categoryIndex: 0,
            explanation: 'Secourir = venir en aide.',
          },
          {
            text: 'importuner',
            categoryIndex: 1,
            explanation: 'Importuner = déranger, embêter avec insistance.',
          },
        ],
      },
      {
        id: 'ch61-ex5',
        type: 'word-click',
        title: 'Repérer les deux synonymes dans la phrase',
        instruction: 'Clique sur les DEUX mots synonymes présents dans chaque phrase.',
        items: [
          {
            sentence: 'Une cour calme et paisible rassure tout le monde.',
            targetWords: ['calme', 'paisible'],
            explanation: '« calme » et « paisible » sont deux adjectifs synonymes.',
          },
          {
            sentence: 'Les amis et camarades entourent le nouvel élève.',
            targetWords: ['amis', 'camarades'],
            explanation: '« amis » et « camarades » sont des noms synonymes.',
          },
          {
            sentence: 'Nous devons prévenir et alerter un adulte.',
            targetWords: ['prévenir', 'alerter'],
            explanation: '« prévenir » et « alerter » sont deux verbes synonymes.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 62 : Les synonymes de dire
  // =========================================================================
  {
    id: 62,
    themeId: 'lexique',
    subsection: 'Les synonymes',
    title: 'Les synonymes de dire',
    pageRef: 156,
    summary: 'Remplacer le verbe passe-partout « dire » par des verbes plus précis selon l’intention (chuchoter, affirmer, questionner, avouer, protester, rassurer...).',
    badge: {
      id: 'badge-ch-62',
      name: 'Orfèvre du Verbe Dire',
      motto: 'Je remplace « dire » par le verbe qui exprime exactement le ton !',
      icon: 'message',
    },
    lesson: {
      intro:
        'Le verbe « dire » est très pratique, mais il est parfois trop vague ! Utiliser un synonyme précis de « dire » montre immédiatement le ton de la voix et l’émotion du personnage.',
      rules: [
        {
          title: 'Selon le volume de la voix',
          content:
            'Voix basse : chuchoter, murmurer, souffler. Voix forte : crier, s’écrier, exclamer, hurler.',
        },
        {
          title: 'Selon l’intention de parole',
          content:
            'Poser une question : demander, interroger, questionner. Répondre : répliquer, répondre, expliquer. S’opposer : protester, refuser. Confier un secret : avouer, confier. Encourager : féliciter, rassurer.',
        },
      ],
      examples: [
        {
          sentence: '« Arrêtez ! » proteste Clara. « Merci », murmure Tom. « Que se passe-t-il ? » demande la maîtresse.',
          highlight: 'proteste / murmure / demande',
          note: 'Trois synonymes de « dire » qui rendent le dialogue vivant et clair !',
        },
      ],
      tip: 'Dans un dialogue, évite de répéter « dit-il, dit-elle » : choisis un verbe qui indique comment la phrase est prononcée !',
      civicNote:
        '« Confier » une peine, « protester » contre une moquerie, « rassurer » un ami : des verbes bien plus forts que le simple mot « dire » !',
    },
    exercises: [
      {
        id: 'ch62-ex1',
        type: 'match',
        title: 'Choisir le synonyme précis de « dire »',
        instruction: 'Relie chaque situation au synonyme exact du verbe « dire ».',
        leftTitle: 'Manière de dire',
        rightTitle: 'Verbe précis',
        pairs: [
          {
            left: 'Dire très doucement à l’oreille',
            right: 'chuchoter',
            explanation: 'Chuchoter = parler à voix très basse.',
          },
          {
            left: 'Dire quelque chose pour poser une question',
            right: 'interroger',
            explanation: 'Interroger = poser une question.',
          },
          {
            left: 'Dire qu’on n’est pas d’accord avec une injustice',
            right: 'protester',
            explanation: 'Protester = s’opposer fermement.',
          },
          {
            left: 'Dire un secret lourd à un adulte de confiance',
            right: 'confier',
            explanation: 'Confier = partager quelque chose d’intime.',
          },
        ],
      },
      {
        id: 'ch62-ex2',
        type: 'fill-blank',
        title: 'Remplacer « dit » dans un dialogue',
        instruction: 'Choisis le verbe de parole le plus juste pour remplacer « dit ».',
        items: [
          {
            before: '« Veux-tu t’asseoir à ma table ? » ',
            after: ' Léo avec le sourire.',
            answer: 'propose',
            choices: ['propose', 'gronde', 'hurle'],
            explanation: 'Léo offre une place : il « propose ».',
          },
          {
            before: '« Non, vous n’avez pas le droit de lui prendre sa trousse ! » ',
            after: ' Nora.',
            answer: 'proteste',
            choices: ['murmure', 'proteste', 'félicite'],
            explanation: 'Nora s’oppose à une injustice : elle « proteste ».',
          },
          {
            before: '« Bravo d’être venu m’en parler, tu as bien fait », ',
            after: ' la directrice.',
            answer: 'félicite',
            choices: ['gronde', 'interroge', 'félicite'],
            explanation: 'La directrice dit « Bravo » : elle « félicite ».',
          },
        ],
      },
      {
        id: 'ch62-ex3',
        type: 'classify',
        title: 'Voix douce, question ou opposition ?',
        instruction: 'Classe chaque synonyme de « dire » selon sa nuance.',
        categories: ['Voix basse', 'Poser une question', 'S’opposer / alerter'],
        items: [
          {
            text: 'murmurer',
            categoryIndex: 0,
            explanation: 'Parler à voix douce et basse.',
          },
          {
            text: 'questionner',
            categoryIndex: 1,
            explanation: 'Poser des questions.',
          },
          {
            text: 'protester',
            categoryIndex: 2,
            explanation: 'Exprimer son opposition ferme.',
          },
          {
            text: 'chuchoter',
            categoryIndex: 0,
            explanation: 'Parler tout bas.',
          },
        ],
      },
      {
        id: 'ch62-ex4',
        type: 'choice',
        title: 'Comprendre la nuance du verbe de parole',
        instruction: 'Indique ce que révèle le verbe entre guillemets.',
        items: [
          {
            prompt: '« "Je suis désolé pour ma blague", "avoue" Lucas. »',
            options: [
              'Lucas reconnaît sa faute sincèrement',
              'Lucas pose une question',
              'Lucas rit encore',
            ],
            correctIndex: 0,
            explanation: '« avouer » signifie reconnaître une vérité ou une erreur.',
          },
          {
            prompt: '« "Explique-moi ce qui s’est passé", "demande" l’infirmière. »',
            options: ['Elle crie', 'Elle questionne calmement', 'Elle refuse d’écouter'],
            correctIndex: 1,
            explanation: '« demander » introduit une question.',
          },
          {
            prompt: '« "Tu n’es plus seul maintenant", "affirme" son ami. »',
            options: [
              'Il parle avec assurance et conviction',
              'Il hésite',
              'Il ment',
            ],
            correctIndex: 0,
            explanation: '« affirmer » signifie déclarer avec certitude.',
          },
        ],
      },
      {
        id: 'ch62-ex5',
        type: 'word-click',
        title: 'Repérer les synonymes de « dire » dans le texte',
        instruction: 'Clique sur le verbe synonyme de « dire » dans chaque phrase.',
        items: [
          {
            sentence: 'L’élève raconte toute la scène à son père.',
            targetWords: ['raconte'],
            explanation: '« raconte » est un synonyme précis de « dit ».',
          },
          {
            sentence: 'La maîtresse explique les règles du respect.',
            targetWords: ['explique'],
            explanation: '« explique » précise que l’on dit pour faire comprendre.',
          },
          {
            sentence: 'Samy chuchote son secret à son meilleur ami.',
            targetWords: ['chuchote'],
            explanation: '« chuchote » précise que l’on dit à voix basse.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 63 : Construction de deux arbres-outils (Synonymes)
  // =========================================================================
  {
    id: 63,
    themeId: 'lexique',
    subsection: 'Les synonymes',
    title: 'Construction de deux arbres-outils (Synonymes)',
    pageRef: 158,
    summary: 'Construire deux arbres-outils de synonymes (les synonymes de « dire » et les synonymes d’« aider / bienveillant ») pour enrichir ses écrits.',
    badge: {
      id: 'badge-ch-63',
      name: 'Collectionneur de Nuances',
      motto: 'Mes deux arbres de synonymes évitent toutes les répétitions !',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Pour écrire sans répéter toujours les mêmes mots simples (« dire », « gentil », « aider »), on construit deux arbres-outils de synonymes classés par nuances !',
      rules: [
        {
          title: 'Arbre 1 : Les synonymes de « dire »',
          content:
            'Branche Voix douce (murmurer, chuchoter) · Branche Dialogue (demander, répondre, expliquer) · Branche Courage (affirmer, protester, prévenir).',
        },
        {
          title: 'Arbre 2 : Les synonymes de « gentil / aider »',
          content:
            'Branche Adjectifs de gentillesse (bienveillant, chaleureux, aimable, attentionné) · Branche Verbes d’aide (soutenir, secourir, épauler, accompagner).',
        },
      ],
      examples: [
        {
          sentence: 'Au lieu de « Mon ami gentil dit qu’il m’aide », écris : « Mon camarade attentionné affirme qu’il me soutient ! »',
          highlight: 'attentionné / affirme / soutient',
          note: 'Les arbres de synonymes transforment une phrase simple en une phrase magnifique !',
        },
      ],
      tip: 'Pense toujours à vérifier que le synonyme choisi dans l’arbre a exactement la même classe grammaticale que le mot remplacé !',
      civicNote:
        'Savoir nommer la solidarité avec plein de nuances (« épauler », « réconforter », « encourager ») donne mille idées pour agir !',
    },
    exercises: [
      {
        id: 'ch63-ex1',
        type: 'classify',
        title: 'Arbre de « dire » ou Arbre d’« aider » ?',
        instruction: 'Range chaque verbe synonyme dans le bon arbre-outil.',
        categories: ['Arbre des synonymes de « dire »', 'Arbre des synonymes d’« aider »'],
        items: [
          {
            text: 'épauler',
            categoryIndex: 1,
            explanation: '« épauler » signifie soutenir, aider quelqu’un.',
          },
          {
            text: 'murmurer',
            categoryIndex: 0,
            explanation: '« murmurer » signifie dire à voix basse.',
          },
          {
            text: 'répliquer',
            categoryIndex: 0,
            explanation: '« répliquer » signifie répondre vivement.',
          },
          {
            text: 'secourir',
            categoryIndex: 1,
            explanation: '« secourir » signifie venir en aide.',
          },
        ],
      },
      {
        id: 'ch63-ex2',
        type: 'fill-blank',
        title: 'Améliorer un texte grâce aux deux arbres',
        instruction: 'Remplace le mot trop simple entre parenthèses par un synonyme précis.',
        items: [
          {
            before: '(gentil) Merci pour ton message très ',
            after: ' !',
            answer: 'chaleureux',
            choices: ['chaleureux', 'froid', 'bref'],
            explanation: '« chaleureux » est un riche synonyme de « gentil ».',
          },
          {
            before: '(dire) La témoin ',
            after: ' toute la vérité au directeur.',
            answer: 'révèle',
            choices: ['révèle', 'cache', 'efface'],
            explanation: '« révéler » = dire quelque chose qui était caché.',
          },
          {
            before: '(aider) Toute la classe veut ',
            after: ' le nouvel élève.',
            answer: 'accompagner',
            choices: ['accompagner', 'oublier', 'ignorer'],
            explanation: '« accompagner » est un beau synonyme d’« aider ».',
          },
        ],
      },
      {
        id: 'ch63-ex3',
        type: 'match',
        title: 'Associer chaque mot simple à son synonyme d’arbre-outil',
        instruction: 'Relie chaque mot courant à un synonyme plus riche.',
        leftTitle: 'Mot courant',
        rightTitle: 'Synonyme précis',
        pairs: [
          {
            left: 'gentil',
            right: 'attentionné',
            explanation: 'Qui fait attention aux autres.',
          },
          {
            left: 'dire non',
            right: 'protester',
            explanation: 'Refuser fermement.',
          },
          {
            left: 'aider',
            right: 'soutenir',
            explanation: 'Apporter son appui moral ou concret.',
          },
        ],
      },
      {
        id: 'ch63-ex4',
        type: 'choice',
        title: 'Trouver la bonne branche de l’arbre',
        instruction: 'Identifie l’intrus qui ne peut pas aller sur cette branche de synonymes.',
        items: [
          {
            prompt: 'Branche « Synonymes de gentil » : aimable · bienveillant · cruel · chaleureux',
            options: ['aimable', 'cruel', 'chaleureux'],
            correctIndex: 1,
            explanation: '« cruel » est un contraire (antonyme), pas un synonyme !',
          },
          {
            prompt: 'Branche « Synonymes de dire à voix forte » : crier · s’écrier · chuchoter · exclamer',
            options: ['crier', 'chuchoter', 's’écrier'],
            correctIndex: 1,
            explanation: '« chuchoter » signifie parler très bas, pas à voix forte.',
          },
          {
            prompt: 'Branche « Synonymes d’ami » : camarade · copain · complice · ennemi',
            options: ['camarade', 'copain', 'ennemi'],
            correctIndex: 2,
            explanation: '« ennemi » est l’opposé d’« ami ».',
          },
        ],
      },
      {
        id: 'ch63-ex5',
        type: 'word-click',
        title: 'Repérer les synonymes enrichis dans le récit',
        instruction: 'Clique sur le synonyme riche (de dire ou d’aider/gentil) dans chaque phrase.',
        items: [
          {
            sentence: 'Clara épaule toujours les élèves timides.',
            targetWords: ['épaule'],
            explanation: '« épaule » est un synonyme riche d’« aide ».',
          },
          {
            sentence: 'Le médiateur interroge les deux enfants.',
            targetWords: ['interroge'],
            explanation: '« interroge » est un synonyme précis de « demande/dit ».',
          },
          {
            sentence: 'C’est une camarade très attentionnée.',
            targetWords: ['attentionnée'],
            explanation: '« attentionnée » est un synonyme riche de « gentille ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 64 : Les antonymes
  // =========================================================================
  {
    id: 64,
    themeId: 'lexique',
    subsection: 'Les antonymes',
    title: 'Les antonymes',
    pageRef: 160,
    summary: 'Reconnaître et former des antonymes (mots de sens contraire), soit avec un mot différent, soit grâce à un préfixe.',
    badge: {
      id: 'badge-ch-64',
      name: 'Champion des Contraires',
      motto: 'Je transforme chaque mot négatif en son antonyme bienveillant !',
      icon: 'sun',
    },
    lesson: {
      intro:
        'Les antonymes sont des mots de sens CONTRAIRE. Comme les synonymes, deux antonymes ont TOUJOURS la même classe grammaticale !',
      rules: [
        {
          title: 'Façon 1 : Deux mots complètement différents',
          content:
            'gentil ≠ méchant ; inclure ≠ exclure ; paix ≠ conflit ; ami ≠ ennemi ; parler ≠ se taire ; courage ≠ lâcheté.',
        },
        {
          title: 'Façon 2 : Ajouter un préfixe contraire',
          content:
            'juste ≠ injuste ; poli ≠ impoli ; respectueux ≠ irrespectueux ; heureux ≠ malheureux ; accord ≠ désaccord ; tolérable ≠ intolérable.',
        },
      ],
      examples: [
        {
          sentence: 'Nous préférons inclure plutôt qu’exclure, et la politesse plutôt que l’impolitesse.',
          highlight: 'inclure ≠ exclure / politesse ≠ impolitesse',
          note: 'Les deux procédés de formation des antonymes dans une même phrase !',
        },
      ],
      tip: 'Un même mot peut avoir plusieurs antonymes selon le contexte : un « ami fidèle » ≠ « infidèle », mais une « parole douce » ≠ « dure / brutale » !',
      civicNote:
        'Opposer « respect » à « moquerie » et « entraide » à « isolement » aide à voir clairement quel comportement choisir.',
    },
    exercises: [
      {
        id: 'ch64-ex1',
        type: 'match',
        title: 'Relier les paires d’antonymes',
        instruction: 'Associe chaque mot à son contraire exact.',
        leftTitle: 'Mot',
        rightTitle: 'Antonyme (contraire)',
        pairs: [
          {
            left: 'exclure (v.)',
            right: 'inclure (v.)',
            explanation: 'Inclure, c’est faire entrer dans le groupe.',
          },
          {
            left: 'la violence (n.)',
            right: 'la douceur (n.)',
            explanation: 'Deux noms de sens opposé.',
          },
          {
            left: 'triste (adj.)',
            right: 'joyeux (adj.)',
            explanation: 'Deux adjectifs de sens opposé.',
          },
          {
            left: 'toujours (adv.)',
            right: 'jamais (adv.)',
            explanation: 'Deux adverbes contraires.',
          },
        ],
      },
      {
        id: 'ch64-ex2',
        type: 'classify',
        title: 'Mot différent ou préfixe contraire ?',
        instruction: 'Comment est formé chaque couple d’antonymes ?',
        categories: ['Mots différents', 'Avec un préfixe (in-, im-, mal-, dés-)'],
        items: [
          {
            text: 'poli ≠ impoli',
            categoryIndex: 1,
            explanation: 'Formé avec le préfixe « im- ».',
          },
          {
            text: 'aimer ≠ détester',
            categoryIndex: 0,
            explanation: 'Deux radicaux différents.',
          },
          {
            text: 'heureux ≠ malheureux',
            categoryIndex: 1,
            explanation: 'Formé avec le préfixe « mal- ».',
          },
          {
            text: 'parler ≠ se taire',
            categoryIndex: 0,
            explanation: 'Deux verbes différents.',
          },
        ],
      },
      {
        id: 'ch64-ex3',
        type: 'fill-blank',
        title: 'Remplacer par l’antonyme positif',
        instruction: 'Trouve l’antonyme qui transforme la phrase en un message bienveillant !',
        items: [
          {
            before: '(contraire de « méchant ») Il a eu un geste très ',
            after: ' envers son voisin.',
            answer: 'gentil',
            choices: ['gentil', 'méchamment', 'triste'],
            explanation: 'L’antonyme adjectif de « méchant » est « gentil ».',
          },
          {
            before: '(contraire d’« injuste ») La décision du conseil de classe est ',
            after: '.',
            answer: 'juste',
            choices: ['juste', 'justice', 'injustement'],
            explanation: 'En enlevant le préfixe « in- », on retrouve « juste ».',
          },
          {
            before: '(contraire d’« exclure ») Nous choisissons d’',
            after: ' tout le monde dans le jeu.',
            answer: 'inclure',
            choices: ['inclure', 'inclusion', 'oublier'],
            explanation: 'L’antonyme verbe d’« exclure » est « inclure ».',
          },
        ],
      },
      {
        id: 'ch64-ex4',
        type: 'choice',
        title: 'Choisir l’antonyme de même classe grammaticale',
        instruction: 'Attention à respecter la classe grammaticale (nom, verbe, adjectif) !',
        items: [
          {
            prompt: 'Quel est l’antonyme du nom « la solitude » ?',
            options: ['entouré', 'la compagnie', 'rassembler'],
            correctIndex: 1,
            explanation: '« la compagnie » est un nom (comme « la solitude »).',
          },
          {
            prompt: 'Quel est l’antonyme de l’adjectif « loyal » ?',
            options: ['déloyal', 'trahir', 'mensonge'],
            correctIndex: 0,
            explanation: '« déloyal » est un adjectif formé avec le préfixe « dé- ».',
          },
          {
            prompt: 'Quel est l’antonyme du verbe « décourager » ?',
            options: ['courage', 'encourager', 'courageux'],
            correctIndex: 1,
            explanation: '« encourager » est le verbe contraire de « décourager ».',
          },
        ],
      },
      {
        id: 'ch64-ex5',
        type: 'word-click',
        title: 'Repérer la paire d’antonymes dans la phrase',
        instruction: 'Clique sur les DEUX mots de sens contraire dans chaque phrase.',
        items: [
          {
            sentence: 'Ici, la paix remplace la guerre.',
            targetWords: ['paix', 'guerre'],
            explanation: '« paix » et « guerre » sont deux antonymes.',
          },
          {
            sentence: 'Dire la vérité vaut mieux que le mensonge.',
            targetWords: ['vérité', 'mensonge'],
            explanation: '« vérité » et « mensonge » sont deux antonymes.',
          },
          {
            sentence: 'Il faut encourager un ami, jamais le décourager.',
            targetWords: ['encourager', 'décourager'],
            explanation: '« encourager » et « décourager » sont deux verbes contraires.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 65 : Construction de deux arbres-outils (Antonymes)
  // =========================================================================
  {
    id: 65,
    themeId: 'lexique',
    subsection: 'Les antonymes',
    title: 'Construction de deux arbres-outils (Antonymes)',
    pageRef: 162,
    summary: 'Construire deux arbres-outils d’antonymes : l’arbre des antonymes par mots différents et l’arbre des antonymes formés par préfixe.',
    badge: {
      id: 'badge-ch-65',
      name: 'Équilibriste des Contraires',
      motto: 'Je maîtrise les deux familles d’antonymes dans mes arbres-outils.',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Pour retenir facilement les contraires, nous organisons DEUX arbres-outils : celui des antonymes qui changent complètement de mot, et celui des antonymes fabriqués avec un préfixe !',
      rules: [
        {
          title: 'Arbre 1 : Antonymes par changement de mot',
          content:
            'Branche Noms (ami ≠ ennemi, paix ≠ dispute) · Branche Verbes (inclure ≠ exclure, défendre ≠ attaquer) · Branche Adjectifs (doux ≠ brutal, calme ≠ agité).',
        },
        {
          title: 'Arbre 2 : Antonymes par préfixe (in-/im-/ir-/dé-/mal-)',
          content:
            'juste ≠ injuste · poli ≠ impoli · respectueux ≠ irrespectueux · accord ≠ désaccord · honnête ≠ malhonnête.',
        },
      ],
      examples: [
        {
          sentence: 'Arbre 1 : « défendre ≠ attaquer » · Arbre 2 : « tolérable ≠ intolérable ».',
          highlight: 'Changement de mot / Préfixe',
          note: 'Les deux arbres réunis permettent de trouver presque tous les contraires !',
        },
      ],
      tip: 'Attention : on ne peut pas mettre « in- » devant tous les mots ! On ne dit pas « ingentil », on utilise l’Arbre 1 → « méchant » !',
      civicNote:
        'Comparer un comportement positif à son antonyme aide toute la classe à rédiger une charte très claire (« On écoute / On ne se moque pas »).',
    },
    exercises: [
      {
        id: 'ch65-ex1',
        type: 'classify',
        title: 'Classer dans le bon arbre d’antonymes',
        instruction: 'Dans quel arbre-outil range-t-on chaque paire de contraires ?',
        categories: ['Arbre 1 : Mots différents', 'Arbre 2 : Préfixe contraire'],
        items: [
          {
            text: 'calme ≠ bruyant',
            categoryIndex: 0,
            explanation: 'Deux mots totalement différents → Arbre 1.',
          },
          {
            text: 'acceptable ≠ inacceptable',
            categoryIndex: 1,
            explanation: 'Préfixe « in- » → Arbre 2.',
          },
          {
            text: 'défendre ≠ attaquer',
            categoryIndex: 0,
            explanation: 'Deux verbes différents → Arbre 1.',
          },
          {
            text: 'obéir ≠ désobéir',
            categoryIndex: 1,
            explanation: 'Préfixe « dés- » → Arbre 2.',
          },
        ],
      },
      {
        id: 'ch65-ex2',
        type: 'fill-blank',
        title: 'Choisir le vrai antonyme (sans inventer de faux préfixes !)',
        instruction: 'Complète avec le véritable contraire français.',
        items: [
          {
            before: 'Contraire de « généreux » : ',
            after: '',
            answer: 'égoïste',
            choices: ['ingénéreux', 'égoïste', 'malgénéreux'],
            explanation: 'On utilise l’Arbre 1 : le contraire de « généreux » est « égoïste ».',
          },
          {
            before: 'Contraire de « patient » : ',
            after: '',
            answer: 'impatient',
            choices: ['impatient', 'inpatient', 'malpatient'],
            explanation: 'Arbre 2 : devant « p », on écrit « im- » → « impatient ».',
          },
          {
            before: 'Contraire de « courageux » : ',
            after: '',
            answer: 'peureux',
            choices: ['incourageux', 'peureux', 'malcourageux'],
            explanation: 'Arbre 1 : le contraire est « peureux » ou « lâche ».',
          },
        ],
      },
      {
        id: 'ch65-ex3',
        type: 'match',
        title: 'Relier les feuilles des deux arbres',
        instruction: 'Associe chaque mot positif à son antonyme exact.',
        leftTitle: 'Mot positif',
        rightTitle: 'Antonyme',
        pairs: [
          {
            left: 'un accord',
            right: 'un désaccord',
            explanation: 'Arbre 2 (préfixe dés-).',
          },
          {
            left: 'la bienveillance',
            right: 'la malveillance',
            explanation: 'Préfixe bien- ≠ mal-.',
          },
          {
            left: 'rassembler',
            right: 'diviser',
            explanation: 'Arbre 1 (mots différents).',
          },
        ],
      },
      {
        id: 'ch65-ex4',
        type: 'choice',
        title: 'Vérifier la validité d’un antonyme',
        instruction: 'Choisis la paire d’antonymes qui est 100 % exacte.',
        items: [
          {
            prompt: 'Quelle paire oppose deux verbes ?',
            options: ['aider ≠ nuire', 'aider ≠ méchant', 'aide ≠ nuire'],
            correctIndex: 0,
            explanation: '« aider » et « nuire » sont tous deux des verbes.',
          },
          {
            prompt: 'Quelle paire utilise un préfixe correct ?',
            options: ['légal ≠ inlégal', 'légal ≠ illégal', 'légal ≠ imlégal'],
            correctIndex: 1,
            explanation: 'Devant « l », « in- » devient « il- » → « illégal » (le harcèlement est illégal).',
          },
          {
            prompt: 'Quelle paire oppose deux noms ?',
            options: ['respect ≠ mépris', 'respect ≠ mépriser', 'respectueux ≠ mépris'],
            correctIndex: 0,
            explanation: '« respect » et « mépris » sont deux noms communs contraires.',
          },
        ],
      },
      {
        id: 'ch65-ex5',
        type: 'word-click',
        title: 'Repérer l’antonyme formé par préfixe',
        instruction: 'Clique sur le mot négatif formé avec un préfixe contraire dans chaque phrase.',
        items: [
          {
            sentence: 'Le cyberharcèlement est totalement illégal.',
            targetWords: ['illégal'],
            explanation: '« illégal » = préfixe « il- » + « légal ».',
          },
          {
            sentence: 'Nous réglons chaque désaccord par le dialogue.',
            targetWords: ['désaccord'],
            explanation: '« désaccord » = préfixe « dés- » + « accord ».',
          },
          {
            sentence: 'La malveillance n’a pas sa place dans cette école.',
            targetWords: ['malveillance'],
            explanation: '« malveillance » est l’antonyme de « bienveillance ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 66 : Les homonymes lexicaux
  // =========================================================================
  {
    id: 66,
    themeId: 'lexique',
    subsection: 'Les homonymes lexicaux',
    title: 'Les homonymes lexicaux',
    pageRef: 164,
    summary: 'Distinguer des mots qui se prononcent pareil mais ont un sens (et souvent une orthographe) différents : cour/cours/court, voix/voie, pair/père, saut/seau, mur/mûr...',
    badge: {
      id: 'badge-ch-66',
      name: 'Détective des Homonymes',
      motto: 'Je ne confonds jamais cour et cours, ni voix et voie !',
      icon: 'compass',
    },
    lesson: {
      intro:
        'Les homonymes lexicaux sont des mots qui se prononcent EXACTEMENT de la même façon, mais qui n’ont PAS le même sens et s’écrivent souvent différemment !',
      rules: [
        {
          title: 'Quelques grands homonymes de la vie scolaire',
          content:
            'la cour (de récréation) / le cours (la leçon) / court (petit, ou le verbe courir). la voix (pour parler) / la voie (le chemin) / il voit (verbe voir). le banc (pour s’asseoir) / le ban (peu usité).',
        },
        {
          title: 'D’autres homonymes très fréquents',
          content:
            'un pair (un égal, un camarade) / un père (un papa) / une paire (deux objets ensemble). la peine (tristesse) / le peigne (pas homonyme) ; la paix (calme) / il paie (verbe payer). le compte (calcul) / le conte (histoire).',
        },
      ],
      examples: [
        {
          sentence: 'Dans la cour, après le cours, une voix douce montre la voie du respect.',
          highlight: 'cour / cours / voix / voie',
          note: 'Le sens de la phrase et le genre (le/la) indiquent immédiatement la bonne orthographe !',
        },
      ],
      tip: 'Pense à la famille de mots pour vérifier l’orthographe d’un homonyme : « voix » → « vocal » ; « paix » → « paisible » ; « cour » (sans s) → la récréation !',
      civicNote:
        'Un « élève ambassadeur » agit auprès de ses « pairs » (ses camarades du même âge) et donne de la « voix » pour la « paix » dans la « cour » !',
    },
    exercises: [
      {
        id: 'ch66-ex1',
        type: 'fill-blank',
        title: 'Choisir le bon homonyme selon le sens',
        instruction: 'Complète chaque phrase avec le bon homonyme lexical.',
        items: [
          {
            before: 'Les enfants jouent ensemble dans la ',
            after: ' de récréation.',
            answer: 'cour',
            choices: ['cour', 'cours', 'court'],
            explanation: 'L’espace de récréation s’écrit « la cour » (sans -s ni -t).',
          },
          {
            before: 'Elle élève la ',
            after: ' pour défendre son camarade.',
            answer: 'voix',
            choices: ['voix', 'voie', 'voit'],
            explanation: 'La parole, le son produit quand on parle → « la voix » (avec -x).',
          },
          {
            before: 'Le dialogue ramène la ',
            after: ' dans la classe.',
            answer: 'paix',
            choices: ['paix', 'paie', 'pays'],
            explanation: 'Le calme sans conflit → « la paix ».',
          },
        ],
      },
      {
        id: 'ch66-ex2',
        type: 'match',
        title: 'Relier chaque homonyme à sa définition',
        instruction: 'Associe chaque mot à son sens exact.',
        leftTitle: 'Homonyme',
        rightTitle: 'Définition',
        pairs: [
          {
            left: 'un pair',
            right: 'un camarade du même âge / un égal',
            explanation: 'La médiation par les pairs = entre élèves !',
          },
          {
            left: 'un père',
            right: 'un papa',
            explanation: 'Membre de la famille.',
          },
          {
            left: 'une paire',
            right: 'un ensemble de deux objets identiques',
            explanation: 'Ex : une paire de chaussures.',
          },
        ],
      },
      {
        id: 'ch66-ex3',
        type: 'choice',
        title: 'Ne pas tomber dans le piège des homonymes',
        instruction: 'Choisis l’homonyme qui donne le bon sens à la phrase.',
        items: [
          {
            prompt: '« Après le ___ de français, nous faisons un jeu coopératif. »',
            options: ['cour', 'cours', 'court'],
            correctIndex: 1,
            explanation: 'La leçon de français → « le cours » (avec -s).',
          },
          {
            prompt: '« L’amitié est la meilleure ___ pour vivre heureux à l’école. »',
            options: ['voix', 'voie', 'voit'],
            correctIndex: 1,
            explanation: 'Le chemin, la direction → « la voie ».',
          },
          {
            prompt: '« Nous lisons un ___ illustré sur la tolérance. »',
            options: ['compte', 'conte', 'comte'],
            correctIndex: 1,
            explanation: 'Une histoire imaginaire → « un conte ».',
          },
        ],
      },
      {
        id: 'ch66-ex4',
        type: 'classify',
        title: 'Trier les homonymes de [kuR] et [vwa]',
        instruction: 'Classe chaque expression selon le sens de l’homonyme utilisé.',
        categories: ['Sens de la parole / leçon (voix, cours)', 'Sens de l’espace / chemin (cour, voie)'],
        items: [
          {
            text: 'la cour de l’école',
            categoryIndex: 1,
            explanation: 'Un lieu / espace.',
          },
          {
            text: 'un cours de grammaire',
            categoryIndex: 0,
            explanation: 'Une leçon enseignée.',
          },
          {
            text: 'une voix rassurante',
            categoryIndex: 0,
            explanation: 'Le son de la parole.',
          },
          {
            text: 'la bonne voie',
            categoryIndex: 1,
            explanation: 'Le bon chemin.',
          },
        ],
      },
      {
        id: 'ch66-ex5',
        type: 'word-click',
        title: 'Repérer l’homonyme bien employé',
        instruction: 'Clique sur l’homonyme lexical (cour/cours/voix/voie/paix/compte) dans chaque phrase.',
        items: [
          {
            sentence: 'Chaque élève compte dans notre école.',
            targetWords: ['compte'],
            explanation: 'Ici « compte » vient du verbe compter (avoir de l’importance).',
          },
          {
            sentence: 'Sur le mur, nos affiches parlent de paix.',
            targetWords: ['paix'],
            explanation: '« paix » est l’homonyme de « paie ».',
          },
          {
            sentence: 'Léo écoute les conseils de son père.',
            targetWords: ['père'],
            explanation: '« père » est l’homonyme de « pair » et « paire ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 67 : Construction de deux arbres-outils (Homonymes lexicaux)
  // =========================================================================
  {
    id: 67,
    themeId: 'lexique',
    subsection: 'Les homonymes lexicaux',
    title: 'Construction de deux arbres-outils (Homonymes lexicaux)',
    pageRef: 166,
    summary: 'Construire deux arbres-outils d’homonymes (homonymes qui s’écrivent différemment et homonymes qui s’écrivent pareil) avec leurs indices pour les retenir.',
    badge: {
      id: 'badge-ch-67',
      name: 'Gardien des Homonymes',
      motto: 'Mes arbres-outils m’empêchent de confondre les mots qui se ressemblent !',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Pour ne plus jamais hésiter entre deux homonymes, construisons deux arbres-outils : les homonymes à orthographes différentes (homophones) et les homonymes à orthographe identique (homographes) !',
      rules: [
        {
          title: 'Arbre 1 : Même son, orthographes différentes',
          content:
            'cour / cours / court · voix / voie · pair / père / paire · paix / paie · conte / compte · chant / champ.',
        },
        {
          title: 'Arbre 2 : Même son ET même orthographe (sens différents !)',
          content:
            'un avocat (le fruit / la personne qui défend) · un tour (un jeu / une grande tour) · la glace (miroir / dessert / eau gelée) · un mousse / la mousse.',
        },
      ],
      examples: [
        {
          sentence: 'L’avocat (personne qui défend un droit) ≠ l’avocat (fruit) ; la cour (récréation) ≠ le cours (leçon).',
          highlight: 'Même orthographe / Orthographe différente',
          note: 'Le déterminant ou un petit dessin dans ton arbre-outil fixe immédiatement le bon sens !',
        },
      ],
      tip: 'Astuce visuelle : dans « la cour » (sans s), il y a de la place pour jouer ; dans « le cours » (avec s), le « s » rappelle « scolaire » !',
      civicNote:
        'Savoir distinguer le vrai du faux sur un mot, c’est comme vérifier une information avant de croire une rumeur !',
    },
    exercises: [
      {
        id: 'ch67-ex1',
        type: 'classify',
        title: 'Orthographe différente ou orthographe identique ?',
        instruction: 'Classe chaque paire d’homonymes dans le bon arbre-outil.',
        categories: ['Arbre 1 : Orthographes différentes', 'Arbre 2 : Même orthographe'],
        items: [
          {
            text: 'la voix / la voie',
            categoryIndex: 0,
            explanation: 'Se prononcent pareil mais s’écrivent différemment.',
          },
          {
            text: 'un avocat (défenseur) / un avocat (fruit)',
            categoryIndex: 1,
            explanation: 'Exactement la même orthographe mais deux sens différents.',
          },
          {
            text: 'le chant / le champ',
            categoryIndex: 0,
            explanation: 'Orthographes différentes (-t vs -p).',
          },
          {
            text: 'un livre (à lire) / une livre (poids)',
            categoryIndex: 1,
            explanation: 'Même orthographe (le genre seul change) !',
          },
        ],
      },
      {
        id: 'ch67-ex2',
        type: 'fill-blank',
        title: 'Choisir la bonne feuille d’homonyme',
        instruction: 'Complète chaque phrase en évitant le piège.',
        items: [
          {
            before: 'La classe répète un ',
            after: ' sur la fraternité.',
            answer: 'chant',
            choices: ['chant', 'champ'],
            explanation: 'Une chanson → « un chant » (famille de chanter).',
          },
          {
            before: 'Nous avons travaillé le ',
            after: ' lexical du respect.',
            answer: 'champ',
            choices: ['chant', 'champ'],
            explanation: 'Le « champ lexical » s’écrit avec un -p (comme un terrain de mots).',
          },
          {
            before: 'Un élève médiateur aide ses ',
            after: ' à retrouver la paix.',
            answer: 'pairs',
            choices: ['pairs', 'pères', 'paires'],
            explanation: 'Ses camarades du même âge → « ses pairs ».',
          },
        ],
      },
      {
        id: 'ch67-ex3',
        type: 'match',
        title: 'Associer l’astuce mémo au bon homonyme',
        instruction: 'Relie chaque astuce de l’arbre-outil au mot qu’elle aide à retenir.',
        leftTitle: 'Astuce mémo',
        rightTitle: 'Homonyme',
        pairs: [
          {
            left: 'On peut penser à « vocal »',
            right: 'la voix',
            explanation: 'Pour parler et défendre ses idées.',
          },
          {
            left: 'On peut penser à « chanter »',
            right: 'un chant',
            explanation: 'Le -t final vient de « chanter ».',
          },
          {
            left: 'On peut penser à « raconter »',
            right: 'un conte',
            explanation: 'Une histoire qu’on raconte.',
          },
        ],
      },
      {
        id: 'ch67-ex4',
        type: 'choice',
        title: 'Quel sens de l’homographe est utilisé ?',
        instruction: 'Identifie le sens du mot entre guillemets (Arbre 2).',
        items: [
          {
            prompt: '« Au conseil de classe, chacun parle à son "tour". »',
            options: ['Ordre de passage dans une activité', 'Très haut bâtiment'],
            correctIndex: 0,
            explanation: 'Respecter son tour de parole permet à tous d’être écoutés.',
          },
          {
            prompt: '« Maya joue l’"avocat" de son ami pour le défendre. »',
            options: ['Personne qui défend quelqu’un', 'Fruit vert'],
            correctIndex: 0,
            explanation: 'Défendre un camarade, c’est être son avocat !',
          },
          {
            prompt: '« Il faut briser la "glace" pour accueillir le nouvel élève. »',
            options: ['L’expression signifie vaincre la timidité', 'Casser un glaçon'],
            correctIndex: 0,
            explanation: '« Briser la glace » signifie créer un premier contact chaleureux.',
          },
        ],
      },
      {
        id: 'ch67-ex5',
        type: 'word-click',
        title: 'Repérer les deux homonymes dans la phrase',
        instruction: 'Clique sur les DEUX mots homonymes (même son) présents dans chaque phrase.',
        items: [
          {
            sentence: 'Après le cours, nous sortons dans la cour.',
            targetWords: ['cours', 'cour'],
            explanation: '« cours » (la leçon) et « cour » (de récréation).',
          },
          {
            sentence: 'Sa voix calme nous guide sur la bonne voie.',
            targetWords: ['voix', 'voie'],
            explanation: '« voix » (la parole) et « voie » (le chemin).',
          },
          {
            sentence: 'Ce conte nous rappelle que chaque ami compte.',
            targetWords: ['conte', 'compte'],
            explanation: '« conte » (l’histoire) et « compte » (a de la valeur).',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 68 : « La forêt de mots » : construction d'un outil récapitulatif
  // =========================================================================
  {
    id: 68,
    themeId: 'lexique',
    subsection: 'Récapitulatif',
    title: '« La forêt de mots » : construction d’un outil récapitulatif',
    pageRef: 168,
    summary: 'Réunir tous les outils du lexique (familles de mots, préfixes/suffixes, champs lexicaux, synonymes, antonymes, homonymes) dans une grande « forêt de mots » !',
    badge: {
      id: 'badge-ch-68',
      name: 'Gardien de la Forêt de Mots',
      motto: 'Je maîtrise toute la forêt du lexique pour faire grandir le respect !',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Bravo, te voilà au dernier chapitre de Lexique ! Tous tes arbres-outils réunis forment maintenant une grande « Forêt de mots » que tu peux explorer pour lire, écrire et dialoguer avec aisance.',
      rules: [
        {
          title: 'Les 6 grands arbres de ta forêt de mots',
          content:
            '1. Familles de mots (même radical) · 2. Préfixes & Suffixes (dérivation) · 3. Dictionnaire (ordre alphabétique & sens) · 4. Champs lexicaux (même thème) · 5. Synonymes (même sens) · 6. Antonymes (sens contraire) & Homonymes (même son).',
        },
        {
          title: 'Choisir le bon arbre selon son besoin',
          content:
            'Pour éviter une répétition → Synonymes. Pour exprimer l’opposé → Antonymes. Pour décrire une scène ou une émotion → Champ lexical. Pour deviner un mot inconnu → Famille, Préfixe, Suffixe ou Dictionnaire !',
        },
      ],
      examples: [
        {
          sentence: 'Mot « respect » → Famille : respecter · Préfixe : irrespect · Synonyme : considération · Antonyme : mépris · Champ lexical : tolérance, écoute, amitié !',
          highlight: 'Toute la forêt autour d’un mot',
          note: 'Un seul mot peut relier tous les arbres de ta forêt lexicale !',
        },
      ],
      tip: 'Ta forêt de mots continue de grandir toute ta vie : chaque livre lu et chaque discussion bienveillante y plante de nouvelles feuilles !',
      civicNote:
        'Grâce à tous ces mots appris en CM1, tu possèdes le plus beau des pouvoirs : t’exprimer avec clarté, défendre tes camarades et bâtir une école sans harcèlement.',
    },
    exercises: [
      {
        id: 'ch68-ex1',
        type: 'match',
        title: 'Explorer les 4 arbres autour du mot « ami »',
        instruction: 'Relie chaque notion de lexique à l’exemple correspondant autour du mot « ami ».',
        leftTitle: 'Arbre de la forêt',
        rightTitle: 'Exemple',
        pairs: [
          {
            left: 'Famille de mots',
            right: 'amitié · amical · amicalement',
            explanation: 'Même radical « ami- ».',
          },
          {
            left: 'Synonyme',
            right: 'camarade / copain',
            explanation: 'Sens très proche.',
          },
          {
            left: 'Antonyme',
            right: 'ennemi',
            explanation: 'Sens contraire.',
          },
          {
            left: 'Champ lexical',
            right: 'partager · sourire · confiance · entraide',
            explanation: 'Mots du même thème aux radicaux différents.',
          },
        ],
      },
      {
        id: 'ch68-ex2',
        type: 'classify',
        title: 'Reconnaître le lien entre deux mots',
        instruction: 'Indique quel lien unit chaque paire de mots dans notre forêt.',
        categories: ['Synonymes (même sens)', 'Antonymes (contraires)', 'Homonymes (même son)'],
        items: [
          {
            text: 'consoler / réconforter',
            categoryIndex: 0,
            explanation: 'Deux verbes de même sens → synonymes.',
          },
          {
            text: 'inclure / exclure',
            categoryIndex: 1,
            explanation: 'Deux verbes opposés → antonymes.',
          },
          {
            text: 'la voix / la voie',
            categoryIndex: 2,
            explanation: 'Même prononciation, sens différents → homonymes.',
          },
          {
            text: 'paix / conflit',
            categoryIndex: 1,
            explanation: 'Deux noms de sens contraire → antonymes.',
          },
        ],
      },
      {
        id: 'ch68-ex3',
        type: 'choice',
        title: 'Quel arbre-outil choisir pour réussir ?',
        instruction: 'Dans chaque situation, choisis le bon outil de ta forêt de mots.',
        items: [
          {
            prompt: 'Tu as écrit 3 fois le verbe « dire » dans ton histoire sur la cour :',
            options: ['L’arbre des synonymes de dire', 'L’arbre des homonymes', 'L’arbre des antonymes'],
            correctIndex: 0,
            explanation: 'Les synonymes de « dire » (murmurer, protester, demander...) suppriment les répétitions.',
          },
          {
            prompt: 'Tu hésites entre écrire « la cour » ou « le cours » :',
            options: ['L’arbre des homonymes lexicaux', 'L’arbre des préfixes', 'L’arbre du champ lexical de la peur'],
            correctIndex: 0,
            explanation: '« cour » et « cours » sont des homonymes lexicaux.',
          },
          {
            prompt: 'Tu veux décrire ce que ressent un élève avant qu’un ami ne le rassure :',
            options: [
              'Les arbres des champs lexicaux (peur et confiance)',
              'Les abréviations du dictionnaire',
              'Les homonymes',
            ],
            correctIndex: 0,
            explanation: 'Les champs lexicaux donnent des mots précis pour exprimer les émotions.',
          },
        ],
      },
      {
        id: 'ch68-ex4',
        type: 'fill-blank',
        title: 'Grand bilan de la forêt de mots',
        instruction: 'Complète chaque phrase en appliquant la notion entre parenthèses.',
        items: [
          {
            before: '(Préfixe contraire) Le harcèlement est totalement ',
            after: ' (tolérable).',
            answer: 'intolérable',
            choices: ['intolérable', 'tolérable', 'tolérance'],
            explanation: 'Préfixe « in- » + « tolérable » → « intolérable ».',
          },
          {
            before: '(Homonyme exact) Chacun élève la ',
            after: ' pour défendre le respect.',
            answer: 'voix',
            choices: ['voix', 'voie', 'voit'],
            explanation: '« la voix » (la parole).',
          },
          {
            before: '(Synonyme d’aider) Les témoins décident de ',
            after: ' leur camarade.',
            answer: 'soutenir',
            choices: ['soutenir', 'ignorer', 'moquer'],
            explanation: '« soutenir » est un synonyme fort d’« aider ».',
          },
        ],
      },
      {
        id: 'ch68-ex5',
        type: 'word-click',
        title: 'Repérer les trésors de la forêt de mots',
        instruction: 'Clique sur le mot demandé dans chaque phrase du grand bilan.',
        items: [
          {
            sentence: 'L’entraide (préfixe entr-) rend notre classe plus forte.',
            targetWords: ['entraide'],
            explanation: '« entraide » est formé avec le préfixe « entr- ».',
          },
          {
            sentence: 'La bienveillance (suffixe -ance) protège tous les élèves.',
            targetWords: ['bienveillance'],
            explanation: '« bienveillance » porte le suffixe nominal -ance.',
          },
          {
            sentence: 'Dans la cour (homonyme de cours), personne ne reste seul.',
            targetWords: ['cour'],
            explanation: '« cour » est l’homonyme de « cours » et « court ».',
          },
        ],
      },
    ],
  },
];
