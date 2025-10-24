import React, { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../utils/Button";
import { UserContext } from "../contex/AuthContext";
import Loader from "../utils/Loader";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, loggedOut } = useContext(UserContext);
  console.log(userData);

  const logoutHandler = async () => {
    if (!userData) return;
    await loggedOut();
    console.log("logout");
    navigate("/login");
  };

  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="flex-1">
          <Link to={"/"} className="font-semibold text-xl">
            ToyTopia
          </Link>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <Link to={"/"}>Item 1</Link>
          </li>
          <li>
            <Link to={"/"}>Item 3</Link>
          </li>
        </ul>
      </div>

      <div className="navbar-end space-x-5">
        <Button userData onclick={logoutHandler} className={`mb-6`}>
          {userData ? "Logout" : "Login"}
        </Button>
        <Link to={'/profile'}>
          <div className="dropdown dropdown-end ">
            <div
              tabIndex={0}
              role="button"
              className="btn btn-ghost btn-circle avatar"
            >
              <div title="img" className="w-10 rounded-full">
                <img
                  alt="Tailwind CSS Navbar component"
                  src={userData?.photoURL}
                />
              </div>
            </div>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;
