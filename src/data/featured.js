// The three projects that best show the work: real products in production.
// Facts come from the résumé (src/assets/docs/*.pdf); keep them in sync with it.
// Bilingual fields are { pt, en }.

export const featured = [
  {
    id: "valise",
    title: "Valise",
    link: "https://valise.app.br/",
    role: { pt: "Desenvolvimento solo", en: "Solo development" },
    metric: { pt: "Offline-first · IA com Claude", en: "Offline-first · Claude AI" },
    problem: {
      pt: "Agências de viagem mandam roteiro, voos e vouchers espalhados em PDF e WhatsApp. O Valise dá a cada viajante um app instalável pelo link, com tudo do roteiro, que funciona sem internet.",
      en: "Travel agencies send itineraries, flights and vouchers scattered across PDFs and WhatsApp. Valise gives each traveler an app installed from a link, with the whole trip, that works offline.",
    },
    decisions: {
      pt: [
        "PWA offline-first com cache: o roteiro abre mesmo sem sinal",
        "Documentos cifrados no aparelho (AES-256), abertos só com a senha de cada viajante",
        "Assistente com Claude e tool calling: responde dúvidas, lança gastos e atualiza pendências",
      ],
      en: [
        "Offline-first PWA with caching: the itinerary opens with no signal",
        "Documents encrypted on the device (AES-256), opened only with each traveler's password",
        "Claude assistant with tool calling: answers questions, logs expenses and updates to-dos",
      ],
    },
    tech: ["PWA", "Claude API", "Cloudflare Workers", "R2", "Python", "FastAPI", "PostgreSQL"],
  },
  {
    id: "vitalis",
    title: "Vitalis Saúde Mental",
    link: null, // private client project
    role: { pt: "Freelancer, solo · 2026", en: "Freelance, solo · 2026" },
    metric: { pt: "Entregue em produção", en: "Shipped to production" },
    problem: {
      pt: "Plataforma de saúde mental que conecta pacientes, profissionais, empresas parceiras e administradores. Fiz o ecossistema inteiro, do levantamento de requisitos à publicação.",
      en: "Mental health platform connecting patients, professionals, partner companies and admins. I built the whole ecosystem, from requirements to release.",
    },
    decisions: {
      pt: [
        "API REST, back-office web e app mobile num só ecossistema",
        "Controle de acesso por papéis para os quatro perfis",
        "Pagamentos com Stripe, prescrição digital (Memed) e BI com Metabase via ETL",
      ],
      en: [
        "REST API, web back-office and mobile app as one ecosystem",
        "Role-based access control for the four kinds of user",
        "Stripe payments, digital prescriptions (Memed) and Metabase BI fed by ETL",
      ],
    },
    tech: ["Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "React", "React Native"],
  },
  {
    id: "kassist",
    title: "k-assist",
    link: null, // internal to Konecta
    role: { pt: "Konecta · reescrita e arquitetura", en: "Konecta · rewrite and architecture" },
    metric: { pt: "~50 mil chamadas/dia · 90 serviços", en: "~50k calls/day · 90 services" },
    problem: {
      pt: "Gateway de IA usado por 90 serviços da empresa, preso à API beta de Assistants da OpenAI, que foi descontinuada. Reescrevi o gateway e tirei a dependência de um único fornecedor.",
      en: "AI gateway used by 90 company services, tied to OpenAI's beta Assistants API, which was discontinued. I rewrote it and removed the single-vendor dependency.",
    },
    decisions: {
      pt: [
        "Roteamento entre OpenAI, Gemini e Claude com fallback",
        "Custo, cota e tokens controlados por consumidor, com observabilidade",
        "Streaming, tool calling no padrão MCP e base de conhecimento (RAG)",
      ],
      en: [
        "Routing across OpenAI, Gemini and Claude with fallback",
        "Cost, quota and tokens tracked per consumer, with observability",
        "Streaming, MCP-style tool calling and a knowledge base (RAG)",
      ],
    },
    tech: ["Python", "PHP", "OpenAI", "Gemini", "Claude", "MCP", "RAG"],
  },
];
