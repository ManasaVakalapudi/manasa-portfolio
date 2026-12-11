import type { SimpleIcon } from "simple-icons";
import {
  siCss,
  siExpress,
  siFigma,
  siHtml5,
  siJavascript,
  siMongodb,
  siNextdotjs,
  siNodedotjs,
  siPython,
  siReact,
  siRedis,
  siTailwindcss,
  siTypescript,
} from "simple-icons";
import SectionHeading from "./SectionHeading";

type Tool = { name: string; icon?: SimpleIcon; color?: string };

// Design and front-end first, then the back-end/cloud stack.
// Brands whose logo is black/white are tinted with the theme foreground.
const tools: Tool[] = [
  { name: "Figma", icon: siFigma, color: "#F24E1E" },
  { name: "HTML5", icon: siHtml5, color: "#E34F26" },
  { name: "CSS3", icon: siCss, color: "#1572B6" },
  { name: "Tailwind CSS", icon: siTailwindcss, color: "#06B6D4" },
  { name: "JavaScript", icon: siJavascript, color: "#F7DF1E" },
  { name: "TypeScript", icon: siTypescript, color: "#3178C6" },
  { name: "React", icon: siReact, color: "#35B9E0" },
  { name: "Next.js", icon: siNextdotjs },
  { name: "Node.js", icon: siNodedotjs, color: "#5FA04E" },
  { name: "MongoDB", icon: siMongodb, color: "#47A248" },
  { name: "Express.js", icon: siExpress },
  { name: "Python", icon: siPython, color: "#3776AB" },
  { name: "Redis", icon: siRedis, color: "#DC382D" },
  { name: "AWS" },
];

function AwsLogo() {
  return (
    <svg viewBox="0 0 48 32" className="size-9" aria-hidden>
      <text
        x="24"
        y="15"
        textAnchor="middle"
        fontSize="15"
        fontWeight="700"
        fontFamily="Arial, sans-serif"
        fill="currentColor"
      >
        aws
      </text>
      <path
        d="M8 21c9 5 23 5 32 0"
        fill="none"
        stroke="#FF9900"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="m37 17 4 3-5 2" fill="none" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Tools() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <div className="flex items-end justify-between gap-4">
        <SectionHeading title="Tools & Technologies" />
        <p className="hidden text-xs text-primary-strong sm:block">
          Technologies I work with
        </p>
      </div>

      <ul className="mt-8 grid grid-cols-3 gap-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-7">
        {tools.map((tool) => (
          <li
            key={tool.name}
            className="flex flex-col items-center gap-2.5 rounded-xl border border-border bg-surface px-2 py-4 shadow-card transition hover:-translate-y-0.5 hover:border-primary"
          >
            <span className="flex h-9 items-center justify-center text-foreground">
              {tool.icon ? (
                <svg
                  viewBox="0 0 24 24"
                  className="size-8"
                  fill={tool.color ?? "currentColor"}
                  aria-hidden
                >
                  <path d={tool.icon.path} />
                </svg>
              ) : (
                <AwsLogo />
              )}
            </span>
            <span className="text-[11px] font-medium text-muted">
              {tool.name}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
