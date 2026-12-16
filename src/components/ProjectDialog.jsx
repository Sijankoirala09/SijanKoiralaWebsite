import { useEffect, useRef } from "react";
import { siteProfile } from "../content.js";
import { Arrow, Chevron } from "./Icons.jsx";
import { previews } from "./ProjectPreviews.jsx";

/** Quick Look modal displaying an interactive project study. */
export function ProjectDialog({ project, onClose }) {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement;
    dialog.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      dialog.close();
      document.body.style.overflow = previous;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  const Preview = previews[project.id];

  return (
    <dialog
      ref={ref}
      className="project-dialog"
      aria-labelledby="project-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <button
        type="button"
        className="dialog-close"
        onClick={onClose}
        aria-label="Close project details"
      >
        ×
      </button>
      <Preview interactive />
      <div className="dialog-body">
        <span className="eyebrow">
          {project.number} · {project.role} · {project.year}
        </span>
        <h2 id="project-title">{project.title}</h2>
        <p className="dialog-intro">{project.description}</p>
        <div className="dialog-details">
          <div>
            <h3>The idea</h3>
            <p>{project.idea}</p>
          </div>
          <div>
            <h3>The approach</h3>
            <p>{project.approach}</p>
          </div>
        </div>
        {project.deliverables?.length > 0 && (
          <div className="dialog-deliverables">
            <h3>What’s explored</h3>
            <ul>
              {project.deliverables.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}
        <div className="project-tags">
          {project.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <p className="concept-note">
          An interface exploration from my portfolio. The artwork is a concept
          preview, not a live client product.
        </p>
        <div className="dialog-actions">
          <a
            className="apple-link"
            href={`mailto:${siteProfile.email}?subject=${encodeURIComponent(`Project inquiry (${project.title})`)}`}
            onClick={onClose}
          >
            Have something like this in mind? <Chevron />
          </a>
          {project.liveUrl && (
            <a
              className="apple-link"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              Visit live site <Arrow diagonal />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
