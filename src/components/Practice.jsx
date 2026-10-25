import { PRACTICES } from "../lib/constants";
import Reveal from "./Reveal";
import Section from "./Section";

const Practice = () => {
  return (
    <Section
      id="practice"
      index="03"
      label="Practice"
      title="How I work."
      intro="Habits that show up across my work and projects, each one backed by something you can check."
    >
      <ol className="grid grid-cols-12 gap-x-6">
        {PRACTICES.map((p, i) => (
          <Reveal
            as="li"
            key={p.title}
            delay={i * 0.04}
            className="col-span-12 lg:col-span-9 lg:col-start-4 grid grid-cols-[3rem_1fr] sm:grid-cols-[4rem_1fr_1fr] gap-x-6 gap-y-2 border-t border-rule py-7"
          >
            <span className="font-mono text-sm text-accent tabular-nums">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h3 className="text-xl font-semibold tracking-tight">{p.title}</h3>
            <p className="col-start-2 sm:col-start-3 leading-relaxed text-muted">
              {p.body}
            </p>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
};
export default Practice;
