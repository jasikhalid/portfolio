import { skills } from "@/content/site";

const tools = skills.flatMap((group) => group.items).filter((item) => !item.includes(".") && item.length < 24);
const half = Math.ceil(tools.length / 2);

// Two rows of tool names sliding past each other. They only move while the page scrolls, and repeat the Stack section,
// so they are hidden from screen readers.
export default function ToolRows() {
  return (
    <div aria-hidden="true" className="slide-rows relative space-y-1 py-10 sm:space-y-3">
      {[tools.slice(0, half), tools.slice(half)].map((row, r) => (
        <p key={r} className={`text-say w-max whitespace-nowrap ${r ? "slide-right text-muted" : "slide-left"}`}>
          {[...row, ...row].map((item, i) => (
            <span key={i}>{item}<span className="px-[0.35em] font-mono font-normal text-signal">/</span></span>
          ))}
        </p>
      ))}
    </div>
  );
}
