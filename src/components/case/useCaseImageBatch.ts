import { useLayoutEffect, useState } from 'react';
import type { RefObject } from 'react';
import type { ProjectCover } from '../../../data/types';
import { projectPreviewSource } from '../ProjectMedia';

const noExtraPlates: readonly ProjectCover[] = [];

// Request the case's compressed plates immediately, then reveal the first set together.
export function useCaseImageBatch(documentRef: RefObject<HTMLElement | null>, extraPlates: readonly ProjectCover[] = noExtraPlates) {
  const [ready, setReady] = useState(false);

  useLayoutEffect(() => {
    const root = documentRef.current;
    if (!root) return;
    let closed = false;
    let generation = 0;
    let finished = false;
    const posters = [...root.querySelectorAll<HTMLVideoElement>('figure.case-film video[poster]')].map(({ poster }) => poster);
    const extra = [...new Set([...posters, ...extraPlates.filter(({ status }) => status === 'ready').map(({ src }) => projectPreviewSource(src))])];
    const warm = Promise.allSettled(extra.map((path) => {
      const image = new Image();
      image.src = path;
      return image.decode();
    }));

    function inspect() {
      if (finished) return;
      const version = ++generation;
      const images = [...root!.querySelectorAll<HTMLImageElement>('figure.case-image img')];
      images.forEach((image) => { if (image.loading !== 'eager') image.loading = 'eager'; });
      // An error can still switch to the original or replace the image with a fallback label.
      if (images.some((image) => !image.complete || !image.naturalWidth)) return;
      void Promise.all([warm, Promise.allSettled(images.map((image) => image.decode()))]).then(() => {
        if (!closed && version === generation) {
          finished = true;
          observer.disconnect();
          setReady(true);
        }
      });
    }

    const observer = new MutationObserver(inspect);
    observer.observe(root, { subtree: true, childList: true, attributes: true, attributeFilter: ['src'] });
    root.addEventListener('load', inspect, true);
    root.addEventListener('error', inspect, true);
    inspect();
    return () => {
      closed = true;
      observer.disconnect();
      root.removeEventListener('load', inspect, true);
      root.removeEventListener('error', inspect, true);
    };
  }, [documentRef, extraPlates]);

  return ready;
}
