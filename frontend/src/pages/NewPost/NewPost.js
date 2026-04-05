import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { createPost } from '../../services/api';
import './NewPost.css';

function NewPost() {
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = async (data) => {
    setIsLoading(true);
    try {
      const response = await createPost(data);
      if (response.ok) {
        setMessage('Post created successfully!');
        reset();
        setTimeout(() => setMessage(''), 3000);
      } else {
        setMessage('Failed to create post!');
      }
    } catch (error) {
      console.error('Error creating post:', error);
      setMessage('An error occurred!');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="newpost-container">
      <div className="newpost-box">
        <h2>Create New Post</h2>
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="slug">Slug:</label>
            <input
              id="slug"
              type="text"
              {...register('slug', {
                required: 'Slug is required',
                pattern: {
                  value: /^[a-z0-9-]+$/,
                  message: 'Slug must be lowercase with hyphens only',
                },
              })}
              placeholder="post-slug-here"
            />
            {errors.slug && <span className="error">{errors.slug.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="title">Title:</label>
            <input
              id="title"
              type="text"
              {...register('title', { required: 'Title is required' })}
              placeholder="Enter post title"
            />
            {errors.title && <span className="error">{errors.title.message}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="description">Description:</label>
            <textarea
              id="description"
              {...register('description', { required: 'Description is required' })}
              placeholder="Enter post description"
              rows={5}
            />
            {errors.description && <span className="error">{errors.description.message}</span>}
          </div>

          {message && (
            <p className={message.includes('successfully') ? 'success-message' : 'error-message'}>
              {message}
            </p>
          )}

          <button type="submit" className="submit-btn" disabled={isLoading}>
            {isLoading ? 'Creating...' : 'Create Post'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default NewPost;
