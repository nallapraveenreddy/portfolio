const normalize = (value = "") =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const hasAny = (text, terms) => terms.some((term) => text.includes(term));

const formatProjectSummary = (project) => {
  const stack = project.stack?.length ? ` (${project.stack.join(", ")})` : "";
  return `${project.title}${stack} — ${project.description}`;
};

const getProjectLinks = (project) => {
  const links = [];
  if (project.liveUrl) {
    links.push({ label: `Open ${project.title}`, href: project.liveUrl, external: true });
  } else if (project.route) {
    links.push({ label: `Try ${project.title}`, href: project.route, route: true });
  }
  if (project.sourceUrl) {
    links.push({ label: `${project.title} source`, href: project.sourceUrl, external: true });
  }
  return links;
};

export const QUICK_PROMPTS = [
  "About Praveen",
  "Projects",
  "Technical skills",
  "Experience",
  "Education",
  "Contact",
];

export function getWelcomeMessage(profile) {
  const firstName = profile.fullName.split(" ").slice(0, 2).join(" ");
  return {
    id: "welcome",
    role: "assistant",
    text: `Hi! I'm the profile assistant for ${firstName}. Ask me about his background, experience, education, skills, projects, or how to get in touch.`,
    links: [],
  };
}

export function answerProfileQuestion(rawQuery, profile, projects) {
  const query = normalize(rawQuery);

  if (!query) {
    return {
      text: "Ask me anything about Praveen's profile—experience, skills, education, projects, or contact details.",
      links: [],
    };
  }

  // Greetings & help
  if (
    /^(hi|hello|hey|good morning|good afternoon|good evening|yo)\b/.test(query) ||
    hasAny(query, ["help", "what can you do", "what can i ask"])
  ) {
    return {
      text: `Hello! I can answer questions about ${profile.fullName}'s bio, availability, work experience, education, technical skills, featured projects, and contact info. Try one of the quick prompts below or type your own question.`,
      links: [
        { label: "Jump to projects", href: "#projects" },
        { label: "Jump to contact", href: "#contact" },
      ],
    };
  }

  // Direct match for a specific project
  const matchedProjects = projects.filter((project) => {
    const titleNorm = normalize(project.title);
    const titleWords = titleNorm.split(" ").filter((word) => word.length > 3);
    const keywords = [
      titleNorm,
      normalize(project.category),
      ...titleWords,
    ];

    if (project.title.toLowerCase().includes("aetherchat")) {
      keywords.push("aether", "chatbot", "chat bot", "wise-darwin", "gemini", "aetherchat");
    }
    if (project.title.toLowerCase().includes("maize")) {
      keywords.push("maize", "leaf", "disease", "crop", "soil", "npk", "cnn", "tensorflow");
    }
    if (project.title.toLowerCase().includes("scoreboard")) {
      keywords.push("scoreboard", "theme switcher");
    }
    if (project.title.toLowerCase().includes("calculator")) {
      keywords.push("calculator", "calc");
    }
    if (project.title.toLowerCase().includes("task data")) {
      keywords.push("task explorer", "jsonplaceholder", "task data");
    }
    if (project.title.toLowerCase().includes("counter")) {
      keywords.push("counter");
    }

    return hasAny(query, keywords.filter(Boolean));
  });

  if (
    matchedProjects.length === 1 ||
    (matchedProjects.length > 1 &&
      !hasAny(query, ["all projects", "list projects", "projects", "skills", "tech"]))
  ) {
    const topMatches = matchedProjects.slice(0, 2);
    const text = topMatches.map(formatProjectSummary).join("\n\n");
    const links = topMatches.flatMap(getProjectLinks).slice(0, 3);
    return { text, links };
  }

  // Contact details
  if (
    hasAny(query, [
      "contact",
      "email",
      "mail",
      "reach",
      "connect",
      "github",
      "linkedin",
      "social",
      "hire",
      "message",
      "talk",
    ])
  ) {
    return {
      text: `You can reach ${profile.fullName} at ${profile.contact.email}, or connect on GitHub and LinkedIn. He is currently ${profile.availability.toLowerCase()}.`,
      links: [
        { label: "Send email", href: `mailto:${profile.contact.email}`, external: true },
        { label: "GitHub", href: profile.contact.githubUrl, external: true },
        { label: "LinkedIn", href: profile.contact.linkedinUrl, external: true },
      ],
    };
  }

  // Experience & work history
  if (
    hasAny(query, [
      "experience",
      "work",
      "job",
      "career",
      "company",
      "organization",
      "proounce",
      "intern",
      "internship",
      "employed",
      "currently working",
      "role",
    ])
  ) {
    const lines = profile.experience.map(
      (item) => `${item.role} at ${item.organization} (${item.period}): ${item.detail}`,
    );
    return {
      text: lines.join("\n\n"),
      links: [{ label: "View background section", href: "#background" }],
    };
  }

  // Education
  if (
    hasAny(query, [
      "education",
      "degree",
      "college",
      "university",
      "anurag",
      "b.tech",
      "btech",
      "graduat",
      "study",
      "studies",
      "aiml",
      "academic",
      "qualification",
    ])
  ) {
    const lines = profile.education.map(
      (item) => `${item.qualification} — ${item.institution} (${item.period}). ${item.detail}`,
    );
    return {
      text: lines.join("\n\n"),
      links: [{ label: "View background section", href: "#background" }],
    };
  }

  // Projects overview
  if (
    hasAny(query, [
      "project",
      "portfolio",
      "built",
      "apps",
      "application",
      "demo",
      "featured",
      "practice",
    ])
  ) {
    const featured = projects.filter((p) => !p.route);
    const practice = projects.filter((p) => Boolean(p.route));
    const featuredText = featured
      .map((p) => `• ${p.title} (${p.status}) — ${p.stack.join(", ")}`)
      .join("\n");
    const practiceText = practice.map((p) => p.title).join(", ");
    const links = featured
      .filter((p) => p.liveUrl)
      .map((p) => ({ label: p.title, href: p.liveUrl, external: true }));
    links.push({ label: "Explore all projects", href: "#projects" });

    return {
      text: `Featured AI & full-stack projects:\n${featuredText}\n\nReact practice apps in this portfolio: ${practiceText}.`,
      links,
    };
  }

  // Skills & specific technology checks
  const allSkillEntries = profile.skills.flatMap((group) =>
    group.items.map((item) => ({ item, group: group.title })),
  );
  const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const matchingSkills = allSkillEntries.filter(({ item }) => {
    const itemNorm = normalize(item);
    if (!itemNorm) return false;
    const pattern = new RegExp(`(^|\\s)${escapeRegex(itemNorm)}(?=\\s|$|[?.!,])`);
    return pattern.test(query);
  });

  if (
    matchingSkills.length > 0 ||
    hasAny(query, [
      "skill",
      "tech",
      "stack",
      "tool",
      "language",
      "framework",
      "know",
      "database",
      "frontend",
      "backend",
      "toolkit",
    ])
  ) {
    if (matchingSkills.length > 0 && !hasAny(query, ["all skills", "list", "toolkit", "skills"])) {
      const uniqueNames = [...new Set(matchingSkills.map((entry) => entry.item))];
      const groups = [...new Set(matchingSkills.map((entry) => entry.group))];
      return {
        text: `Yes! ${uniqueNames.join(", ")} ${uniqueNames.length === 1 ? "is" : "are"} listed in Praveen's toolkit under ${groups.join(" and ")}.`,
        links: [{ label: "View full toolkit", href: "#skills" }],
      };
    }

    const lines = profile.skills.map(
      (group) => `${group.title}: ${group.items.join(", ")}`,
    );
    return {
      text: lines.join("\n\n"),
      links: [{ label: "Jump to skills", href: "#skills" }],
    };
  }

  // About / bio / availability / location
  if (
    hasAny(query, [
      "about",
      "who",
      "intro",
      "bio",
      "summary",
      "profile",
      "praveen",
      "available",
      "availability",
      "opportunit",
      "looking for",
      "seeking",
      "location",
      "where",
      "hyderabad",
    ])
  ) {
    return {
      text: `${profile.aboutLead}\n\n${profile.bio}\n\nCurrent status: ${profile.availability}.`,
      links: [
        { label: "About section", href: "#about" },
        { label: "Get in touch", href: "#contact" },
      ],
    };
  }

  return {
    text: `I don't have details on that yet. I can help with ${profile.fullName}'s background, experience, education, skills, featured projects (like AetherChat or Maize leaf disease prediction), and contact info.`,
    links: [
      { label: "Explore projects", href: "#projects" },
      { label: "Contact Praveen", href: "#contact" },
    ],
  };
}
