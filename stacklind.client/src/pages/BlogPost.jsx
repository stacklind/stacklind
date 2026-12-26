import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';

export default function BlogPost() {
  const { slug } = useParams();
  const [post, setPost] = useState(null);

  useEffect(() => {
    if (!slug) return;
    fetch(`/api/blogposts/${encodeURIComponent(slug)}`)
      .then(res => {
        if (!res.ok) throw new Error('Not found');
        return res.json();
      })
      .then(setPost)
      .catch(err => console.error(err));
  }, [slug]);

  if (!post) return <div>Loading...</div>;

  return (
    <article className="blog-article">
      <h1>{post.title}</h1>
      <div className="blog-meta">
        {new Date(post.createdAt).toLocaleString()}
      </div>
      <div className="blog-content">
        <ReactMarkdown>{post.content || ''}</ReactMarkdown>
      </div>
    </article>
  );
}
