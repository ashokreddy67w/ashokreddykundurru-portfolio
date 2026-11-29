import Link from "next/link";
import Image from "next/image";
import type { Project } from "@/lib/projects";

// A compact row for supporting projects, so the flagship work stays in front.
export function SecondaryProject({ p, heading: H = "h3" }: { p: Project; heading?: "h2" | "h3" }) {
  const shot = p.shots[0];
  return (
    <Link href={`/projects/${p.slug}`} className="group border-border grid items-center gap-6 border-y py-8 sm:grid-cols-[200px_1fr_auto]" data-cursor="Open">
      {shot ? (
        <Image src={shot.src} alt={shot.alt} width={400} height={225} className="border-border rounded-md border" sizes="200px" />
      ) : (
        // No screenshot for past products: show the outcome instead of an invented image.
        <div className="border-border text-muted flex aspect-video items-center justify-center rounded-md border px-4 text-center font-mono text-[11px] tracking-[0.15em] uppercase">
          {p.outcome ?? p.name}
        </div>
      )}
      <div>
        <p className="text-muted font-mono text-[11px] tracking-[0.15em] uppercase">
          {p.outcome ? "Past project" : "Also"} · {p.when} · {p.role}
        </p>
        <H className="group-hover:text-accent mt-2 text-3xl font-medium tracking-tight transition">{p.name}</H>
        <p className="text-muted mt-1">{p.oneLine}.</p>
      </div>
      <span className="text-muted group-hover:text-accent font-mono text-xs tracking-[0.12em] uppercase">Case study →</span>
    </Link>
  );
}
