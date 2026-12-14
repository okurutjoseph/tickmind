import type { ReactNode } from "react";

export function PageHeader({
  title,
  description,
  descriptionSize = "13px",
  action,
}: {
  title: string;
  description?: string;
  descriptionSize?: string;
  action?: ReactNode;
}) {
  return (
    <header className="flex items-start justify-between gap-3 px-5 pb-2 pt-5">
      <div>
        <h1 className="text-[26px] font-semibold leading-tight text-foreground">
          {title}
        </h1>
        {description && (
          <p className="mt-1 text-foreground/60" style={{ fontSize: descriptionSize }}>
            {description}
          </p>
        )}
      </div>
      {action}
    </header>
  );
}
