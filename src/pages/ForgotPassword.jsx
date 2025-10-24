import React, { useContext, useState } from "react";
import Button from "../utils/Button";
import Input from "../utils/Input";
import { useForm } from "react-hook-form";
import { UserContext } from "../contex/AuthContext";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const { ForgotPassword } = useContext(UserContext);
  const [message, setMessage] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submited = async (data) => {
    if (!data) return;
    try {
      await ForgotPassword(data.Email);
      setMessage(true);
      toast.success("password forgotten check email");
    } catch (error) {
      console.log(error);
      toast.error("password forgot faild");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-base-200">
      <title>ToyTopia – Forgot Password</title>
      <div className="card w-full max-w-md shadow-2xl bg-base-100">
        <div className="card-body">
          <h2 className="text-3xl font-bold text-center mb-6">
            Forgot Password?
          </h2>

          <p className="text-center text-sm mb-4 text-base-content/70">
            {message
              ? "check your email address"
              : "Enter your email address below and we’ll send you a link to reset your password."}
          </p>

          <form onSubmit={handleSubmit(submited)} className="space-y-4">
            <div className="form-control">
              <Input
                label={"Email"}
                placeholder={"Enter your registered email"}
                type={"email"}
                {...register("Email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Invalid Email",
                  },
                })}
                error={errors?.Email?.message}
              />
            </div>

            <div className="form-control mt-6">
              <Button type="submit" className="btn-primary">
                Send Reset Link
              </Button>
            </div>
          </form>

          <div className="text-center mt-4 text-sm">
            <Link to="/login" className="link link-primary">
              Back to Login
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;
