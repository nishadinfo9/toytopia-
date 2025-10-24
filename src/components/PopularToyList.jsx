import React from "react";
import { FaStar } from "react-icons/fa";
import { Link } from "react-router-dom";
import Loader from "../utils/Loader";

const PopularToyList = ({ product }) => {
  const {
    thumbnail,
    toyId,
    toyName,
    rating,
    availableQuantity,
    price,
    description,
  } = product;
  return (
    <div
      key={toyId}
      className="card bg-base-100 w-96 h-96 shadow-sm border border-gray-700"
    >
      <figure className="">
        <Link to={`/product/${toyId}`}>
          {thumbnail && (
            <img
              className="w-96 object-cover rounded"
              src={thumbnail}
              alt="Shoes"
            />
          )}
        </Link>
      </figure>
      <div className="card-body">
        <div className="flex items-center justify-between">
          <h2 className="card-title">{toyName}</h2>
          <div className="badge badge-outline ">Qty {availableQuantity}</div>
        </div>
        <p>{description.slice(0, 100)}</p>
        <div className="card-actions justify-between">
          <div className="flex gap-5">
            <div className="badge badge-outline ">${price}</div>
          </div>
          <div className="badge badge-outline">
            <FaStar className="text-yellow-500" />
            {rating}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PopularToyList;
