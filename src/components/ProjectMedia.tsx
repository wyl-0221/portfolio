import { useState } from 'react';
import type { ProjectCover } from '../../data/types';
import { publicAsset } from '../publicAsset';

export function ProjectMedia({ cover, eager = false }: { cover: ProjectCover; eager?: boolean }) {
  const [failedSource, setFailedSource] = useState<string>();

  if (cover.status === 'placeholder' || failedSource === cover.src) {
    return <span className="project-media-placeholder">素材待补充</span>;
  }

  return (
    <img
      src={publicAsset(cover.src)}
      alt={cover.alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailedSource(cover.src)}
    />
  );
}
