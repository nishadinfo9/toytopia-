import React from "react";
import Input from "../utils/Input";
import Button from "../utils/Button";
import { useForm } from "react-hook-form";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmited = async (data) => {
    if (!data) return;
    console.log(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(onSubmited)}>
        <Input
          type="email"
          label={"Email"}
          placeholder={"Your email"}
          {...register("email", {
            required: "email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Invalid email address",
            },
          })}
          error={errors?.email?.message}
        />
        <Input
          type="password"
          label={"Password"}
          placeholder={"Your password"}
          {...register("password", {
            required: "password is required",
            pattern: {
              value:
                /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
              message:
                "Password must be 8+ chars, include upper, lower, number, special char",
            },
          })}
          error={errors?.password?.message}
        />
        <Button type={"submit"}>Login</Button>
      </form>
    </div>
  );
};

export default Login;
