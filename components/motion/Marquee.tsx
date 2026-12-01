import { cn } from "@/lib/cn";

/** Slow CSS marquee. Duplicated track for a seamless loop; pauses on hover; static under reduced motion. */
export function Marquee({ items, className }: { items: string[]; className?: string }) {
  const track = (hidden: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {items.map((item, i) => (
        <li key={`${item}-${i}`} className="flex items-center">
          <span className="display px-6 text-[clamp(1.5rem,1rem+2vw,2.75rem)] leading-none whitespace-nowrap">{item}</span>
          <span aria-hidden="true" className="block size-2.5 bg-lime" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className={cn("group relative overflow-hidden", className)}>
      <div className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused]">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}
