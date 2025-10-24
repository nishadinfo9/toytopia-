import React, { useContext, useRef, useState } from "react";
import Input from "../utils/Input";
import Button from "../utils/Button";
import { useForm } from "react-hook-form";
import { UserContext } from "../contex/AuthContext";
import { Link, useLocation, useNavigate } from "react-router-dom";
import SocialLogin from "../components/SocialLogin";

const Register = () => {
  const navigate = useNavigate();
  const { registerUser, userUpdate } = useContext(UserContext);
  const location = useLocation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const showPassword = () => {
    console.log("first");
  };

  const onSubmited = async (data) => {
    if (!data) return;
    const { Name, PhotoURL, Email, Password } = data;
    try {
      const createUser = await registerUser(Email, Password);
      if (createUser) {
        await userUpdate(Name, PhotoURL);
      }
      reset();
      navigate(location.state || "/");
      toast.success("registered successfully");
    } catch (error) {
      console.log(error);
      toast.error("register faild");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900">
      <title>ToyTopia – Register</title>
      <div className="w-full max-w-md bg-gray-800 rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-semibold text-center mb-6  text-gray-100">
          Register
        </h2>
        <form onSubmit={handleSubmit(onSubmited)}>
          <Input
            type="text"
            label={"Name"}
            placeholder={"Your name"}
            {...register("Name", { required: "Name is required" })}
            error={errors?.Name?.message}
          />
          <Input
            type="text"
            label={"PhotoURL"}
            placeholder={"Your PhotoURL"}
            {...register("PhotoURL", { required: "PhotoURL is required" })}
            error={errors?.PhotoURL?.message}
          />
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
            className="relative w-full"
            type="password"
            label={"Password"}
            placeholder={"Your password"}
            onclick={showPassword}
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
          <Button className="btn-primary" type={"submit"}>
            Register
          </Button>
        </form>
        <SocialLogin />
        <div className="flex justify-between text-sm mt-4">
          <Link to="/login" className="hover:underline text-blue-400">
            Already have an account?
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Register;
