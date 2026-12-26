"use client";

import { KeyboardEvent, ReactNode, useRef, useState } from "react";
import { listedProjects, Project } from "@/data/portfolio";
import Gallery from "@/components/Gallery";
import ProjectDiagram from "@/components/ProjectDiagram";
import Arrow from "@/components/Arrow";

const kindLabel: Record<Project["kind"], string> = {
  "Web App": "Web app",
  Game: "Game",
  Data: "Data project",
};

/** Role, method and users on one line, then the stack as plain text. */
function Info({ project }: { project: Project }) {
  const meta = [project.role, project.method, project.usedBy].filter(Boolean).join(" · ");
  return (
    <>
      {meta ? <p className="cm-meta">{meta}</p> : null}
      <p className="cm-stack"><span className="visually-hidden">Built with: </span>{project.tags.join(" / ")}</p>
    </>
  );
}

function Overview({ project }: { project: Project }) {
  return (
    <div className="overview">
      <div className="cm-intro"><Info project={project} /></div>

      {/* The problem and the solution already say what it is; the description
          only stands in when a project has neither. */}
      {project.problem ? (
        <section className="block">
          <h3>The problem</h3>
          <p>{project.problem}</p>
        </section>
      ) : (
        <p className="overview__lead">{project.description}</p>
      )}

      <section className="block">
        <h3>{project.group === "nov" ? "What I built" : project.solution ? "The solution" : "What it does"}</h3>
        {project.solution ? <p>{project.solution}</p> : null}
        {project.bullets.length ? (
          <ul className="does">{project.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>
        ) : null}
      </section>

      {project.metrics?.length ? (
        <dl className="figures">
          {project.metrics.map((metric) => (
            <div key={metric.label}><dt>{metric.label}</dt><dd>{metric.value}</dd></div>
          ))}
        </dl>
      ) : null}

      {project.diagram ? <ProjectDiagram kind={project.diagram} /> : null}

      {project.hardPart ? (
        <section className="block hard-part">
          <h3>The hard part</h3>
          <p className="hard-part__title">{project.hardPart.title}</p>
          <p>{project.hardPart.body}</p>
        </section>
      ) : null}

      {project.access ? <p className="note">{project.access}</p> : null}
    </div>
  );
}

/**
 * One case inside the case dialog. The name, role, stack and tabs stay at the
 * top and the links at the bottom; only the part in between scrolls.
 */
export default function CaseView({
  project,
  onOpen,
  onClose,
}: {
  project: Project;
  onOpen: (slug: string) => void;
  onClose: () => void;
}) {
  // A hidden project opened from an old link has no place in the list; it
  // leads to the first one (index -1 + 1).
  const index = listedProjects.findIndex(({ slug }) => slug === project.slug);
  const next = listedProjects[(index + 1) % listedProjects.length];
  // Company systems whose screens cannot be shown have no images, and no Gallery tab.
  const shots = project.screenshots?.length
    ? project.screenshots
    : [project.cover ?? project.previewUrl].filter((src): src is string => Boolean(src));

  const tabs: { name: string; content: ReactNode }[] = [{ name: "Overview", content: <Overview project={project} /> }];
  if (project.process?.length) {
    tabs.push({
      name: "Process",
      content: (
        <ol className="process">
          {project.process.map((step, stepIndex) => (
            <li key={step.phase}>
              <span className="process__no">{String(stepIndex + 1).padStart(2, "0")}</span>
              <div>
                <h3>{step.phase}</h3>
                <p>{step.did}</p>
                {step.artifact ? <p className="process__result">{step.artifact}</p> : null}
              </div>
            </li>
          ))}
        </ol>
      ),
    });
  }
  if (shots.length) {
    tabs.push({
      name: "Gallery",
      content: <Gallery title={project.title} shots={shots} captions={project.captions} fictional={project.fictionalData} />,
    });
  }

  const [active, setActive] = useState(0);
  const [compact, setCompact] = useState(false);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);

  const pick = (tab: number) => {
    setActive(tab);
    setCompact(false);
    bodyRef.current?.scrollTo(0, 0);
  };
  // Two thresholds, so the header does not flicker around a single line. Folding
  // the header makes the scrolling part taller; when the content is only a
  // little longer than the screen, that would take away the scroll that folded
  // it and the header would bounce, so it folds only when there is room to spare.
  const onScroll = () => {
    const body = bodyRef.current;
    if (!body) return;
    const room = body.scrollHeight - body.clientHeight;
    if (body.scrollTop > 48 && room > 220) setCompact(true);
    else if (body.scrollTop < 8) setCompact(false);
  };
  const move = (event: KeyboardEvent) => {
    const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    event.preventDefault();
    const target = (active + step + tabs.length) % tabs.length;
    pick(target);
    buttons.current[target]?.focus();
  };

  const live = project.gameUrl ?? (project.liveUrl !== "#" ? project.liveUrl : null);
  const source = project.repoUrl !== "#" ? project.repoUrl : null;

  return (
    <>
      <header className={compact ? "cm-head cm-head--compact" : "cm-head"}>
        <button type="button" className="cm-close" onClick={onClose}>Close <span aria-hidden="true">×</span></button>
        <p className="cm-eyebrow">{project.group === "nov" ? "Internal system" : kindLabel[project.kind]}</p>
        <h2 id="case-title">{project.title}</h2>
        {/* Folds away once the reader scrolls, leaving the name and the tabs. */}
        <div className="cm-head__more">
          <div>
            {project.subtitle ? <p className="cm-sub">{project.subtitle}</p> : null}
            <div className="cm-head__info"><Info project={project} /></div>
          </div>
        </div>

        <div className="cm-tabs" role="tablist" aria-label="Case details" onKeyDown={move}>
          {tabs.map((tab, tabIndex) => (
            <button
              key={tab.name}
              ref={(node) => { buttons.current[tabIndex] = node; }}
              type="button"
              role="tab"
              id={`case-tab-${tab.name}`}
              aria-controls={`case-panel-${tab.name}`}
              aria-selected={tabIndex === active}
              tabIndex={tabIndex === active ? 0 : -1}
              onClick={() => pick(tabIndex)}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </header>

      <div className="cm-body" ref={bodyRef} onScroll={onScroll}>
        {tabs.map((tab, tabIndex) => (
          <div
            key={tab.name}
            role="tabpanel"
            id={`case-panel-${tab.name}`}
            aria-labelledby={`case-tab-${tab.name}`}
            hidden={tabIndex !== active}
          >
            {tab.content}
          </div>
        ))}
      </div>

      <footer className="cm-foot">
        <div className="cm-foot__links">
          {live ? (
            <a className="button" href={live} target="_blank" rel="noreferrer">
              {project.gameUrl ? "Play the game" : "Visit the site"}<Arrow />
            </a>
          ) : null}
          {source ? <a className="link" href={source} target="_blank" rel="noreferrer">Source code<Arrow /></a> : null}
        </div>
        <button type="button" className="cm-next" onClick={() => onOpen(next.slug)}>
          <small>Next project</small>
          <strong>{next.title}<Arrow kind="next" /></strong>
        </button>
      </footer>
    </>
  );
}
