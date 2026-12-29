import React from 'react';
import { experience } from '@data/experience';
import SectionGlow from '../General/SectionGlow';
import SectionHeading from '../General/SectionHeading';
import Reveal from '../General/Reveal';

const Experience = () => {
  return (
    <section id="experience" className="relative overflow-clip w-full bg-bg-subtle px-6 py-20 lg:py-28">
      <SectionGlow />
      <div className="relative max-w-4xl mx-auto">
        <SectionHeading label="Experience" title="My Experience" />

        <ol className="relative border-l border-border pl-8 space-y-12">
          <li className="timeline-progress absolute -left-px inset-y-0 w-px m-0 bg-link" aria-hidden="true" />
          {experience.map((exp, index) => (
            <Reveal as="li" key={index} className="relative">
              <span className="absolute -left-9.25 top-1.5 size-2.5 rounded-full bg-link" />

              <p className="text-xs font-semibold tracking-wide text-text-muted uppercase mb-1">
                {exp.date}
              </p>
              <h3 className="text-xl font-bold text-text">{exp.title}</h3>
              <p className="text-sm font-medium text-accent mb-3">{exp.company}</p>
              <p className="text-text-muted leading-relaxed max-w-2xl">
                {exp.description}
              </p>

              {exp.tech?.length > 0 && (
                <ul className="flex flex-wrap gap-2 mt-4">
                  {exp.tech.map((tech) => (
                    <li
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-(--color-surface) border border-border text-text-muted transition-colors duration-200 hover:border-accent hover:text-text"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              )}

              {exp.certificates?.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-3">
                  {exp.certificates.map((cert) => (
                    <a
                      key={cert.name}
                      href={cert.file}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-link hover:text-link-strong underline underline-offset-2 transition-colors"
                    >
                      {cert.name} ↗
                    </a>
                  ))}
                </div>
              )}

            </Reveal>
          ))}
        </ol>

      </div>
    </section>
  );
};

export default Experience;
