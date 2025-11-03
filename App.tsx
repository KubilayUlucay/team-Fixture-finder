import React, { useState, useEffect } from 'react';
import { fetchUpcomingGames } from './services/geminiService';
import { TeamGames, Team } from './types';
import GameCard from './components/GameCard';
import Spinner from './components/Spinner';
import SettingsModal from './components/SettingsModal';
import useLocalStorage from './hooks/useLocalStorage';
import { FootballIcon, BasketballIcon, CS2Icon, SettingsIcon } from './components/icons/AppIcons';

const App: React.FC = () => {
  const [followedTeams, setFollowedTeams] = useLocalStorage<Team[]>('followedTeams', []);
  const [gameData, setGameData] = useState<TeamGames[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  useEffect(() => {
    const loadGames = async () => {
      if (followedTeams.length === 0) {
        setGameData([]);
        return;
      }
      try {
        setIsLoading(true);
        setError(null);
        const data = await fetchUpcomingGames(followedTeams);
        // Sort data to match the order of followedTeams for consistency
        const sortedData = followedTeams.map(followedTeam => 
          data.find(d => d.teamName.toLowerCase() === followedTeam.name.toLowerCase()) || { teamName: followedTeam.name, games: [] }
        );
        setGameData(sortedData);
      } catch (e) {
        if (e instanceof Error) {
          setError(e.message);
        } else {
          setError('An unknown error occurred.');
        }
      } finally {
        setIsLoading(false);
      }
    };
    loadGames();
  }, [followedTeams]);
  
  const getTeamSport = (teamName: string) => {
    return followedTeams.find(t => t.name.toLowerCase() === teamName.toLowerCase())?.sport;
  }

  const getSportIcon = (sport: Team['sport'] | undefined) => {
    switch (sport) {
      case 'Football':
        return <FootballIcon className="w-10 h-10" />;
      case 'Basketball':
        return <BasketballIcon className="w-10 h-10" />;
      case 'CS2':
        return <CS2Icon className="w-10 h-10" />;
      default:
        return <div className="w-10 h-10 bg-gray-700 rounded-full" />;
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-6 lg:p-8">
      <main className="max-w-4xl mx-auto">
        <header className="text-center mb-12 relative">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-gray-200 to-gray-500">
            Your Team Fixtures
          </h1>
          <p className="mt-4 text-lg text-gray-400">
            Your personalized dashboard for upcoming matches, powered by Gemini.
          </p>
           <button 
             onClick={() => setIsSettingsOpen(true)}
             className="absolute top-0 right-0 p-2 text-gray-400 hover:text-white transition-colors"
             aria-label="Manage followed teams"
           >
             <SettingsIcon className="w-8 h-8"/>
           </button>
        </header>
        
        <SettingsModal 
          isOpen={isSettingsOpen} 
          onClose={() => setIsSettingsOpen(false)}
          followedTeams={followedTeams}
          setFollowedTeams={setFollowedTeams}
        />

        {isLoading && (
          <div className="flex justify-center items-center h-64">
            <Spinner />
          </div>
        )}

        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-300 px-4 py-3 rounded-lg text-center" role="alert">
            <strong className="font-bold">Error:</strong>
            <span className="block sm:inline ml-2">{error}</span>
          </div>
        )}

        {!isLoading && !error && (
          <div className="space-y-12">
            {followedTeams.length > 0 ? gameData.map((teamData) => (
              <section key={teamData.teamName}>
                <div className="flex items-center gap-4 mb-6">
                  {getSportIcon(getTeamSport(teamData.teamName))}
                  <h2 className="text-3xl font-bold text-gray-100">{teamData.teamName}</h2>
                </div>
                {teamData.games.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {teamData.games.map((game, index) => (
                      <GameCard key={`${teamData.teamName}-${index}`} game={game} teamName={teamData.teamName} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-800/50 rounded-lg p-6 text-center text-gray-400">
                    <p>No upcoming games found for {teamData.teamName}.</p>
                  </div>
                )}
              </section>
            )) : (
              <div className="text-center bg-gray-800/50 p-10 rounded-lg">
                <h2 className="text-2xl font-bold mb-2">Welcome!</h2>
                <p className="text-gray-400 mb-6">You are not following any teams yet.</p>
                <button 
                  onClick={() => setIsSettingsOpen(true)}
                  className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                >
                  Add Your First Team
                </button>
              </div>
            )}
          </div>
        )}
      </main>
      <footer className="text-center mt-16 py-4 text-gray-500 text-sm">
        <p>Information is fetched in real-time using the Gemini API with Google Search grounding.</p>
        <p>&copy; {new Date().getFullYear()} Team Fixtures Finder</p>
      </footer>
    </div>
  );
};

export default App;
