import { useState, useEffect, useCallback } from 'react';
import { fetchNewsArticles } from '../services/newsApi';

const CACHE_KEY = 'news_cache';
const CACHE_EXPIRY = 15 * 60 * 1000; // 15 minutes

export const useNewsData = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortBy, setSortBy] = useState('date'); // 'date' or 'source'

  const loadNews = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    setError(null);

    try {
      if (!forceRefresh) {
        const cached = localStorage.getItem(CACHE_KEY);
        if (cached) {
          const { data, timestamp } = JSON.parse(cached);
          if (Date.now() - timestamp < CACHE_EXPIRY) {
            setArticles(data);
            setLoading(false);
            return;
          }
        }
      }

      const query = category !== 'All' ? `space AND ${category}` : 'space OR ISS OR astronomy';
      const data = await fetchNewsArticles(query);
      
      setArticles(data);
      localStorage.setItem(CACHE_KEY, JSON.stringify({ data, timestamp: Date.now() }));
    } catch (err) {
      setError('Failed to fetch news articles. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    loadNews();
  }, [loadNews]);

  // Derived state for filtering and sorting
  const filteredAndSortedArticles = articles
    .filter(article => {
      if (!searchQuery) return true;
      return article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
             (article.description && article.description.toLowerCase().includes(searchQuery.toLowerCase()));
    })
    .sort((a, b) => {
      if (sortBy === 'date') {
        return new Date(b.publishedAt) - new Date(a.publishedAt);
      } else if (sortBy === 'source') {
        return a.source.localeCompare(b.source);
      }
      return 0;
    });

  return {
    articles: filteredAndSortedArticles,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    category,
    setCategory,
    sortBy,
    setSortBy,
    refreshNews: () => loadNews(true)
  };
};
