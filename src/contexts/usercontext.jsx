import { createContext, useState, useEffect } from 'react';
import { useAuthentication, useUser } from '../hooks/apiHooks';

const UserContext= createContext(null);
const UserProvider = ({children}) => {
  const [user, setUser]= useState(null);
  const {postLogin} = useAuthentication();
  const {getUserByToken, postUser} = useUser();
  const handleLogin = async (credentials) => { 
    const loginResult = await postLogin(credentials);
    if (loginResult?.token) {
      localStorage.setItem('token', loginResult.token);
      const userResult = await getUserByToken(loginResult.token);
      setUser(userResult.user);
      console.log('Logged in:', userResult.user);
    }
  };
  const handleRegister = async (inputs) => {
    const result = await postUser(inputs);
    return result;
  }; 
  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };
  const handleAutoLogin = async () => {
    const token = localStorage.getItem('token');
    if (token) {
      const userResult = await getUserByToken(token);
      if (userResult?.user) {
        setUser(userResult.user);
      } else {
        localStorage.removeItem('token');
      }
    }
  };
  useEffect(() => {
    handleAutoLogin();
  }, []);
  return (
    <UserContext.Provider
      value={{ user, handleLogin, handleLogout, handleRegister }}
    >
      {children}
    </UserContext.Provider>
  );
};

export { UserProvider, UserContext };
