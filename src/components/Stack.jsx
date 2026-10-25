/* eslint-disable react/prop-types */
import { PROFILE, STACK } from "../lib/constants";
import Reveal from "./Reveal";
import Section from "./Section";

const Mark = ({ depth }) => (
  <span
    aria-hidden
    className={`inline-block h-2 w-2 shrink-0 rounded-full ${
      depth === "core" ? "bg-accent" : "border border-muted"
    }`}
  />
);

const Stack = () => {
  return (
    <Section
      id="stack"
      index="05"
      label="Stack"
      title="Tools, labelled honestly."
      intro="Filled marks are things I've run in production. Open marks are things I've used, but not as deeply."
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-3 space-y-3 text-sm">
          <p className="flex items-center gap-3">
            <Mark depth="core" /> Production-proven
          </p>
          <p className="flex items-center gap-3 text-muted">
            <Mark depth="used" /> Used, shallower
          </p>
        </div>

        <div className="col-span-12 lg:col-span-9 grid sm:grid-cols-2 xl:grid-cols-4 gap-x-8">
          {STACK.map((group, i) => (
            <Reveal
              key={group.group}
              delay={(i % 4) * 0.05}
              className="border-t border-ink pt-3 pb-10"
            >
              <h3 className="label text-ink">{group.group}</h3>
              <ul className="mt-4 space-y-2">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className={`flex items-center gap-3 text-[15px] ${
                      item.depth === "core" ? "" : "text-muted"
                    }`}
                  >
                    <Mark depth={item.depth} />
                    <span className="sr-only">
                      {item.depth === "core" ? "Production-proven: " : "Used: "}
                    </span>
                    {item.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mt-12 grid grid-cols-12 gap-x-6">
        <Reveal className="col-span-12 lg:col-span-9 lg:col-start-4 grid sm:grid-cols-[1fr_auto] items-baseline gap-x-6 gap-y-1 border-t border-b border-rule py-6">
          <div>
            <p className="label mb-2">Education</p>
            <p className="text-lg font-medium">{PROFILE.education.degree}</p>
            <p className="text-muted">{PROFILE.education.school}</p>
          </div>
          <p className="font-mono text-sm text-muted tabular-nums">
            {PROFILE.education.years} · graduating {PROFILE.education.graduates}
          </p>
        </Reveal>
      </div>
    </Section>
  );
};
export default Stack;
