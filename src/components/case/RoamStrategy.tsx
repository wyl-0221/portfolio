import { opportunityMap, platformRoles, priorities, sharedProjectObjects } from '../../../data/roam-editorial';
import '../../styles/roam-strategy.css';

export function RoamStrategy() {
  return (
    <div className="roam-strategy" id="decisions">
      <section className="strategy-architecture">
        <h3>双端共用一个旅行项目</h3>
        <ul className="strategy-platforms" aria-label="平台分工">
          {platformRoles.map(({ name, title, tasks }) => (
            <li key={name}>
              <h4><span lang="en">{name}</span>{title}</h4>
              <ul role="list">{tasks.map((task) => <li key={task}>{task}</li>)}</ul>
            </li>
          ))}
        </ul>
        <div className="strategy-core">共享旅行项目</div>
        <ul className="strategy-objects" aria-label="共用的项目信息">
          {sharedProjectObjects.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </section>

      <section className="strategy-mapping">
        <h3>从问题到产品机制</h3>
        <table aria-label="问题、设计机会与产品机制的对应关系">
          <thead><tr><th scope="col">场景问题</th><th scope="col">设计机会</th><th scope="col">产品机制</th></tr></thead>
          <tbody>
            {opportunityMap.map(({ issue, opportunity, mechanism }) => (
              <tr key={issue}>
                <th scope="row">{issue}</th>
                <td>{opportunity}</td>
                <td><strong>{mechanism}</strong></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="strategy-priorities">
        <h3>设计阶段的需求优先级</h3>
        <ol role="list">
          {priorities.map(({ level, title, stage, tasks }) => (
            <li key={level}>
              <span className="strategy-level">{level}</span>
              <h4>{title}{stage && <small>{stage}</small>}</h4>
              {level === 'P0'
                ? <ol className="strategy-tasks" role="list">{tasks.map((task) => <li key={task}>{task}</li>)}</ol>
                : <ul className="strategy-tasks" role="list">{tasks.map((task) => <li key={task}>{task}</li>)}</ul>}
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
