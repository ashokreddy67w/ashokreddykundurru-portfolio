import Image from "next/image";
import { site } from "@/lib/site";
import { pageMetadata } from "@/lib/metadata";
import { PageHero, TextLink } from "@/components/ui";
import { Chapter } from "@/components/chapter";
import { SkillExplorer } from "@/components/skill-explorer";
import { getProject } from "@/lib/projects";
import { socials } from "@/lib/social";

export const metadata = pageMetadata(
  "About Me · Co-Founder of EMAS Attendance",
  "Meet Ashok Reddy Kundurru, Co-Founder of EMAS Attendance. Learn how he builds mobile attendance tools, web dashboards and the services behind them.",
  "/about",
);

// Roles and dates come from the project data, so this list matches the case studies.
const work = ["emas-attendance", "ai-support-agent", "smartliv-abhee", "qr-restaurant-ordering", "ai-assistant"].map((slug) => getProject(slug)!);
const profile = (key: "linkedin" | "github") => socials.find((s) => s.key === key)!.href;
const projectHref = (slug: string) => (slug === "emas-attendance" ? "/emas" : `/projects/${slug}`);

const areas = [
  ["Full-stack development", "Java, Spring Boot, React, Next.js, TypeScript, JavaScript and REST APIs."],
  ["Backend and databases", "PostgreSQL, MySQL, MongoDB, Hibernate and JPA."],
  ["AI and machine learning", "Machine learning, neural networks, large language models (LLMs), RAG and model fine-tuning."],
  ["Computer vision", "OpenCV, image processing and vision-based AI applications."],
  ["Local AI development", "Ollama, local AI models, prompt engineering and AI application integration."],
];

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfilePage",
            "@id": `${site.url}/about#profile`,
            url: `${site.url}/about`,
            name: `About ${site.name}`,
            mainEntity: { "@id": `${site.url}/#person` },
          }).replace(/</g, "\\u003c"),
        }}
      />
      <PageHero
        label="About"
        title={site.name}
        lead={
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <Image src="/ashok-reddy-kundurru.png" width={160} height={160} alt="Ashok Reddy Kundurru at his office" className="rounded-2xl" />
            <p>I&apos;m Co-Founder of EMAS Attendance, a full-stack developer and an AI engineer. I build tools for employees, managers and HR teams.</p>
          </div>
        }
      />

      <Chapter n="01" label="At a glance">
        <dl className="grid max-w-3xl gap-x-10 gap-y-1 sm:grid-cols-[10rem_1fr] sm:gap-y-6">
          <dt className="mt-5 font-mono text-xs tracking-[0.15em] uppercase first:mt-0 sm:mt-0">Name</dt>
          <dd className="text-fg">{site.name}</dd>
          <dt className="mt-5 font-mono text-xs tracking-[0.15em] uppercase first:mt-0 sm:mt-0">Role</dt>
          <dd className="text-fg">Co-Founder · Full-Stack Developer · AI Engineer</dd>
          <dt className="mt-5 font-mono text-xs tracking-[0.15em] uppercase first:mt-0 sm:mt-0">Products</dt>
          <dd className="text-fg">
            <TextLink href="/emas">EMAS Attendance</TextLink>: co-founder, live at emasattendance.com.
            <br />
            <TextLink href="/projects/ai-support-agent">AI Support &amp; Resolution Agent</TextLink>: co-founder, in active development.
          </dd>
          <dt className="mt-5 font-mono text-xs tracking-[0.15em] uppercase first:mt-0 sm:mt-0">Also</dt>
          <dd className="text-fg">
            <TextLink href="/freelance">Freelance web development</TextLink> for businesses.
          </dd>
          <dt className="mt-5 font-mono text-xs tracking-[0.15em] uppercase first:mt-0 sm:mt-0">Main stack</dt>
          <dd className="text-fg">Next.js, React, TypeScript, Java and Spring Boot, Python and FastAPI, PostgreSQL</dd>
          <dt className="mt-5 font-mono text-xs tracking-[0.15em] uppercase first:mt-0 sm:mt-0">Profiles</dt>
          <dd className="text-fg">
            <TextLink href={profile("linkedin")}>LinkedIn</TextLink> · <TextLink href={profile("github")}>GitHub</TextLink> ·{" "}
            <TextLink href="/contact">Contact</TextLink>
          </dd>
        </dl>
      </Chapter>

      <Chapter
        n="02"
        label="What I do"
        title={
          <>
            Building EMAS, and building <span className="serif text-accent">for businesses.</span>
          </>
        }
      >
        <div className="max-w-2xl space-y-6">
          <p>
            My co-founder and I develop <TextLink href="/emas">EMAS Attendance</TextLink> for office, remote and field teams. I lead the engineering work.
            When an employee requests leave from a phone, I work on both the form they use and the dashboard where their manager reviews the request.
          </p>
          <p>
            I build the APIs in Python and FastAPI and design the PostgreSQL tables and access policies that separate each organization’s records.
            I also develop the Next.js web interface and the Android and iOS apps with Capacitor.
            My <TextLink href="https://emasattendance.com/founder">EMAS founder profile</TextLink> details my responsibilities.
          </p>
          <p>
            I&apos;m also a co-founder of the <TextLink href="/projects/ai-support-agent">AI Support &amp; Resolution Agent</TextLink>, an AI-powered product
            support and resolution platform in active development.
          </p>
          <p>Alongside product development, I work on freelance website development, SaaS applications, backend systems and AI-powered applications.</p>
          <p>
            Projects I&apos;ve worked on include EMAS Attendance, a{" "}
            <TextLink href="/projects/qr-restaurant-ordering">QR-based restaurant ordering SaaS</TextLink>, the{" "}
            <TextLink href="/projects/ai-support-agent">AI Support &amp; Resolution Agent</TextLink>,{" "}
            <TextLink href="/projects/smartliv-abhee">SmartLiv</TextLink> and other <TextLink href="/freelance">business websites</TextLink>.{" "}
            <TextLink href="/projects">See the work</TextLink>.
          </p>
        </div>
      </Chapter>

      <Chapter n="03" label="Work">
        <ul className="max-w-3xl">
          {work.map((p) => (
            <li key={p.slug} className="border-border grid gap-1 border-t py-5 first:border-t-0 first:pt-0 sm:grid-cols-[1fr_auto] sm:gap-6">
              <div>
                <TextLink href={projectHref(p.slug)}>{p.name}</TextLink>
                <p className="mt-1">{p.role}</p>
              </div>
              <p className="font-mono text-xs tracking-[0.15em] uppercase sm:pt-1.5 sm:text-right">
                {p.when}
                {p.outcome && <span className="block">{p.outcome}</span>}
              </p>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter n="04" label="Experience and interests">
        <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {areas.map(([t, b], i) => (
            <li key={t}>
              <span className="text-accent font-mono text-xs">0{i + 1}</span>
              <h3 className="text-fg mt-3 text-3xl font-medium tracking-tight">{t}</h3>
              <p className="mt-3">{b}</p>
            </li>
          ))}
        </ol>
      </Chapter>

      <Chapter
        n="05"
        label="How I learn"
        title={
          <>
            I learn by <span className="serif text-accent">building.</span>
          </>
        }
      >
        <p className="max-w-2xl">
          I enjoy experimenting with new technologies, developing useful applications, and learning through hands-on projects. That&apos;s what the{" "}
          <TextLink href="/lab">lab</TextLink> and the <TextLink href="/blog">notes</TextLink> are for.
        </p>
      </Chapter>

      <Chapter n="06" label="Toolkit">
        <SkillExplorer />
      </Chapter>

      <Chapter n="07" label="Say hello">
        <p className="text-fg max-w-2xl text-2xl leading-snug">
          I&apos;m always interested in connecting with developers, founders and people working on interesting technology products.{" "}
          <TextLink href="/contact">Get in touch</TextLink>.
        </p>
      </Chapter>
    </>
  );
}
