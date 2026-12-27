// Cristiano Ronaldo Eras: ten iconic career chapters.
import { teamTrophies, individualAwards, leagueSeasons } from './ronaldo.js';

const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];
const countUpTo = (type, year) => individualAwards.filter((a) => a.type === type && a.year <= year).length;
const best = leagueSeasons.reduce((a, b) => (b.goals > a.goals ? b : a));

export const ERAS = [
  {
    slot: 'era01',
    name: 'Madeira Kid',
    era: '2002–2003',
    fact: 'Senior debut for Sporting CP at 17, winning the 2002 Supertaça Cândido de Oliveira before moving to England.',
    tone: 'blau',
  },
  {
    slot: 'era02',
    name: 'Manchester #7',
    era: '2003–2007',
    fact: 'Inherited the iconic number 7 shirt at Old Trafford and won his first Premier League title in 2006–07.',
    tone: 'grana',
  },
  {
    slot: 'era03',
    name: '42-Goal Breakout',
    era: '2007–2008',
    fact: `31 Premier League goals in 2007–08, Champions League glory in Moscow, and a ${ORD[countUpTo('ballon', 2008)]} Ballon d'Or.`,
    tone: 'white',
  },
  {
    slot: 'era04',
    name: 'Galáctico Record',
    era: '2009–2013',
    fact: 'Scored 46 La Liga goals in 2011–12 as Real Madrid won the title with a record 100 points.',
    tone: 'blau',
  },
  {
    slot: 'era05',
    name: 'La Décima',
    sub: '48 League Goals',
    era: '2014–2015',
    fact: `Set a Champions League single-season record of 17 goals in 2013–14 and netted ${best.goals} La Liga goals in ${best.season}.`,
    tone: 'grana',
  },
  {
    slot: 'era06',
    name: 'Euro Captain',
    nameLang: 'pt',
    era: 'UEFA Euro 2016',
    fact: "Captained Portugal to their first major international trophy, lifting Euro 2016 in Paris.",
    sources: ['uefa-euro2016'],
    tone: 'white',
    portugal: true,
  },
  {
    slot: 'era07',
    name: 'Three-Peat King',
    era: '2016–2018',
    fact: `Won three consecutive Champions League titles with Real Madrid and reached ${countUpTo('ballon', 2017)} Ballon d'Ors.`,
    tone: 'blau',
  },
  {
    slot: 'era08',
    name: 'Turin Centurion',
    era: '2018–2021',
    fact: '101 goals in 134 games for Juventus, back-to-back Serie A titles, and Capocannoniere in 2020–21.',
    tone: 'grana',
  },
  {
    slot: 'era09',
    name: 'All-Time Top Scorer',
    era: '2021–2026',
    fact: "Won the 2025–26 Saudi Pro League, reached 987 career goals, and retired from Portugal in Nov 2026 with 234 caps and 146 goals.",
    sources: ['guinness-intl', 'espn-900'],
    tone: 'white',
    portugal: true,
  },
  {
    slot: 'era10',
    name: 'Siuuu!',
    era: 'Signature celebration',
    fact: 'The mid-air 180-degree spin and roar that became one of the most iconic celebrations in world sport.',
    tone: 'blau',
    playful: true,
  },
];
