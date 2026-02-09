import type { HTMLAttributes } from 'react';
import styles from './Card.module.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  as?: 'div' | 'article';
}

export function Card({ as: Component = 'div', className = '', ...props }: CardProps) {
  return (
    <Component
      className={`${styles.card} ${className}`.trim()}
      {...props}
    />
  );
}
