import { FaJava } from 'react-icons/fa6';
import {
  SiTypescript, SiJavascript, SiPython, SiDart, SiCplusplus,
  SiSpringboot, SiNodedotjs, SiExpress, SiDjango, SiFastapi,
  SiNextdotjs, SiReact, SiFlutter, SiTailwindcss, SiReactquery, SiRedux,
  SiPostgresql, SiMysql, SiMongodb, SiPrisma, SiFirebase,
  SiDocker, SiGit, SiGithubactions, SiPostman,
} from 'react-icons/si';

export const skills = [
  {
    group: 'Backend',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot },
      { name: 'Node.js', icon: SiNodedotjs },
      { name: 'Express', icon: SiExpress },
      { name: 'Django', icon: SiDjango },
      { name: 'FastAPI', icon: SiFastapi },
    ],
  },
  {
    group: 'Web and Mobile',
    items: [
      { name: 'Next.js', icon: SiNextdotjs },
      { name: 'React', icon: SiReact },
      { name: 'Flutter', icon: SiFlutter },
      { name: 'Tailwind CSS', icon: SiTailwindcss },
      { name: 'TanStack Query', icon: SiReactquery },
      { name: 'Redux', icon: SiRedux },
    ],
  },
  {
    group: 'Data',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql },
      { name: 'MySQL', icon: SiMysql },
      { name: 'MongoDB', icon: SiMongodb },
      { name: 'Prisma', icon: SiPrisma },
      { name: 'Firebase', icon: SiFirebase },
    ],
  },
  {
    group: 'Languages',
    items: [
      { name: 'Java', icon: FaJava },
      { name: 'TypeScript', icon: SiTypescript },
      { name: 'JavaScript', icon: SiJavascript },
      { name: 'Python', icon: SiPython },
      { name: 'Dart', icon: SiDart },
      { name: 'C++', icon: SiCplusplus },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Docker', icon: SiDocker },
      { name: 'Git', icon: SiGit },
      { name: 'GitHub Actions', icon: SiGithubactions },
      { name: 'Postman', icon: SiPostman },
    ],
  },
];
