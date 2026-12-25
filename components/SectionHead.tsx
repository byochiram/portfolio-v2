import { ReactNode } from "react";

/** Number, title and a short note (or a control) over a rule. Every section
 *  below the hero starts with one. */
export default function SectionHead({
  no,
  title,
  meta,
  children,
}: {
  no: string;
  title: string;
  meta?: string;
  children?: ReactNode;
}) {
  return (
    <header className="sec-head">
      <p className="sec-head__no">{no}</p>
      <h2>{title}</h2>
      {meta ? <p className="sec-head__meta">{meta}</p> : null}
      {children ? <div className="sec-head__meta">{children}</div> : null}
    </header>
  );
}
