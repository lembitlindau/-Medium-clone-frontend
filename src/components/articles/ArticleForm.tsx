import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { articleService } from '../../services/articleService';
import { tagService } from '../../services/tagService';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Textarea } from '../common';
import type { CreateArticleRequest, Article, Tag } from '../../types/api';

interface ArticleFormData extends CreateArticleRequest {
  selectedTags: string[];
}

export const ArticleForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [availableTags, setAvailableTags] = useState<Tag[]>([]);
  const [isEditMode] = useState(!!id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
  } = useForm<ArticleFormData>();

  const selectedTags = watch('selectedTags') || [];

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const fetchData = async () => {
      try {
        // Fetch available tags
        const tags = await tagService.getTags();
        setAvailableTags(tags);

        // If editing, fetch article data
        if (isEditMode && id) {
          const article = await articleService.getArticleById(id);
          
          // Check if user owns this article
          if (article.authorId !== user?.id) {
            navigate('/articles');
            return;
          }

          setValue('title', article.title);
          setValue('content', article.content);
          setValue('selectedTags', article.tags.map(tag => tag.id));
        }
      } catch (err) {
        setError('Failed to load data');
      }
    };

    fetchData();
  }, [isEditMode, id, navigate, isAuthenticated, user?.id, setValue]);

  const onSubmit = async (data: ArticleFormData) => {
    setIsLoading(true);
    setError('');

    try {
      const articleData = {
        title: data.title,
        content: data.content,
      };

      let articleId: string;

      if (isEditMode && id) {
        await articleService.partialUpdateArticle(id, articleData);
        articleId = id;
      } else {
        const newArticle = await articleService.createArticle(articleData);
        articleId = newArticle.id;
      }

      // Update tags if any selected
      if (data.selectedTags.length > 0) {
        await articleService.addTagsToArticle(articleId, data.selectedTags);
      }

      navigate(`/articles/${articleId}`);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save article');
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTag = (tagId: string) => {
    const currentTags = selectedTags || [];
    const newTags = currentTags.includes(tagId)
      ? currentTags.filter(id => id !== tagId)
      : [...currentTags, tagId];
    
    setValue('selectedTags', newTags);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          {isEditMode ? 'Edit Article' : 'Write New Article'}
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Title"
            placeholder="Enter article title..."
            {...register('title', {
              required: 'Title is required',
              minLength: {
                value: 5,
                message: 'Title must be at least 5 characters',
              },
              maxLength: {
                value: 200,
                message: 'Title must be less than 200 characters',
              },
            })}
            error={errors.title?.message}
          />

          <Textarea
            label="Content"
            placeholder="Write your article content..."
            rows={20}
            {...register('content', {
              required: 'Content is required',
              minLength: {
                value: 100,
                message: 'Content must be at least 100 characters',
              },
            })}
            error={errors.content?.message}
          />

          {/* Tags Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Tags
            </label>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
              {availableTags.map((tag) => (
                <label
                  key={tag.id}
                  className={`flex items-center space-x-2 p-2 rounded cursor-pointer border transition-colors ${
                    selectedTags.includes(tag.id)
                      ? 'bg-medium-green text-white border-medium-green'
                      : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedTags.includes(tag.id)}
                    onChange={() => toggleTag(tag.id)}
                    className="sr-only"
                  />
                  <span className="text-sm">{tag.name}</span>
                </label>
              ))}
            </div>
            {availableTags.length === 0 && (
              <p className="text-gray-500 text-sm">No tags available</p>
            )}
          </div>

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/articles')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isLoading}
              disabled={isLoading}
            >
              {isEditMode ? 'Update Article' : 'Publish Article'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
