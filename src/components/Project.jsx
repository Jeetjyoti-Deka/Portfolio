/* eslint-disable react/prop-types */
import Reveal from "./Reveal";

const Stack = ({ items }) => (
  <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-muted">
    {items.map((item, i) => (
      <li key={item}>
        {item}
        {i < items.length - 1 && <span className="ml-3 text-rule">/</span>}
      </li>
    ))}
  </ul>
);

const Links = ({ links }) => (
  <div className="flex gap-5">
    {links.map((link) => (
      <a
        key={link.href}
        href={link.href}
        target="_blank"
        rel="noopener"
        className="group inline-flex items-center gap-1.5 text-sm font-medium"
      >
        <span className="link-underline">{link.label}</span>
        <span className="text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
          ↗
        </span>
      </a>
    ))}
  </div>
);

export const FeaturedProject = ({ project }) => (
  <Reveal className="border border-ink">
    <div className="flex items-center justify-between border-b border-ink px-5 sm:px-8 py-3">
      <span className="label text-ink">Flagship</span>
      <span className="font-mono text-xs text-muted">{project.kind}</span>
    </div>
    <div className="grid grid-cols-12 gap-x-6 gap-y-10 px-5 sm:px-8 py-8 sm:py-10">
      <div className="col-span-12 lg:col-span-5 flex flex-col">
        <h3 className="font-mono text-3xl sm:text-4xl font-medium tracking-tight">
          {project.name}
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-muted">
          {project.description}
        </p>
        <dl className="mt-8 grid grid-cols-2 border-t border-rule">
          {project.stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-4 ${i % 2 === 1 ? "pl-5 border-l border-rule" : ""} ${
                i > 1 ? "border-t border-rule" : ""
              }`}
            >
              <dd className="text-3xl font-semibold tracking-tight tabular-nums">
                {s.value}
              </dd>
              <dt className="label mt-1">{s.label}</dt>
            </div>
          ))}
        </dl>
        <div className="mt-auto pt-8 flex flex-wrap items-center justify-between gap-4">
          <Stack items={project.stack} />
          <Links links={project.links} />
        </div>
      </div>
      <div className="col-span-12 lg:col-span-6 lg:col-start-7">
        <p className="label mb-3">Why it’s worth a look</p>
        <ol className="border-t border-rule">
          {project.highlights.map((h, i) => (
            <li
              key={h}
              className="grid grid-cols-[2.5rem_1fr] border-b border-rule py-4 leading-relaxed"
            >
              <span className="font-mono text-xs text-accent pt-1 tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{h}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </Reveal>
);

const Project = ({ project, delay }) => (
  <Reveal
    delay={delay}
    className="group flex h-full flex-col border-t border-ink pt-5 pb-8"
  >
    <div className="flex items-baseline justify-between gap-4">
      <h3 className="font-mono text-xl font-medium tracking-tight">
        {project.name}
      </h3>
      <span className="label text-right">{project.kind}</span>
    </div>
    {project.status && (
      <p className="mt-2">
        <span className="inline-flex items-center gap-1.5 border border-accent px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider text-accent">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden />
          {project.status}
        </span>
      </p>
    )}
    <p className="mt-4 leading-relaxed text-muted">{project.description}</p>
    <div className="mt-auto pt-6 space-y-4">
      <Stack items={project.stack} />
      <Links links={project.links} />
    </div>
  </Reveal>
);
export default Project;
