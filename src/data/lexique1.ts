import type { Chapter } from '../types/curriculum';

export const LEXIQUE_PART_1: Chapter[] = [
  // =========================================================================
  // CHAPITRE 49 : Donner son avis et développer ses compétences orales
  // =========================================================================
  {
    id: 49,
    themeId: 'lexique',
    subsection: 'Mieux s’exprimer',
    title: 'Donner son avis et développer ses compétences orales',
    pageRef: 128,
    summary: 'Exprimer son opinion avec respect, argumenter sans blesser et écouter le point de vue des autres.',
    badge: {
      id: 'badge-ch-49',
      name: 'Orateur Bienveillant',
      motto: 'Je donne mon avis avec respect et j’écoute celui des autres.',
      icon: 'message',
    },
    lesson: {
      intro:
        'Savoir donner son avis à l’oral, ce n’est pas crier plus fort que les autres : c’est exprimer clairement ce que l’on pense en expliquant pourquoi, tout en respectant la parole de chacun.',
      rules: [
        {
          title: 'Les formules pour introduire son avis',
          content:
            '« À mon avis... », « Je pense que... », « Selon moi... », « Je suis d’accord avec toi parce que... », « Je ne partage pas ton avis car... ».',
        },
        {
          title: 'Justifier son idée',
          content:
            'Un avis solide est toujours suivi d’un argument introduit par « parce que », « car » ou « puisque ».',
        },
        {
          title: 'Les règles d’or du débat respectueux',
          content:
            'On regarde son interlocuteur, on attend son tour de parole, on ne coupe pas la parole et on critique une idée — jamais la personne !',
        },
      ],
      examples: [
        {
          sentence: 'À mon avis, nous devons inviter le nouvel élève car personne n’aime rester seul.',
          highlight: 'À mon avis ... car',
          note: 'Une opinion polie suivie d’un argument clair et bienveillant !',
        },
      ],
      tip: 'Utilise le « Je » (« Je trouve que cette blague est blessante ») plutôt que le « Tu » accusateur : cela apaise immédiatement la discussion !',
      civicNote:
        'Dans un débat en classe sur le harcèlement, chaque élève a le droit de s’exprimer librement et en toute sécurité.',
    },
    exercises: [
      {
        id: 'ch49-ex1',
        type: 'classify',
        title: 'Expression respectueuse ou blessante ?',
        instruction: 'Classe chaque phrase prononcée pendant un débat de classe.',
        categories: ['Avis respectueux et argumenté', 'Parole qui coupe ou blesse'],
        items: [
          {
            text: 'Je ne suis pas d’accord avec ton idée parce que cela exclut les plus petits.',
            categoryIndex: 0,
            explanation: 'On discute de l’idée avec calme et argument : c’est respectueux.',
          },
          {
            text: 'C’est nul ce que tu dis, tais-toi !',
            categoryIndex: 1,
            explanation: 'C’est une parole méprisante qui empêche le dialogue.',
          },
          {
            text: 'Selon moi, le banc de l’amitié aiderait beaucoup les nouveaux élèves.',
            categoryIndex: 0,
            explanation: 'Avis personnel bien formulé avec « Selon moi ».',
          },
          {
            text: 'Tout le monde sait que tu ne comprends rien.',
            categoryIndex: 1,
            explanation: 'Attaquer la personne au lieu de discuter est une forme de moquerie.',
          },
        ],
      },
      {
        id: 'ch49-ex2',
        type: 'fill-blank',
        title: 'Compléter des phrases pour donner son avis',
        instruction: 'Choisis l’expression qui convient pour formuler un avis construit.',
        items: [
          {
            before: '',
            after: ', le silence face au harcèlement n’aide jamais la victime.',
            answer: 'À mon avis',
            choices: ['À mon avis', 'Tais-toi', 'N’importe quoi'],
            explanation: '« À mon avis » introduit poliment une opinion personnelle.',
          },
          {
            before: 'Je pense qu’il faut prévenir un adulte ',
            after: ' lui seul peut protéger durablement l’élève.',
            answer: 'parce que',
            choices: ['parce que', 'jamais', 'alors que non'],
            explanation: '« parce que » introduit l’argument qui justifie l’avis.',
          },
          {
            before: 'Je ',
            after: ' ton point de vue, mais je propose une autre règle pour le jeu.',
            answer: 'comprends',
            choices: ['comprends', 'moque', 'refuse tout'],
            explanation: '« Je comprends ton point de vue » montre qu’on a écouté l’autre.',
          },
        ],
      },
      {
        id: 'ch49-ex3',
        type: 'choice',
        title: 'Choisir la meilleure attitude à l’oral',
        instruction: 'Quelle attitude respecte les règles de la prise de parole en CM1 ?',
        items: [
          {
            prompt: 'Un camarade timide hésite en donnant son avis devant la classe :',
            options: [
              'On rigole tout bas pour le déstabiliser.',
              'On l’écoute calmement en lui laissant le temps de finir.',
              'On lui coupe la parole pour aller plus vite.',
            ],
            correctIndex: 1,
            explanation: 'Laisser le temps à chacun de s’exprimer crée un climat de confiance.',
          },
          {
            prompt: 'Quelle formule sert à nuancer ou exprimer un désaccord poli ?',
            options: [
              'Tu as complètement tort !',
              'Je vois ce que tu veux dire, mais je pense plutôt que...',
              'C’est ridicule !',
            ],
            correctIndex: 1,
            explanation: 'Cette formule montre qu’on respecte son camarade même avec un avis différent.',
          },
          {
            prompt: 'Pour convaincre ses camarades d’arrêter les surnoms méchants, il vaut mieux :',
            options: [
              'Donner des arguments clairs expliquant ce que ressent la victime.',
              'Inventer d’autres surnoms en retour.',
              'Ne rien dire du tout.',
            ],
            correctIndex: 0,
            explanation: 'Expliquer calmement les conséquences aide les autres à prendre conscience.',
          },
        ],
      },
      {
        id: 'ch49-ex4',
        type: 'word-click',
        title: 'Repérer les mots qui introduisent un avis ou un argument',
        instruction: 'Clique sur le mot ou l’expression qui marque l’opinion ou la justification.',
        items: [
          {
            sentence: 'Je pense que chacun mérite sa place.',
            targetWords: ['pense'],
            explanation: 'Le verbe « pense » introduit un avis personnel.',
          },
          {
            sentence: 'Nous devons intervenir car ces moqueries durent trop longtemps.',
            targetWords: ['car'],
            explanation: '« car » introduit l’argument.',
          },
          {
            sentence: 'J’estime que le respect concerne aussi Internet.',
            targetWords: ['estime'],
            explanation: '« estime » est un verbe précis pour exprimer son opinion.',
          },
        ],
      },
      {
        id: 'ch49-ex5',
        type: 'match',
        title: 'Associer chaque avis à son argument',
        instruction: 'Relie chaque opinion à l’argument logique qui la justifie.',
        leftTitle: 'Avis',
        rightTitle: 'Argument',
        pairs: [
          {
            left: 'À mon avis, il faut partager les jeux dans la cour',
            right: 'car cela permet à tout le monde de se faire des amis.',
            explanation: 'L’argument explique le bénéfice du partage.',
          },
          {
            left: 'Je trouve que diffuser une photo sans accord est grave',
            right: 'parce que cela porte atteinte à la vie privée de l’élève.',
            explanation: 'L’argument rappelle la règle de respect numérique.',
          },
          {
            left: 'Selon moi, prévenir la maîtresse n’est pas rapporter',
            right: 'puisque c’est protéger un camarade en difficulté.',
            explanation: 'L’argument distingue dénonciation malveillante et protection.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 50 : Construction d'un arbre-outil (Mieux s'exprimer)
  // =========================================================================
  {
    id: 50,
    themeId: 'lexique',
    subsection: 'Mieux s’exprimer',
    title: 'Construction d’un arbre-outil (Mieux s’exprimer)',
    pageRef: 130,
    summary: 'Construire un arbre-outil de mots et d’expressions classés par branches pour s’exprimer clairement à l’oral.',
    badge: {
      id: 'badge-ch-50',
      name: 'Jardinier de la Parole',
      motto: 'Je range mes expressions dans un arbre-outil pour mieux dialoguer.',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Un arbre-outil est un schéma vivant qui t’aide à retenir et organiser le vocabulaire : le tronc porte le grand thème, les branches portent les catégories et les feuilles portent les mots !',
      rules: [
        {
          title: 'Le tronc : le thème central',
          content: 'Ici, notre tronc s’intitule : « S’exprimer avec respect pour dialoguer ».',
        },
        {
          title: 'Les branches : les grandes fonctions de parole',
          content:
            'Branche 1 : Dire son accord (Je partage ton idée...). Branche 2 : Dire son désaccord avec calme (Je ne suis pas du même avis...). Branche 3 : Demander de l’aide ou apaiser (Peux-tu m’aider ? / Arrêtons et discutons).',
        },
      ],
      examples: [
        {
          sentence: 'Tronc : Dialoguer → Branche « Apaiser » → Feuilles : « Calmons-nous », « Écoutons-nous », « Trouvons un accord ».',
          highlight: 'Tronc → Branche → Feuilles',
          note: 'Classer les expressions par branches aide à trouver le bon mot au bon moment !',
        },
      ],
      tip: 'Plus les branches de ton arbre-outil sont claires, plus tu retrouves vite les bons mots quand tu prends la parole en classe !',
      civicNote:
        'Avoir en tête des phrases prêtes pour apaiser un conflit ou défendre un camarade aide à garder son sang-froid dans la cour.',
    },
    exercises: [
      {
        id: 'ch50-ex1',
        type: 'classify',
        title: 'Placer les feuilles sur les bonnes branches de l’arbre-outil',
        instruction: 'Classe chaque expression sur la bonne branche de l’arbre « Dialoguer ».',
        categories: ['Dire son accord', 'Dire son désaccord poliment', 'Demander de l’aide'],
        items: [
          {
            text: 'Je partage tout à fait ton point de vue.',
            categoryIndex: 0,
            explanation: 'C’est une expression pour montrer son accord.',
          },
          {
            text: 'J’ai besoin d’en parler avec vous, madame.',
            categoryIndex: 2,
            explanation: 'C’est une expression pour solliciter un adulte de confiance.',
          },
          {
            text: 'Je comprends ton idée, mais je vois les choses autrement.',
            categoryIndex: 1,
            explanation: 'C’est un désaccord formulé avec respect.',
          },
          {
            text: 'C’est une excellente proposition !',
            categoryIndex: 0,
            explanation: 'Exprime un accord enthousiaste.',
          },
        ],
      },
      {
        id: 'ch50-ex2',
        type: 'choice',
        title: 'Trouver le bon titre pour une branche',
        instruction: 'Quel titre convient à chaque ensemble de feuilles de notre arbre-outil ?',
        items: [
          {
            prompt: 'Feuilles : « Pourquoi penses-tu cela ? », « Peux-tu expliquer ? », « Comment te sens-tu ? »',
            options: ['Questionner pour comprendre', 'Couper la parole', 'Donner un ordre'],
            correctIndex: 0,
            explanation: 'Toutes ces feuilles servent à poser des questions bienveillantes.',
          },
          {
            prompt: 'Feuilles : « En premier lieu », « Ensuite », « Enfin »',
            options: ['Insulter', 'Organiser son discours', 'Hésiter'],
            correctIndex: 1,
            explanation: 'Ces connecteurs structurent clairement un exposé ou un témoignage.',
          },
          {
            prompt: 'Feuilles : « Stop, ça suffit ! », « Ce n’est pas drôle ! », « Laisse-le tranquille ! »',
            options: ['Dire non à une injustice', 'Féliciter quelqu’un', 'Se présenter'],
            correctIndex: 0,
            explanation: 'Ces formules fermes servent à poser une limite face aux moqueries.',
          },
        ],
      },
      {
        id: 'ch50-ex3',
        type: 'match',
        title: 'Relier chaque situation à la feuille de l’arbre-outil',
        instruction: 'Associe chaque situation vécue à l’école à la phrase-outil la plus utile.',
        leftTitle: 'Situation',
        rightTitle: 'Phrase-outil',
        pairs: [
          {
            left: 'Tu vois un camarade seul sur le banc',
            right: '« Veux-tu venir jouer avec notre groupe ? »',
            explanation: 'Branche : Inclure et accueillir.',
          },
          {
            left: 'Tu veux défendre un ami moqué',
            right: '« Arrêtez, ces paroles sont blessantes ! »',
            explanation: 'Branche : Poser une limite avec courage.',
          },
          {
            left: 'Tu as besoin du soutien d’un adulte',
            right: '« Pouvez-vous m’écouter ? Un élève a besoin d’aide. »',
            explanation: 'Branche : Alerter un adulte de confiance.',
          },
        ],
      },
      {
        id: 'ch50-ex4',
        type: 'fill-blank',
        title: 'Compléter les branches de l’arbre du débat',
        instruction: 'Complète chaque phrase-outil avec le mot qui convient.',
        items: [
          {
            before: 'Branche « Justifier » : Je propose cette règle ',
            after: ' elle protège tout le monde.',
            answer: 'car',
            choices: ['car', 'jamais', 'contre'],
            explanation: '« car » introduit la justification.',
          },
          {
            before: 'Branche « Réparer » : Je te demande ',
            after: ' pour ma remarque maladroite.',
            answer: 'pardon',
            choices: ['pardon', 'silence', 'colère'],
            explanation: 'Savoir s’excuser sincèrement répare la relation.',
          },
          {
            before: 'Branche « Encourager » : Bravo, tu as eu beaucoup de ',
            after: ' de parler !',
            answer: 'courage',
            choices: ['courage', 'peur', 'bruit'],
            explanation: 'Valoriser le courage aide les témoins et victimes.',
          },
        ],
      },
      {
        id: 'ch50-ex5',
        type: 'word-click',
        title: 'Repérer les mots-clés positifs de l’arbre-outil',
        instruction: 'Clique sur le mot-clé qui porte l’attitude positive dans chaque phrase-outil.',
        items: [
          {
            sentence: 'Je respecte ton opinion même si elle diffère.',
            targetWords: ['respecte'],
            explanation: '« respecte » est le verbe central du dialogue.',
          },
          {
            sentence: 'Trouvons une solution juste pour chacun.',
            targetWords: ['solution'],
            explanation: '« solution » oriente la discussion vers la paix.',
          },
          {
            sentence: 'Je remercie mes camarades pour leur écoute.',
            targetWords: ['écoute'],
            explanation: 'L’« écoute » est la base d’un échange réussi.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 51 : Les familles de mots
  // =========================================================================
  {
    id: 51,
    themeId: 'lexique',
    subsection: 'La dérivation',
    title: 'Les familles de mots',
    pageRef: 132,
    summary: 'Reconnaître des mots appartenant à une même famille grâce à leur radical commun et leur lien de sens.',
    badge: {
      id: 'badge-ch-51',
      name: 'Explorateur de Familles',
      motto: 'Je rassemble les mots d’une même famille autour de leur radical.',
      icon: 'users',
    },
    lesson: {
      intro:
        'Une famille de mots regroupe tous les mots construits à partir d’un même mot d’origine (le radical) et qui parlent d’une même idée.',
      rules: [
        {
          title: 'Deux conditions obligatoires',
          content:
            'Pour appartenir à la même famille, les mots doivent avoir : 1) Un radical commun (ex : ami, amitié, amical, amicalement) ET 2) Un lien de sens !',
        },
        {
          title: 'Attention aux faux amis !',
          content:
            '« cour » (de récréation) et « courage » se ressemblent au début, mais ils n’ont PAS le même sens ni la même origine : ils ne sont pas de la même famille !',
        },
      ],
      examples: [
        {
          sentence: 'Respect, respecter, respectueux, irrespect, respectueusement.',
          highlight: 'respect-',
          note: 'Tous ces mots partagent le radical « respect- » et l’idée de considération pour autrui.',
        },
        {
          sentence: 'Courage, courageux, encourager, décourager.',
          highlight: 'courag-',
          note: 'Une même famille peut contenir des noms, des adjectifs et des verbes !',
        },
      ],
      tip: 'Les familles de mots aident aussi en orthographe : « respect » prend un « t » final muet parce qu’on l’entend dans « respecter » !',
      civicNote:
        'Enrichir la famille de « respect », « aide » (aider, entraide) et « ami » (amitié, amical) donne plein de mots pour agir avec bienveillance.',
    },
    exercises: [
      {
        id: 'ch51-ex1',
        type: 'choice',
        title: 'Chasser l’intrus dans chaque famille de mots',
        instruction: 'Quel mot NE fait PAS partie de la même famille que les autres ?',
        items: [
          {
            prompt: 'Famille de « ami » : amitié · amical · amidon · amicalement',
            options: ['amitié', 'amidon', 'amicalement'],
            correctIndex: 1,
            explanation: '« amidon » (substance des plantes) n’a aucun lien de sens avec « ami » !',
          },
          {
            prompt: 'Famille de « courage » : courageux · encourager · courir · découragement',
            options: ['courageux', 'courir', 'encourager'],
            correctIndex: 1,
            explanation: '« courir » n’appartient pas à la famille de « courage ».',
          },
          {
            prompt: 'Famille de « calme » : calmer · calmement · calmar · accalmie',
            options: ['calmer', 'calmar', 'accalmie'],
            correctIndex: 1,
            explanation: '« calmar » est un animal marin : c’est un faux ami !',
          },
        ],
      },
      {
        id: 'ch51-ex2',
        type: 'classify',
        title: 'Classer les mots dans deux familles',
        instruction: 'Range chaque mot dans la famille de « respect » ou dans celle de « protéger ».',
        categories: ['Famille de respect', 'Famille de protéger'],
        items: [
          {
            text: 'protection',
            categoryIndex: 1,
            explanation: 'Vient du radical « protect- / protég- ».',
          },
          {
            text: 'respectueux',
            categoryIndex: 0,
            explanation: 'Formé sur le radical « respect- ».',
          },
          {
            text: 'protecteur',
            categoryIndex: 1,
            explanation: 'Appartient à la famille de « protéger ».',
          },
          {
            text: 'irrespectueux',
            categoryIndex: 0,
            explanation: 'Même avec un préfixe négatif, il appartient à la famille de « respect » !',
          },
        ],
      },
      {
        id: 'ch51-ex3',
        type: 'fill-blank',
        title: 'Compléter avec un mot de la même famille',
        instruction: 'Complète chaque phrase avec un mot de la famille demandée.',
        items: [
          {
            before: '(famille de « aider ») Dans cette classe, l’',
            after: ' entre camarades est exemplaire.',
            answer: 'entraide',
            choices: ['entraide', 'amitié', 'écoute'],
            explanation: '« entraide » (s’aider mutuellement) appartient à la famille de « aider ».',
          },
          {
            before: '(famille de « harceler ») Nous luttons tous contre le ',
            after: ' scolaire.',
            answer: 'harcèlement',
            choices: ['harcèlement', 'règlement', 'changement'],
            explanation: '« harcèlement » est le nom de la famille du verbe « harceler ».',
          },
          {
            before: '(famille de « confier ») Il faut parler à un adulte de ',
            after: '.',
            answer: 'confiance',
            choices: ['confiance', 'patience', 'prudence'],
            explanation: '« confiance » appartient à la famille de « confier ».',
          },
        ],
      },
      {
        id: 'ch51-ex4',
        type: 'word-click',
        title: 'Repérer deux mots de la même famille dans une phrase',
        instruction: 'Clique sur les DEUX mots de la même famille présents dans chaque phrase.',
        items: [
          {
            sentence: 'Une classe solidaire cultive la solidarité.',
            targetWords: ['solidaire', 'solidarité'],
            explanation: '« solidaire » et « solidarité » partagent le radical « solidair- / solidar- ».',
          },
          {
            sentence: 'La gentillesse d’un camarade gentil rassure.',
            targetWords: ['gentillesse', 'gentil'],
            explanation: '« gentillesse » et « gentil » appartiennent à la même famille.',
          },
          {
            sentence: 'Le médiateur organise une médiation apaisée.',
            targetWords: ['médiateur', 'médiation'],
            explanation: '« médiateur » et « médiation » partagent le radical « médiat- ».',
          },
        ],
      },
      {
        id: 'ch51-ex5',
        type: 'match',
        title: 'Relier le verbe au nom de sa famille',
        instruction: 'Associe chaque verbe au nom commun de la même famille.',
        leftTitle: 'Verbe',
        rightTitle: 'Nom de la même famille',
        pairs: [
          {
            left: 'se moquer',
            right: 'une moquerie',
            explanation: 'Radical « moqu- ».',
          },
          {
            left: 'témoigner',
            right: 'un témoignage',
            explanation: 'Radical « témoign- ».',
          },
          {
            left: 'accueillir',
            right: 'un accueil',
            explanation: 'Radical « accueil- ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 52 : Construction d'un arbre-outil (Familles de mots)
  // =========================================================================
  {
    id: 52,
    themeId: 'lexique',
    subsection: 'La dérivation',
    title: 'Construction d’un arbre-outil (Familles de mots)',
    pageRef: 134,
    summary: 'Organiser une famille de mots en arbre-outil : le radical dans le tronc et les classes grammaticales (noms, verbes, adjectifs, adverbes) sur les branches.',
    badge: {
      id: 'badge-ch-52',
      name: 'Architecte des Racines',
      motto: 'À partir d’une racine, je fais pousser noms, verbes, adjectifs et adverbes !',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Pour construire l’arbre-outil d’une famille de mots, on place le RADICAL dans le tronc, puis on crée quatre branches : les noms, les verbes, les adjectifs et les adverbes !',
      rules: [
        {
          title: 'Le tronc : le radical commun',
          content: 'Exemple : le radical « COURAG- » ou le radical « CALM- ».',
        },
        {
          title: 'Les 4 branches grammaticales',
          content:
            'Branche Noms (le courage, l’encouragement) · Branche Verbes (encourager, décourager) · Branche Adjectifs (courageux, courageuse) · Branche Adverbes (courageusement).',
        },
      ],
      examples: [
        {
          sentence: 'Tronc « CALM- » → Nom : le calme · Verbe : calmer · Adjectif : calme · Adverbe : calmement.',
          highlight: 'Nom / Verbe / Adjectif / Adverbe',
          note: 'Un même radical permet de s’exprimer de quatre manières différentes !',
        },
      ],
      tip: 'Si tu cherches un mot pour ta rédaction, regarde la branche dont tu as besoin : un verbe pour l’action, un adjectif pour décrire, un nom pour nommer !',
      civicNote:
        'Faire pousser l’arbre des familles « RESPECT », « COURAGE » et « PAIX » enrichit nos textes pour défendre le vivre-ensemble.',
    },
    exercises: [
      {
        id: 'ch52-ex1',
        type: 'classify',
        title: 'Placer les mots de la famille « respect » sur les bonnes branches',
        instruction: 'Range chaque mot de la famille « respect » sur la bonne branche grammaticale.',
        categories: ['Branche Noms', 'Branche Verbes', 'Branche Adjectifs'],
        items: [
          {
            text: 'respecter',
            categoryIndex: 1,
            explanation: '« respecter » est un verbe du 1er groupe.',
          },
          {
            text: 'respectueux',
            categoryIndex: 2,
            explanation: '« respectueux » est un adjectif qualificatif.',
          },
          {
            text: 'irrespect',
            categoryIndex: 0,
            explanation: '« l’irrespect » est un nom commun.',
          },
          {
            text: 'irrespectueuse',
            categoryIndex: 2,
            explanation: '« irrespectueuse » est un adjectif au féminin.',
          },
        ],
      },
      {
        id: 'ch52-ex2',
        type: 'match',
        title: 'Construire l’arbre de la famille « paix / apaiser »',
        instruction: 'Associe chaque branche de l’arbre au bon mot de la famille.',
        leftTitle: 'Branche grammaticale',
        rightTitle: 'Mot de la famille',
        pairs: [
          {
            left: 'Nom',
            right: 'apaisement',
            explanation: '« l’apaisement » est un nom.',
          },
          {
            left: 'Verbe',
            right: 'apaiser',
            explanation: '« apaiser » est un verbe à l’infinitif.',
          },
          {
            left: 'Adjectif',
            right: 'paisible',
            explanation: '« paisible » qualifie une cour ou une ambiance.',
          },
          {
            left: 'Adverbe',
            right: 'paisiblement',
            explanation: '« paisiblement » est un adverbe en -ment.',
          },
        ],
      },
      {
        id: 'ch52-ex3',
        type: 'fill-blank',
        title: 'Compléter la feuille manquante de l’arbre',
        instruction: 'Trouve le mot manquant selon la branche indiquée.',
        items: [
          {
            before: 'Tronc « AMI- » · Branche Adverbe : Il lui parle ',
            after: '.',
            answer: 'amicalement',
            choices: ['amical', 'amitié', 'amicalement'],
            explanation: '« amicalement » est l’adverbe de la famille « ami ».',
          },
          {
            before: 'Tronc « TRIST- » · Branche Nom : Sa ',
            after: ' disparaît grâce au soutien de ses amis.',
            answer: 'tristesse',
            choices: ['triste', 'tristesse', 'tristement'],
            explanation: '« tristesse » est le nom commun de cette famille.',
          },
          {
            before: 'Tronc « ÉCOUT- » · Branche Verbe : Il faut ',
            after: ' sans interrompre.',
            answer: 'écouter',
            choices: ['écoute', 'écouter', 'écouteur'],
            explanation: '« écouter » est le verbe à l’infinitif.',
          },
        ],
      },
      {
        id: 'ch52-ex4',
        type: 'choice',
        title: 'Quel est le tronc (radical) de cet arbre ?',
        instruction: 'Trouve le mot d’origine qui sert de tronc à chaque série de feuilles.',
        items: [
          {
            prompt: 'Feuilles : « blesser · blessure · blessant · blessé »',
            options: ['bless-', 'ble-', 'sûr-'],
            correctIndex: 0,
            explanation: 'Le radical commun est « bless- ».',
          },
          {
            prompt: 'Feuilles : « tolérer · tolérance · tolérant · intolérable »',
            options: ['tolér-', 'tôt-', 'ranc-'],
            correctIndex: 0,
            explanation: 'Le radical commun est « tolér- ».',
          },
          {
            prompt: 'Feuilles : « juste · justice · injuste · justement »',
            options: ['just-', 'in-', 'ment-'],
            correctIndex: 0,
            explanation: 'Le radical commun est « just- ».',
          },
        ],
      },
      {
        id: 'ch52-ex5',
        type: 'word-click',
        title: 'Repérer la bonne classe de mot dans la phrase',
        instruction: 'Clique sur le mot dérivé demandé dans chaque phrase.',
        items: [
          {
            sentence: 'Les élèves ont agi courageusement (adverbe).',
            targetWords: ['courageusement'],
            explanation: '« courageusement » appartient à la branche des adverbes.',
          },
          {
            sentence: 'Une parole blessante fait mal (adjectif).',
            targetWords: ['blessante'],
            explanation: '« blessante » appartient à la branche des adjectifs.',
          },
          {
            sentence: 'Nous cherchons la justice pour tous (nom).',
            targetWords: ['justice'],
            explanation: '« justice » appartient à la branche des noms.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 53 : Les préfixes
  // =========================================================================
  {
    id: 53,
    themeId: 'lexique',
    subsection: 'La dérivation',
    title: 'Les préfixes',
    pageRef: 136,
    summary: 'Reconnaître le préfixe placé devant le radical pour former un nouveau mot (contraire : in-/im-/dé-/mal-, répétition : re-...).',
    badge: {
      id: 'badge-ch-53',
      name: 'Maître des Préfixes',
      motto: 'Un petit préfixe devant le radical change tout le sens du mot !',
      icon: 'sparkles',
    },
    lesson: {
      intro:
        'Un préfixe est un petit élément placé DEVANT le radical d’un mot pour créer un mot dérivé de sens différent (sans changer sa classe grammaticale).',
      rules: [
        {
          title: 'Les préfixes qui indiquent le contraire',
          content:
            'in- / im- / il- / ir- (injuste, impoli, illégal, irrespectueux), dé- / dés- (désaccord, décourager), mal- (malheureux, malhonnête). Attention : « in- » devient « im- » devant m, b, p (impoli, impossible) !',
        },
        {
          title: 'Les préfixes de répétition ou de lien',
          content:
            're- / ré- = de nouveau (reconstruire, réconcilier, retrouver) ; entr- / inter- = les uns les autres (entraide, s’entraider).',
        },
      ],
      examples: [
        {
          sentence: 'Une remarque impolie ou injuste peut être réparée si l’on se réconcilie.',
          highlight: 'im- / in- / ré-',
          note: '« im- » (devant p) et « in- » forment le contraire ; « ré- » marque le retour à la paix.',
        },
      ],
      tip: 'Retiens la règle m, b, p : devant p, b, m, le préfixe « in- » s’écrit « im- » (impoli, impatient) !',
      civicNote:
        'Transformer l’« injustice » en « justice » et l’« isolement » en « entraide » : les préfixes racontent notre engagement contre le harcèlement !',
    },
    exercises: [
      {
        id: 'ch53-ex1',
        type: 'fill-blank',
        title: 'Ajouter le bon préfixe de contraire',
        instruction: 'Ajoute le préfixe (in-, im-, ir-, mal-) qui forme le contraire exact.',
        items: [
          {
            before: 'Se moquer d’un camarade est ',
            after: 'poli.',
            answer: 'im',
            choices: ['in', 'im', 'ir'],
            explanation: 'Devant la lettre « p », on écrit « im- » → « impoli ».',
          },
          {
            before: 'Le harcèlement est totalement ',
            after: 'acceptable.',
            answer: 'in',
            choices: ['in', 'im', 'mal'],
            explanation: 'Devant une voyelle, on utilise « in- » → « inacceptable ».',
          },
          {
            before: 'Ce comportement est ',
            after: 'respectueux.',
            answer: 'ir',
            choices: ['in', 'im', 'ir'],
            explanation: 'Devant « r », « in- » devient « ir- » → « irrespectueux ».',
          },
        ],
      },
      {
        id: 'ch53-ex2',
        type: 'classify',
        title: 'Quel est le sens du préfixe ?',
        instruction: 'Classe chaque mot selon le sens apporté par son préfixe.',
        categories: ['Exprime le contraire', 'Exprime la répétition (de nouveau)'],
        items: [
          {
            text: 'malheureux',
            categoryIndex: 0,
            explanation: 'Préfixe « mal- » = contraire d’heureux.',
          },
          {
            text: 'retrouver (le sourire)',
            categoryIndex: 1,
            explanation: 'Préfixe « re- » = trouver de nouveau.',
          },
          {
            text: 'intolérable',
            categoryIndex: 0,
            explanation: 'Préfixe « in- » = contraire de tolérable.',
          },
          {
            text: 'redonner (confiance)',
            categoryIndex: 1,
            explanation: 'Préfixe « re- » = donner de nouveau.',
          },
        ],
      },
      {
        id: 'ch53-ex3',
        type: 'choice',
        title: 'Identifier le préfixe exact',
        instruction: 'Quel est le préfixe dans chaque mot ?',
        items: [
          {
            prompt: 'Dans « entraide » (s’aider les uns les autres) :',
            options: ['entr-', 'aide', '-de'],
            correctIndex: 0,
            explanation: '« entr- » (entre) + « aide ».',
          },
          {
            prompt: 'Dans « désaccord » :',
            options: ['dé-', 'dés-', 'accord'],
            correctIndex: 1,
            explanation: '« dés- » + « accord ».',
          },
          {
            prompt: 'Dans « cyberharcèlement » :',
            options: ['cyber-', 'harcèle-', '-ment'],
            correctIndex: 0,
            explanation: 'Le préfixe « cyber- » indique ce qui se passe sur Internet et les écrans.',
          },
        ],
      },
      {
        id: 'ch53-ex4',
        type: 'word-click',
        title: 'Repérer les mots contenant un préfixe',
        instruction: 'Clique sur le mot formé avec un préfixe dans chaque phrase.',
        items: [
          {
            sentence: 'Cette punition injuste a été corrigée.',
            targetWords: ['injuste'],
            explanation: '« injuste » = préfixe « in- » + « juste ».',
          },
          {
            sentence: 'Il faut dénoncer les actes violents.',
            targetWords: ['dénoncer'],
            explanation: '« dénoncer » commence par le préfixe « dé- ».',
          },
          {
            sentence: 'L’élève malheureux a retrouvé ses amis.',
            targetWords: ['malheureux', 'retrouvé'],
            explanation: '« mal-heureux » et « re-trouvé » contiennent tous deux un préfixe !',
          },
        ],
      },
      {
        id: 'ch53-ex5',
        type: 'match',
        title: 'Associer chaque préfixe à son mot dérivé',
        instruction: 'Relie chaque préfixe au mot qu’il permet de construire.',
        leftTitle: 'Préfixe',
        rightTitle: 'Mot formé',
        pairs: [
          {
            left: 'cyber- (numérique)',
            right: 'cyberharcèlement',
            explanation: 'Harcèlement par écrans, SMS ou réseaux.',
          },
          {
            left: 'entr- (mutuel)',
            right: 'entraide',
            explanation: 'S’aider mutuellement.',
          },
          {
            left: 'im- (contraire devant p)',
            right: 'impatient',
            explanation: 'Contraire de patient.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 54 : Les suffixes
  // =========================================================================
  {
    id: 54,
    themeId: 'lexique',
    subsection: 'La dérivation',
    title: 'Les suffixes',
    pageRef: 138,
    summary: 'Reconnaître et utiliser les suffixes placés après le radical (-tion, -ment, -age, -eur/-rice, -able, -esse...) pour former des mots dérivés.',
    badge: {
      id: 'badge-ch-54',
      name: 'Maître des Suffixes',
      motto: 'Je construis des noms, des adjectifs et des adverbes grâce aux suffixes.',
      icon: 'feather',
    },
    lesson: {
      intro:
        'Contrairement au préfixe qui se place devant le radical, le suffixe se place APRÈS le radical. Il change souvent la classe grammaticale du mot !',
      rules: [
        {
          title: 'Les suffixes qui forment des noms',
          content:
            '-ment (harcèlement, comportement), -age (témoignage, partage), -tion (protection, médiation), -esse (gentillesse, tristesse), -eur / -rice (médiateur, protectrice).',
        },
        {
          title: 'Les suffixes qui forment des adjectifs ou adverbes',
          content:
            '-able / -ible = que l’on peut... (acceptable, tolérable, paisible) ; -eux / -euse (courageux, respectueux) ; -ment pour les adverbes (calmement, gentiment).',
        },
      ],
      examples: [
        {
          sentence: 'Témoigner → un témoignage ; gentil → la gentillesse ; protéger → la protection.',
          highlight: '-age / -esse / -tion',
          note: 'Les suffixes transforment un verbe ou un adjectif en nom commun !',
        },
      ],
      tip: 'Un mot peut avoir à la fois un préfixe ET un suffixe ! Exemple : in + tolér + able = intolérable.',
      civicNote:
        'Grâce aux suffixes, le verbe « protéger » devient « protection » et « protecteur » : des mots qui rappellent le rôle de chacun !',
    },
    exercises: [
      {
        id: 'ch54-ex1',
        type: 'fill-blank',
        title: 'Former un nom avec le bon suffixe',
        instruction: 'Ajoute le suffixe (-age, -esse, -tion, -ment) pour former le nom exact.',
        items: [
          {
            before: 'témoigner → Le témoin fait un témoign',
            after: ' important.',
            answer: 'age',
            choices: ['age', 'esse', 'tion'],
            explanation: 'Témoigner → « témoignage » (suffixe -age).',
          },
          {
            before: 'gentil → La gentill',
            after: ' n’est jamais une faiblesse.',
            answer: 'esse',
            choices: ['age', 'esse', 'ment'],
            explanation: 'Gentil → « gentillesse » (suffixe -esse).',
          },
          {
            before: 'harceler → Le harcèle',
            after: ' est interdit par la loi.',
            answer: 'ment',
            choices: ['tion', 'age', 'ment'],
            explanation: 'Harceler → « harcèlement » (suffixe -ment).',
          },
        ],
      },
      {
        id: 'ch54-ex2',
        type: 'classify',
        title: 'Préfixe ou Suffixe ?',
        instruction: 'L’élément souligné entre guillemets est-il un préfixe (avant) ou un suffixe (après) ?',
        categories: ['Préfixe (devant le radical)', 'Suffixe (après le radical)'],
        items: [
          {
            text: '« in »juste',
            categoryIndex: 0,
            explanation: 'Placé devant « juste » → préfixe.',
          },
          {
            text: 'courage« ux »',
            categoryIndex: 1,
            explanation: 'Placé après « courage » → suffixe.',
          },
          {
            text: 'trist« esse »',
            categoryIndex: 1,
            explanation: 'Placé après « trist- » → suffixe.',
          },
          {
            text: '« re »trouver',
            categoryIndex: 0,
            explanation: 'Placé devant « trouver » → préfixe.',
          },
        ],
      },
      {
        id: 'ch54-ex3',
        type: 'choice',
        title: 'Comprendre le sens du suffixe',
        instruction: 'Que signifie chaque mot grâce à son suffixe ?',
        items: [
          {
            prompt: 'Un comportement « acceptable » (suffixe -able) est un comportement :',
            options: ['Que l’on peut accepter', 'Qui fait peur', 'Qui dure un an'],
            correctIndex: 0,
            explanation: 'Le suffixe -able signifie « que l’on peut... ».',
          },
          {
            prompt: 'Une « médiatrice » (suffixe -trice) est :',
            options: [
              'Une personne qui aide à résoudre un conflit',
              'Un cahier de classe',
              'Un moment de la journée',
            ],
            correctIndex: 0,
            explanation: 'Les suffixes -teur / -trice désignent la personne qui fait l’action.',
          },
          {
            prompt: 'Dans « intolérable », quels éléments entourent le radical « tolér- » ?',
            options: [
              'Préfixe in- et suffixe -able',
              'Deux préfixes',
              'Deux suffixes',
            ],
            correctIndex: 0,
            explanation: 'in- (préfixe) + tolér (radical) + -able (suffixe).',
          },
        ],
      },
      {
        id: 'ch54-ex4',
        type: 'word-click',
        title: 'Repérer les mots formés avec un suffixe',
        instruction: 'Clique sur le mot qui porte un suffixe (-tion, -esse, -ment, -eur) dans chaque phrase.',
        items: [
          {
            sentence: 'La solidarité apporte de la douceur.',
            targetWords: ['douceur'],
            explanation: '« douceur » est formé sur « doux/douce » + suffixe -eur.',
          },
          {
            sentence: 'Nous cherchons une solution rapide.',
            targetWords: ['solution'],
            explanation: '« solution » porte le suffixe nominal -tion.',
          },
          {
            sentence: 'L’adulte agit avec bienveillance.',
            targetWords: ['bienveillance'],
            explanation: '« bienveillance » porte le suffixe -ance.',
          },
        ],
      },
      {
        id: 'ch54-ex5',
        type: 'match',
        title: 'Associer le suffixe au bon mot dérivé',
        instruction: 'Relie chaque suffixe au mot qu’il permet de former.',
        leftTitle: 'Suffixe',
        rightTitle: 'Mot formé',
        pairs: [
          {
            left: '-eur (celui qui agit)',
            right: 'défenseur',
            explanation: 'Celui qui défend un camarade.',
          },
          {
            left: '-esse (qualité ou sentiment)',
            right: 'faiblesse / tristesse',
            explanation: 'Exprime un état ou une qualité.',
          },
          {
            left: '-tion (action ou résultat)',
            right: 'protection',
            explanation: 'L’action de protéger.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 55 : Construction de deux arbres-outils (Préfixes et Suffixes)
  // =========================================================================
  {
    id: 55,
    themeId: 'lexique',
    subsection: 'La dérivation',
    title: 'Construction de deux arbres-outils (Préfixes et Suffixes)',
    pageRef: 140,
    summary: 'Construire deux arbres-outils distincts : un arbre des préfixes et un arbre des suffixes pour décomposer et créer des mots.',
    badge: {
      id: 'badge-ch-55',
      name: 'Maître de la Dérivation',
      motto: 'Je fais grandir deux arbres-outils : celui des préfixes et celui des suffixes !',
      icon: 'tree',
    },
    lesson: {
      intro:
        'Pour ne jamais confondre préfixes et suffixes, nous construisons DEUX arbres-outils complémentaires : l’arbre des préfixes (avant le radical) et l’arbre des suffixes (après le radical).',
      rules: [
        {
          title: 'Arbre 1 : L’arbre des préfixes',
          content:
            'Branche « Contraire » (in-/im-/ir-/dé-/mal-) · Branche « De nouveau » (re-/ré-) · Branche « Ensemble / Numérique » (entr-/co-/cyber-).',
        },
        {
          title: 'Arbre 2 : L’arbre des suffixes',
          content:
            'Branche « Actions / Noms » (-tion, -ment, -age) · Branche « Personnes » (-eur, -rice, -ien) · Branche « Qualités / Adjectifs » (-able, -eux, -if).',
        },
      ],
      examples: [
        {
          sentence: 'Arbre Préfixes : « ré-concilier » · Arbre Suffixes : « réconcilia-tion » !',
          highlight: 'ré- / -tion',
          note: 'Certains mots riches puisent dans les DEUX arbres à la fois !',
        },
      ],
      tip: 'Quand tu rencontres un mot inconnu dans un texte, découpe-le en « préfixe + radical + suffixe » pour deviner son sens tout seul !',
      civicNote:
        'Comprendre des mots comme « cyberharcèlement », « irréprochable » ou « réconciliation » aide à mieux lire les affiches de prévention.',
    },
    exercises: [
      {
        id: 'ch55-ex1',
        type: 'classify',
        title: 'Arbre des Préfixes ou Arbre des Suffixes ?',
        instruction: 'Indique dans quel arbre-outil on range chaque élément.',
        categories: ['Arbre des Préfixes', 'Arbre des Suffixes'],
        items: [
          {
            text: 'im- (impoli)',
            categoryIndex: 0,
            explanation: 'Se place devant le radical → Arbre des Préfixes.',
          },
          {
            text: '-able (tolérable)',
            categoryIndex: 1,
            explanation: 'Se place après le radical → Arbre des Suffixes.',
          },
          {
            text: 'cyber- (cyberharcèlement)',
            categoryIndex: 0,
            explanation: 'Se place devant le radical → Arbre des Préfixes.',
          },
          {
            text: '-trice (protectrice)',
            categoryIndex: 1,
            explanation: 'Se place après le radical → Arbre des Suffixes.',
          },
        ],
      },
      {
        id: 'ch55-ex2',
        type: 'choice',
        title: 'Deviner le sens grâce aux deux arbres',
        instruction: 'Découpe chaque mot pour trouver sa définition exacte.',
        items: [
          {
            prompt: '« in-tolér-able » signifie :',
            options: [
              'Que l’on ne peut absolument pas tolérer',
              'Que l’on tolère volontiers',
              'Qui se passe dans une classe',
            ],
            correctIndex: 0,
            explanation: 'in- (contraire) + tolér (tolérer) + -able (qu’on peut).',
          },
          {
            prompt: '« co-opér-ation » signifie :',
            options: [
              'Travailler seul dans son coin',
              'L’action d’agir ensemble avec les autres',
              'Refuser de parler',
            ],
            correctIndex: 1,
            explanation: 'co- (ensemble) + opér (agir) + -ation (action).',
          },
          {
            prompt: '« re-construct-ion » signifie :',
            options: [
              'L’action de construire à nouveau (par exemple une amitié)',
              'Détruire quelque chose',
              'Cacher un objet',
            ],
            correctIndex: 0,
            explanation: 're- (à nouveau) + construct + -ion (action).',
          },
        ],
      },
      {
        id: 'ch55-ex3',
        type: 'match',
        title: 'Relier chaque mot à sa décomposition',
        instruction: 'Associe chaque mot à son découpage exact.',
        leftTitle: 'Mot complet',
        rightTitle: 'Décomposition',
        pairs: [
          {
            left: 'irrespectueux',
            right: 'ir- + respect + -ueux',
            explanation: 'Préfixe ir- + radical respect + suffixe -ueux.',
          },
          {
            left: 'découragement',
            right: 'dé- + courag + -ement',
            explanation: 'Préfixe dé- + radical courag + suffixe -ement.',
          },
          {
            left: 'inacceptable',
            right: 'in- + accept + -able',
            explanation: 'Préfixe in- + radical accept + suffixe -able.',
          },
        ],
      },
      {
        id: 'ch55-ex4',
        type: 'fill-blank',
        title: 'Compléter un mot avec préfixe et suffixe',
        instruction: 'Choisis le mot complet qui correspond à la définition.',
        items: [
          {
            before: '(contraire de « juste » + nom en -ice) L’',
            after: ' nous révolte tous.',
            answer: 'injustice',
            choices: ['injustice', 'justice', 'justement'],
            explanation: 'in- + just + -ice → « injustice ».',
          },
          {
            before: '(« de nouveau » + « concilier » + nom en -tion) Après le dialogue, vient la ',
            after: '.',
            answer: 'réconciliation',
            choices: ['réconciliation', 'conciliation', 'désaccord'],
            explanation: 'ré- + concili + -ation → « réconciliation ».',
          },
          {
            before: '(contraire de « honnête » + nom en -té) La ',
            after: ' brise la confiance.',
            answer: 'malhonnêteté',
            choices: ['malhonnêteté', 'honnêteté', 'honnêtement'],
            explanation: 'mal- + honnête + -té → « malhonnêteté ».',
          },
        ],
      },
      {
        id: 'ch55-ex5',
        type: 'word-click',
        title: 'Repérer le mot qui a à la fois un préfixe ET un suffixe',
        instruction: 'Clique sur le mot qui combine un préfixe et un suffixe dans chaque phrase.',
        items: [
          {
            sentence: 'Les moqueries répétées sont intolérables.',
            targetWords: ['intolérables'],
            explanation: 'in- + tolér + -ables.',
          },
          {
            sentence: 'Il ne faut jamais être irrespectueux envers autrui.',
            targetWords: ['irrespectueux'],
            explanation: 'ir- + respect + -ueux.',
          },
          {
            sentence: 'Son comportement impoli a été signalé.',
            targetWords: ['impoli'],
            explanation: '« impoli » (préfixe im-) et « comportement » (suffixe -ment) — clique sur « impoli » !',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 56 : Lire un article de dictionnaire papier ou numérique
  // =========================================================================
  {
    id: 56,
    themeId: 'lexique',
    subsection: 'Le dictionnaire',
    title: 'Lire un article de dictionnaire papier ou numérique',
    pageRef: 142,
    summary: 'Décoder toutes les informations d’un article de dictionnaire : mot-entrée, abréviations (n.f., v., adj.), définitions numérotées, exemples et synonymes.',
    badge: {
      id: 'badge-ch-56',
      name: 'Lecteur de Dictionnaire',
      motto: 'Je décode chaque abréviation et chaque sens d’un article !',
      icon: 'book',
    },
    lesson: {
      intro:
        'Un article de dictionnaire (en livre papier ou sur un site fiable) est une vraie mine d’or ! Il faut savoir lire ses abréviations et ses différents sens numérotés.',
      rules: [
        {
          title: 'Les abréviations de nature grammaticale',
          content:
            'n.m. = nom masculin · n.f. = nom féminin · v. = verbe · adj. = adjectif · adv. = adverbe · inv. = invariable · syn. = synonyme · contr. = contraire.',
        },
        {
          title: 'Les différents sens d’un même mot (polysémie)',
          content:
            'Quand un mot a plusieurs sens, ils sont numérotés (1., 2., 3.) et suivis d’exemples en italique. Par exemple, « classe » peut désigner la salle, le groupe d’élèves ou le niveau scolaire (CM1) !',
        },
      ],
      examples: [
        {
          sentence: 'EMPATHIE n.f. — Capacité à comprendre ce que ressent une autre personne. Ex. : Faire preuve d’empathie aide à stopper le harcèlement.',
          highlight: 'n.f. / définition / exemple',
          note: 'L’article donne l’orthographe, le genre (nom féminin), la définition et un exemple.',
        },
      ],
      tip: 'Pour trouver le bon sens d’un mot dans un texte, relis la phrase entière et compare avec les exemples numérotés 1, 2, 3 du dictionnaire !',
      civicNote:
        'Lire la définition exacte de mots comme « empathie », « témoin » ou « harcèlement » aide à bien comprendre ses droits et devoirs à l’école.',
    },
    exercises: [
      {
        id: 'ch56-ex1',
        type: 'match',
        title: 'Décoder les abréviations du dictionnaire',
        instruction: 'Relie chaque abréviation à sa signification complète.',
        leftTitle: 'Abréviation',
        rightTitle: 'Signification',
        pairs: [
          {
            left: 'n.f.',
            right: 'nom féminin',
            explanation: 'Ex : bienveillance (n.f.).',
          },
          {
            left: 'adj.',
            right: 'adjectif qualificatif',
            explanation: 'Ex : solidaire (adj.).',
          },
          {
            left: 'v.',
            right: 'verbe',
            explanation: 'Ex : protéger (v.).',
          },
          {
            left: 'contr.',
            right: 'contraire (antonyme)',
            explanation: 'Indique le mot de sens opposé.',
          },
        ],
      },
      {
        id: 'ch56-ex2',
        type: 'choice',
        title: 'Lire un article sur le mot « témoin »',
        instruction: 'Lis cet extrait d’article : « TÉMOIN n.m. 1. Personne qui a vu ou entendu un événement. 2. Bâton que se passent les coureurs en relais. »',
        items: [
          {
            prompt: 'Quelle est la classe grammaticale de « témoin » ?',
            options: ['Nom masculin', 'Verbe', 'Adverbe'],
            correctIndex: 0,
            explanation: 'L’abréviation « n.m. » signifie nom masculin.',
          },
          {
            prompt: 'Dans « Le témoin de la moquerie appelle un adulte », quel sens est utilisé ?',
            options: ['Sens 1 (personne qui voit)', 'Sens 2 (bâton de relais)'],
            correctIndex: 0,
            explanation: 'Il s’agit de la personne qui assiste à la scène (sens 1).',
          },
          {
            prompt: 'Dans « Maya passe le témoin à Tom lors de la course », quel sens est utilisé ?',
            options: ['Sens 1 (personne qui voit)', 'Sens 2 (bâton de relais)'],
            correctIndex: 1,
            explanation: 'En sport, le témoin est le bâton de relais (sens 2).',
          },
        ],
      },
      {
        id: 'ch56-ex3',
        type: 'fill-blank',
        title: 'Compléter les abréviations d’articles',
        instruction: 'Choisis l’abréviation qui correspond à chaque mot-entrée.',
        items: [
          {
            before: 'BIENVEILLANCE (',
            after: ') : Disposition favorable envers quelqu’un.',
            answer: 'n.f.',
            choices: ['n.m.', 'n.f.', 'v.'],
            explanation: 'On dit « la bienveillance » → nom féminin (n.f.).',
          },
          {
            before: 'RASSURER (',
            after: ') : Redonner confiance, enlever la peur.',
            answer: 'v.',
            choices: ['adj.', 'v.', 'adv.'],
            explanation: '« rassurer » est un verbe à l’infinitif (v.).',
          },
          {
            before: 'CALMEMENT (',
            after: ') : Avec calme, sans s’énerver.',
            answer: 'adv.',
            choices: ['n.m.', 'adj.', 'adv.'],
            explanation: '« calmement » est un adverbe (adv.).',
          },
        ],
      },
      {
        id: 'ch56-ex4',
        type: 'classify',
        title: 'Définition ou exemple d’article ?',
        instruction: 'Distingue la définition de l’exemple tiré d’un article sur « solidarité ».',
        categories: ['Définition', 'Exemple en phrase'],
        items: [
          {
            text: 'Lien qui pousse les personnes à s’entraider.',
            categoryIndex: 0,
            explanation: 'Explique le sens du mot : c’est la définition.',
          },
          {
            text: 'Les élèves ont montré une belle solidarité envers Léo.',
            categoryIndex: 1,
            explanation: 'Montre comment employer le mot dans une phrase : c’est un exemple.',
          },
          {
            text: 'Fait de se sentir responsable les uns des autres.',
            categoryIndex: 0,
            explanation: 'C’est une définition.',
          },
          {
            text: 'Par solidarité, toute la classe l’a invité à jouer.',
            categoryIndex: 1,
            explanation: 'C’est une phrase d’exemple.',
          },
        ],
      },
      {
        id: 'ch56-ex5',
        type: 'word-click',
        title: 'Identifier le mot défini',
        instruction: 'Clique sur le mot qui correspond à la définition donnée dans chaque phrase.',
        items: [
          {
            sentence: 'La rumeur est une fausse nouvelle qui circule vite.',
            targetWords: ['rumeur'],
            explanation: 'Le mot défini est « rumeur ».',
          },
          {
            sentence: 'La médiation aide deux élèves à retrouver la paix.',
            targetWords: ['médiation'],
            explanation: 'Le mot défini est « médiation ».',
          },
          {
            sentence: 'La tolérance consiste à accepter les différences.',
            targetWords: ['tolérance'],
            explanation: 'Le mot défini est « tolérance ».',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 57 : Utiliser un dictionnaire papier ou numérique
  // =========================================================================
  {
    id: 57,
    themeId: 'lexique',
    subsection: 'Le dictionnaire',
    title: 'Utiliser un dictionnaire papier ou numérique',
    pageRef: 146,
    summary: 'Maîtriser l’ordre alphabétique, les mots-repères, et savoir sous quelle forme chercher un mot (infinitif, singulier, masculin).',
    badge: {
      id: 'badge-ch-57',
      name: 'Chercheur Agile',
      motto: 'Je retrouve n’importe quel mot en un éclair dans le dictionnaire !',
      icon: 'compass',
    },
    lesson: {
      intro:
        'Pour trouver vite un mot dans un dictionnaire papier (ou vérifier son orthographe sur un dictionnaire numérique), il faut maîtriser trois réflexes.',
      rules: [
        {
          title: 'L’ordre alphabétique lettre par lettre',
          content:
            'Si deux mots commencent par la même lettre, on regarde la 2e lettre, puis la 3e... Exemple : « ami » vient avant « amitié », qui vient avant « amour » !',
        },
        {
          title: 'Sous quelle forme chercher un mot ?',
          content:
            'Un verbe se cherche à l’INFINITIF (« protégeaient » → « protéger »). Un nom se cherche au SINGULIER (« moqueries » → « moquerie »). Un adjectif se cherche au MASCULIN SINGULIER (« courageuses » → « courageux »).',
        },
        {
          title: 'Les mots-repères (dictionnaire papier) et la barre de recherche (numérique)',
          content:
            'En haut de chaque double-page papier, les mots-repères indiquent le premier et le dernier mot de la page. Sur un dictionnaire numérique, on peut taper le début du mot et vérifier les propositions.',
        },
      ],
      examples: [
        {
          sentence: 'Pour chercher « bienveillantes », je cherche → « bienveillant » !',
          highlight: 'bienveillant',
          note: 'Les adjectifs sont rangés au masculin singulier dans le dictionnaire.',
        },
      ],
      tip: 'Si tu cherches « nous agissions », n’écris pas « agissions » dans le dictionnaire : cherche l’infinitif « agir » !',
      civicNote:
        'Un dictionnaire numérique est un outil formidable pour apprendre, tout comme Internet quand on l’utilise avec prudence et respect !',
    },
    exercises: [
      {
        id: 'ch57-ex1',
        type: 'match',
        title: 'Sous quelle forme chercher ce mot ?',
        instruction: 'Relie chaque mot rencontré dans un texte à la forme exacte à chercher dans le dictionnaire.',
        leftTitle: 'Mot dans le texte',
        rightTitle: 'Forme dans le dictionnaire',
        pairs: [
          {
            left: 'ils consolaient',
            right: 'consoler',
            explanation: 'Un verbe se cherche toujours à l’infinitif.',
          },
          {
            left: 'courageuses',
            right: 'courageux',
            explanation: 'Un adjectif se cherche au masculin singulier.',
          },
          {
            left: 'des journaux',
            right: 'journal',
            explanation: 'Un nom se cherche au singulier.',
          },
          {
            left: 'tu sais',
            right: 'savoir',
            explanation: 'Infinitif du verbe « sais » → « savoir ».',
          },
        ],
      },
      {
        id: 'ch57-ex2',
        type: 'choice',
        title: 'Maîtriser l’ordre alphabétique',
        instruction: 'Choisis la liste qui est parfaitement rangée dans l’ordre alphabétique.',
        items: [
          {
            prompt: 'Série 1 (lettre A) :',
            options: [
              'accueil · aider · ami · amitié',
              'aider · accueil · amitié · ami',
              'ami · amitié · accueil · aider',
            ],
            correctIndex: 0,
            explanation: 'a-c, a-i, a-m-i, a-m-i-t : c’est le parfait ordre alphabétique !',
          },
          {
            prompt: 'Série 2 (lettre R) :',
            options: [
              'respect · rassurer · réagir · rumeur',
              'rassurer · réagir · respect · rumeur',
              'réagir · rassurer · rumeur · respect',
            ],
            correctIndex: 1,
            explanation: 'r-a, r-é, r-e-s, r-u : ordre alphabétique exact.',
          },
          {
            prompt: 'Entre les mots-repères « calme » et « confier », quel mot se trouve sur cette page ?',
            options: ['courage', 'camarade', 'cahier'],
            correctIndex: 1,
            explanation: 'c-a-m (camarade) se situe bien entre c-a-l (calme) et c-o-n (confier) !',
          },
        ],
      },
      {
        id: 'ch57-ex3',
        type: 'classify',
        title: 'Avant ou après le mot « écoute » ?',
        instruction: 'Situe chaque mot par rapport au mot « écoute » dans le dictionnaire.',
        categories: ['Avant « écoute »', 'Après « écoute »'],
        items: [
          {
            text: 'école',
            categoryIndex: 0,
            explanation: 'éco-l vient avant éco-u.',
          },
          {
            text: 'empathie',
            categoryIndex: 1,
            explanation: 'e-m vient après e-c.',
          },
          {
            text: 'dialogue',
            categoryIndex: 0,
            explanation: 'La lettre « d » vient avant « e ».',
          },
          {
            text: 'entraide',
            categoryIndex: 1,
            explanation: 'e-n vient après e-c.',
          },
        ],
      },
      {
        id: 'ch57-ex4',
        type: 'fill-blank',
        title: 'Trouver le mot-entrée à taper dans le dictionnaire',
        instruction: 'Écris ou choisis le mot exact à chercher dans le dictionnaire.',
        items: [
          {
            before: 'Dans le texte : « des paroles blessantes » → Je cherche : ',
            after: '',
            answer: 'blessant',
            choices: ['blessantes', 'blessant', 'blessante'],
            explanation: 'Adjectif au masculin singulier → « blessant ».',
          },
          {
            before: 'Dans le texte : « nous réfléchissions » → Je cherche : ',
            after: '',
            answer: 'réfléchir',
            choices: ['réfléchissons', 'réfléchir', 'réfléchi'],
            explanation: 'Verbe à l’infinitif → « réfléchir ».',
          },
          {
            before: 'Dans le texte : « les médiatrices » → Je cherche : ',
            after: '',
            answer: 'médiateur',
            choices: ['médiateur', 'médiatrices', 'médiation'],
            explanation: 'Nom de personne rangé au masculin singulier → « médiateur ».',
          },
        ],
      },
      {
        id: 'ch57-ex5',
        type: 'word-click',
        title: 'Repérer le premier mot dans l’ordre alphabétique',
        instruction: 'Dans chaque phrase, clique sur le mot qui arriverait EN PREMIER dans le dictionnaire.',
        items: [
          {
            sentence: 'Respect, tolérance, amitié, solidarité.',
            targetWords: ['amitié'],
            explanation: '« amitié » commence par « a » : c’est le premier !',
          },
          {
            sentence: 'Parler, protéger, partager, prévenir.',
            targetWords: ['parler'],
            explanation: 'p-a-r-l vient avant p-a-r-t, p-r-é et p-r-o !',
          },
          {
            sentence: 'Calme, courage, confiance, classe.',
            targetWords: ['Calme'],
            explanation: 'c-a vient avant c-l et c-o !',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // CHAPITRE 58 : Le champ lexical
  // =========================================================================
  {
    id: 58,
    themeId: 'lexique',
    subsection: 'Le champ lexical',
    title: 'Le champ lexical',
    pageRef: 148,
    summary: 'Reconnaître et enrichir un champ lexical : un ensemble de mots (noms, verbes, adjectifs) qui se rapportent à un même thème.',
    badge: {
      id: 'badge-ch-58',
      name: 'Cueilleur de Champs Lexicaux',
      motto: 'Je rassemble les mots d’un même thème pour mieux m’exprimer.',
      icon: 'sun',
    },
    lesson: {
      intro:
        'Un champ lexical est un ensemble de mots qui parlent d’un MÊME THÈME. Attention : contrairement à une famille de mots, ils n’ont PAS besoin d’avoir le même radical !',
      rules: [
        {
          title: 'Toutes les classes de mots réunies',
          content:
            'Un champ lexical rassemble des noms, des verbes et des adjectifs autour d’une même idée. Exemple — Champ lexical de l’amitié : camarade, entraide, partager, sourire, fidèle, écouter, confiance.',
        },
        {
          title: 'Différence avec la famille de mots',
          content:
            'Famille de « ami » : ami, amitié, amical (même radical). Champ lexical de « l’amitié » : copain, sourire, solidarité, aider, gentil (radicaux différents, mais même thème !).',
        },
      ],
      examples: [
        {
          sentence: 'Cour, préau, classe, maîtresse, cahier, récréation, cartable.',
          highlight: 'Champ lexical de l’école',
          note: 'Tous ces mots évoquent l’univers de l’école, même s’ils ne se ressemblent pas !',
        },
      ],
      tip: 'Utiliser un riche champ lexical dans tes rédactions évite les répétitions et rend ton texte vivant et précis !',
      civicNote:
        'Connaître le champ lexical de la bienveillance (écouter, consoler, respecter, inclure, soutenir) inspire des gestes positifs chaque jour.',
    },
    exercises: [
      {
        id: 'ch58-ex1',
        type: 'classify',
        title: 'Trier deux champs lexicaux',
        instruction: 'Classe chaque mot dans le champ lexical de la bienveillance ou dans celui du harcèlement.',
        categories: ['Champ lexical de la bienveillance', 'Champ lexical du harcèlement'],
        items: [
          {
            text: 'rumeur',
            categoryIndex: 1,
            explanation: 'Propager des rumeurs fait partie des mécanismes du harcèlement.',
          },
          {
            text: 'réconforter',
            categoryIndex: 0,
            explanation: 'Verbe du champ lexical de la bienveillance.',
          },
          {
            text: 'isolement',
            categoryIndex: 1,
            explanation: 'Mettre quelqu’un à l’écart appartient au champ lexical du harcèlement.',
          },
          {
            text: 'empathie',
            categoryIndex: 0,
            explanation: 'Qualité centrale du champ lexical de la bienveillance.',
          },
        ],
      },
      {
        id: 'ch58-ex2',
        type: 'choice',
        title: 'Identifier le thème du champ lexical',
        instruction: 'À quel thème correspond chaque série de mots ?',
        items: [
          {
            prompt: '« tablette · réseau · message · écran · commentaire · signaler »',
            options: ['Le numérique et Internet', 'La nature', 'La cuisine'],
            correctIndex: 0,
            explanation: 'Tous ces mots évoquent le monde numérique (où il faut aussi respecter les autres).',
          },
          {
            prompt: '« dialoguer · écouter · médier · s’excuser · calmer · accord »',
            options: ['La résolution de conflit', 'Les vacances', 'La musique'],
            correctIndex: 0,
            explanation: 'Tous ces mots parlent de régler un conflit pacifiquement.',
          },
          {
            prompt: 'Chasse l’intrus du champ lexical de l’amitié : « copain · fidèle · partager · moquerie »',
            options: ['fidèle', 'partager', 'moquerie'],
            correctIndex: 2,
            explanation: 'La « moquerie » est contraire à l’amitié : c’est l’intrus !',
          },
        ],
      },
      {
        id: 'ch58-ex3',
        type: 'word-click',
        title: 'Repérer les mots du champ lexical du respect',
        instruction: 'Clique sur les DEUX mots qui appartiennent au champ lexical du respect dans chaque phrase.',
        items: [
          {
            sentence: 'La politesse et la tolérance embellissent notre classe.',
            targetWords: ['politesse', 'tolérance'],
            explanation: '« politesse » et « tolérance » appartiennent au champ lexical du respect.',
          },
          {
            sentence: 'Nous devons écouter et soutenir chaque camarade.',
            targetWords: ['écouter', 'soutenir'],
            explanation: '« écouter » et « soutenir » sont deux verbes du champ lexical du respect.',
          },
          {
            sentence: 'Un sourire sincère crée de la confiance.',
            targetWords: ['sourire', 'confiance'],
            explanation: '« sourire » et « confiance » évoquent un climat respectueux.',
          },
        ],
      },
      {
        id: 'ch58-ex4',
        type: 'fill-blank',
        title: 'Enrichir un champ lexical',
        instruction: 'Complète chaque phrase avec un mot du champ lexical demandé.',
        items: [
          {
            before: '(Champ lexical de l’aide) Un adulte de confiance apporte toujours son ',
            after: '.',
            answer: 'soutien',
            choices: ['soutien', 'nuage', 'silence'],
            explanation: '« soutien » appartient au champ lexical de l’aide.',
          },
          {
            before: '(Champ lexical du dialogue) Avant de se fâcher, il vaut mieux ',
            after: ' calmement.',
            answer: 'discuter',
            choices: ['discuter', 'courir', 'dormir'],
            explanation: '« discuter » appartient au champ lexical du dialogue.',
          },
          {
            before: '(Champ lexical de la joie) Retrouver de vrais amis redonne le ',
            after: '.',
            answer: 'sourire',
            choices: ['sourire', 'cartable', 'cahier'],
            explanation: '« sourire » appartient au champ lexical de la joie.',
          },
        ],
      },
      {
        id: 'ch58-ex5',
        type: 'match',
        title: 'Associer chaque thème à son champ lexical',
        instruction: 'Relie chaque thème à la bonne série de mots.',
        leftTitle: 'Thème',
        rightTitle: 'Champ lexical',
        pairs: [
          {
            left: 'L’école',
            right: 'préau · cartable · maîtresse · récréation',
            explanation: 'Mots liés à la vie scolaire.',
          },
          {
            left: 'L’entraide',
            right: 'aider · défendre · accompagner · partager',
            explanation: 'Verbes de la solidarité.',
          },
          {
            left: 'La tristesse',
            right: 'larmes · peine · chagrin · pleurer',
            explanation: 'Mots qui nomment la souffrance.',
          },
        ],
      },
    ],
  },
];
