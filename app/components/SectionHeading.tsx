export default function SectionHeading({
  title,
  id,
}: {
  title: string;
  id?: string;
}) {
  return (
    <h2 id={id} className="flex items-center gap-3 text-xl font-bold sm:text-2xl">
      <span className="h-6 w-1 rounded-full bg-gradient-to-b from-primary to-accent" />
      {title}
    </h2>
  );
}
