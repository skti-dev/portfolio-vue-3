// Curated projects shown on the hub island.
// ease: 1 = opens in the browser, 2 = runs with an API key, 3 = download & install, 4 = code to study
// progress: how complete the project is, 0-100 (shown as a bar). Rule: working and
// nothing pending = 100; below that only for a concrete gap (in progress, incomplete, experiment).
//
// Order inside each place = best first: live demo, then the most complete and
// working projects, then the easiest to run; studies and work in progress last.
//
// links: { kind: "demo", url } opens the live app; { kind: "code", url, part? } opens a repo.
// `part` (hub.parts.* in i18n) names the piece when a project has more than one repo.
// highlight: true puts a badge and the `image` screenshot on the card.

import ecommerceShot from "@/assets/images/hub-ecommerce.webp";

const gh = (repo) => `https://github.com/skti-dev/${repo}`;
const demo = (url) => ({ kind: "demo", url });
const code = (repo, part) => ({ kind: "code", url: gh(repo), ...(part && { part }) });

export const districts = {
  sis: {
    projects: [
      {
        id: "ecommerce",
        title: "E-commerce Folha & Fio",
        highlight: true, // first in the place, with a screenshot and a badge
        image: ecommerceShot,
        desc: {
          pt: "Loja completa no ar: vitrine com busca, carrinho, frete pelo CEP, cupom, checkout com Pix e painel admin aberto a visitantes. Vue 3 + Node.js/Express + MongoDB num só repositório.",
          en: "Full store, live: storefront with search, cart, shipping by ZIP code, coupons, Pix checkout and an admin panel open to visitors. Vue 3 + Node.js/Express + MongoDB in one repo.",
        },
        ease: 1, // live demo with fake data, reset daily
        progress: 100,
        links: [demo("https://ecommerce.skti.dev/#/"), code("ecommerce")],
      },
      {
        id: "weather",
        title: "Weather Worker",
        desc: {
          pt: "Cloudflare Worker com cron a cada 5 minutos, KV e endpoint de consulta.",
          en: "Cloudflare Worker with a 5-minute cron, KV and a query endpoint.",
        },
        ease: 2,
        progress: 100,
        links: [code("weather-cloudflare-worker")],
      },
      {
        id: "aurea",
        title: "Aurea",
        desc: {
          pt: "SaaS multi-tenant em monólito modular, com um módulo de agendamento extenso.",
          en: "Multi-tenant SaaS as a modular monolith, with an extensive scheduling module.",
        },
        ease: 4,
        progress: 70,
        links: [code("aurea-ecossytem")],
      },
      {
        id: "oficina",
        title: "Oficina App",
        desc: {
          pt: "Gestão de oficina mecânica: orçamentos, pedidos e clientes. App mobile + API.",
          en: "Auto repair shop manager: quotes, orders and customers. Mobile app + API.",
        },
        ease: 4,
        progress: 60,
        links: [code("oficina-app-frontend", "app"), code("oficina-app-backend", "api")],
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
        ease: 1, // web demo on Streamlit Cloud (needs GROQ_API_KEY in the app's secrets)
        progress: 100,
        links: [
          demo("https://skti-dev-python-chatbot.streamlit.app/"),
          code("python-chatbot", "web"),
          code("python-telegram-bot", "telegram"),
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
        progress: 100,
        links: [code("website-summary")],
      },
      {
        id: "coc",
        title: "CoC Insights",
        desc: {
          pt: "Assistente de Clash of Clans: manda um print e recebe estratégias.",
          en: "Clash of Clans assistant: send a screenshot and get strategies.",
        },
        ease: 2,
        progress: 100,
        links: [code("coc-insights")],
      },
      {
        id: "cars",
        title: "Identificador de carros",
        desc: {
          pt: "Classifica marca e modelo a partir de uma foto, com ResNet50.",
          en: "Classifies make and model from a photo, using ResNet50.",
        },
        ease: 3, // no API key needed; download the model and run
        progress: 60,
        links: [code("identificacao-de-carros")],
      },
    ],
  },
  jog: {
    projects: [
      {
        id: "jsgame",
        title: "Jogo em JavaScript",
        desc: {
          pt: "Jogo de pular canos feito só com JavaScript puro: pontuação, velocidade crescente e ranking.",
          en: "Pipe-jumping game in plain JavaScript: score, increasing speed and a local ranking.",
        },
        ease: 1,
        progress: 100,
        links: [demo("https://skti-dev.github.io/vanilla-js-game/"), code("vanilla-js-game")],
      },
      {
        id: "skate",
        title: "Skate Dice",
        desc: {
          pt: "Gerador de manobras de skate aleatórias.",
          en: "Random skate trick generator.",
        },
        ease: 1,
        progress: 100,
        links: [demo("https://skate-dice.vercel.app/"), code("skate-dice")],
      },
      {
        id: "nomad",
        title: "Mods do Nomad Drive",
        desc: {
          pt: "Mods BepInEx feitos para co-op, publicados no Nexus.",
          en: "BepInEx mods made for co-op, published on Nexus.",
        },
        ease: 3,
        progress: 100,
        links: [code("Nomad-Drive-mods")],
      },
      {
        id: "fronteira",
        title: "Fronteira Partida",
        desc: {
          pt: "Mod de aventura para Minecraft (Fabric) com chefes únicos, segredos e história.",
          en: "Minecraft adventure mod (Fabric) with unique bosses, secrets and a story.",
        },
        ease: 3,
        progress: 60,
        links: [code("Fronteira-Mod")],
      },
    ],
  },
  edu: {
    projects: [
      {
        id: "pokedex",
        title: "Pokédex",
        desc: { pt: "Pokédex em Angular.", en: "Pokédex in Angular." },
        ease: 1,
        progress: 100,
        links: [demo("https://skti-dev.github.io/pokedex-angular/"), code("pokedex-angular")],
      },
      {
        id: "bncc",
        title: "Suíte BNCC",
        desc: {
          pt: "App gamificado de questionários BNCC, com API e gerador de questões por IA.",
          en: "Gamified BNCC quiz app, with an API and an AI question generator.",
        },
        ease: 3,
        progress: 100,
        links: [
          code("bncc-frontend", "app"),
          code("bncc-backend", "api"),
          code("question-generator", "generator"),
        ],
      },
      {
        id: "tictactoe",
        title: "Jogo da velha",
        desc: { pt: "O tutorial do React, feito à mão.", en: "The React tutorial, built by hand." },
        ease: 3, // no live demo yet: clone and run
        progress: 100,
        links: [code("tic-tac-toe-react")],
      },
      {
        id: "cube",
        title: "Cubo CSS",
        desc: { pt: "Um cubo 3D feito com CSS.", en: "A 3D cube built with CSS." },
        ease: 4, // no live demo yet: open cubo.html locally
        progress: 100,
        links: [code("CSS-Cube")],
      },
    ],
  },
};

// Valise (premium) comes first; the café closes the list.
export const places = ["valise", "sis", "ia", "jog", "edu", "cafe"];

export const support = {
  buyMeACoffee: "https://buymeacoffee.com/sktidev",
  pixKey: "d38f8d3f-5cfc-471b-abe9-2c4831f4e946",
};

export const valise = { url: "https://valise.app.br/" };
