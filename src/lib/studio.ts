export const services = [
  {
    slug: 'engineering',
    title: 'Engineering',
    summary:
      'Bespoke software and AI tools for the parts of your business that standard software gets wrong.',
    headline: 'Make the awkward bit work.',
    brief:
      'Your systems agree on most orders. Someone still spends every Friday fixing the exceptions by hand. Show us the last one that went wrong.',
    offer: 'What takes all Friday?',
    steps: [
      [
        'Follow the work',
        "Show us a real order, report or request. We'll sit with the person handling it, follow it through your systems and find out where they have to step in.",
      ],
      [
        'Test the difficult part',
        'Sometimes changing a setting solves it. If you need new software, we test the tricky cases first. For AI, that means checking the results against decisions your team has already made and measuring the cost per order.',
      ],
      [
        'Put it in your hands',
        'We can help your engineers finish the work or take care of the build ourselves. We agree the scope and price with you first. Whoever runs it gets the code, deployment notes and a walkthrough.',
      ],
    ],
    action: 'Discuss a build',
  },
  {
    slug: 'advisory',
    title: 'Advisory',
    summary:
      'Fractional CTO support for your team or a two-day review of a decision you need to make.',
    headline: 'Where should you spend your budget?',
    brief:
      "A supplier wants to replace the whole system. Your team says fixing one step would do. I'll help you decide whose plan stands up and see it through with your team.",
    offer: 'Two-day technical review',
    steps: [
      [
        'Before we start',
        'Pick one decision, whether it’s a rebuild, a supplier quote or an AI pilot. We’ll agree what evidence would change your mind and who I need to speak to.',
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
    slug: 'workflow',
    title: 'Can AI spot a duplicate?',
    label: 'Agentic workflow',
    area: 'Agentic AI',
    featured: true,
    detail:
      'A catalogue team can now review suggested fixes without checking every field by hand.',
    story: [
      'Two suppliers call the same field Colour and Color. Easy enough. But merge Width and Packed Width and you could be telling someone the size of the box instead of the shelf inside it.',
      'The catalogue team needed to find duplicates across thousands of products without losing useful distinctions. I gave an AI agent tools to inspect the source records, check where each field appears and propose a change in plain English.',
      'The important decision was where to stop. An editor sees what would move or disappear, checks the suggestion and decides whether to go ahead. Their usual permissions still apply.',
    ],
    tools: [
      {
        name: 'Under the bonnet',
        headline: 'How the agent handles a bad suggestion',
        story:
          'A language model can invent a plausible field name. The software checks the proposed edits against the actual catalogue and its rules before showing them to an editor.',
      },
    ],
  },
  {
    slug: 'parts',
    title: 'Which part replaced it?',
    label: 'PIM',
    area: 'Product information management (PIM)',
    featured: false,
    detail: 'A traceable product catalogue for hundreds of thousands of parts.',
    story: [
      'You’ve found the number stamped on the old part. Great. The manufacturer has replaced it twice. Less great.',
      'Across hundreds of thousands of parts, a simple search for the old number could send a customer to a dead end. We brought supplier records into one catalogue and linked each part to the one that replaced it.',
      'Now a search for the original number leads to the current part, with a separate check for the customer’s car. If a result looks wrong, the team can trace it back to the supplier record.',
    ],
  },
  {
    slug: 'listings',
    title: 'Never translate a part number',
    label: 'Generative AI',
    area: 'Generative AI · Text and imagery',
    featured: false,
    detail:
      'Generating and translating product content that a team can check in batches.',
    story: [
      'An English description and a German marketplace listing might sound completely different. They still have to agree on every dimension and part number.',
      'We separated the facts from the writing. The AI can draft a description or translate approved copy using a dictionary for that product category. The software takes protected values straight from the catalogue.',
      'Editors can review a batch before it goes live. If a translation gets worse, they can see which version of the prompt produced it and compare earlier attempts.',
    ],
    tools: [
      {
        name: 'AI image processing',
        headline: 'When three photos in a hundred fail',
        story:
          'If an AI photo editor fails on three images, why upload the other 97 again? We put the photos in a queue, kept each filename tied to its product and gave the team a way to retry just the three that failed.',
      },
    ],
  },
  {
    slug: 'vehicle',
    title: 'Will it fit my car?',
    label: 'Vehicle search',
    area: 'Shopify engineering',
    featured: true,
    detail:
      'One part, tens of thousands of possible vehicle combinations. See how a shopper gets a simple answer.',
    story: [
      'Two cars can be the same model and year but need different boot liners. One has a third row of seats where the other has extra boot space.',
      'One part could fit tens of thousands of vehicle combinations. Shopify’s product field was too small for the list. Dropping a detail like seat count would give some shoppers the wrong answer.',
      'I designed a hashing algorithm that gave each combination a short code. We checked for clashes so the fitment stayed accurate. Shoppers choose their car once and the shop checks its code as they browse.',
    ],
  },
  {
    slug: 'forecasting',
    title: 'Did demand really fall?',
    label: 'Forecasting',
    area: 'Demand forecasting',
    featured: false,
    detail: 'Testing sales forecasts against what actually happened.',
    story: [
      'A product sells out on Tuesday. On Wednesday, sales are zero. A forecast based on sales alone could tell you to order less of a bestseller.',
      'Before trusting a new forecast, the team needed a fair way to compare it with their own plan. We tested a prototype on past trading weeks using only what was known at the time.',
      'That let us see how accounting for stock levels changed the prediction. Planners could also try a promotion without overwriting the agreed forecast.',
    ],
  },
  {
    slug: 'warehouse',
    title: 'One box, three teams',
    label: 'Warehouse software',
    area: 'Systems integration',
    featured: false,
    detail: 'Connecting stock, finance and logistics saved £300,000 a year.',
    story: [
      'When a box leaves the warehouse, stock needs updating, finance needs a record of the sale and the courier needs a destination. Each handover was another place for the records to fall out of sync.',
      'We redesigned the warehouse system around that single event. Connecting inventory, finance and logistics saved the business £300,000 a year.',
    ],
  },
  {
    slug: 'chess',
    title: 'ChessTraining.app',
    label: 'Chess training',
    area: 'Product engineering',
    featured: true,
    detail:
      'Over 5,000 people a month used my chess trainer to practise their openings.',
    story: [
      'You spend an evening studying an opening, sit down for a game and draw a complete blank six moves in. I built ChessTraining.app to give players a way to practise the positions they kept forgetting.',
      'Players could replay their lines, spot where they went wrong and try again. The app reached more than 5,000 monthly active users before I closed it.',
      'I also built the Chess Puzzles API, which handled three million requests a month from developers building their own training tools.',
    ],
  },
  {
    slug: 'checkout',
    title: 'Six months stuck. Fixed in 48 hours.',
    label: 'Shopify checkout',
    area: 'Ecommerce engineering',
    featured: false,
    detail:
      'A Shopify extension cleared a problem that had held up checkout for six months.',
    story: [
      'The business had spent six months trying to resolve a checkout problem. A Shopify extension fixed it in my first two days.',
      'The longer-term question was how to tell whether the next change would help customers. We introduced automated releases, product analytics and A/B tests so the team could compare different versions of the checkout.',
    ],
  },
  {
    slug: 'sites',
    title: 'Where to open the next gym',
    label: 'Customer analytics',
    area: 'Data engineering',
    featured: false,
    detail:
      'Bringing customer records together helped the team choose new locations.',
    story: [
      'Every climbing gym had its own database. If you climbed at two different sites, the business had two separate records of your visits.',
      'That made it hard to tell whether a new gym was attracting new customers or serving existing ones closer to home. We brought the records together, agreed how to count a customer and gave the team reports they could explore themselves.',
      'The team used that analysis to choose new locations as the business doubled its number of gyms.',
    ],
  },
  {
    slug: 'search',
    title: 'Three brands, one platform',
    label: 'Retail websites',
    area: 'Web engineering and advisory',
    featured: false,
    detail:
      'A shared web platform, faster pages and €242,000 in supplier savings.',
    story: [
      'Three retail websites served millions of customers each month. We needed to bring them onto one platform without losing the search traffic each brand depended on.',
      'I led 15 engineers and product owners through the move. Organic traffic recovered and went on to exceed its previous level. The PageSpeed Insights score rose from 30 to 70.',
      'The rebuild was also a chance to rethink site search and what we paid for it. I redesigned search and negotiated €242,000 in supplier savings.',
    ],
  },
]
