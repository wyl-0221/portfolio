import { Link, useLocation, useSearchParams } from 'react-router';
import { exhibits } from '../../data/explorer';
import { projects } from '../../data/projects';
import { ProjectMedia } from '../components/ProjectMedia';
import { ProjectDemoLink } from '../components/ProjectDemoLink';
import { PageMetadata } from '../components/PageMetadata';
import { LineIcon } from '../components/LineIcon';

const categories = [...new Set(projects.map(({ category }) => category))];
const numbers = new Map(exhibits.map(({ slug, number }) => [slug, number]));

export function IndexPage() {
  const [params, setParams] = useSearchParams();
  const { search } = useLocation();
  const category = categories.find((value) => value === params.get('category'));
  const visible = category ? projects.filter((project) => project.category === category) : projects;

  return (
    <div className="editorial-page index-page">
      <PageMetadata title="作品档案" description="浏览王右琳的项目封面、案例和设计过程，支持按项目类型筛选。" />
      <header className="editorial-head">
        <div><p className="editorial-kicker" lang="en">Contact Sheet</p><h1>作品档案</h1></div>
        <Link className="ui-link" to="/">回到空间探索 <LineIcon name="external" /></Link>
      </header>
      <div className="index-toolbar">
        <div className="index-filters" role="group" aria-label="按项目分类筛选">
          <button className="ui-button" type="button" aria-pressed={!category} onClick={() => setParams({})}>全部</button>
          {categories.map((value) => <button className="ui-button" key={value} type="button" aria-pressed={category === value}
            onClick={() => setParams({ category: value })}>{value}</button>)}
        </div>
        <output className="editorial-kicker" aria-live="polite">{visible.length} 项作品</output>
      </div>
      <ul className="index-grid">
        {visible.map((project) => (
          <li key={project.slug}>
            <Link className="index-project" to={{ pathname: `/projects/${project.slug}`, search }}>
              <div className="index-image">
                {project.cover.status === 'ready' && <ProjectMedia cover={project.cover} />}
              </div>
              <div className="index-caption">
                <span className="editorial-kicker ui-project-number" aria-hidden="true">{numbers.get(project.slug)}</span>
                <div><h2>{project.title}</h2><span>{project.category}</span></div>
                <LineIcon name="external" />
              </div>
            </Link>
              {project.demo && <div className="index-demo"><ProjectDemoLink demo={project.demo} /></div>}
          </li>
        ))}
      </ul>
    </div>
  );
}
