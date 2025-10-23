import React from "react";

const Button = ({ type = "submit", children, className = "" }) => {
  return (
    <div className="form-control mt-6">
      <button className={`btn btn-primary w-full ${className}`} type={type}>
        {children}
      </button>
    </div>
  );
};

export default Button;
