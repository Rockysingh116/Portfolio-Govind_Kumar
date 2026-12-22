import React, { useCallback, useState } from "react";
import { ArrowRight, Briefcase, Code2 } from "lucide-react";

import Section from "./Section.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";
import {
  personal,
  projects as staticProjects,
} from "../data/portfolio.js";
import { useContent } from "../hooks/useContent.js";

const Group = ({ Icon, title, note, projects, onOpen, children }) =>
  projects.length > 0 && (
    <div className="mt-14 first:mt-0">
      <h3 className="flex items-center gap-3 text-xl font-black tracking-tight">
        <Icon size={20} className="text-[var(--accent)]" aria-hidden />
        {title}
      </h3>
      <p className="mt-2 text-sm text-[var(--text-muted)]">{note}</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id || project.title}
            project={project}
            index={i % 3}
            onOpen={() => onOpen(project)}
          />
        ))}
      </div>
      {children}
    </div>
  );

const Projects = () => {
  const [selected, setSelected] = useState(null);
  const { data: projects } = useContent("projects", staticProjects);
  const closeModal = useCallback(() => setSelected(null), []);

  const isPersonal = (p) => p.category === "Personal";

  return (
    <Section
      id="projects"
      band
      label="The work"
      title="What I've built."
      intro="Enterprise platforms from my day job, and side projects I built to learn something. Open any card for the full story."
    >
      <Group
        Icon={Briefcase}
        title="Professional"
        note="Built for my employer. The products are under NDA, so there are no screenshots."
        projects={projects.filter((p) => !isPersonal(p))}
        onOpen={setSelected}
      />
      <Group
        Icon={Code2}
        title="Personal"
        note="Live demos and source code are open to everyone."
        projects={projects.filter(isPersonal)}
        onOpen={setSelected}
      >
        <a
          href={personal.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="label group mt-8 inline-flex items-center gap-2 !text-[var(--accent)]"
        >
          More on GitHub
          <ArrowRight
            size={14}
            aria-hidden
            className="transition-transform group-hover:translate-x-1"
          />
        </a>
      </Group>

      <ProjectModal project={selected} onClose={closeModal} />
    </Section>
  );
};

export default Projects;
