export function SectionHeader({
  index,
  title,
  action,
}: {
  index: string;
  title: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-10 flex items-end justify-between gap-6 border-b border-line pb-5">
      <div>
        <p className="eyebrow mb-3">{index}</p>
        <h2 className="font-display text-4xl tracking-tight text-ivory md:text-5xl">{title}</h2>
      </div>
      {action}
    </div>
  );
}
