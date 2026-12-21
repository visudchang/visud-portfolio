import { useEffect, useState } from "react";

const mobile = window.matchMedia("(max-width: 800px), (pointer: coarse)");

export default function DocumentPreview({ name, title, count, children }) {
  const [useImages, setUseImages] = useState(mobile.matches);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const update = () => setUseImages(mobile.matches);
    mobile.addEventListener("change", update);
    return () => mobile.removeEventListener("change", update);
  }, []);

  if (!useImages) return children;

  return (
    <section className="document-preview" aria-label={title}>
      <img
        className="media-frame"
        src={`/previews/${name}-${page}.jpg`}
        alt={`${title}, page ${page} of ${count}`}
        width={name === "resume" ? 1224 : 1440}
        height={name === "resume" ? 1584 : 810}
      />
      <div>
        <button disabled={page === 1} onClick={() => setPage(page - 1)}>← Previous</button>
        <span aria-live="polite">{page} / {count}</span>
        <button disabled={page === count} onClick={() => setPage(page + 1)}>Next →</button>
      </div>
    </section>
  );
}
