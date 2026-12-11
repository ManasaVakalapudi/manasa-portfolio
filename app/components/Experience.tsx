import Image from "next/image";
import SectionHeading from "./SectionHeading";

const jobs = [
  {
    company: "Bosch Global Software Technologies",
    role: "Software Engineer",
    period: "Oct 2022 – Present",
    logo: "/logos/bosch.png",
    points: [
      "Built and maintained scalable web applications",
      "Worked on e-commerce and analytics solutions",
    ],
  },
  {
    company: "Axiom IO",
    role: "Intern",
    period: "Sep 2021 – May 2022",
    logo: "/logos/axiom.png",
    points: [
      "Worked on internal tools and automation",
      "Gained hands-on experience with React and Node.js",
    ],
  },
];

// Logos are flattened onto white, so the tile stays white in dark mode too.
function CompanyBadge({ logo, company }: { logo: string; company: string }) {
  return (
    <span className="relative z-10 block h-12 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-white shadow-card sm:h-14 sm:w-24">
      <Image
        src={logo}
        alt={`${company} logo`}
        fill
        sizes="96px"
        className="object-contain p-2.5"
      />
    </span>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <SectionHeading title="Work Experience" />

      <ol className="relative mt-8">
        <span
          aria-hidden
          className="absolute bottom-7 left-10 top-7 w-px bg-gradient-to-b from-primary to-border sm:left-12"
        />
        {jobs.map((job, i) => (
          <li
            key={job.company}
            className={`relative flex gap-5 py-5 ${
              i > 0 ? "border-t border-border" : ""
            }`}
          >
            <CompanyBadge logo={job.logo} company={job.company} />
            <div className="flex-1">
              <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-start">
                <div>
                  <h3 className="text-sm font-bold">{job.company}</h3>
                  <p className="mt-0.5 text-xs text-muted">{job.role}</p>
                </div>
                <p className="text-xs text-muted">{job.period}</p>
              </div>
              <ul className="mt-3 space-y-1.5 text-xs text-muted">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
