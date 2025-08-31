// API types based on the OpenAPI specification

export interface User {
  id: string;
  username: string;
  email: string;
  password?: string;
  bio: string;
  avatar: string;
}

export interface Tag {
  id: string;
  name: string;
  description: string;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  authorId: string;
  createdAt: string;
  tags: Tag[];
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
}

export interface CreateUserRequest {
  username: string;
  email: string;
  password: string;
  bio: string;
  avatar: string;
}

export interface UpdateUserRequest {
  username?: string;
  email?: string;
  bio?: string;
  avatar?: string;
}

export interface CreateArticleRequest {
  title: string;
  content: string;
}

export interface UpdateArticleRequest {
  title?: string;
  content?: string;
}

export interface CreateTagRequest {
  name: string;
  description: string;
}

export interface UpdateTagRequest {
  name?: string;
  description?: string;
}
