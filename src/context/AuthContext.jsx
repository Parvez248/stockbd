import { createContext, useState, useEffect } from 'react';

export const AuthContext = createContext(null);

const DEMO_USERS = [
  { email: 'admin@stockguard.bd', password: 'admin123', name: 'Admin User', role: 'ADMIN' },
  { email: 'user@stockguard.bd',  password: 'user123',  name: 'Demo User',  role: 'USER'  },
];

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem('sg_user');
    if (stored) {
      try { setUser(JSON.parse(stored)); } catch { /* ignore */ }
    }
  }, []);

  function login(email, password) {
    const found = DEMO_USERS.find(u => u.email === email && u.password === password);
    if (found) {
      const { password: _, ...userData } = found;
      setUser(userData);
      localStorage.setItem('sg_user', JSON.stringify(userData));
      return { success: true };
    }
    // Allow any credentials as USER
    const userData = { email, name: email.split('@')[0], role: 'USER' };
    setUser(userData);
    localStorage.setItem('sg_user', JSON.stringify(userData));
    return { success: true };
  }

  function register(email, name, password) {
    const userData = { email, name, role: 'USER' };
    setUser(userData);
    localStorage.setItem('sg_user', JSON.stringify(userData));
    return { success: true };
  }

  function logout() {
    setUser(null);
    localStorage.removeItem('sg_user');
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
