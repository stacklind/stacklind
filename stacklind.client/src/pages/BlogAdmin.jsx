import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// Simple slug generator
function makeSlug(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 120);
}

export default function BlogAdmin() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const onTitleChange = (e) => {
    setTitle(e.target.value);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError(null);

    const slug = makeSlug(title);
    const payload = { title, slug, content };

    // In submit() where fetch('/api/blogposts', ...)
    const token = localStorage.getItem('jwt');
    const res = await fetch('/api/blogposts', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {})
      },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      const data = await res.json();
      navigate(`/blog/${encodeURIComponent(data.slug)}`);
    } else {
      const err = await res.json().catch(() => null);
      setError(err?.error || 'Failed to create post');
    }
  };

  return (
    <div className="blog-admin">
      <h1>Create Blog Post</h1>
      {error && <div className="form-error">{error}</div>}
      <form className="blog-form" onSubmit={submit}>
        <div className="form-row">
          <label>Title</label><br />
          <input className="field" value={title} onChange={onTitleChange} required />
        </div>
        <div className="form-row">
          <label>Content (Markdown)</label><br />
          <textarea className="field field-textarea" value={content} onChange={(e) => setContent(e.target.value)} rows={12} />
        </div>
        <div className="form-actions">
          <button type="submit" className="primary">Create</button>
        </div>
      </form>
    </div>
  );
}
