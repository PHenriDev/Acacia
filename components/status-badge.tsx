import { Status, STATUS_CONFIG } from "@/lib/data";
import { cn } from "@/lib/utils";

export default function StatusBadge({ status }: { status: Status }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-full font-medium", STATUS_CONFIG[status].className)}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
      {status}
    </span>
  );
}
