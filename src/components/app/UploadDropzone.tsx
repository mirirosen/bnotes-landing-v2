"use client";

import { useRef, useState } from "react";

const ACCEPT = ".m4a,.mp3,.wav,.mp4,.mov,audio/*,video/*";

/**
 * Drop target for an existing recording. Deliberately does no uploading yet —
 * it selects the file and shows what will happen. Wiring it means POSTing to
 * the transcription endpoint and polling for the finished summary; the seam is
 * `onFileChosen` below, so nothing about this component's UX has to change.
 */
export function UploadDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [file, setFile] = useState<File | null>(null);

  function onFileChosen(chosen: File | undefined) {
    if (chosen) setFile(chosen);
  }

  return (
    <div>
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          onFileChosen(event.dataTransfer.files[0]);
        }}
        className={`rounded-2xl border-2 border-dashed p-8 text-center transition-colors sm:p-12 ${
          dragging
            ? "border-accent bg-accent/5"
            : "border-rule bg-interface hover:border-accent/40"
        }`}
      >
        <svg
          width="40"
          height="40"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden
          className="mx-auto text-accent"
        >
          <path
            d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M4 15v2.5A2.5 2.5 0 0 0 6.5 20h11a2.5 2.5 0 0 0 2.5-2.5V15"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        <p className="font-display mt-4 text-xl font-bold text-ink">
          {file ? file.name : "גררי לכאן את ההקלטה"}
        </p>
        <p className="mt-2 text-sm text-ink-soft">
          {file
            ? `${(file.size / (1024 * 1024)).toFixed(1)} MB · מוכן לעיבוד`
            : "או בחרי קובץ מהמחשב"}
        </p>

        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="mt-5 inline-flex min-h-11 items-center justify-center rounded-xl border border-rule bg-paper px-5 text-sm font-semibold text-ink transition-colors hover:border-accent/50 hover:text-accent"
        >
          {file ? "בחירת קובץ אחר" : "בחירת קובץ"}
        </button>

        <input
          ref={inputRef}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          onChange={(event) => onFileChosen(event.target.files?.[0])}
        />
      </div>

      {file ? (
        <button
          type="button"
          className="btn-shine mt-5 inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-[#9dc2d6]/25 bg-gradient-to-b from-[#2e618e] to-[#1e4266] px-6 py-2.5 text-base font-semibold text-interface shadow-[0_6px_22px_rgb(36_79_118/38%)] transition-[background-color,box-shadow,transform] duration-200 hover:from-[#356c9c] hover:to-[#245078] active:scale-[0.98]"
        >
          התחלת העיבוד
        </button>
      ) : null}
    </div>
  );
}
