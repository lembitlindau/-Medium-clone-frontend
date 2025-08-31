import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { tagService } from '../../services/tagService';
import { useAuth } from '../../context/AuthContext';
import { Button, Input, Textarea } from '../common';
import type { CreateTagRequest, Tag } from '../../types/api';

export const TagForm: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [isEditMode] = useState(!!id);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<CreateTagRequest>();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    // If editing, fetch tag data
    if (isEditMode && id) {
      const fetchTag = async () => {
        try {
          const tag = await tagService.getTagById(id);
          setValue('name', tag.name);
          setValue('description', tag.description);
        } catch (err) {
          setError('Failed to load tag');
        }
      };

      fetchTag();
    }
  }, [isEditMode, id, navigate, isAuthenticated, setValue]);

  const onSubmit = async (data: CreateTagRequest) => {
    setIsLoading(true);
    setError('');

    try {
      if (isEditMode && id) {
        await tagService.partialUpdateTag(id, data);
      } else {
        await tagService.createTag(data);
      }

      navigate('/tags');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to save tag');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">
          {isEditMode ? 'Edit Tag' : 'Create New Tag'}
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Tag Name"
            placeholder="Enter tag name..."
            {...register('name', {
              required: 'Tag name is required',
              minLength: {
                value: 2,
                message: 'Tag name must be at least 2 characters',
              },
              maxLength: {
                value: 50,
                message: 'Tag name must be less than 50 characters',
              },
              pattern: {
                value: /^[a-zA-Z0-9\s-]+$/,
                message: 'Tag name can only contain letters, numbers, spaces, and hyphens',
              },
            })}
            error={errors.name?.message}
          />

          <Textarea
            label="Description"
            placeholder="Describe what this tag is about..."
            rows={4}
            {...register('description', {
              required: 'Description is required',
              minLength: {
                value: 10,
                message: 'Description must be at least 10 characters',
              },
              maxLength: {
                value: 500,
                message: 'Description must be less than 500 characters',
              },
            })}
            error={errors.description?.message}
          />

          <div className="flex justify-end space-x-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => navigate('/tags')}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              isLoading={isLoading}
              disabled={isLoading}
            >
              {isEditMode ? 'Update Tag' : 'Create Tag'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
