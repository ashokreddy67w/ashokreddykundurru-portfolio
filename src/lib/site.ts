import { email } from "@/lib/social";

export const site = {
  name: "Ashok Reddy Kundurru",
  title: "Ashok Reddy Kundurru | Co-Founder of EMAS Attendance · Portfolio",
  description:
    "Ashok Reddy Kundurru is Co-Founder of EMAS Attendance, a full-stack developer and an AI engineer. Explore his work on workforce software and AI applications.",
  tagline: "Building Products. Solving Problems. Engineering Technology.",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://ashokreddykundurru.com").replace(/\/+$/, ""),
  brand: "Ashok Reddy Kundurru",
  role: "Co-Founder, Full-Stack Developer & AI Engineer",
  email,
};

export const nav = [
  { href: "/emas", label: "EMAS" },
  { href: "/projects", label: "Work" },
  { href: "/freelance", label: "Freelance" },
  { href: "/lab", label: "Lab" },
  { href: "/blog", label: "Writing" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
