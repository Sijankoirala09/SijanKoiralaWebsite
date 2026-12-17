import { useState } from "react";
import { getContent } from "../content.js";
import { Asterisk } from "./Icons.jsx";

function ApexPreview({ interactive = false, lang = "en" }) {
  const [toggled, setToggled] = useState(true);
  const [checked, setChecked] = useState(true);
  const [clicked, setClicked] = useState(false);
  const copy = getContent(lang).ui.previews.apex;

  return (
    <div
      className="project-art apex-art"
      aria-hidden={interactive ? undefined : "true"}
    >
      <div className="apex-sheet">
        <div className="mock-top">
          <span className="apex-logo">apex</span>
          <span>{copy.systemLabel}</span>
        </div>
        <div className="apex-title">
          {copy.titleTop}
          <br />
          <span>{copy.titleAccent}</span>
        </div>
        <div className="apex-components">
          <div className="apex-type">
            <small>{copy.typographyLabel}</small>
            <span>Aa</span>
            <div>{copy.typographyNote}</div>
          </div>
          <div className="apex-controls">
            <small>{copy.controlsLabel}</small>
            {interactive ? (
              <button
                type="button"
                className="mock-button mock-interactive"
                onClick={() => setClicked((c) => !c)}
              >
                <span>{clicked ? copy.confirmedLabel : copy.continueLabel}</span>
                <span>{clicked ? "✓" : "›"}</span>
              </button>
            ) : (
              <div className="mock-button">
                <span>{copy.continueLabel}</span>
                <span>›</span>
              </div>
            )}
            <div className="control-row">
              {interactive ? (
                <>
                  <button
                    type="button"
                    aria-label={copy.toggleSwitchLabel}
                    aria-pressed={toggled}
                    className={
                      toggled
                        ? "mock-toggle mock-interactive"
                        : "mock-toggle is-off mock-interactive"
                    }
                    onClick={() => setToggled((t) => !t)}
                  />
                  <button
                    type="button"
                    aria-label={copy.toggleCheckboxLabel}
                    aria-pressed={checked}
                    className={
                      checked
                        ? "mock-check mock-interactive"
                        : "mock-check is-unchecked mock-interactive"
                    }
                    onClick={() => setChecked((c) => !c)}
                  >
                    {checked ? "✓" : ""}
                  </button>
                </>
              ) : (
                <>
                  <span className="mock-toggle" />
                  <span className="mock-check">✓</span>
                </>
              )}
              <span className="mock-plus">+</span>
            </div>
            <div className="mock-swatches">
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ChronosPreview({ interactive = false, lang = "en" }) {
  const [playing, setPlaying] = useState(false);
  const copy = getContent(lang).ui.previews.chronos;

  return (
    <div
      className={
        playing
          ? "project-art chronos-art is-playing"
          : "project-art chronos-art"
      }
      aria-hidden={interactive ? undefined : "true"}
    >
      <span className="chronos-wordmark">chronos</span>
      <span className="chronos-caption">{copy.caption}</span>
      <div className="record">
        <div className="record-center">
          <Asterisk />
        </div>
      </div>
      <div className="audio-player">
        <div>
          <span className="audio-track">{copy.track}</span>
          <span className="audio-artist">{copy.artist}</span>
        </div>
        {interactive ? (
          <button
            type="button"
            className="audio-play mock-interactive"
            aria-label={playing ? copy.pauseLabel : copy.playLabel}
            aria-pressed={playing}
            onClick={() => setPlaying((p) => !p)}
          >
            {playing ? "❚❚" : "▶"}
          </button>
        ) : (
          <span className="audio-play">▶</span>
        )}
        <div className="waveform">
          {Array.from({ length: 34 }, (_, i) => (
            <i
              key={i}
              style={{
                height: `${(8 + Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.3)) * 22).toFixed(2)}px`,
                animationDelay: `${(i % 7) * 0.08}s`,
              }}
            />
          ))}
        </div>
        <span className="audio-time">
          {playing ? "01:38" : "01:24"} <span>/ 04:08</span>
        </span>
      </div>
    </div>
  );
}

function VervePreview({ interactive = false, lang = "en" }) {
  const [bagCount, setBagCount] = useState(0);
  const copy = getContent(lang).ui.previews.verve;

  return (
    <div
      className="project-art verve-art"
      aria-hidden={interactive ? undefined : "true"}
    >
      <div className="verve-site">
        <div className="verve-nav">
          <span>verve</span>
          <span>{copy.category}</span>
          <span>
            {copy.bagLabel} ({bagCount})
          </span>
        </div>
        <div className="verve-grid">
          <div className="verve-copy">
            <small>{copy.tagline}</small>
            <span>
              {copy.titleTop}
              <br />
              <em>{copy.titleAccent}</em>
            </span>
            {interactive ? (
              <button
                type="button"
                className="verve-cta mock-interactive"
                onClick={() => setBagCount((c) => (c + 1) % 4)}
              >
                {bagCount > 0 ? copy.addedCta : copy.exploreCta}
              </button>
            ) : (
              <div>{copy.exploreCta}</div>
            )}
          </div>
          <div className="vase-scene">
            <div className="vase-shadow" />
            <div className="vase">
              <div className="vase-opening" />
            </div>
            <span>{copy.vesselLabel}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export const previews = {
  apex: ApexPreview,
  chronos: ChronosPreview,
  verve: VervePreview,
};
