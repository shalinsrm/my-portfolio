import { cn } from "@/lib/utils";
import {
  AlertTriangle,
  CheckCircle2,
  Info,
  Lightbulb,
  type LucideIcon,
  TriangleAlert,
} from "lucide-react";
import { ReactNode } from "react";

type CalloutType = "info" | "important" | "warning" | "note" | "tip";

const config: Record<
  CalloutType,
  { icon: LucideIcon; label: string; className: string; accent: string }
> = {
  info: {
    icon: Info,
    label: "Info",
    className: "border-sky-500/40 bg-sky-500/5",
    accent: "text-sky-400",
  },
  important: {
    icon: TriangleAlert,
    label: "Important",
    className: "border-violet-500/40 bg-violet-500/5",
    accent: "text-violet-400",
  },
  warning: {
    icon: AlertTriangle,
    label: "Warning",
    className: "border-amber-500/40 bg-amber-500/5",
    accent: "text-amber-400",
  },
  tip: {
    icon: Lightbulb,
    label: "Tip",
    className: "border-emerald-500/40 bg-emerald-500/5",
    accent: "text-emerald-400",
  },
  note: {
    icon: CheckCircle2,
    label: "Note",
    className: "border-border bg-muted/30",
    accent: "text-muted-foreground",
  },
};

interface Props {
  type?: CalloutType;
  title?: string;
  children: ReactNode;
}

export default function Callout({ type = "info", title, children }: Props) {
  const { icon: Icon, label, className, accent } = config[type] ?? config.info;

  return (
    <div
      className={cn(
        "my-6 rounded-lg border-l-4 px-5 py-4 [&>*:first-child]:mt-0 [&>*:last-child]:mb-0",
        className,
      )}
    >
      <div
        className={cn(
          "mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wide",
          accent,
        )}
      >
        <Icon className="size-4" aria-hidden="true" />
        {title ?? label}
      </div>
      <div className="text-sm [&_p]:my-2 [&_p:first-child]:mt-0 [&_p:last-child]:mb-0">
        {children}
      </div>
    </div>
  );
}
