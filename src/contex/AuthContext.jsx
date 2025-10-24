import React, { useEffect, useState } from "react";
import { createContext } from "react";
import { auth } from "../config/conf";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
  GithubAuthProvider,
  sendPasswordResetEmail,
} from "firebase/auth";

export const UserContext = createContext();
const AuthContext = ({ children }) => {
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const googleProvider = new GoogleAuthProvider();
  const githubProvider = new GithubAuthProvider();
  const registerUser = (email, password) => {
    setLoading(true);
    if (!email && !password) return;
    return createUserWithEmailAndPassword(auth, email, password);
  };

  const userUpdate = (displayName, photoURL) => {
    setLoading(true);
    if (!displayName || !photoURL) return;
    return updateProfile(auth.currentUser, {
      displayName,
      photoURL,
    });
  };

  const loggedInUser = (email, password) => {
    setLoading(true);
    if (!email && !password) return;
    return signInWithEmailAndPassword(auth, email, password);
  };

  const loggedOut = () => {
    return signOut(auth);
  };

  useEffect(() => {
    const unSubscribe = onAuthStateChanged(auth, (current) => {
      setUserData(current);
      setLoading(false);
      return () => unSubscribe;
    });
  }, []);

  //social login

  const googleLogin = () => {
    setLoading(true);
    return signInWithPopup(auth, googleProvider);
  };

  const githubLogin = () => {
    return signInWithPopup(auth, githubProvider);
  };

  const ForgotPassword = (email) => {
    if (!email) return;
    return sendPasswordResetEmail(auth, email);
  };
  const user = {
    registerUser,
    userUpdate,
    loggedInUser,
    loggedOut,
    userData,
    googleLogin,
    githubLogin,
    ForgotPassword,
    setLoading,
    loading,
  };

  return <UserContext.Provider value={user}>{children}</UserContext.Provider>;
};

export default AuthContext;
