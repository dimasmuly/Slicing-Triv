export function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="section-title">
      <span>{children}</span>
    </h2>
  );
}
