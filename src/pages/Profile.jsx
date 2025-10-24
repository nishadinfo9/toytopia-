import React, { useContext, useState } from "react";
import Input from "../utils/Input";
import Button from "../utils/Button";
import { useForm } from "react-hook-form";
import { UserContext } from "../contex/AuthContext";
import { toast } from "react-toastify";

const Profile = () => {
  const { userUpdate, userData, setLoading } = useContext(UserContext);
  const [isEditing, setIsEditing] = useState(false);

  const editHandler = async (data) => {
    if (!data) return;
    const { Name, PhotoURL } = data;
    await userUpdate(Name, PhotoURL);
    setLoading(false);
    reset();
    setIsEditing(true);
    toast.success("profile updated");
  };

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white px-4">
      <div className="bg-gray-800 rounded-2xl shadow-lg p-8 text-center w-full md:max-w-sm">
        {!isEditing ? (
          <>
            <img
              src={userData?.photoURL}
              alt="User"
              className="w-24 h-24 rounded-full mx-auto mb-4 border-4 border-blue-600"
            />
            <h2 className="text-2xl font-semibold mb-2">
              {userData.displayName}
            </h2>
            <p className="text-gray-400 mb-6">{userData.email}</p>

            <button
              onClick={() => setIsEditing(true)}
              className="px-5 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg transition"
            >
              Edit Profile
            </button>
          </>
        ) : (
          <form
            onSubmit={handleSubmit(editHandler)}
            className="space-y-4 text-left"
          >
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
            <Button className="btn-primary" type="submit">
              {isEditing ? "Save" : "Edit"}
            </Button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Profile;
