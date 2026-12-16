import { EXPERIENCE, FIXES } from "../lib/constants";
import Reveal from "./Reveal";
import Section from "./Section";

const Experience = () => {
  return (
    <Section
      id="work"
      index="01"
      label="Work"
      title="Production work, end to end."
      intro={EXPERIENCE.summary}
    >
      {/* Role header */}
      <div className="grid grid-cols-12 gap-x-6 gap-y-8">
        <Reveal className="col-span-12 lg:col-span-3">
          <p className="text-lg font-semibold">{EXPERIENCE.company}</p>
          <p className="text-muted">{EXPERIENCE.role}</p>
          <p className="mt-2 font-mono text-xs text-muted tabular-nums">
            {EXPERIENCE.period}
          </p>
        </Reveal>

        <Reveal delay={0.1} className="col-span-12 lg:col-span-9">
          <p className="label mb-3">Products</p>
          <ul className="grid sm:grid-cols-3 border-t border-rule">
            {EXPERIENCE.products.map((p, i) => (
              <li
                key={p.name}
                className={`py-4 sm:pr-6 border-b sm:border-b-0 border-rule ${
                  i > 0 ? "sm:pl-6 sm:border-l" : ""
                }`}
              >
                <p className="font-mono text-xs text-accent">P{i + 1}</p>
                <p className="mt-1 font-medium">{p.name}</p>
                {p.detail && (
                  <p className="mt-1 text-sm text-muted">{p.detail}</p>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      {/* Themes */}
      <div className="mt-20 grid grid-cols-12 gap-x-6">
        <div className="col-span-12 lg:col-span-9 lg:col-start-4">
          <p className="label mb-3">What I owned</p>
          <div className="grid md:grid-cols-2 gap-x-10 border-t border-rule">
            {EXPERIENCE.themes.map((theme, i) => (
              <Reveal
                key={theme.name}
                delay={(i % 2) * 0.06}
                className="border-b border-rule py-7"
              >
                <h3 className="flex items-baseline gap-3 text-lg font-semibold tracking-tight">
                  <span className="font-mono text-xs font-normal text-muted tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {theme.name}
                </h3>
                <ul className="mt-3 space-y-2 pl-8">
                  {theme.points.map((point) => (
                    <li
                      key={point}
                      className="text-[15px] leading-relaxed text-muted"
                    >
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      {/* Bug classes */}
      <div className="mt-24 grid grid-cols-12 gap-x-6 gap-y-8">
        <Reveal className="col-span-12 lg:col-span-3">
          <h3 className="text-2xl font-semibold tracking-tight">
            Bug classes,
            <br />
            not tickets.
          </h3>
          <p className="mt-3 text-sm text-muted max-w-[30ch]">
            Fixes that closed a whole category of failure, not just the report
            that surfaced it.
          </p>
        </Reveal>
        <div className="col-span-12 lg:col-span-9">
          <div className="hidden md:grid grid-cols-[5rem_1fr_1fr] gap-6 border-b border-ink pb-2">
            <span className="label">Area</span>
            <span className="label">Symptom</span>
            <span className="label">Fix</span>
          </div>
          <ol>
            {FIXES.map((f, i) => (
              <Reveal
                as="li"
                key={f.symptom}
                delay={i * 0.04}
                className="grid md:grid-cols-[5rem_1fr_1fr] gap-x-6 gap-y-2 border-b border-rule py-5"
              >
                <span className="font-mono text-xs text-accent pt-1">
                  {f.area}
                </span>
                <p className="leading-relaxed">{f.symptom}</p>
                <p className="leading-relaxed text-muted">
                  <span className="font-mono text-xs text-ink md:hidden">
                    →{" "}
                  </span>
                  {f.fix}
                  {f.result && (
                    <span className="mt-2 block font-mono text-xs text-accent tabular-nums">
                      {f.result}
                    </span>
                  )}
                </p>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
};
export default Experience;
