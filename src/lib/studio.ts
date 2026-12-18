export const services = [
  {
    slug: 'engineering',
    title: 'Engineering',
    summary:
      'Bespoke software, internal tools and integrations that fit the way your team works.',
    headline: 'Make the awkward bit work.',
    brief:
      "Every morning someone downloads a CSV, fixes three columns, then uploads it somewhere else. It's a five-minute job. Until they're on holiday.",
    offer: 'From a stubborn spreadsheet to a new product',
    steps: [
      [
        'Follow the work',
        "Show us a real order, report or request. We'll sit with the person handling it, follow it through your systems and find out where they have to step in.",
      ],
      [
        'Test the difficult part',
        'We build a small working version of the riskiest bit first. Can the systems talk to each other? Can the team handle an exception without calling a developer?',
      ],
      [
        'Put it in your hands',
        "Once the approach works, we'll agree a scope and price for the full build. You get the code, deployment notes and a walkthrough with the people who'll run it.",
      ],
    ],
    action: 'Discuss a build',
  },
  {
    slug: 'advisory',
    title: 'Advisory',
    summary:
      'An independent second opinion on a technical decision, a supplier quote or a project that is stuck.',
    headline: 'Get a second opinion.',
    brief:
      "You've been quoted a small fortune to replace a system. The people using it say there's only one bit they hate. Who's right?",
    offer: 'Two-day technical review',
    steps: [
      [
        'Before we start',
        "Pick one decision or process. We'll agree the question, who needs to be involved and what access we'll need. I'll confirm availability and scope before you commit.",
      ],
      [
        'Day one · Investigate',
        "I'll speak to the people doing the work, look at the tools and costs, and trace a real example from start to finish.",
      ],
      [
        'Day two · Decide',
        "I'll walk you through a written recommendation covering options, trade-offs, indicative costs and the first changes I'd make. You can take the report straight to your own team or supplier.",
      ],
    ],
    action: 'Enquire about a review',
  },
  {
    slug: 'coaching',
    title: 'Coaching',
    summary:
      'One-to-one support for developers finding their voice and engineers stepping into leadership.',
    headline: 'Practise the hard conversations.',
    brief:
      "You know why the deadline won't work. Now you've got to explain it to the person who promised it to a customer. Let's rehearse that conversation.",
    offer: 'One-to-one coaching with Keeghan',
    steps: [
      [
        'Get to know each other',
        "Start with a 15-minute chat about a situation at work and what you'd like to change. We'll decide together whether I'm the right person to help.",
      ],
      [
        'Bring something real',
        "Bring a proposal, a piece of feedback or a meeting you're dreading. We'll work through it and try out the words you'd actually use.",
      ],
      [
        'Try it at work',
        "Leave with one thing to practise. We can meet online fortnightly or monthly, review how it went and adjust. I'll confirm fees before we book.",
      ],
    ],
    action: 'Ask about coaching',
  },
  {
    slug: 'academy',
    title: 'Academy',
    summary:
      'Hands-on coding classes in Newcastle, with free places for young people who need them.',
    headline: 'Build your first thing.',
    brief:
      'I learnt to code at nine with a book and a lot of trial and error. I want more young people to get that chance, whatever they can afford.',
    offer: 'Small groups in Newcastle upon Tyne',
    steps: [
      [
        'Introduction to coding',
        'Start with the basics and build something you can show a friend. Complete beginners are welcome.',
      ],
      [
        'Full-stack 101',
        'Follow a click from a web page to a database and back. Put the pieces together in a small working application.',
      ],
      [
        'Portfolio preparation',
        'Choose what to show, explain how it works and practise talking about it. A useful starting point for a first role or a career change.',
      ],
    ],
    action: 'Register interest',
  },
]

export const projects = [
  {
    slug: 'chess',
    title: 'ChessTraining.app',
    area: 'Product engineering',
    detail: 'An opening trainer used by over 5,000 players a month.',
    story: [
      'Most chess players know the feeling. You spend an evening studying an opening, then draw a complete blank when it appears on the board.',
      'I built ChessTraining.app so players could come back to the same positions, practise their lines and see where they went wrong. Over 5,000 people a month have used it to train.',
      'I also built the Chess Puzzles API. It has served three million requests a month, letting other developers build training tools of their own.',
    ],
  },
  {
    slug: 'sites',
    title: 'Choosing the next site',
    area: 'Data engineering',
    detail: 'Customer data behind £8m in hospitality expansion decisions.',
    story: [
      'A growing hospitality business had years of customer data sitting on local servers. The team deciding where to open next had no useful way to interrogate it.',
      'I brought those records into a customer data platform and built models for customer lifetime value and property suitability. The team could compare potential sites against the customers they already served.',
      'That work informed expansion decisions worth over £8 million.',
    ],
  },
  {
    slug: 'search',
    title: 'Rethinking search',
    area: 'Technical advisory',
    detail: 'A faster website and £242,000 saved in supplier negotiations.',
    story: [
      'A website search overhaul gave me a reason to look at two things together. What were we paying suppliers for, and what experience were customers getting?',
      'I led the technical design for a new search implementation alongside the supplier negotiations. This meant I could question the cost of each requirement while we still had a choice about how to meet it.',
      "The negotiations secured £242,000 in savings. The site's PageSpeed Insights score went from 30 to 70.",
    ],
  },
]
