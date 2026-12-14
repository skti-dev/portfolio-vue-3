import { computed } from "vue";
import { useI18n } from "vue-i18n";

// Professional experience, taken from the résumés in src/assets/docs
// (curriculo-augusto-seabra.pdf / resume-augusto-seabra.pdf). Keep both in sync:
// nothing here should say more than the résumé does.
// Text fields are bilingual ({ pt, en }); `stack` is language-neutral.
const experience = [
  {
    id: "konecta",
    company: "Konecta Brazil",
    location: "SP",
    current: true,
    role: {
      pt: "FullStack Web Developer / IA Developer",
      en: "FullStack Web Developer / AI Developer",
    },
    periods: {
      pt: ["Out/2023 – atual", "Jul/2019 – Nov/2022"],
      en: ["Oct 2023 – present", "Jul 2019 – Nov 2022"],
    },
    stack: ["Python", "PHP", "Vue", "WebSocket", "OpenAI", "Gemini", "Claude", "MCP", "RAG"],
    highlights: {
      pt: [
        "Reescrevi o k-assist, gateway de IA (MaaS) da empresa: cerca de 50 mil chamadas/dia em 90 serviços, com roteamento multi-provedor (OpenAI, Gemini, Claude) e fallback, streaming, tool calling MCP e base de conhecimento. A migração tirou a empresa da dependência de um único fornecedor após a descontinuação da API de Assistants da OpenAI.",
        "Canais de atendimento digital em PHP + Vue: chat em tempo real via WebSocket com IA de apoio ao operador, resumo automático de atendimentos, sistema omnichannel e integrações com WhatsApp, Reclame Aqui, Consumidor Gov e Bacen.",
      ],
      en: [
        "Rewrote k-assist, the company's AI gateway (MaaS): around 50,000 calls/day across 90 services, with multi-provider routing (OpenAI, Gemini, Claude) and fallback, streaming, MCP tool calling and a knowledge base. The migration, driven by the deprecation of OpenAI's Assistants API, removed the dependency on a single vendor.",
        "Digital customer service channels in PHP + Vue: real-time WebSocket chat with AI assistance for agents, automatic summarization of interactions, an omnichannel system and integrations with WhatsApp, Reclame Aqui, Consumidor Gov and Bacen.",
      ],
    },
  },
  {
    id: "vitalis",
    company: "Vitalis Saúde Mental",
    location: { pt: "Brasil", en: "Brazil" },
    role: {
      pt: "FullStack Developer (freelancer, solo)",
      en: "FullStack Developer (freelance, solo)",
    },
    periods: {
      pt: ["Fev/2026 – Ago/2026"],
      en: ["Feb 2026 – Aug 2026"],
    },
    stack: ["Node.js", "Express", "Prisma", "PostgreSQL", "Redis", "React", "React Native", "Stripe"],
    highlights: {
      pt: [
        "Ecossistema completo desenvolvido sozinho (API REST, back-office web e app mobile para pacientes, profissionais, empresas parceiras e administradores), do levantamento de requisitos à publicação, com spec-driven development.",
        "Produto entregue rodando em produção, com pagamentos, controle de acesso por papéis e BI.",
      ],
      en: [
        "Complete ecosystem built single-handedly (REST API, web back-office and mobile app for patients, professionals, partner companies and administrators), from requirements gathering to release, using spec-driven development.",
        "Delivered with the product running in production, including payments, role-based access control and BI.",
      ],
    },
  },
  {
    id: "freelancer",
    company: { pt: "Freelancer", en: "Freelance" },
    location: { pt: "Brasil", en: "Brazil" },
    role: {
      pt: "FullStack Web Developer",
      en: "FullStack Web Developer",
    },
    periods: {
      pt: ["Sob demanda"],
      en: ["On demand"],
    },
    stack: ["Next.js", "Prisma", "PostgreSQL", "ffmpeg", "S3", "QStash/Kafka"],
    highlights: {
      pt: [
        "Salonline Videos: plataforma de upload e análise de vídeos de campanha de marketing de influência, com validação por diretrizes de produto, transcrição e geração de conteúdo por IA.",
        "Sistemas internos para a Secretaria da Educação do Interior de SP (com a Origin9) e landing pages de alta conversão para agências de marketing digital.",
      ],
      en: [
        "Salonline Videos: influencer-marketing platform for campaign video upload and analysis, with validation against product guidelines, transcription and AI content generation.",
        "Internal systems for the São Paulo State Department of Education, inland region (with Origin9), and high-conversion landing pages for digital marketing agencies.",
      ],
    },
  },
  {
    id: "sami",
    company: "Sami Saúde",
    location: "SP",
    role: {
      pt: "FrontEnd Web Developer",
      en: "FrontEnd Web Developer",
    },
    periods: {
      pt: ["Nov/2022 – Ago/2023"],
      en: ["Nov 2022 – Aug 2023"],
    },
    stack: ["React", "TypeScript", "Twilio", "Canvas"],
    highlights: {
      pt: [
        "Manutenção e evolução do sistema principal de agentes de saúde, com integração completa ao Twilio para chamadas de vídeo entre pacientes e profissionais e manipulação de Canvas em tempo real.",
      ],
      en: [
        "Maintenance and evolution of the core health-agent system, with full Twilio integration for video calls between patients and professionals and real-time Canvas manipulation.",
      ],
    },
  },
];

const pick = (value, lang) =>
  value && typeof value === "object" && !Array.isArray(value)
    ? value[lang] ?? value.pt
    : value;

export function useExperienceData() {
  const { locale } = useI18n();

  const items = computed(() => {
    const lang = locale.value === "pt" ? "pt" : "en";
    return experience.map((item) => ({
      id: item.id,
      company: pick(item.company, lang),
      location: pick(item.location, lang),
      current: Boolean(item.current),
      role: pick(item.role, lang),
      periods: pick(item.periods, lang),
      stack: item.stack,
      highlights: pick(item.highlights, lang),
    }));
  });

  return { experience: items };
}
