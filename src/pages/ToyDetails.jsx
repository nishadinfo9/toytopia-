import React from "react";
import { useLoaderData, useParams } from "react-router-dom";
import Input from "../utils/Input";
import Button from "../utils/Button";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";

const ToyDetails = () => {
  const { id } = useParams();
  const currentId = parseInt(id);
  const data = useLoaderData();
  const toy = data.filter((product) => product.toyId === currentId)[0];

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmited = (data) => {
    if (!data) return;
    console.log(data, "done");
    reset();
    toast("play succesfully");
  };

  return (
    <>
      <div className="card bg-base-100 md:w-5xl shadow-sm mx-auto">
        {/* <title>ToyTopia – {toy.toyName}</title> */}
        <title>ToyTopia – {toy.toyName}</title>
        <figure>
          <img
            src={toy.thumbnail}
            alt={toy.toyName}
            className="w-full h-80 object-cover rounded-lg"
          />
        </figure>
        <div className="card-body">
          <h2 className="card-title">
            {toy.toyName}
            <div className="badge badge-neutral">⭐ {toy.rating}</div>
          </h2>

          <p className="text-gray-200 text-sm">{toy.description}</p>

          <div className="mt-2 space-y-1 text-sm flex items-center justify-between">
            <div className="space-y-2">
              <p>
                <span className="font-semibold">Price:</span> ${toy.price}
              </p>
              <p>
                <span className="font-semibold">Available:</span>{" "}
                {toy.availableQuantity}
              </p>
            </div>
            <div className="badge badge-outline">{toy.subCategory}</div>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-center">
        <form
          className="bg-slate-700 p-5 w-lg rounded-lg my-10"
          onSubmit={handleSubmit(onSubmited)}
        >
          <Input
            type="text"
            label={"Name"}
            placeholder={"Your name"}
            {...register("Name", { required: "Name is required" })}
            error={errors?.Name?.message}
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
          <Button className="btn-primary" type="submit">
            Try Now
          </Button>
        </form>
      </div>
    </>
  );
};

export default ToyDetails;
