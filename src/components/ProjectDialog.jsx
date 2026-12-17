import { useEffect, useRef } from "react";
import { getContent } from "../content.js";
import { Arrow, Chevron } from "./Icons.jsx";
import { previews } from "./ProjectPreviews.jsx";

/** Quick Look modal displaying an interactive project study. */
export function ProjectDialog({ project, onClose, lang = "en" }) {
  const ref = useRef(null);
  const { siteProfile, ui } = getContent(lang);
  const dialogUi = ui.dialog;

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
        aria-label={dialogUi.closeLabel}
      >
        ×
      </button>
      <Preview interactive lang={lang} />
      <div className="dialog-body">
        <span className="eyebrow">
          {project.number} · {project.role} · {project.year}
        </span>
        <h2 id="project-title">{project.title}</h2>
        <p className="dialog-intro">{project.description}</p>
        <div className="dialog-details">
          <div>
            <h3>{dialogUi.ideaHeading}</h3>
            <p>{project.idea}</p>
          </div>
          <div>
            <h3>{dialogUi.approachHeading}</h3>
            <p>{project.approach}</p>
          </div>
        </div>
        {project.deliverables?.length > 0 && (
          <div className="dialog-deliverables">
            <h3>{dialogUi.exploredHeading}</h3>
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
        <p className="concept-note">{dialogUi.conceptNote}</p>
        <div className="dialog-actions">
          <a
            className="apple-link"
            href={`mailto:${siteProfile.email}?subject=${encodeURIComponent(`${dialogUi.inquirySubjectPrefix} (${project.title})`)}`}
            onClick={onClose}
          >
            {dialogUi.inquiryCta} <Chevron />
          </a>
          {project.liveUrl && (
            <a
              className="apple-link"
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
            >
              {dialogUi.visitLiveSite} <Arrow diagonal />
            </a>
          )}
        </div>
      </div>
    </dialog>
  );
}
