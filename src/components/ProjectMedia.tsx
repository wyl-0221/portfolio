import { useState } from 'react';
import previewPaths from '../../data/project-previews.json';
import type { ProjectCover } from '../../data/types';
import { publicAsset } from '../publicAsset';

const previews: Readonly<Record<string, string>> = previewPaths;

export function projectPreviewSource(src: string) {
  return publicAsset(previews[src] ?? src);
}

export function ProjectMedia({ cover, eager = false, preview = false, size }: {
  cover: ProjectCover;
  eager?: boolean;
  preview?: boolean;
  size?: readonly [number, number];
}) {
  const [failure, setFailure] = useState<{ first: string; count: number }>();
  const compressed = previews[cover.src];
  const first = preview && compressed ? compressed : cover.src;
  const fallback = first === cover.src ? compressed : cover.src;
  const attempts = failure?.first === first ? failure.count : 0;
  const source = attempts === 0 ? first : attempts === 1 ? fallback : undefined;

  if (cover.status === 'placeholder') {
    return <span className="project-media-placeholder">素材待补充</span>;
  }
  if (!source) {
    return <span className="project-media-placeholder">图片暂未加载</span>;
  }

  return (
    <img
      src={publicAsset(source)}
      alt={cover.alt}
      width={size?.[0]}
      height={size?.[1]}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      onError={() => setFailure({ first, count: attempts + 1 })}
    />
  );
}
