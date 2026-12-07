// Texto em inglês, com as mesmas chaves de site.ts. Imagens, links e layout vêm de lá; aqui só o texto.
// Projetos: um objeto por slug; decisões e legendas na mesma ordem do português (o build reclama se faltar algo).
// Depoimentos: o texto original fica em site.ts e não muda; `quote.text` aqui é a tradução, exibida como tal.

export const site = {
  role: 'Product designer, UX/UI',
  city: 'Blumenau, Brazil',
  status: 'I am open to new projects and also happy to talk about roles at companies',
  description:
    'Lucas Schünemann, product designer in Blumenau, Brazil. Digital products, design systems and websites for startups, SaaS and B2B companies, from research to an interface ready to build.',
};

/** mesma ordem de `services` em site.ts */
export const services = [
  {
    title: 'Product and UX/UI',
    text: 'Screens and flows for SaaS and data platforms. Includes research, information architecture, a prototype and the final interface in Figma, ready for your team to build.',
    from: 'R$ 8k',
  },
  {
    title: 'Design systems',
    text: 'Components, tokens and documentation that keep several products consistent, so the team stops re-deciding what has already been decided.',
    from: 'R$ 15k',
  },
  {
    title: 'Websites and landing pages',
    text: 'Company websites and sales pages, built in Framer or directly in code, and published on your domain. A landing page usually takes less than 20 days.',
    from: 'R$ 2k',
  },
];

export const process = [
  { title: 'Conversation', text: 'I learn about the business, who will use it and what needs to change. Scope and timeline come out of this.' },
  { title: 'Structure', text: 'I define what goes in, in what order and why, before drawing the screens.' },
  { title: 'Interface', text: 'Design and prototype in Figma. Websites can go straight to Framer or code. You see and comment at every stage.' },
  { title: 'Delivery', text: 'Screens and specs delivered to the development team, or the site published on your domain.' },
];

export const bio = [
  "I'm a product designer focused on UX/UI with more than five years of experience, and co-founder and CPO of neth!, a startup that makes videos about mental health.",
  'At neth! I handle product direction, Figma prototyping, the roadmap and managing the development team.',
  'At Área Central, as a UX/UI designer, I led the creation of Acronos, a design system that unified the patterns of several products and shortened the path to development. I also restructured the document viewing flow of one of the platforms, which increased task completion.',
  'Before design I was a frontend developer, and I still build some of the websites I design in code.',
  'Alongside that I take on freelance projects, mostly B2B data platforms and websites. I work on each one from research to delivery.',
];

export const facts: [string, string][] = [
  ['Education', 'Interaction Design Foundation'],
  ['Based in', 'Blumenau, Santa Catarina, Brazil'],
  ['Time zone', 'GMT-3'],
  ['Tools', 'Figma, Framer and code'],
];

export type ProjectText = {
  when: string;
  type: string;
  service: string;
  /** só quando o nome do cliente muda (ex.: projeto pessoal) */
  client?: string;
  industry: string;
  tools: string;
  role?: string;
  duration?: string;
  summary: string;
  challenge: string[];
  decisions: { title: string; text: string; caption?: string }[];
  process?: { text: string; captions?: string[] };
  /** legendas de `system`, na mesma ordem */
  system?: string[];
  result?: string[];
  /** tradução do depoimento e o cargo em inglês; o original não sai de site.ts */
  quote?: { text?: string; role: string };
  retro?: string;
  /** legendas de `images`, na mesma ordem */
  images: string[];
};

export const projects: Record<string, ProjectText> = {
  yi: {
    when: 'December 2026',
    type: 'Web',
    service: 'Brand, design and development',
    client: 'Personal project',
    industry: 'Tea, online shop (fictional brand)',
    tools: 'HTML, CSS and JavaScript, with GSAP, on Vercel',
    role: 'Solo project: brand, design and code',
    summary: "Website for a fictional Chinese tea brand, where the leaf's oxidation sets the line, the lettering and the color of each product.",
    challenge: [
      'People who are new to Chinese tea find six difficult names and no clue about what changes from one to the next. The site had to show that difference before anyone read a description.',
      'yī is a study. The teas, places and brewing times are real; the shop and the prices are made up, and the site itself says so.',
    ],
    decisions: [
      {
        title: 'One number sets the design',
        text: 'The teas are ordered by oxidation, which is how much the leaf reacted with the air before it was fired: from 10% for Longjing to 76% for Lapsang. That number sets the height of the line on each canister. The weight of the lettering, from 200 to 800, and the color, from green to oxblood, follow the same order. You can compare two teas just by looking.',
        caption: 'The shelf: the line rises, the lettering gets heavier and the color darkens from the first tea to the last.',
      },
      {
        title: 'The screen becomes the cup',
        text: 'Each tea has a right time for the first steep, which is hard to remember when it is only a number on a label. Here you pick a tea, hold down the mouse button and let go when you think it is ready. The color rises in real time toward the line that marks the right moment, and the site tells you whether the cup came out weak, right or bitter. On the phone and the keyboard, a button does the same.',
        caption: 'The first steep of Da Hong Pao, in real time: ten seconds at 95 °C.',
      },
      {
        title: 'The same rule in English and Chinese',
        text: 'The whole site exists in both languages, with prices in dollars in one and in yuan in the other. The names in Chinese characters use the same weights as the names in Latin letters, so the scale still reads when the language changes.',
        caption: 'The same card in both languages: Longjing with the thinnest lettering on the scale and its line at 10%.',
      },
    ],
    process: {
      text: 'I started with the brand. A kit brought together the three rules (weight, line and color), the logo, the tokens in CSS and JSON and the data for the six teas in a single file. The site was built on top of it: each section reads the color, weight and line of the tea it is showing. The photos are from Unsplash.',
    },
    images: [
      'The opening: the six canisters in order of oxidation, each with its own line.',
      'On the phone, the columns of the shelf become horizontal bands, in the same order.',
    ],
  },
  neth: {
    when: 'In progress',
    type: 'Product',
    service: 'Product direction',
    industry: 'Mental health, health education',
    tools: 'Figma',
    role: 'Co-founder and CPO: product direction, prototypes, roadmap and managing the development team',
    summary: 'Short videos about mental health, made by health professionals, for individuals, companies and private practices.',
    challenge: [
      'Anyone trying to understand their own mental health online runs first into opinions and easy promises, in a format built to hold attention. neth! had to be easy to watch and have a source for what it says, without adding to anyone\'s screen time.',
    ],
    decisions: [
      {
        title: 'Short videos, no infinite feed',
        text: 'The format is the short video. There is no infinite feed, no ads and no screen-time goal: people pick a playlist by topic, watch and leave. Short assessments show progress in numbers.',
        caption: 'On the phone: the opening, the playlists by topic and the ad-free space.',
      },
      {
        title: 'A name and a license on every video',
        text: 'Every video has a technical lead with a name, credentials and a professional council registration, and the script is reviewed before recording. The site shows that whole path, including the points where a video can be stopped.',
        caption: 'The method on the home page itself: a topic with a source, a name and a registration, review before the camera.',
      },
      {
        title: 'The account belongs to the viewer',
        text: "The same catalog reaches people in three ways: the individual subscription, the company plan, which covers the information and prevention stage of NR-01 (Brazil's workplace health and safety rule), and neth! Clínica, where a professional invites up to 14 patients. In every case, the account belongs to the person using it. HR sees team numbers, not which videos each person watched; the professional grants access but does not monitor the patient.",
        caption: 'For companies: what HR sees and what it does not, side by side.',
      },
    ],
    images: [
      'The opening, with Janeth: the character who welcomes people and appears in the heaviest topics, where text alone would make the screen too harsh.',
    ],
  },
  acronos: {
    when: 'February 2025',
    type: 'Interface, design system',
    service: 'Design system',
    industry: 'Software',
    tools: 'Figma, design tokens, Framer',
    role: 'Led its creation, from foundations to documentation',
    summary: "A design system for consistency across Área Central's digital products.",
    challenge: [
      'Before Acronos, each team at Área Central built its own components. The small differences between them piled up into friction, between products and between design and development.',
    ],
    decisions: [
      {
        title: 'Foundations before components',
        text: 'The first version started with the foundations: color families, typography, spacing and effects, with light and dark themes from the start. Components are built on top of them.',
        caption: 'Color: the brand families in scales, from the darkest shade to the lightest.',
      },
      {
        title: 'Few options, well named',
        text: 'Every option the system offers is one more decision for the team. That is why there are only two shadow styles, and buttons are organized along three axes: hierarchy, color and state.',
        caption: 'Buttons: variations in hierarchy, color and state.',
      },
      {
        title: 'Documentation outside Figma',
        text: 'The documentation is on an open website. Designers and developers can find a component, see a preview and read how to use it without opening Figma. A changelog records what changed in each version.',
        caption: 'The component index, each one with its own preview.',
      },
    ],
    process: {
      text: "The starting point was reference systems such as IBM's Carbon and Nuvemshop's Nimbus, adapted for SaaS products and designed for the phone first. Today there are four style guides and twelve documented components, from navigation to forms and tables.",
    },
    quote: {
      text: 'Before Acronos, each team solved the same component its own way. Lucas organized the foundations and documented everything in one place that design and development actually use. We stopped re-deciding what had already been decided.',
      role: 'Product Manager at Área Central',
    },
    images: [
      'The documentation in the dark theme: side navigation with style guides and components, and shortcuts to the most used ones.',
      'The same start page in the light theme.',
      'On the phone, the documentation becomes a single column, with the menu collapsed.',
    ],
  },
  traveldone: {
    when: 'First version in 2025, current one in 2026',
    type: 'Web',
    service: 'Landing page',
    industry: 'Online course',
    tools: 'HTML, CSS and JavaScript, on Vercel',
    role: 'Design and development',
    summary: 'Sales page for a course on planning family trips.',
    challenge: [
      'TravelDone is an online course on saving money, finding deals, using miles and building itineraries, taught by a couple who have traveled as a family for more than 15 years. The page had to show right away who teaches, who it is for and how much it costs.',
    ],
    decisions: [
      {
        title: 'Price, access and guarantee before you scroll',
        text: 'Right below the buy button are the three answers that decide the purchase: one year of access, a seven-day guarantee and 10 installments of R$ 27.70. On the phone, a bar with the price, the guarantee and the button follows the scroll.',
        caption:
          'On the phone: the opening, who the course is for and the price. The bar with the guarantee and the buy button stays fixed at the bottom of the screen.',
      },
      {
        title: "The family's trips as proof",
        text: "Instead of stock photos, fifteen of the couple's trips, from Barcelona to Fortaleza, move sideways as the page scrolls, with the place written under each photo and a counter from 01 to 15.",
        caption: 'The trip gallery: the page holds still and the photos run sideways.',
      },
      {
        title: 'Testimonials with the original conversation',
        text: 'Both testimonials appear next to a screenshot of the message in which the student wrote them. Readers can see where each sentence came from.',
        caption: 'What the students said, each sentence with a screenshot of the conversation.',
      },
    ],
    process: {
      text: 'The first version was built in Framer in 2025. The current one was rebuilt from scratch in HTML, CSS and JavaScript, with payments through Hotmart.',
    },
    quote: {
      text: 'The new page shows who we really are: our trips, the price and the guarantee, without looking like a course ad. Lucas understood what we wanted before we knew how to explain it.',
      role: 'creators of TravelDone',
    },
    images: [
      'The opening: the promise, who teaches and, right below the button, access, guarantee and installments.',
      'The price as a ticket: what comes with the course on one side, the seven-day guarantee on the other.',
    ],
  },
  acompanha: {
    when: '2025 to 2026',
    type: 'Product',
    service: 'Product design',
    industry: 'Building materials',
    tools: 'Figma',
    role: 'UX/UI for the whole product, from discovery to delivery, with Rodrigo de Moraes as PM',
    summary: 'A SaaS that shows building materials stores whether they are buying well.',
    challenge: [
      'A building materials store buys all the time, but does not always know whether it bought well. Acompanha tracks regional market prices and demand and compares them with what the store actually paid. I designed the product from discovery onward, and its core is already live.',
      'The screens here use made-up data.',
    ],
    decisions: [
      {
        title: 'The store and the region in the same card',
        text: 'The product screen went through several versions before reaching this one. Someone deciding on a purchase wants to know whether the price they paid is good, and that can only be answered by comparison. The price analysis card puts the store\'s price range right above the region\'s, with the volume of each, and switches between best purchase, trend and last purchase without leaving the screen.',
        caption: 'The store\'s price range and the region\'s, one above the other.',
      },
      {
        title: 'A simulator instead of a scenario',
        text: "Brazil's tax reform replaces IPI, PIS and COFINS with CBS, and ICMS and ISS with IBS. Instead of showing a fixed scenario of that transition, the credits area has a simulator on the screen itself: the store changes the CBS and IBS rates and immediately sees the credit it would get that month, next to the actual credit.",
        caption: 'The My store screen scrolls down to the simulator: the CBS and IBS rates are editable, and the simulated credit sits next to the actual one.',
      },
      {
        title: 'Margin and markup side by side',
        text: 'Margin and markup start from the same cost and give different numbers, and mixing them up makes a store sell below what it planned. The calculator lets the store choose the cost basis (the lowest, the highest or a manual one), suggests the margin range for the category and shows the selling price, the margin and the markup together. A help button explains the difference with both formulas and when to use each.',
        caption: 'The margin calculator and, next to it, the explanation of gross margin and markup.',
      },
    ],
    process: {
      text: 'I organized the Figma file so that development and product could find everything without asking. Each screen carries its address in its name (page, section and screen, such as 06.3.02), each section has a status label (draft, in review, ready for dev, implemented) and components follow the names used in Vuetify, the framework in the code. A documentation page explains these rules.',
      captions: [
        'The address rule, in the file documentation.',
        'The status labels: only what is ready for dev goes into the code.',
      ],
    },
    quote: {
      text: 'Lucas took a dry subject like the tax reform and turned it into a simulator that store owners understand. The product screen went back and forth several times until it was simple, and he never got attached to the first version.',
      role: 'Product Manager',
    },
    system: [
      'Acompanha\'s icons, in a grid.',
      'Buttons in six types and three states, status and opportunity tags, category chips and the filter.',
      'A module built from these components: price and purchase seasonality across the year.',
    ],
    images: [
      'The product screen: price, the store\'s and the region\'s position, purchase mix and price analysis.',
      'On the phone, the product screen and the base product screen, in one column.',
    ],
  },
  acerta: {
    when: '2026',
    type: 'Product',
    service: 'Product design',
    industry: 'Building materials',
    tools: 'Figma',
    role: 'UX/UI for the whole product, from discovery to delivery, with Rodrigo de Moraes as PM',
    summary: 'Market intelligence for building materials manufacturers, built on what stores buy.',
    challenge: [
      'A building materials manufacturer sells to stores but cannot see what happens next: how much of the market is theirs, where they are losing ground, who leads each category. Acerta answers that with the stores\' purchase invoices. I designed the product from discovery onward, and it is live.',
      'The screens here use made-up data.',
    ],
    decisions: [
      {
        title: 'A view that narrows one level at a time',
        text: 'A manufacturer usually asks about one state, one category or one product. The analysis starts at the national view and goes down one level with each click on the map or the list: state, category, classification. The path stays at the top of the screen, and each level becomes a tag that can be removed with one click, so you can go back without rebuilding the view.',
        caption: 'From the national view to São Paulo, to floors and porcelain tiles and to glazed porcelain, one level at a time, with the path at the top of the screen.',
      },
      {
        title: "The manufacturer's brands in color, competitors without names",
        text: "The data comes from what stores buy, so it includes competitors' brands. In the share charts, the manufacturer's brands appear in color and by name, and the others become Competitor 1, 2 and 3, as dashed lines. The manufacturer sees its own position without seeing the name of whoever is ahead.",
        caption: "Monthly share: three of the manufacturer's brands in color and three anonymous competitors.",
      },
      {
        title: 'Each filter says what it changes',
        text: "The filters apply to every screen and change the result a lot: comparing with all competitors or only direct ones, with all stores or only the manufacturer's customers. So each option carries a line that explains what it includes, and anything outside the plan shows a lock instead of disappearing from the list.",
        caption: 'The brand drawer slides in over the analysis, and each option says what it counts.',
      },
    ],
    process: {
      text: 'Every new behavior leaves Figma with a note for development next to the screen. In the first version of the quantity metric, the note says that value is the default, that the choice holds when you switch classification and that, in a classification without quantity data, the screen goes back to value and shows a warning.',
      captions: ['The first version of the switch between value and quantity, with the behavior note next to it.'],
    },
    system: [
      'Acerta\'s icons, in a grid.',
      'Buttons, closed and applied filters, state, month and price range chips, selection, brand and status tags.',
      'A module built from these components: a base product\'s distribution and the SKUs linked to it.',
    ],
    images: [
      'The analysis of one classification: market, distribution and presence by state.',
      'The market radar: in how many stores each brand leads, and how stores buy, directly or through distributors.',
    ],
  },
  von: {
    when: 'August to October 2026',
    type: 'Personal project',
    service: 'Concept, design and development',
    client: 'Personal project',
    industry: 'Interactive portfolio',
    tools: 'TypeScript, three.js, Web Audio, Vite',
    role: 'Solo project: concept, design, code and sound',
    summary: 'A portfolio you walk through: a 3D gallery on floating islands, with each project shown as a sculpture.',
    challenge: [
      'I wanted to know if I could make a portfolio you walk through without it weighing more than a regular website. In VON, a chrome figure walks across white islands above a sea of clouds, and each project is shown in a room, as a sculpture, with a plaque that opens the full case.',
    ],
    decisions: [
      {
        title: 'Two eras on the same screen',
        text: 'The world is rendered small and scaled up without smoothing, with the jagged edges of early 2000s CGI: graphics card demos, Frutiger Aero, the Aqua of the first Mac OS X versions and DVD menus. The interface on top is the opposite: sharp, in frosted glass, with the grid and hierarchy of Swiss design.',
        caption: 'The Acronos room: the modular sculpture and the plaque with the case summary.',
      },
      {
        title: 'Nothing to download',
        text: 'No image, 3D model or audio file is loaded. The sculptures are generated in code, the music is generative and the sound effects are synthesized on the fly with Web Audio. The whole site weighs about 185 kB gzipped.',
        caption: 'A walk by day, by night and through the glass tube up to the hill. Everything on screen is generated in code, on the spot.',
      },
      {
        title: 'Walking is optional',
        text: 'Those who walk find more: NPCs who talk, an arcade with a real game, a pond, a lookout and a garden with guided breathing. Those in a hurry open the catalog and go straight to any room. Without WebGL, the gallery opens as a list and can still be browsed.',
        caption: 'The catalog: the six works and the other rooms, one click away.',
      },
    ],
    images: [
      'The entrance: the whole gallery appears in the background before you go in.',
      'The full case opens full screen, with the images on a monitor.',
      'On the phone: tap the ground to walk, pinch to zoom.',
    ],
  },
  'wf-odontologia': {
    when: 'First version in 2025, current one in 2026',
    type: 'Web',
    service: 'Website',
    industry: 'Dentistry',
    tools: 'HTML, CSS and JavaScript, on Vercel',
    role: 'Design and development',
    summary: 'Website for a dental clinic with two locations in the Alto Vale do Itajaí region.',
    challenge: [
      'WF has two clinics, in Braço do Trombudo and in Rio do Sul, and covers every specialty. The first version of the site, built in Framer, opened with "Encontre sua Meta." ("Find your Goal."), a line that said none of this. The second had to say what the clinic does and where, and take each person to the WhatsApp of the right location.',
    ],
    decisions: [
      {
        title: 'What and where, in the first line',
        text: 'The opening now states the service and the region: complete dentistry in the Alto Vale do Itajaí, with the two cities just above. It is the same information as the page title, which is what appears in search results.',
        caption: 'Left, the first version, in Framer; right, the current one.',
      },
      {
        title: 'Every specialty, without changing clinics',
        text: 'What sets the clinic apart is that it covers every area, so the whole treatment stays with the same team. The eight specialties become a list that opens one at a time, for anyone who wants to know what each one includes.',
        caption: 'The specialties, from general dentistry to pediatric dentistry.',
      },
      {
        title: 'One WhatsApp per location',
        text: 'Each clinic has its own card, with phone, WhatsApp and map, and the closing section asks you to pick a location before opening the chat. On the phone, the booking button stays fixed at the bottom of the screen.',
        caption: 'The two locations, each with its own WhatsApp and map.',
      },
    ],
    process: {
      text: 'The first version was built in Framer in 2025 and is still online. The second was rebuilt from scratch in HTML, CSS and JavaScript, with the copy rewritten section by section and a step-by-step of the patient care process: contact, assessment, plan and follow-up.',
    },
    quote: {
      text: 'Now the site says in one line what the clinic does and where, and each patient lands on the WhatsApp of the right location. It looks like the clinic: serious, but not cold.',
      role: 'dentists at WF Odontologia',
    },
    images: [
      'The opening: what the clinic does, where it is and its Google rating.',
      'On the phone, the booking button follows the scroll. On the previous version, almost nine in ten visits came from phones, most of them from Instagram (Framer Analytics, September to October 2026).',
    ],
  },
  'pf-advogados': {
    when: 'January 2024',
    type: 'Web',
    service: 'Website',
    industry: 'Law, real estate law',
    tools: 'Framer',
    role: 'Design and build in Framer',
    summary: 'Company website for a law firm in Rio do Sul.',
    challenge: [
      'People looking for a lawyer arrive with a problem and little patience for reading. The site had to look serious from the first screen and lead the person to a conversation with the firm, with no detours.',
    ],
    decisions: [
      {
        title: 'A single path',
        text: 'Every section ends in the same place: a WhatsApp conversation. The button appears in the opening, stays fixed in the corner of the screen while scrolling and comes back at the end. For a small firm, it is the channel the client already has open.',
        caption: 'On the phone, the WhatsApp button follows the scroll from start to finish.',
      },
      {
        title: 'Services that describe situations',
        text: 'Each of the six practice areas gets a short card, with the name of the area and, right below, the situations it covers: a property without a deed, an unregistered building, a dispute with the condominium. Visitors recognize their own case in the description before they know the legal term.',
        caption: 'The practice areas: buying and selling, contracts, regularization, leases, possession and condominiums.',
      },
      {
        title: 'Questions answered before the call',
        text: 'Ten frequently asked questions, written the way a client would ask them, answered one at a time. Right after them come the Google reviews, in the words of people the firm has already helped.',
        caption: 'The frequently asked questions, opened one at a time.',
      },
    ],
    result: [
      'The site was first built for defending drivers with a suspended license. When the firm moved into real estate law, the same section structure (services, about us, questions and reviews) took the new content.',
    ],
    quote: {
      text: 'A law firm lives on trust, and the site conveys that from the first screen. It is easy to navigate and takes the client straight to a conversation with us.',
      role: 'Passig & Firmino Advogados',
    },
    images: ['The opening: what the firm does in one sentence and the button to talk to a lawyer.'],
  },
  real: {
    when: '2026',
    type: 'Web',
    service: 'Landing page',
    industry: 'Psychology, clinical mentoring',
    tools: 'Framer',
    role: 'Design and build in Framer',
    summary: 'Landing page for Real, a clinical mentoring program for psychologists.',
    challenge: [
      'Real is a mentoring program for psychologists who know what to do but need help with how to do it in session. The page had to explain a long program, with live meetings and recorded content, and lead those who see themselves in it to the waitlist.',
    ],
    decisions: [],
    quote: {
      text: 'Lucas turned a long program, full of details, into a page that reads calmly and leads straight to the waitlist. The way we talk to our students.',
      role: 'psychologist and mentor at Real',
    },
    images: [
      'The opening: what Real is in one sentence and the way to the waitlist.',
      'The two mentors and what the mentoring includes, from commented sessions to group exchanges.',
      'On the phone: the opening, what Real is and who it is for. Phones bring almost nine in ten visits (Framer Analytics, September to October 2026).',
    ],
  },
};
