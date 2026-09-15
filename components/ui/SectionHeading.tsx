export function SectionHeading({
  children,
  id,
}: {
  children: React.ReactNode;
  id?: string;
}) {
  return (
    <h2 id={id} className="section-title mb-10 md:mb-14">
      {children}
    </h2>
  );
}
