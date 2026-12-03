import { useState } from 'react';
import type { ProjectCover } from '../../data/types';
import { publicAsset } from '../publicAsset';

export function ProjectMedia({ cover, eager = false, size }: { cover: ProjectCover; eager?: boolean; size?: readonly [number, number] }) {
  const [failedSource, setFailedSource] = useState<string>();

  if (cover.status === 'placeholder' || failedSource === cover.src) {
    return <span className="project-media-placeholder">素材待补充</span>;
  }

  return (
    <img
      src={publicAsset(cover.src)}
      alt={cover.alt}
      width={size?.[0]}
      height={size?.[1]}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailedSource(cover.src)}
    />
  );
}
