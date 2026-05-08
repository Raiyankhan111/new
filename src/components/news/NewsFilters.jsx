import React from 'react';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

const CATEGORIES = ['All', 'Space', 'Astronomy', 'Technology', 'Science'];

const NewsFilters = ({ 
  searchQuery, 
  setSearchQuery, 
  category, 
  setCategory, 
  sortBy, 
  setSortBy 
}) => {
  return (
    <div className="card p-4 flex flex-col md:flex-row gap-4 justify-between items-center bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
      <div className="relative w-full md:w-96">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-gray-400" />
        </div>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search news..."
          className="block w-full pl-10 pr-3 py-2 border border-gray-200 dark:border-gray-700 rounded-lg leading-5 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
        />
      </div>

      <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
        <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-lg p-1 bg-white dark:bg-gray-900 overflow-x-auto">
          <Filter className="w-4 h-4 text-gray-400 ml-2" />
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-1 text-sm rounded-md whitespace-nowrap transition-colors ${
                category === cat 
                  ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 font-medium' 
                  : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 border border-gray-200 dark:border-gray-700 rounded-lg px-3 py-1 bg-white dark:bg-gray-900">
          <SlidersHorizontal className="w-4 h-4 text-gray-400" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-transparent border-none text-sm text-gray-700 dark:text-gray-300 focus:ring-0 cursor-pointer outline-none"
          >
            <option value="date" className="bg-white dark:bg-gray-800">Latest First</option>
            <option value="source" className="bg-white dark:bg-gray-800">By Source</option>
          </select>
        </div>
      </div>
    </div>
  );
};

export default NewsFilters;
