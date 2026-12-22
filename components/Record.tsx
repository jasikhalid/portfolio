import { site, stages } from "@/content/site";

const fields = [
  { label: "Role", value: site.role },
  { label: "At", value: site.employer.name },
  { label: "Based in", value: "Manjeri, Kerala" },
  { label: "Open to", value: "Kerala, the Gulf, remote" },
];

// The facts a recruiter looks for first, laid out like the top of an Odoo form.
export default function Record() {
  const last = stages.length - 1;
  return (
    <section aria-label="At a glance" className="page relative pb-10 pt-14 sm:pt-20">
      <dl className="reveal grid grid-cols-2 gap-px border-y border-rule bg-rule lg:grid-cols-4">
        {fields.map((field) => (
          <div key={field.label} className="tint-cell bg-paper py-4 pr-4 [&:nth-child(even)]:pl-4 lg:[&:not(:first-child)]:pl-4">
            <dt className="tint-key label">{field.label}</dt>
            <dd className="mt-1.5 font-medium leading-snug">{field.value}</dd>
          </div>
        ))}
      </dl>

      {/* Career as an Odoo statusbar: the last stage is the current one. */}
      <div className="reveal mt-8">
        <p className="label">Career stage</p>
        <ol className="mt-3 grid grid-cols-2 gap-1 sm:flex">
          {stages.map((stage, i) => (
            <li
              key={stage.id}
              aria-current={i === last ? "step" : undefined}
              className={`chevron flex min-h-14 flex-1 flex-col justify-center px-4 py-2 ${i === last ? "bg-ink text-paper" : "bg-sunken"}`}
            >
              <span className="text-sm font-medium leading-tight">{stage.label}</span>
              <span className={`tnum font-mono text-xs ${i === last ? "text-paper" : "text-muted"}`}>{stage.period}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
