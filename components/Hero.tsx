import { ArrowDown, ArrowRight } from "lucide-react";
import { hero, site } from "@/content/site";
import HeroFigure from "./HeroFigure";
import Magnetic from "./Magnetic";
import ModuleStack from "./ModuleStack";
import Wordmark from "./Wordmark";

const d = (ms: number) => ({ "--d": `${ms}ms` }) as React.CSSProperties;

// One full screen: what I do on the left, the module stack behind a full-width name. The stack opens up on scroll.
export default function Hero() {
  return (
    <section aria-labelledby="hero-title" className="page relative flex flex-col overflow-x-clip pb-4 pt-6 lg:min-h-[calc(100svh-3.5rem)]">
      <div className="enter relative z-10 flex flex-wrap items-center justify-between gap-3" style={d(0)}>
        <p className="label tnum">
          <span className="text-signal">000</span> · Record / {site.name}
        </p>
        <p className="stamp bg-paper text-posted">
          <span aria-hidden="true" className="dot pulse" />
          {hero.availability}
        </p>
      </div>

      <div className="hero-exit relative z-10 mt-10 lg:my-auto lg:w-[54%] lg:py-5">
        <h1 id="hero-title" className="text-headline">
          {hero.headlineLines.map((line, i) => (
            <span key={line} className="enter-line block" style={d(i * 70)}>
              {i === hero.headlineLines.length - 1 ? <span className="text-signal">{line}</span> : line}
            </span>
          ))}
        </h1>
        <p className="enter mt-6 max-w-[46ch] text-lead text-muted" style={d(260)}>{hero.intro}</p>
        <div className="enter mt-8 flex flex-wrap gap-3" style={d(340)}>
          <Magnetic>
            <a href="#contact" className="btn btn-primary">
              Hire me or start a project <ArrowRight size={18} aria-hidden="true" className="arrow" />
            </a>
          </Magnetic>
          <Magnetic>
            <a href="#work" className="btn btn-ghost">
              See the work <ArrowDown size={18} aria-hidden="true" className="arrow" />
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="enter relative mx-auto mt-10 aspect-[4/5] w-full max-w-[19rem] lg:absolute lg:bottom-20 lg:right-12 lg:top-20 lg:mt-0 lg:aspect-auto lg:w-[42%] lg:max-w-none" style={d(200)}>
        <HeroFigure>
          <ModuleStack className="h-full w-full overflow-visible" />
        </HeroFigure>
      </div>

      <Wordmark className="wordmark-enter relative z-10 -mt-6 lg:mt-0" />
      <p className="label relative z-10 mt-3 flex justify-between gap-4 border-t border-ink pt-3">
        <span>Fig. 1 · Modules I build on, as one system</span>
        <span aria-hidden="true" className="hidden motion-safe:sm:inline">Scroll to open it ↓</span>
      </p>
    </section>
  );
}
