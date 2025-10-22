import React, { useContext } from "react";
import { UserContext } from "../contex/AuthContext";

const Home = () => {
  const user = useContext(UserContext);
  console.log(user);

  return <div>Home</div>;
};

export default Home;
