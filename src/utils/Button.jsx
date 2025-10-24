import React from "react";

const Button = ({ type = "submit", children, className = "", onclick }) => {
  return (
    <div className="form-control mt-6">
      <button
        onClick={onclick}
        className={`${className} btn btn-primary w-full `}
        type={type}
      >
        {children}
      </button>
    </div>
  );
};

export default Button;
