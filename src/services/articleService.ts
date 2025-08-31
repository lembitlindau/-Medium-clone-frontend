import apiClient from './api';
import type { 
  Article, 
  CreateArticleRequest, 
  UpdateArticleRequest,
  Tag 
} from '../types/api';

export const articleService = {
  // Get all articles
  getArticles: async (): Promise<Article[]> => {
    const response = await apiClient.get<Article[]>('/articles');
    return response.data;
  },

  // Get article by ID
  getArticleById: async (id: string): Promise<Article> => {
    const response = await apiClient.get<Article>(`/articles/${id}`);
    return response.data;
  },

  // Create new article
  createArticle: async (articleData: CreateArticleRequest): Promise<Article> => {
    const response = await apiClient.post<Article>('/articles', articleData);
    return response.data;
  },

  // Update article (full update)
  updateArticle: async (id: string, articleData: Article): Promise<Article> => {
    const response = await apiClient.put<Article>(`/articles/${id}`, articleData);
    return response.data;
  },

  // Partially update article
  partialUpdateArticle: async (id: string, articleData: UpdateArticleRequest): Promise<Article> => {
    const response = await apiClient.patch<Article>(`/articles/${id}`, articleData);
    return response.data;
  },

  // Delete article
  deleteArticle: async (id: string): Promise<void> => {
    await apiClient.delete(`/articles/${id}`);
  },

  // Get tags for an article
  getArticleTags: async (id: string): Promise<Tag[]> => {
    const response = await apiClient.get<Tag[]>(`/articles/${id}/tags`);
    return response.data;
  },

  // Add tags to an article
  addTagsToArticle: async (id: string, tagIds: string[]): Promise<void> => {
    await apiClient.post(`/articles/${id}/tags`, tagIds);
  },

  // Remove tags from an article
  removeTagsFromArticle: async (id: string, tagIds: string[]): Promise<void> => {
    await apiClient.delete(`/articles/${id}/tags`, { data: tagIds });
  },
};
