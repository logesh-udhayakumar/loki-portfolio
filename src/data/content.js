// Keep this in step with the CV in /public.
export const resumeFile = '/Logesh_Udhayakumar_CV.pdf';

export const experience = [
  {
    title: 'AI Chatbot for Database Access (Text-to-SQL)',
    points: [
      'Built an LLM-powered chatbot that lets non-technical users query production databases in plain English.',
      'Integrated LLM APIs to turn questions into validated SQL, with results shown in a chat UI.',
      'Added role-based access control, query validation and rate limiting to protect production data.'
    ],
    tech: ['LLM APIs', 'Text-to-SQL', 'RBAC']
  },
  {
    title: 'PHP-to-React Migration',
    points: [
      'Led the migration of a legacy PHP monolith to a React.js frontend using AI tools and agents, keeping feature parity.',
      'Broke tightly coupled PHP views into reusable React components.',
      'Defined REST API contracts with the backend team so the frontend no longer depends on server-side rendering.'
    ],
    tech: ['React.js', 'PHP', 'REST APIs']
  },
  {
    title: 'Loan Module',
    points: [
      'Designed and built farmer credit management: eligibility engine, loan types and interest calculation.',
      'Automated the loan workflow, reducing manual processing time by 30%.',
      'Reduced query latency by 20% through targeted PostgreSQL indexing and query rewriting.'
    ],
    tech: ['PostgreSQL', 'JavaScript']
  },
  {
    title: 'Farmer Registration & Accessible UI',
    points: [
      'Built a multi-step onboarding flow covering crop details, buying/selling integration and document validation.',
      'Built responsive interfaces for farming communities with low digital literacy.',
      'Added auto-fill and real-time calculations to make long forms faster to complete.'
    ],
    tech: ['React.js', 'JavaScript', 'Accessibility']
  }
];

export const projects = [
  {
    title: 'Klear View',
    image: '/projects/klearview.webp',
    alt: 'Klear View vendor list with search, status filters and masked tax IDs',
    desc: 'A vendor management app with onboarding, approvals, payment records, bulk Excel upload and Google sign-in.',
    story: [
      ['Problem', 'Vendor records hold PAN, GST and bank details, so admins, vendors and guests must each see only what they are allowed to.'],
      ['Decision', 'The browser cookie only proves who you are. The server reads your role from the database on every request, so a role change or a block works at once. It costs an extra query each time.'],
      ['Hard part', 'Limiting sign-up code guesses. Serverless requests can reach different servers, so a count kept in memory can be bypassed. I store it in the database and count each attempt before checking the code, so parallel guesses cannot share one attempt.'],
      ['Result', 'Guests can explore the live app with sensitive details masked. Automated tests run on every push with GitHub Actions.']
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Supabase', 'Tailwind CSS'],
    note: 'Guest login available',
    github: 'https://github.com/logesh-udhayakumar/klearview',
    demo: 'https://klearview.vercel.app/',
    color: '#b98aff'
  },
  {
    title: 'Aria - AI Chatbot',
    image: '/projects/aria.webp',
    alt: 'Aria answering a question about database indexes',
    desc: 'An AI chatbot that streams replies in real time and remembers the conversation.',
    story: [
      ['Problem', 'An AI provider can fail or hit its limit at any time, even halfway through an answer.'],
      ['Decision', 'Replies are streamed with Server-Sent Events, because data only needs to flow one way, from server to browser. That is simpler than WebSockets.'],
      ['Hard part', 'Switching providers in the middle of an answer. The server sends a "fallback" event, the browser clears the half-written text, and Groq answers from the start, so two answers never get mixed.'],
      ['Result', 'If Gemini fails, the user gets Groq\'s answer instead of an error. Next step: move the rate limiter to Redis, because each server counts separately today.']
    ],
    tech: ['Next.js', 'TypeScript', 'Gemini API', 'Groq API'],
    note: 'No login needed',
    github: 'https://github.com/logesh-udhayakumar/aria-chatbot',
    demo: 'https://aria-chatbot-eta.vercel.app/',
    color: '#ff5cad'
  },
  {
    title: 'Weather Dashboard',
    image: '/projects/weather.webp',
    alt: 'Weather Dashboard showing current weather for Chennai and saved cities',
    desc: 'A weather app with forecasts, user accounts, saved cities and search history.',
    story: [
      ['Problem', 'Many people search the same cities, and calling the weather service every time is slow and uses up the API limit.'],
      ['Decision', 'Redis keeps current weather for 10 minutes and forecasts for 30. Data can be a few minutes old, which is fine for weather.'],
      ['Hard part', 'Making sure the cache can never break the app. If Redis is down or takes longer than 1.5 seconds, the app skips it and calls the weather service directly.'],
      ['Result', 'Repeat searches skip the weather service, and each user sees only their own search history.']
    ],
    tech: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Redis', 'NextAuth'],
    note: 'Guest login available',
    github: 'https://github.com/logesh-udhayakumar/weather_dashboard',
    demo: 'https://weatherboard-ecru.vercel.app/',
    color: '#00f0ff'
  }
];

export const skills = [
  { category: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'SQL', 'HTML5', 'CSS3', 'Java (for DSA)'] },
  { category: 'Frontend', items: ['React.js', 'Next.js', 'Tailwind CSS', 'Bootstrap', 'Responsive Web Design'] },
  { category: 'Backend', items: ['Node.js', 'PHP', 'REST APIs', 'FastAPI (with Apache NiFi)', 'Authentication', 'Role-Based Access Control'] },
  { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Supabase', 'Prisma ORM', 'Schema Design', 'Query Optimization'] },
  { category: 'AI & LLM', items: ['LLM API Integration (Gemini, Groq)', 'Text-to-SQL', 'Prompt Engineering', 'Claude Code', 'GitHub Copilot'] },
  { category: 'Tools & Platforms', items: ['Git', 'GitHub Actions', 'Vercel', 'Vitest', 'Postman', 'Jira', 'Liquibase', 'Apache NiFi'] }
];
