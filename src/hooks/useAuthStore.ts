import { useState, useEffect } from 'react';
import { authStore } from '@/store/authStore';

export function useAuthStore() {
  const [user, setUser] = useState(authStore.getUser());
  const [token, setToken] = useState(authStore.getToken());

  useEffect(() => {
    const sync = () => {
      setUser(authStore.getUser());
      setToken(authStore.getToken());
    };
    sync();
    return authStore.subscribe(sync);
  }, []);

  return { user, token };
}
