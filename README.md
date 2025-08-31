# Medium Clone Frontend

A modern React TypeScript frontend application for the Medium Clone API. This application provides a complete interface for managing users, articles, and tags with authentication.

## Features

### 🔐 Authentication
- User registration and login
- JWT token-based authentication
- Protected routes for authenticated users
- Persistent login sessions

### 📝 Article Management
- View all articles with pagination
- Read individual articles with full content
- Create new articles (authenticated users)
- Edit your own articles
- Delete your own articles
- Rich text content support
- Tag association with articles

### 🏷️ Tag Management
- Browse all available tags
- Create new tags (authenticated users)
- Edit existing tags
- Delete tags
- Filter articles by tags

### 👤 User Management
- User profiles
- Avatar display
- User bio information

## API Coverage

This frontend covers all endpoints from the Medium Clone API:

### Sessions (Authentication)
- `POST /sessions` - Login
- `DELETE /sessions` - Logout

### Users
- `GET /users` - Get all users
- `POST /users` - Create user (registration)
- `GET /users/{id}` - Get user by ID
- `PUT /users/{id}` - Update user
- `PATCH /users/{id}` - Partially update user
- `DELETE /users/{id}` - Delete user

### Articles
- `GET /articles` - Get all articles
- `POST /articles` - Create article
- `GET /articles/{id}` - Get article by ID
- `PUT /articles/{id}` - Update article
- `PATCH /articles/{id}` - Partially update article
- `DELETE /articles/{id}` - Delete article
- `GET /articles/{id}/tags` - Get article tags
- `POST /articles/{id}/tags` - Add tags to article
- `DELETE /articles/{id}/tags` - Remove tags from article

### Tags
- `GET /tags` - Get all tags
- `POST /tags` - Create tag
- `GET /tags/{id}` - Get tag by ID
- `PUT /tags/{id}` - Update tag
- `PATCH /tags/{id}` - Partially update tag
- `DELETE /tags/{id}` - Delete tag

## Technology Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **React Router v6** - Client-side routing
- **Axios** - HTTP client for API requests
- **React Hook Form** - Form management
- **Tailwind CSS** - Utility-first CSS framework
- **Context API** - State management for authentication

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- The Medium Clone API backend running on `http://localhost:9999`

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd medium-clone-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

### Backend Setup

Make sure the Medium Clone API is running on `http://localhost:9999`. The frontend is configured to proxy API requests to this URL.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # React components
│   ├── auth/           # Authentication components
│   ├── articles/       # Article-related components
│   ├── tags/           # Tag management components
│   ├── layout/         # Layout components
│   └── common/         # Reusable UI components
├── context/            # React Context providers
├── services/           # API service functions
├── types/              # TypeScript type definitions
├── utils/              # Utility functions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Key Components

### Authentication
- `LoginPage` - User login form
- `RegisterPage` - User registration form
- `AuthContext` - Authentication state management

### Articles
- `ArticleList` - Display all articles
- `ArticleDetail` - Single article view
- `ArticleForm` - Create/edit article form

### Tags
- `TagList` - Display all tags
- `TagForm` - Create/edit tag form

### Layout
- `Header` - Navigation bar with user menu
- `Layout` - Main layout wrapper

## API Configuration

The application is configured to work with the Medium Clone API:

- **Base URL**: `http://localhost:9999`
- **Authentication**: JWT Bearer tokens
- **Content Type**: `application/json`

## Features in Detail

### Authentication Flow
1. Users can register with username, email, password, bio, and avatar
2. Login provides JWT token stored in localStorage
3. Token is automatically included in all API requests
4. Protected routes redirect to login if not authenticated

### Article Management
1. Public article listing accessible to all users
2. Full article content with HTML support
3. Author information and creation date
4. Tag association and filtering
5. CRUD operations for article owners

### Tag System
1. Tags can be created by authenticated users
2. Tags can be associated with articles
3. Browse articles by tag
4. Full CRUD operations for tags

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).