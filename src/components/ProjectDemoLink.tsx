import type { Project } from '../../data/types';
import { LineIcon } from './LineIcon';

export function ProjectDemoLink({ demo }: { demo: Project['demo'] }) {
  if (!demo) return null;
  return (
    <a className="project-demo-link ui-button ui-primary" href={demo.url} target="_blank" rel="noopener noreferrer"
      aria-label={`${demo.label}（新标签页）`}>
      {demo.label} <LineIcon name="external" />
    </a>
  );
}
