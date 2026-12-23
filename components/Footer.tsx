import { site } from "@/content/site";
import Wordmark from "./Wordmark";

export default function Footer() {
  return (
    <footer className="invert-tone relative">
      <div className="page pb-8 pt-16">
        <Wordmark className="rise" />
        <div className="mt-3 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink pt-3">
          <p className="label tnum">© {new Date().getFullYear()} {site.name} · {site.location.label}</p>
          <p className="label hidden sm:block">Built with Next.js · Set in Geist</p>
          <a href="#top" className="label flex min-h-11 items-center hover:text-ink">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
