import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { tagService } from '../../services/tagService';
import { useAuth } from '../../context/AuthContext';
import { LoadingSpinner, Button } from '../common';
import type { Tag } from '../../types/api';

export const TagList: React.FC = () => {
  const [tags, setTags] = useState<Tag[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchTags = async () => {
      try {
        const data = await tagService.getTags();
        setTags(data);
      } catch (err: any) {
        setError('Failed to load tags');
      } finally {
        setIsLoading(false);
      }
    };

    fetchTags();
  }, []);

  const handleDelete = async (tagId: string) => {
    if (!window.confirm('Are you sure you want to delete this tag?')) {
      return;
    }

    try {
      await tagService.deleteTag(tagId);
      setTags(tags.filter(tag => tag.id !== tagId));
    } catch (err) {
      alert('Failed to delete tag');
    }
  };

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

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Tags</h1>
        {isAuthenticated && (
          <Button>
            <Link to="/tags/new" className="text-white">
              Create Tag
            </Link>
          </Button>
        )}
      </div>

      {tags.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-600">No tags found.</p>
          {isAuthenticated && (
            <Link to="/tags/new" className="text-medium-green hover:underline">
              Create the first tag
            </Link>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {tags.map((tag) => (
            <TagCard 
              key={tag.id} 
              tag={tag} 
              onDelete={handleDelete}
              showActions={isAuthenticated}
            />
          ))}
        </div>
      )}
    </div>
  );
};

interface TagCardProps {
  tag: Tag;
  onDelete: (tagId: string) => void;
  showActions: boolean;
}

const TagCard: React.FC<TagCardProps> = ({ tag, onDelete, showActions }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-3">
        <h3 className="text-lg font-semibold text-gray-900">
          {tag.name}
        </h3>
        {showActions && (
          <div className="flex space-x-2">
            <Link
              to={`/tags/${tag.id}/edit`}
              className="text-blue-600 hover:text-blue-800 text-sm"
            >
              Edit
            </Link>
            <button
              onClick={() => onDelete(tag.id)}
              className="text-red-600 hover:text-red-800 text-sm"
            >
              Delete
            </button>
          </div>
        )}
      </div>
      
      <p className="text-gray-600 text-sm mb-4">
        {tag.description}
      </p>
      
      <Link
        to={`/tags/${tag.id}`}
        className="text-medium-green text-sm font-medium hover:underline"
      >
        View articles with this tag
      </Link>
    </div>
  );
};
