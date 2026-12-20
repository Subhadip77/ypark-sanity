import { BrowserFrame } from "@/components/mockups/BrowserFrame";
import { SampleDataCaption } from "@/components/mockups/shared/SampleDataCaption";
import { cn } from "@/lib/utils/cn";

/* YAdmin preview mock: zone cards with occupancy bars and revenue per zone, plus a simple zone
   grid made of bay-like cells. Preview for a coming-soon product; all figures are sample data. */
export function YAdminZonesMock({ className }: { className?: string }) {
  const zones = [
    { name: "Zone A", occupancy: 72, revenue: "₹18,400" },
    { name: "Zone B", occupancy: 48, revenue: "₹9,200" },
    { name: "Zone C", occupancy: 85, revenue: "₹21,750" },
  ];
  const cells = [72, 48, 85, 60, 35, 78, 52, 90, 44, 66, 30, 58];
  return (
    <figure className={cn("flex flex-col gap-2", className)}>
      <BrowserFrame label="YAdmin preview: zone cards with occupancy, revenue and a zone grid">
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-small font-semibold text-ink-900">Zones</p>
            <span className="rounded-full bg-slate-400/15 px-2 py-0.5 text-[10px] font-medium text-ink-700">
              Preview. Sample data.
            </span>
          </div>
          <div className="grid gap-2 sm:grid-cols-3">
            {zones.map((zone) => (
              <div key={zone.name} className="rounded-md bg-mist p-3">
                <p className="text-small font-medium text-ink-900">
                  {zone.name}
                </p>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-brand-100">
                  <div
                    className="h-full rounded-full bg-brand-600"
                    style={{ width: `${zone.occupancy}%` }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-slate-500 tabular-nums">
                  <span>{zone.occupancy}% full</span>
                  <span>{zone.revenue}</span>
                </div>
              </div>
            ))}
          </div>
          <div
            className="grid grid-cols-6 gap-1.5 rounded-md bg-ink-900 p-3"
            aria-hidden="true"
          >
            {cells.map((fill, index) => (
              <div
                key={index}
                className="aspect-[5/9] rounded-xs border border-white/10"
                style={{
                  background: `color-mix(in srgb, var(--color-brand-300) ${fill}%, transparent)`,
                }}
              />
            ))}
          </div>
        </div>
      </BrowserFrame>
      <SampleDataCaption preview />
    </figure>
  );
}
