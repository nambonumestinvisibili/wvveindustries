import React, { useEffect, useState } from "react";

const businessDetails = {
  email: "wvveindustries@gmail.com",
  phone: "789228689",
  linkedin: "https://www.linkedin.com/in/dawiddholewa/",
  registeredName: "WVVEINDUSTRIES Dawid Holewa",
  nip: "9731117069"
};

const copy = {
  en: {
    nav: ["About", "Experience", "Projects"],
    mainNavLabel: "Main navigation",
    languageLabel: "Choose language",
    pageTitle: "Dawid Holewa — Software Engineer",
    navCta: "Get in touch",
    heroKicker: "SOFTWARE ENGINEER · POLAND",
    darkMode: "Switch to dark mode",
    lightMode: "Switch to light mode",
    darkModeShort: "Dark",
    lightModeShort: "Light",
    heroTitle: ["I build software", "that keeps", "work moving."],
    heroText:
      "Backend, cloud and product delivery - from the first technical decisions through to production.",
    heroPrimary: "Discuss a project",
    heroSecondary: "See selected work",
    heroCardLabel: "FROM IDEA TO RELEASE",
    heroCardTitle: "Plan.",
    heroCardAccent: "Build. Ship.",
    heroCardText: "Backend systems, cloud features and product work.",
    heroNote: "Available for software projects",
    location: "Poland · Local and international projects",
    aboutLabel: "01 / ABOUT",
    aboutTitle: "From the first design through to production.",
    aboutText:
      "I'm Dawid, a software engineer focused on backend systems, cloud features and product integrations. I like getting involved early, understanding the problem, and carrying the solution through implementation and release.",
    aboutTextTwo:
      "Since 2026, I have been taking on software development projects through my own business. I'm especially interested in cloud systems, identity, document workflows and practical AI integrations.",
    servicesLabel: "WHAT I WORK ON",
    services: [
      {
        title: ".NET and backend",
        text: "APIs, services and application features that support the product.",
      },
      {
        title: "Azure and cloud delivery",
        text: "Cloud features, asynchronous workflows and integrations with existing systems.",
      },
      {
        title: "Web apps and product work",
        text: "React and Angular frontends, with backend work when a feature needs both.",
      },
      {
        title: "AI integrations",
        text: "LLM integrations, AI agents and MLOps for existing products.",
      },
    ],
    experienceLabel: "02 / EXPERIENCE",
    experienceTitle: "A few years of building and shipping software.",
    experienceIntro:
      "I spent more than three years at AXA IT Solutions, most recently on cloud features, IAM delivery and production monitoring. Since 2026, I've been self-employed.",
    jobs: [
      {
        dates: "2026 — PRESENT",
        role: "Software Engineer",
        company: "Self-employed",
        details:
          "Taking on software development projects across backend systems, cloud and product delivery.",
      },
      {
        dates: "JAN 2024 — DEC 2025",
        role: ".NET Developer",
        company: "AXA IT Solutions",
        details:
          "In 2025, worked on document upload and IAM from solution design through release, followed by monitoring and ongoing improvements.",
      },
      {
        dates: "JUL 2022 — JAN 2024",
        role: "Junior .NET Developer",
        company: "AXA IT Solutions",
        details:
          "Developed .NET services and web applications using Azure, databases and distributed systems.",
      },
      {
        dates: "JUN 2021 — JUL 2022",
        role: "Junior Full Stack Developer",
        company: "oakfusion",
        details:
          "Built features across business systems, integrations and workflow applications.",
      },
    ],
    projectsLabel: "03 / SELECTED PROJECTS",
    projectsTitle: "Selected work.",
    projectsIntro:
      "A few projects from my time at AXA IT Solutions - what I worked on and what changed.",
    projects: [
      {
        number: "01",
        category: "AZURE · DOCUMENT WORKFLOW",
        title: "Async document upload on Azure",
        text: "Built an Azure-based, cloud-native upload flow using SAS tokens and asynchronous processing. It moved long-running work out of the user's request path and helped improve application performance by 43%.",
        tags: ["Azure", "Async processing", "SAS tokens"],
      },
      {
        number: "02",
        category: "IDENTITY · ACCESS",
        title: "IAM migration for 2 million accounts",
        text: "Worked across the full delivery: solution design, implementation, migration, rollout, testing, monitoring and ongoing improvements.",
        tags: ["IAM", "Migration", "Monitoring"],
      },
      {
        number: "03",
        category: "2025 · OBSERVABILITY",
        title: "Monitoring for production issues",
        text: "Proposed and implemented monitoring features that helped the team identify and respond to production issues faster.",
        tags: [".NET", "Observability", "Monitoring"],
      },
    ],
    pricingEyebrow: "PRICING",
    pricingTitle: "A quote based on the work.",
    pricingText:
      "I price each project individually once we have agreed on the scope. Send me a short description and I'll come back with a proposed approach and quote.",
    pricingCta: "Talk through a project",
    contactLabel: "GET IN TOUCH",
    contactTitle: "What are you working on?",
    contactText:
      "If you need help building, improving or shipping a software product, send me a note and tell me a little about it.",
    contactCta: "Email me",
    contactMissing: "[ADD PUBLIC EMAIL]",
    detailsTitle: "Business details",
    businessNameLabel: "Business name",
    nipLabel: "NIP",
    addressLabel: "Business address",
    emailLabel: "Email",
    phoneLabel: "Phone",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    ceidgLabel: "CEIDG profile",
    ceidgLinkText: "Open CEIDG entry",
    registeredNameMissing: "[REGISTERED BUSINESS NAME]",
    addressMissing: "[BUSINESS ADDRESS]",
    phoneMissing: "[ADD PHONE NUMBER]",
    linkedinMissing: "[ADD LINKEDIN URL]",
    githubMissing: "[ADD GITHUB URL]",
    ceidgMissing: "[ADD CEIDG PROFILE LINK]",
    legalIntro: "Dawid Holewa, sole trader operating under the business name",
    legalOutro: "Business information is shown here for contact and identification.",
    footer: "Software engineer · Poland.",
    top: "Back to top",
  },
  pl: {
    nav: ["O mnie", "Doświadczenie", "Projekty"],
    mainNavLabel: "Nawigacja główna",
    languageLabel: "Wybierz język",
    pageTitle: "Dawid Holewa — Software Engineer",
    navCta: "Kontakt",
    heroKicker: "SOFTWARE ENGINEER · POLSKA",
    darkMode: "Włącz ciemny motyw",
    lightMode: "Włącz jasny motyw",
    darkModeShort: "Ciemny",
    lightModeShort: "Jasny",
    heroTitle: ["Tworzę oprogramowanie,", "które usprawnia", "codzienną pracę."],
    heroText:
      "Backend, chmura i rozwój produktów - od pierwszych decyzji technicznych po wdrożenie.",
    heroPrimary: "Porozmawiajmy o projekcie",
    heroSecondary: "Zobacz wybrane projekty",
    heroCardLabel: "OD POMYSŁU DO WDROŻENIA",
    heroCardTitle: "Projekt.",
    heroCardAccent: "Kod. Produkcja.",
    heroCardText: "Backend, rozwiązania chmurowe i rozwój produktów.",
    heroNote: "Dostępny do realizacji projektów",
    location: "Polska · Projekty w kraju i za granicą",
    aboutLabel: "01 / O MNIE",
    aboutTitle: "Od projektu rozwiązania do wdrożenia.",
    aboutText:
      "Nazywam się Dawid i jestem software engineerem. Zajmuję się backendem, rozwiązaniami chmurowymi i integracjami. Lubię włączać się w projekt na wczesnym etapie, dobrze zrozumieć problem i doprowadzić rozwiązanie od implementacji do wdrożenia.",
    aboutTextTwo:
      "Od 2026 roku realizuję projekty programistyczne w ramach własnej działalności. Najbliższe są mi systemy chmurowe, tożsamość i dostęp, obieg dokumentów oraz praktyczne integracje AI.",
    servicesLabel: "CZYM SIĘ ZAJMUJĘ",
    services: [
      {
        title: ".NET i backend",
        text: "API, usługi i funkcje aplikacji wspierające produkt.",
      },
      {
        title: "Azure i rozwiązania chmurowe",
        text: "Funkcje chmurowe, procesy asynchroniczne i integracje z istniejącymi systemami.",
      },
      {
        title: "Aplikacje webowe",
        text: "Frontend w React i Angularze, a gdy trzeba - także backend dla całej funkcji.",
      },
      {
        title: "Integracje AI",
        text: "Integracje LLM, agenci AI i MLOps w istniejących produktach.",
      },
    ],
    experienceLabel: "02 / DOŚWIADCZENIE",
    experienceTitle: "Kilka lat tworzenia i wdrażania oprogramowania.",
    experienceIntro:
      "W AXA IT Solutions pracowałem ponad trzy lata, ostatnio przy rozwiązaniach chmurowych, IAM i monitoringu. Od 2026 roku prowadzę własną działalność.",
    jobs: [
      {
        dates: "2026 — OBECNIE",
        role: "Software Engineer",
        company: "Własna działalność",
        details:
          "Realizacja projektów programistycznych związanych z backendem, chmurą i rozwojem produktów.",
      },
      {
        dates: "STY 2024 — GRU 2025",
        role: ".NET Developer",
        company: "AXA IT Solutions",
        details:
          "W 2025 roku pracowałem przy obsłudze dokumentów i IAM od projektu rozwiązania po wdrożenie, a później przy monitoringu i dalszych usprawnieniach.",
      },
      {
        dates: "LIP 2022 — STY 2024",
        role: "Junior .NET Developer",
        company: "AXA IT Solutions",
        details:
          "Rozwój usług .NET i aplikacji webowych z wykorzystaniem Azure, baz danych i systemów rozproszonych.",
      },
      {
        dates: "CZE 2021 — LIP 2022",
        role: "Junior Full Stack Developer",
        company: "oakfusion",
        details:
          "Rozwój systemów biznesowych, integracji i aplikacji obsługujących procesy.",
      },
    ],
    projectsLabel: "03 / WYBRANE PROJEKTY",
    projectsTitle: "Wybrane projekty.",
    projectsIntro:
      "Kilka projektów z czasu pracy w AXA IT Solutions - nad czym pracowałem i co się zmieniło.",
    projects: [
      {
        number: "01",
        category: "AZURE · OBIEG DOKUMENTÓW",
        title: "Asynchroniczne przesyłanie dokumentów w Azure",
        text: "Zaprojektowałem i wdrożyłem asynchroniczny proces przesyłania dokumentów w Azure z tokenami SAS. Dzięki temu długie operacje nie blokowały użytkownika, a wydajność aplikacji wzrosła o 43%.",
        tags: ["Azure", "Asynchroniczność", "Tokeny SAS"],
      },
      {
        number: "02",
        category: "TOŻSAMOŚĆ · DOSTĘP",
        title: "Migracja IAM dla 2 mln kont",
        text: "Pracowałem przy całym procesie: od projektu rozwiązania i implementacji, przez migrację i rollout, po testy, monitoring i dalsze usprawnienia.",
        tags: ["IAM", "Migracja", "Monitoring"],
      },
      {
        number: "03",
        category: "2025 · OBSERVABILITY",
        title: "Monitoring problemów produkcyjnych",
        text: "Zaproponowałem i wdrożyłem monitoring, który pomógł zespołowi szybciej wykrywać problemy produkcyjne i na nie reagować.",
        tags: [".NET", "Observability", "Monitoring"],
      },
    ],
    pricingEyebrow: "WYCENA PROJEKTU",
    pricingTitle: "Wycena zależy od zakresu.",
    pricingText:
      "Ustalam cenę po poznaniu zakresu projektu. Napisz krótko, czego potrzebujesz - wrócę z propozycją podejścia i wyceną.",
    pricingCta: "Porozmawiajmy o projekcie",
    contactLabel: "KONTAKT",
    contactTitle: "Nad czym teraz pracujesz?",
    contactText:
      "Jeśli potrzebujesz pomocy przy budowie, rozwoju lub wdrożeniu produktu, napisz kilka słów o projekcie.",
    contactCta: "Napisz e-mail",
    contactMissing: "[UZUPEŁNIJ PUBLICZNY E-MAIL]",
    detailsTitle: "Dane działalności",
    businessNameLabel: "Nazwa firmy",
    nipLabel: "NIP",
    addressLabel: "Adres działalności",
    emailLabel: "E-mail",
    phoneLabel: "Telefon",
    linkedinLabel: "LinkedIn",
    githubLabel: "GitHub",
    ceidgLabel: "Wpis w CEIDG",
    ceidgLinkText: "Otwórz wpis CEIDG",
    registeredNameMissing: "[NAZWA Z CEIDG]",
    addressMissing: "[ADRES DO PUBLIKACJI]",
    phoneMissing: "[UZUPEŁNIJ NUMER TELEFONU]",
    linkedinMissing: "[UZUPEŁNIJ LINKEDIN URL]",
    githubMissing: "[UZUPEŁNIJ GITHUB URL]",
    ceidgMissing: "[UZUPEŁNIJ LINK DO WPISU CEIDG]",
    legalIntro: "Dawid Holewa, prowadzący działalność gospodarczą pod firmą",
    legalOutro: "Dane działalności umieszczono w celach kontaktowych i identyfikacyjnych.",
    footer: "Software engineer · Polska.",
    top: "Wróć na górę",
  },
};

function Placeholder({ value, fallback }) {
  return (
    <span className={value ? "" : "placeholder"}>
      {value || fallback}
    </span>
  );
}

function App() {
  const [language, setLanguage] = useState("en");
  const [theme, setTheme] = useState("dark");
  const t = copy[language];
  const emailHref = businessDetails.email
    ? `mailto:${businessDetails.email}`
    : "#business-details";

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;
  }, [language]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    const themeColor = document.querySelector('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.setAttribute("content", theme === "dark" ? "#0c1523" : "#f5f8fc");
    }
  }, [theme]);

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Dawid Holewa - home">
          <span className="brand-mark">DH</span>
          <span className="brand-name">
            Dawid Holewa
            <small>Software Engineer</small>
          </span>
        </a>
        <nav className="main-nav" aria-label={t.mainNavLabel}>
          {t.nav.map((item, index) => (
            <a key={item} href={`#${["about", "experience", "projects"][index]}`}>
              {item}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle"
            type="button"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme === "dark" ? t.lightMode : t.darkMode}
            title={theme === "dark" ? t.lightMode : t.darkMode}
            aria-pressed={theme === "dark"}
          >
            <span aria-hidden="true">{theme === "dark" ? "☼" : "☾"}</span>
            <span className="theme-label">{theme === "dark" ? t.lightModeShort : t.darkModeShort}</span>
          </button>
          <div className="language-switch" aria-label={t.languageLabel}>
            <button
              type="button"
              onClick={() => setLanguage("pl")}
              aria-pressed={language === "pl"}
            >
              PL
            </button>
            <span>/</span>
            <button
              type="button"
              onClick={() => setLanguage("en")}
              aria-pressed={language === "en"}
            >
              EN
            </button>
          </div>
          <a className="header-cta" href="#contact">
            {t.navCta} <span aria-hidden="true">-&gt;</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero page-width" id="top">
          <div className="hero-copy">
            <p className="eyebrow"><span className="status-dot" />{t.heroKicker}</p>
            <h1>
              {t.heroTitle.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>
            <p className="hero-intro">{t.heroText}</p>
            <div className="hero-actions">
              <a className="button button-dark" href="#contact">
                {t.heroPrimary} <span aria-hidden="true">-&gt;</span>
              </a>
              <a className="text-link" href="#projects">
                {t.heroSecondary} <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
            <div className="hero-meta">
              <span>{t.heroNote}</span>
              <span>{t.location}</span>
            </div>
          </div>

          <div className="hero-art" aria-label={t.heroCardLabel}>
            <div className="art-grid" />
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-cross">+</div>
            <div className="hero-card">
              <p>{t.heroCardLabel}</p>
              <h2>{t.heroCardTitle}<br /><em>{t.heroCardAccent}</em></h2>
              <div className="card-rule" />
              <span>{t.heroCardText}</span>
            </div>
            <span className="art-index">DH / 01</span>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" /> {language === "pl" ? "PRZEWIŃ" : "SCROLL"}
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="page-width">
            <SectionHeading label={t.aboutLabel} title={t.aboutTitle} />
            <div className="about-grid">
              <div className="about-copy">
                <p>{t.aboutText}</p>
                <p>{t.aboutTextTwo}</p>
                <div className="availability">
                  <span className="status-dot" />
                  <span>{t.heroNote}</span>
                </div>
              </div>
              <div className="services">
                <p className="eyebrow">{t.servicesLabel}</p>
                {t.services.map((service, index) => (
                  <article className="service-item" key={service.title}>
                    <span className="service-number">0{index + 1}</span>
                    <div>
                      <h3>{service.title}</h3>
                      <p>{service.text}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section experience-section" id="experience">
          <div className="page-width">
            <SectionHeading label={t.experienceLabel} title={t.experienceTitle} />
            <p className="section-intro">{t.experienceIntro}</p>
            <div className="timeline">
              {t.jobs.map((job, index) => (
                <article className="timeline-item" key={job.role}>
                  <span className="timeline-index">0{index + 1}</span>
                  <p className="timeline-dates">{job.dates}</p>
                  <h3>
                    {job.role}
                    <span>{job.company}</span>
                  </h3>
                  <p className="timeline-details">{job.details}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="page-width">
            <SectionHeading label={t.projectsLabel} title={t.projectsTitle} />
            <p className="section-intro">{t.projectsIntro}</p>
            <div className="project-grid">
              {t.projects.map((project) => (
                <article className="project-card" key={project.number}>
                  <div className="project-topline">
                    <span>{project.category}</span>
                    <span>{project.number}</span>
                  </div>
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                  </div>
                </article>
              ))}
            </div>

            <div className="pricing-panel">
              <div>
                <p className="eyebrow">{t.pricingEyebrow}</p>
                <h3>{t.pricingTitle}</h3>
                <p>{t.pricingText}</p>
              </div>
              <a className="button button-light" href="#contact">
                {t.pricingCta} <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="page-width contact-grid">
            <div>
              <p className="eyebrow">{t.contactLabel}</p>
              <h2>{t.contactTitle}</h2>
              <p className="contact-intro">{t.contactText}</p>
              <a className="button button-light contact-button" href={emailHref}>
                {t.contactCta} <span aria-hidden="true">-&gt;</span>
              </a>
            </div>
            <div className="contact-details" id="business-details">
              <h3>{t.detailsTitle}</h3>
              <dl>
                <div>
                  <dt>{t.businessNameLabel}</dt>
                  <dd><Placeholder value={businessDetails.registeredName} fallback={t.registeredNameMissing} /></dd>
                </div>
                <div>
                  <dt>{t.nipLabel}</dt>
                  <dd><Placeholder value={businessDetails.nip} fallback="[NIP]" /></dd>
                </div>
                <div>
                    <dt>{t.emailLabel}</dt>
                  <dd>
                    {businessDetails.email
                      ? <a href={`mailto:${businessDetails.email}`}>{businessDetails.email}</a>
                      : <Placeholder value="" fallback={t.contactMissing} />}
                  </dd>
                </div>
                <div>
                  <dt>{t.phoneLabel}</dt>
                  <dd>
                    {businessDetails.phone
                      ? <a href={`tel:${businessDetails.phone}`}>{businessDetails.phone}</a>
                      : <Placeholder value="" fallback={t.phoneMissing} />}
                  </dd>
                </div>
                <div>
                  <dt>{t.linkedinLabel}</dt>
                  <dd>
                    {businessDetails.linkedin
                      ? <a href={businessDetails.linkedin} target="_blank" rel="noreferrer">{t.linkedinLabel}</a>
                      : <Placeholder value="" fallback={t.linkedinMissing} />}
                  </dd>
                </div>
              </dl>
              <p className="legal-line">
                {t.legalIntro} <Placeholder value={businessDetails.registeredName} fallback={t.registeredNameMissing} />.
                {" "}{t.nipLabel}: <Placeholder value={businessDetails.nip} fallback="[NIP]" />.
                {" "}{t.legalOutro}
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer page-width">
        <a className="brand footer-brand" href="#top">
          <span className="brand-mark">DH</span>
          <span className="brand-name">Dawid Holewa<small>Software Engineer</small></span>
        </a>
        <p>{t.footer}</p>
        <a className="back-to-top" href="#top">{t.top} <span aria-hidden="true">-&gt;</span></a>
      </footer>
    </>
  );
}

function SectionHeading({ label, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
    </div>
  );
}

export default App;
