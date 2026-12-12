import type { FeaturedProject } from '../data/content';
import { ProjectCard } from './ProjectCard';
import { SlidingTrack } from './SlidingTrack';

interface FeaturedProjectsTrackProps {
  projects: FeaturedProject[];
}

function ProjectCardRow({
  projects,
  hidden = false,
}: {
  projects: FeaturedProject[];
  hidden?: boolean;
}) {
  return (
    <>
      {projects.map((project) => (
        <div
          key={`${project.slug}-${hidden ? 'dup' : 'main'}`}
          className="w-[310px] shrink-0 sm:w-[360px]"
          aria-hidden={hidden || undefined}
        >
          <ProjectCard project={project} />
        </div>
      ))}
    </>
  );
}

export function FeaturedProjectsTrack({ projects }: FeaturedProjectsTrackProps) {
  return (
    <SlidingTrack
      direction="ltr"
      durationSeconds={56}
      ariaLabel="Featured projects scrolling left to right"
      className="py-1"
      duplicateChildren={<ProjectCardRow projects={projects} hidden />}
    >
      <ProjectCardRow projects={projects} />
    </SlidingTrack>
  );
}
