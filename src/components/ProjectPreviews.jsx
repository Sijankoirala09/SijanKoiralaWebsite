import { useState } from "react";
import { Asterisk } from "./Icons.jsx";

function ApexPreview({ interactive = false }) {
  const [toggled, setToggled] = useState(true);
  const [checked, setChecked] = useState(true);
  const [clicked, setClicked] = useState(false);

  return (
    <div
      className="project-art apex-art"
      aria-hidden={interactive ? undefined : "true"}
    >
      <div className="apex-sheet">
        <div className="mock-top">
          <span className="apex-logo">apex</span>
          <span>Interface System · v1.0</span>
        </div>
        <div className="apex-title">
          Small details.
          <br />
          <span>Better interfaces.</span>
        </div>
        <div className="apex-components">
          <div className="apex-type">
            <small>Typography</small>
            <span>Aa</span>
            <div>Balanced rhythm & scale</div>
          </div>
          <div className="apex-controls">
            <small>Controls</small>
            {interactive ? (
              <button
                type="button"
                className="mock-button mock-interactive"
                onClick={() => setClicked((c) => !c)}
              >
                <span>{clicked ? "Confirmed" : "Continue"}</span>
                <span>{clicked ? "✓" : "›"}</span>
              </button>
            ) : (
              <div className="mock-button">
                <span>Continue</span>
                <span>›</span>
              </div>
            )}
            <div className="control-row">
              {interactive ? (
                <>
                  <button
                    type="button"
                    aria-label="Toggle demo switch"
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
                    aria-label="Toggle demo checkbox"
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

function ChronosPreview({ interactive = false }) {
  const [playing, setPlaying] = useState(false);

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
      <span className="chronos-caption">Spatial Audio Study</span>
      <div className="record">
        <div className="record-center">
          <Asterisk />
        </div>
      </div>
      <div className="audio-player">
        <div>
          <span className="audio-track">Somewhere, slower.</span>
          <span className="audio-artist">Sound & motion concept</span>
        </div>
        {interactive ? (
          <button
            type="button"
            className="audio-play mock-interactive"
            aria-label={playing ? "Pause preview motion" : "Play preview motion"}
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

function VervePreview({ interactive = false }) {
  const [bagCount, setBagCount] = useState(0);

  return (
    <div
      className="project-art verve-art"
      aria-hidden={interactive ? undefined : "true"}
    >
      <div className="verve-site">
        <div className="verve-nav">
          <span>verve</span>
          <span>Everyday Objects</span>
          <span>Bag ({bagCount})</span>
        </div>
        <div className="verve-grid">
          <div className="verve-copy">
            <small>Less, considered</small>
            <span>
              Good things.
              <br />
              <em>Quietly made.</em>
            </span>
            {interactive ? (
              <button
                type="button"
                className="verve-cta mock-interactive"
                onClick={() => setBagCount((c) => (c + 1) % 4)}
              >
                {bagCount > 0 ? "Added to bag ✓" : "Explore collection ›"}
              </button>
            ) : (
              <div>Explore collection ›</div>
            )}
          </div>
          <div className="vase-scene">
            <div className="vase-shadow" />
            <div className="vase">
              <div className="vase-opening" />
            </div>
            <span>Vessel 01</span>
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
