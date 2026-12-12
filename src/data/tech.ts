import type { IconType } from 'react-icons';
import { FaJava } from 'react-icons/fa';
import { TbSql } from 'react-icons/tb';
import {
  SiApachemaven,
  SiBootstrap,
  SiC,
  SiDocker,
  SiExpress,
  SiFirebase,
  SiGit,
  SiGithub,
  SiIntellijidea,
  SiJavascript,
  SiLeaflet,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiPostgresql,
  SiPython,
  SiReact,
  SiSpringboot,
  SiSupabase,
  SiTailwindcss,
  SiThreedotjs,
  SiTypescript,
  SiVercel,
  SiVite,
} from 'react-icons/si';

export interface TechItem {
  name: string;
  /** Icon from react-icons, or null when no exact logo exists (renders text-only pill). */
  icon: IconType | null;
}

export const TECHNOLOGIES: TechItem[] = [
  { name: 'Java', icon: FaJava },
  { name: 'Python', icon: SiPython },
  { name: 'C', icon: SiC },
  { name: 'JavaScript', icon: SiJavascript },
  { name: 'TypeScript', icon: SiTypescript },
  { name: 'SQL', icon: TbSql },
  { name: 'React', icon: SiReact },
  { name: 'Tailwind CSS', icon: SiTailwindcss },
  { name: 'Vite', icon: SiVite },
  { name: 'Bootstrap', icon: SiBootstrap },
  { name: 'Spring Boot', icon: SiSpringboot },
  { name: 'Node.js', icon: SiNodedotjs },
  { name: 'Express', icon: SiExpress },
  { name: 'Servlets/JSP', icon: null },
  { name: 'JDBC', icon: null },
  { name: 'MySQL', icon: SiMysql },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'MongoDB', icon: SiMongodb },
  { name: 'Firebase', icon: SiFirebase },
  { name: 'Supabase', icon: SiSupabase },
  { name: 'Git', icon: SiGit },
  { name: 'GitHub', icon: SiGithub },
  { name: 'Docker', icon: SiDocker },
  { name: 'Vercel', icon: SiVercel },
  { name: 'IntelliJ IDEA', icon: SiIntellijidea },
  { name: 'Maven', icon: SiApachemaven },
  { name: 'Three.js', icon: SiThreedotjs },
  { name: 'Leaflet', icon: SiLeaflet },
];
