import { WRITING } from "../lib/constants";
import Reveal from "./Reveal";
import Section from "./Section";

const publicationHome = (venue) =>
  WRITING.publications.find((p) => p.name === venue)?.href;

const Writing = () => {
  return (
    <Section
      id="writing"
      index="04"
      label="Writing"
      title="Notes from the work."
      intro={WRITING.intro}
    >
      <div className="grid grid-cols-12 gap-x-6 gap-y-12">
        <Reveal className="col-span-12 lg:col-span-3 space-y-6">
          {WRITING.publications.map((pub) => {
            const Tag = pub.href ? "a" : "div";
            return (
              <Tag
                key={pub.name}
                {...(pub.href && {
                  href: pub.href,
                  target: "_blank",
                  rel: "noopener",
                })}
                className="group block border-t border-ink pt-3"
              >
                <p className="font-medium">
                  {pub.name}
                  {pub.href && <span className="ml-1.5 text-accent">↗</span>}
                </p>
                <p className="mt-1 text-sm text-muted">{pub.detail}</p>
              </Tag>
            );
          })}
        </Reveal>

        <ul className="col-span-12 lg:col-span-9">
          {WRITING.posts.map((post, i) => {
            const href = post.url || publicationHome(post.venue);
            const Tag = href ? "a" : "div";
            return (
              <Reveal as="li" key={post.title} delay={i * 0.03}>
                <Tag
                  {...(href && { href, target: "_blank", rel: "noopener" })}
                  className="group grid grid-cols-[1fr_auto] sm:grid-cols-[6rem_1fr_6rem_1.5rem] items-baseline gap-x-6 gap-y-1 border-t border-rule py-5 transition-colors hover:bg-paper-2/70"
                >
                  <span className="order-2 sm:order-none font-mono text-xs text-muted tabular-nums">
                    {post.date}
                  </span>
                  <span className="order-1 sm:order-none col-span-2 sm:col-span-1 text-lg sm:text-xl font-medium tracking-tight group-hover:text-accent transition-colors">
                    {post.title}
                  </span>
                  <span className="order-3 sm:order-none label text-right">
                    {post.venue}
                  </span>
                  <span className="hidden sm:block text-right text-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent">
                    {href ? "↗" : ""}
                  </span>
                </Tag>
              </Reveal>
            );
          })}
        </ul>
      </div>
    </Section>
  );
};
export default Writing;
