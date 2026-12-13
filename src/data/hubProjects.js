// Curated projects shown on the hub island.
// ease: 1 = opens in the browser, 2 = runs with an API key, 3 = download & install, 4 = code to study
// status keys map to hub.status.* in i18n.

const gh = (repo) => `https://github.com/skti-dev/${repo}`;

export const districts = {
  sis: {
    projects: [
      {
        id: "aurea",
        title: "Aurea",
        desc: {
          pt: "SaaS multi-tenant em monólito modular, com um módulo de agendamento extenso.",
          en: "Multi-tenant SaaS as a modular monolith, with an extensive scheduling module.",
        },
        ease: 4,
        status: "wip",
        links: [{ kind: "repo", url: gh("aurea-ecossytem") }],
      },
      {
        id: "oficina",
        title: "Oficina App",
        desc: {
          pt: "Gestão de oficina mecânica: orçamentos, pedidos e clientes. App mobile + API.",
          en: "Auto repair shop manager: quotes, orders and customers. Mobile app + API.",
        },
        ease: 4,
        status: "wip",
        links: [
          { kind: "app", url: gh("oficina-app-frontend") },
          { kind: "api", url: gh("oficina-app-backend") },
        ],
      },
      {
        id: "ecommerce",
        title: "E-commerce",
        desc: {
          pt: "Loja com painel admin, frete e Pix. Frontend + backend.",
          en: "Online store with admin panel, shipping and Pix. Frontend + backend.",
        },
        ease: 4,
        status: "incomplete",
        links: [
          { kind: "front", url: gh("ecommerce-frontend") },
          { kind: "back", url: gh("ecommerce-backend") },
        ],
      },
      {
        id: "weather",
        title: "Weather Worker",
        desc: {
          pt: "Cloudflare Worker com cron a cada 5 minutos, KV e endpoint de consulta.",
          en: "Cloudflare Worker with a 5-minute cron, KV and a query endpoint.",
        },
        ease: 2,
        status: "example",
        links: [{ kind: "repo", url: gh("weather-cloudflare-worker") }],
      },
    ],
  },
  ia: {
    projects: [
      {
        id: "chatbots",
        title: "Chatbots com RAG",
        desc: {
          pt: "Bots de Telegram e web que respondem a partir de uma base de conhecimento. Fácil de adaptar.",
          en: "Telegram and web bots that answer from a knowledge base. Easy to adapt.",
        },
        ease: 2, // demo offline: needs a Groq key and a current model
        status: "incomplete",
        links: [
          { kind: "demo", url: "https://skti-dev-python-chatbot.streamlit.app/" },
          { kind: "web", url: gh("python-chatbot") },
          { kind: "telegram", url: gh("python-telegram-bot") },
        ],
      },
      {
        id: "summary",
        title: "Resumo de sites",
        desc: {
          pt: "Cole a URL e receba um resumo gerado por IA, com guardrails e chat sobre o artigo.",
          en: "Paste a URL and get an AI summary, with guardrails and chat about the article.",
        },
        ease: 2,
        status: "working",
        links: [{ kind: "repo", url: gh("website-summary") }],
      },
      {
        id: "coc",
        title: "CoC Insights",
        desc: {
          pt: "Assistente de Clash of Clans: manda um print e recebe estratégias.",
          en: "Clash of Clans assistant: send a screenshot and get strategies.",
        },
        ease: 2,
        status: "working",
        links: [{ kind: "repo", url: gh("coc-insights") }],
      },
      {
        id: "cars",
        title: "Identificador de carros",
        desc: {
          pt: "Classifica marca e modelo a partir de uma foto, com ResNet50.",
          en: "Classifies make and model from a photo, using ResNet50.",
        },
        ease: 3, // no API key needed; download the model and run
        status: "experiment",
        links: [{ kind: "repo", url: gh("identificacao-de-carros") }],
      },
    ],
  },
  jog: {
    projects: [
      {
        id: "fronteira",
        title: "Fronteira Partida",
        desc: {
          pt: "Mod de aventura para Minecraft (Fabric) com chefes únicos, segredos e história.",
          en: "Minecraft adventure mod (Fabric) with unique bosses, secrets and a story.",
        },
        ease: 3,
        status: "wip",
        links: [{ kind: "repo", url: gh("Fronteira-Mod") }],
      },
      {
        id: "nomad",
        title: "Mods do Nomad Drive",
        desc: {
          pt: "Mods BepInEx feitos para co-op, publicados no Nexus.",
          en: "BepInEx mods made for co-op, published on Nexus.",
        },
        ease: 3,
        status: "working",
        links: [{ kind: "repo", url: gh("Nomad-Drive-mods") }],
      },
      {
        id: "skate",
        title: "Skate Dice",
        desc: {
          pt: "Gerador de manobras de skate aleatórias.",
          en: "Random skate trick generator.",
        },
        ease: 1,
        status: "working",
        links: [
          { kind: "demo", url: "https://skate-dice.vercel.app/" },
          { kind: "repo", url: gh("skate-dice") },
        ],
      },
      {
        id: "jsgame",
        title: "Jogo em JavaScript",
        desc: {
          pt: "Jogo de navegador feito só com JavaScript puro.",
          en: "Browser game made with plain JavaScript.",
        },
        ease: 1,
        status: "working",
        links: [
          { kind: "demo", url: "https://skti-dev.github.io/vanilla-js-game/" },
          { kind: "repo", url: gh("vanilla-js-game") },
        ],
      },
    ],
  },
  edu: {
    projects: [
      {
        id: "bncc",
        title: "Suíte BNCC",
        desc: {
          pt: "App gamificado de questionários BNCC, com API e gerador de questões por IA.",
          en: "Gamified BNCC quiz app, with an API and an AI question generator.",
        },
        ease: 3,
        status: "working",
        links: [
          { kind: "app", url: gh("bncc-frontend") },
          { kind: "api", url: gh("bncc-backend") },
          { kind: "generator", url: gh("question-generator") },
        ],
      },
      {
        id: "pokedex",
        title: "Pokédex",
        desc: { pt: "Pokédex em Angular.", en: "Pokédex in Angular." },
        ease: 1,
        status: "study",
        links: [
          { kind: "demo", url: "https://skti-dev.github.io/pokedex-angular/" },
          { kind: "repo", url: gh("pokedex-angular") },
        ],
      },
      {
        id: "tictactoe",
        title: "Jogo da velha",
        desc: { pt: "O tutorial do React, feito à mão.", en: "The React tutorial, built by hand." },
        ease: 3, // no live demo yet: clone and run
        status: "study",
        links: [{ kind: "repo", url: gh("tic-tac-toe-react") }],
      },
      {
        id: "cube",
        title: "Cubo CSS",
        desc: { pt: "Um cubo 3D feito com CSS.", en: "A 3D cube built with CSS." },
        ease: 4, // no live demo yet: open cubo.html locally
        status: "study",
        links: [{ kind: "repo", url: gh("CSS-Cube") }],
      },
    ],
  },
};

export const places = ["sis", "ia", "jog", "edu", "cafe", "valise"];

export const support = {
  buyMeACoffee: "https://buymeacoffee.com/", // TODO: add username
  githubSponsors: "https://github.com/sponsors/skti-dev",
  pixKey: "", // TODO: add Pix key
};

export const valise = { url: "https://valise.app.br/" };
