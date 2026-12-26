import Image, { getImageProps } from "next/image";
import { portfolio, workProjects } from "@/data/portfolio";
import { CaseProvider, OpenCaseButton } from "@/components/CaseProvider";
import ProjectList from "@/components/ProjectList";
import SiteFooter from "@/components/SiteFooter";
import SiteHeader from "@/components/SiteHeader";
import Arrow from "@/components/Arrow";
import SectionHead from "@/components/SectionHead";

// Hero photo: a wide crop for laptops, a tall one for phones.
const { props: { srcSet: heroWide } } = getImageProps({
  ...portfolio.heroPhoto.wide,
  alt: "",
  sizes: "48vw",
  quality: 90,
  priority: true,
});
const { props: heroTall } = getImageProps({
  ...portfolio.heroPhoto.tall,
  alt: portfolio.heroPhoto.alt,
  sizes: "100vw",
  quality: 90,
  priority: true,
});

export default function Home() {
  return (
    <CaseProvider>
      <SiteHeader />
      <main>
        {/* The photo fills the hero under a deep green overlay that is dense
            where the name sits and thins out over Rosidah. Laptops get a wide
            crop and phones a tall one (art direction with <picture>). */}
        <section id="home" className="hero">
          <div className="hero__photo">
            <picture>
              <source media="(min-width: 761px)" srcSet={heroWide} sizes="48vw" />
              {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
              <img {...heroTall} />
            </picture>
          </div>
          <div className="hero__text">
            <p className="hero__role">{portfolio.role}</p>
            <h1>
              {portfolio.name.split(" ").map((part) => (
                <span key={part}>{part}</span>
              ))}
            </h1>
          </div>
          {/* A hairline across the whole hero, running in front of the photo,
              so the green and the photo read as one surface. */}
          <div className="hero__bar">
            <p className="hero__links">
              <a className="link" href="#work">See the work <span aria-hidden="true">↓</span></a>
              <a className="link" href={portfolio.cv} target="_blank" rel="noreferrer">CV<Arrow /></a>
            </p>
            <p className="hero__year">Portfolio — 2026</p>
          </div>
        </section>

        <section id="work" className="section">
          <div className="shell">
            <SectionHead no="01" title="Selected work" meta="At NOV XL Systems, 2026" />

            <div className="features">
              {workProjects.map((project, index) => (
                <article className="feature" key={project.slug}>
                  <div className="feature__text">
                    <div className="feature__intro">
                      <p className="feature__label">
                        {String(index + 1).padStart(2, "0")} — {project.feature?.label}
                      </p>
                      <h3>
                        {/* The button stretches over the whole panel. */}
                        <OpenCaseButton slug={project.slug} className="feature__open" label={`${project.title}, read the case`}>
                          {project.title}
                        </OpenCaseButton>
                      </h3>
                      <p className="feature__headline">{project.feature?.headline}</p>
                    </div>
                    <div className="feature__side">
                      <div className="feature__facts">
                        {project.metrics?.[0] ? (
                          <dl className="feature__figure">
                            <dt>{project.metrics[0].label}</dt>
                            <dd>{project.metrics[0].value}</dd>
                          </dl>
                        ) : null}
                        <ul className="feature__scope" aria-label="What the work covered">
                          {project.feature?.scope.map((item) => <li key={item}>{item}</li>)}
                        </ul>
                      </div>
                      <p className="feature__cta" aria-hidden="true">Read the case <Arrow kind="next" /></p>
                    </div>
                  </div>
                  {project.cover ?? project.previewUrl ? (
                    <div className="feature__shot">
                      <Image
                        src={(project.cover ?? project.previewUrl)!}
                        alt=""
                        width={1600}
                        height={1000}
                        sizes="(max-width: 860px) 92vw, 520px"
                      />
                      {project.feature?.phone ? (
                        <Image className="feature__phone" {...project.feature.phone} alt="" sizes="(max-width: 860px) 30vw, 120px" />
                      ) : null}
                    </div>
                  ) : null}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="projects" className="section section--flush">
          <div className="shell">
            <ProjectList />
          </div>
        </section>

        <section id="skills" className="section">
          <div className="shell">
            <SectionHead no="03" title="Skills" />
            {/* One row per group, like Background. Tools show their mark; groups of
                practices (testing, data, analysis) are plain text, so no row has gaps. */}
            <ul className="rows toolkit">
              {portfolio.skills.map((group) => {
                const marked = group.items.every((item) => item.logo);
                return (
                  <li className="rows__item toolkit__row" key={group.name}>
                    <span className="rows__label">{group.name}</span>
                    <ul className={marked ? "toolkit__items toolkit__items--marked" : "toolkit__items"}>
                      {group.items.map((item) => (
                        <li key={item.name}>
                          {marked && item.logo ? <img src={item.logo} alt="" width={18} height={18} loading="lazy" /> : null}
                          {item.name}
                        </li>
                      ))}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        <section id="education" className="section section--flush">
          <div className="shell">
            <SectionHead no="04" title="Background" />
            <ul className="rows">
              <li className="rows__item">
                <span className="rows__label">Education</span>
                <strong className="rows__title">{portfolio.education.title}</strong>
                <span className="rows__meta">
                  {/* The GPA wears the hero's hi-vis lime, like the tape on the uniform. */}
                  <mark className="hivis">GPA {portfolio.education.gpa}</mark> / 4.00 · {portfolio.education.period}
                </span>
              </li>
              {portfolio.awards.map((award, index) => (
                <li className={index === 0 ? "rows__item" : "rows__item rows__item--more"} key={award.title}>
                  {/* The label once, for the group, as in Skills. */}
                  <span className="rows__label">{index === 0 ? "Certificates" : ""}</span>
                  <a className="rows__title" href={award.image} target="_blank" rel="noreferrer">
                    {award.title}<Arrow />
                  </a>
                  <span className="rows__meta">{award.issuer}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </CaseProvider>
  );
}
