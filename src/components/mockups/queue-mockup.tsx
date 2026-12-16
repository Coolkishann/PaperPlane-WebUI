import { Badge } from "@/components/ui/badge";
import { Send } from "lucide-react";

const ROWS = [
  { name: "Aurora Health", area: "Mumbai", status: "sent" as const },
  { name: "Northwind Labs", area: "Remote", status: "sending" as const },
  { name: "Kestrel Systems", area: "Pune", status: "pending" as const },
  { name: "Bluepeak Studio", area: "Bengaluru", status: "pending" as const },
];

const STATUS_STYLE: Record<string, string> = {
  sent: "bg-positive-soft text-positive",
  sending: "bg-accent-soft text-primary",
  pending: "bg-muted text-text-2",
};

export function QueueMockup() {
  return (
    <div className="w-full overflow-hidden rounded-xl border border-border">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <span className="flex size-6 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Send className="size-3" strokeWidth={2.5} />
          </span>
          <span className="text-xs font-medium text-text-2">Auto-send queue</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="size-2 rounded-full bg-negative/60" />
          <span className="size-2 rounded-full bg-warning/60" />
          <span className="size-2 rounded-full bg-positive/60" />
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 border-b border-border px-4 py-3 text-center">
        <div>
          <p className="font-mono text-lg font-semibold text-text-1">2</p>
          <p className="text-[11px] text-text-3">Sent today</p>
        </div>
        <div>
          <p className="font-mono text-lg font-semibold text-text-1">1</p>
          <p className="text-[11px] text-text-3">Sending</p>
        </div>
        <div>
          <p className="font-mono text-lg font-semibold text-text-1">00:24</p>
          <p className="text-[11px] text-text-3">Next send</p>
        </div>
      </div>

      <div className="divide-y divide-border">
        {ROWS.map((row) => (
          <div key={row.name} className="flex items-center justify-between px-4 py-2.5">
            <div>
              <p className="text-sm font-medium text-text-1">{row.name}</p>
              <p className="text-xs text-text-3">{row.area}</p>
            </div>
            <Badge className={`${STATUS_STYLE[row.status]} border-0`} variant="outline">
              {row.status}
            </Badge>
          </div>
        ))}
      </div>

      <div className="border-t border-border px-4 py-3">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
          <div className="h-full w-[38%] rounded-full bg-primary" />
        </div>
        <p className="mt-2 text-[11px] text-text-3">38% of ready-to-send companies queued</p>
      </div>
    </div>
  );
}
