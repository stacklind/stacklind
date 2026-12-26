import React from 'react'
import { Link } from 'react-router-dom';
import styles from '../styles/Project.module.css';

function Project({ project }) {
  if (!project) return null;

  const { id, name, description, imageUrl, urlName } = project;

  return (
    <Link to={`/projects/${urlName}`} className={styles.cardLink}>
      <article className={styles.project} aria-labelledby={`project-${id}`}>
        <h3 id={`project-${id}`} className={styles.title}>{name}</h3>
        {imageUrl && <img src={imageUrl} alt={name} />}
        {description && <p className={styles.description}>{description}</p>}
      </article>
    </Link>
  );
}

export default Project;
