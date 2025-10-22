import React from "react";
import { createContext } from "react";

export const UserContext = createContext();
const AuthContext = ({ children }) => {
  const app = { name: "app" };

  return <UserContext.Provider value={app}>{children}</UserContext.Provider>;
};

export default AuthContext;
