import type { Content } from './nl';

export const en: Content = {
  common: {
    tagline: 'Learning better through play',
    skip: 'Skip to main content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    footerNav: 'Footer navigation',
    homeLabel: 'CoFun, go to the homepage',
    langSwitch: 'NL',
    langSwitchLabel: 'Lees deze pagina in het Nederlands',
    ctaContact: 'Plan an introduction',
    ctaCurriculum: 'See the curriculum',
    breadcrumb: 'Breadcrumb',
  },
  nav: {
    home: 'Home',
    about: 'About us',
    curriculum: 'The curriculum',
    schools: 'For schools',
    contact: 'Contact',
    article: 'Cognitive and executive functions',
  },
  footer: {
    text: 'A primary school curriculum that strengthens cognitive and executive functions through play.',
    pages: 'Pages',
    learn: 'Read more',
    partners: 'Together with',
    newTab: 'opens in a new window',
    contact: 'Contact',
    rights: 'All rights reserved.',
  },
  meta: {
    home: {
      title: 'Executive function curriculum for primary schools',
      description:
        'CoFun strengthens executive functions through play. A curriculum for ages 4 to 12 that starts with the cognitive building blocks of thinking.',
    },
    about: {
      title: 'About us: learning through play, for every child',
      description:
        'CoFun helps teachers use play to work on the foundations of learning. Read why we start with cognitive building blocks and who is behind it.',
    },
    curriculum: {
      title: 'The curriculum for ages 4 to 12',
      description:
        'Lesson plans, game tips and a classroom guide for strengthening executive functions through play. See what CoFun includes for ages 4-6, 7-9 and 10-12.',
    },
    schools: {
      title: 'Introducing CoFun at your school',
      description:
        'From first meeting to evaluation: how your primary school introduces CoFun in four steps, with team training and lesson plans that are ready to use.',
    },
    contact: {
      title: 'Contact and introductions',
      description:
        'Plan an informal introduction, ask for a demo or send us your question about the CoFun curriculum. Email info@cofun.nl.',
    },
    article: {
      title: 'Cognitive and executive functions explained',
      description:
        'What is the difference between cognitive and executive functions? A guide for teachers with the inverted pyramid, examples and observation tips.',
    },
    notFound: {
      title: 'Page not found',
      description: 'This page does not exist or has moved.',
    },
  },
  home: {
    title: 'Strong executive functions start with play',
    lead: 'A curriculum for ages 4 to 12. Through play, students strengthen the cognitive building blocks beneath planning, starting and persisting.',
    heroAlt: 'A child sorts coloured marbles into a wooden tray with four coloured sections',
    problem: {
      title: 'The potential is there. It just isn’t coming out.',
      text: 'A student who gets stuck underperforms, loses motivation or goes quiet. That is rarely a lack of ability. Often a building block is missing beneath the skill we are asking for.',
      insight:
        'A child who misses information early on gets stuck later when planning. It then helps to start one layer down.',
      alt: 'Illustration of a student with an open notebook staring out of the window',
    },
    video: {
      title: 'The approach in half a minute',
      text: 'See why CoFun starts at the bottom. The video is in Dutch, with an English transcript below.',
      label: 'Animation: CoFun starts with the building blocks',
      transcriptTitle: 'Read the video text',
      transcript:
        'A student gets stuck. Do we go straight to practising planning and starting? CoFun begins with the building blocks: perceiving, being accurate, not being impulsive, spatial relations, gathering information, comparing, making connections, eliminating and selecting. Executive functions rest on top. Play, observe, reflect. CoFun, learning better through play. Based on the inverted pyramid by Emiel van Doorn (StiBCO).',
    },
  },
  pyramid: {
    title: 'Building blocks first, executive functions next',
    text: 'CoFun works from the bottom up. Choose a building block to see the question a child learns to ask.',
    top: 'Executive functions',
    topText: 'Such as planning, starting and being flexible',
    questionLabel: 'The child learns to ask',
    source:
      'After the pyramid of cognitive functions by Emiel van Doorn (StiBCO). Shown here are the building blocks from our lesson plan on task initiation.',
    rows: [
      [
        {
          id: 'waarnemen',
          name: 'Perceiving',
          text: 'Deliberately directing attention to what matters for the task. Without this step, a child misses information it will need later.',
          question: 'What should I pay attention to?',
        },
      ],
      [
        {
          id: 'nauwkeurig',
          name: 'Being accurate',
          text: 'Taking in information fully and precisely, so the child does not continue with half a picture.',
          question: 'Did I miss anything?',
        },
        {
          id: 'niet-impulsief',
          name: 'Not being impulsive',
          text: 'Waiting a moment before acting. That short pause leaves room to think.',
          question: 'Am I sure, or am I guessing?',
        },
      ],
      [
        {
          id: 'ruimtelijk',
          name: 'Spatial relations',
          text: 'Seeing how things are positioned in relation to each other, including from another viewpoint.',
          question: 'What does this look like from the other side?',
        },
        {
          id: 'gegevens',
          name: 'Gathering information',
          text: 'Working out which information you need before you begin.',
          question: 'What do I know, and what is missing?',
        },
      ],
      [
        {
          id: 'vergelijken',
          name: 'Comparing',
          text: 'Finding similarities and differences, and knowing what to compare.',
          question: 'How are these alike?',
        },
        {
          id: 'relaties',
          name: 'Making connections',
          text: 'Seeing how separate pieces of information belong together.',
          question: 'Does this relate to something I know?',
        },
        {
          id: 'elimineren',
          name: 'Eliminating',
          text: 'Leaving out what does not help, to keep an overview.',
          question: 'What can I rule out?',
        },
        {
          id: 'selecteren',
          name: 'Selecting',
          text: 'Choosing what this task does need.',
          question: 'What will I use for this?',
        },
      ],
    ],
  },
  method: {
    title: 'Play, observe, reflect',
    text: 'Without reflection, a game is just a game. These three steps turn it into a learning moment.',
    alt: 'Hands picking up coloured game pieces from a board game box',
    steps: [
      {
        icon: 'dice-five',
        title: 'Play',
        text: 'Students play a game that matches a building block. In play they naturally show what they have already mastered.',
      },
      {
        icon: 'eyes',
        title: 'Observe',
        text: 'You are not testing, you are watching and listening. Only draw a conclusion after seeing a child play a game at least three times, in three different situations.',
      },
      {
        icon: 'chats-circle',
        title: 'Reflect',
        text: 'Together you name what the child did, thought and felt. That is how a child gets to know its own thinking steps and learns to use them.',
      },
    ],
  },
  groups: {
    title: 'Three learning tracks, from age 4 to 12',
    text: 'Each track fits what children can do at that age.',
    alt: 'Hand holding up a jigsaw piece with a heart in it',
    items: [
      {
        id: 'groep-1-2',
        tone: 'green',
        title: 'Ages 4 to 6',
        ages: 'Dutch groups 1-2',
        text: 'Playful activities that lay the foundation for perceiving, being accurate and making connections.',
      },
      {
        id: 'groep-3-4-5',
        tone: 'yellow',
        title: 'Ages 7 to 9',
        ages: 'Dutch groups 3-4-5',
        text: 'Targeted exercises that build on that foundation: comparing, eliminating and selecting.',
      },
      {
        id: 'groep-6-7-8',
        tone: 'pink',
        title: 'Ages 10 to 12',
        ages: 'Dutch groups 6-7-8',
        text: 'Challenging tasks in which students name their thinking steps and choose strategies deliberately.',
      },
    ],
  },
  faq: {
    title: 'Questions schools ask us',
    contact: 'Is your question not listed?',
    items: [
      {
        q: 'Which year groups is CoFun for?',
        a: 'All of primary education. There are three learning tracks: ages 4 to 6, 7 to 9 and 10 to 12.',
      },
      {
        q: 'Is CoFun only for gifted students?',
        a: 'No. Children who find learning hard and children who find it easy use the same cognitive and executive functions. CoFun is for the whole class, with an eye for (gifted) students who underperform.',
      },
      {
        q: 'What is the difference between cognitive and executive functions?',
        a: 'Cognitive functions are the building blocks of thinking, such as perceiving and comparing. Executive functions, such as planning and starting a task, build on them and steer behaviour.',
      },
      {
        q: 'Does our team need training?',
        a: 'Introducing CoFun begins with an introduction and training. Teachers play the games themselves first, so they know what their students will experience.',
      },
      {
        q: 'Can we have a demo first?',
        a: 'Yes. We would be happy to show CoFun to your team. Email us to arrange a time.',
      },
    ],
  },
  cta: {
    title: 'Is CoFun right for your school?',
    text: 'Tell us where your students get stuck. Together we will look at where CoFun can fit in, with no obligation.',
  },
  curriculum: {
    title: 'Everything you need to build executive functions through play',
    lead: 'Lesson plans, game tips and a guide. Made for everyday teaching with children aged 4 to 12.',
    heroAlt: 'Coloured wooden blocks and game cards on a table in a classroom',
    contents: {
      title: 'What the curriculum includes',
      items: [
        {
          icon: 'book-open',
          title: 'Lesson plans',
          text: 'A lesson plan for each executive function, with an explanation, building blocks and observation points.',
        },
        {
          icon: 'puzzle-piece',
          title: 'Game tips for each building block',
          text: 'For every cognitive building block you will find games that suit the age of your class.',
        },
        {
          icon: 'map-trifold',
          title: 'Classroom guide',
          text: 'Practical steps to give CoFun a regular place in your teaching week.',
        },
      ],
    },
    example: {
      title: 'What a play session looks like',
      game: 'The rainbow game',
      facts: [
        { label: 'Age', value: '4 to 6 years' },
        { label: 'Building block', value: 'Comparing' },
      ],
      steps: [
        {
          title: 'Play',
          text: 'The children choose a colour together and look for everything that matches. Colour by colour the rainbow grows. When it is complete, the whole group wins.',
        },
        {
          title: 'Observe',
          text: 'Notice whether a child puts into words what it sees and does. Does it spot for itself that something does not belong?',
        },
        {
          title: 'Reflect',
          text: 'Afterwards, ask: “How could you tell this one belonged with red?” The child practises putting a thinking step into words.',
        },
      ],
      alt: 'A child sorts marbles by colour into a wooden tray with red, green, blue and yellow sections',
    },
    principles: {
      title: 'Four agreements for working with CoFun',
      items: [
        {
          title: 'Play it yourself first',
          text: 'Only once you have experienced the game do you know what it asks of a child.',
        },
        {
          title: 'Set the example',
          text: 'Show how you deal with tension, winning and losing.',
        },
        {
          title: 'Look more than once',
          text: 'Children do not always show the same behaviour. Repetition gives a fairer picture.',
        },
        {
          title: 'Dare to switch',
          text: 'Seeing no change? Explore a different function. Development is not a straight line.',
        },
      ],
    },
  },
  schools: {
    title: 'A shared approach for your whole team',
    lead: 'CoFun gives teachers one language to discuss why a student gets stuck and what helps.',
    heroAlt: 'Four children build a tower of blocks together while a teacher looks on',
    why: {
      title: 'What CoFun gives your school',
      items: [
        {
          title: 'See sooner where it falters',
          text: 'Teachers look at the thinking process and not only at the result. It becomes clear sooner which building block needs attention.',
        },
        {
          title: 'An eye for gifted students',
          text: 'Very able students also get stuck when the foundations of learning are missing. CoFun makes that visible without a label.',
        },
        {
          title: 'Less preparation for teachers',
          text: 'The lesson plans are complete and ready to use, with observation points included.',
        },
      ],
    },
    steps: {
      title: 'Get started in four steps',
      alt: 'Illustration of three children playing and building together at a table in a classroom',
      items: [
        {
          title: 'Introduction',
          text: 'We discuss the situation at your school and what your team needs.',
        },
        {
          title: 'Onboarding and training',
          text: 'Teachers get to know the method and materials, and play the games themselves.',
        },
        {
          title: 'In the classroom',
          text: 'The team starts using the lesson plans: playing, observing and reflecting.',
        },
        {
          title: 'Evaluation',
          text: 'We discuss the observations and decide on the next step together.',
        },
      ],
    },
    goals: {
      title: 'What we work towards together',
      items: [
        'Students who join in again and start moving',
        'Teachers who guide with more insight and confidence',
        'An approach that is recognisable in every year group',
        'Growth in cognitive and executive skills that you can see in your observations',
      ],
    },
    basis: {
      title: 'What the approach is based on',
      text: 'CoFun follows the inverted pyramid by Emiel van Doorn of StiBCO: strengthen the cognitive building blocks first, so executive functions can grow afterwards.',
      link: 'Read the explanation and sources',
    },
  },
  about: {
    title: 'Every child deserves to be seen',
    lead: 'For who they are and for what they can do. That is why CoFun helps teachers use play to work on the foundations of learning.',
    vision: {
      title: 'What we believe',
      paragraphs: [
        'Every child has potential. When a student gets stuck, it is rarely a lack of ability. It is a signal that the right connection is missing.',
        'That is why we do not work directly on the executive function a child struggles with. We first strengthen the cognitive building blocks beneath it. Growth then comes from within.',
        'This applies to every student. Children who find learning hard and children who find it easy use the same functions. When those are not yet strong enough, a child may withdraw, become frustrated or show challenging behaviour.',
      ],
    },
    name: {
      title: 'What does CoFun stand for?',
      text: 'Co stands for cognitive, Fun for functions. And yes, the fun is there on purpose.',
    },
    team: {
      title: 'The people behind CoFun',
      portraitOf: 'Portrait of',
      text: 'CoFun was developed by educationalists, special-needs educators and play experts, including Tifène and Claudia.',
      roles: [
        {
          title: 'Educationalists',
          text: 'translate insights about learning into classroom practice.',
        },
        {
          title: 'Special-needs educators',
          text: 'safeguard the cognitive and executive foundations.',
        },
        { title: 'Play experts', text: 'choose games that challenge and motivate.' },
        { title: 'School coaches', text: 'support teams as they introduce CoFun in class.' },
      ],
    },
    values: {
      title: 'How we work',
      items: [
        { title: 'Curious', text: 'We keep learning about cognitive development.' },
        { title: 'Caring', text: 'We look at the child first and at performance second.' },
        { title: 'Together', text: 'We connect schools, parents and professionals.' },
      ],
    },
  },
  contact: {
    title: 'Let’s get to know each other',
    lead: 'Choose what you would like to email us about. Your email app opens with a short outline for you to complete.',
    options: [
      {
        icon: 'chats-circle',
        title: 'Introduction',
        text: 'Discuss the situation at your school and find out whether CoFun fits.',
        action: 'Email for an introduction',
        subject: 'Introduction to CoFun',
        body: 'Dear CoFun,\n\nWe would like to get to know you.\n\nSchool:\nMy role:\nYear groups involved:\nWhere students get stuck:\nTimes that suit us:\n\nKind regards,\n',
      },
      {
        icon: 'dice-five',
        title: 'Demo for your team',
        text: 'Let your colleagues experience the games themselves.',
        action: 'Email for a demo',
        subject: 'CoFun demo for our team',
        body: 'Dear CoFun,\n\nWe would like a demo for our team.\n\nSchool:\nNumber of colleagues:\nTimes that suit us:\n\nKind regards,\n',
      },
      {
        icon: 'envelope-simple',
        title: 'Another question',
        text: 'About the curriculum, getting started or anything else.',
        action: 'Email your question',
        subject: 'Question about CoFun',
        body: 'Dear CoFun,\n\n',
      },
    ],
    direct: 'Prefer to email us directly?',
    note: 'We usually reply within a few working days.',
  },
  article: {
    title: 'Cognitive and executive functions: what is the difference?',
    lead: 'Cognitive functions are the building blocks of thinking, such as perceiving and comparing. Executive functions, such as planning and starting a task, build on them. When a student gets stuck on an executive function, the cause often lies one layer down.',
    toc: 'On this page',
    compare: {
      id: 'verschil',
      title: 'The difference in brief',
      caption: 'Cognitive and executive functions side by side',
      headers: ['', 'Cognitive functions', 'Executive functions'],
      rows: [
        [
          'What are they?',
          'Building blocks for processing information',
          'Skills for steering behaviour',
        ],
        ['Examples', 'Perceiving, comparing, selecting', 'Planning, task initiation, flexibility'],
        [
          'In class',
          'A child sees which data a maths problem gives',
          'A child starts on time and persists',
        ],
        [
          'Ask when stuck',
          'Which information is the child missing?',
          'Which building block lies beneath?',
        ],
      ],
    },
    sections: [
      {
        id: 'omgekeerde-piramide',
        title: 'The inverted pyramid',
        paragraphs: [
          'Emiel van Doorn of StiBCO arranged the cognitive functions in an inverted pyramid. Perceiving is at the bottom. The layers above ask more and more of a child’s thinking. Primary school children mainly work in the lowest four layers.',
          'Adults often reason from the top down: a child plans poorly, so we practise planning. A child actually develops from the bottom up. That makes the lowest layers a logical place to start.',
        ],
      },
      {
        id: 'voorbeeld-taakinitiatie',
        title: 'Example: a student does not start',
        paragraphs: [
          'Task initiation is the ability to begin a task on time. Imagine a student staring at the page after your instruction. It looks like unwillingness. Yet different building blocks may lie beneath it.',
          'Perhaps the child did not take in what was expected. Perhaps a piece of information is missing and the child does not know which. Or it sees so many options that selecting one fails. Each cause asks something different of you.',
        ],
      },
      {
        id: 'blokkeren',
        title: 'Watch for blocking too',
        paragraphs: [
          'A child can take in information well and still come to a halt. Sometimes it holds on to a strategy that does not work. Sometimes tension or uncertainty stops the thinking. Offer calm and space first, and only then continue with the task.',
        ],
      },
      {
        id: 'observeren',
        title: 'How to observe in class',
        paragraphs: [
          'Watch what a child does in a natural situation, such as a game. Look at least three times, in three different situations, before you draw a conclusion.',
          'Then name the thinking steps together. Ask how the child began, what it tried and what helped. Giving words to thinking strengthens metacognitive awareness: knowing how you think and learn.',
          'No progress after targeted support? Then the function you chose may not be the problem. Explore another one.',
        ],
      },
    ],
    limits: {
      id: 'wat-weten-we',
      title: 'What can you expect from it?',
      paragraphs: [
        'The inverted pyramid is a way of thinking that helps you look with purpose. It is not a diagnostic instrument. If you are concerned about a student, involve your school’s learning support coordinator.',
      ],
    },
    sourcesTitle: 'Sources',
    sources: [
      'Van Doorn (2017, 2022), on the inverted pyramid of cognitive functions',
      'Dawson & Guare (2009, 2019), on executive functions',
      'Diamond (2007), on the development of thinking in children',
      'SLO (2019), on executive functions in education',
      'Sol & Stokking (2023), on self-regulation and metacognition',
    ],
    sourcesNote: 'These are the sources the CoFun lesson plans refer to.',
  },
  notFound: {
    title: 'This piece does not fit here',
    text: 'The page does not exist or has moved. The homepage will help you find your way.',
    action: 'Go to the homepage',
  },
};
