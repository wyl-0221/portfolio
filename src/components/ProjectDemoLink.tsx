import type { Project } from '../../data/types';
import { LineIcon } from './LineIcon';

export function ProjectDemoLink({ demo, primary = true }: { demo: Project['demo']; primary?: boolean }) {
  if (!demo) return null;
  return (
    <a className={primary ? 'project-demo-link ui-button ui-primary' : 'project-demo-link ui-button'} href={demo.url} target="_blank" rel="noopener noreferrer"
      aria-label={`${demo.label}（新标签页）`}>
      {demo.label} <LineIcon name="external" />
    </a>
  );
}
