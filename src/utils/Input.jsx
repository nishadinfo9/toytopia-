import React, { useRef, useState } from "react";
// import { IoEye } from "react-icons/io5";
import { IoEyeOff } from "react-icons/io5";

const Input = ({
  label,
  onclick,
  show = true,
  error,
  type = "text",
  className = "",
  ...props
}) => {
  return (
    <div className="form-control relative">
      {label && (
        <label className="label">
          <span className="label-text text-base">{label}</span>
        </label>
      )}
      {type === "password" ? (
        <div className="flex items-center">
          <input
            onChange={(e) => changeFun(e)}
            type={type}
            className={`input input-bordered w-full ${className}`}
            {...props}
          />
          <button onClick={onclick} className="absolute right-5 cursor-pointer">
            <IoEyeOff />
          </button>
        </div>
      ) : (
        <input
          type={type}
          className={`input input-bordered w-full ${className}`}
          {...props}
        />
      )}

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

export default Input;
