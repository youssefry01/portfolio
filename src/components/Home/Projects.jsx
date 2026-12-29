import React, { useState } from 'react';
import { FaGithub, FaAndroid, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import ProjectLightbox from './ProjectLightbox';
import { projects } from '@data/projects';
import useTheme from '@hooks/useTheme';
import SectionGlow from '../General/SectionGlow';

const linkStyle =
  'inline-flex items-center gap-1.5 text-sm font-medium text-text-muted hover:text-text transition-colors';

const liveLinkStyle =
  'inline-flex items-center gap-1.5 text-sm font-medium text-link hover:text-link-strong dark:text-text-muted dark:hover:text-text transition-colors';

const ProjectBadge = ({ children }) => (
  <span className="text-xs font-semibold px-2.5 py-1 rounded-full border border-link/40 bg-link/10 text-link whitespace-nowrap">
    {children}
  </span>
);

const ProjectHeading = ({ project, isDark }) => (
  <div className="flex items-center gap-3 mb-4">
    <img
      src={isDark ? project.lightImage : project.darkImage}
      alt=""
      className="size-10 shrink-0 rounded-md object-contain bg-bg-subtle p-1.5"
    />
    <div>
      <h3 className="font-bold text-text leading-tight">{project.title}</h3>
      <p className="text-xs text-text-muted">{project.tagline}</p>
    </div>
  </div>
);

const TechList = ({ tech }) => (
  <ul className="flex flex-wrap gap-2 mb-5">
    {tech?.map((name) => (
      <li
        key={name}
        className="text-xs font-mono px-2 py-1 rounded-md bg-bg-subtle border border-border text-text-muted transition-colors duration-200 hover:border-accent hover:text-text"
      >
        {name}
      </li>
    ))}
  </ul>
);

const ProjectLinks = ({ project, onDetails }) => (
  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-auto pt-2">
    <a href={project.github} target="_blank" rel="noopener noreferrer" className={linkStyle}>
      <FaGithub className="size-4" />
      Code
    </a>

    {project.live && (
      <a href={project.live} target="_blank" rel="noopener noreferrer" className={liveLinkStyle}>
        <FaArrowUpRightFromSquare className="size-3.5" />
        {project.liveLabel ?? 'Live Demo'}
      </a>
    )}

    {project.app && (
      <a href={project.app} target="_blank" rel="noopener noreferrer" className={linkStyle}>
        <FaAndroid className="size-4" />
        Android App
      </a>
    )}

    <button
      type="button"
      onClick={onDetails}
      aria-label={`${project.title} details`}
      className="ml-auto text-sm font-medium text-link hover:text-link-strong transition-colors cursor-pointer"
    >
      Details
    </button>
  </div>
);

const FeaturedProject = ({ project, isDark, onDetails }) => (
  <article className="grid gap-8 lg:grid-cols-2 lg:items-center rounded-lg border border-border bg-(--color-surface) p-6 lg:p-8 transition-shadow hover:shadow-md sm:col-span-2">
    <div className="flex flex-col lg:order-1">
      <div className="mb-4">
        <ProjectBadge>{project.badge}</ProjectBadge>
      </div>
      <ProjectHeading project={project} isDark={isDark} />
      <p className="text-sm text-text-muted leading-relaxed mb-4">{project.summary}</p>
      <p className="text-sm text-text-muted leading-relaxed mb-5">
        <span className="font-semibold text-text">My role: </span>
        {project.role}
      </p>
      <TechList tech={project.tech} />
      <ProjectLinks project={project} onDetails={onDetails} />
    </div>

    <img
      src={isDark ? project.scene.dark : project.scene.light}
      alt={project.scene.alt}
      width="720"
      height="504"
      className="w-full h-auto lg:order-2"
    />
  </article>
);

const ProjectCard = ({ project, isDark, onDetails }) => (
  <article className="flex flex-col rounded-lg border border-border bg-(--color-surface) p-6 transition-shadow hover:shadow-md">
    <div className="flex items-start justify-between gap-3">
      <ProjectHeading project={project} isDark={isDark} />
      {project.badge && <ProjectBadge>{project.badge}</ProjectBadge>}
    </div>
    <p className="text-sm text-text-muted leading-relaxed mb-4">{project.summary}</p>
    <TechList tech={project.tech} />
    <ProjectLinks project={project} onDetails={onDetails} />
  </article>
);

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const { isDark } = useTheme();

  return (
    <section id="projects" className="relative overflow-hidden w-full bg-bg-subtle px-6 py-20 lg:py-28">
      <SectionGlow />
      <div className="max-w-4xl z-10 mx-auto">
        <p className="text-sm font-semibold tracking-[0.2em] text-accent uppercase mb-3">
          Projects
        </p>
        <h2 className="text-3xl font-bold text-text mb-12">My Work</h2>

        <div className="grid gap-6 sm:grid-cols-2">
          {projects.map((project) => {
            const Card = project.featured ? FeaturedProject : ProjectCard;
            return (
              <Card
                key={project.id}
                project={project}
                isDark={isDark}
                onDetails={() => setSelectedProject(project)}
              />
            );
          })}
        </div>

        {selectedProject && (
          <ProjectLightbox
            selectedProject={selectedProject}
            setSelectedProject={setSelectedProject}
          />
        )}
      </div>
    </section>
  );
};

export default Projects;
