"use client";

import { CloudRain, Flame, Waves } from "lucide-react";
import { Slider } from "@/components/ui/slider";
import { SOUNDSCAPE_CHANNELS, type SoundscapeChannel } from "@/lib/soundscape";
import { cn } from "@/lib/utils";
import { useSoundscape } from "@/store/soundscape";

const ICONS: Record<SoundscapeChannel, typeof CloudRain> = { rain: CloudRain, fire: Flame, waves: Waves };

export function SoundscapeMixer({ className }: { className?: string }) {
  const volumes = useSoundscape((s) => s.volumes);
  const { setVolume, toggle, stopAll } = useSoundscape.getState();
  const anyOn = Object.values(volumes).some((v) => v > 0);

  return (
    <section className={cn("panel rounded-2xl p-5", className)} aria-labelledby="soundscape-title">
      <div className="flex items-baseline justify-between">
        <h2 id="soundscape-title" className="font-display text-lg font-semibold text-foreground">
          Âm thanh môi trường
        </h2>
        {anyOn && (
          <button className="-my-2 min-h-11 px-2 text-sm text-muted hover:text-foreground" onClick={stopAll}>
            Tắt tất cả
          </button>
        )}
      </div>
      <p className="mt-1 text-xs text-muted">Bật tiếng mưa, tiếng lửa hay tiếng sóng trong lúc đọc.</p>
      <ul className="mt-4 space-y-3">
        {SOUNDSCAPE_CHANNELS.map(({ id, label }) => {
          const Icon = ICONS[id];
          const on = volumes[id] > 0;
          return (
            <li key={id} className="flex items-center gap-3">
              <button
                onClick={() => toggle(id)}
                aria-pressed={on}
                aria-label={on ? `Tắt ${label}` : `Bật ${label}`}
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-500",
                  on
                    ? "border-secondary/40 bg-secondary/15 text-secondary "
                    : "border-border text-muted hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
              </button>
              <div className="min-w-0 flex-1">
                <p className={cn("text-sm", on ? "text-foreground" : "text-muted")}>{label}</p>
                <Slider
                  aria-label={`Âm lượng ${label}`}
                  className="mt-0.5"
                  min={0}
                  max={1}
                  step={0.01}
                  value={[volumes[id]]}
                  onValueChange={([v]) => setVolume(id, v)}
                />
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
