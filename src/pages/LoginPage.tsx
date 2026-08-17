import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { ApiError } from "../api/client";
import { GoogleButton } from "../components/GoogleButton";
import { AuthSidePanel } from "../components/AuthSidePanel";
import "./auth.css";

export function LoginPage() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email, password);
      navigate("/materials");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Couldn't sign in. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogleToken = async (idToken: string) => {
    setError(null);
    try {
      await loginWithGoogle(idToken);
      navigate("/materials");
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Google sign-in failed.");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-shell">
        <AuthSidePanel
          tagline="Learning is an adventure!"
          tip="A little goes a long way — even 15 minutes of focused practice a day builds real momentum."
        />

        <div className="auth-form-panel">
          <div className="auth-form-inner">
            <h1 className="auth-title">Welcome back</h1>
            <p className="auth-subtitle">Sign in to find learning materials for your kids.</p>

            {error && <div className="auth-error">{error}</div>}

            <GoogleButton onToken={handleGoogleToken} />

            <div className="auth-divider">or sign in with email</div>

            <form onSubmit={handleSubmit}>
              <div className="auth-field">
                <label htmlFor="email">Email address</label>
                <input
                  id="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </div>
              <div className="auth-field">
                <label htmlFor="password">Password</label>
                <input
                  id="password"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                />
              </div>
              <button className="auth-submit" type="submit" disabled={submitting}>
                {submitting ? "Signing in…" : "Sign in"}
              </button>
            </form>

            <p className="auth-footer">
              New here? <Link to="/signup">Create an account</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
