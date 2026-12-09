export function SectionHeader({
  label,
  title,
  action,
}: {
  label: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-8 flex items-end justify-between gap-6">
      <div>
        <p className="code-label mb-3">{label}</p>
        <h2 className="font-display text-3xl md:text-4xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
