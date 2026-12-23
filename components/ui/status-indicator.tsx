import { CircleCheck, Lock } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Icon, PlayCircleFilled, ProgressRing } from "./icon";

export type Status = "in-progress" | "completed" | "now-playing" | "locked";

const config: Record<Status, { label: string; icon: ReactNode }> = {
  "in-progress": {
    label: "In Progress",
    icon: <ProgressRing size={18} className="text-primary-500" />,
  },
  completed: {
    label: "Completed",
    icon: <Icon icon={CircleCheck} size={18} className="text-success-500" />,
  },
  "now-playing": {
    label: "Now Playing",
    icon: <PlayCircleFilled size={18} className="text-primary-500" />,
  },
  locked: {
    label: "Locked",
    icon: <Icon icon={Lock} size={18} className="text-neutral-700" />,
  },
};

export function StatusIndicator({
  status,
  label,
  className,
}: {
  status: Status;
  /** Overrides the default label for the status. */
  label?: string;
  className?: string;
}) {
  const { label: defaultLabel, icon } = config[status];
  return (
    <span className={cn("inline-flex items-center gap-2 text-small font-medium text-neutral-900", className)}>
      {icon}
      {label ?? defaultLabel}
    </span>
  );
}
