import { site } from "@/content/site";

// The name set edge to edge, one letter at a time. Decorative: the name is always in the header and copy as real text.
export default function Wordmark({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`wordmark ${className}`}>
      <p>
        {[...site.name].map((letter, i) => (
          <span key={i} style={{ "--l": i } as React.CSSProperties}>{letter === " " ? "\u00a0" : letter}</span>
        ))}
      </p>
    </div>
  );
}
