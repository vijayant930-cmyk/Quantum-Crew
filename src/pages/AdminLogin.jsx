import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
  authenticateAdmin,
  getAdminSession,
} from "../adminStorage";

export default function AdminLogin() {
  const navigate = useNavigate();
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (getAdminSession()) return <Navigate to="/admin" replace />;

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setStatus("");

    try {
      const session = await authenticateAdmin(
        event.currentTarget.login.value,
        event.currentTarget.password.value,
      );
      if (!session) {
        setStatus("Invalid member ID or password.");
        setSubmitting(false);
        return;
      }
      navigate("/admin", { replace: true });
    } catch {
      setStatus("Unable to check the local login.");
      setSubmitting(false);
    }
  }

  return (
    <section className="admin-login section-shell">
      <div className="admin-login-panel">
        <span className="section-kicker">FOUNDER ACCESS / LOCAL ONLY</span>
        <h1>Founder login</h1>
        <p>
          This local-only login uses browser storage. It is convenient for
          this small four-founder setup, but it is not secure against browser
          inspection.
        </p>
        <form onSubmit={handleSubmit}>
          <label>
            Member ID
            <input name="login" required autoComplete="username" />
          </label>
          <label>
            Password
            <input
              name="password"
              type="password"
              required
              autoComplete="current-password"
            />
          </label>
          <button className="primary-button" type="submit" disabled={submitting}>
            {submitting ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <div className="form-status error" role="status" aria-live="polite">
          {status}
        </div>
      </div>
    </section>
  );
}
