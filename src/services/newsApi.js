import axios from 'axios';

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;

// Using GNews as default for Vercel deployment (NewsAPI.org blocks CORS on free tier)
const BASE_URL = 'https://gnews.io/api/v4/search';

export const fetchNewsArticles = async (query = 'space OR ISS OR astronomy', category = 'science') => {
  try {
    // If no API key is provided, we might return mock data or throw
    if (!API_KEY || API_KEY === 'your_news_api_key_here') {
      console.warn("No valid News API key provided. Please add VITE_NEWS_API_KEY to .env");
      return [];
    }

    const response = await axios.get(BASE_URL, {
      params: {
        q: query,
        lang: 'en',
        max: 10,
        apikey: API_KEY,
        topic: category, // For GNews, category works if using top-headlines, but here we use search
      }
    });

    if (response.data && response.data.articles) {
      // Map GNews format to the expected format
      return response.data.articles.map(article => ({
        title: article.title,
        description: article.description,
        image: article.image,
        url: article.url,
        publishedAt: article.publishedAt,
        source: article.source.name,
        author: article.source.name // GNews doesn't always provide author
      }));
    }
    return [];
  } catch (error) {
    console.error('Error fetching news:', error);
    throw error;
  }
};
