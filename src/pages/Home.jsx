import React from "react";
import SideBar from "../components/SideBar";
import { useLoaderData } from "react-router-dom";
import PopularToyList from "../components/PopularToyList";

const Home = () => {
  const data = useLoaderData();

  return (
    <div className="flex flex-col px-5 items-center justify-center">
      <SideBar />
      <h2 className="font-bold text-5xl text-left my-15">Popular Toys</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 my-10 items-center gap-15">
        {data &&
          data?.map((product) => (
            <PopularToyList key={product.toyId} product={product} />
          ))}
      </div>
    </div>
  );
};

export default Home;
