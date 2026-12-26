"use client";

import { MouseEvent, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { otherProjects, portfolio } from "@/data/portfolio";
import { useOpenCase } from "@/components/CaseProvider";
import SectionHead from "@/components/SectionHead";
import Arrow from "@/components/Arrow";


/** The other projects as an index: one row each, opening its case. On a
 *  laptop the screenshot follows the pointer; on a phone it sits in the row.
 *  A short, chosen list (see `otherProjects`), so it needs no filters.
 *  A game row also has a Play link; the rest of the row still opens the case.
 *  Every project listed here has a preview; only company systems go without. */
export default function ProjectList() {
  const open = useOpenCase();
  const [hovered, setHovered] = useState<string | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  const shown = otherProjects;

  // The pointer stays put while the page scrolls under it, so hide the preview.
  useEffect(() => {
    if (!hovered) return;
    const hide = () => setHovered(null);
    window.addEventListener("scroll", hide, { passive: true, once: true });
    return () => window.removeEventListener("scroll", hide);
  }, [hovered]);

  // Moved straight on the element, so following the pointer re-renders nothing.
  const follow = (event: MouseEvent) => {
    preview.current?.style.setProperty("transform", `translate3d(${event.clientX + 28}px, ${event.clientY - 110}px, 0)`);
  };

  return (
    <>
      <SectionHead no="02" title="Other projects">
        <a className="sec-head__link" href={portfolio.social.github} target="_blank" rel="noreferrer">
          More on GitHub<Arrow />
        </a>
      </SectionHead>

      <ol className="index" onMouseMove={follow} onMouseLeave={() => setHovered(null)}>
        {shown.map((project, index) => (
          <li className="index__row" key={project.slug} onMouseEnter={() => setHovered(project.slug)}>
            <span className="index__no">{String(index + 1).padStart(2, "0")}</span>
            <span className="index__thumb">
              <Image src={(project.cover ?? project.previewUrl)!} alt="" width={320} height={200} sizes="96px" />
            </span>
            <h3 className="index__title">
              {/* Stretches over the whole row. */}
              <button type="button" className="index__open" onClick={() => open(project.slug)} aria-label={`${project.title}, read the case`}>
                {project.title}
              </button>
            </h3>
            <span className="index__kind">{project.context}</span>
            <span className="index__stack">{project.tags.slice(0, 3).join(", ")}</span>
            <span className="index__end">
              {project.gameUrl ? (
                <a className="index__play" href={project.gameUrl} target="_blank" rel="noreferrer" aria-label={`Play ${project.title} in a new tab`}>
                  Play<Arrow />
                </a>
              ) : null}
              <Arrow kind="next" />
            </span>
          </li>
        ))}
      </ol>

      <div className={hovered ? "index__preview index__preview--on" : "index__preview"} ref={preview} aria-hidden="true">
        {shown.map((project) => (
          <Image
            key={project.slug}
            className={hovered === project.slug ? "is-on" : undefined}
            src={(project.cover ?? project.previewUrl)!}
            alt=""
            width={640}
            height={400}
            sizes="360px"
          />
        ))}
      </div>
    </>
  );
}
