"use client";

import { KeyboardEvent, MouseEvent, useRef, useState } from "react";
import Image from "next/image";

type GalleryProps = { title: string; shots: string[]; captions?: string[]; fictional?: boolean };

/**
 * Numbered thumbnails; a click opens the full screen. Captions are not printed
 * under each thumbnail: they show in the viewer and serve as alt text.
 */
export default function Gallery({ title, shots, captions, fictional }: GalleryProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [current, setCurrent] = useState<number | null>(null);

  const open = (index: number) => {
    setCurrent(index);
    dialogRef.current?.showModal();
  };
  const step = (delta: number) =>
    setCurrent((index) => (index === null ? index : (index + delta + shots.length) % shots.length));

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") step(1);
    if (event.key === "ArrowLeft") step(-1);
  };
  const onBackdrop = (event: MouseEvent) => {
    if (event.target === dialogRef.current) dialogRef.current?.close();
  };
  const alt = (index: number) => captions?.[index] ?? `${title}, screen ${index + 1}`;

  return (
    <>
      {/* Company screens: said once above the thumbnails, and again on every enlarged screen. */}
      {fictional ? (
        <p className="gallery__note">Shown with permission. Names, customers and job orders are fictional.</p>
      ) : null}
      <ul className={shots.length === 1 ? "gallery gallery--single" : "gallery"}>
        {shots.map((shot, index) => (
          <li key={shot}>
            <button type="button" onClick={() => open(index)} aria-label={`Enlarge: ${alt(index)}`}>
              <Image
                src={shot}
                alt={alt(index)}
                width={1280}
                height={800}
                sizes={shots.length === 1 ? "(max-width: 960px) 90vw, 840px" : "(max-width: 600px) 90vw, (max-width: 960px) 45vw, 280px"}
              />
              <span className="gallery__no" aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogRef}
        className="viewer"
        aria-label={`Screens of ${title}`}
        onClose={() => setCurrent(null)}
        onKeyDown={onKeyDown}
        onClick={onBackdrop}
      >
        {current !== null ? (
          <>
            <div className="viewer__bar">
              <span>
                {/* Captions are only the images' alt text, so every gallery reads alike. */}
                <b>{current + 1} / {shots.length}</b>
                {fictional ? <em className="viewer__tag">Fictional data</em> : null}
              </span>
              {shots.length > 1 ? (
                <>
                  <button type="button" onClick={() => step(-1)}>Previous</button>
                  <button type="button" onClick={() => step(1)}>Next</button>
                </>
              ) : null}
              <button type="button" onClick={() => dialogRef.current?.close()}>Close</button>
            </div>
            <Image
              key={shots[current]}
              src={shots[current]}
              alt={alt(current)}
              width={1600}
              height={900}
              sizes="94vw"
              loading="eager"
            />
          </>
        ) : null}
      </dialog>
    </>
  );
}
