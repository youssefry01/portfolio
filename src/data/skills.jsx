import { FaJava } from 'react-icons/fa6';
import {
  SiTypescript, SiJavascript, SiPython, SiDart, SiCplusplus,
  SiSpringboot, SiNodedotjs, SiExpress, SiDjango, SiFastapi,
  SiNextdotjs, SiReact, SiFlutter, SiTailwindcss, SiReactquery, SiRedux,
  SiPostgresql, SiMysql, SiMongodb, SiPrisma, SiFirebase,
  SiDocker, SiGit, SiGithubactions, SiPostman,
} from 'react-icons/si';

// color: the brand colour shown on hover.
// darkColor: only for brands that need a different shade in each theme to stay visible.
export const skills = [
  {
    group: 'Backend',
    items: [
      { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F' },
      { name: 'Node.js', icon: SiNodedotjs, color: '#5FA04E' },
      { name: 'Express', icon: SiExpress, color: '#000000', darkColor: '#FFFFFF' },
      { name: 'Django', icon: SiDjango, color: '#092E20', darkColor: '#44B78B' },
      { name: 'FastAPI', icon: SiFastapi, color: '#009688' },
    ],
  },
  {
    group: 'Web and Mobile',
    items: [
      { name: 'Next.js', icon: SiNextdotjs, color: '#000000', darkColor: '#FFFFFF' },
      { name: 'React', icon: SiReact, color: '#087EA4', darkColor: '#61DAFB' },
      { name: 'Flutter', icon: SiFlutter, color: '#02569B', darkColor: '#47C5FB' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
      { name: 'TanStack Query', icon: SiReactquery, color: '#FF4154' },
      { name: 'Redux', icon: SiRedux, color: '#764ABC', darkColor: '#A77FD6' },
    ],
  },
  {
    group: 'Data',
    items: [
      { name: 'PostgreSQL', icon: SiPostgresql, color: '#4169E1' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'Prisma', icon: SiPrisma, color: '#2D3748', darkColor: '#FFFFFF' },
      { name: 'Firebase', icon: SiFirebase, color: '#F57C00', darkColor: '#FFCA28' },
    ],
  },
  {
    group: 'Languages',
    items: [
      { name: 'Java', icon: FaJava, color: '#E76F00', darkColor: '#F89820' },
      { name: 'TypeScript', icon: SiTypescript, color: '#3178C6' },
      { name: 'JavaScript', icon: SiJavascript, color: '#D4B106', darkColor: '#F7DF1E' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'Dart', icon: SiDart, color: '#0175C2' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C', darkColor: '#659AD2' },
    ],
  },
  {
    group: 'Tools',
    items: [
      { name: 'Docker', icon: SiDocker, color: '#2496ED' },
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub Actions', icon: SiGithubactions, color: '#2088FF' },
      { name: 'Postman', icon: SiPostman, color: '#FF6C37' },
    ],
  },
];
