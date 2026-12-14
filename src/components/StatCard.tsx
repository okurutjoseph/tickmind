export function StatCard({
  value,
  label,
  valueClassName,
  valueSize = "19px",
  labelSize = "10px",
}: {
  value: string;
  label: string;
  valueClassName?: string;
  valueSize?: string;
  labelSize?: string;
}) {
  return (
    <div className="shadow-card flex flex-col items-center justify-center gap-1 rounded-[19.04px] border border-border bg-card py-4">
      <span
        className={`font-extrabold ${valueClassName ?? "text-foreground"}`}
        style={{ fontSize: valueSize }}
      >
        {value}
      </span>
      <span
        className="font-medium tracking-wide text-muted-foreground"
        style={{ fontSize: labelSize }}
      >
        {label}
      </span>
    </div>
  );
}
