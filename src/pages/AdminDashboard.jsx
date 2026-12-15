import { useEffect, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  clearAdminSession,
  getAdminSession,
  getCollection,
  saveLocalContent,
} from "../adminStorage";

const collectionLabels = {
  events: "Events",
  projects: "Projects",
  team: "Team members",
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [session] = useState(getAdminSession);
  const [collection, setCollection] = useState("events");
  const [entries, setEntries] = useState([]);
  const [selected, setSelected] = useState(null);
  const [json, setJson] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    setEntries(getCollection(collection));
    setSelected(null);
    setJson("");
  }, [collection]);

  if (!session) return <Navigate to="/admin-login" replace />;

  function selectEntry(entry) {
    setSelected(entry);
    setJson(JSON.stringify(entry, null, 2));
  }

  function saveEntry() {
    try {
      const entry = JSON.parse(json);
      if (!entry.slug || !entry.name) {
        setStatus("Slug and name are required.");
        return;
      }

      const next = selected
        ? entries.map((item) => (item.slug === selected.slug ? entry : item))
        : [...entries, entry];
      saveLocalContent(collection, next);
      setEntries(next);
      setSelected(entry);
      setStatus(`${entry.name} saved in browser storage.`);
    } catch {
      setStatus("The editor does not contain valid JSON.");
    }
  }

  function deleteEntry() {
    if (!selected || !window.confirm(`Delete ${selected.name}?`)) return;
    const next = entries.filter((item) => item.slug !== selected.slug);
    saveLocalContent(collection, next);
    setEntries(next);
    setSelected(null);
    setJson("");
    setStatus(`${selected.name} deleted from browser storage.`);
  }

  function signOut() {
    clearAdminSession();
    navigate("/admin-login", { replace: true });
  }

  return (
    <section className="admin-dashboard section-shell">
      <div className="admin-dashboard-head">
        <div>
          <span className="section-kicker">FOUNDER DASHBOARD / LOCAL ONLY</span>
          <h1>Content dashboard</h1>
          <p>Signed in as {session.name} ({session.id})</p>
        </div>
        <button className="secondary-button" type="button" onClick={signOut}>
          Sign out
        </button>
      </div>

      <div className="admin-tabs">
        {Object.entries(collectionLabels).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={collection === key ? "active" : ""}
            onClick={() => setCollection(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="admin-workspace">
        <aside>
          <button
            className="primary-button"
            type="button"
            onClick={() => {
              setSelected(null);
              setJson(JSON.stringify({ slug: "new-entry", name: "New entry" }, null, 2));
            }}
          >
            New entry
          </button>
          <div className="admin-entry-list">
            {entries.map((entry) => (
              <button type="button" key={entry.slug} onClick={() => selectEntry(entry)}>
                {entry.name}
              </button>
            ))}
          </div>
        </aside>
        <div className="admin-editor">
          <label>
            Entry JSON
            <textarea
              value={json}
              onChange={(event) => setJson(event.target.value)}
              spellCheck="false"
            />
          </label>
          <div className="admin-actions">
            <button className="primary-button" type="button" onClick={saveEntry}>
              Save
            </button>
            <button className="secondary-button" type="button" onClick={deleteEntry}>
              Delete
            </button>
          </div>
          <div className="form-status" role="status" aria-live="polite">
            {status}
          </div>
        </div>
      </div>
    </section>
  );
}
