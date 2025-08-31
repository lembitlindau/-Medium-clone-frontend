import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { LoginPage } from './components/auth/LoginPage';
import { RegisterPage } from './components/auth/RegisterPage';
import { ArticleList } from './components/articles/ArticleList';
import { ArticleDetail } from './components/articles/ArticleDetail';
import { ArticleForm } from './components/articles/ArticleForm';
import { TagList } from './components/tags/TagList';
import { TagForm } from './components/tags/TagForm';
import { LoadingSpinner } from './components/common';

// Protected Route Component
const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

// Home Page Component
const HomePage: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-gray-900 mb-4">
          Welcome to Medium Clone
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          A place to read, write, and connect with great minds.
        </p>
        <div className="space-x-4">
          <a
            href="/articles"
            className="inline-block bg-medium-green text-white px-6 py-3 rounded-full font-medium hover:bg-green-700 transition-colors"
          >
            Start Reading
          </a>
          <a
            href="/register"
            className="inline-block border border-medium-green text-medium-green px-6 py-3 rounded-full font-medium hover:bg-medium-green hover:text-white transition-colors"
          >
            Start Writing
          </a>
        </div>
      </div>

      {/* Featured Content */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Latest Articles</h2>
          <p className="text-gray-600 mb-4">
            Discover fresh perspectives and insightful articles from our community of writers.
          </p>
          <a href="/articles" className="text-medium-green font-medium hover:underline">
            Browse articles →
          </a>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Explore Topics</h2>
          <p className="text-gray-600 mb-4">
            Find articles by topics that interest you most.
          </p>
          <a href="/tags" className="text-medium-green font-medium hover:underline">
            View topics →
          </a>
        </div>
      </div>
    </div>
  );
};

// Main App Component
const AppContent: React.FC = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/articles" element={<ArticleList />} />
        <Route path="/articles/:id" element={<ArticleDetail />} />
        <Route path="/tags" element={<TagList />} />
        
        {/* Protected Routes */}
        <Route path="/write" element={
          <ProtectedRoute>
            <ArticleForm />
          </ProtectedRoute>
        } />
        <Route path="/articles/:id/edit" element={
          <ProtectedRoute>
            <ArticleForm />
          </ProtectedRoute>
        } />
        <Route path="/tags/new" element={
          <ProtectedRoute>
            <TagForm />
          </ProtectedRoute>
        } />
        <Route path="/tags/:id/edit" element={
          <ProtectedRoute>
            <TagForm />
          </ProtectedRoute>
        } />
        
        {/* Catch all route */}
        <Route path="*" element={
          <div className="text-center py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
            <p className="text-gray-600 mb-4">Page not found</p>
            <a href="/" className="text-medium-green hover:underline">
              Go back home
            </a>
          </div>
        } />
      </Routes>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </Router>
  );
};

export default App;
