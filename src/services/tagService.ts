import apiClient from './api';
import type { Tag, CreateTagRequest, UpdateTagRequest } from '../types/api';

export const tagService = {
  // Get all tags
  getTags: async (): Promise<Tag[]> => {
    const response = await apiClient.get<Tag[]>('/tags');
    return response.data;
  },

  // Get tag by ID
  getTagById: async (id: string): Promise<Tag> => {
    const response = await apiClient.get<Tag>(`/tags/${id}`);
    return response.data;
  },

  // Create new tag
  createTag: async (tagData: CreateTagRequest): Promise<Tag> => {
    const response = await apiClient.post<Tag>('/tags', tagData);
    return response.data;
  },

  // Update tag (full update)
  updateTag: async (id: string, tagData: Tag): Promise<Tag> => {
    const response = await apiClient.put<Tag>(`/tags/${id}`, tagData);
    return response.data;
  },

  // Partially update tag
  partialUpdateTag: async (id: string, tagData: UpdateTagRequest): Promise<Tag> => {
    const response = await apiClient.patch<Tag>(`/tags/${id}`, tagData);
    return response.data;
  },

  // Delete tag
  deleteTag: async (id: string): Promise<void> => {
    await apiClient.delete(`/tags/${id}`);
  },
};
