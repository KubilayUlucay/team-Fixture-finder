import { Team } from '../types';

type SelectableTeam = Omit<Team, 'id'>;

export interface League {
  name: string;
  teams: SelectableTeam[];
}

export interface SportData {
  sport: 'Football' | 'Basketball' | 'CS2';
  leagues: League[];
}

export const POPULAR_TEAMS_DATA: SportData[] = [
  {
    sport: 'Football',
    leagues: [
      {
        name: "Men's National Teams (Senior)",
        teams: [
          { name: 'Argentina Football', sport: 'Football' },
          { name: 'Belgium Football', sport: 'Football' },
          { name: 'Brazil Football', sport: 'Football' },
          { name: 'Croatia Football', sport: 'Football' },
          { name: 'England Football', sport: 'Football' },
          { name: 'France Football', sport: 'Football' },
          { name: 'Germany Football', sport: 'Football' },
          { name: 'Italy Football', sport: 'Football' },
          { name: 'Netherlands Football', sport: 'Football' },
          { name: 'Portugal Football', sport: 'Football' },
          { name: 'Spain Football', sport: 'Football' },
          { name: 'Turkey Football', sport: 'Football' },
          { name: 'Uruguay Football', sport: 'Football' },
        ],
      },
      {
        name: "Men's National Teams (U21)",
        teams: [
          { name: 'England U21', sport: 'Football' },
          { name: 'France U21', sport: 'Football' },
          { name: 'Germany U21', sport: 'Football' },
          { name: 'Italy U21', sport: 'Football' },
          { name: 'Netherlands U21', sport: 'Football' },
          { name: 'Portugal U21', sport: 'Football' },
          { name: 'Spain U21', sport: 'Football' },
        ],
      },
      {
        name: 'Premier League (England)',
        teams: [
          { name: 'Arsenal', sport: 'Football' }, { name: 'Aston Villa', sport: 'Football' }, { name: 'Bournemouth', sport: 'Football' }, { name: 'Brentford', sport: 'Football' }, { name: 'Brighton & Hove Albion', sport: 'Football' }, { name: 'Chelsea', sport: 'Football' }, { name: 'Crystal Palace', sport: 'Football' }, { name: 'Everton', sport: 'Football' }, { name: 'Fulham', sport: 'Football' }, { name: 'Ipswich Town', sport: 'Football' }, { name: 'Leicester City', sport: 'Football' }, { name: 'Liverpool', sport: 'Football' }, { name: 'Manchester City', sport: 'Football' }, { name: 'Manchester United', sport: 'Football' }, { name: 'Newcastle United', sport: 'Football' }, { name: 'Nottingham Forest', sport: 'Football' }, { name: 'Southampton', sport: 'Football' }, { name: 'Tottenham Hotspur', sport: 'Football' }, { name: 'West Ham United', sport: 'Football' }, { name: 'Wolverhampton Wanderers', sport: 'Football' }
        ],
      },
      {
        name: 'EFL Championship (England)',
        teams: [
          { name: 'Blackburn Rovers', sport: 'Football' }, { name: 'Bristol City', sport: 'Football' }, { name: 'Burnley', sport: 'Football' }, { name: 'Cardiff City', sport: 'Football' }, { name: 'Coventry City', sport: 'Football' }, { name: 'Derby County', sport: 'Football' }, { name: 'Hull City', sport: 'Football' }, { name: 'Leeds United', sport: 'Football' }, { name: 'Luton Town', sport: 'Football' }, { name: 'Middlesbrough', sport: 'Football' }, { name: 'Millwall', sport: 'Football' }, { name: 'Norwich City', sport: 'Football' }, { name: 'Oxford United', sport: 'Football' }, { name: 'Plymouth Argyle', sport: 'Football' }, { name: 'Portsmouth', sport: 'Football' }, { name: 'Preston North End', sport: 'Football' }, { name: 'Queens Park Rangers', sport: 'Football' }, { name: 'Sheffield United', sport: 'Football' }, { name: 'Sheffield Wednesday', sport: 'Football' }, { name: 'Stoke City', sport: 'Football' }, { name: 'Sunderland', sport: 'Football' }, { name: 'Swansea City', sport: 'Football' }, { name: 'Watford', sport: 'Football' }, { name: 'West Bromwich Albion', sport: 'Football' }
        ],
      },
       {
        name: 'La Liga (Spain)',
        teams: [
          { name: 'Alavés', sport: 'Football' }, { name: 'Athletic Bilbao', sport: 'Football' }, { name: 'Atlético Madrid', sport: 'Football' }, { name: 'Barcelona', sport: 'Football' }, { name: 'Celta Vigo', sport: 'Football' }, { name: 'Espanyol', sport: 'Football' }, { name: 'Getafe', sport: 'Football' }, { name: 'Girona', sport: 'Football' }, { name: 'Las Palmas', sport: 'Football' }, { name: 'Leganés', sport: 'Football' }, { name: 'Mallorca', sport: 'Football' }, { name: 'Osasuna', sport: 'Football' }, { name: 'Rayo Vallecano', sport: 'Football' }, { name: 'Real Betis', sport: 'Football' }, { name: 'Real Madrid', sport: 'Football' }, { name: 'Real Sociedad', sport: 'Football' }, { name: 'Sevilla', sport: 'Football' }, { name: 'Valencia', sport: 'Football' }, { name: 'Valladolid', sport: 'Football' }, { name: 'Villarreal', sport: 'Football' }
        ],
      },
      {
        name: 'Segunda División (Spain)',
        teams: [
            { name: 'Albacete', sport: 'Football' }, { name: 'Almería', sport: 'Football' }, { name: 'Burgos', sport: 'Football' }, { name: 'Cádiz', sport: 'Football' }, { name: 'Cartagena', sport: 'Football' }, { name: 'Castellón', sport: 'Football' }, { name: 'Córdoba', sport: 'Football' }, { name: 'Deportivo La Coruña', sport: 'Football' }, { name: 'Eibar', sport: 'Football' }, { name: 'Elche', sport: 'Football' }, { name: 'Eldense', sport: 'Football' }, { name: 'Granada', sport: 'Football' }, { name: 'Huesca', sport: 'Football' }, { name: 'Levante', sport: 'Football' }, { name: 'Málaga', sport: 'Football' }, { name: 'Mirandés', sport: 'Football' }, { name: 'Racing Ferrol', sport: 'Football' }, { name: 'Racing Santander', sport: 'Football' }, { name: 'Real Oviedo', sport: 'Football' }, { name: 'Sporting Gijón', sport: 'Football' }, { name: 'Tenerife', sport: 'Football' }, { name: 'Zaragoza', sport: 'Football' }
        ]
      },
      {
        name: 'Bundesliga (Germany)',
        teams: [
          { name: 'Augsburg', sport: 'Football' }, { name: 'Bayer Leverkusen', sport: 'Football' }, { name: 'Bayern Munich', sport: 'Football' }, { name: 'Bochum', sport: 'Football' }, { name: 'Borussia Dortmund', sport: 'Football' }, { name: 'Borussia Mönchengladbach', sport: 'Football' }, { name: 'Eintracht Frankfurt', sport: 'Football' }, { name: 'Freiburg', sport: 'Football' }, { name: 'Heidenheim', sport: 'Football' }, { name: 'Hoffenheim', sport: 'Football' }, { name: 'Holstein Kiel', sport: 'Football' }, { name: 'Mainz 05', sport: 'Football' }, { name: 'RB Leipzig', sport: 'Football' }, { name: 'St. Pauli', sport: 'Football' }, { name: 'Stuttgart', sport: 'Football' }, { name: 'Union Berlin', sport: 'Football' }, { name: 'Werder Bremen', sport: 'Football' }, { name: 'Wolfsburg', sport: 'Football' }
        ],
      },
      {
        name: '2. Bundesliga (Germany)',
        teams: [
            { name: '1. FC Köln', sport: 'Football' }, { name: 'Darmstadt 98', sport: 'Football' }, { name: 'Eintracht Braunschweig', sport: 'Football' }, { name: 'Elversberg', sport: 'Football' }, { name: 'Fortuna Düsseldorf', sport: 'Football' }, { name: 'Greuther Fürth', sport: 'Football' }, { name: 'Hamburger SV', sport: 'Football' }, { name: 'Hannover 96', sport: 'Football' }, { name: 'Hertha BSC', sport: 'Football' }, { name: 'Jahn Regensburg', sport: 'Football' }, { name: 'Kaiserslautern', sport: 'Football' }, { name: 'Karlsruher SC', sport: 'Football' }, { name: 'Magdeburg', sport: 'Football' }, { name: 'Nürnberg', sport: 'Football' }, { name: 'Paderborn', sport: 'Football' }, { name: 'Preußen Münster', sport: 'Football' }, { name: 'Schalke 04', sport: 'Football' }, { name: 'SSV Ulm', sport: 'Football' }
        ]
      },
      {
        name: 'Serie A (Italy)',
        teams: [
          { name: 'AC Milan', sport: 'Football' }, { name: 'AS Roma', sport: 'Football' }, { name: 'Atalanta', sport: 'Football' }, { name: 'Bologna', sport: 'Football' }, { name: 'Cagliari', sport: 'Football' }, { name: 'Como', sport: 'Football' }, { name: 'Empoli', sport: 'Football' }, { name: 'Fiorentina', sport: 'Football' }, { name: 'Genoa', sport: 'Football' }, { name: 'Hellas Verona', sport: 'Football' }, { name: 'Inter Milan', sport: 'Football' }, { name: 'Juventus', sport: 'Football' }, { name: 'Lazio', sport: 'Football' }, { name: 'Lecce', sport: 'Football' }, { name: 'Monza', sport: 'Football' }, { name: 'Napoli', sport: 'Football' }, { name: 'Parma', sport: 'Football' }, { name: 'Torino', sport: 'Football' }, { name: 'Udinese', sport: 'Football' }, { name: 'Venezia', sport: 'Football' }
        ],
      },
      {
        name: 'Serie B (Italy)',
        teams: [
            { name: 'Bari', sport: 'Football' }, { name: 'Brescia', sport: 'Football' }, { name: 'Carrarese', sport: 'Football' }, { name: 'Catanzaro', sport: 'Football' }, { name: 'Cesena', sport: 'Football' }, { name: 'Cittadella', sport: 'Football' }, { name: 'Cosenza', sport: 'Football' }, { name: 'Cremonese', sport: 'Football' }, { name: 'Frosinone', sport: 'Football' }, { name: 'Juve Stabia', sport: 'Football' }, { name: 'Mantova', sport: 'Football' }, { name: 'Modena', sport: 'Football' }, { name: 'Palermo', sport: 'Football' }, { name: 'Pisa', sport: 'Football' }, { name: 'Reggiana', sport: 'Football' }, { name: 'Salernitana', sport: 'Football' }, { name: 'Sampdoria', sport: 'Football' }, { name: 'Sassuolo', sport: 'Football' }, { name: 'Spezia', sport: 'Football' }, { name: 'Südtirol', sport: 'Football' }
        ]
      },
      {
        name: 'Ligue 1 (France)',
        teams: [
          { name: 'Angers', sport: 'Football' }, { name: 'Auxerre', sport: 'Football' }, { name: 'Brest', sport: 'Football' }, { name: 'Le Havre', sport: 'Football' }, { name: 'Lens', sport: 'Football' }, { name: 'Lille', sport: 'Football' }, { name: 'Lyon', sport: 'Football' }, { name: 'Marseille', sport: 'Football' }, { name: 'Monaco', sport: 'Football' }, { name: 'Montpellier', sport: 'Football' }, { name: 'Nantes', sport: 'Football' }, { name: 'Nice', sport: 'Football' }, { name: 'Paris Saint-Germain', sport: 'Football' }, { name: 'Reims', sport: 'Football' }, { name: 'Rennes', sport: 'Football' }, { name: 'Saint-Étienne', sport: 'Football' }, { name: 'Strasbourg', sport: 'Football' }, { name: 'Toulouse', sport: 'Football' }
        ],
      },
      {
        name: 'Ligue 2 (France)',
        teams: [
            { name: 'AC Ajaccio', sport: 'Football' }, { name: 'Amiens', sport: 'Football' }, { name: 'Annecy', sport: 'Football' }, { name: 'Bastia', sport: 'Football' }, { name: 'Bordeaux', sport: 'Football' }, { name: 'Caen', sport: 'Football' }, { name: 'Clermont Foot', sport: 'Football' }, { name: 'Dunkerque', sport: 'Football' }, { name: 'Grenoble', sport: 'Football' }, { name: 'Guingamp', sport: 'Football' }, { name: 'Laval', sport: 'Football' }, { name: 'Lorient', sport: 'Football' }, { name: 'Martigues', sport: 'Football' }, { name: 'Metz', sport: 'Football' }, { name: 'Paris FC', sport: 'Football' }, { name: 'Pau FC', sport: 'Football' }, { name: 'Red Star', sport: 'Football' }, { name: 'Rodez', sport: 'Football' }
        ]
      },
      {
        name: 'Süper Lig (Turkey)',
        teams: [
          { name: 'Adana Demirspor', sport: 'Football' }, { name: 'Alanyaspor', sport: 'Football' }, { name: 'Antalyaspor', sport: 'Football' }, { name: 'Beşiktaş', sport: 'Football' }, { name: 'Bodrumspor', sport: 'Football' }, { name: 'Çaykur Rizespor', sport: 'Football' }, { name: 'Eyüpspor', sport: 'Football' }, { name: 'Fenerbahçe', sport: 'Football' }, { name: 'Galatasaray', sport: 'Football' }, { name: 'Gaziantep', sport: 'Football' }, { name: 'Göztepe', sport: 'Football' }, { name: 'Hatayspor', sport: 'Football' }, { name: 'Başakşehir', sport: 'Football' }, { name: 'Karagümrük', sport: 'Football' }, { name: 'Kasımpaşa', sport: 'Football' }, { name: 'Kayserispor', sport: 'Football' }, { name: 'Konyaspor', sport: 'Football' }, { name: 'Samsunspor', sport: 'Football' }, { name: 'Sivasspor', sport: 'Football' }, { name: 'Trabzonspor', sport: 'Football' }
        ],
      },
      {
        name: '1. Lig (Turkey)',
        teams: [
            { name: 'Amedspor', sport: 'Football' }, { name: 'Ankaragücü', sport: 'Football' }, { name: 'Bandırmaspor', sport: 'Football' }, { name: 'Boluspor', sport: 'Football' }, { name: 'Çorum FK', sport: 'Football' }, { name: 'Erzurumspor', sport: 'Football' }, { name: 'Esenler Erokspor', sport: 'Football' }, { name: 'Fatih Karagümrük', sport: 'Football' }, { name: 'Gençlerbirliği', sport: 'Football' }, { name: 'Iğdır FK', sport: 'Football' }, { name: 'İstanbulspor', sport: 'Football' }, { name: 'Keçiörengücü', sport: 'Football' }, { name: 'Kocaelispor', sport: 'Football' }, { name: 'Manisa FK', sport: 'Football' }, { name: 'Pendikspor', sport: 'Football' }, { name: 'Sakaryaspor', sport: 'Football' }, { name: 'Şanlıurfaspor', sport: 'Football' }, { name: 'Ümraniyespor', sport: 'Football' }, { name: 'Yeni Malatyaspor', sport: 'Football' }
        ]
      },
      {
        name: 'Primeira Liga (Portugal)',
        teams: [
            { name: 'AVS', sport: 'Football' }, { name: 'Arouca', sport: 'Football' }, { name: 'Benfica', sport: 'Football' }, { name: 'Boavista', sport: 'Football' }, { name: 'Braga', sport: 'Football' }, { name: 'Casa Pia', sport: 'Football' }, { name: 'Estoril', sport: 'Football' }, { name: 'Estrela da Amadora', sport: 'Football' }, { name: 'Famalicão', sport: 'Football' }, { name: 'Farense', sport: 'Football' }, { name: 'Gil Vicente', sport: 'Football' }, { name: 'Moreirense', sport: 'Football' }, { name: 'Nacional', sport: 'Football' }, { name: 'Porto', sport: 'Football' }, { name: 'Rio Ave', sport: 'Football' }, { name: 'Santa Clara', sport: 'Football' }, { name: 'Sporting CP', sport: 'Football' }, { name: 'Vitória de Guimarães', sport: 'Football' }
        ]
      },
      {
        name: 'Eredivisie (Netherlands)',
        teams: [
            { name: 'Ajax', sport: 'Football' }, { name: 'Almere City', sport: 'Football' }, { name: 'AZ Alkmaar', sport: 'Football' }, { name: 'Feyenoord', sport: 'Football' }, { name: 'Fortuna Sittard', sport: 'Football' }, { name: 'Go Ahead Eagles', sport: 'Football' }, { name: 'Groningen', sport: 'Football' }, { name: 'Heerenveen', sport: 'Football' }, { name: 'Heracles Almelo', sport: 'Football' }, { name: 'NAC Breda', sport: 'Football' }, { name: 'NEC Nijmegen', sport: 'Football' }, { name: 'PEC Zwolle', sport: 'Football' }, { name: 'PSV Eindhoven', sport: 'Football' }, { name: 'RKC Waalwijk', sport: 'Football' }, { name: 'Sparta Rotterdam', sport: 'Football' }, { name: 'Twente', sport: 'Football' }, { name: 'Utrecht', sport: 'Football' }, { name: 'Willem II', sport: 'Football' }
        ]
      },
      {
        name: 'Major League Soccer (USA)',
        teams: [
            { name: 'Atlanta United FC', sport: 'Football' }, { name: 'Austin FC', sport: 'Football' }, { name: 'Charlotte FC', sport: 'Football' }, { name: 'Chicago Fire FC', sport: 'Football' }, { name: 'FC Cincinnati', sport: 'Football' }, { name: 'Colorado Rapids', sport: 'Football' }, { name: 'Columbus Crew', sport: 'Football' }, { name: 'D.C. United', sport: 'Football' }, { name: 'FC Dallas', sport: 'Football' }, { name: 'Houston Dynamo FC', sport: 'Football' }, { name: 'Sporting Kansas City', sport: 'Football' }, { name: 'LA Galaxy', sport: 'Football' }, { name: 'Los Angeles FC', sport: 'Football' }, { name: 'Inter Miami CF', sport: 'Football' }, { name: 'Minnesota United FC', sport: 'Football' }, { name: 'CF Montréal', sport: 'Football' }, { name: 'Nashville SC', sport: 'Football' }, { name: 'New England Revolution', sport: 'Football' }, { name: 'New York City FC', sport: 'Football' }, { name: 'New York Red Bulls', sport: 'Football' }, { name: 'Orlando City SC', sport: 'Football' }, { name: 'Philadelphia Union', sport: 'Football' }, { name: 'Portland Timbers', sport: 'Football' }, { name: 'Real Salt Lake', sport: 'Football' }, { name: 'San Jose Earthquakes', sport: 'Football' }, { name: 'Seattle Sounders FC', sport: 'Football' }, { name: 'St. Louis City SC', sport: 'Football' }, { name: 'Toronto FC', sport: 'Football' }, { name: 'Vancouver Whitecaps FC', sport: 'Football' }
        ]
      },
      {
        name: 'Brasileirão Série A (Brazil)',
        teams: [
            { name: 'Athletico Paranaense', sport: 'Football' }, { name: 'Atlético Goianiense', sport: 'Football' }, { name: 'Atlético Mineiro', sport: 'Football' }, { name: 'Bahia', sport: 'Football' }, { name: 'Botafogo', sport: 'Football' }, { name: 'Bragantino', sport: 'Football' }, { name: 'Corinthians', sport: 'Football' }, { name: 'Criciúma', sport: 'Football' }, { name: 'Cruzeiro', sport: 'Football' }, { name: 'Cuiabá', sport: 'Football' }, { name: 'Flamengo', sport: 'Football' }, { name: 'Fluminense', sport: 'Football' }, { name: 'Fortaleza', sport: 'Football' }, { name: 'Grêmio', sport: 'Football' }, { name: 'Internacional', sport: 'Football' }, { name: 'Juventude', sport: 'Football' }, { name: 'Palmeiras', sport: 'Football' }, { name: 'São Paulo', sport: 'Football' }, { name: 'Vasco da Gama', sport: 'Football' }, { name: 'Vitória', sport: 'Football' }
        ]
      },
    ],
  },
  {
    sport: 'Basketball',
    leagues: [
        {
            name: "Men's National Teams",
            teams: [
                { name: 'USA Basketball', sport: 'Basketball' },
                { name: 'Spain Basketball', sport: 'Basketball' },
                { name: 'Serbia Basketball', sport: 'Basketball' },
                { name: 'France Basketball', sport: 'Basketball' },
                { name: 'Australia Basketball', sport: 'Basketball' },
                { name: 'Argentina Basketball', sport: 'Basketball' },
                { name: 'Slovenia Basketball', sport: 'Basketball' },
                { name: 'Lithuania Basketball', sport: 'Basketball' },
                { name: 'Greece Basketball', sport: 'Basketball' },
                { name: 'Germany Basketball', sport: 'Basketball' },
                { name: 'Canada Basketball', sport: 'Basketball' },
            ]
        },
      {
        name: 'NBA (USA)',
        teams: [
            { name: 'Atlanta Hawks', sport: 'Basketball' }, { name: 'Boston Celtics', sport: 'Basketball' }, { name: 'Brooklyn Nets', sport: 'Basketball' }, { name: 'Charlotte Hornets', sport: 'Basketball' }, { name: 'Chicago Bulls', sport: 'Basketball' }, { name: 'Cleveland Cavaliers', sport: 'Basketball' }, { name: 'Dallas Mavericks', sport: 'Basketball' }, { name: 'Denver Nuggets', sport: 'Basketball' }, { name: 'Detroit Pistons', sport: 'Basketball' }, { name: 'Golden State Warriors', sport: 'Basketball' }, { name: 'Houston Rockets', sport: 'Basketball' }, { name: 'Indiana Pacers', sport: 'Basketball' }, { name: 'LA Clippers', sport: 'Basketball' }, { name: 'Los Angeles Lakers', sport: 'Basketball' }, { name: 'Memphis Grizzlies', sport: 'Basketball' }, { name: 'Miami Heat', sport: 'Basketball' }, { name: 'Milwaukee Bucks', sport: 'Basketball' }, { name: 'Minnesota Timberwolves', sport: 'Basketball' }, { name: 'New Orleans Pelicans', sport: 'Basketball' }, { name: 'New York Knicks', sport: 'Basketball' }, { name: 'Oklahoma City Thunder', sport: 'Basketball' }, { name: 'Orlando Magic', sport: 'Basketball' }, { name: 'Philadelphia 76ers', sport: 'Basketball' }, { name: 'Phoenix Suns', sport: 'Basketball' }, { name: 'Portland Trail Blazers', sport: 'Basketball' }, { name: 'Sacramento Kings', sport: 'Basketball' }, { name: 'San Antonio Spurs', sport: 'Basketball' }, { name: 'Toronto Raptors', sport: 'Basketball' }, { name: 'Utah Jazz', sport: 'Basketball' }, { name: 'Washington Wizards', sport: 'Basketball' }
        ]
      },
      {
        name: 'EuroLeague',
        teams: [
            { name: 'ALBA Berlin', sport: 'Basketball' }, { name: 'Anadolu Efes', sport: 'Basketball' }, { name: 'AS Monaco', sport: 'Basketball' }, { name: 'Baskonia Vitoria-Gasteiz', sport: 'Basketball' }, { name: 'Crvena Zvezda', sport: 'Basketball' }, { name: 'EA7 Emporio Armani Milan', sport: 'Basketball' }, { name: 'FC Barcelona Bàsquet', sport: 'Basketball' }, { name: 'FC Bayern Munich', sport: 'Basketball' }, { name: 'Fenerbahçe Beko', sport: 'Basketball' }, { name: 'LDLC ASVEL Villeurbanne', sport: 'Basketball' }, { name: 'Maccabi Playtika Tel Aviv', sport: 'Basketball' }, { name: 'Olympiacos Piraeus', sport: 'Basketball' }, { name: 'Panathinaikos AKTOR Athens', sport: 'Basketball' }, { name: 'Partizan Mozzart Bet Belgrade', sport: 'Basketball' }, { name: 'Real Madrid Baloncesto', sport: 'Basketball' }, { name: 'Virtus Segafredo Bologna', sport: 'Basketball' }, { name: 'Zalgiris Kaunas', sport: 'Basketball' }
        ]
      },
      {
        name: 'Basketbol Süper Ligi (Turkey)',
        teams: [
          { name: 'Anadolu Efes', sport: 'Basketball' }, { name: 'Bahçeşehir Koleji', sport: 'Basketball' }, { name: 'Beşiktaş Emlakjet', sport: 'Basketball' }, { name: 'Bursaspor İnfo Yatırım', sport: 'Basketball' }, { name: 'Darüşşafaka Lassa', sport: 'Basketball' }, { name: 'Fenerbahçe Beko', sport: 'Basketball' }, { name: 'Galatasaray Ekmas', sport: 'Basketball' }, { name: 'Karşıyaka Basket', sport: 'Basketball' }, { name: 'Petkim Spor', sport: 'Basketball' }, { name: 'Tofaş', sport: 'Basketball' }, { name: 'Türk Telekom', sport: 'Basketball' }
        ]
      },
      {
        name: 'Liga ACB (Spain)',
        teams: [
            { name: 'Bàsquet Girona', sport: 'Basketball' }, { name: 'Baskonia', sport: 'Basketball' }, { name: 'BAXI Manresa', sport: 'Basketball' }, { name: 'Casademont Zaragoza', sport: 'Basketball' }, { name: 'Covirán Granada', sport: 'Basketball' }, { name: 'Dreamland Gran Canaria', sport: 'Basketball' }, { name: 'FC Barcelona', sport: 'Basketball' }, { name: 'Joventut Badalona', sport: 'Basketball' }, { name: 'Lenovo Tenerife', sport: 'Basketball' }, { name: 'MoraBanc Andorra', sport: 'Basketball' }, { name: 'Real Madrid', sport: 'Basketball' }, { name: 'Río Breogán', sport: 'Basketball' }, { name: 'Surne Bilbao Basket', sport: 'Basketball' }, { name: 'UCAM Murcia', sport: 'Basketball' }, { name: 'Unicaja', sport: 'Basketball' }, { name: 'Valencia Basket', sport: 'Basketball' }, { name: 'Zunder Palencia', sport: 'Basketball' }
        ]
      },
      {
        name: 'Lega Basket Serie A (Italy)',
        teams: [
            { name: 'Bertram Derthona Tortona', sport: 'Basketball' }, { name: 'Banco di Sardegna Sassari', sport: 'Basketball' }, { name: 'Dolomiti Energia Trentino', sport: 'Basketball' }, { name: 'EA7 Emporio Armani Milano', sport: 'Basketball' }, { name: 'Estra Pistoia', sport: 'Basketball' }, { name: 'Germani Brescia', sport: 'Basketball' }, { name: 'Givova Scafati', sport: 'Basketball' }, { name: 'Napoli Basket', sport: 'Basketball' }, { name: 'NutriBullet Treviso', sport: 'Basketball' }, { name: 'Openjobmetis Varese', sport: 'Basketball' }, { name: 'Umana Reyer Venezia', sport: 'Basketball' }, { name: 'UNAHOTELS Reggio Emilia', sport: 'Basketball' }, { name: 'Vanoli Cremona', sport: 'Basketball' }, { name: 'Virtus Segafredo Bologna', sport: 'Basketball' }
        ]
      },
      {
        name: 'Greek Basket League (Greece)',
        teams: [
            { name: 'AEK', sport: 'Basketball' }, { name: 'Apollon Patras', sport: 'Basketball' }, { name: 'Aris', sport: 'Basketball' }, { name: 'Karditsa', sport: 'Basketball' }, { name: 'Kolossos Rodou', sport: 'Basketball' }, { name: 'Lavrio', sport: 'Basketball' }, { name: 'Maroussi', sport: 'Basketball' }, { name: 'Olympiacos', sport: 'Basketball' }, { name: 'Panathinaikos', sport: 'Basketball' }, { name: 'PAOK', sport: 'Basketball' }, { name: 'Peristeri', sport: 'Basketball' }, { name: 'Promitheas Patras', sport: 'Basketball' }
        ]
      }
    ]
  },
  {
    sport: 'CS2',
    leagues: [
        {
            name: 'World Rankings (Top 30)',
            teams: [
                { name: 'G2 Esports', sport: 'CS2' },
                { name: 'MOUZ', sport: 'CS2' },
                { name: 'FaZe Clan', sport: 'CS2' },
                { name: 'Team Vitality', sport: 'CS2' },
                { name: 'Natus Vincere', sport: 'CS2' },
                { name: 'Team Spirit', sport: 'CS2' },
                { name: 'Astralis', sport: 'CS2' },
                { name: 'Virtus.pro', sport: 'CS2' },
                { name: 'HEROIC', sport: 'CS2' },
                { name: 'The MongolZ', sport: 'CS2' },
                { name: 'Complexity', sport: 'CS2' },
                { name: 'FlyQuest', sport: 'CS2' },
                { name: 'Eternal Fire', sport: 'CS2' },
                { name: 'BetBoom Team', sport: 'CS2' },
                { name: 'Team Falcons', sport: 'CS2' },
                { name: 'MIBR', sport: 'CS2' },
                { name: 'paiN Gaming', sport: 'CS2' },
                { name: 'Cloud9', sport: 'CS2' },
                { name: 'Imperial Esports', sport: 'CS2' },
                { name: 'BIG', sport: 'CS2' },
                { name: 'ENCE', sport: 'CS2' },
                { name: '3DMAX', sport: 'CS2' },
                { name: 'Fnatic', sport: 'CS2' },
                { name: '9z Team', sport: 'CS2' },
                { name: 'Aurora Gaming', sport: 'CS2' },
                { name: 'Apeks', sport: 'CS2' },
                { name: 'FURIA Esports', sport: 'CS2' },
                { name: 'GamerLegion', sport: 'CS2' },
                { name: 'Team Liquid', sport: 'CS2' },
                { name: 'Ninjas in Pyjamas', sport: 'CS2' },
            ]
        }
    ]
  }
];