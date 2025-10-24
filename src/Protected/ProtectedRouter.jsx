import React, { useContext } from "react";
import { UserContext } from "../contex/AuthContext";
import Loader from "../utils/Loader";
import { Navigate, useLocation } from "react-router-dom";

const ProtectedRouter = ({ children }) => {
  const { loading, userData } = useContext(UserContext);
  const location = useLocation();

  if (loading) return <Loader />;
  if (userData && userData?.email) return children;

  return <Navigate state={location.pathname} to={"/login"} />;
};

export default ProtectedRouter;
