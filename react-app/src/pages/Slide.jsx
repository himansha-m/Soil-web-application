import React from "react";
import ReactDOM from "react-dom";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import { Carousel } from "react-responsive-carousel";
import tempPic from "./Dessert.jpeg";
import sliderOne from "./sliderOne.png";
import DairyImg from "./Dairy.jpeg";
import DrinksImg from "./Drinks.jpeg";
import FruitsImg from "./Fruits.jpeg";
import "./slide.css";

const Slide = () => {
  return (
    <div className="slide">
      <Carousel
        // autoPlay
        infiniteLoop
        interval={2000}
        showThumbs={false}
        stopOnHover={false}
        centerMode={false}
        
      >
        {/* test push */}
        {/* <link rel="stylesheet" href="<NODE_MODULES_FOLDER>/react-responsive-carousel/lib/styles/carousel.min.css"/> */}
        <div>
          <img src={DairyImg} alt="sliderOneImg" id="SliderOne" />
          <p className="legend" id="legend1"></p>
        </div>
        <div>
          <img src={DrinksImg} />
          <p className="legend" id="legend2"></p>
        </div>
        <div>
          <img src={FruitsImg} />
          <p className="legend" id="legend3"></p>
        </div>
      </Carousel>
    </div>
  );
};
export default Slide;


// reference https://www.npmjs.com/package/react-responsive-carousel?activeTab=readme
