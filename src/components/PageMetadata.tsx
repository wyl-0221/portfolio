import { useEffect } from 'react';

const siteTitle = 'Spatial Design Archive';
const siteDescription = '王右琳的交互设计与 UI/UX 实习作品集，收录产品设计、网页交互、创意编程与数字媒体实践。';

export function PageMetadata({ title, description = siteDescription }: { title?: string; description?: string }) {
  useEffect(() => {
    document.title = title ? `${title} · ${siteTitle}` : siteTitle;
    document.querySelector('meta[name=description]')?.setAttribute('content', description);
  }, [title, description]);
  return null;
}
