// API Configuration
export const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Routes
export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  LOGIN: '/login',
  POSTS: '/posts',
  POST: '/posts/:slug',
  STATS: '/stats',
  NEW_POST: '/newpost',
};
