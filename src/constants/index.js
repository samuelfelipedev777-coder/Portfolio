export const myProjects = [
  {
    id: 1,
    title: "Plataforma de E-commerce",
    description:
      "Facilita compras em sites internacionais como Amazon e eBay, permitindo que clientes adquiram produtos e recebam diretamente no Brasil.",
    subDescription: [
      "Aplicação escalável desenvolvida com ASP.NET Core MVC, integrando plataformas globais como Amazon para entrega nacional.",
      "Autenticação segura e gerenciamento de banco de dados com ASP.NET Core Identity e Entity Framework Core.",
      "Frontend responsivo criado com Tailwind CSS, garantindo melhor experiência do usuário.",
      "Integração de sistemas de pagamento, localização e filtros de produtos para aumentar a funcionalidade.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/accessories.jpg",
    tags: [
      { id: 1, name: "C#", path: "/assets/logos/csharp.svg" },
      { id: 2, name: ".Net", path: "/assets/logos/dotnet.svg" },
      { id: 3, name: "Ef Core", path: "/assets/logos/efcore.png" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 2,
    title: "Sistema de Autenticação e Autorização",
    description:
      "Um sistema seguro de autenticação e autorização com Auth0 para gestão de usuários sem complicações.",
    subDescription: [
      "Integração do Auth0 para autenticação, suportando OAuth, JWT e autenticação multifator.",
      "Controle de acesso baseado em funções (RBAC) para permissões detalhadas de usuários.",
      "Frontend moderno desenvolvido em React com Tailwind CSS para experiência intuitiva.",
      "Banco de dados seguro em SQLite para armazenamento de informações de usuários.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/auth-system.jpg",
    tags: [
      { id: 1, name: "Auth0", path: "/assets/logos/auth0.svg" },
      { id: 2, name: "React", path: "/assets/logos/react.svg" },
      { id: 3, name: "SQLite", path: "/assets/logos/sqlite.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 3,
    title: "Aplicação Web com Blazor",
    description:
      "Uma aplicação web moderna e interativa desenvolvida com Blazor WebAssembly e .NET Core.",
    subDescription: [
      "SPA totalmente interativa construída com Blazor WebAssembly.",
      "Integração com APIs utilizando .NET Core para um backend robusto.",
      "Componentes de interface responsivos criados com Tailwind CSS para melhor usabilidade.",
      "Banco de dados SQLite integrado para armazenamento eficiente no cliente.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/blazor-app.jpg",
    tags: [
      { id: 1, name: "Blazor", path: "/assets/logos/blazor.svg" },
      { id: 2, name: ".NET Core", path: "/assets/logos/dotnetcore.svg" },
      { id: 3, name: "SQLite", path: "/assets/logos/sqlite.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
  {
    id: 4,
    title: "Game Engine em C++",
    description:
      "Um motor de jogos em C++ leve e eficiente, projetado para desenvolvimento 2D e 3D.",
    subDescription: [
      "Renderizador avançado construído em OpenGL e C++.",
      "Motor de física com detecção de colisão e efeitos de partículas.",
      "Sistema de scripts implementado para personalização de jogos.",
      "Performance otimizada com multithreading e gestão eficiente de memória.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/game-engine.jpg",
    tags: [
      { id: 1, name: "C++", path: "/assets/logos/cplusplus.svg" },
      { id: 2, name: "C#", path: "/assets/logos/csharp.svg" },
      { id: 3, name: "Git", path: "/assets/logos/git.svg" },
      { id: 4, name: "Microsoft", path: "/assets/logos/microsoft.svg" },
    ],
  },
  {
    id: 5,
    title: "Tema WordPress Personalizado",
    description:
      "Um tema WordPress totalmente customizável, otimizado para performance e SEO.",
    subDescription: [
      "Tema responsivo desenvolvido em WordPress com HTML5, CSS3 e JavaScript.",
      "Estilização moderna e componentes aprimorados usando Tailwind CSS.",
      "SEO e velocidade otimizados com Vite.js para builds rápidos.",
      "Compatibilidade com plugins e widgets personalizados para ampliar funcionalidades.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/wordpress-theme.jpg",
    tags: [
      { id: 1, name: "WordPress", path: "/assets/logos/wordpress.svg" },
      { id: 2, name: "HTML5", path: "/assets/logos/html5.svg" },
      { id: 3, name: "CSS3", path: "/assets/logos/css3.svg" },
      { id: 4, name: "Vite.js", path: "/assets/logos/vitejs.svg" },
    ],
  },
  {
    id: 6,
    title: "Plataforma de Ensino Online",
    description:
      "Aplicação web que permite inscrições em cursos, aulas em vídeo e realização de quizzes.",
    subDescription: [
      "Desenvolvida com Blazor WebAssembly para experiência fluida em SPA.",
      "Streaming de vídeo integrado via Azure Media Services.",
      "Sistema de quizzes com geração dinâmica de perguntas e correção em tempo real.",
      "Integração do Stripe API para pagamentos online seguros.",
    ],
    href: "",
    logo: "",
    image: "/assets/projects/elearning.jpg",
    tags: [
      { id: 1, name: "Blazor", path: "/assets/logos/blazor.svg" },
      { id: 2, name: "Azure", path: "/assets/logos/azure.svg" },
      { id: 3, name: "Stripe", path: "/assets/logos/stripe.svg" },
      { id: 4, name: "TailwindCSS", path: "/assets/logos/tailwindcss.svg" },
    ],
  },
];

export const experiences = [
  {
    title: "Início da Jornada",
    job: "Explorando programação e design",
    date: "2021-2023",
    contents: [
      "Mergulhei de cabeça no universo da programação e design, movido pela curiosidade, pelos jogos e pela paixão por tecnologia.",
      "Descobri meu gosto por criar soluções digitais e explorar como tudo funciona por trás das telas.",
    ],
  },
  {
    title: "Formação e Consolidação",
    job: "Aluno DevMedia",
    date: "2023-2024",
    contents: [
      "Entrei como aluno na DevMedia, referência nacional em cursos de programação e desenvolvimento web.",
      "Aprimorei minhas habilidades técnicas com trilhas práticas e projetos guiados, transformando conhecimento em experiência real.",
    ],
  },
  {
    title: "Web Designer & Freelancer",
    job: "Autônomo",
    date: "2025-Presente",
    contents: [
      "Atuo como Web Designer e Desenvolvedor Freelancer, unindo criatividade com programação.",
      "Construo projetos digitais com paixão, ajudando pessoas e negócios a crescerem através da tecnologia.",
      "Continuo expandindo meu portfólio e trilhando minha carreira de forma sólida e apaixonada.",
    ],
  },
];

export const reviews = [
  { name: "Jack", username: "@jack", body: "Nunca vi algo assim antes. É incrível. Adorei!", img: "https://robohash.org/jack" },
  { name: "Jill", username: "@jill", body: "Não sei o que dizer. Estou sem palavras. Isso é fantástico.", img: "https://robohash.org/jill" },
  { name: "John", username: "@john", body: "Estou sem palavras. Isso é incrível. Adorei!", img: "https://robohash.org/john" },
  { name: "Alice", username: "@alice", body: "Sem dúvida, a melhor experiência que já tive. Recomendo demais!", img: "https://robohash.org/alice" },
  { name: "Bob", username: "@bob", body: "Trabalho incrível! A atenção aos detalhes é fenomenal.", img: "https://robohash.org/bob" },
  { name: "Charlie", username: "@charlie", body: "Superou todas as minhas expectativas. Absolutamente impressionante!", img: "https://robohash.org/charlie" },
  { name: "Dave", username: "@dave", body: "Simplesmente impressionante. A melhor decisão que tomei recentemente.", img: "https://robohash.org/dave" },
  { name: "Eve", username: "@eve", body: "Que bom ter encontrado isso. Mudou completamente minha experiência.", img: "https://robohash.org/eve" },
];

export const mySocials = [
  { name: "WhatsApp", href: "", icon: "/assets/socials/whatsApp.svg" },
  { name: "Linkedin", href: "https://www.linkedin.com/in/samuel-felipe-559a92316/", icon: "/assets/socials/linkedIn.svg" },
  { name: "Instagram", href: "https://www.instagram.com/ali.sanatidev/reels/", icon: "/assets/socials/instagram.svg" },
];