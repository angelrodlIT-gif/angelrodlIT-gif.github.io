/*
  Single source of truth for the site copy, in English (en) and Spanish (es).
  index.html renders from this file.
  Language-neutral data (links, stacks, images) lives in `shared`.
*/
window.SITE = {
  shared: {
    name: "Angel Gabriel Rodríguez López",
    shortName: "Angel Rodríguez",
    email: "angel.rodl.it@gmail.com",
    github: "https://github.com/angelrodlIT-gif",
    githubLabel: "github.com/angelrodlIT-gif",
    linkedin: "https://www.linkedin.com/in/angel-gabriel-rodríguez-lópez-b796bb423",
    linkedinLabel: "LinkedIn",
    resume: {
      en: "assets/Angel-Rodriguez-Resume.pdf",
      es: "assets/Angel-Rodriguez-CV-ES.pdf"
    },
    stackLine: ["Python", "FastAPI", "PostgreSQL", "Linux", "Docker", "AWS", "CCNA"],
    experience: [
      {
        id: "iqtp",
        tone: "ok",
        stack: ["Python", "FastAPI", "PostgreSQL", "Vue 3", "Docker", "Linux", "HTTPS"]
      },
      {
        id: "sedarpe",
        tone: "done",
        stack: ["Windows Server", "Active Directory", "pfSense", "Cisco", "Wi-Fi", "Segmentation"]
      }
    ],
    projects: [
      {
        id: "techcards",
        tone: "ok",
        repo: "https://github.com/angelrodlIT-gif/techcards-srs",
        stack: ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL", "Docker", "GitHub Actions", "pytest"]
      },
      {
        id: "aws-notary",
        tone: "done",
        stack: ["EC2", "EBS", "VPC", "S3", "Systems Manager", "IAM", "Budgets", "Docker Compose", "Nginx", "Cloudflare"]
      },
      {
        id: "gym",
        tone: "done",
        repo: "https://github.com/angelrodlIT-gif/gym-management-system-biometric",
        stack: ["C#", ".NET Framework 4.8", "WPF", "SQL Server", "DigitalPersona SDK"],
        gallery: true,
        demo: "demo/gym/"
      }
    ],
    gallery: [
      { src: "assets/projects/gym/01-dashboard.webp", w: 1067, h: 712 },
      { src: "assets/projects/gym/02-members.webp", w: 1068, h: 709 },
      { src: "assets/projects/gym/03-register-member.webp", w: 1009, h: 457 },
      { src: "assets/projects/gym/04-fingerprint-enrollment.webp", w: 1011, h: 449 },
      { src: "assets/projects/gym/05-memberships.webp", w: 1069, h: 708 },
      { src: "assets/projects/gym/06-payments.webp", w: 1071, h: 709 },
      { src: "assets/projects/gym/07-register-payment.webp", w: 333, h: 392 },
      { src: "assets/projects/gym/08-visits.webp", w: 1069, h: 711 }
    ],
    skills: [
      ["Python", "FastAPI", "SQLAlchemy 2", "Alembic", "PostgreSQL", "SQL", "pytest", "Git / GitHub", "C# / .NET", "SQL Server"],
      ["AWS EC2", "EBS", "VPC", "S3", "Systems Manager", "IAM", "Budgets", "Docker", "Docker Compose", "GitHub Actions", "Linux", "Nginx", "Cloudflare"],
      ["Cisco routing & switching", "TCP/IP", "Segmentation", "pfSense", "Windows Server", "Active Directory"]
    ]
  },

  en: {
    meta: {
      title: "Angel Gabriel Rodríguez López — Software Developer | Backend, Cloud & Infrastructure",
      description: "Software developer in Chetumal, Mexico (CCNA). Backend with Python, FastAPI, and PostgreSQL, plus the Linux, Docker, AWS, and networking to run it. Open to remote work."
    },
    ui: {
      skip: "Skip to content",
      menu: "Menu",
      nav: { about: "About", experience: "Experience", projects: "Projects", skills: "Skills", education: "Education", contact: "Contact" },
      resume: "Download résumé",
      resumeShort: "Résumé (PDF)",
      github: "GitHub",
      email: "Email",
      emailMe: "Email Angel",
      linkedin: "LinkedIn",
      newTab: "(opens in a new tab)",
      lang: "Español",
      langShort: "ES",
      langAria: "Ver el sitio en español",
      themeToDark: "Switch to dark theme",
      themeToLight: "Switch to light theme",
      stack: "Stack",
      repo: "View the repository",
      noRepo: "No public repository.",
      screenshots: "Screenshots",
      demoTitle: "Try it: interactive demo",
      demoNote: "A browser simulation built from the repository: same screens and the same rules (renewals that keep remaining days, the payment transaction, 1:N fingerprint matching) with sample data. The real app is a Windows desktop app and needs SQL Server and a DigitalPersona reader.",
      demoOpen: "Open the demo full screen",
      demoShort: "Interactive demo",
      expand: "Show details",
      evidence: "Evidence",
      realShots: "Screenshots of the real app",
      screenshotsNote: "Screenshots from the public repository, taken while the app ran locally. Names and amounts are sample data.",
      prev: "Previous",
      next: "Next",
      close: "Close",
      backToTop: "Back to top",
      status: { ok: "Active", done: "Completed" },
      kickers: {
        about: "About",
        experience: "Experience",
        projects: "Projects",
        skills: "Skills",
        education: "Education & certifications",
        contact: "Contact"
      },
      titles: {
        about: "A developer who also knows the network the software runs on.",
        experience: "Where I've worked",
        projects: "Selected projects",
        skills: "Technical skills",
        education: "Education & certifications",
        contact: "Open to software, cloud, and infrastructure roles, remote."
      },
      languagesTitle: "Languages",
      certsTitle: "Certifications",
      summaryTitle: "Summary",
      contactTitle: "Contact"
    },
    story: {
      hello: "Hi, I'm Angel!",
      kicker: "My story",
      title: "From cables and routers to software people use every day",
      glance: "At a glance",
      chapters: [
        { when: "2022", title: "It started with networks", text: "I began Network Engineering at UAQROO and learned how data really moves: routing, switching, TCP/IP, segmentation. That path ended with my CCNA, and with a habit of asking where software actually runs." },
        { when: "Feb – Jun 2025", title: "My first real system", text: "I built a desktop app together with a gym: memberships, billing, and fingerprint access control. It taught me that real users bring real edge cases, like renewals that must keep the days already paid.", link: "gym" },
        { when: "Jan – Sep 2026", title: "Infrastructure in the field", text: "As an IT infrastructure intern at SEDARPE, I coordinated a team of 4 to diagnose the network, reorganized it with segmentation, and deployed Windows Server, Active Directory, and pfSense." },
        { when: "Sep – Nov 2026", title: "Software in production", text: "The director of IQTP asked me to replace an online Excel tracker. I designed and shipped a FastAPI + PostgreSQL system that 9 attorneys and the director use today to manage 1,300–1,500 case files a year.", link: "iqtp" },
        { when: "Oct 2026", title: "Cloud, locked down", text: "I deployed a demo platform on AWS with no SSH at all: only Cloudflare on ports 80 and 443, Session Manager for admin, secrets in Parameter Store, and budget alerts.", link: "aws-notary" },
        { when: "Now", title: "Leveling up, in the open", text: "I'm building TechCards SRS, a spaced-repetition API with 173 tests in CI, using an AI-agent workflow where I set the acceptance criteria and review every change. Next: a remote role in software, cloud, or infrastructure.", link: "techcards" }
      ],
      readMore: "See it below",
      contactBox: "Have a role in mind?"
    },
    hero: {
      location: "Chetumal, Quintana Roo, Mexico · Available for remote work",
      headline: "Software Developer · Backend, Cloud & Infrastructure",
      lede: "Network Engineering graduate with a CCNA, focused on building software end to end: backend with Python, FastAPI, and PostgreSQL, and the Linux, Docker, and AWS infrastructure it runs on. I built and deployed a case-tracking system that attorneys at a public institution use today, running on Linux with Docker and HTTPS.",
      facts: ["CCNA · Active", "English B2", "In production at IQTP", "173 tests in CI"]
    },
    metrics: [
      { value: "1,300–1,500", label: "case files a year managed by the system I built" },
      { value: "10", label: "people using it in production" },
      { value: "20+", label: "PostgreSQL tables with versioned migrations" },
      { value: "173", label: "pytest tests in CI on TechCards SRS" }
    ],
    about: [
      "I recently graduated in Network Engineering from the Universidad Autónoma del Estado de Quintana Roo (UAQROO); my degree is being processed. I hold an active CCNA.",
      "My focus is backend development with Python, FastAPI, and PostgreSQL. I created and deployed a case-tracking system that attorneys at a public institution use every day, on Linux with Docker and HTTPS.",
      "I'm comfortable with the infrastructure software runs on: networks, firewalls, and AWS. Spanish is my native language and my English is B2."
    ],
    experience: [
      {
        role: "Backend Developer",
        project: "Appeals case-tracking system for attorneys",
        org: "Instituto Quintanarroense de Transparencia para el Pueblo (IQTP)",
        note: "Commissioned by the institute's director",
        dates: "Sep – Nov 2026",
        status: "In production",
        bullets: [
          "Replaced an online Excel tracker with a system that manages 1,300–1,500 case files a year: it records cases, filings, notifications, and consolidations, with procedural status and a history of every change.",
          "Designed the backend with role-based permissions, secure sessions, and a PostgreSQL schema of 20+ tables, with versioned migrations (SHA-256 checksums, advisory locks) and tests against a real PostgreSQL instance.",
          "Deployed it with Docker on the institute's Linux server over HTTPS; delivery accepted by the Head of IT. It is used by 10 people (9 attorneys and the director) and is now maintained by the institute's engineering team."
        ]
      },
      {
        role: "IT Infrastructure Intern",
        project: "Professional residency and social service",
        org: "SEDARPE — IT Department",
        note: "",
        dates: "Jan – Sep 2026",
        status: "Completed",
        bullets: [
          "Coordinated a team of 4 in assessing the existing network to find faults and improvement opportunities; reorganized the topology with segmentation.",
          "Deployed Windows Server with Active Directory and pfSense as the firewall; configured access points with separate SSIDs and switches with trunk links.",
          "Documented the resulting infrastructure and provided technical support to users."
        ]
      }
    ],
    evidence: [
      {
        diagramTitle: "System architecture",
        caption: "Simplified architecture of the system as deployed. Component names only; no internal data, hostnames, or addresses.",
        labels: {
          users: "Users", usersSub: "9 attorneys + the director",
          https: "HTTPS",
          server: "Institute's Linux server", docker: "Docker",
          web: "Web app", webSub: "Vue 3",
          api: "API", apiSub: "FastAPI · role-based permissions · secure sessions",
          db: "Database", dbSub: "PostgreSQL · 20+ tables",
          mig: "Versioned migrations", migSub: "SHA-256 checksums · advisory locks",
          tests: "Tests against a real PostgreSQL instance"
        },
        docs: [
          { title: "Delivery accepted by the Head of IT", detail: "Written confirmation available on request." },
          { title: "Now maintained by the institute's engineering team", detail: "Delivered in November 2026." }
        ]
      },
      {
        diagramTitle: "Resulting network design",
        caption: "Conceptual diagram of the reorganized network. Generic segment names; no real addresses, hostnames, or rules.",
        labels: {
          internet: "Internet",
          fw: "Firewall", fwSub: "pfSense",
          core: "Core switch", trunk: "Trunk links",
          access: "Access switches",
          srv: "Servers segment", srvSub: "Windows Server · Active Directory",
          users: "User segments", usersSub: "Separated by area",
          wifi: "Access points", wifiSub: "Independent SSIDs"
        },
        docs: [
          { title: "Official certificates", detail: "Professional residency and social service at SEDARPE. Available on request." },
          { title: "Infrastructure documentation", detail: "Written during the internship. Internal to SEDARPE, not published." }
        ]
      }
    ],
    projects: [
      {
        title: "TechCards SRS",
        subtitle: "Spaced-repetition REST API",
        dates: "Nov 2026 – present",
        status: "In progress",
        bullets: [
          "Designed a spaced-repetition (SM-2) REST API for practicing technical English for interviews: users fetch a deck's due cards, submit a grade, and the algorithm schedules the next review. 54 endpoints, 7 tables, 9 migrations.",
          "173 pytest tests in CI (GitHub Actions) on SQLite and PostgreSQL, with migration verification (alembic check) and a Docker image build.",
          "AI-agent-assisted development with a workflow I designed: scoped tasks, a local gate (ruff, pytest, alembic), independent review of the exact diff, CI on every PR, and custom and pstack skills to improve agent-written code. I defined the acceptance criteria and approved every change."
        ]
      },
      {
        title: "AWS demo deployment",
        subtitle: "Web platform for notary offices",
        dates: "Oct 2026",
        status: "Completed",
        bullets: [
          "Built the demo infrastructure on an EC2 instance (Amazon Linux 2023, us-east-2) with Docker Compose (app, PostgreSQL, Nginx, and GoTrue), an encrypted EBS volume, and two private S3 buckets.",
          "Locked down the network surface: Security Groups allow only ports 80 and 443 from Cloudflare IPs (SSL Full strict), no SSH; administration through Session Manager, secrets in Parameter Store, a dedicated IAM role, and cost alerts with AWS Budgets."
        ]
      },
      {
        title: "Gym management system",
        subtitle: "Open source · biometric access",
        dates: "Feb – Jun 2025",
        status: "Completed",
        bullets: [
          "Desktop system for memberships, billing, and access control, built together with a gym in a real-world setting.",
          "3-layer architecture, 1:N biometric identification (DigitalPersona U.are.U 4500) with an in-memory template cache, and atomic billing with row locking (UPDLOCK, ROWLOCK)."
        ]
      }
    ],
    galleryCaptions: [
      ["Dashboard", "Gym app home screen with a sidebar, recent payments, and income charts."],
      ["Members", "Members screen with a searchable table of status, plan, and dates."],
      ["Register a member", "Register member form for personal details, before fingerprint capture."],
      ["Fingerprint enrollment", "Fingerprint enrollment step on a DigitalPersona reader, showing sample 3 of 4."],
      ["Membership plans", "Membership plans table with duration and price, and a form to add a plan."],
      ["Payments", "Payments screen with totals by membership type and a date filter."],
      ["Register a payment", "Payment registration dialog with membership, price, and payment date."],
      ["Visits", "Visit registration screen with a short list of recorded visits."]
    ],
    skills: ["Backend", "Cloud & DevOps", "Networking & systems"],
    education: {
      degree: "Network Engineering",
      school: "Universidad Autónoma del Estado de Quintana Roo (UAQROO)",
      detail: "2022 – 2026 · Graduated, degree in process"
    },
    certs: [
      { name: "Cisco Certified Network Associate (CCNA)", detail: "Active · Cisco ID CSCO15055190" },
      { name: "Oracle Cloud Infrastructure AI Foundations Associate", detail: "Oracle" },
      { name: "AWS Certified Solutions Architect – Associate", detail: "In preparation · expected February 2027" }
    ],
    languages: ["Spanish — native", "English — B2"],
    contact: {
      lede: "Python, FastAPI, and PostgreSQL, with the Linux, Docker, and AWS skills to ship it. Based in Chetumal, Quintana Roo, Mexico, and available for remote work. I read every email."
    },
    footer: "© 2026 Angel Gabriel Rodríguez López"
  },

  es: {
    meta: {
      title: "Angel Gabriel Rodríguez López — Desarrollador de Software | Backend, Cloud e Infraestructura",
      description: "Desarrollador de software en Chetumal, México (CCNA). Backend con Python, FastAPI y PostgreSQL, y lo necesario en Linux, Docker, AWS y redes para operarlo. Disponible para trabajo remoto."
    },
    ui: {
      skip: "Ir al contenido",
      menu: "Menú",
      nav: { about: "Perfil", experience: "Experiencia", projects: "Proyectos", skills: "Habilidades", education: "Educación", contact: "Contacto" },
      resume: "Descargar CV",
      resumeShort: "CV (PDF)",
      github: "GitHub",
      email: "Correo",
      emailMe: "Escribir a Angel",
      linkedin: "LinkedIn",
      newTab: "(se abre en una pestaña nueva)",
      lang: "English",
      langShort: "EN",
      langAria: "View the site in English",
      themeToDark: "Cambiar a tema oscuro",
      themeToLight: "Cambiar a tema claro",
      stack: "Stack",
      repo: "Ver el repositorio",
      noRepo: "Sin repositorio público.",
      screenshots: "Capturas",
      demoTitle: "Pruébalo: demo interactiva",
      demoNote: "Simulación web construida a partir del repositorio: las mismas pantallas y las mismas reglas (renovaciones que conservan los días restantes, la transacción de cobro, identificación de huella 1:N) con datos de ejemplo. La app real es de escritorio para Windows y requiere SQL Server y un lector DigitalPersona.",
      demoOpen: "Abrir la demo en pantalla completa",
      demoShort: "Demo interactiva",
      expand: "Ver detalles",
      evidence: "Evidencia",
      realShots: "Capturas de la app real",
      screenshotsNote: "Capturas del repositorio público, tomadas con la app en ejecución local. Los nombres y montos son datos de ejemplo.",
      prev: "Anterior",
      next: "Siguiente",
      close: "Cerrar",
      backToTop: "Volver arriba",
      status: { ok: "Activo", done: "Concluido" },
      kickers: {
        about: "Perfil",
        experience: "Experiencia",
        projects: "Proyectos",
        skills: "Habilidades",
        education: "Educación y certificaciones",
        contact: "Contacto"
      },
      titles: {
        about: "Un desarrollador que también conoce la red donde corre el software.",
        experience: "Dónde he trabajado",
        projects: "Proyectos destacados",
        skills: "Habilidades técnicas",
        education: "Educación y certificaciones",
        contact: "Disponible para puestos de software, cloud e infraestructura, en remoto."
      },
      languagesTitle: "Idiomas",
      certsTitle: "Certificaciones",
      summaryTitle: "Resumen",
      contactTitle: "Contacto"
    },
    story: {
      hello: "¡Hola, soy Angel!",
      kicker: "Mi historia",
      title: "De cables y routers a software que la gente usa todos los días",
      glance: "En resumen",
      chapters: [
        { when: "2022", title: "Todo empezó con las redes", text: "Entré a Ingeniería en Redes en la UAQROO y aprendí cómo se mueven de verdad los datos: enrutamiento, conmutación, TCP/IP, segmentación. Ese camino terminó con mi CCNA y con la costumbre de preguntarme dónde corre realmente el software." },
        { when: "Feb. – Jun. 2025", title: "Mi primer sistema real", text: "Construí una app de escritorio junto con un gimnasio: membresías, cobranza y control de acceso con huella. Aprendí que los usuarios reales traen casos reales, como renovaciones que deben conservar los días ya pagados.", link: "gym" },
        { when: "Ene. – Sep. 2026", title: "Infraestructura en campo", text: "Como pasante de infraestructura de TI en SEDARPE, coordiné a un equipo de 4 personas para diagnosticar la red, la reorganicé con segmentación e implementé Windows Server, Active Directory y pfSense." },
        { when: "Sep. – Nov. 2026", title: "Software en producción", text: "El director del IQTP me encargó reemplazar un control en Excel en línea. Diseñé y entregué un sistema con FastAPI y PostgreSQL que hoy usan 9 abogados y el director para gestionar entre 1,300 y 1,500 expedientes al año.", link: "iqtp" },
        { when: "Oct. 2026", title: "La nube, bien cerrada", text: "Desplegué una plataforma de demostración en AWS sin SSH: solo Cloudflare en los puertos 80 y 443, Session Manager para administrar, secretos en Parameter Store y alertas de presupuesto.", link: "aws-notary" },
        { when: "Hoy", title: "Seguir creciendo, en público", text: "Estoy construyendo TechCards SRS, una API de repaso espaciado con 173 pruebas en CI, con un flujo de agentes de IA donde yo defino los criterios de aceptación y reviso cada cambio. Lo siguiente: un puesto remoto en software, cloud o infraestructura.", link: "techcards" }
      ],
      readMore: "Verlo abajo",
      contactBox: "¿Tienes un puesto en mente?"
    },
    hero: {
      location: "Chetumal, Quintana Roo, México · Disponible para trabajo remoto",
      headline: "Desarrollador de Software · Backend, Cloud e Infraestructura",
      lede: "Egresado de Ingeniería en Redes con certificación CCNA, enfocado en construir software de punta a punta: backend con Python, FastAPI y PostgreSQL, y la infraestructura en Linux, Docker y AWS donde corre. Creé y desplegué un sistema de seguimiento de expedientes que hoy usan los abogados de una institución pública, en Linux con Docker y HTTPS.",
      facts: ["CCNA · Vigente", "Inglés B2", "En producción en el IQTP", "173 pruebas en CI"]
    },
    metrics: [
      { value: "1,300–1,500", label: "expedientes al año gestionados por el sistema que construí" },
      { value: "10", label: "personas lo usan en producción" },
      { value: "20+", label: "tablas PostgreSQL con migraciones versionadas" },
      { value: "173", label: "pruebas pytest en CI en TechCards SRS" }
    ],
    about: [
      "Soy egresado de Ingeniería en Redes por la Universidad Autónoma del Estado de Quintana Roo (UAQROO), con el título en trámite, y cuento con la certificación CCNA vigente.",
      "Me enfoco en backend con Python, FastAPI y PostgreSQL. Creé y desplegué un sistema de seguimiento de expedientes que hoy usan los abogados de una institución pública, en Linux con Docker y HTTPS.",
      "Trabajo cómodamente con la infraestructura donde corre el software: redes, firewalls y AWS. Mi idioma nativo es el español y mi nivel de inglés es B2."
    ],
    experience: [
      {
        role: "Desarrollador backend",
        project: "Sistema de seguimiento de recursos de revisión para abogados",
        org: "Instituto Quintanarroense de Transparencia para el Pueblo (IQTP)",
        note: "Proyecto por encargo del director del instituto",
        dates: "Sep. – Nov. 2026",
        status: "En producción",
        bullets: [
          "Reemplacé el control en Excel en línea por un sistema que gestiona entre 1,300 y 1,500 expedientes al año: registra expedientes, actuaciones, notificaciones y acumulaciones, con estado procesal e historial de cada cambio.",
          "Diseñé el backend con permisos por rol, sesiones seguras y un esquema PostgreSQL de más de 20 tablas, con migraciones versionadas (checksums SHA-256, advisory locks) y pruebas contra PostgreSQL real.",
          "Lo desplegué en Docker sobre el servidor Linux del Instituto con HTTPS; entrega aceptada por el Jefe de TI. Hoy lo usan 10 personas (9 abogados y el director) y queda a cargo del equipo de ingeniería del Instituto."
        ]
      },
      {
        role: "Pasante de Infraestructura de TI",
        project: "Residencia profesional y servicio social",
        org: "SEDARPE — Depto. de Informática",
        note: "",
        dates: "Ene. – Sep. 2026",
        status: "Concluido",
        bullets: [
          "Coordiné a un equipo de 4 personas en el diagnóstico de la red existente para identificar fallas y oportunidades de mejora; reorganicé la topología con segmentación.",
          "Implementé Windows Server con Active Directory y pfSense como firewall; configuré puntos de acceso con SSIDs independientes y switches con enlaces troncales.",
          "Documenté la infraestructura resultante y di soporte técnico a usuarios."
        ]
      }
    ],
    evidence: [
      {
        diagramTitle: "Arquitectura del sistema",
        caption: "Arquitectura simplificada del sistema tal como se desplegó. Solo nombres de componentes; sin datos internos, nombres de equipos ni direcciones.",
        labels: {
          users: "Usuarios", usersSub: "9 abogados + el director",
          https: "HTTPS",
          server: "Servidor Linux del Instituto", docker: "Docker",
          web: "Aplicación web", webSub: "Vue 3",
          api: "API", apiSub: "FastAPI · permisos por rol · sesiones seguras",
          db: "Base de datos", dbSub: "PostgreSQL · más de 20 tablas",
          mig: "Migraciones versionadas", migSub: "Checksums SHA-256 · advisory locks",
          tests: "Pruebas contra PostgreSQL real"
        },
        docs: [
          { title: "Entrega aceptada por el Jefe de TI", detail: "Constancia por escrito disponible a solicitud." },
          { title: "Hoy a cargo del equipo de ingeniería del Instituto", detail: "Entregado en noviembre de 2026." }
        ]
      },
      {
        diagramTitle: "Diseño de red resultante",
        caption: "Diagrama conceptual de la red reorganizada. Nombres de segmento genéricos; sin direcciones, nombres de equipos ni reglas reales.",
        labels: {
          internet: "Internet",
          fw: "Firewall", fwSub: "pfSense",
          core: "Switch principal", trunk: "Enlaces troncales",
          access: "Switches de acceso",
          srv: "Segmento de servidores", srvSub: "Windows Server · Active Directory",
          users: "Segmentos de usuarios", usersSub: "Separados por área",
          wifi: "Puntos de acceso", wifiSub: "SSIDs independientes"
        },
        docs: [
          { title: "Constancias oficiales", detail: "Residencia profesional y servicio social en SEDARPE. Disponibles a solicitud." },
          { title: "Documentación de la infraestructura", detail: "Elaborada durante la residencia. Interna de SEDARPE, no se publica." }
        ]
      }
    ],
    projects: [
      {
        title: "TechCards SRS",
        subtitle: "API REST de repaso espaciado",
        dates: "Nov. 2026 – actualidad",
        status: "En desarrollo",
        bullets: [
          "Diseñé una API REST de repaso espaciado (SM-2) para practicar inglés técnico de entrevistas: el usuario consulta las tarjetas pendientes de un mazo, registra su calificación y el algoritmo reprograma el siguiente repaso. 54 endpoints, 7 tablas, 9 migraciones.",
          "173 pruebas pytest en CI (GitHub Actions) sobre SQLite y PostgreSQL, con verificación de migraciones (alembic check) y build de la imagen Docker.",
          "Desarrollo asistido por agentes de IA con un flujo que diseñé: encargos acotados, gate local (ruff, pytest, alembic), revisión independiente del diff exacto, CI en cada PR y skills propios y de pstack para mejorar el código de los agentes. Yo definí los criterios de aceptación y aprobé cada cambio."
        ]
      },
      {
        title: "Despliegue de demostración en AWS",
        subtitle: "Plataforma web para notarías",
        dates: "Oct. 2026",
        status: "Concluido",
        bullets: [
          "Monté la infraestructura de la demo en una instancia EC2 (Amazon Linux 2023, us-east-2) con Docker Compose (app, PostgreSQL, Nginx y GoTrue), volumen EBS cifrado y dos buckets S3 privados.",
          "Cerré la superficie de red: Security Groups solo a los puertos 80 y 443 desde IPs de Cloudflare (SSL Full strict), sin SSH; administración con Session Manager, secretos en Parameter Store, rol IAM dedicado y alertas de costo con AWS Budgets."
        ]
      },
      {
        title: "Sistema de gestión de gimnasio",
        subtitle: "Open source · acceso biométrico",
        dates: "Feb. – Jun. 2025",
        status: "Concluido",
        bullets: [
          "Sistema de escritorio para membresías, cobranza y control de accesos, desarrollado junto con un gimnasio en un entorno real.",
          "Arquitectura de 3 capas, identificación biométrica 1:N (DigitalPersona U.are.U 4500) con caché de plantillas en memoria y cobranza atómica con bloqueo de fila (UPDLOCK, ROWLOCK)."
        ]
      }
    ],
    galleryCaptions: [
      ["Inicio", "Pantalla de inicio de la app con barra lateral, pagos recientes y gráficas de ingresos."],
      ["Miembros", "Pantalla de miembros con tabla de estado, plan y fechas, con búsqueda."],
      ["Registrar miembro", "Formulario de registro de datos personales, antes de capturar la huella."],
      ["Registro de huella", "Paso de registro de huella en un lector DigitalPersona, muestra 3 de 4."],
      ["Membresías", "Tabla de planes de membresía con duración y precio, y formulario para agregar un plan."],
      ["Pagos", "Pantalla de pagos con totales por tipo de membresía y filtro por fecha."],
      ["Registrar pago", "Diálogo de registro de pago con membresía, precio y fecha."],
      ["Visitas", "Pantalla de registro de visitas con una lista breve de visitas."]
    ],
    skills: ["Backend", "Cloud y DevOps", "Redes y sistemas"],
    education: {
      degree: "Ingeniería en Redes",
      school: "Universidad Autónoma del Estado de Quintana Roo (UAQROO)",
      detail: "2022 – 2026 · Egresado, título en trámite"
    },
    certs: [
      { name: "Cisco Certified Network Associate (CCNA)", detail: "Vigente · Cisco ID CSCO15055190" },
      { name: "Oracle Cloud Infrastructure AI Foundations Associate", detail: "Oracle" },
      { name: "AWS Certified Solutions Architect – Associate", detail: "En preparación · fecha estimada: febrero de 2027" }
    ],
    languages: ["Español — nativo", "Inglés — B2"],
    contact: {
      lede: "Python, FastAPI y PostgreSQL, con lo necesario en Linux, Docker y AWS para ponerlo en producción. Vivo en Chetumal, Quintana Roo, México, y estoy disponible para trabajo remoto. Leo cada correo."
    },
    footer: "© 2026 Angel Gabriel Rodríguez López"
  }
};
