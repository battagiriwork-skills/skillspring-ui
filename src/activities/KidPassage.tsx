import { useEffect, useState } from "react";
import type { VocabWord } from "./types";
import "./activities.css";

interface KidPassageProps {
  title: string;
  body: string;
  vocabulary: VocabWord[];
}

export function KidPassage({ title, body, vocabulary }: KidPassageProps) {
  const [speaking, setSpeaking] = useState(false);
  const [openWord, setOpenWord] = useState<string | null>(null);
  const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;
  const paragraphs = body.split(/\n\s*\n/).filter((p) => p.trim().length > 0);

  useEffect(() => {
    return () => {
      if (speechSupported) window.speechSynthesis.cancel();
    };
  }, [speechSupported]);

  const toggleReadAloud = () => {
    if (!speechSupported) return;

    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(paragraphs.join(" "));
    utterance.rate = 0.9;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setSpeaking(true);
  };

  return (
    <section className="kid-card">
      <div className="kid-card-head">
        <h2>{title}</h2>
        {speechSupported && (
          <button type="button" className="read-aloud-btn" onClick={toggleReadAloud}>
            {speaking ? "⏹ Stop" : "🔊 Read to me"}
          </button>
        )}
      </div>

      <div className="passage-body">
        {paragraphs.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {vocabulary.length > 0 && (
        <div className="vocab-row">
          {vocabulary.map((v) => (
            <div key={v.id} className="vocab-chip-wrap">
              <button
                type="button"
                className="vocab-chip"
                onClick={() => setOpenWord(openWord === v.word ? null : v.word)}
                aria-expanded={openWord === v.word}
              >
                {v.emoji && <span aria-hidden="true">{v.emoji}</span>} {v.word}
              </button>
              {openWord === v.word && <div className="vocab-popover">{v.definition}</div>}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
