
import React from 'react';
import { Game } from '../types';
import { CalendarIcon } from './icons/CalendarIcon';

interface GameCardProps {
  game: Game;
  teamName: string;
}

const GameCard: React.FC<GameCardProps> = ({ game, teamName }) => {
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString(undefined, {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
    } catch (e) {
      return "Invalid Date";
    }
  };

  const formatTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleTimeString(undefined, {
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      });
    } catch (e) {
      return "Invalid Time";
    }
  };

  const formatGoogleCalendarDate = (date: Date): string => {
    return date.toISOString().replace(/-|:|\.\d+/g, '');
  };

  const handleAddToCalendar = () => {
    try {
      const startDate = new Date(game.dateTime);
      // Assume a 2.5 hour duration for the event
      const endDate = new Date(startDate.getTime() + 2.5 * 60 * 60 * 1000);

      const title = encodeURIComponent(`${teamName} vs ${game.opponent}`);
      const details = encodeURIComponent(
        `Competition: ${game.competition}\nLocation: ${game.location}`
      );
      const location = encodeURIComponent(game.location);
      const dates = `${formatGoogleCalendarDate(startDate)}/${formatGoogleCalendarDate(endDate)}`;

      const calendarUrl = `https://www.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;

      window.open(calendarUrl, '_blank', 'noopener,noreferrer');
    } catch (error) {
      console.error("Failed to generate calendar link", error);
      alert("Could not generate the calendar link due to an invalid date format.");
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-6 flex flex-col justify-between transition-transform transform hover:scale-105 hover:shadow-cyan-500/10 border border-gray-700">
      <div>
        <p className="text-sm text-cyan-400 font-semibold">{game.competition}</p>
        <h3 className="text-2xl font-bold mt-1 text-gray-100">vs {game.opponent}</h3>
        <p className="text-gray-400 mt-2">{game.location}</p>
        
        <div className="mt-4 border-t border-gray-700 pt-4 text-gray-300">
          <p className="font-medium">{formatDate(game.dateTime)}</p>
          <p className="text-lg font-semibold text-gray-100">{formatTime(game.dateTime)}</p>
        </div>
      </div>
      
      <button 
        onClick={handleAddToCalendar}
        className="mt-6 w-full bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-3 px-4 rounded-lg flex items-center justify-center gap-2 transition-colors focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-75"
      >
        <CalendarIcon className="w-5 h-5" />
        Add to Google Calendar
      </button>
    </div>
  );
};

export default GameCard;
