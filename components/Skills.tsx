import Reveal from "./Reveal";
import Section from "./Section";

const groups = [
  {
    label: "Languages",
    items: ["TypeScript", "JavaScript", "Kotlin", "Python", "PHP", "Go", "Java", "C++", "C", "SQL"],
  },
  {
    label: "Frontend",
    items: ["React", "Next.js", "Vue.js", "Tailwind CSS", "HTML", "CSS / SCSS", "Bootstrap"],
  },
  {
    label: "Backend & APIs",
    items: ["Node.js", "Express.js", "GraphQL", "gRPC", "REST APIs", "Event-driven systems"],
  },
  {
    label: "Data",
    items: ["PostgreSQL", "MySQL", "ClickHouse", "Snowflake", "MongoDB", "Redis", "Supabase", "Firebase"],
  },
  {
    label: "Cloud & DevOps",
    items: ["AWS", "GCP", "Terraform", "Docker", "Argo", "Spacelift", "Cloudflare", "Vercel", "GitHub Actions", "CircleCI", "NGINX", "Linux"],
  },
  {
    label: "AI & LLM",
    items: ["Claude Code", "OpenAI API", "Claude API", "AI agents", "MCP", "Gen AI workflows", "Cursor", "Codex"],
  },
  {
    label: "Testing & Observability",
    items: ["Cypress", "Jest", "Datadog", "Sentry", "PagerDuty", "incident.io", "Rollbar"],
  },
  {
    label: "Tools",
    items: ["Git", "GitHub", "GitLab", "Gradle", "Vite", "Webpack", "Jira", "Confluence", "Figma", "Retool"],
  },
];

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Skills" title="Tools and technologies">
      <div className="grid sm:grid-cols-2 gap-4">
        {groups.map((g, i) => (
          <Reveal key={g.label} delay={(i % 2) * 0.05}>
            <div className="card p-6 h-full">
              <h3 className="text-sm font-medium text-ink mb-3">{g.label}</h3>
              <div className="flex flex-wrap gap-1.5">
                {g.items.map((s) => (
                  <span key={s} className="tag">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
