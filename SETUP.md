# Development Setup Instructions

## Quick Start

1. **Start the Backend API**
   ```bash
   # Navigate to your backend project
   cd path/to/Medium-clone-API
   
   # Start MongoDB with Docker
   docker-compose up -d
   
   # Install dependencies (if not done already)
   npm install
   
   # Start the API server
   npm start
   ```
   
   The API should be running on `http://localhost:9999`

2. **Start the Frontend**
   ```bash
   # Navigate to this frontend project
   cd path/to/Medium-clone-frontend
   
   # Install dependencies (if not done already)
   npm install
   
   # Start the development server
   npm run dev
   ```
   
   The frontend will be available on `http://localhost:3000`

## Testing the Application

1. **Open your browser** and go to `http://localhost:3000`

2. **Create an account**:
   - Click "Get started" or go to `/register`
   - Fill in all required fields (username, email, password, bio, avatar URL)
   - Submit the form

3. **Test authentication**:
   - Login with your credentials
   - Notice the header changes to show your profile
   - Try accessing protected routes like `/write`

4. **Test article management**:
   - Create a new article at `/write`
   - View articles at `/articles`
   - Edit your own articles
   - Delete your own articles

5. **Test tag management**:
   - View tags at `/tags`
   - Create new tags (if authenticated)
   - Associate tags with articles
   - Browse articles by tags

## API Endpoints Coverage

### ✅ Implemented Endpoints

**Sessions (Authentication)**
- ✅ POST `/sessions` - Login
- ✅ DELETE `/sessions` - Logout

**Users**
- ✅ GET `/users` - Get all users
- ✅ POST `/users` - Create user (registration)
- ✅ GET `/users/{id}` - Get user by ID
- ✅ PUT `/users/{id}` - Update user
- ✅ PATCH `/users/{id}` - Partially update user
- ✅ DELETE `/users/{id}` - Delete user

**Articles**
- ✅ GET `/articles` - Get all articles
- ✅ POST `/articles` - Create article
- ✅ GET `/articles/{id}` - Get article by ID
- ✅ PUT `/articles/{id}` - Update article
- ✅ PATCH `/articles/{id}` - Partially update article
- ✅ DELETE `/articles/{id}` - Delete article
- ✅ GET `/articles/{id}/tags` - Get article tags
- ✅ POST `/articles/{id}/tags` - Add tags to article
- ✅ DELETE `/articles/{id}/tags` - Remove tags from article

**Tags**
- ✅ GET `/tags` - Get all tags
- ✅ POST `/tags` - Create tag
- ✅ GET `/tags/{id}` - Get tag by ID
- ✅ PUT `/tags/{id}` - Update tag
- ✅ PATCH `/tags/{id}` - Partially update tag
- ✅ DELETE `/tags/{id}` - Delete tag

## Features

### 🔐 Authentication & Authorization
- User registration and login
- JWT token management
- Protected routes
- Persistent sessions
- Logout functionality

### 📝 Article Management
- Create, read, update, delete articles
- Rich content support
- Author attribution
- Tag association
- User ownership validation

### 🏷️ Tag System
- Tag creation and management
- Article-tag associations
- Tag-based filtering
- CRUD operations

### 🎨 User Interface
- Responsive design
- Modern UI with Tailwind CSS
- Loading states
- Error handling
- Form validation

### 🛠️ Developer Experience
- TypeScript for type safety
- ESLint for code quality
- Hot reload in development
- Environment configuration
- Modular architecture

## Troubleshooting

### Common Issues

1. **API Connection Issues**
   - Ensure backend is running on port 9999
   - Check CORS settings in backend
   - Verify environment variables

2. **Authentication Issues**
   - Clear localStorage if tokens are corrupted
   - Check JWT token expiration
   - Verify backend authentication endpoints

3. **Build Issues**
   - Clear node_modules and reinstall
   - Check for TypeScript errors
   - Verify all dependencies are installed

### Development Tips

1. **Use Browser DevTools**
   - Check Network tab for API calls
   - Monitor Console for errors
   - Use React DevTools for component inspection

2. **Backend API Documentation**
   - Visit `http://localhost:9999/api-docs` for Swagger UI
   - Test endpoints directly with Swagger

3. **Code Organization**
   - Follow the existing folder structure
   - Use TypeScript interfaces
   - Keep components small and focused
