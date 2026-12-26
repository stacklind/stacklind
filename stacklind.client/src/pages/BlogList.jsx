import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

export default function BlogList() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    fetch('/api/blogposts')
      .then((res) => res.json())
      .then(setPosts)
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="blog-page">
      <h1>Blog</h1>

      <ul className="blog-list">
        {posts.map((p) => (
          <li className="blog-item" key={p.id}>
            <Link className="blog-post-title" to={`/blog/${encodeURIComponent(p.slug)}`}>
              {p.title}
            </Link>
            <div className="blog-meta">{new Date(p.createdAt).toLocaleString()}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
