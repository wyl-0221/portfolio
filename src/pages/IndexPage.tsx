import { useLayoutEffect, useRef } from 'react';
import type { CSSProperties } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router';
import { archiveEdition } from '../../data/explorer';
import { archiveEntries, archiveGroups, readArchiveGroup } from '../../data/contact-sheet';
import type { ArchiveGroup } from '../../data/contact-sheet';
import { ContactSheetEntry } from '../components/index/ContactSheetEntry';
import { useContactSheetMotion } from '../components/index/useContactSheetMotion';
import { PageMetadata } from '../components/PageMetadata';
import { LineIcon } from '../components/LineIcon';
import '../styles/contact-sheet.css';

type View = 'grid' | 'list';
const groups = Object.keys(archiveGroups) as ArchiveGroup[];
const filters = [{ zh: '全部作品', en: 'All Works', group: undefined },
  ...groups.map((group) => ({ ...archiveGroups[group], group }))];
const views: readonly { id: View; label: string; icon: 'grid' | 'index' }[] = [
  { id: 'grid', label: '网格', icon: 'grid' },
  { id: 'list', label: '列表', icon: 'index' },
];

function entriesFor(group?: ArchiveGroup) {
  return group ? archiveEntries.filter((entry) => entry.group === group) : archiveEntries;
}

export function IndexPage() {
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const group = readArchiveGroup(params.get('category'));
  const view: View = params.get('view') === 'list' ? 'list' : 'grid';
  const visible = entriesFor(group);
  const { list, capture } = useContactSheetMotion((group ?? 'all') + ':' + view);
  const filtersBar = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const bar = filtersBar.current;
    const active = bar?.querySelector('button[aria-pressed=true]');
    if (!bar || !active) return;
    const rail = bar.getBoundingClientRect();
    const tab = active.getBoundingClientRect();
    if (tab.right > rail.right) bar.scrollLeft += tab.right - rail.right;
    else if (tab.left < rail.left) bar.scrollLeft -= rail.left - tab.left;
  }, [group]);

  function update(nextGroup: ArchiveGroup | undefined, nextView: View) {
    if (group === nextGroup && view === nextView) return;
    capture(new Set(entriesFor(nextGroup).map(({ project }) => project.slug)));
    const next = new URLSearchParams(params);
    if (nextGroup) next.set('category', nextGroup);
    else next.delete('category');
    if (nextView === 'list') next.set('view', nextView);
    else next.delete('view');
    setParams(next, { preventScrollReset: true });
  }

  return (
    <div className="index-page">
      <PageMetadata title="作品档案" description="按设计领域浏览王右琳的作品，支持网格和列表视图，并直达完整案例。" />
      <header className="archive-mast">
        <div className="archive-folio">
          <p className="editorial-kicker" lang="en">Contact Sheet <span>{archiveEdition.number} / {archiveEdition.year}</span></p>
          <Link className="ui-link archive-return" to="/"><LineIcon name="previous" /> 回到空间探索</Link>
        </div>
        <div className="archive-mast-body">
          <h1 className="archive-title"><span lang="en">The <i>Archive.</i></span><span className="visually-hidden"> 作品档案</span></h1>
          <div className="archive-intro-copy">
            <p className="archive-chinese" aria-hidden="true">作品档案</p>
            <p>产品体验、数字叙事、品牌视觉与创意实验的项目选集。</p>
          </div>
          <div className="archive-total"><strong>{String(archiveEntries.length).padStart(2, '0')}</strong><span>收录作品</span></div>
        </div>
      </header>
      <div className="archive-toolbar">
        <div className="archive-filters" ref={filtersBar} role="group" aria-label="按设计领域筛选">
          {filters.map(({ zh, en, group: filter }) => (
            <button key={en} className="ui-button archive-filter" type="button" aria-pressed={filter === group}
              aria-controls="archive-results" onClick={() => update(filter, view)}>
              <span lang="en">{en}</span>
              <span className="archive-filter-zh">{zh}<span className="archive-filter-count">{entriesFor(filter).length}</span></span>
            </button>
          ))}
        </div>
        <div className="archive-views" role="group" aria-label="浏览视图">
          {views.map(({ id, label, icon }) => <button key={id} type="button"
            className="ui-button archive-view" aria-pressed={id === view}
            aria-controls="archive-results" onClick={() => update(group, id)}>
            <LineIcon name={icon} />{label}
          </button>)}
        </div>
      </div>
      <section id="archive-results" aria-label="项目结果">
        <p className="visually-hidden" role="status">{visible.length} 项作品</p>
        {view === 'list' && visible.length > 0 && <div className="archive-list-head" aria-hidden="true">
          <span>编号</span><span>图版</span><span>项目</span><span>设计领域</span><span>成果形式</span>
        </div>}
        <ul className="archive-entries" ref={list} data-view={view} data-filtered={!!group}
          style={{ '--filtered-span': visible.length <= 2 ? 6 : 4 } as CSSProperties}>
          {visible.map((entry, index) => <ContactSheetEntry key={entry.project.slug} entry={entry} search={search} eager={index < 2} />)}
        </ul>
        {visible.length === 0 && <div className="archive-empty">
          <p>这个领域暂时没有收录作品。</p><button type="button" className="ui-button" onClick={() => update(undefined, view)}>查看全部作品</button>
        </div>}
      </section>
    </div>
  );
}
