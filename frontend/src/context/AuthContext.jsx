import { createContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));

  useEffect(() => {
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Token ${token}`;
    }
  }, [token]);

  const login = async (username, password) => {
    try {
      const res = await axios.post('http://localhost:8000/api/login/', { username, password });
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      setUser({ username });
    } catch (error) {
      throw error;
    }
  };

  const register = async (username, password) => {
    try {
      const res = await axios.post('http://localhost:8000/api/register/', { username, password });
      setToken(res.data.token);
      localStorage.setItem('token', res.data.token);
      setUser({ username });
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
  };

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;