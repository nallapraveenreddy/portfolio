import { useState } from "react";
import "../../App.css";
import { useEffect } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  BriefcaseBusiness,
  Calculator,
  Code2,
  Database,
  GraduationCap,
  KeyRound,
  Leaf,
  Mail,
  Menu,
  PanelsTopLeft,
  PlusCircle,
  Terminal,
  X,
} from "lucide-react";
import "./portfolio.css";
import portfolioProjects from "./projects.json";
import profile from "./profile.json";
import ProfileChatWidget from "./components/ProfileChatWidget.jsx";
import { Link as RouterLink } from "react-router-dom";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import GitHubIcon from "@mui/icons-material/GitHub";

// Render project data maintained in projects.json.
const projects = portfolioProjects;

const PROJECT_FILTERS = [
  { id: "all", label: "All", match: () => true },
  {
    id: "featured",
    label: "AI & Full-Stack",
    match: (project) => !project.route,
  },
  {
    id: "practice",
    label: "React Practice",
    match: (project) => Boolean(project.route),
  },
];

const projectIcons = {
  "Maize leaf disease prediction": Leaf,
  "AetherChat — AI chatbot": BrainCircuit,
  "OTP generator & verifier": KeyRound,
  "Scoreboard & theme switcher": PanelsTopLeft,
  "Everyday calculator": Calculator,
  "Task data explorer": Database,
  "React counter": PlusCircle,
  "INTERACTIVE UI": PanelsTopLeft,
  "WEB APP": Calculator,
  "API & DATA": Database,
  "AI & CHAT": BrainCircuit,
  "AI & VISION": Leaf,
};

const skillIcons = {
  "Frontend development": Code2,
  "Programming & fundamentals": Terminal,
  "AI & machine learning": BrainCircuit,
  "Architecture & data": Database,
};

function Arrow({ diagonal = false }) {
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  return (
    <Icon
      aria-hidden="true"
      className="arrow-icon"
      size={14}
      strokeWidth={1.7}
    />
  );
}

function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");

  const currentFilter =
    PROJECT_FILTERS.find((filter) => filter.id === activeFilter) ??
    PROJECT_FILTERS[0];
  const filteredProjects = projects.filter(currentFilter.match);

  useEffect(() => {
    const elements = document.querySelectorAll(
      "[data-reveal]:not(.is-visible)",
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      elements.forEach((element) => element.classList.add("is-visible"));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px 0px" },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [activeFilter]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="topbar">
        <a
          className="wordmark"
          href="#home"
          onClick={closeMenu}
          aria-label={`${profile.fullName}, home`}
        >
          <span className="wordmark-icon">{profile.fullName[0]}</span>
          <span>
            {profile.fullName}
            <span className="wordmark-dot">.</span>
          </span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          title={menuOpen ? "Close" : "Menu"}
          aria-label={menuOpen ? "Close" : "Menu"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X size={16} aria-hidden="true" />
          ) : (
            <Menu size={16} aria-hidden="true" />
          )}
        </button>
        <nav
          id="main-nav"
          className={menuOpen ? "main-nav is-open" : "main-nav"}
          aria-label="Main navigation"
        >
          <a href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#background" onClick={closeMenu}>
            Background
          </a>
          <a href="#projects" onClick={closeMenu}>
            Projects
          </a>
          <a href="#skills" onClick={closeMenu}>
            Skills
          </a>
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let&apos;s talk <Arrow diagonal />
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy" data-reveal="left">
            <div className="eyebrow">
              <span className="status-dot" /> {profile.availability}
            </div>
            <h1>
              Thoughtful code.
              <br />
              <span>Useful experiences.</span>
            </h1>
            <p className="hero-intro">
              Hi, I&apos;m {profile.fullName} — {profile.heroIntro}
            </p>
            <p className="profile-role">{profile.role}</p>
            {profile.location && (
              <p className="profile-location">{profile.location}</p>
            )}
            <div className="hero-actions">
              <a className="button button-dark" href="#projects">
                Explore my work <Arrow />
              </a>
              <a className="text-link" href="#about">
                A little about me <Arrow diagonal />
              </a>
            </div>
          </div>
          <div
            className="hero-art"
            data-reveal="right"
            aria-label="Abstract illustration of a creative workspace"
            role="img"
          >
            <div className="art-grid" />
            <div className="art-sticker sticker-top">
              BUILT / TESTED
              <br />
              REFINED
            </div>
            <div className="art-card">
              <div className="art-card-top">
                <span>SOFTWARE ENGINEERING</span>
                <span>01</span>
              </div>
              <div className="art-shape">
                <span className="shape-orbit orbit-one" />
                <span className="shape-orbit orbit-two" />
                <span className="shape-core">NPR</span>
                <span className="shape-spark">AI</span>
              </div>
              <div className="art-card-bottom">
                <span>REACT / PYTHON / AI</span>
                <span>PR 01</span>
              </div>
            </div>
            <div className="art-sticker sticker-bottom">
              BUILD / LEARN
              <br />
              REPEAT
            </div>
            <span className="art-caption">
              SOFTWARE ENGINEER / PROOUNCE SOLUTIONS
            </span>
          </div>
          <a className="scroll-cue" href="#about">
            <span className="scroll-line" /> SCROLL TO EXPLORE
          </a>
        </section>

        <section
          className="about section-wrap section-pad"
          id="about"
          data-reveal
        >
          <div className="section-heading">
            <span className="section-kicker">01 / A LITTLE INTRO</span>
            <h2>
              Curious by nature.
              <br />
              <span>Builder by practice.</span>
            </h2>
          </div>
          <div className="about-copy">
            <p className="about-lead">{profile.aboutLead}</p>
            <p>{profile.bio}</p>
            <a className="text-link" href="#contact">
              Get in touch <Arrow diagonal />
            </a>
          </div>
        </section>

        <section
          className="background section-wrap section-pad"
          id="background"
        >
          <div className="background-heading">
            <span className="section-kicker">BACKGROUND / YOUR STORY</span>
            <h2>
              Where I&apos;ve
              <br />
              <span>been learning.</span>
            </h2>
          </div>
          <div className="background-columns">
            <div className="background-group">
              <h3>
                <GraduationCap size={17} strokeWidth={1.7} aria-hidden="true" />{" "}
                Education
              </h3>
              {profile.education.map((item, index) => (
                <article
                  className="background-item"
                  data-reveal
                  key={`${item.institution}-${index}`}
                >
                  <span>{item.period}</span>
                  <h4>{item.qualification}</h4>
                  <p>{item.institution}</p>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
            <div className="background-group">
              <h3>
                <BriefcaseBusiness
                  size={17}
                  strokeWidth={1.7}
                  aria-hidden="true"
                />{" "}
                Experience
              </h3>
              {profile.experience.map((item, index) => (
                <article
                  className="background-item"
                  data-reveal
                  key={`${item.organization}-${index}`}
                >
                  <span>{item.period}</span>
                  <h4>{item.role}</h4>
                  <p>{item.organization}</p>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="projects-section section-pad"
          id="projects"
          data-reveal
        >
          <div className="section-wrap">
            <div className="projects-heading">
              <div>
                <span className="section-kicker">02 / SELECTED WORK</span>
                <h2>
                  Small steps.
                  <br />
                  <span>Real applications.</span>
                </h2>
              </div>
              <p>
                A selection of projects built through practice and professional
                experience.
              </p>
            </div>
            <div
              className="project-filters"
              role="group"
              aria-label="Filter projects"
            >
              {PROJECT_FILTERS.map((filter) => {
                const count = projects.filter(filter.match).length;
                const isActive = activeFilter === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    className={
                      isActive ? "project-filter is-active" : "project-filter"
                    }
                    aria-pressed={isActive}
                    onClick={() => setActiveFilter(filter.id)}
                  >
                    <span>{filter.label}</span>
                    <span className="project-filter-count">{count}</span>
                  </button>
                );
              })}
            </div>
            <div className="project-grid">
              {filteredProjects.map((project) => {
                const ProjectIcon =
                  projectIcons[project.title] ??
                  projectIcons[project.category] ??
                  Code2;
                return (
                  <article
                    className="project-card"
                    data-reveal
                    key={project.number}
                  >
                    <div className={`project-visual ${project.accent}`}>
                      <div className="project-visual-meta">
                        <span>{project.category}</span>
                        <span>{project.number}</span>
                      </div>
                      <div className="project-visual-mark">
                        <ProjectIcon
                          size={46}
                          strokeWidth={1.35}
                          aria-hidden="true"
                        />
                      </div>
                      <span className="project-status">
                        <span /> {project.status}
                      </span>
                    </div>
                    <div className="project-info">
                      <div className="project-title-row">
                        <h3>
                          {project.route ? (
                            <RouterLink
                              className="project-route-link"
                              to={project.route}
                            >
                              {project.title}
                            </RouterLink>
                          ) : project.liveUrl ? (
                            <a
                              className="project-route-link"
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {project.title}
                            </a>
                          ) : (
                            project.title
                          )}
                        </h3>
                        <span className="project-arrow" aria-hidden="true">
                          <Arrow diagonal />
                        </span>
                      </div>
                      <p>{project.description}</p>
                      <ul className="tag-list" aria-label="Technologies">
                        {project.stack.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {(project.liveUrl || project.sourceUrl) && (
                        <div className="project-links">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Live demo <Arrow diagonal />
                            </a>
                          )}
                          {project.sourceUrl && (
                            <a
                              href={project.sourceUrl}
                              target="_blank"
                              rel="noreferrer"
                            >
                              Source code <Arrow diagonal />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="skills section-wrap section-pad"
          id="skills"
          data-reveal
        >
          <div className="skills-intro">
            <span className="section-kicker">03 / MY TOOLKIT</span>
            <h2>
              Tools I use.
              <br />
              <span>Knowledge I apply.</span>
            </h2>
            <p>Frontend engineering, computer science foundations, and AI.</p>
          </div>
          <div className="skill-groups">
            {profile.skills.map((group, index) => {
              const SkillIcon = skillIcons[group.title] ?? Code2;
              return (
                <div className="skill-group" key={group.title}>
                  <span className="skill-number">0{index + 1}</span>
                  <h3>
                    <SkillIcon size={16} strokeWidth={1.7} aria-hidden="true" />{" "}
                    {group.title}
                  </h3>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        <section className="contact-section" id="contact" data-reveal>
          <div className="section-wrap contact-inner">
            <div>
              <span className="section-kicker">04 / YOUR TURN</span>
              <h2>
                Have something
                <br />
                in mind<span>?</span>
              </h2>
              <p>
                I&apos;m actively seeking AI-related opportunities where I can
                combine my React experience with Python, SQL, and my AI/ML
                foundation. For opportunities or software engineering
                conversations, email me or connect on GitHub and LinkedIn.
              </p>
            </div>
            <div className="contact-links">
              <a
                className="contact-link"
                href={`mailto:${profile.contact.email}`}
              >
                <Mail size={15} aria-hidden="true" /> {profile.contact.email}{" "}
                <Arrow diagonal />
              </a>
              <a
                className="contact-social"
                href={profile.contact.githubUrl}
                target="_blank"
                rel="noreferrer"
              >
                <GitHubIcon sx={{ fontSize: 15 }} aria-hidden="true" /> GitHub{" "}
                <Arrow diagonal />
              </a>
              <a
                className="contact-social"
                href={profile.contact.linkedinUrl}
                target="_blank"
                rel="noreferrer"
              >
                <LinkedInIcon sx={{ fontSize: 15 }} aria-hidden="true" />{" "}
                LinkedIn <Arrow diagonal />
              </a>
            </div>
            <div className="contact-spark" aria-hidden="true">
              &lt;/&gt;
            </div>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <a className="wordmark footer-brand" href="#home">
          <span className="wordmark-icon">{profile.fullName[0]}</span>
          <span>
            {profile.fullName}
            <span className="wordmark-dot">.</span>
          </span>
        </a>
        <span>Software Engineer / Proounce Solutions</span>
        <a href="#home">
          BACK TO TOP <Arrow diagonal />
        </a>
        <span className="footer-year">
          © {new Date().getFullYear()} {profile.fullName.toUpperCase()}
        </span>
      </footer>

      <ProfileChatWidget profile={profile} projects={projects} />
    </div>
  );
}

export default Portfolio;
