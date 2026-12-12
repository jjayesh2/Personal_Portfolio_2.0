import { Link, useParams } from 'react-router-dom';
import { FaArrowLeft, FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { FEATURED_PROJECTS } from '../data/content';
import { AssetPlaceholder } from '../components/AssetPlaceholder';
import { HudFrame } from '../components/HudFrame';
import { NotFoundPage } from './NotFoundPage';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return <NotFoundPage />;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
      <Link
        to="/work"
        className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#ff526f] uppercase hover:text-white"
      >
        <FaArrowLeft className="h-3 w-3" aria-hidden="true" />
        <span>Back to all work</span>
      </Link>

      <HudFrame
        grid
        label={`${project.code} // CASE STUDY`}
        className="mt-6 p-6 sm:p-10"
      >
        <div className="flex flex-wrap items-center gap-3">
          <h1 className="font-display text-3xl font-bold text-[#f4eff1] uppercase sm:text-4xl">
            {project.title}
          </h1>
          {project.badge ? (
            <span className="border border-[#ff1e42]/60 bg-[#ff1e42]/15 px-3 py-1 font-mono text-xs text-[#ff526f] uppercase">
              {project.badge}
            </span>
          ) : null}
        </div>
        <p className="mt-2 font-mono text-sm text-[#b3a6ab]">{project.subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-3">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="me noopener"
              className="inline-flex items-center gap-2 bg-[#c8102e] px-4 py-2.5 font-mono text-xs font-semibold text-white uppercase hover:bg-[#e11d48]"
            >
              <FaGithub className="h-4 w-4" aria-hidden="true" />
              <span>View GitHub repository</span>
            </a>
          ) : null}

          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="me noopener"
              className="inline-flex items-center gap-2 border border-[#ff1e42]/50 bg-[#130b0f] px-4 py-2.5 font-mono text-xs text-[#f4eff1] uppercase hover:border-[#ff1e42]"
            >
              <span>Open live link</span>
              <FaExternalLinkAlt className="h-3 w-3" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </HudFrame>

      <div className="mt-8 space-y-6">
        <HudFrame className="p-6">
          <h2 className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">Problem</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#d7cdd1] sm:text-base">
            {project.problem}
          </p>
        </HudFrame>

        <HudFrame className="p-6">
          <h2 className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">
            What I built
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#d7cdd1] sm:text-base">
            {project.whatIBuilt}
          </p>
        </HudFrame>

        <div className="grid gap-6 sm:grid-cols-2">
          <HudFrame className="p-6">
            <h2 className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">My role</h2>
            <p className="mt-2 text-sm text-[#f4eff1]">{project.role}</p>
          </HudFrame>

          <HudFrame className="p-6">
            <h2 className="font-mono text-xs tracking-widest text-[#ff526f] uppercase">Stack</h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <li
                  key={tech}
                  className="border border-[#ff1e42]/30 bg-[#130b0f] px-2.5 py-1 font-mono text-xs text-[#f4eff1]"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </HudFrame>
        </div>

        <HudFrame className="p-6">
          <h2 className="mb-4 font-mono text-xs tracking-widest text-[#ff526f] uppercase">
            Screenshots
          </h2>
          {project.screenshots.length > 0 ? (
            <div className="grid gap-4 sm:grid-cols-2">
              {project.screenshots.map((shot) => (
                <img
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  width={shot.width}
                  height={shot.height}
                  loading="lazy"
                  className="w-full border border-[#ff1e42]/30 object-cover"
                />
              ))}
            </div>
          ) : (
            <AssetPlaceholder
              title={`${project.title} screenshots`}
              todoPath={project.screenshotTodo ?? 'TODO: Add screenshots in public/assets/projects/'}
              className="h-56"
            />
          )}
        </HudFrame>
      </div>
    </div>
  );
}
