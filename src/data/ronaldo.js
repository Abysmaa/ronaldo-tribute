// Career data for the Cristiano Ronaldo tribute.

export const STATS_AS_OF = 'December 2026';
export const CHECKED_ON = '4 December 2026';

export const SOURCES = [
  {
    id: 'wiki',
    topic: 'Stats',
    name: 'Wikipedia: Cristiano Ronaldo (Career statistics, Honours)',
    url: 'https://en.wikipedia.org/wiki/Cristiano_Ronaldo',
    note: 'Club appearances and league/all-competition goals per season across Sporting CP, Manchester United, Real Madrid, Juventus, Al-Nassr, and Portugal.',
  },
  {
    id: 'wiki-achievements',
    topic: 'Honours',
    name: 'Wikipedia: List of career achievements by Cristiano Ronaldo',
    url: 'https://en.wikipedia.org/wiki/List_of_career_achievements_by_Cristiano_Ronaldo',
    note: "Full list of team trophies, Ballon d'Or wins, European Golden Shoes, and UEFA Champions League records.",
  },
  {
    id: 'uefa-ucl',
    topic: 'Records',
    name: 'UEFA.com: Cristiano Ronaldo Champions League records',
    url: 'https://www.uefa.com/uefachampionsleague/news/0253-0d82257770d2-77087c839c70-1000--cristiano-ronaldo-s-champions-league-records/',
    note: 'All-time UEFA Champions League top scorer (140 goals), 7× top scorer, and 5× winner.',
  },
  {
    id: 'espn-ballon',
    topic: 'Awards',
    name: "ESPN: Who has won the Ballon d'Or? All-time winners list",
    url: 'https://global.espn.com/football/story/_/id/42055052/ballon-dor-winners-list-messi-ronaldo-ronaldinho-more',
    note: "Ballon d'Or winning years: 2008, 2013, 2014, 2016, and 2017.",
  },
  {
    id: 'guinness-intl',
    topic: 'Internationals',
    name: "Guinness World Records: Most international football goals scored (male)",
    url: 'https://www.guinnessworldrecords.com/world-records/most-international-goals-scored-by-an-individual-(male)',
    note: "All-time men's international goal-scoring record for Portugal.",
  },
  {
    id: 'realmadrid-450',
    topic: 'Stats',
    name: 'Real Madrid CF: Cristiano Ronaldo profile (450 goals in 438 games)',
    url: 'https://www.realmadrid.com/en-US/the-club/history/football-legends/cristiano-ronaldo-dos-santos-aveiro',
    note: "Real Madrid's all-time top goalscorer: 450 goals in 438 official appearances (2009–2018).",
  },
  {
    id: 'espn-900',
    topic: 'Stats',
    name: 'ESPN: Cristiano Ronaldo scores 900th career goal (5 Sep 2024)',
    url: 'https://www.espn.com/soccer/story/_/id/41140842/cristiano-ronaldo-scores-900th-career-goal-portugal-croatia',
    note: '900th official senior career goal against Croatia in the UEFA Nations League.',
  },
  {
    id: 'uefa-euro2016',
    topic: 'Honours',
    name: 'UEFA.com: Portugal win UEFA Euro 2016',
    url: 'https://www.uefa.com/uefaeuro/history/seasons/2016/',
    note: "Portugal's first major international trophy, defeating France 1–0 in the final.",
  },
  {
    id: 'uefa-nations',
    topic: 'Honours',
    name: 'UEFA.com: Portugal win UEFA Nations League',
    url: 'https://www.uefa.com/uefanationsleague/',
    note: 'UEFA Nations League titles with Portugal (2018–19 and 2024–25).',
  },
  {
    id: 'fifa-puskas',
    topic: 'Awards',
    name: 'FIFA: 2009 Puskás Award — Cristiano Ronaldo v Porto',
    url: 'https://www.fifa.com/en/the-best-fifa-football-awards',
    note: 'Inaugural FIFA Puskás Award winner for the 40-yard strike against FC Porto in 2009.',
  },
  {
    id: 'espn-goldenshoe',
    topic: 'Awards',
    name: 'ESPN: European Golden Boot winners list',
    url: 'https://global.espn.com/soccer/story/_/id/41177877/who-won-most-golden-boots-european-winners-list',
    note: 'Four European Golden Shoe wins: 2007–08, 2010–11, 2013–14 (shared), and 2014–15.',
  },
  {
    id: 'bbc-bicycle',
    topic: 'Quotes',
    name: 'BBC Sport: Juventus 0–3 Real Madrid (3 Apr 2018)',
    url: 'https://www.bbc.com/sport/football/43622219',
    note: 'Overhead kick in Turin that drew a standing ovation from the Juventus supporters.',
  },
];

// League appearances and goals per season (league only, not cups).
const LEAGUE = (season, club, league, apps, goals, sources) => ({ season, club, league, apps, goals, sources });

export const leagueSeasons = [
  LEAGUE('2002–03', 'Sporting CP', 'Primeira Liga', 25, 3, ['wiki']),
  LEAGUE('2003–04', 'Manchester United', 'Premier League', 29, 4, ['wiki']),
  LEAGUE('2004–05', 'Manchester United', 'Premier League', 33, 5, ['wiki']),
  LEAGUE('2005–06', 'Manchester United', 'Premier League', 33, 9, ['wiki']),
  LEAGUE('2006–07', 'Manchester United', 'Premier League', 34, 17, ['wiki']),
  LEAGUE('2007–08', 'Manchester United', 'Premier League', 34, 31, ['wiki', 'espn-goldenshoe']),
  LEAGUE('2008–09', 'Manchester United', 'Premier League', 33, 18, ['wiki']),
  LEAGUE('2009–10', 'Real Madrid', 'La Liga', 29, 26, ['wiki', 'realmadrid-450']),
  LEAGUE('2010–11', 'Real Madrid', 'La Liga', 34, 40, ['wiki', 'espn-goldenshoe']),
  LEAGUE('2011–12', 'Real Madrid', 'La Liga', 38, 46, ['wiki', 'realmadrid-450']),
  LEAGUE('2012–13', 'Real Madrid', 'La Liga', 34, 34, ['wiki', 'realmadrid-450']),
  LEAGUE('2013–14', 'Real Madrid', 'La Liga', 30, 31, ['wiki', 'espn-goldenshoe']),
  LEAGUE('2014–15', 'Real Madrid', 'La Liga', 35, 48, ['wiki', 'espn-goldenshoe']),
  LEAGUE('2015–16', 'Real Madrid', 'La Liga', 36, 35, ['wiki', 'realmadrid-450']),
  LEAGUE('2016–17', 'Real Madrid', 'La Liga', 29, 25, ['wiki', 'realmadrid-450']),
  LEAGUE('2017–18', 'Real Madrid', 'La Liga', 27, 26, ['wiki', 'realmadrid-450']),
  LEAGUE('2018–19', 'Juventus', 'Serie A', 31, 21, ['wiki']),
  LEAGUE('2019–20', 'Juventus', 'Serie A', 33, 31, ['wiki']),
  LEAGUE('2020–21', 'Juventus', 'Serie A', 33, 29, ['wiki']),
  LEAGUE('2021–22', 'Manchester United', 'Premier League', 30, 18, ['wiki']),
  LEAGUE('2022–23', 'Manchester United', 'Premier League', 10, 1, ['wiki']),
  LEAGUE('2022–23 ', 'Al-Nassr', 'Saudi Pro League', 16, 14, ['wiki']),
  LEAGUE('2023–24', 'Al-Nassr', 'Saudi Pro League', 31, 35, ['wiki']),
  LEAGUE('2024–25', 'Al-Nassr', 'Saudi Pro League', 30, 25, ['wiki']),
  LEAGUE('2025–26', 'Al-Nassr', 'Saudi Pro League', 30, 28, ['wiki']),
];

// All-competition totals by club (841 club goals total as of late 2026).
export const clubTotals = [
  { label: 'Sporting CP', detail: 'All competitions, 2002–2003', goals: 5, apps: 31, sources: ['wiki'] },
  { label: 'Manchester United', detail: 'Two spells, 2003–2009 & 2021–2022', goals: 145, apps: 346, sources: ['wiki'] },
  { label: 'Real Madrid', detail: 'All competitions, 2009–2018', goals: 450, apps: 438, sources: ['wiki', 'realmadrid-450'] },
  { label: 'Juventus', detail: 'All competitions, 2018–2021', goals: 101, apps: 134, sources: ['wiki'] },
  { label: 'Al-Nassr', detail: 'All competitions, 2023–2026 (ongoing)', goals: 140, apps: null, sources: ['wiki'] },
];

// Senior Portugal career (concluded 5 November 2026).
export const international = {
  caps: 234,
  goals: 146,
  span: '2003–2026',
  last: "Retired 5 November 2026 · all-time men's international record",
  sources: ['wiki', 'guinness-intl', 'espn-900'],
};

export const notShown = [
  'Friendly matches and unofficial testimonials are excluded from official competitive totals.',
  'Youth-level appearances for Sporting CP B and Portugal youth sides (U15–U23) are not included in senior career totals.',
  'Ongoing 2026–27 Saudi Pro League season league breakdown is omitted until season completion (987 official senior goals total as of December 2026).',
];

export const honoursNotShown = [
  'Pre-season friendly tournaments (e.g. International Champions Cup, Dubai Challenge Cup) are excluded.',
  "Team-of-the-year selections (FIFPRO World 11, UEFA Team of the Year) are not counted as individual trophies.",
  'Monthly player awards (Premier League, La Liga, Serie A, Saudi Pro League) are omitted from the silverware timeline.',
];

// ---------- Team trophies (club + national team) ----------
export const TEAM_TYPES = {
  league: 'League titles',
  cup: 'Domestic cups',
  ucl: 'Champions League',
  intlclub: 'Super Cup & Club World Cup',
  arab: 'Al-Nassr',
  portugal: 'Portugal',
};

const TT = (type, label, when, year, sources) => ({ kind: 'team', type, label, when, year, sources });
const REF = ['wiki', 'wiki-achievements'];

export const teamTrophies = [
  // Sporting CP
  TT('cup', 'Supertaça Cândido de Oliveira · Sporting CP', '2002', 2002, REF),
  // Manchester United
  TT('cup', 'FA Cup · Manchester United', '2003–04', 2004, REF),
  TT('cup', 'Football League Cup · Manchester United', '2005–06', 2006, REF),
  TT('league', 'Premier League · Manchester United', '2006–07', 2007, REF),
  TT('cup', 'FA Community Shield · Manchester United', '2007', 2007, REF),
  TT('league', 'Premier League · Manchester United', '2007–08', 2008, REF),
  TT('ucl', 'UEFA Champions League · Manchester United', '2007–08', 2008, [...REF, 'uefa-ucl']),
  TT('cup', 'FA Community Shield · Manchester United', '2008', 2008, REF),
  TT('intlclub', 'FIFA Club World Cup · Manchester United', '2008', 2008, REF),
  TT('league', 'Premier League · Manchester United', '2008–09', 2009, REF),
  TT('cup', 'Football League Cup · Manchester United', '2008–09', 2009, REF),
  // Real Madrid
  TT('cup', 'Copa del Rey · Real Madrid', '2010–11', 2011, REF),
  TT('league', 'La Liga · Real Madrid', '2011–12', 2012, [...REF, 'realmadrid-450']),
  TT('cup', 'Supercopa de España · Real Madrid', '2012', 2012, REF),
  TT('cup', 'Copa del Rey · Real Madrid', '2013–14', 2014, REF),
  TT('ucl', 'UEFA Champions League · Real Madrid', '2013–14', 2014, [...REF, 'uefa-ucl']),
  TT('intlclub', 'UEFA Super Cup · Real Madrid', '2014', 2014, REF),
  TT('intlclub', 'FIFA Club World Cup · Real Madrid', '2014', 2014, REF),
  TT('ucl', 'UEFA Champions League · Real Madrid', '2015–16', 2016, [...REF, 'uefa-ucl']),
  TT('league', 'La Liga · Real Madrid', '2016–17', 2017, [...REF, 'realmadrid-450']),
  TT('ucl', 'UEFA Champions League · Real Madrid', '2016–17', 2017, [...REF, 'uefa-ucl']),
  TT('cup', 'Supercopa de España · Real Madrid', '2017', 2017, REF),
  TT('intlclub', 'UEFA Super Cup · Real Madrid', '2017', 2017, REF),
  TT('intlclub', 'FIFA Club World Cup · Real Madrid', '2016', 2016, REF),
  TT('intlclub', 'FIFA Club World Cup · Real Madrid', '2017', 2017, REF),
  TT('ucl', 'UEFA Champions League · Real Madrid', '2017–18', 2018, [...REF, 'uefa-ucl']),
  // Juventus
  TT('intlclub', 'Supercoppa Italiana · Juventus', '2018', 2018, REF),
  TT('league', 'Serie A · Juventus', '2018–19', 2019, REF),
  TT('league', 'Serie A · Juventus', '2019–20', 2020, REF),
  TT('intlclub', 'Supercoppa Italiana · Juventus', '2020', 2020, REF),
  TT('cup', 'Coppa Italia · Juventus', '2020–21', 2021, REF),
  // Al-Nassr
  TT('arab', 'Arab Club Champions Cup · Al-Nassr', '2023', 2023, REF),
  TT('league', 'Saudi Pro League · Al-Nassr', '2025–26', 2026, REF),
  // Portugal
  TT('portugal', 'UEFA Euro · Portugal', '2016', 2016, [...REF, 'uefa-euro2016']),
  TT('portugal', 'UEFA Nations League · Portugal', '2018–19', 2019, [...REF, 'uefa-nations']),
  TT('portugal', 'UEFA Nations League · Portugal', '2024–25', 2025, [...REF, 'uefa-nations']),
];

// ---------- Individual awards ----------
export const AWARD_TYPES = {
  ballon: "Ballon d'Or",
  fifa: 'FIFA player awards',
  goldenshoe: 'European Golden Shoe',
  topscorer: 'League Golden Boot',
  uefa: 'UEFA Player of the Year',
  uclscorer: 'UCL Top Scorer',
  puskas: 'Puskás Award',
};

const IA = (type, label, when, year, sources) => ({ kind: 'award', type, label, when, year, sources });
const SEASONS = (list) => list.map((w) => [w, Number(w.slice(0, 2) + w.slice(-2))]);

export const individualAwards = [
  ...[2008, 2013, 2014, 2016, 2017].map((y) =>
    IA('ballon', "Ballon d'Or", String(y), y, ['wiki-achievements', 'espn-ballon']),
  ),
  IA('fifa', 'FIFA World Player of the Year', '2008', 2008, REF),
  IA('fifa', "The Best FIFA Men's Player", '2016', 2016, REF),
  IA('fifa', "The Best FIFA Men's Player", '2017', 2017, REF),
  ...SEASONS(['2007–08', '2010–11', '2013–14', '2014–15']).map(([w, y]) =>
    IA('goldenshoe', 'European Golden Shoe', w, y, ['wiki-achievements', 'espn-goldenshoe']),
  ),
  IA('topscorer', 'Premier League Golden Boot', '2007–08', 2008, REF),
  ...SEASONS(['2010–11', '2013–14', '2014–15']).map(([w, y]) =>
    IA('topscorer', 'Pichichi (La Liga top scorer)', w, y, REF),
  ),
  IA('topscorer', 'Capocannoniere (Serie A top scorer)', '2020–21', 2021, REF),
  IA('topscorer', 'Saudi Pro League Golden Boot', '2023–24', 2024, REF),
  IA('topscorer', 'Saudi Pro League Golden Boot', '2024–25', 2025, REF),
  IA('uefa', "UEFA Men's Player of the Year", '2013–14', 2014, REF),
  IA('uefa', "UEFA Men's Player of the Year", '2015–16', 2016, REF),
  IA('uefa', "UEFA Men's Player of the Year", '2016–17', 2017, REF),
  ...SEASONS(['2007–08', '2012–13', '2013–14', '2014–15', '2015–16', '2016–17', '2017–18']).map(([w, y]) =>
    IA('uclscorer', 'UEFA Champions League Top Scorer', w, y, ['wiki-achievements', 'uefa-ucl']),
  ),
  IA('puskas', 'FIFA Puskás Award', '2009', 2009, ['wiki-achievements', 'fifa-puskas']),
];

const count = (list, type) => list.filter((x) => x.type === type).length;
export const summary = {
  teamTotal: teamTrophies.length,
  awardTotal: individualAwards.length,
  ballon: count(individualAwards, 'ballon'),
  goldenShoe: count(individualAwards, 'goldenshoe'),
  uclScorer: count(individualAwards, 'uclscorer'),
  leagueBoot: count(individualAwards, 'topscorer'),
};
