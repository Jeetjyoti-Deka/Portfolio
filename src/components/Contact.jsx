import { useState } from "react";
import { LAST_UPDATED, PROFILE, SOCIAL_LINKS, WRITING } from "../lib/constants";
import Reveal from "./Reveal";
import Clock from "./Clock";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const substack = WRITING.publications.find((p) => p.name === "Substack");
  const links = [
    ...SOCIAL_LINKS,
    ...(substack?.href
      ? [{ label: "Substack", handle: "How to X in Go", href: substack.href }]
      : []),
    { label: "Résumé", handle: "PDF", href: PROFILE.resume },
  ];

  return (
    <footer id="contact" className="bg-slab text-on-slab">
      <div className="page pt-6 pb-10">
        <p className="label text-on-slab/60!">
          <span className="text-accent">06</span>
          <span className="mx-2 text-on-slab/30">/</span>Contact
        </p>

        <Reveal className="mt-16 sm:mt-24">
          <h2 className="text-display font-semibold">
            Let’s talk<span className="text-accent">.</span>
          </h2>
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-2xl sm:text-4xl font-medium tracking-tight link-underline break-all"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="font-mono text-[11px] uppercase tracking-[0.14em] border border-on-slab/30 px-3 py-2 hover:border-accent hover:text-accent transition-colors"
              aria-live="polite"
            >
              {copied ? "Copied ✓" : "Copy"}
            </button>
          </div>
        </Reveal>

        <ul className="mt-20 sm:mt-28 grid grid-cols-2 md:flex border-t border-on-slab/20">
          {links.map((link) => (
            <li
              key={link.label}
              className="md:flex-1 border-b border-on-slab/20 md:border-b-0"
            >
              <a
                href={link.href}
                target="_blank"
                rel="noopener"
                className="group flex flex-col py-5 pr-4"
              >
                <span className="flex items-center gap-1.5 font-medium group-hover:text-accent transition-colors">
                  {link.label}
                  <span className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                    ↗
                  </span>
                </span>
                <span className="mt-1 font-mono text-xs text-on-slab/50">
                  {link.handle}
                </span>
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-on-slab/20 pt-5 font-mono text-[11px] uppercase tracking-[0.14em] text-on-slab/50">
          <span>
            © {new Date().getFullYear()} {PROFILE.name}
          </span>
          <Clock className="text-on-slab/50" />
          <span>Updated {LAST_UPDATED}</span>
          <a href="#top" className="hover:text-accent transition-colors">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Contact;
