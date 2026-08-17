import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { marked } from "marked";
import { api, ApiError, type Material } from "../api/client";
import { KidPassage } from "../activities/KidPassage";
import { InteractiveQuiz } from "../activities/InteractiveQuiz";
import "./materialDetail.css";

function gradeLabel(grade: string) {
  return grade === "PK" ? "Pre-K" : `Grade ${grade}`;
}

type Tab = "kids" | "grownups";

export function MaterialDetailPage() {
  const { id } = useParams<{ id: string }>();
  const [material, setMaterial] = useState<Material | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<Tab>("kids");
  const [related, setRelated] = useState<Material[]>([]);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    setLoading(true);
    setError(null);

    api
      .material(id)
      .then((data) => {
        if (!cancelled) setMaterial(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof ApiError ? err.message : "Couldn't load this material.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    if (!material) return;
    let cancelled = false;

    api
      .materials({ subject: material.subject })
      .then((data) => {
        if (cancelled) return;
        setRelated(data.filter((m) => m.id !== material.id).slice(0, 5));
      })
      .catch(() => {
        if (!cancelled) setRelated([]);
      });

    return () => {
      cancelled = true;
    };
  }, [material]);

  const hasKidZone = !!material?.passageBody || (material?.quizzes.length ?? 0) > 0;

  return (
    <div className="detail-page">
      <header className="catalog-header">
        <p className="catalog-brand">
          Skill<span>Spring</span>
        </p>
        <Link className="detail-back" to="/materials">
          ← Back to materials
        </Link>
      </header>

      <main className="detail-main">
        {loading && <p className="catalog-status">Loading…</p>}
        {error && <div className="catalog-error">{error}</div>}

        {material && (
          <div className="detail-layout">
            <div className="detail-column">
              <div className="detail-meta">
                <span className={`subject-chip subject-chip-${material.subject.toLowerCase()}`}>
                  {material.subject}
                </span>
                <span className="material-grade">{gradeLabel(material.gradeLevel)}</span>
                <span className="material-type">{material.contentType}</span>
              </div>

              <h1 className="detail-title">{material.title}</h1>
              <p className="detail-description">{material.description}</p>

              {hasKidZone && material.content && (
                <div className="detail-tabs" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "kids"}
                    className={tab === "kids" ? "detail-tab active" : "detail-tab"}
                    onClick={() => setTab("kids")}
                  >
                    🎈 Let's Play &amp; Learn!
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={tab === "grownups"}
                    className={tab === "grownups" ? "detail-tab active" : "detail-tab"}
                    onClick={() => setTab("grownups")}
                  >
                    For Grown-Ups
                  </button>
                </div>
              )}

              {hasKidZone && (!material.content || tab === "kids") && (
                <div className="kid-zone">
                  {material.passageBody && (
                    <KidPassage
                      title={material.passageTitle ?? material.title}
                      body={material.passageBody}
                      vocabulary={material.vocabulary}
                    />
                  )}
                  {material.quizzes.map((quiz) => (
                    <InteractiveQuiz key={quiz.id} quiz={quiz} />
                  ))}
                </div>
              )}

              {material.content && (!hasKidZone || tab === "grownups") && (
                <article
                  className="detail-content"
                  dangerouslySetInnerHTML={{ __html: marked.parse(material.content, { async: false }) }}
                />
              )}

              {!material.content && !hasKidZone && (
                <div className="detail-empty">
                  <span className="detail-empty-icon" aria-hidden="true">
                    🚧
                  </span>
                  <h2>The full lesson isn't ready yet</h2>
                  <p>
                    We're still building the reading passage, vocabulary, and quizzes for
                    &ldquo;{material.title}&rdquo;. Check back soon, or try one of the ready-to-go
                    lessons alongside it.
                  </p>
                  {material.fileUrl !== "#" && (
                    <a className="detail-empty-download" href={material.fileUrl}>
                      Download the worksheet instead
                    </a>
                  )}
                </div>
              )}
            </div>

            <aside className="detail-sidebar">
              <div className="sidebar-card">
                <h3>About this material</h3>
                <dl className="sidebar-facts">
                  <div>
                    <dt>Subject</dt>
                    <dd>{material.subject}</dd>
                  </div>
                  <div>
                    <dt>Grade</dt>
                    <dd>{gradeLabel(material.gradeLevel)}</dd>
                  </div>
                  <div>
                    <dt>Format</dt>
                    <dd>{material.contentType}</dd>
                  </div>
                  {material.premium && (
                    <div>
                      <dt>Access</dt>
                      <dd>
                        <span className="material-premium">Premium</span>
                      </dd>
                    </div>
                  )}
                </dl>
                {material.fileUrl !== "#" && (
                  <a className="material-download sidebar-download" href={material.fileUrl}>
                    Download original file
                  </a>
                )}
              </div>

              {related.length > 0 && (
                <div className="sidebar-card">
                  <h3>More {material.subject} materials</h3>
                  <ul className="related-list">
                    {related.map((r) => (
                      <li key={r.id}>
                        <Link
                          to={`/materials/${r.id}`}
                          className={`related-item subject-${r.subject.toLowerCase()}`}
                        >
                          <span className="related-item-title">{r.title}</span>
                          <span className="material-grade">{gradeLabel(r.gradeLevel)}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          </div>
        )}
      </main>
    </div>
  );
}
