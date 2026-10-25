/* eslint-disable react/prop-types */
import Reveal from "./Reveal";

// Swiss section frame: hairline rule, mono index on the left, headline on the right.
const Section = ({ id, index, label, title, intro, children }) => {
  return (
    <section id={id} className="page pb-24 sm:pb-32">
      <div className="grid grid-cols-12 gap-x-6 gap-y-6 border-t border-rule pt-6">
        <div className="col-span-12 lg:col-span-3">
          <p className="label">
            <span className="text-accent">{index}</span>
            <span className="mx-2 text-rule">/</span>
            {label}
          </p>
        </div>
        <Reveal className="col-span-12 lg:col-span-9">
          <h2 className="text-headline font-semibold text-balance max-w-[18ch]">
            {title}
          </h2>
          {intro && (
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-muted">
              {intro}
            </p>
          )}
        </Reveal>
      </div>
      <div className="mt-14 sm:mt-20">{children}</div>
    </section>
  );
};
export default Section;
