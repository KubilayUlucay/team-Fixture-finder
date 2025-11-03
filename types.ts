export interface Game {
  opponent: string;
  dateTime: string; // ISO 8601 format string is expected e.g., "2024-09-21T18:00:00Z"
  competition: string;
  location: string;
}

export interface Team {
  id: string; // e.g., from crypto.randomUUID()
  name: string;
  sport: 'Football' | 'Basketball' | 'CS2';
}

export interface TeamGames {
  teamName: string; // Should match Team['name']
  games: Game[];
}