import { Link } from 'react-router';
import { profile } from '../../data/profile';
import { labEntries } from '../../data/lab';
import { projects } from '../../data/projects';
import { PageMetadata } from '../components/PageMetadata';
import { ProjectMedia } from '../components/ProjectMedia';
import { publicAsset } from '../publicAsset';
import { LineIcon } from '../components/LineIcon';

export function LabPage() {
  return (
    <div className="editorial-page lab-page">
      <PageMetadata title="Lab" description="王右琳的信息可视化、AI 辅助创作与网页交互实验。" />
      <header className="editorial-head">
        <div><p className="editorial-kicker" lang="en">Lab</p><h1>创意实验</h1><p>记录作品中的方法实验，从拆解饭局匹配，到把图像、声音和指针输入用在具体体验里。</p></div>
        <Link className="ui-link" to="/index">浏览作品档案 <LineIcon name="external" /></Link>
      </header>
      {labEntries.map((entry) => (
        <article className="lab-entry" key={entry.id} id={entry.id} aria-labelledby={entry.id + '-title'}>
          <div>
            <p className="editorial-kicker">{entry.category}</p>
            <h2 id={entry.id + '-title'}>{entry.title}</h2>
            <p>{entry.description}</p>
            {entry.projectSlug && <Link className="ui-link" to={`/projects/${entry.projectSlug}`}>查看相关项目 <LineIcon name="external" /></Link>}
          </div>
          <div className="lab-media">{entry.media.map((cover) => <figure key={cover.src}>
            <ProjectMedia cover={cover} preview />
            {cover.status === 'ready' && <figcaption>{cover.alt}</figcaption>}
          </figure>)}</div>
        </article>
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
