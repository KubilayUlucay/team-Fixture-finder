import React, { useState, useMemo } from 'react';
import { Team } from '../types';
import { TrashIcon, CloseIcon, ChevronLeftIcon, FootballIcon, BasketballIcon, CS2Icon } from './icons/AppIcons';
import { POPULAR_TEAMS_DATA, SportData, League } from '../data/teams';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  followedTeams: Team[];
  setFollowedTeams: React.Dispatch<React.SetStateAction<Team[]>>;
}

const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, followedTeams, setFollowedTeams }) => {
  const [wizardStep, setWizardStep] = useState<'idle' | 'sport' | 'league' | 'team'>('idle');
  const [selectedSport, setSelectedSport] = useState<SportData | null>(null);
  const [selectedLeague, setSelectedLeague] = useState<League | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const resetWizard = () => {
    setWizardStep('idle');
    setSelectedSport(null);
    setSelectedLeague(null);
    setSearchTerm('');
  };

  const handleClose = () => {
    resetWizard();
    onClose();
  };
  
  const handleBack = () => {
    setSearchTerm('');
    if (wizardStep === 'team') setWizardStep('league');
    else if (wizardStep === 'league') setWizardStep('sport');
    else if (wizardStep === 'sport') setWizardStep('idle');
  };

  const handleRemoveTeam = (idToRemove: string) => {
    setFollowedTeams((prevTeams) => prevTeams.filter(team => team.id !== idToRemove));
  };

  const handleTeamToggle = (teamToToggle: Omit<Team, 'id'>) => {
    const isCurrentlyFollowed = followedTeams.some(t => t.name === teamToToggle.name);
    if (isCurrentlyFollowed) {
      setFollowedTeams(prev => prev.filter(t => t.name !== teamToToggle.name));
    } else {
      const newTeam: Team = { ...teamToToggle, id: crypto.randomUUID() };
      setFollowedTeams(prev => [...prev, newTeam]);
    }
  };
  
  const handleCustomTeamSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('teamName') as string;
    const sport = formData.get('sport') as Team['sport'];
    
    if (name && sport && !followedTeams.some(t => t.name.toLowerCase() === name.toLowerCase())) {
        const newTeam: Team = { name, sport, id: crypto.randomUUID() };
        setFollowedTeams(prev => [...prev, newTeam]);
        e.currentTarget.reset();
    }
  };

  const filteredLeagues = useMemo(() => {
    if (!selectedSport) return [];
    return selectedSport.leagues.filter(league => league.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [selectedSport, searchTerm]);

  const filteredTeams = useMemo(() => {
    if (!selectedLeague) return [];
    return selectedLeague.teams.filter(team => team.name.toLowerCase().includes(searchTerm.toLowerCase()));
  }, [selectedLeague, searchTerm]);


  const renderWizardStep = () => {
    switch(wizardStep) {
        case 'idle':
            return (
                <div className="p-6 flex flex-col items-center justify-center text-center h-full">
                    <h3 className="text-xl font-bold text-white">Your Team Dashboard</h3>
                    <p className="text-gray-400 mt-2 mb-6">Add teams to see their upcoming fixtures.</p>
                    <button onClick={() => setWizardStep('sport')} className="w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                        Add New Team
                    </button>
                </div>
            )
        case 'sport':
            return (
                <div className="p-6">
                    <div className="grid grid-cols-1 gap-4">
                        {(POPULAR_TEAMS_DATA).map(sportData => (
                             <button key={sportData.sport} onClick={() => { setSelectedSport(sportData); setWizardStep('league'); }} className="flex items-center gap-4 p-4 bg-gray-700 hover:bg-cyan-800/50 rounded-lg transition-colors text-left w-full">
                                {sportData.sport === 'Football' && <FootballIcon className="w-8 h-8 text-cyan-400"/>}
                                {sportData.sport === 'Basketball' && <BasketballIcon className="w-8 h-8 text-cyan-400"/>}
                                {sportData.sport === 'CS2' && <CS2Icon className="w-8 h-8 text-cyan-400"/>}
                                <span className="text-xl font-semibold text-white">{sportData.sport}</span>
                            </button>
                        ))}
                    </div>
                </div>
            )
        case 'league':
            return (
                <div className="p-6 flex flex-col h-full">
                    <input type="text" placeholder={`Search leagues in ${selectedSport?.sport}...`} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md mb-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
                    <div className="overflow-y-auto">
                        <div className="border-t border-b border-gray-700 divide-y divide-gray-700">
                           {filteredLeagues.map(league => (
                               <button key={league.name} onClick={() => { setSelectedLeague(league); setWizardStep('team'); }} className="w-full text-left p-4 text-white hover:bg-gray-700/50 transition-colors">
                                   {league.name}
                               </button>
                           ))}
                        </div>
                    </div>
                </div>
            )
        case 'team':
            return (
                <div className="p-6 flex flex-col h-full">
                    <input type="text" placeholder={`Search teams in ${selectedLeague?.name}...`} value={searchTerm} onChange={e => setSearchTerm(e.target.value)} className="w-full p-3 bg-gray-900 border border-gray-600 rounded-md mb-4 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"/>
                     <div className="overflow-y-auto">
                        <ul className="space-y-3">
                            {filteredTeams.map((team) => {
                              const isFollowed = followedTeams.some(ft => ft.name === team.name);
                              return (
                                <li key={team.name}>
                                  <label className="flex items-center space-x-3 cursor-pointer p-2 rounded-md hover:bg-gray-700/50">
                                    <input
                                      type="checkbox"
                                      checked={isFollowed}
                                      onChange={() => handleTeamToggle(team)}
                                      className="h-5 w-5 rounded bg-gray-700 border-gray-600 text-cyan-600 focus:ring-cyan-500"
                                    />
                                    <span className="text-white">{team.name}</span>
                                  </label>
                                </li>
                              );
                            })}
                        </ul>
                     </div>
                </div>
            )
    }
  }
  
  const getWizardTitle = () => {
      switch(wizardStep) {
          case 'idle': return 'Manage Teams';
          case 'sport': return 'Select a Sport';
          case 'league': return `Select a League`;
          case 'team': return `Select a Team`;
          default: return 'Manage Teams';
      }
  }

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4" onClick={handleClose}>
      <div className="bg-gray-800 rounded-xl shadow-2xl w-full max-w-4xl border border-gray-700 flex flex-col" style={{height: '90vh'}} onClick={(e) => e.stopPropagation()}>
        <header className="p-5 border-b border-gray-700 flex justify-between items-center flex-shrink-0">
          <div className="flex items-center gap-4">
            {wizardStep !== 'idle' && (
                 <button onClick={handleBack} className="text-gray-400 hover:text-white transition-colors" aria-label="Go back">
                    <ChevronLeftIcon className="w-6 h-6" />
                </button>
            )}
            <h2 className="text-2xl font-bold text-white">{getWizardTitle()}</h2>
          </div>
          <button onClick={handleClose} className="text-gray-400 hover:text-white transition-colors" aria-label="Close settings">
            <CloseIcon className="w-6 h-6" />
          </button>
        </header>
        
        <div className="flex-grow flex flex-col md:flex-row min-h-0">
            <div className="w-full md:w-1/2 border-b md:border-b-0 md:border-r border-gray-700 flex flex-col">
                {renderWizardStep()}
            </div>
            <div className="w-full md:w-1/2 p-6 flex flex-col">
                <h3 className="text-lg font-semibold text-gray-200 mb-4 flex-shrink-0">Followed Teams ({followedTeams.length})</h3>
                <div className="overflow-y-auto flex-grow mb-4">
                    {followedTeams.length > 0 ? (
                    <ul className="space-y-3">
                        {followedTeams.map(team => (
                            <li key={team.id} className="flex justify-between items-center bg-gray-900/50 p-3 rounded-md">
                            <div>
                                <p className="font-semibold text-white">{team.name}</p>
                                <p className="text-sm text-gray-400">{team.sport}</p>
                            </div>
                            <button onClick={() => handleRemoveTeam(team.id)} className="text-gray-500 hover:text-red-400 p-1 transition-colors flex-shrink-0" aria-label={`Remove ${team.name}`}>
                                <TrashIcon className="w-5 h-5"/>
                            </button>
                            </li>
                        ))}
                    </ul>
                    ) : (
                    <p className="text-gray-500 text-center py-4">Your list is empty.</p>
                    )}
                </div>
                <div className="flex-shrink-0 border-t border-gray-700 pt-4">
                     <h3 className="text-lg font-semibold text-gray-200 mb-2">Add Custom Team</h3>
                     <p className="text-sm text-gray-400 mb-3">If you can't find your team, add it here.</p>
                     <form onSubmit={handleCustomTeamSubmit} className="space-y-3">
                         <input name="teamName" type="text" placeholder="e.g., Manchester City U21" required className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-cyan-500"/>
                         <select name="sport" required className="w-full p-2 bg-gray-900 border border-gray-600 rounded-md text-white focus:outline-none focus:ring-1 focus:ring-cyan-500">
                             <option value="Football">Football</option>
                             <option value="Basketball">Basketball</option>
                             <option value="CS2">CS2</option>
                         </select>
                         <button type="submit" className="w-full bg-gray-600 hover:bg-gray-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">Add Team</button>
                     </form>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;
