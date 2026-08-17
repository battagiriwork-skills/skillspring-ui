import { AuthIllustration } from "./AuthIllustration";

export function AuthSidePanel({ tagline, tip }: { tagline: string; tip: string }) {
  return (
    <div className="auth-side">
      <div className="auth-side-blob auth-side-blob-a" />
      <div className="auth-side-blob auth-side-blob-b" />
      <div className="auth-side-blob auth-side-blob-c" />

      <div className="auth-side-content">
        <div className="auth-side-header">
          <p className="auth-side-brand">
            Skill<span>Spring</span>
          </p>
          <p className="auth-side-tagline">{tagline}</p>
        </div>

        <div className="auth-side-illustration">
          <AuthIllustration />
        </div>

        <div className="auth-side-tip">
          <span className="auth-side-tip-label">Teaching tip</span>
          <p>{tip}</p>
        </div>

        <div className="auth-side-chips">
          <span className="subject-chip subject-chip-math">Math</span>
          <span className="subject-chip subject-chip-reading">Reading</span>
          <span className="subject-chip subject-chip-science">Science</span>
        </div>
      </div>
    </div>
  );
}
