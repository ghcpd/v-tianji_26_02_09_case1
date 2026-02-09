import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/hooks/useAuthStore';
import { authStore } from '@/store/authStore';
import styles from './Layout.module.css';

export function Header() {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    authStore.clearAuth();
    navigate('/login');
  };

  return (
    <header className={styles.header}>
      <Link to="/" className={styles.logo}>
        Task Board
      </Link>
      <div className={styles.actions}>
        {user && (
          <>
            <span className={styles.user}>{user.displayName}</span>
            <button type="button" className={styles.logout} onClick={handleLogout}>
              Log out
            </button>
          </>
        )}
      </div>
    </header>
  );
}
