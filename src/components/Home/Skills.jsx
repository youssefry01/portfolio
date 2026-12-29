import React from 'react';
import { skills } from '@data/skills';
import SectionGlow from '../General/SectionGlow';
import SectionHeading from '../General/SectionHeading';
import Reveal from '../General/Reveal';

const Skills = () => (
  <section id="skills" className="relative overflow-clip w-full bg-(--color-bg) px-6 py-20 lg:py-28">
    <SectionGlow />
    <div className="relative max-w-4xl mx-auto">
      <SectionHeading label="Skills" title="What I Work With" />

      <dl className="border-t border-border">
        {skills.map(({ group, items }, index) => (
          <Reveal
            key={group}
            delay={index * 60}
            className="grid gap-4 py-6 border-b border-border sm:grid-cols-[10rem_1fr] sm:items-center"
          >
            <dt className="font-semibold text-text">{group}</dt>
            <dd>
              <ul className="flex flex-wrap gap-2.5">
                {items.map(({ name, icon, color, darkColor = color }) => {
                  const Icon = icon;
                  return (
                    <li
                      key={name}
                      className="group inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-bg-subtle border border-border text-sm font-medium text-text-muted transition-colors duration-200 hover:border-(--brand) dark:hover:border-(--brand-dark) hover:text-text"
                      style={{ '--brand': color, '--brand-dark': darkColor }}
                    >
                      <Icon className="size-4 transition-colors duration-200 group-hover:text-(--brand) dark:group-hover:text-(--brand-dark)" aria-hidden="true" />
                      {name}
                    </li>
                  );
                })}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  </section>
);

export default Skills;
