export type GameLink = {
  week: string;
  title: string;
  url: string;
  date?: string;
};

const PO_VS_PO: GameLink = {
  week: "Week #1",
  title: "PO 6th vs PO 5th (Game 8 AM)",
  url: "https://youtu.be/2I8nO9iYC6c",
};
const PO_WEEK3: GameLink = {
  week: "Week #3",
  title: "P-O Game",
  url: "https://youtu.be/kekvFVqTkfY",
};
const PO3_VS_MO_VALLEY: GameLink = {
  week: "Week #3",
  title: "P-O 3rd Grade vs Mo Valley",
  url: "https://youtu.be/G3uBR4vNv2g",
  date: "12-20-26",
};
const MO_VALLEY_3RD_VS_4TH: GameLink = {
  week: "Week #3",
  title: "Mo Valley 3rd Grade vs Mo Valley 4th Grade",
  url: "https://youtu.be/suX3nzT-0e0",
  date: "12-20-26",
};
const PO3_VS_MO_VALLEY_4TH: GameLink = {
  week: "Week #3",
  title: "P-O 3rd Grade vs Mo Valley 4th Grade",
  url: "https://youtu.be/-ZnwUPzN7VQ",
  date: "12-20-26",
};
const WEST_BRANCH_VS_CLEARFIELD_4TH: GameLink = {
  week: "Week #3",
  title: "West Branch vs Clearfield 4th Grade",
  url: "https://youtu.be/Qs6m9_Kpf1o",
  date: "12-20-26",
};
const CLEARFIELD_VS_MIFFLIN_PURPLE: GameLink = {
  week: "Week #3",
  title: "Clearfield Country Butcher vs Mifflin County 4th Grade Purple",
  url: "https://youtu.be/eeLZ_Bda-U0",
  date: "12-20-26",
};
const WEST_BRANCH_4TH_VS_MIFFLIN: GameLink = {
  week: "Week #3",
  title: "West Branch 4th Grade vs Mifflin County",
  url: "https://youtu.be/5ymyPB0wOSE",
  date: "12-20-26",
};
const BELLWOOD_4TH_VS_MIFFLIN: GameLink = {
  week: "Week #3",
  title: "Bellwood 4th Grade vs Mifflin County Huskies",
  url: "https://youtu.be/1UG8vSPuO1Q",
  date: "12-20-26",
};
const MIFFLIN_VS_PUNXY_4TH: GameLink = {
  week: "Week #3",
  title: "Mifflin County Huskies vs Punxsutawney 4th Grade",
  url: "https://youtu.be/XVjDpiMSdSA",
  date: "12-20-26",
};
const CLEARFIELD_VS_TYRONE_6TH: GameLink = {
  week: "Week #3",
  title: "Clearfield vs Tyrone 6th Grade",
  url: "https://youtu.be/RTCKS7E6378",
  date: "12-19-26",
};
const BELLWOOD_VS_PUNXY_6TH: GameLink = {
  week: "Week #3",
  title: "Bellwood vs Punxsutawney 6th Grade",
  url: "https://youtu.be/eDmFpzkDNOA",
  date: "12-19-26",
};
const PO5_VS_WEST_BRANCH: GameLink = {
  week: "Week #3",
  title: "P-O 5th Grade vs West Branch",
  url: "https://youtu.be/OzaAVKbe-OY",
  date: "12-19-26",
};
const CLEARFIELD_VS_WEST_BRANCH_6TH: GameLink = {
  week: "Week #3",
  title: "Clearfield vs West Branch 6th Grade",
  url: "https://youtu.be/DcCJCLQsjiI",
  date: "12-19-26",
};
const TYRONE_VS_PO5: GameLink = {
  week: "Week #3",
  title: "Tyrone vs P-O 5th Grade",
  url: "https://youtu.be/0ttH-SanFzQ",
  date: "12-19-26",
};
const CLEARFIELD_VS_PUNXY: GameLink = {
  week: "Week #1",
  title: "Clearfield 6th vs Punxsutawney (Game 9 AM)",
  url: "https://youtu.be/DRsWtNoR4Ak",
};
const WEST_BRANCH_VS_BELLWOOD: GameLink = {
  week: "Week #1",
  title: "West Branch 6th vs Bellwood 6th Grade Blue (Coach Aaron Gray)",
  url: "https://youtu.be/5kaCyQsWKyA",
};
const TYRONE_VS_BELLWOOD: GameLink = {
  week: "Week #1",
  title: "Tyrone vs Bellwood 6th Grade Blue (Coach Aaron Gray)",
  url: "https://youtu.be/QI7SRfSjqsQ",
  date: "11-21-26",
};
const TYRONE_VS_MO_VALLEY: GameLink = {
  week: "Week #1",
  title: "Tyrone vs Mo Valley",
  url: "https://youtu.be/G5anpIl_oTc",
  date: "11-21-26",
};
const WEST_BRANCH_VS_MO_VALLEY: GameLink = {
  week: "Week #1",
  title: "West Branch vs Mo Valley",
  url: "https://youtu.be/sR-XYlT-Ig0",
  date: "11-21-26",
};

/** Game replay links shown on each school's team page, keyed by school slug. */
export const GAME_LINKS_BY_SCHOOL: Record<string, GameLink[]> = {
  "philipsburg-osceola": [PO_VS_PO, PO_WEEK3, PO3_VS_MO_VALLEY, PO3_VS_MO_VALLEY_4TH, PO5_VS_WEST_BRANCH, TYRONE_VS_PO5],
  clearfield: [CLEARFIELD_VS_PUNXY, WEST_BRANCH_VS_CLEARFIELD_4TH, CLEARFIELD_VS_MIFFLIN_PURPLE, CLEARFIELD_VS_TYRONE_6TH, CLEARFIELD_VS_WEST_BRANCH_6TH],
  "mifflin-county": [CLEARFIELD_VS_MIFFLIN_PURPLE, WEST_BRANCH_4TH_VS_MIFFLIN, BELLWOOD_4TH_VS_MIFFLIN, MIFFLIN_VS_PUNXY_4TH],
  punxsutawney: [CLEARFIELD_VS_PUNXY, MIFFLIN_VS_PUNXY_4TH, BELLWOOD_VS_PUNXY_6TH],
  "west-branch": [WEST_BRANCH_VS_BELLWOOD, WEST_BRANCH_VS_MO_VALLEY, WEST_BRANCH_VS_CLEARFIELD_4TH, WEST_BRANCH_4TH_VS_MIFFLIN, PO5_VS_WEST_BRANCH, CLEARFIELD_VS_WEST_BRANCH_6TH],
  "bellwood-antis": [WEST_BRANCH_VS_BELLWOOD, TYRONE_VS_BELLWOOD, BELLWOOD_4TH_VS_MIFFLIN, BELLWOOD_VS_PUNXY_6TH],
  tyrone: [TYRONE_VS_BELLWOOD, TYRONE_VS_MO_VALLEY, CLEARFIELD_VS_TYRONE_6TH, TYRONE_VS_PO5],
  "moshannon-valley": [TYRONE_VS_MO_VALLEY, WEST_BRANCH_VS_MO_VALLEY, PO3_VS_MO_VALLEY, MO_VALLEY_3RD_VS_4TH, PO3_VS_MO_VALLEY_4TH],
};

/** Labels of games that are not in the standard Week #1-#5 list (shown as extra cards). */
export function extraGameWeeks(slug: string, standardWeeks: string[]): string[] {
  const extra = (GAME_LINKS_BY_SCHOOL[slug] ?? [])
    .map((g) => g.week)
    .filter((w) => !standardWeeks.includes(w));
  return [...new Set(extra)];
}

export function gameLinksForSchool(slug: string, week: string): GameLink[] {
  return (GAME_LINKS_BY_SCHOOL[slug] ?? []).filter((g) => g.week === week);
}
