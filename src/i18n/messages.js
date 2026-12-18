const name = "Augusto Seabra";

export const messages = {
  pt: {
    portfolio: "AS - Portfólio",
    backToTop: "Voltar ao topo",
    name,
    meta: {
      // {'|'} escapes the pipe, which vue-i18n otherwise treats as a plural separator
      title: "Augusto Seabra {'|'} Desenvolvedor FullStack & IA",
      description:
        "Portfólio de Augusto Seabra, desenvolvedor FullStack e de IA com mais de 7 anos de experiência em React, Vue, Node.js e Python.",
    },
    nav: {
      home: "Início",
      certificates: "Certificados",
      about: "Sobre",
      projects: "Projetos",
      contact: "Contato",
      toDark: "Ativar modo escuro",
      toLight: "Ativar modo claro",
    },
    hero: {
      greeting: "Olá, eu sou",
      description:
        "Desenvolvedor FullStack e de IA com mais de 7 anos de experiência em web, mobile e integrações com LLMs.",
      contactMe: "Entre em Contato",
      viewProjects: "Ver Projetos",
      profileAlt: "Foto de perfil de Augusto Seabra",
      viewProjectsLabel: "Ver Projetos",
      contactLabel: "Entre em contato",
    },
    sections: {
      certificates: "Certificados",
      about: "Sobre Mim",
      projects: "Projetos",
      contact: "Contato",
    },
    certificates: {
      title: "Certificados",
      verify: "Verificar",
      verifyLabel: "Verificar certificado",
      intro: "Cursos e trilhas concluídos, com link de verificação.",
      hours: "horas",
      types: { Trilha: "Trilha", Curso: "Curso" },
    },
    about: {
      downloadResumeLabel: "Baixar currículo em PDF",
      education: "Formação",
      educationText:
        "Formado em Tecnologia em Sistemas para Internet pela FIAP (Faculdade de Informática e Administração Paulista) em 16 de dezembro de 2022. Título obtido: Tecnólogo em Sistemas para Internet.",
      downloadResume: "Baixar currículo",
      mainProjects: "Experiência Profissional",
      experienceIntro:
        "Mais de 7 anos como desenvolvedor web, com foco em saúde, telecom e educação.",
      current: "Atual",
      stack: "Tecnologias",
      mainProjectsText: `Mais de 7 anos como desenvolvedor web, com foco em saúde, telecom e educação.

Konecta Brazil: sistemas de atendimento em PHP e Vue, com chat em tempo real e integrações omnichannel. Reescrevi o k-assist, gateway de IA da empresa, que atende cerca de 50 mil chamadas por dia.

Vitalis Saúde Mental (2026): desenvolvi a API, o back-office web e o app mobile da plataforma, entregue em produção.

Sami Saúde: frontend em React e TypeScript, com chamadas de vídeo via Twilio.

Freelancer: projetos completos direto com o cliente e landing pages para agências de marketing.`,
      interests: "Áreas de Interesse",
      interestsText:
        "Desenvolvimento fullstack com React, Vue, Node.js e Python, apps mobile com React Native e IA aplicada: agentes, RAG e integração com OpenAI, Gemini e Claude. Nas horas vagas, projetos com Arduino.",
      plus: "Informações adicionais",
      plusText:
        "Experiência liderando pequenas equipes de frontend e conduzindo code reviews. Trabalho com Scrum, Kanban e desenvolvimento orientado a especificação.",
    },
    projects: [
      {
        title: "🧠 Vitalis Saúde Mental",
        description:
          "Plataforma de saúde mental com API, back-office web e app mobile, desenvolvida sozinho e entregue em produção. Node.js, TypeScript, PostgreSQL, React e React Native, com pagamentos via Stripe, prescrição digital (Memed) e BI em Metabase.",
      },
      {
        title: "⚡ k-assist: Gateway de IA",
        description:
          "Gateway de IA da Konecta, reescrito por mim. Atende cerca de 50 mil chamadas por dia em 90 serviços, com roteamento entre OpenAI, Gemini e Claude, streaming e tool calling.",
      },
      {
        title: "🎓 BNCC App (Fatec Cotia)",
        description:
          "Plataforma de questionários educacionais baseados na BNCC, feita para a Fatec Cotia. App em React Native (Expo), API em FastAPI com MongoDB e um gerador de questões com IA (LangChain e OpenAI) a partir das habilidades da BNCC.",
      },
      {
        title: "🛡️ Clash of Clans Insights",
        description:
          "Assistente inteligente voltado para jogadores de Clash of Clans, com conhecimento detalhado sobre tropas, defesas, heróis, feitiços, estratégias de ataque e atualizações do jogo. Desenvolvido com LangChain, OpenAI GPT-4o, Streamlit e uma base de conhecimento estruturada por web scraping.",
      },
      {
        title: "🔊 Sonix Aparelhos Auditivos",
        description:
          "Landing page institucional para uma empresa especializada na venda de aparelhos auditivos. Projeto focado em performance, clareza e acessibilidade.",
      },
      {
        title: "🚗 Identificação de Carros",
        description:
          "Modelo de visão computacional que identifica marca e modelo de carros a partir de fotos. ResNet50 ajustada com PyTorch sobre o Stanford Cars Dataset, ampliado com carros populares no Brasil coletados por crawler, e interface em Streamlit.",
      },
      {
        title: "🛹 Skate Dice",
        description:
          "Aplicativo web que gera manobras aleatórias de skate, com controle de tentativas, histórico de execuções e marcação de acertos/erros. Projeto voltado para praticantes e entusiastas.",
      },
      {
        title: "🏢 JAC Grupo",
        description:
          "Landing page desenvolvida para uma empresa de gestão de condomínios, com foco em identidade visual corporativa e experiência do usuário.",
      },
      {
        title: "🧳 Valise",
        description:
          "Produto para agências de viagem: cada cliente recebe um app instalável pelo link (PWA) com roteiro dia a dia, voos, hotéis, mapas e vouchers, que funciona sem internet. Os documentos ficam cifrados no aparelho com AES-256 e só abrem com a senha de cada viajante. Um assistente de IA (Claude com tool calling) responde dúvidas do roteiro, lança gastos por texto, arruma a malinha e atualiza as pendências.",
      },
    ],
    contact: {
      email: "Email",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      sendEmail: "Enviar Email",
      sendMessage: "Enviar Mensagem",
      viewProfile: "Ver Perfil",
      viewRepositories: "Ver Repositórios",
    },
    buttons: {
      viewCertificate: "Ver Certificado",
      viewProject: "Ver Projeto",
    },
    footer: {
      copyright: "Augusto Seabra. Todos os direitos reservados.",
      tagline: "Desenvolvedor FullStack e de IA. Projetos abertos pra usar, estudar e adaptar.",
      navigate: "Navegação",
      connect: "Contato",
      backToTop: "Voltar ao topo",
    },
    featured: {
      kicker: "Em destaque",
      title: "Trabalhos em destaque.",
      text: "Três trabalhos que mostram como eu projeto e entrego: o problema, o meu papel e as decisões técnicas.",
      decisions: "Decisões técnicas",
      tech: "Tecnologias",
      private: "Código privado (projeto de cliente ou empresa).",
    },
    hub: {
      name: "Augusto Seabra",
      role: "Desenvolvedor Full Stack & IA · 7+ anos",
      lead: "Sistemas em produção, gateways e assistentes de IA. E projetos abertos pra você usar e estudar.",
      ctaFeatured: "Ver destaques",
      resume: "Currículo",
      hint: "Clique num lugar da ilha pra ver os projetos · arraste pra girar",
      hintTouch: "Toque num lugar da ilha pra ver os projetos",
      zoomIn: "Aproximar",
      zoomOut: "Afastar",
      playLoader: "Brincar de skate",
      day: "Modo dia",
      panel: {
        kicker: "Projetos abertos",
        title: "Código aberto pra você usar, estudar e adaptar.",
        text: "Cada lugar da ilha guarda um tipo de projeto. Escolha um:",
        back: "Ilha",
      },
      places: {
        sis: { label: "Sistemas", hint: "os prédios", title: "Sistemas completos", text: "Os prédios: arquitetura de verdade pra estudar." },
        ia: { label: "IA & Automação", hint: "o robô", title: "IA & Automação", text: "O robô: clona, coloca sua chave e roda." },
        jog: { label: "Jogos & Mods", hint: "o controle", title: "Jogos & Mods", text: "O controle: pra jogar agora ou instalar." },
        edu: { label: "Educação", hint: "a escola", title: "Educação & estudos", text: "A escola: do app de quiz aos primeiros experimentos." },
        cafe: { label: "Café", hint: "a caneca" },
        valise: { label: "Valise", hint: "premium · o balão" },
      },
      ease: { 1: "Abre e usa", 2: "Roda com uma chave", 3: "Baixa e instala", 4: "Código pra estudo" },
      highlight: "Destaque · demo no ar",
      progress: "{n}% concluído", progressLabel: "Quanto do projeto está pronto",
      links: { demo: "Abrir demo", code: "Ver código", codePart: "Código · {part}" },
      parts: { app: "App", api: "API", front: "Frontend", back: "Backend", web: "Bot web", telegram: "Bot Telegram", generator: "Gerador" },
      bubbles: { ia: "oi!", edu: "ding!" },
      cafe: { title: "Me paga um café?", text: "Tudo aqui é aberto e mantido no meu tempo livre. Se algum projeto te ajudou, um café mantém a ilha crescendo.", copy: "Copiar chave Pix", copied: "Chave copiada!" },
      valise: { badge: "Premium", text: "App de viagem para agências: roteiro dia a dia que funciona sem internet, documentos cifrados no aparelho e um assistente de IA para cada viajante.", cta: "Conhecer o Valise" },
      loader: {
        label: "Carregando a ilha",
        step1: "Baixando o motor 3D…",
        step2: "Montando a ilha bloco por bloco…",
        step3: "Acendendo as luzes…",
        failed: "Seu navegador não conseguiu abrir o 3D. Use a lista ao lado.",
        hint: "Clique pra ele mandar uma manobra",
        tricks: "{n} manobras",
        playTitle: "Modo livre: manda ver nas manobras",
        back: "Voltar pra ilha",
      },
    },
    chatbot: {
      title: "Assistente Virtual",
      welcome:
        "Oi! 🏝️ Sou o guia da ilha. Pergunte sobre os projetos, a trajetória ou como falar com o Augusto.",
      suggestionsLabel: "Perguntas sugeridas",
      suggestions: {
        who: "Quem é o Augusto?",
        start: "Por onde começo na ilha?",
        stack: "Que tecnologias ele usa?",
        contact: "Como falo com ele?",
      },
      placeholder: "Digite sua pergunta...",
      error: "Desculpe, ocorreu um erro. Tente novamente.",
      timeout: "Tempo limite esgotado. Tente novamente.",
      send: "Enviar mensagem",
      close: "Fechar chat",
      open: "Abrir chat",
      you: "Você",
      assistant: "Assistente",
    },
    errors: {
      loading: "Carregando...",
      failed: "Falha ao carregar",
      tryAgain: "Tentar novamente",
      downloadFailed: "Falha no download do arquivo",
    },
    accessibility: {
      profileImage: "Foto de perfil de {name}",
      logoAlt: "Logo do {name}",
      openInNewTab: "Abre em uma nova aba",
    },
  },
  en: {
    portfolio: "AS - Portfolio",
    backToTop: "Back to top",
    name,
    meta: {
      title: "Augusto Seabra {'|'} FullStack & AI Developer",
      description:
        "Portfolio of Augusto Seabra, a FullStack and AI developer with over 7 years of experience in React, Vue, Node.js and Python.",
    },
    nav: {
      home: "Home",
      certificates: "Certificates",
      about: "About",
      projects: "Projects",
      contact: "Contact",
      toDark: "Switch to dark mode",
      toLight: "Switch to light mode",
    },
    hero: {
      greeting: "Hello, I am",
      description:
        "FullStack and AI developer with 7+ years of experience in web, mobile and LLM integrations.",
      contactMe: "Contact Me",
      viewProjects: "View Projects",
      profileAlt: "Profile picture of Augusto Seabra",
      viewProjectsLabel: "View Projects",
      contactLabel: "Contact",
    },
    sections: {
      certificates: "Certificates",
      about: "About Me",
      projects: "Projects",
      contact: "Contact",
    },
    certificates: {
      title: "Certificates",
      verify: "Verify",
      verifyLabel: "Verify certificate",
      intro: "Completed courses and learning tracks, each with a verification link.",
      hours: "hours",
      types: { Trilha: "Track", Curso: "Course" },
    },
    about: {
      downloadResumeLabel: "Download résumé as PDF",
      education: "Education",
      educationText:
        "Graduated in Internet Systems Technology from FIAP (Faculdade de Informática e Administração Paulista) on December 16, 2022. Degree earned: Technologist in Internet Systems.",
      downloadResume: "Download résumé",
      mainProjects: "Professional Experience",
      experienceIntro:
        "7+ years as a web developer, mostly in healthcare, telecom and education.",
      current: "Current",
      stack: "Technologies",
      mainProjectsText: `7+ years as a web developer, mostly in healthcare, telecom and education.

Konecta Brazil: customer service systems in PHP and Vue, with real-time chat and omnichannel integrations. I rewrote k-assist, the company's AI gateway, which handles around 50k calls per day.

Vitalis Saúde Mental (2026): I built the platform's API, web back-office and mobile app on my own and delivered it to production.

Sami Saúde: React and TypeScript frontend, with video calls via Twilio.

Freelance: full projects directly with clients and landing pages for marketing agencies.`,
      interests: "Areas of Interest",
      interestsText:
        "Fullstack development with React, Vue, Node.js and Python, mobile apps with React Native and applied AI: agents, RAG and integrations with OpenAI, Gemini and Claude. In my spare time, Arduino projects.",
      plus: "Additional Information",
      plusText:
        "Experience leading small frontend teams and running code reviews. I work with Scrum, Kanban and spec-driven development.",
    },
    projects: [
      {
        title: "🧠 Vitalis Saúde Mental",
        description:
          "Mental health platform with an API, web back-office and mobile app, built on my own and delivered in production. Node.js, TypeScript, PostgreSQL, React and React Native, with Stripe payments, digital prescriptions (Memed) and BI on Metabase.",
      },
      {
        title: "⚡ k-assist: AI Gateway",
        description:
          "Konecta's AI gateway, which I rewrote. Handles around 50k calls per day across 90 services, with routing between OpenAI, Gemini and Claude, streaming and tool calling.",
      },
      {
        title: "🎓 BNCC App (Fatec Cotia)",
        description:
          "Educational quiz platform based on Brazil's national curriculum (BNCC), built for Fatec Cotia. React Native (Expo) app, FastAPI API with MongoDB and an AI question generator (LangChain and OpenAI) driven by BNCC skills.",
      },
      {
        title: "🛡️ Clash of Clans Insights",
        description:
          "An intelligent assistant for Clash of Clans players, offering detailed knowledge on troops, defenses, heroes, spells, attack strategies, and game updates. Built with LangChain, OpenAI GPT-4o, Streamlit, and a custom knowledge base created via web scraping.",
      },
      {
        title: "🔊 Sonix Hearing Aids",
        description:
          "Institutional landing page for a company specializing in hearing aid sales. The project focuses on performance, clarity, and accessibility.",
      },
      {
        title: "🚗 Car Identification",
        description:
          "Computer vision model that identifies car make and model from photos. ResNet50 fine-tuned with PyTorch on the Stanford Cars Dataset, extended with popular Brazilian cars collected by a crawler, and a Streamlit interface.",
      },
      {
        title: "🛹 Skate Dice",
        description:
          "Web app that generates random skate tricks, tracks attempts, and allows users to mark successful or failed executions. A fun tool for skaters and enthusiasts.",
      },
      {
        title: "🏢 JAC Group",
        description:
          "Landing page for a condominium management company, designed with a strong corporate visual identity and user-friendly layout.",
      },
      {
        title: "🧳 Valise",
        description:
          "A product for travel agencies: each client gets an app installed from a link (PWA) with a day-by-day itinerary, flights, hotels, maps and vouchers that works without internet. Documents are encrypted on the device with AES-256 and only open with each traveler's passphrase. An AI assistant (Claude with tool calling) answers itinerary questions, logs expenses from plain text, manages the packing list and updates pending tasks.",
      },
    ],
    contact: {
      email: "Email",
      whatsapp: "WhatsApp",
      linkedin: "LinkedIn",
      github: "GitHub",
      sendEmail: "Send Email",
      sendMessage: "Send Message",
      viewProfile: "View Profile",
      viewRepositories: "View Repositories",
    },
    buttons: {
      viewCertificate: "View Certificate",
      viewProject: "View Project",
    },
    footer: {
      copyright: "Augusto Seabra. All rights reserved.",
      tagline: "FullStack and AI developer. Open projects to use, study and adapt.",
      navigate: "Navigate",
      connect: "Connect",
      backToTop: "Back to top",
    },
    featured: {
      kicker: "Highlights",
      title: "Selected work.",
      text: "Three pieces of work that show how I design and ship: the problem, my role and the technical decisions.",
      decisions: "Technical decisions",
      tech: "Technologies",
      private: "Private code (client or company project).",
    },
    hub: {
      name: "Augusto Seabra",
      role: "Full Stack & AI Developer · 7+ years",
      lead: "Production systems, AI gateways and assistants. Plus open projects for you to use and study.",
      ctaFeatured: "See highlights",
      resume: "Résumé",
      hint: "Click a place on the island to see the projects · drag to rotate",
      hintTouch: "Tap a place on the island to see the projects",
      zoomIn: "Zoom in",
      zoomOut: "Zoom out",
      playLoader: "Play skate",
      day: "Day mode",
      panel: {
        kicker: "Open projects",
        title: "Open source for you to use, study and adapt.",
        text: "Each place on the island holds a kind of project. Pick one:",
        back: "Island",
      },
      places: {
        sis: { label: "Systems", hint: "the buildings", title: "Full systems", text: "The buildings: real architecture to study." },
        ia: { label: "AI & Automation", hint: "the robot", title: "AI & Automation", text: "The robot: clone it, add your key and run." },
        jog: { label: "Games & Mods", hint: "the controller", title: "Games & Mods", text: "The controller: play now or install." },
        edu: { label: "Education", hint: "the school", title: "Education & studies", text: "The school: from the quiz app to early experiments." },
        cafe: { label: "Coffee", hint: "the mug" },
        valise: { label: "Valise", hint: "premium · the balloon" },
      },
      ease: { 1: "Opens in the browser", 2: "Runs with an API key", 3: "Download & install", 4: "Code to study" },
      highlight: "Featured · live demo",
      progress: "{n}% done", progressLabel: "How much of the project is done",
      links: { demo: "Open demo", code: "View code", codePart: "Code · {part}" },
      parts: { app: "App", api: "API", front: "Frontend", back: "Backend", web: "Web bot", telegram: "Telegram bot", generator: "Generator" },
      bubbles: { ia: "hi!", edu: "ding!" },
      cafe: { title: "Buy me a coffee?", text: "Everything here is open and maintained in my spare time. If a project helped you, a coffee keeps the island growing.", copy: "Copy Pix key", copied: "Key copied!" },
      valise: { badge: "Premium", text: "Travel app for agencies: a day-by-day itinerary that works offline, documents encrypted on the device and an AI assistant for each traveler.", cta: "Discover Valise" },
      loader: {
        label: "Loading the island",
        step1: "Downloading the 3D engine…",
        step2: "Building the island block by block…",
        step3: "Turning on the lights…",
        failed: "Your browser couldn't open the 3D view. Use the list beside it.",
        hint: "Click to make him land a trick",
        tricks: "{n} tricks",
        playTitle: "Free mode: go land some tricks",
        back: "Back to the island",
      },
    },
    chatbot: {
      title: "Virtual Assistant",
      welcome:
        "Hi! 🏝️ I'm the island's guide. Ask me about the projects, Augusto's background or how to reach him.",
      suggestionsLabel: "Suggested questions",
      suggestions: {
        who: "Who is Augusto?",
        start: "Where do I start on the island?",
        stack: "What technologies does he use?",
        contact: "How do I reach him?",
      },
      placeholder: "Type your question...",
      error: "Sorry, an error occurred. Please try again.",
      timeout: "Request timeout. Please try again.",
      send: "Send message",
      close: "Close chat",
      open: "Open chat",
      you: "You",
      assistant: "Assistant",
    },
    errors: {
      loading: "Loading...",
      failed: "Failed to load",
      tryAgain: "Try again",
      downloadFailed: "File download failed",
    },
    accessibility: {
      profileImage: "Profile picture of {name}",
      logoAlt: "{name}'s logo",
      openInNewTab: "Opens in a new tab",
    },
  },
};
