import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { articleService } from '../../services/articleService';
import { LoadingSpinner } from '../common';
import type { Article } from '../../types/api';

export const ArticleList: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const data = await articleService.getArticles();
        setArticles(data);
      } catch (err: any) {
        setError('Failed to load articles');
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, []);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-600 py-8">
        {error}
      </div>
    );
  }

  if (articles.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-600">No articles found.</p>
        <Link to="/write" className="text-medium-green hover:underline">
          Write the first article
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Latest Articles</h1>
      
      <div className="space-y-8">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
};

interface ArticleCardProps {
  article: Article;
}

const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const truncateContent = (content: string, maxLength: number = 200) => {
    // Strip HTML tags for preview
    const text = content.replace(/<[^>]*>/g, '');
    return text.length > maxLength ? text.slice(0, maxLength) + '...' : text;
  };

  return (
    <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className="text-sm text-gray-600">
            By Author • {formatDate(article.createdAt)}
          </div>
        </div>
      </div>

      <Link to={`/articles/${article.id}`} className="block">
        <h2 className="text-xl font-bold text-gray-900 mb-3 hover:text-medium-green transition-colors">
          {article.title}
        </h2>
        
        <p className="text-gray-600 mb-4 leading-relaxed">
          {truncateContent(article.content)}
        </p>
      </Link>

      <div className="flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {article.tags.map((tag) => (
            <Link
              key={tag.id}
              to={`/tags/${tag.id}`}
              className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full hover:bg-gray-200 transition-colors"
            >
              {tag.name}
            </Link>
          ))}
        </div>
        
        <Link
          to={`/articles/${article.id}`}
          className="text-medium-green text-sm font-medium hover:underline"
        >
          Read more
        </Link>
      </div>
    </article>
  );
};
