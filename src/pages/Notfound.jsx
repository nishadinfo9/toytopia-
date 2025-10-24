import React from "react";
import { Link } from "react-router-dom";

const Notfound = () => {
  return (
    <div>
      <title>ToyTopia – Page Not Found</title>
      <div className="min-h-screen flex flex-col items-center justify-center bg-gray-900 text-white px-4">
        <h1 className="text-7xl font-bold mb-4 text-red-500">404</h1>
        <h2 className="text-2xl font-semibold mb-2">Page Not Found</h2>
        <p className="text-gray-400 mb-6 text-center max-w-md">
          Oops! The page you're looking for doesn’t exist.
        </p>

        <Link
          to="/"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-all duration-200"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default Notfound;
