import React from 'react';
import NewsCard from './NewsCard';
import NewsFilters from './NewsFilters';
import NewsDistributionChart from '../../charts/NewsDistributionChart';
import { Newspaper, RefreshCw, AlertCircle, PieChart as PieChartIcon } from 'lucide-react';

const NewsSkeleton = () => (
  <div className="card h-full animate-pulse flex flex-col">
    <div className="h-48 bg-gray-200 dark:bg-gray-800 w-full" />
    <div className="p-5 flex flex-col gap-3 flex-grow">
      <div className="h-6 bg-gray-200 dark:bg-gray-800 rounded w-3/4" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-full mt-2" />
      <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-5/6" />
      <div className="mt-auto pt-4 flex justify-between">
        <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/4" />
        <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-1/4" />
      </div>
      <div className="h-10 bg-gray-200 dark:bg-gray-800 rounded w-full mt-4" />
    </div>
  </div>
);

const NewsDashboard = ({ newsData }) => {
  const { 
    articles, 
    loading, 
    error, 
    searchQuery, 
    setSearchQuery, 
    category, 
    setCategory, 
    sortBy, 
    setSortBy, 
    refreshNews 
  } = newsData;

  return (
    <div className="flex flex-col gap-6 mt-12">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Newspaper className="w-8 h-8 text-indigo-500" />
            Space & Science News
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Latest updates from around the galaxy</p>
        </div>
        <button 
          onClick={refreshNews}
          disabled={loading}
          className="btn bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-900/30 dark:hover:bg-indigo-900/50 text-indigo-600 dark:text-indigo-400 gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          <span className="hidden sm:inline">Refresh News</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 flex flex-col gap-6">
          <NewsFilters 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            category={category}
            setCategory={setCategory}
            sortBy={sortBy}
            setSortBy={setSortBy}
          />

          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 p-4 rounded-lg flex items-center gap-3 border border-red-200 dark:border-red-800">
              <AlertCircle className="w-5 h-5 flex-shrink-0" />
              <div className="flex-grow">
                <p className="font-medium">Error loading news</p>
                <p className="text-sm">{error}</p>
              </div>
              <button 
                onClick={refreshNews}
                className="px-3 py-1 bg-red-100 dark:bg-red-900/40 hover:bg-red-200 dark:hover:bg-red-900/60 rounded text-sm font-medium transition-colors"
              >
                Retry
              </button>
            </div>
          )}

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => <NewsSkeleton key={i} />)}
            </div>
          ) : articles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article, index) => (
                <NewsCard key={`${article.url}-${index}`} article={article} />
              ))}
            </div>
          ) : !error && (
            <div className="card p-12 text-center flex flex-col items-center justify-center text-gray-500">
              <Newspaper className="w-12 h-12 mb-4 text-gray-300 dark:text-gray-600" />
              <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">No articles found</h3>
              <p>Try adjusting your search filters or category.</p>
              <button onClick={() => { setSearchQuery(''); setCategory('All'); }} className="mt-4 btn btn-primary">
                Clear Filters
              </button>
            </div>
          )}
        </div>

        <div className="lg:col-span-1">
          <div className="card p-6 sticky top-24">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <PieChartIcon className="w-5 h-5 text-indigo-500" />
              News Sources
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Distribution of current articles by publisher.
            </p>
            {loading ? (
              <div className="h-64 flex items-center justify-center text-gray-500 text-sm animate-pulse">
                Loading chart...
              </div>
            ) : articles.length > 0 ? (
              <NewsDistributionChart articles={articles} />
            ) : (
              <div className="h-64 flex items-center justify-center text-gray-400 text-sm italic">
                No data for chart
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDashboard;
