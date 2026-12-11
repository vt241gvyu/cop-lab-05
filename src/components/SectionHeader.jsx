export default function SectionHeader({ title, subtitle, children }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 px-4 pt-4 sm:px-6 sm:pt-6">
      <div>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="flex w-full flex-wrap items-end gap-3 sm:w-auto">{children}</div>
    </div>
  );
}
