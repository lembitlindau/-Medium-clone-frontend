import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { articleService } from '../../services/articleService';
import { userService } from '../../services/userService';
import { useAuth } from '../../context/AuthContext';
import { LoadingSpinner, Button } from '../common';
import type { Article, User } from '../../types/api';

export const ArticleDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user: currentUser, isAuthenticated } = useAuth();
  
  const [article, setArticle] = useState<Article | null>(null);
  const [author, setAuthor] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchArticle = async () => {
      if (!id) return;
      
      try {
        const [articleData, userData] = await Promise.all([
          articleService.getArticleById(id),
          articleService.getArticleById(id).then(article => 
            userService.getUserById(article.authorId)
          )
        ]);
        
        setArticle(articleData);
        setAuthor(userData);
      } catch (err: any) {
        setError('Failed to load article');
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticle();
  }, [id]);

  const handleDelete = async () => {
    if (!article || !window.confirm('Are you sure you want to delete this article?')) {
      return;
    }

    try {
      await articleService.deleteArticle(article.id);
      navigate('/articles');
    } catch (err) {
      alert('Failed to delete article');
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (error || !article) {
    return (
      <div className="text-center text-red-600 py-8">
        {error || 'Article not found'}
      </div>
    );
  }

  const isOwner = isAuthenticated && currentUser?.id === article.authorId;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <article className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        {/* Header */}
        <header className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {article.title}
          </h1>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {author && (
                <div className="flex items-center space-x-3">
                  <img
                    src={author.avatar}
                    alt={author.username}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <Link
                      to={`/profile/${author.id}`}
                      className="font-medium text-gray-900 hover:text-medium-green"
                    >
                      {author.username}
                    </Link>
                    <p className="text-sm text-gray-600">
                      {formatDate(article.createdAt)}
                    </p>
                  </div>
                </div>
              )}
            </div>
            
            {isOwner && (
              <div className="flex space-x-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => navigate(`/articles/${article.id}/edit`)}
                >
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDelete}
                >
                  Delete
                </Button>
              </div>
            )}
          </div>
        </header>

        {/* Content */}
        <div 
          className="prose max-w-none mb-8"
          dangerouslySetInnerHTML={{ __html: article.content }}
        />

        {/* Tags */}
        {article.tags.length > 0 && (
          <div className="border-t pt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-3">Tags</h3>
            <div className="flex flex-wrap gap-2">
              {article.tags.map((tag) => (
                <Link
                  key={tag.id}
                  to={`/tags/${tag.id}`}
                  className="inline-block bg-gray-100 text-gray-700 px-3 py-1 rounded-full hover:bg-gray-200 transition-colors"
                >
                  {tag.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </div>
  );
};
