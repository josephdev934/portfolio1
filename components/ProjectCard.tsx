import type { ReactNode } from "react";
import type { Project } from "@/data/projects";

interface ListProps {
  title: string;
  items?: string[];
}

function List({ title, items }: ListProps) {
  if (!items) return null;
  return (
    <>
      <h4>{title}</h4>
      <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>
    </>
  );
}

interface TextProps {
  title: string;
  children?: ReactNode;
}

function Text({ title, children }: TextProps) {
  if (!children) return null;
  return (
    <>
      <h4>{title}</h4>
      <p>{children}</p>
    </>
  );
}

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project: p }: ProjectCardProps) {
  return (
    <div className="card">
      <h3>{p.name}</h3>
      <p>{p.description}</p>
      {p.stack.length > 0 && (
        <ul className="tags">{p.stack.map((t) => <li key={t}>{t}</li>)}</ul>
      )}
      {p.features && (
        <details>
          <summary>Project details</summary>
          <Text title="Problem">{p.problem}</Text>
          <Text title="Solution">{p.solution}</Text>
          <Text title="Impact">{p.impact}</Text>
          <List title="Features" items={p.features} />
          <List title="Challenges" items={p.challenges} />
          <List title="Lessons" items={p.lessons} />
          {p.architecture && <h4>Architecture</h4>}
          {p.architecture?.map(([layer, summary, detail]) => (
            <p key={layer}><b>{layer}: {summary}.</b> {detail}</p>
          ))}
        </details>
      )}
      <div className="links">
        <a className="go" href={p.live} target="_blank" rel="noopener noreferrer">Live site →</a>
        {p.code && <a className="go" href={p.code} target="_blank" rel="noopener noreferrer">Code →</a>}
      </div>
    </div>
  );
}
