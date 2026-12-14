import { Inbox } from "lucide-react";

interface EmptyStateProps {
  title: string;
  description: string;
  action?: React.ReactNode;
}

export function EmptyState({ title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border-subtle bg-ivory/40 px-6 py-12 text-center">
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-primary/10 text-primary">
        <Inbox className="h-5 w-5" />
      </div>
      <h4 className="font-serif text-lg font-semibold text-foreground">{title}</h4>
      <p className="mt-1 max-w-md text-sm text-foreground/65">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
