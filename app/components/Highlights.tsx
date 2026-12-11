import {
  BookOpen,
  Dumbbell,
  GraduationCap,
  Heart,
  Music,
  Plane,
  type LucideIcon,
} from "lucide-react";

const interests = [
  { label: "Travel", Icon: Plane },
  { label: "Music", Icon: Music },
  { label: "Reading", Icon: BookOpen },
  { label: "Fitness", Icon: Dumbbell },
];

const cardClass =
  "rounded-2xl border border-border bg-surface p-5 shadow-card";

function CardTitle({
  Icon,
  title,
  className,
}: {
  Icon: LucideIcon;
  title: string;
  className: string;
}) {
  return (
    <h3 className={`flex items-center gap-2 text-sm font-bold ${className}`}>
      <Icon className="size-4" />
      {title}
    </h3>
  );
}

export default function Highlights() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="grid gap-5 md:grid-cols-2">
        <div className={cardClass}>
          <CardTitle
            Icon={GraduationCap}
            title="Education"
            className="text-primary-strong"
          />
          <p className="mt-4 text-xs font-semibold">B.Tech in Computer Science</p>
          <p className="mt-1 text-[11px] text-muted">S.R.K.R Engineering College</p>
          <p className="mt-1 text-[11px] text-muted">2018 – 2022 | CGPA: 8.86</p>
        </div>

        <div className={cardClass}>
          <CardTitle Icon={Heart} title="Beyond Work" className="text-accent" />
          <ul className="mt-4 grid grid-cols-4 gap-2">
            {interests.map(({ label, Icon }) => (
              <li
                key={label}
                className="flex flex-col items-center gap-1.5 text-[10px] text-muted"
              >
                <Icon className="size-5 text-foreground" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
