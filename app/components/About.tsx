import AboutMore from "./AboutMore";
import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8">
      <SectionHeading title="About Me" />

      <div className="mt-8">
        <p className="leading-7 text-muted">
          I&apos;m a Software Developer with 4 years of experience designing and
          building modern, scalable, and high-performance web applications.
          I&apos;ve worked on e-commerce, analytics dashboards, and enterprise
          solutions, shaping interfaces in Figma and bringing them to life with
          React, Next.js, Node.js, MongoDB, and cloud technologies.
        </p>
        <p className="mt-4 leading-7 text-muted">
          I put the user first in everything I build. I work through user
          research, wireframes, prototypes, and design systems, with a focus on
          usability, accessibility, and responsive design, so interfaces feel
          intuitive and move smoothly from design to code.
        </p>
        <AboutMore />
      </div>
    </section>
  );
}
