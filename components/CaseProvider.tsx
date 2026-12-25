"use client";

import {
  createContext,
  CSSProperties,
  MouseEvent,
  ReactNode,
  SyntheticEvent,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { findProject } from "@/data/portfolio";
import CaseView from "@/components/CaseView";

type OpenCase = (slug: string) => void;

const CaseContext = createContext<OpenCase>(() => {});

// A case is reachable at /#case-<slug>, so a link to one can be shared.
const PREFIX = "#case-";
const slugFromHash = () =>
  window.location.hash.startsWith(PREFIX) ? window.location.hash.slice(PREFIX.length) : null;

/** Holds the one case dialog for the page. Every "Read the case" opens it. */
export function CaseProvider({ children }: { children: ReactNode }) {
  const [slug, setSlug] = useState<string | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  // True when opening the case added a history entry that closing should undo.
  const pushed = useRef(false);

  const open = useCallback<OpenCase>((next) => {
    if (!findProject(next)) return;
    const url = `${window.location.pathname}${window.location.search}${PREFIX}${next}`;
    if (slugFromHash()) {
      window.history.replaceState(null, "", url);
    } else {
      window.history.pushState(null, "", url);
      pushed.current = true;
    }
    setSlug(next);
  }, []);

  // A shared link opens its case, and Back closes it.
  useEffect(() => {
    const sync = () => setSlug(slugFromHash());
    sync();
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (slug && findProject(slug)) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [slug]);

  // The gallery has a dialog of its own in here, so check whose event it is.
  const onClose = (event: SyntheticEvent) => {
    if (event.target !== dialogRef.current) return;
    if (!slugFromHash()) return; // already closed by Back
    if (pushed.current) {
      pushed.current = false;
      window.history.back();
    } else {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
      setSlug(null);
    }
  };
  const onBackdrop = (event: MouseEvent) => {
    if (event.target === dialogRef.current) dialogRef.current?.close();
  };

  const project = slug ? findProject(slug) : undefined;

  return (
    <CaseContext.Provider value={open}>
      {children}
      <dialog
        ref={dialogRef}
        className="modal"
        aria-labelledby="case-title"
        onClose={onClose}
        onClick={onBackdrop}
      >
        {project ? (
          <CaseView key={project.slug} project={project} onOpen={open} onClose={() => dialogRef.current?.close()} />
        ) : null}
      </dialog>
    </CaseContext.Provider>
  );
}

export const useOpenCase = () => useContext(CaseContext);

/** A button that opens a case. Usable from server components. */
export function OpenCaseButton({
  slug,
  className,
  label,
  style,
  children,
}: {
  slug: string;
  className?: string;
  label?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  const open = useOpenCase();
  return (
    <button type="button" className={className} aria-label={label} style={style} onClick={() => open(slug)}>
      {children}
    </button>
  );
}
