import React from "react";

const Input = ({ label, error, type = "text", className = "", ...props }) => {
  return (
    <div className="form-control">
      {label && (
        <label className="label">
          <span className="label-text text-base">{label}</span>
        </label>
      )}
      <input
        type={type}
        className={`input input-bordered w-full ${className}`}
        {...props}
      />
      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p> // ✅ show error
      )}
    </div>
  );
};

export default Input;
