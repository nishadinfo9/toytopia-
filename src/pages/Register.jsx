import React, { useContext } from "react";
import Input from "../utils/Input";
import Button from "../utils/Button";
import { useForm } from "react-hook-form";
import { UserContext } from "../contex/AuthContext";

const Register = () => {
  const { registerUser, userUpdate } = useContext(UserContext);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmited = async (data) => {
    if (!data) return;
    const { Name, PhotoURL, Email, Password } = data;
    try {
      const createUser = await registerUser(Email, Password);
      if (createUser) {
        await userUpdate(Name, PhotoURL);
      }
      console.log(createUser);
      console.log("created");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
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
          error={errors?.email?.message}
        />
        <Input
          type="password"
          label={"Password"}
          placeholder={"Your password"}
          {...register("Password", {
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
        <Button type={"submit"}>Register</Button>
      </form>
    </div>
  );
};

export default Register;
