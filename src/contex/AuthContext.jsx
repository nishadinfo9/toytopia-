import React from "react";
import { createContext } from "react";
import { auth } from "../config/conf";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

export const UserContext = createContext();
const AuthContext = ({ children }) => {
  const registerUser = (email, password, name, photoURL) => {
    if (!email && !password) return;

    return createUserWithEmailAndPassword(auth, email, password);
  };

  const userUpdate = (displayName, photoURL) => {
    if (!displayName || !photoURL) return;
    return updateProfile(auth.currentUser, {
      displayName,
      photoURL,
    });
  };

  const user = { registerUser, userUpdate };

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export default AuthContext;
