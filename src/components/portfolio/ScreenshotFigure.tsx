'use client';

import Image from 'next/image';
import { useId, useRef, useState, type MouseEvent } from 'react';
import type { ProjectScreenshot } from '@/lib/project-images';

export default function ScreenshotFigure({ screenshot, cover = false }: { screenshot: ProjectScreenshot; cover?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const { src, alt, caption, width, height } = screenshot;

  function openScreenshot(event: MouseEvent<HTMLAnchorElement>) {
    if (!dialog.current?.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    dialog.current.showModal();
    setIsOpen(true);
  }

  return (
    <figure className={cover ? 'case-cover' : 'screenshot-figure'} data-portrait={width < height || undefined}>
      <a href={src} className="screenshot-link" aria-label={`Enlarge ${caption}`} onClick={openScreenshot}>
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={cover ? '(max-width: 48rem) 90vw, 65rem' : '(max-width: 37rem) 90vw, 22rem'}
          loading={cover ? 'eager' : 'lazy'}
        />
      </a>
      <dialog ref={dialog} className="screenshot-dialog" aria-labelledby={titleId} onClose={() => setIsOpen(false)}>
        <div className="screenshot-dialog-bar">
          <h2 id={titleId}>{caption}</h2>
          <form method="dialog">
            <button className="outline-button" type="submit">Close</button>
          </form>
        </div>
        {isOpen && <Image src={src} alt={alt} width={width} height={height} unoptimized />}
        <a className="text-link" href={src} target="_blank" rel="noreferrer">Open full-size image</a>
      </dialog>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}
