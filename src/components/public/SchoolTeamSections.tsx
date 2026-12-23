import Link from "next/link";
import { ContentImage, ScheduleImageGrid } from "@/components/public/ContentImage";
import {
  PLAYER_OF_GAME_PROCESS_HTML,
  TESTIMONIALS_BLURB,
} from "@/lib/league-copy";
import { GameDayGrid } from "@/components/public/GameDayGrid";
import { gameDayForSchool } from "@/lib/game-day";
import { extraGameWeeks, gameLinksForSchool } from "@/lib/game-links";
import { TeamFormLinks } from "@/components/public/TeamFormLinks";
import { getCms } from "@/lib/cms/content";
import { schoolMedia } from "@/lib/cms/school-media";
import { contactCoachLinesFromConfig } from "@/lib/school-coaches";
import type { JsonDoc } from "@/lib/services/league";

const WEEKLY_PLACEHOLDERS = ["Week #1", "Week #2", "Week #3", "Week #4", "Week #5"];

export async function SchoolTeamSections({
  school,
  seasonSlug,
  schoolTeams,
  resources,
}: {
  school: JsonDoc;
  seasonSlug: string;
  schoolTeams: JsonDoc[];
  resources: JsonDoc[];
}) {
  const slug = String(school.slug);
  const media = schoolMedia(await getCms(), slug);
  const teamImg = media.team;
  const schedules = media.schedules;

  const managedCoaches = school.coachesManaged
    ? ((school.coachBlocks as { name?: string; label?: string; email?: string }[] | undefined) ?? []).map((c) => ({
        name: c.name ?? "Coach",
        division: c.label?.trim() ?? "",
        email: c.email?.trim() ?? "",
      }))
    : null;
  const configuredCoaches = managedCoaches ?? contactCoachLinesFromConfig(slug);
  const coachLines =
    configuredCoaches ??
    schoolTeams.flatMap((t) => {
      const coaches =
        (t.coaches as { name?: string; role?: string; email?: string }[] | undefined) ?? [];
      const div = String((t.divisionId as { displayName?: string })?.displayName ?? "");
      return coaches.map((c) => ({
        name: c.name ?? "Coach",
        division: c.role?.trim() ? c.role : div,
        email: c.email?.trim() ?? "",
      }));
    });

  const uniqueCoaches = [
    ...new Map(coachLines.map((c) => [`${c.name}|${c.division}`, c])).values(),
  ];

  return (
    <div className="not-prose space-y-12">
      {teamImg && (
        <section className="max-w-md">
          <h2 className="font-display text-xl uppercase text-ice-white">Team</h2>
          <div className="mt-4">
            <ContentImage
              src={teamImg}
              alt={`${school.name} team photo`}
              size="schoolTeamFill"
              frameClassName="!mx-0"
            />
          </div>
        </section>
      )}

      <section>
        <h2 className="font-display text-xl uppercase text-ice-white">Contact</h2>
        {uniqueCoaches.length === 0 ? (
          <p className="mt-2 text-cool-grey">Coach information coming soon.</p>
        ) : (
          <ul className="mt-3 space-y-2 text-cool-grey">
            {uniqueCoaches.map((c) => (
              <li key={`${c.name}|${c.division}`}>
                <span className="font-semibold text-ice-white">Coach:</span> {c.name}
                {c.division ? <span className="text-sm"> ({c.division})</span> : null}
                {c.email ? (
                  <>
                    {" "}
                    <a
                      href={`mailto:${c.email}`}
                      className="text-sm text-electric-blue hover:underline"
                    >
                      {c.email}
                    </a>
                  </>
                ) : null}
              </li>
            ))}
          </ul>
        )}
        {school.programLink ? (
          <p className="mt-4">
            <a
              href={String(school.programLink)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-electric-blue hover:underline"
            >
              Program page ↗
            </a>
          </p>
        ) : null}
      </section>

      <TeamFormLinks resources={resources} />

      <section>
        <h2 className="font-display text-xl uppercase text-ice-white">Weekly forms by week</h2>
        <p className="mt-2 text-sm text-cool-grey">
          Use the weekly forms above when your coach opens them for each league day.
        </p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {[...WEEKLY_PLACEHOLDERS, ...extraGameWeeks(slug, WEEKLY_PLACEHOLDERS)].map((w) => {
            const games = gameLinksForSchool(slug, w);
            return (
              <li
                key={w}
                className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-cool-grey"
              >
                <span className="font-semibold text-ice-white">{w}</span>
                {games.length > 0 ? (
                  <ul className="mt-2 space-y-2">
                    {games.map((g) => (
                      <li key={g.url}>
                        <a
                          href={g.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-electric-blue hover:underline"
                        >
                          Watch: {g.title} ↗
                        </a>
                        {g.date ? <span className="block text-xs">{g.date}</span> : null}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <span className="mt-1 block text-xs">Links posted when the week is active.</span>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      {gameDayForSchool(slug).length > 0 ? (
        <section>
          <h2 className="font-display text-xl uppercase text-ice-white">Game Day</h2>
          <div className="mt-4">
            <GameDayGrid games={gameDayForSchool(slug)} />
          </div>
        </section>
      ) : null}

      <section>
        <h2 className="font-display text-xl uppercase text-ice-white">Player of the Game</h2>
        <div
          className="prose prose-invert mt-4 max-w-none text-sm text-cool-grey"
          dangerouslySetInnerHTML={{ __html: PLAYER_OF_GAME_PROCESS_HTML }}
        />
      </section>

      <section>
        <div
          className="prose prose-invert max-w-none text-sm"
          dangerouslySetInnerHTML={{ __html: TESTIMONIALS_BLURB }}
        />
        <Link href="/testimonials" className="mt-2 inline-block text-electric-blue hover:underline">
          Testimonials →
        </Link>
      </section>

      <section>
        <h2 className="font-display text-xl uppercase text-ice-white">Schedule — {seasonSlug} season</h2>
        {schedules.length > 0 ? (
          <div className="mt-4 min-w-0 w-full">
            <ScheduleImageGrid images={schedules} altPrefix={`${school.name} schedule`} posterLayout="page" />
          </div>
        ) : (
          <p className="mt-2 text-cool-grey">Schedule images coming soon.</p>
        )}
        <Link href="/schedules" className="mt-4 inline-block text-sm text-electric-blue hover:underline">
          League schedules &amp; standings →
        </Link>
      </section>
    </div>
  );
}
