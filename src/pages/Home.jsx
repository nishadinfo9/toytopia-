import React, { useContext } from "react";
import { UserContext } from "../contex/authContext";

const Home = () => {
  const { registerUser, userUpdate } = useContext(UserContext);

  const onFun = async () => {
    const user = { email: "three@gmail.com", password: 123456 };
    const userdetails = {
      displayName: "three",
      photoURL:
        "https://images.unsplash.com/photo-1497316730643-415fac54a2af?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dGFraW5nJTIwcGhvdG98ZW58MHx8MHx8fDA%3D&fm=jpg&q=60&w=3000",
    };

    try {
      const myUser = await registerUser(user.email, user.password);
      if (myUser) {
        await userUpdate(userdetails.displayName, userdetails.photoURL);
      }
      console.log(myUser);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      Home
      <button onClick={() => onFun()}>click</button>
    </div>
  );
};

export default Home;
