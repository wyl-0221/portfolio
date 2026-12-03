import type { Project } from '../../data/types';

export function ProjectDemoLink({ demo }: { demo: Project['demo'] }) {
  if (!demo) return null;
  return (
    <a className="project-demo-link" href={demo.url} target="_blank" rel="noopener noreferrer"
      aria-label={`${demo.label}（新标签页）`}>
      {demo.label} <span aria-hidden="true">↗</span>
    </a>
  );
}
