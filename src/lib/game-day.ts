export type GameDayPoster = {
  src: string;
  title: string;
  time: string;
  date: string;
  division: string;
  /** School slugs shown on this game (used to place the poster on team pages). */
  schools: string[];
};

const DIR = "/league-assets/game-day";
const SAT = "Saturday, December 19, 2026";
const SUN = "Sunday, December 20, 2026";
const D56 = "5th/6th Grade Division";
const D34 = "3rd/4th Grade Division";

/** Game Day posters, in play order. Add new posters by appending a row and a file in public/league-assets/game-day. */
export const GAME_DAY_POSTERS: GameDayPoster[] = [
  { src: `${DIR}/sat-0800-bellwood6-po6.webp`, title: "Bellwood 6th Grade Blue vs P-O 6th Grade", time: "8:00 AM", date: SAT, division: D56, schools: ["bellwood-antis", "philipsburg-osceola"] },
  { src: `${DIR}/sat-0845-po6-mo-valley.webp`, title: "P-O 6th Grade vs Mo Valley", time: "8:45 AM", date: SAT, division: D56, schools: ["philipsburg-osceola", "moshannon-valley"] },
  { src: `${DIR}/sat-0930-mo-valley-punxsutawney.webp`, title: "Mo Valley vs Punxsutawney", time: "9:30 AM", date: SAT, division: D56, schools: ["moshannon-valley", "punxsutawney"] },
  { src: `${DIR}/sat-1015-punxsutawney-bellwood6.webp`, title: "Punxsutawney vs Bellwood 6th Grade Blue", time: "10:15 AM", date: SAT, division: D56, schools: ["punxsutawney", "bellwood-antis"] },
  { src: `${DIR}/sat-1100-clearfield-tyrone.webp`, title: "Clearfield vs Tyrone", time: "11:00 AM", date: SAT, division: D56, schools: ["clearfield", "tyrone"] },
  { src: `${DIR}/sat-1145-tyrone-po5.webp`, title: "Tyrone vs P-O 5th Grade", time: "11:45 AM", date: SAT, division: D56, schools: ["tyrone", "philipsburg-osceola"] },
  { src: `${DIR}/sat-1230-po5-west-branch6.webp`, title: "P-O 5th Grade vs West Branch 6th Grade", time: "12:30 PM", date: SAT, division: D56, schools: ["philipsburg-osceola", "west-branch"] },
  { src: `${DIR}/sat-1315-west-branch6-clearfield.webp`, title: "West Branch 6th Grade vs Clearfield", time: "1:15 PM", date: SAT, division: D56, schools: ["west-branch", "clearfield"] },
  { src: `${DIR}/sun-0900-po3-mo-valley-black.webp`, title: "P-O 3rd Grade vs Mo Valley Black 3rd Grade", time: "9:00 AM", date: SUN, division: D34, schools: ["philipsburg-osceola", "moshannon-valley"] },
  { src: `${DIR}/sun-0945-mo-valley-black-yellow.webp`, title: "Mo Valley Black 3rd Grade vs Mo Valley Yellow 4th Grade", time: "9:45 AM", date: SUN, division: D34, schools: ["moshannon-valley"] },
  { src: `${DIR}/sun-1030-po3-mo-valley-yellow.webp`, title: "P-O 3rd Grade vs Mo Valley Yellow 4th Grade", time: "10:30 AM", date: SUN, division: D34, schools: ["philipsburg-osceola", "moshannon-valley"] },
  { src: `${DIR}/sun-1115-west-branch4-clearfield.webp`, title: "West Branch 4th Grade vs Clearfield Country Butcher", time: "11:15 AM", date: SUN, division: D34, schools: ["west-branch", "clearfield"] },
  { src: `${DIR}/sun-1245-west-branch4-mifflin-purple.webp`, title: "West Branch 4th Grade vs Mifflin County 4th Grade Purple", time: "12:45 PM", date: SUN, division: D34, schools: ["west-branch", "mifflin-county"] },
  { src: `${DIR}/sun-1330-bellwood4-mifflin.webp`, title: "Bellwood 4th Grade vs Mifflin County Huskies", time: "1:30 PM", date: SUN, division: D34, schools: ["bellwood-antis", "mifflin-county"] },
  { src: `${DIR}/sun-1415-mifflin-punxsutawney4.webp`, title: "Mifflin County Huskies vs Punxsutawney 4th Grade", time: "2:15 PM", date: SUN, division: D34, schools: ["mifflin-county", "punxsutawney"] },
  { src: `${DIR}/sun-1500-bellwood4-po4.webp`, title: "Bellwood 4th Grade vs P-O 4th Grade", time: "3:00 PM", date: SUN, division: D34, schools: ["bellwood-antis", "philipsburg-osceola"] },
  { src: `${DIR}/sun-1545-punxsutawney4-po4.webp`, title: "Punxsutawney 4th Grade vs P-O 4th Grade", time: "3:45 PM", date: SUN, division: D34, schools: ["punxsutawney", "philipsburg-osceola"] },
];

export function gameDayForSchool(slug: string): GameDayPoster[] {
  return GAME_DAY_POSTERS.filter((g) => g.schools.includes(slug));
}

export function groupGameDayByDate(posters: GameDayPoster[]): { date: string; games: GameDayPoster[] }[] {
  const groups: { date: string; games: GameDayPoster[] }[] = [];
  for (const g of posters) {
    const last = groups[groups.length - 1];
    if (last && last.date === g.date) last.games.push(g);
    else groups.push({ date: g.date, games: [g] });
  }
  return groups;
}
