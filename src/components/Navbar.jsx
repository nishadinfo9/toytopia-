import React, { useContext, useEffect, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Button from "../utils/Button";
import { UserContext } from "../contex/AuthContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { userData, loggedOut } = useContext(UserContext);

  const logoutHandler = async () => {
    if (!userData) return;
    await loggedOut();
    console.log("logout");
    navigate("/login");
  };

  return (
    <div className="navbar bg-base-100 h-16 shadow-sm p-5 md:px-10">
      <div className="navbar-start">
        <div className="flex-1">
          <Link to={"/"} className="font-semibold text-2xl">
            ToyTopia
          </Link>
        </div>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          <li>
            <NavLink to={"/"}>Home</NavLink>
          </li>
        </ul>
      </div>

      <div className="navbar-end space-x-5">
        {userData ? (
          <Button onclick={logoutHandler} className={`mb-6 btn-error`}>
            {/* {userData ? "Logout" : "Login"} */}
            Logout
          </Button>
        ) : (
          <Link className="btn btn-primary" to="login">
            Login
          </Link>
        )}
        {userData && (
          <Link to={"/profile"}>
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
        )}
      </div>
    </div>
  );
};

export default Navbar;
