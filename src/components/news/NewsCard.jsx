import React from 'react';
import { ExternalLink, Calendar, User } from 'lucide-react';
import { format, isValid } from 'date-fns';

const NewsCard = ({ article }) => {
  const { title, description, image, url, publishedAt, source, author } = article;
  
  const fallbackImage = 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600&auto=format&fit=crop';
  
  // Format date safely
  let formattedDate = 'Unknown Date';
  try {
    const dateObj = new Date(publishedAt);
    if (isValid(dateObj)) {
      formattedDate = format(dateObj, 'MMM dd, yyyy');
    }
  } catch (e) {}

  return (
    <div className="card group flex flex-col h-full overflow-hidden hover:shadow-xl transition-all duration-300">
      <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-800">
        <img 
          src={image || fallbackImage} 
          alt={title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => { e.target.src = fallbackImage; }}
        />
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white text-xs font-bold px-2 py-1 rounded-md">
          {source}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-bold text-lg leading-tight mb-2 line-clamp-2 group-hover:text-blue-500 transition-colors">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-3 flex-grow">
          {description || "No description available for this article."}
        </p>
        
        <div className="flex items-center justify-between text-xs text-gray-500 dark:text-gray-500 mb-4 pt-4 border-t border-gray-100 dark:border-gray-800">
          <div className="flex items-center gap-1 max-w-[50%]">
            <User className="w-3 h-3 flex-shrink-0" />
            <span className="truncate">{author || 'Unknown'}</span>
          </div>
          <div className="flex items-center gap-1 flex-shrink-0">
            <Calendar className="w-3 h-3" />
            <span>{formattedDate}</span>
          </div>
        </div>
        
        <a 
          href={url} 
          target="_blank" 
          rel="noreferrer" 
          className="btn w-full bg-gray-100 hover:bg-gray-200 dark:bg-gray-800 dark:hover:bg-gray-700 text-gray-900 dark:text-white mt-auto gap-2"
        >
          Read Full Article <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  );
};

export default NewsCard;
