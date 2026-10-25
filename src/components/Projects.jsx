import { PROJECTS } from "../lib/constants";
import Project, { FeaturedProject } from "./Project";
import Section from "./Section";

const Projects = () => {
  const featured = PROJECTS.find((p) => p.featured);
  const rest = PROJECTS.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      index="02"
      label="Projects"
      title="Built on my own time, documented properly."
      intro="Side projects I've shipped publicly. The rate limiter is the one to read first."
    >
      <FeaturedProject project={featured} />
      <div className="mt-16 grid md:grid-cols-3 gap-x-8 gap-y-4">
        {rest.map((project, i) => (
          <Project key={project.name} project={project} delay={i * 0.08} />
        ))}
      </div>
    </Section>
  );
};
export default Projects;
