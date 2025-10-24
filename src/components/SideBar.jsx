import React from "react";

const SideBar = () => {
  return (
    <div className="carousel w-full md:h-96">
      <div id="slide1" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/JjR6gT6x/chris-hardy-H5-Ffv4-I5-ZMI-unsplash.jpg"
          className="w-full object-cover rounded-xl"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide4" className="btn btn-circle">
            ❮
          </a>
          <a href="#slide2" className="btn btn-circle">
            ❯
          </a>
        </div>
      </div>
      <div id="slide2" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/xKLKcyHy/realmac-software-sd-TL4q-Tynf-M-unsplash.jpg"
          className="w-full object-cover rounded-xl"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide1" className="btn btn-circle">
            ❮
          </a>
          <a href="#slide3" className="btn btn-circle">
            ❯
          </a>
        </div>
      </div>
      <div id="slide3" className="carousel-item relative w-full">
        <img
          src="https://i.ibb.co.com/XfKgkLTP/jerry-wang-q-Br-F1yu5-Wys-unsplash.jpg"
          className="w-full object-cover rounded-xl"
        />
        <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
          <a href="#slide2" className="btn btn-circle">
            ❮
          </a>
          <a href="#slide4" className="btn btn-circle">
            ❯
          </a>
        </div>
      </div>
    </div>
  );
};

export default SideBar;
