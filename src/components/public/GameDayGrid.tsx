import Image from "next/image";
import type { GameDayPoster } from "@/lib/game-day";

export function GameDayGrid({ games }: { games: GameDayPoster[] }) {
  if (games.length === 0) return null;
  return (
    <ul className="grid min-w-0 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {games.map((g) => (
        <li
          key={g.src}
          className="min-w-0 overflow-hidden rounded-2xl border border-electric-blue/20 bg-[#020a18]/60"
        >
          <a href={g.src} target="_blank" rel="noopener noreferrer" className="block">
            <Image
              src={g.src}
              alt={`Game Day: ${g.title}, ${g.time}, ${g.date}`}
              width={900}
              height={1300}
              sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw"
              className="h-auto w-full"
            />
          </a>
          <div className="px-4 py-3 text-sm">
            <p className="font-semibold text-ice-white">{g.title}</p>
            <p className="mt-0.5 text-xs text-cool-grey">
              {g.time} · {g.date} · {g.division}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
