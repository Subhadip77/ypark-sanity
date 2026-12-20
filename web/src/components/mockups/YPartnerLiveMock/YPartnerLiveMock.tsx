import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import { SampleDataCaption } from "@/components/mockups/shared/SampleDataCaption";
import { ArrowUpRight, Car, ParkingBay } from "@/components/icons";
import { cn } from "@/lib/utils/cn";

/* YPartner live mock: only shipped features: today's collection, occupancy ring, recent entries
   and exits. No visitor passes, no forecasts (doc 04, section 9). All figures are sample data. */
export function YPartnerLiveMock({ className }: { className?: string }) {
  const entries = [
    { plate: "WB 02 AB 1234", time: "10:42", type: "Entry" },
    { plate: "WB 06 CD 5678", time: "10:31", type: "Exit" },
    { plate: "WB 04 EF 9012", time: "10:18", type: "Entry" },
  ];
  return (
    <figure className={cn("flex flex-col gap-2", className)}>
      <PhoneFrame label="YPartner app screen: today's collection, occupancy and recent entries">
        <div className="flex h-full flex-col gap-4 px-4 pt-12 pb-4 font-sans">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-small font-semibold text-ink-900">
              <ParkingBay size={20} className="text-brand-600" />
              YPartner
            </span>
            <span className="rounded-full bg-slate-400/15 px-2 py-0.5 text-[10px] font-medium text-ink-700">
              Sample data
            </span>
          </div>
          <div>
            <p className="text-micro text-slate-500">Today&apos;s collection</p>
            <p className="font-mono text-2xl font-semibold tracking-tight text-ink-900 tabular-nums">
              ₹12,600
            </p>
          </div>
          <div className="flex items-center gap-4 rounded-md bg-mist p-3">
            <svg viewBox="0 0 44 44" width="52" height="52" aria-hidden="true">
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="var(--color-brand-100)"
                strokeWidth="6"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="var(--color-brand-600)"
                strokeWidth="6"
                strokeLinecap="round"
                strokeDasharray="113"
                strokeDashoffset="34"
                transform="rotate(-90 22 22)"
              />
            </svg>
            <div>
              <p className="text-small font-medium text-ink-900">Occupancy</p>
              <p className="font-mono text-small text-slate-500 tabular-nums">
                42 of 60 bays
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-micro font-medium text-slate-500">
              Recent entries and exits
            </p>
            {entries.map((entry) => (
              <div
                key={entry.plate}
                className="flex items-center justify-between rounded-sm bg-mist px-2.5 py-2"
              >
                <span className="flex items-center gap-2">
                  {entry.type === "Entry" ? (
                    <Car size={20} className="text-brand-600" />
                  ) : (
                    <ArrowUpRight size={20} className="text-slate-500" />
                  )}
                  <span className="flex flex-col">
                    <span className="font-mono text-[11px] font-medium text-ink-900">
                      {entry.plate}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      {entry.type}
                    </span>
                  </span>
                </span>
                <span className="font-mono text-[11px] text-slate-500 tabular-nums">
                  {entry.time}
                </span>
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>
      <SampleDataCaption />
    </figure>
  );
}
