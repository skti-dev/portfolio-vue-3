# Portfólio · Hub de projetos

Portfólio de Augusto Seabra em Vue 3: uma ilha 3D em voxel onde cada construção guarda um tipo de projeto, com links para demo e código, mais a página Sobre e um assistente de IA.

[![Site](https://img.shields.io/badge/site-online-2ea44f)](https://skti-dev.github.io/portfolio-vue-3/)
![Vue 3](https://img.shields.io/badge/Vue-3-4FC08D?logo=vuedotjs&logoColor=white)
![Three.js](https://img.shields.io/badge/Three.js-0.170-000000?logo=threedotjs)
![Vite 6](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)
[![Licença MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-blue)](LICENSE)

![Ilha 3D em voxel com os lugares Sistemas, IA & Automação, Jogos & Mods, Educação, Café e Valise](docs/images/ilha.png)

**[Abrir o site](https://skti-dev.github.io/portfolio-vue-3/)**

## Sobre

O site é o ponto de entrada para os meus projetos abertos. Em vez de uma lista, a home é uma ilha que dá para girar e aproximar: cada lugar abre um painel com os projetos daquela categoria, do mais completo para o menos completo. Todos os repositórios linkados são públicos e seguem o mesmo padrão de README e licença.

| Facilidade de uso | Status |
|---|---|
| Abre e usa | Funcional |

## Funcionalidades

- **Ilha 3D (Three.js):** câmera isométrica, modelos em voxel com `InstancedMesh`, animações por lugar, nuvens, arrastar para girar e botões de zoom.
- **Lugares:** Sistemas (os prédios), IA & Automação (o robô), Jogos & Mods (o controle), Educação (a escola), Café (a caneca) e Valise (o balão).
- **Painel de projetos:** descrição, nível de facilidade ("Abre e usa", "Roda com uma chave", "Código pra estudo"), barra de % concluído e botões padronizados "Abrir demo" e "Ver código".
- **Valise:** produto premium em destaque amarelo, com coroa, sempre em primeiro.
- **Café:** apoio pelo Buy Me a Coffee ou por Pix, com botão para copiar a chave.
- **Tela de carregamento** com um skatista em pixel art que manda manobras a cada clique, e um modo "Brincar de skate" na ilha.
- **Modo claro e escuro**, português e inglês.
- **Página Sobre:** formação, experiência, certificados e contato.
- **Assistente de IA:** chat que responde sobre os projetos e a experiência, usando um backend separado em Cloudflare Worker.

## Imagens

| Painel de Sistemas | Valise no modo escuro | No celular |
|---|---|---|
| ![Painel de Sistemas com Weather Worker e Aurea, nível de facilidade e barra de conclusão](docs/images/sistemas.png) | ![Painel do Valise com selo Premium no modo escuro](docs/images/valise-escuro.png) | ![Ilha no celular](docs/images/celular.png) |

## Como usar

### Online

Abra **https://skti-dev.github.io/portfolio-vue-3/**, clique num lugar da ilha (ou na lista ao lado) e escolha um projeto.

### Rodar localmente

Requisitos: [Node.js](https://nodejs.org/) 20 ou mais novo e npm.

```bash
git clone https://github.com/skti-dev/portfolio-vue-3.git
cd portfolio-vue-3
npm ci
npm run dev
```

Abra http://localhost:3000/portfolio-vue-3/.

| Comando | O que faz |
|---|---|
| `npm run dev` | Servidor de desenvolvimento |
| `npm run build` | Gera o site em `dist/` |
| `npm run preview` | Serve o build localmente |

O deploy é automático: a cada push na `main`, o GitHub Actions gera o build e publica no GitHub Pages. Em pull requests ele só roda o build.

## Configuração

Crie um arquivo `.env` na raiz. A única variável é a do assistente:

| Variável | Obrigatória | Para que serve |
|---|---|---|
| `VITE_CHATBOT_API_URL` | Para o chat | URL do Worker do assistente. Sem ela, em desenvolvimento o chat usa `http://localhost:8787` |

```env
VITE_CHATBOT_API_URL=https://seu-worker.exemplo.workers.dev
```

Os projetos do hub (texto, ordem, links, facilidade e % concluído) ficam em `src/data/hubProjects.js`; os textos da interface, em `src/i18n/messages.js`.

## Stack

- [Vue](https://vuejs.org/) 3, Vue Router e vue-i18n
- [Three.js](https://threejs.org/) para a ilha
- [Vite](https://vitejs.dev/) 6
- marked e DOMPurify para as respostas do chat
- GitHub Actions e GitHub Pages

## Estrutura

```
├── src/
│   ├── components/
│   │   ├── hub/        # ilha, painel de projetos e tela de carregamento
│   │   └── sections/   # seções da página Sobre
│   ├── three/          # cena 3D da ilha
│   ├── data/           # projetos do hub, Valise e apoio
│   ├── composables/    # tema, chat, certificados, dados do portfólio
│   ├── i18n/           # textos em português e inglês
│   └── views/          # Home (hub) e Sobre
├── public/             # foto, sitemap e arquivos de verificação
└── .github/workflows/  # build e deploy no GitHub Pages
```

## Licença

Código sob a licença MIT. Veja [`LICENSE`](LICENSE). A foto, o currículo, os certificados e os textos sobre mim são pessoais e não entram na licença.

---

Feito por [Augusto Seabra](https://github.com/skti-dev)
