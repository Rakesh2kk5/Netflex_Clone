import React from "react";
import Cardimg from "../assets/cardimg.jpg";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

//Creating a Static data
const CardList = () => {
  const data = [
    {
      id: 1,
      title: "Card 1",
      description: "This is the first card",
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      id: 2,
      title: "Card 2",
      description: "This is the second card",
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      id: 3,
      title: "Card 3",
      description: "This is the third card",
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      id: 4,
      title: "Card 4",
      description: "This is the fourth card",
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      id: 4,
      title: "Card 4",
      description: "This is the fourth card",
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      id: 4,
      title: "Card 4",
      description: "This is the fourth card",
      imageUrl: "https://via.placeholder.com/150",
    },
    {
      id: 4,
      title: "Card 4",
      description: "This is the fourth card",
      imageUrl: "https://via.placeholder.com/150",
    },
  ];
  return (
    <div className="text-white md:px-4">
      <h2 className="pt-10 pb-5 text-lg font-medium">Upcoming</h2>

      <Swiper
        slidesPerView={"auto"}
        spaceBetween={10}
        className="mySwiper"
        pagination={{
          type: "progressbar",
        }}
        navigation={true}
        modules={[Pagination, Navigation]}
      >
        {data.map((item, index) => (
          <SwiperSlide key={index} className="max-w-72">
            <img
              src={Cardimg}
              alt=""
              className="h-44 w-full object-center object-cover"
            />
            <p className="text-center  pt-2">A good Movie</p>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CardList;
