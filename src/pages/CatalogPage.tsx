import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api, ApiError, type Material } from "../api/client";
import { useAuth } from "../auth/AuthContext";
import "./catalog.css";

const GRADES = ["PK", "K", "1", "2", "3", "4", "5"];
const SUBJECTS = ["Math", "Reading", "Science"];

function gradeLabel(grade: string) {
  return grade === "PK" ? "Pre-K" : `Grade ${grade}`;
}

function ContentTypeIcon({ contentType }: { contentType: string }) {
  if (contentType.toLowerCase().includes("quiz")) {
    return (
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 2v6h6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function CatalogPage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [materials, setMaterials] = useState<Material[]>([]);
  const [grade, setGrade] = useState("");
  const [subject, setSubject] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    api
      .materials({ gradeLevel: grade || undefined, subject: subject || undefined })
      .then((data) => {
        if (!cancelled) setMaterials(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof ApiError ? err.message : "Couldn't load materials.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [grade, subject]);

  const emptyMessage = useMemo(() => {
    if (loading || error || materials.length > 0) return null;
    return "No materials match those filters yet — try a different grade or subject.";
  }, [loading, error, materials.length]);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const displayName = user?.name || user?.email || "";
  const initial = displayName.trim().charAt(0).toUpperCase() || "?";

  return (
    <div className="catalog-page">
      <header className="catalog-header">
        <p className="catalog-brand">
          Skill<span>Spring</span>
        </p>
        <div className="catalog-account">
          <div className="catalog-avatar" aria-hidden="true">
            {initial}
          </div>
          <span>{displayName}</span>
          <button onClick={handleLogout}>Sign out</button>
        </div>
      </header>

      <main className="catalog-main">
        <h1>Learning materials</h1>
        <p className="catalog-subtitle">Worksheets, quizzes, and activities for PK through 5th grade.</p>

        <div className="catalog-filters">
          <div className="filter-group">
            <span className="filter-label">Grade</span>
            <div className="chip-row">
              <button
                type="button"
                className={grade === "" ? "grade-chip active" : "grade-chip"}
                onClick={() => setGrade("")}
              >
                All
              </button>
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  className={grade === g ? "grade-chip active" : "grade-chip"}
                  onClick={() => setGrade(g)}
                >
                  {g === "PK" ? "Pre-K" : g}
                </button>
              ))}
            </div>
          </div>

          <div className="filter-group">
            <span className="filter-label">Subject</span>
            <div className="chip-row">
              <button
                type="button"
                className={subject === "" ? "subject-filter-chip subject-filter-all active" : "subject-filter-chip subject-filter-all"}
                onClick={() => setSubject("")}
              >
                All
              </button>
              {SUBJECTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`subject-filter-chip subject-filter-${s.toLowerCase()}${subject === s ? " active" : ""}`}
                  onClick={() => setSubject(s)}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        {error && <div className="catalog-error">{error}</div>}
        {loading && <p className="catalog-status">Loading materials…</p>}
        {emptyMessage && <p className="catalog-status">{emptyMessage}</p>}

        <div className="catalog-grid">
          {materials.map((material) => (
            <article key={material.id} className={`material-card subject-${material.subject.toLowerCase()}`}>
              <div className="material-card-top">
                <span className={`subject-chip subject-chip-${material.subject.toLowerCase()}`}>{material.subject}</span>
                <span className="material-grade">{gradeLabel(material.gradeLevel)}</span>
                {material.premium && <span className="material-premium">Premium</span>}
              </div>
              <h2>{material.title}</h2>
              <p>{material.description}</p>
              <div className="material-card-footer">
                <span className="material-type">
                  <ContentTypeIcon contentType={material.contentType} />
                  {material.contentType}
                </span>
                {material.content ? (
                  <Link className="material-download" to={`/materials/${material.id}`}>
                    View lesson
                  </Link>
                ) : (
                  <a
                    className="material-download"
                    href={material.fileUrl}
                    onClick={(e) => {
                      if (material.fileUrl === "#") e.preventDefault();
                    }}
                  >
                    Download
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </main>
    </div>
  );
}
