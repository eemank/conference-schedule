

import { useEffect, useRef, useState } from "react";
import { sessions } from "./data/sessions";
import "./App.css";

const tracks = ["Technology", "Design", "Business"];

function App() {
  const [selectedDay, setSelectedDay] = useState(1);
  const [selectedSession, setSelectedSession] = useState(null);

  const detailsRef = useRef(null);
  const previousSessionButton = useRef(null);

  const daySessions = sessions.filter(
    (session) => session.day === selectedDay
  );

  // Move focus to session details when opened
  useEffect(() => {
    if (selectedSession) {
      detailsRef.current?.focus();
    }
  }, [selectedSession]);

  // Close session details using Escape
  useEffect(() => {
    if (!selectedSession) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setSelectedSession(null);
        previousSessionButton.current?.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedSession]);

  // Switch conference days
  function changeDay(day) {
    setSelectedDay(day);
    setSelectedSession(null);
  }

  // Close details and restore keyboard focus
  function closeSession() {
    setSelectedSession(null);
    previousSessionButton.current?.focus();
  }

  return (
    <main className="app">
      <header className="header">
        <p className="eyebrow">ANNUAL TECH EVENT</p>

        <h1>Future Forward 2026</h1>

        <p className="subtitle">
          Two days of ideas, innovation and inspiration.
        </p>

        <div className="event-info">
          <span>📅 December 18–19, 2026</span>
          <span>📍 Innovation Convention Center</span>
        </div>
      </header>

      <section className="schedule-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">EXPLORE THE EVENT</p>
            <h2>Conference Schedule</h2>
          </div>
        </div>

        <div className="day-selector" aria-label="Choose conference day">
          {[1, 2].map((day) => (
            <button
              type="button"
              key={day}
              className={
                selectedDay === day
                  ? "day-button active"
                  : "day-button"
              }
              aria-pressed={selectedDay === day}
              onClick={() => changeDay(day)}
            >
              Day {day}
              <span>December {17 + day}</span>
            </button>
          ))}
        </div>

        <div className="schedule-grid">
          {tracks.map((track) => {
            const trackSessions = daySessions.filter(
              (session) => session.track === track
            );

            return (
              <section className="track" key={track}>
                <h3>{track}</h3>

                {trackSessions.length === 0 ? (
                  <p>No sessions scheduled.</p>
                ) : (
                  trackSessions.map((session) => (
                    <button
                      type="button"
                      className="session-card"
                      key={session.id}
                      onClick={(event) => {
                        previousSessionButton.current =
                          event.currentTarget;

                        setSelectedSession(session);
                      }}
                    >
                      <span className="session-time">
                        {session.time}
                      </span>

                      <strong>{session.title}</strong>

                      <span className="speaker">
                        {session.speaker}
                      </span>

                      <span className="view-details">
                        View details →
                      </span>
                    </button>
                  ))
                )}
              </section>
            );
          })}
        </div>
      </section>

      {selectedSession && (
        <section
          className="details-panel"
          ref={detailsRef}
          tabIndex="-1"
          aria-labelledby="details-title"
        >
          <div className="details-heading">
            <p className="eyebrow">SESSION DETAILS</p>

            <button
              type="button"
              className="close-button"
              onClick={closeSession}
              aria-label="Close session details"
            >
              ✕ Close
            </button>
          </div>

          <h2 id="details-title">
            {selectedSession.title}
          </h2>

          <p>{selectedSession.description}</p>

          <div className="details-meta">
            <p>
              <strong>Speaker:</strong> {selectedSession.speaker}
            </p>

            <p>
              <strong>Time:</strong> {selectedSession.time}
            </p>

            <p>
              <strong>Track:</strong> {selectedSession.track}
            </p>

            <p>
              <strong>Day:</strong> {selectedSession.day}
            </p>
          </div>
        </section>
      )}

      <footer className="footer">
        <p>Future Forward 2026 · Built for everyone.</p>
      </footer>
    </main>
  );
}

export default App;
