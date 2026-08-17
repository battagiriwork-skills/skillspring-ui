import { useState } from "react";
import type { QuizData, QuizQuestionData } from "./types";
import "./activities.css";

type Picked = number | boolean;

function optionsFor(question: QuizQuestionData): string[] {
  return question.type === "TRUE_FALSE" ? ["True", "False"] : (question.options ?? []);
}

function valueForOption(question: QuizQuestionData, index: number): Picked {
  return question.type === "TRUE_FALSE" ? index === 0 : index;
}

function isCorrectOption(question: QuizQuestionData, index: number): boolean {
  return question.type === "TRUE_FALSE"
    ? (index === 0) === question.answerBoolean
    : index === question.answerIndex;
}

export function InteractiveQuiz({ quiz }: { quiz: QuizData }) {
  const [answered, setAnswered] = useState<Record<string, Picked>>({});

  const pick = (questionId: string, value: Picked) => {
    if (answered[questionId] !== undefined) return;
    setAnswered((prev) => ({ ...prev, [questionId]: value }));
  };

  const reset = () => setAnswered({});

  const answeredCount = Object.keys(answered).length;
  const allAnswered = answeredCount === quiz.questions.length;
  const score = quiz.questions.filter((q) => {
    const picked = answered[q.id];
    if (picked === undefined) return false;
    return q.type === "TRUE_FALSE" ? picked === q.answerBoolean : picked === q.answerIndex;
  }).length;

  return (
    <section className="kid-card">
      <h2>{quiz.title}</h2>
      {quiz.instructions && <p className="kid-instructions">{quiz.instructions}</p>}

      <div className="quiz-list">
        {quiz.questions.map((q, i) => {
          const picked = answered[q.id];
          const isAnswered = picked !== undefined;
          const isRight =
            isAnswered && (q.type === "TRUE_FALSE" ? picked === q.answerBoolean : picked === q.answerIndex);

          return (
            <div key={q.id} className="quiz-item">
              <p className="worksheet-prompt">
                <span className="worksheet-number">{i + 1}</span>
                {q.prompt}
              </p>
              <div className="choice-row">
                {optionsFor(q).map((opt, idx) => {
                  const value = valueForOption(q, idx);
                  const selected = picked === value;
                  const showCorrect = isAnswered && isCorrectOption(q, idx);
                  const showWrong = isAnswered && selected && !isCorrectOption(q, idx);
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`choice-btn${selected ? " selected" : ""}${showCorrect ? " correct" : ""}${showWrong ? " incorrect" : ""}`}
                      onClick={() => pick(q.id, value)}
                      disabled={isAnswered}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
              {isAnswered && (
                <p className={isRight ? "quiz-feedback correct" : "quiz-feedback incorrect"}>
                  {isRight ? "✅ Yes!" : "❌ Not quite."} {q.explanation}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {allAnswered && (
        <div className="score-banner">
          <p>
            You scored <strong>{score}</strong> out of <strong>{quiz.questions.length}</strong>!
          </p>
          <button type="button" className="kid-submit secondary" onClick={reset}>
            Play again
          </button>
        </div>
      )}
    </section>
  );
}
