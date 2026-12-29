import { useState, useEffect, useRef } from "react";
import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import worker from "pdfjs-dist/build/pdf.worker.min.mjs?url";
import { SITE } from "./data";
GlobalWorkerOptions.workerSrc = worker;
export default function Pdf() {
  const ref = useRef<HTMLDivElement>(null),
    [scale, set] = useState(100),
    [error, fail] = useState(false);
  useEffect(() => {
    const task = getDocument(SITE.resume),
      el = ref.current!;
    let live = true;
    async function draw() {
      const doc = await task.promise;
      for (let i = 1; i <= doc.numPages; i++) {
        const page = await doc.getPage(i);
        if (!live) return;
        const canvas = document.createElement("canvas"),
          viewport = page.getViewport({ scale: 2.5 });
        canvas.width = viewport.width;
        canvas.height = viewport.height;
        canvas.style.width = "100%";
        el.append(canvas);
        await page.render({ canvasContext: canvas.getContext("2d")!, viewport })
          .promise;
      }
    }
    draw().catch(() => live && fail(true));
    return () => {
      live = false;
      el.replaceChildren();
      void task.destroy();
    };
  }, []);
  return (
    <>
      <div className="tools pdf">
        <button
          aria-label="Zoom out"
          disabled={scale <= 50}
          onClick={() => set(scale - 25)}
        >
          −
        </button>
        {scale}%
        <button
          aria-label="Zoom in"
          disabled={scale >= 250}
          onClick={() => set(scale + 25)}
        >
          +
        </button>
        <a download href={SITE.resume}>
          Download
        </a>
        <button onClick={() => window.print()}>Print</button>
        <a href={SITE.resume} target="_blank" rel="noopener">
          Open ↗
        </a>
      </div>
      {error && "Use Open to view the original PDF."}
      <div style={{ overflow: "auto" }}>
        <div className="pages" style={{ width: scale + "%" }} ref={ref} />
      </div>
    </>
  );
}
