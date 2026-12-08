"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "./Reveal";
import Section from "./Section";

type Job = {
  company: string;
  logo: string;
  role: string;
  period: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
};

const VISIBLE = 4;

const jobs: Job[] = [
  {
    company: "Attentive",
    logo: "/attentive_logo.png",
    role: "Software Engineer II",
    period: "Jul 2026 – Present",
    location: "Remote",
    summary:
      "AI-powered SMS and email marketing platform used by thousands of consumer brands to send personalized, real-time messages.",
    highlights: [
      "Led the design and build of a source-agnostic Kotlin alerting platform that ingests signals from any monitoring tool, tracks monitor health over time, and routes alerts through configurable rules to destinations such as Slack, Jira, and Zendesk.",
      "Built the platform's GraphQL API and the alerts UI in the admin center.",
      "Building AI agents that vet monitor quality and triage incoming alerts, and added alerting tools to Attentive's MCP server.",
      "Redesigned the ClickHouse schema and materialized views behind the Data Health dashboard, bringing queries that took over 15s for the highest-volume customers under the 5s timeout.",
    ],
    stack: ["Kotlin", "GraphQL", "ClickHouse", "React", "AI agents", "MCP"],
  },
  {
    company: "Brandboom",
    logo: "/brandboom_logo.jpg",
    role: "Full-Stack Engineer II",
    period: "Jan 2024 – Jul 2026",
    location: "Los Angeles, CA",
    summary:
      "B2B wholesale marketplace serving 5,000+ fashion brands and 600,000+ buyers, covering line sheets, ordering, payments, and buyer discovery.",
    highlights: [
      "Designed the architecture and database schema for an AI-driven email engagement platform that analyzed conversations, determined next actions, and automated 70%+ of follow-up communication.",
      "Built generative AI workflows to summarize and categorize products and infer brand specialties and buyer interests from transaction data, driving a 30% increase in marketplace connections and a 20% increase in email campaign response rates.",
      "Implemented bi-directional synchronization of customer, product, and order data with Shopify and ApparelMagic, keeping 850K+ records consistent across systems.",
      "Built an automated enrichment pipeline using scraping agents and external APIs to aggregate social, location, and branding data for 100K+ retailers, improving marketplace trust and discoverability.",
      "Engineered a parallelized Cypress test pipeline to remove a QA bottleneck, configuring a dedicated server with Docker, NGINX routing, environment replication, and permissions management for automated branch testing.",
      "Architected a decoupled analytics platform with JWT-based SSO, Cloudflare deployments, and background sync pipelines, enabling independent releases without impacting the core application.",
      "Developed an AI-powered translation system covering 100+ languages across every platform page.",
      "Made database migrations safer with automated checks and gh-ost integration, minimizing table locking and deployment risk.",
      "Built a custom email unsubscribe system, reducing reliance on third-party email services and lowering operating costs.",
      "Migrated 30+ legacy jQuery components to Vue.js, improving performance while preserving existing behavior.",
      "Led development of embeddable wholesale presentations, driving a 5% increase in platform traffic, while mentoring a junior engineer.",
    ],
    stack: ["Vue.js", "PHP", "MySQL", "Node.js", "OpenAI", "Docker", "Cloudflare", "Cypress"],
  },
  {
    company: "Course Hero",
    logo: "/course_hero.jpg",
    role: "Backend Software Engineer Intern",
    period: "Jun 2023 – Sep 2023",
    location: "Remote",
    summary: "EdTech platform used by millions of students for tutoring and study resources.",
    highlights: [
      "Rebuilt a synchronous document processing flow as an asynchronous, event-driven pipeline using AWS Step Functions, Lambda, SQS, and SNS, reducing processing time by 25%.",
      "Developed a REST endpoint that lets users cancel in-progress document uploads, improving responsiveness and user experience.",
    ],
    stack: ["AWS", "Step Functions", "Lambda", "SQS", "SNS"],
  },
  {
    company: "Course Hero",
    logo: "/course_hero.jpg",
    role: "Full-Stack Engineer Intern",
    period: "Jun 2022 – Aug 2022",
    location: "Remote",
    summary: "Intern project: a student productivity and collaboration platform.",
    highlights: [
      "Led a team of two interns building the platform from the ground up.",
      "Planned, designed, built, and documented the full REST API and database.",
    ],
    stack: ["REST APIs", "Database design"],
  },
  {
    company: "UC Irvine, Information & Computer Sciences",
    logo: "/uci_ics.jpg",
    role: "C++ Tutor, Data Structures",
    period: "Jan 2022 – May 2022",
    location: "Irvine, CA",
    summary: "Tutor for an intermediate data structures implementation course.",
    highlights: [
      "Ran two weekly labs of 10–20 students, helping them debug C++ and build intuition for core data structures.",
    ],
    stack: ["C++"],
  },
];

function JobCard({ job }: { job: Job }) {
  const [open, setOpen] = useState(false);
  const shown = open ? job.highlights : job.highlights.slice(0, VISIBLE);
  const hidden = job.highlights.length - VISIBLE;

  return (
    <article className="card p-6 sm:p-7">
      <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
        <div className="flex items-center gap-4">
          <div className="w-11 h-11 rounded-lg overflow-hidden bg-white shrink-0 flex items-center justify-center">
            <Image src={job.logo} alt={job.company} width={44} height={44} className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="text-ink font-medium">{job.role}</h3>
            <p className="text-muted text-sm">{job.company}</p>
          </div>
        </div>
        <div className="sm:text-right text-sm shrink-0">
          <p className="font-mono text-ink/90 text-xs sm:text-sm">{job.period}</p>
          <p className="text-muted text-xs mt-0.5">{job.location}</p>
        </div>
      </header>

      <p className="text-muted text-sm mb-4">{job.summary}</p>

      <ul className="space-y-2.5">
        {shown.map((h) => (
          <li key={h} className="flex gap-3 text-sm leading-relaxed text-[#c4cad1]">
            <span className="mt-2 w-1 h-1 rounded-full bg-accent shrink-0" />
            {h}
          </li>
        ))}
      </ul>

      {hidden > 0 && (
        <button
          onClick={() => setOpen(!open)}
          className="mt-4 text-sm text-accent hover:text-accent/80 transition-colors"
        >
          {open ? "Show less" : `Show ${hidden} more`}
        </button>
      )}

      {job.stack.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-5">
          {job.stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>
      )}
    </article>
  );
}

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="space-y-4">
        {jobs.map((job, i) => (
          <Reveal key={job.role + job.period} delay={Math.min(i, 3) * 0.05}>
            <JobCard job={job} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
