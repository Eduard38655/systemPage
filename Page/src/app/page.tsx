"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Bot, Boxes, Camera, ChevronDown, Code2, Cog, Cpu, Database, Menu, MessageCircle, Network, Palette, ShieldCheck, Sparkles, Wrench, X, Zap } from "lucide-react";

const themes = [
  ["Ocean", "#16d5f3", "#1688ff"],
  ["Royal", "#286cff", "#8c5cff"],
  ["Sunset", "#ff6b35", "#ec4899"],
  ["Emerald", "#10b981", "#22d3ee"],
  ["Violet", "#8b5cf6", "#d946ef"],
  ["Dark", "#8b919d", "#3f464f"],
  ["Light", "#64748b", "#94a3b8"],
];

const copy = {
  ES: {
    nav: ["Inicio", "Servicios", "Inteligencia artificial", "Tecnologias", "Nosotros", "Contacto"],
    eyebrow: "Ingenieria tecnologica a tu medida",
    titleStart: "Convertimos tus ideas",
    titleAccent: "en soluciones tecnológicas",
    titleEnd: "",
    hero: "Desarrollamos paginas web, aplicaciones, sistemas empresariales e integraciones con inteligencia artificial diseñadas para las necesidades reales de cada negocio.",
    heroPrimary: "Conocer nuestros servicios",
    heroSecondary: "Solicitar una cotizacion",
    visual: ["Desarrollo", "Sistemas", "IA", "Integracion"],
    servicesKicker: "NUESTROS SERVICIOS",
    servicesTitle: "Soluciones tecnológicas para llevar tu negocio al siguiente nivel",
    servicesIntro: "Creamos tecnología útil, moderna y adaptada a la forma en que trabaja tu empresa.",
    services: [
      { Icon: Code2, title: "Desarrollo de paginas web", description: "Sitios modernos y profesionales para negocios, empresas, comercios, restaurantes, hoteles y proyectos digitales." },
      { Icon: Boxes, title: "Desarrollo de sistemas a medida", description: "Sistemas ERP, CRM, POS, facturacion, inventario, recursos humanos, contabilidad y gestion operativa." },
      { Icon: Bot, title: "Inteligencia artificial e integracion de IA", description: "Chatbots, asistentes virtuales, automatizacion, analisis de documentos y integracion con modelos de IA." },
      { Icon: Cog, title: "Automatizacion empresarial", description: "Reduccion de tareas repetitivas mediante reportes, flujos de trabajo, recordatorios e integraciones." },
      { Icon: Cpu, title: "Desarrollo de aplicaciones", description: "Aplicaciones web, empresariales, mobiles, progresivas y plataformas administrativas desde cualquier dispositivo." },
      { Icon: Network, title: "Integracion de sistemas y APIs", description: "Conexion de APIs REST, bases de datos, pasarelas de pago y plataformas empresariales." },
      { Icon: Palette, title: "Diseno y experiencia de usuario", description: "Interfaces modernas, prototipos, dashboards y mejoras de usabilidad y accesibilidad." },
      { Icon: Wrench, title: "Mantenimiento y soporte tecnologico", description: "Correccion de errores, actualizaciones, mejoras, rendimiento y asistencia tecnica continua." },
    ],
    explore: "Explorar servicio",
    aiKicker: "INTELIGENCIA ARTIFICIAL",
    aiTitle: "IA para llevar tu negocio mucho mas lejos",
    aiText: "Incorporamos inteligencia artificial en paginas web, aplicaciones y sistemas empresariales para crear experiencias mas inteligentes y automatizar tareas.",
    aiItems: ["Chatbots y asistentes virtuales", "Integracion con OpenAI y Gemini", "Automatizacion y analisis inteligente"],
    customKicker: "SOLUCIONES PERSONALIZADAS",
    customTitle: "Necesitas algo diferente?",
    customText: "Desarrollamos soluciones desde cero, teniendo en cuenta los procesos, objetivos y necesidades de cada cliente.",
    customButton: "Cuentanos tu idea",
    customTagline: "No te adaptes a un sistema. Construyamos un sistema que se adapte a ti.",
    techKicker: "TECNOLOGIAS",
    techTitle: "Tecnologia e innovacion",
    techIntro: "Trabajamos con tecnologias modernas y seleccionamos las herramientas segun los objetivos y la complejidad de cada proyecto.",
    techCategories: [
      ["Frontend", "React, Next.js y interfaces web modernas"],
      ["Backend", "APIs, servicios y aplicaciones escalables"],
      ["Bases de datos", "Soluciones SQL y NoSQL segun el proyecto"],
      ["Cloud", "Desarrollo y despliegue en servicios en la nube"],
      ["Integraciones", "Conexiones REST, pagos y plataformas externas"],
      ["Inteligencia artificial", "Modelos, asistentes, agentes y automatizaciones"],
    ],
    processKicker: "COMO TRABAJAMOS",
    processTitle: "De la idea a una solucion funcional",
    process: [
      ["Escuchamos tu idea", "Conocemos tu negocio y entendemos lo que necesitas."],
      ["Planificamos la solucion", "Definimos funcionalidades, tecnologias y alcance."],
      ["Desarrollamos tu proyecto", "Construimos una solucion adaptada a tus requerimientos."],
      ["Probamos y entregamos", "Verificamos su funcionamiento y realizamos la puesta en marcha."],
      ["Te acompanamos", "Ofrecemos mantenimiento y mejoras segun tus necesidades."],
    ],
    finalKicker: "TIENES UNA IDEA?",
    finalTitle: "Hagamosla realidad",
    finalText: "No necesitas conocer de programación ni saber qué tecnologías utilizar. Explícanos qué necesitas y te ayudaremos a encontrar la solución tecnológica adecuada.",
    finalButton: "Solicitar una cotizacion",
    finalTagline: "Tecnologia diseñada alrededor de tus necesidades.",
    footerText: "Tecnología diseñada alrededor de tus necesidades.",
    footerServices: "Servicios",
    footerCompany: "Empresa",
    footerContact: "Contacto",
  },
  EN: {
    nav: ["Home", "Services", "Artificial intelligence", "Technologies", "About", "Contact"],
    eyebrow: "Technology engineering tailored to you",
    titleStart: "We build the future",
    titleAccent: "digital",
    titleEnd: "of your company.",
    hero: "We develop intelligent solutions that help businesses evolve. Web applications, enterprise systems and artificial intelligence to transform processes and empower companies.",
    heroPrimary: "Explore our services",
    heroSecondary: "Request a quote",
    visual: ["Development", "ERP", "AI", "Integration"],
    servicesKicker: "OUR SERVICES",
    servicesTitle: "Solutions created to grow your business",
    servicesIntro: "Digital solutions, electronic security and professional technical support for your home or business.",
    services: [
      { Icon: Code2, title: "Software development", description: "Web applications, enterprise platforms and custom administrative systems." },
      { Icon: Boxes, title: "ERP systems", description: "Control inventory, finance, purchasing, sales, payroll and operations from one place." },
      { Icon: Cpu, title: "APIs and integrations", description: "Connect platforms, automate processes and build scalable backend architectures." },
      { Icon: Bot, title: "Artificial intelligence", description: "Chatbots, virtual assistants, agents and intelligent automation for your company." },
      { Icon: Camera, title: "Security cameras", description: "Professional installation, setup and real-time monitoring from your phone or control center." },
      { Icon: ShieldCheck, title: "Alarm systems and electric fences", description: "Installation and configuration of security systems for homes, shops and businesses." },
      { Icon: Network, title: "Network configuration", description: "Wired and wireless network setup, optimization and technical support." },
      { Icon: Cog, title: "Gate motors", description: "Installation, setup and maintenance of motors for electric doors and gates." },
      { Icon: Wrench, title: "Computers and maintenance", description: "Preventive maintenance, optimization and technical support for computers." },
    ],
    explore: "Explore service",
    aiKicker: "ARTIFICIAL INTELLIGENCE",
    aiTitle: "AI to take your business much further.",
    aiText: "We integrate artificial intelligence into business platforms and processes to improve productivity and support data-driven decisions.",
    aiItems: ["Intelligent automation", "AI assistants and agents", "ERP and CRM integration"],
    customKicker: "CUSTOM SOLUTIONS",
    customTitle: "Need something different?",
    customText: "We develop solutions from scratch, taking into account each client's processes, goals and needs.",
    customButton: "Tell us your idea",
    customTagline: "Do not adapt to a system. Let's build a system that adapts to you.",
    techKicker: "TECHNOLOGIES",
    techTitle: "A modern and flexible ecosystem",
    techIntro: "We work with modern technologies and select tools based on each project's goals and complexity.",
    techCategories: [
      ["Languages", "JavaScript, TypeScript, C#, Python, Java, PHP, Go, SQL"],
      ["Frontend", "React, Next.js, Vue.js, HTML5, CSS3, Tailwind CSS"],
      ["Backend", "Node.js, ASP.NET Core, Express.js, REST APIs"],
      ["Databases", "SQL Server, PostgreSQL, MySQL, MongoDB, Redis"],
      ["Artificial intelligence", "OpenAI, LLM models, natural language processing, AI agents"],
      ["Cloud and DevOps", "Microsoft Azure, AWS, Docker, GitHub, IIS"],
    ],
    portfolioKicker: "PORTFOLIO",
    portfolioTitle: "Projects that solve real business needs",
    portfolioIntro: "A selection of digital solutions designed to optimize business operations.",
    projectCategory: "Administrative system",
    projectTitle: "Olivos Laundry",
    projectText: "Enterprise platform created to centralize laundry operations, simplify access to each work area and keep every service detail organized.",
    projectItems: ["Modern and secure interface", "Operations management", "Clear experience for the work team"],
    projectButton: "Request a similar solution",
    liveVideoButton: "Open system",
    whyKicker: "WHY NEXORA",
    whyTitle: "Reliable engineering, from idea to production.",
    trust: [
      ["Security", "Best practices and protection from the design stage."],
      ["Scalability", "Architectures prepared to grow."],
      ["Automation", "More efficient processes and less manual work."],
    ],
    processKicker: "HOW WE WORK",
    processTitle: "From idea to a working solution",
    process: [
      ["We listen to your idea", "We learn about your business and understand what you need."],
      ["We plan the solution", "We define features, technologies and scope."],
      ["We develop your project", "We build a solution adapted to your requirements."],
      ["We test and deliver", "We verify functionality and complete the launch."],
      ["We support you", "We provide maintenance and improvements as needed."],
    ],
    finalKicker: "HAVE AN IDEA?",
    finalTitle: "Let's make it real",
    finalText: "You do not need to know programming or decide which technologies to use. Tell us what you need and we will help you find the right technology solution.",
    finalButton: "Request a quote",
    finalTagline: "Technology designed around your needs.",
    footerText: "Digital solutions, enterprise systems and artificial intelligence to grow your business.",
    footerServices: "Services",
    footerCompany: "Company",
    footerContact: "Contact",
  },
} as const;

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [themeOpen, setThemeOpen] = useState(false);
  const [language, setLanguage] = useState<"ES" | "EN">("ES");
  const t = copy[language];

  useEffect(() => {
    const savedTheme = localStorage.getItem("nexora-theme");
    if (savedTheme) {
      const index = themes.findIndex(([name]) => name === savedTheme);
      if (index >= 0) applyTheme(index);
    }
    const savedLanguage = localStorage.getItem("nexora-language");
    if (savedLanguage === "EN" || savedLanguage === "ES") {
      setLanguage(savedLanguage);
      document.documentElement.lang = savedLanguage === "ES" ? "es" : "en";
    }

    const revealElements = Array.from(
      document.querySelectorAll<HTMLElement>(".reveal-on-scroll"),
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-visible", entry.isIntersecting);
        });
      },
      { threshold: 0.08, rootMargin: "-6% 0px -8% 0px" },
    );

    revealElements.forEach((element) => {
      const bounds = element.getBoundingClientRect();
      if (bounds.top < window.innerHeight * 0.92 && bounds.bottom > window.innerHeight * 0.08) {
        element.classList.add("is-visible");
      }
      observer.observe(element);
    });
    document.documentElement.classList.add("reveal-enabled");

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-enabled");
    };
  }, []);

  function changeLanguage() {
    const nextLanguage = language === "ES" ? "EN" : "ES";
    setLanguage(nextLanguage);
    localStorage.setItem("nexora-language", nextLanguage);
    document.documentElement.lang = nextLanguage === "ES" ? "es" : "en";
  }

  function applyTheme(index: number) {
    const [name, primary, secondary] = themes[index];
    document.documentElement.dataset.theme = name.toLowerCase();
    document.documentElement.style.setProperty("--primary", primary);
    document.documentElement.style.setProperty("--secondary", secondary);
  }

  function setTheme(index: number) {
    applyTheme(index);
    localStorage.setItem("nexora-theme", themes[index][0]);
    setThemeOpen(false);
  }

  const whatsappMessage = language === "ES"
    ? "Hola, estoy interesado en conocer los servicios de Nexora Technologies. Me gustaria recibir informacion sobre sus soluciones tecnologicas."
    : "Hello, I am interested in learning about Nexora Technologies services. I would like information about your technology solutions.";
  const whatsappUrl = `https://wa.me/18299160676?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="site-shell">
      <header className="navbar">
        <a className="brand" href="#inicio" aria-label="Nexora Technologies">
          <img src="/nexora-logo.png" alt="Logotipo de Nexora Technologies" />
        </a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label={language === "ES" ? "Navegacion principal" : "Main navigation"}>
          <a href="#inicio">{t.nav[0]}</a><a href="#servicios">{t.nav[1]}</a><a href="#ia">{t.nav[2]}</a>
          <a href="#tecnologias">{t.nav[3]}</a><a href="#personalizadas">{t.nav[4]}</a><a href="#contacto">{t.nav[5]}</a>
        </nav>
        <div className="nav-actions">
          <button className="language-button" onClick={changeLanguage} aria-label={language === "ES" ? "Cambiar a ingles" : "Switch to Spanish"}>{language}</button>
          <div className="theme-wrap">
            <button className="theme-button" onClick={() => setThemeOpen(!themeOpen)} aria-label="Cambiar tema"><Palette size={18} /><ChevronDown size={14} /></button>
            {themeOpen && <div className="theme-menu">{themes.map(([name, primary, secondary], index) => (
              <button key={name} onClick={() => setTheme(index)}><span className="theme-preview" style={{ background: `linear-gradient(135deg, ${primary}, ${secondary})` }} />{name}</button>
            ))}</div>}
          </div>
          <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="orb orb-one" /><div className="orb orb-two" />
          <div className="hero-copy reveal-on-scroll" data-reveal="up">
            <div className="eyebrow"><Sparkles size={15} /> {t.eyebrow}</div>
            <h1>{t.titleStart} <span>{t.titleAccent}</span> {t.titleEnd}</h1>
            <p>{t.hero}</p>
            <div className="hero-actions"><a className="primary-button" href="#servicios">{t.heroPrimary} <ArrowRight size={18} /></a><a className="secondary-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.heroSecondary}</a></div>
          </div>
          <div className="hero-visual reveal-on-scroll" data-reveal="zoom" aria-label="Arquitectura tecnologica Nexora">
            <div className="visual-grid" /><div className="core-logo"><img src="/nexora-logo.png" alt="Logo Nexora Technologies" /></div>
            <div className="float-card card-one"><Code2 /><span>{t.visual[0]}</span></div><div className="float-card card-two"><Database /><span>{t.visual[1]}</span></div>
            <div className="float-card card-three"><Bot /><span>{t.visual[2]}</span></div><div className="float-card card-four"><Network /><span>{t.visual[3]}</span></div>
          </div>
        </section>

        <section className="section" id="servicios">
          <div className="section-heading reveal-on-scroll" data-reveal="up"><div><span className="kicker">{t.servicesKicker}</span><h2>{t.servicesTitle}</h2></div><p>{t.servicesIntro}</p></div>
          <div className="services-grid">
            {t.services.map(({ Icon, title, description }) => (
              <article className="service-card reveal-on-scroll" data-reveal="up" key={title}><div className="service-icon"><Icon size={26} /></div><h3>{title}</h3><p>{description}</p><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.explore} <ArrowRight size={15} /></a></article>
            ))}
          </div>
        </section>

        <section className="section ai-section" id="ia">
          <div className="ai-copy reveal-on-scroll" data-reveal="left"><span className="kicker">{t.aiKicker}</span><h2>{t.aiTitle}</h2><p>{t.aiText}</p><div className="ai-list"><span><Zap size={16} /> {t.aiItems[0]}</span><span><Bot size={16} /> {t.aiItems[1]}</span><span><Database size={16} /> {t.aiItems[2]}</span></div></div>
          <div className="neural-panel reveal-on-scroll" data-reveal="right"><div className="neural-core"><Cpu size={56} /></div>{[0,1,2,3,4,5].map((item) => <span className={`node node-${item}`} key={item} />)}</div>
        </section>

        <section className="section custom-section" id="personalizadas">
          <div className="custom-copy reveal-on-scroll" data-reveal="left">
            <span className="kicker">{t.customKicker}</span>
            <h2>{t.customTitle}</h2>
            <p>{t.customText}</p>
            <strong>{t.customTagline}</strong>
          </div>
          <a className="primary-button reveal-on-scroll" data-reveal="right" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
            {t.customButton} <ArrowRight size={18} />
          </a>
        </section>

        <section className="section" id="tecnologias">
          <div className="section-heading compact reveal-on-scroll" data-reveal="up"><div><span className="kicker">{t.techKicker}</span><h2>{t.techTitle}</h2></div><p>{t.techIntro}</p></div>
          <div className="stack-grid">
            {[
              { Icon: Code2, title: t.techCategories[0][0], items: t.techCategories[0][1] },
              { Icon: Boxes, title: t.techCategories[1][0], items: t.techCategories[1][1] },
              { Icon: Cpu, title: t.techCategories[2][0], items: t.techCategories[2][1] },
              { Icon: Database, title: t.techCategories[3][0], items: t.techCategories[3][1] },
              { Icon: Bot, title: t.techCategories[4][0], items: t.techCategories[4][1] },
              { Icon: Network, title: t.techCategories[5][0], items: t.techCategories[5][1] },
            ].map(({ Icon, title, items }) => (
              <article className="stack-card reveal-on-scroll" data-reveal="up" key={title}>
                <div className="stack-icon"><Icon size={24} /></div>
                <h3>{title}</h3>
                <p>{items}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section process-section" id="nosotros">
          <div className="section-heading compact reveal-on-scroll" data-reveal="up">
            <div><span className="kicker">{t.processKicker}</span><h2>{t.processTitle}</h2></div>
          </div>
          <div className="process-grid">
            {t.process.map(([title, copy], index) => (
              <article className="process-card reveal-on-scroll" data-reveal="up" key={title}>
                <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section final-section" id="contacto">
          <div className="reveal-on-scroll" data-reveal="left">
            <span className="kicker">{t.finalKicker}</span>
            <h2>{t.finalTitle}</h2>
            <p>{t.finalText}</p>
          </div>
          <div className="final-actions reveal-on-scroll" data-reveal="right">
            <a className="primary-button" href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.finalButton} <ArrowRight size={18} /></a>
            <strong>{t.finalTagline}</strong>
          </div>
        </section>

      </main>
      <footer className="footer">
        <div className="footer-brand reveal-on-scroll" data-reveal="up"><img src="/nexora-logo.png" alt="Nexora Technologies" /><p>{t.footerText}</p></div>
        <div className="reveal-on-scroll" data-reveal="up"><strong>{t.footerServices}</strong><a href="#servicios">{t.services[0].title}</a><a href="#servicios">{t.services[4].title}</a><a href="#ia">{t.services[3].title}</a></div>
        <div className="reveal-on-scroll" data-reveal="up"><strong>{t.footerCompany}</strong><a href="#personalizadas">{t.nav[4]}</a><a href="#nosotros">{t.nav[3]}</a><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">{t.footerContact}</a></div>
        <div className="reveal-on-scroll" data-reveal="up"><strong>{t.footerContact}</strong><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">+1 829 916 0676</a><span>Technology that transforms businesses.</span></div>
      </footer>
      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label={language === "ES" ? "Contactar por WhatsApp" : "Contact via WhatsApp"}><MessageCircle size={26} /><span>WhatsApp</span></a>
    </div>
  );
}
