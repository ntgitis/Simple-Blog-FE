const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

// Login API
export const loginAPI = async (username, password) => {
  const response = await fetch(`${API_URL}/api/login`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ username, password }),
  });
  return response;
};

// Get all posts
export const fetchAllPosts = async () => {
  const response = await fetch(`${API_URL}/api/posts`);
  if (!response.ok) {
    throw new Error(`HTTP error! Status: ${response.status}`);
  }
  return response.json();
};

// Get single post by slug
export const fetchPostBySlug = async (slug) => {
  const response = await fetch(`${API_URL}/api/post/${slug}`);
  return response.json();
};

// Create new post
export const createPost = async (postData) => {
  const response = await fetch(`${API_URL}/api/post`, {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(postData),
  });
  return response;
};
