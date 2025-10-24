import React, { useContext, useState } from "react";
import Input from "../utils/Input";
import Button from "../utils/Button";
import { useForm } from "react-hook-form";
import { UserContext } from "../contex/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SocialLogin from "../components/SocialLogin";
import { toast } from "react-toastify";

const Login = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { loggedInUser } = useContext(UserContext);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmited = async (data) => {
    try {
      if (!data) return;
      const { Email, Password } = data;
      await loggedInUser(Email, Password);
      reset();
      navigate(location.state || "/");
      toast.success("login successfully");
    } catch (error) {
      toast.error("login faild");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <title>ToyTopia – Login</title>
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center mb-6  text-gray-100">
          Login
        </h2>
        <form onSubmit={handleSubmit(onSubmited)}>
          <Input
            type="email"
            label={"Email"}
            placeholder={"Your email"}
            {...register("Email", {
              required: "email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address",
              },
            })}
            error={errors?.Email?.message}
          />
          <Input
            type="password"
            label={"Password"}
            placeholder={"Your password"}
            {...register("Password", {
              required: "password is required",
              pattern: {
                value:
                  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{6,}$/,
                message:
                  "Password must be 6 chars, include upper, lower, number, special char",
              },
            })}
            error={errors?.Password?.message}
          />

          <Link to="/forgot-password" className="hover:underline text-gray-400">
            Forgot Password?
          </Link>
          <Button className="btn-primary" type={"submit"}>
            Login
          </Button>
        </form>
        <SocialLogin />
        <div className="flex items-center justify-between text-sm mt-4">
          <Link to="/register" className="hover:underline text-blue-400">
            Don’t have an account?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
