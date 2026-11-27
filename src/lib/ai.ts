import "server-only";

import { siteConfig } from "@/config/site";
import { certifications, experience, hasLink, profile, projects, skillGroups, type Project } from "@/data/portfolio";

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/** Words that identify each project in a question, e.g. "quantx" or "sahayak". */
function projectAliases(project: Project) {
  const firstWord = normalize(project.title.split(" ")[0]);
  return [normalize(project.title), normalize(project.slug), firstWord.length >= 4 ? firstWord : ""].filter(Boolean);
}

function describeProject(project: Project) {
  const links = [
    hasLink(project.liveUrl) ? `Live: ${project.liveUrl}` : "",
    hasLink(project.githubUrl) ? `Code: ${project.githubUrl}` : "",
  ].filter(Boolean);
  return [
    `${project.title} — ${project.tagline}`,
    project.shortDescription,
    `Stack: ${project.technologies.join(", ")}. Status: ${project.status}.`,
    links.join(" · "),
  ]
    .filter(Boolean)
    .join("\n");
}

const knowledgeBase = {
  name: profile.name,
  role: profile.role,
  education: `${profile.degree} at ${profile.institute}, specializing in ${profile.specialization} (${profile.currentStatus}).`,
  about: profile.about,
  currentFocus: profile.currentFocus,
  availability: profile.availability,
  roles: profile.roles,
  offScreen: profile.offScreen,
  skills: skillGroups,
  projects: projects.map((project) => ({
    title: project.title,
    tagline: project.tagline,
    summary: project.shortDescription,
    domain: project.domain,
    status: project.status,
    stack: project.technologies,
    live: hasLink(project.liveUrl) ? project.liveUrl : undefined,
    code: hasLink(project.githubUrl) ? project.githubUrl : undefined,
  })),
  journey: experience,
  certifications: certifications.map((item) => `${item.title} (${item.issuer}${item.date ? `, ${item.date}` : ""})`),
  contact: {
    email: siteConfig.email,
    github: siteConfig.social.github,
    linkedin: siteConfig.social.linkedin,
    instagram: siteConfig.social.instagram,
    youtube: siteConfig.social.youtube,
  },
};

const baseSystemPrompt = `You are Nikhil AI, a helpful assistant for Nikhil Raj's portfolio. Only answer using the provided portfolio knowledge base. If something is missing, say: "I don't have that information yet. You can contact Nikhil directly." Keep answers concise, accurate, friendly and professional. Refer to Nikhil in the third person.`;

function contactAnswer() {
  const parts = [`Email: ${siteConfig.email}`, `GitHub: ${siteConfig.social.github}`, `LinkedIn: ${siteConfig.social.linkedin}`];
  if (siteConfig.phone) parts.splice(1, 0, `Phone: ${siteConfig.phone}`);
  return `You can reach Nikhil here:\n${parts.join("\n")}\n\nOr use the contact form on this page. He's ${profile.availability.toLowerCase()}.`;
}

function localAnswer(question: string): string | null {
  const q = question.toLowerCase();
  const compact = normalize(question);

  if (/^(hi|hello|hey|namaste|yo)\b/.test(q)) {
    return "Hello! Ask me about Nikhil's projects (try QuantumLearn AI or Sahayak), his skills, education, or how to contact him.";
  }

  const project = projects.find((item) => projectAliases(item).some((alias) => compact.includes(alias)));
  if (project) return describeProject(project);

  if (/(who is nikhil|introduce|who is he|about nikhil|about him|tell me about (him|nikhil)|who are you)/.test(q)) {
    return `${profile.name} is a ${profile.currentStatus.toLowerCase()} ${profile.degree} student at ${profile.institute}, specializing in ${profile.specialization}. ${profile.about} He also works as a ${profile.roles.join(", ").toLowerCase()}.`;
  }

  if (/(contact|reach|email|mail|phone|linkedin|hire|get in touch)/.test(q)) return contactAnswer();

  if (/(project|built|build|portfolio|work|made)/.test(q)) {
    const featured = projects.filter((item) => item.featured).map((item) => item.title);
    const others = projects.filter((item) => !item.featured).map((item) => item.title);
    return `Highlights: ${featured.join(", ")}.\nAlso: ${others.join(", ")}.\n\nAsk me about any one of them for details.`;
  }

  if (/(tech|stack|skill|tool|language|framework|know|use)/.test(q)) {
    return skillGroups.map((group) => `${group.title}: ${group.items.join(", ")}`).join("\n");
  }

  if (/(study|studies|college|university|institute|degree|branch|program|specializ|education|year)/.test(q)) {
    return `He is pursuing ${profile.degree} at ${profile.institute}, specializing in ${profile.specialization}. He is currently in his ${profile.currentStatus.toLowerCase()}.`;
  }

  if (/(experience|journey|timeline|background|currently|working on|focus)/.test(q)) {
    return `${experience.map((item) => `${item.period}: ${item.title}`).join("\n")}\n\n${profile.currentFocus}`;
  }

  if (/(certif|achievement|award|hackathon|competition|internship)/.test(q)) {
    return `Certificates and programs:\n${knowledgeBase.certifications.join("\n")}\n\nHe also built Sahayak for the Forge Gen AI Buildathon.`;
  }

  if (/(film|video|youtube|content|creative|hobby|hobbies)/.test(q)) {
    return `${profile.offScreen} You can find his work on YouTube: ${siteConfig.social.youtube}`;
  }

  return null;
}

export async function getPortfolioAnswer(question: string): Promise<string> {
  const normalized = question.trim();

  if (!normalized) {
    return "Please ask me about Nikhil's education, projects, skills, experience, or contact details.";
  }

  const local = localAnswer(normalized);
  if (local) return local;

  if (process.env.AI_API_KEY && (process.env.AI_PROVIDER ?? "openai") === "openai") {
    try {
      const response = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.AI_API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          temperature: 0.3,
          messages: [
            { role: "system", content: baseSystemPrompt },
            { role: "system", content: `Portfolio info: ${JSON.stringify(knowledgeBase)}` },
            { role: "user", content: normalized },
          ],
        }),
        signal: AbortSignal.timeout(15_000),
      });

      if (response.ok) {
        const data = (await response.json()) as {
          choices?: Array<{ message?: { content?: string } }>;
        };

        const content = data.choices?.[0]?.message?.content?.trim();
        if (content) {
          return content;
        }
      }
    } catch {
      // Fall through to the default answer.
    }
  }

  return "I don't have that information yet. You can contact Nikhil directly, or try asking about his projects, skills or education.";
}
