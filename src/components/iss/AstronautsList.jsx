import React from 'react';
import { Users } from 'lucide-react';

const AstronautsList = ({ astronauts }) => {
  return (
    <div className="card p-6 flex flex-col h-full">
      <div className="flex items-center gap-2 mb-4">
        <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
          <Users className="w-5 h-5" />
        </div>
        <h2 className="text-xl font-bold">People in Space</h2>
      </div>
      
      <div className="flex items-center gap-3 mb-6">
        <span className="text-4xl font-black text-blue-600 dark:text-blue-400">{astronauts.number || 0}</span>
        <span className="text-sm text-gray-500 dark:text-gray-400 leading-tight">Total<br/>Astronauts</span>
      </div>

      <div className="flex-grow overflow-y-auto pr-2 custom-scrollbar">
        {astronauts.people && astronauts.people.length > 0 ? (
          <ul className="space-y-3">
            {astronauts.people.map((person, index) => (
              <li key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-100 dark:border-gray-700/50">
                <div className="w-8 h-8 rounded-full bg-blue-200 dark:bg-blue-800 flex items-center justify-center text-blue-700 dark:text-blue-300 font-bold text-xs uppercase">
                  {person.name.substring(0, 2)}
                </div>
                <div>
                  <p className="font-semibold text-sm">{person.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{person.craft}</p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-gray-500 text-sm">No astronauts data available.</p>
        )}
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: var(--border);
          border-radius: 20px;
        }
      `}</style>
    </div>
  );
};

export default AstronautsList;
