import { Link } from 'react-router';
import { profile } from '../../data/profile';
import { labGroups } from '../../data/lab';
import { projects } from '../../data/projects';
import { PageMetadata } from '../components/PageMetadata';
import { ProjectMedia, projectPreviewSource } from '../components/ProjectMedia';
import { publicAsset } from '../publicAsset';
import { LineIcon } from '../components/LineIcon';

export function LabPage() {
  return (
    <div className="editorial-page lab-page">
      <PageMetadata title="Lab" description="王右琳的文生图、图生视频与 Codex 开发记录，收录过程图、方案迭代和最终作品。" />
      <header className="editorial-head">
        <div><p className="editorial-kicker" lang="en">Lab</p><h1>AI 创作与开发</h1><p>从生成品牌图像和信息图，到动画制作与网页开发。每个项目记录制作过程、图版证据与设计取舍。</p></div>
        <Link className="ui-link" to="/index">浏览作品档案 <LineIcon name="external" /></Link>
      </header>
      <nav className="lab-contents" aria-label="Lab 章节">
        {labGroups.map(({ id, title }) => <a className="ui-link" key={id} href={'#' + id}>{title}</a>)}
      </nav>
      {labGroups.map((group) => (
        <section className="lab-group" key={group.id} id={group.id} aria-labelledby={group.id + '-title'}>
          <header>
            <h2 id={group.id + '-title'}>{group.title}</h2>
            <p>{group.description}</p>
          </header>
          {group.entries.map((entry) => {
            const project = projects.find(({ slug }) => slug === entry.projectSlug);
            return <article className="lab-entry" key={entry.id} id={entry.id} aria-labelledby={entry.id + '-title'}>
              <div>
                <h3 id={entry.id + '-title'}>{entry.title}</h3>
                <p>{entry.description}</p>
                <h4>制作过程</h4>
                <ol>{entry.process.map(({ title, text }) => <li key={title}><strong>{title}</strong><p>{text}</p></li>)}</ol>
                <h4>迭代与对照</h4>
                <p>{entry.revision}</p>
                {project && <Link className="ui-link" to={`/projects/${project.slug}`}>查看完整案例 <LineIcon name="next" /></Link>}
              </div>
              <div className="lab-media" data-single={entry.media.length === 1 || undefined}>
                {entry.media.map((cover) => <figure key={cover.src}>
                  <ProjectMedia cover={cover} preview />
                  {cover.status === 'ready' && <figcaption>{cover.alt}</figcaption>}
                </figure>)}
                {entry.showFilm && project?.video && <figure className="lab-film">
                  <video controls playsInline preload="none" src={publicAsset(project.video.src)}
                    poster={projectPreviewSource(project.cover.src)} aria-label={project.video.caption} />
                  <figcaption>{project.video.caption}</figcaption>
                </figure>}
              </div>
            </article>;
          })}
        </section>
      ))}
    </div>
  );
}

export function AboutPage() {
  const { education, contact, resumeUrl } = profile;
  return (
    <div className="editorial-page about-page">
      <PageMetadata title="About" description={profile.biography} />
      <header className="editorial-head">
        <div><p className="editorial-kicker" lang="en">About</p><h1>{profile.name}</h1><p>{profile.headline}</p></div>
      </header>
      <div className="about-content">
        <section aria-labelledby="profile-heading">
          <h2 id="profile-heading">关于我</h2>
          <p>{profile.biography}</p>
          <p>{education.school} · {education.program} · {education.graduation}</p>
          <p>{profile.interests}</p>
        </section>
        <section aria-labelledby="capabilities-heading">
          <h2 id="capabilities-heading">设计能力</h2>
          <dl className="about-capabilities">{profile.capabilities.map(({ title, body, projects: examples }) => <div key={title}>
            <dt>{title}</dt>
            <dd>{body}
              <div className="about-projects">{examples.map((slug) => {
                const project = projects.find((item) => item.slug === slug);
                return project && <Link className="ui-link" key={slug} to={`/projects/${slug}`}>{project.title}</Link>;
              })}</div>
            </dd>
          </div>)}</dl>
        </section>
        <section aria-labelledby="awards-heading">
          <h2 id="awards-heading">获奖经历</h2>
          <ul>{profile.awards.map((award) => <li key={award}>{award}</li>)}</ul>
        </section>
        <section aria-labelledby="contact">
          <h2 id="contact" tabIndex={-1}>联系方式</h2>
          <ul className="contact-links">
            <li>手机 <a href={contact.phone.href}>{contact.phone.label}</a></li>
            <li>邮箱 <a href={contact.email.href}>{contact.email.label}</a></li>
            {resumeUrl && <li><a href={publicAsset(resumeUrl)} download>下载简历（PDF）</a></li>}
          </ul>
        </section>
      </div>
    </div>
  );
}
