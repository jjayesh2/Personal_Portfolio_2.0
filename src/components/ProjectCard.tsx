import { Link } from 'react-router-dom';
import { FaArrowRight, FaGithub } from 'react-icons/fa';
import type { FeaturedProject } from '../data/content';
import { HudFrame } from './HudFrame';

interface ProjectCardProps {
  project: FeaturedProject;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <HudFrame className="flex h-full flex-col justify-between p-5 transition-colors hover:border-[#ff1e42]/70">
      <div>
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] tracking-widest text-[#ff526f] uppercase">
            {project.code}
          </span>
          {project.badge ? (
            <span className="border border-[#ff1e42]/45 bg-[#ff1e42]/12 px-2 py-0.5 font-mono text-[10px] tracking-wider text-[#ff526f] uppercase">
              {project.badge}
            </span>
          ) : null}
        </div>

        <h3 className="mt-3 font-display text-xl font-bold text-[#f4eff1]">
          <Link to={`/work/${project.slug}`} className="hover:text-[#ff526f]">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 font-mono text-xs text-[#b3a6ab]">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-[#d7cdd1]">{project.shortDescription}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={`${project.title} tech stack`}>
          {project.stack.map((tech) => (
            <li
              key={tech}
              className="border border-[#ff1e42]/25 bg-[#130b0f] px-2 py-0.5 font-mono text-[11px] text-[#f4eff1]"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#ff1e42]/20 pt-4">
        <Link
          to={`/work/${project.slug}`}
          className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#ff526f] uppercase hover:text-white"
        >
          <span>Case study</span>
          <FaArrowRight className="h-3 w-3" aria-hidden="true" />
        </Link>

        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="me noopener"
            aria-label={`${project.title} source code on GitHub`}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#b3a6ab] hover:text-[#f4eff1]"
          >
            <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Repo</span>
          </a>
        ) : (
          <span className="font-mono text-[11px] text-[#b3a6ab]">Repo pending</span>
        )}
      </div>
    </HudFrame>
  );
}
