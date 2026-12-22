import { statement } from "@/content/site";

// One sentence, pinned while its words light up with the scroll. Without scroll timelines it is just a large sentence.
export default function Statement() {
  const words = [
    ...statement.lead.split(" ").map((word) => ({ word, accent: false })),
    ...statement.accent.split(" ").map((word) => ({ word, accent: true })),
  ];
  return (
    <section aria-label="How I work" className="say relative">
      <div className="say-pin page flex items-center py-20">
        <p className="mx-auto max-w-[20ch] text-center text-say">
          {words.map(({ word, accent }, i) => (
            <span key={i}>
              <span className={`say-word ${accent ? "text-signal" : ""}`} style={{ "--w": Math.round((i / words.length) * 70) } as React.CSSProperties}>{word}</span>{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
