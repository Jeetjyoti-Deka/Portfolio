import { motion } from "framer-motion";
import { APPWEAVE_START, HERO_STATS, PROFILE } from "../lib/constants";
import { tenureSince } from "@/lib/utils";

const ease = [0.22, 1, 0.36, 1];

const rise = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease },
});

const META = [
  { k: "Role", v: PROFILE.role },
  { k: "Now", v: `${PROFILE.title}, ${PROFILE.company}` },
  { k: "Based", v: PROFILE.location },
  { k: "Education", v: `${PROFILE.education.degree} · ’27` },
];

const Terminal = () => (
  <div className="border border-rule bg-paper-2/60 font-mono text-[12.5px] leading-relaxed">
    <div className="flex items-center justify-between border-b border-rule px-4 py-2">
      <span className="label">~/jeetjyoti</span>
      <span className="flex gap-1.5" aria-hidden>
        <span className="h-2 w-2 rounded-full bg-rule" />
        <span className="h-2 w-2 rounded-full bg-rule" />
        <span className="h-2 w-2 rounded-full bg-accent" />
      </span>
    </div>
    <div className="px-4 py-4 space-y-1">
      <p>
        <span className="text-accent">$</span> whoami
      </p>
      <p className="text-muted">software engineer — backend</p>
      <p className="pt-2">
        <span className="text-accent">$</span> cat focus.txt
      </p>
      <p className="text-muted">go · postgresql · async jobs</p>
      <p className="text-muted">auth/rbac · ci/cd · observability</p>
      <p className="pt-2">
        <span className="text-accent">$</span>{" "}
        <span className="inline-block h-[1.05em] w-[0.55em] translate-y-[2px] bg-ink animate-blink motion-reduce:animate-none" />
      </p>
    </div>
  </div>
);

const Hero = () => {
  const tenure = tenureSince(APPWEAVE_START);

  return (
    <section id="top" className="page pt-28 sm:pt-36 pb-20 sm:pb-28">
      <motion.dl
        {...rise(0.1)}
        className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-4 border-t border-rule pt-4"
      >
        {META.map((m) => (
          <div key={m.k}>
            <dt className="label">{m.k}</dt>
            <dd className="mt-1 text-sm">{m.v}</dd>
          </div>
        ))}
      </motion.dl>

      <motion.h1
        {...rise(0.2)}
        className="mt-16 sm:mt-24 text-display font-semibold text-balance"
      >
        Backend systems,
        <br />
        from schema to
        <br className="hidden sm:block" /> production
        <span className="text-accent">.</span>
      </motion.h1>

      <div className="mt-12 sm:mt-16 grid grid-cols-12 gap-x-6 gap-y-10">
        <motion.div {...rise(0.35)} className="col-span-12 lg:col-span-6">
          <p className="text-xl sm:text-2xl leading-snug tracking-tight text-balance">
            I’m {PROFILE.name.split(" ")[0]} — a backend-focused software
            engineer working on Go services, PostgreSQL, asynchronous jobs,
            authentication, CI/CD and observability across three live SaaS
            products.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 bg-ink text-paper px-5 py-3 text-sm font-medium hover:bg-accent transition-colors"
            >
              See the work
              <span className="transition-transform group-hover:translate-y-0.5">
                ↓
              </span>
            </a>
            <a
              href={PROFILE.resume}
              target="_blank"
              rel="noopener"
              className="link-underline text-sm font-medium"
            >
              Résumé (PDF) ↗
            </a>
          </div>
        </motion.div>
        <motion.div
          {...rise(0.5)}
          className="col-span-12 lg:col-span-5 lg:col-start-8"
        >
          <Terminal />
        </motion.div>
      </div>

      {/* Cells draw their own top/left hairlines; the offset wrapper clips the outer ones. */}
      <motion.div
        {...rise(0.65)}
        className="mt-20 sm:mt-28 overflow-hidden border-t border-rule"
      >
        <dl className="-ml-[calc(1rem+1px)] lg:-ml-[calc(1.5rem+1px)] -mt-px grid grid-cols-2 lg:grid-cols-4">
          {HERO_STATS.map((s) => (
            <div
              key={s.label}
              className="border-l border-t border-rule px-4 lg:px-6 pt-5 pb-6"
            >
              <dd className="text-4xl sm:text-5xl font-semibold tracking-tight tabular-nums">
                {s.value === "tenure" ? tenure : s.value}
              </dd>
              <dt className="mt-2 text-sm text-muted max-w-[22ch]">
                {s.label}
              </dt>
            </div>
          ))}
        </dl>
      </motion.div>
    </section>
  );
};
export default Hero;
