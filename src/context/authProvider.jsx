import { createContext, useState, useContext } from "react";
const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const login = (name) => setUser(name);
  const logout = () => setUser(null);

  const authValue = { user, login, logout };

  return (
    <AuthContext.Provider value={authValue}>{children}</AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
