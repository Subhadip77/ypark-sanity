import { PhoneFrame } from "@/components/mockups/PhoneFrame";
import { SampleDataCaption } from "@/components/mockups/shared/SampleDataCaption";
import { MapPin } from "@/components/icons";
import { cn } from "@/lib/utils/cn";

/* YPark app preview mock: nearby lots with free bays and hourly price and a non-functional Book
   button. Preview for a coming-soon product; all figures are sample data. */
export function YParkSearchMock({ className }: { className?: string }) {
  const lots = [
    { name: "Central Mall parking", free: 18, price: "₹30" },
    { name: "Station road lot", free: 6, price: "₹20" },
    { name: "Market complex", free: 24, price: "₹25" },
  ];
  return (
    <figure className={cn("flex flex-col gap-2", className)}>
      <PhoneFrame label="YPark app preview: nearby parking lots with free bays and hourly price">
        <div className="flex h-full flex-col gap-4 px-4 pt-12 pb-4 font-sans">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-small font-semibold text-ink-900">
              <MapPin size={20} className="text-brand-600" />
              Nearby parking
            </span>
            <span className="rounded-full bg-slate-400/15 px-2 py-0.5 text-[10px] font-medium text-ink-700">
              Preview. Sample data.
            </span>
          </div>
          <div className="flex flex-col gap-2.5">
            {lots.map((lot) => (
              <div key={lot.name} className="rounded-md bg-mist p-3">
                <p className="text-small font-medium text-ink-900">
                  {lot.name}
                </p>
                <p className="mt-1 text-[11px] text-slate-500">
                  <span className="font-mono tabular-nums">{lot.free}</span>{" "}
                  free ·{" "}
                  <span className="font-mono tabular-nums">{lot.price}</span>{" "}
                  per hour
                </p>
                <button
                  type="button"
                  disabled
                  className="mt-2 inline-flex h-8 items-center rounded-sm bg-brand-600 px-3 text-[11px] font-medium text-white opacity-70"
                >
                  Book
                </button>
              </div>
            ))}
          </div>
        </div>
      </PhoneFrame>
      <SampleDataCaption preview />
    </figure>
  );
}
