import React, { createContext, useState, useEffect } from 'react';

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    // Load from local storage if available
    const savedUser = localStorage.getItem('popx_user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    if (user) {
      localStorage.setItem('popx_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('popx_user');
    }
  }, [user]);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  const updateAvatar = (avatarUrl) => {
    setUser((prev) => ({ ...prev, avatar: avatarUrl }));
  };

  return (
    <UserContext.Provider value={{ user, login, logout, updateAvatar }}>
      {children}
    </UserContext.Provider>
  );
};
