import React from "react";
import Hero from "../components/Hero";
import CardList from "../components/CardList";
import Fotter from "../components/Footer";

const Homepage = () => {
  return (
    <div className="p-5">
      <Hero />
      <CardList />
      <CardList />
      <CardList />
      <Fotter />
    </div>
  );
};

export default Homepage;
