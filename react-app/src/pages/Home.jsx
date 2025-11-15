import React from "react";
import tempPic from "./Dessert.jpeg";
import rectangle from "./Rectangle.png";
import weeklyS from "./WeeklySpecial.jpeg";
import Slide from "./Slide.jsx";
import smallScaleFarm from "./smallScaleFarming.jpeg";
import Benefits from "./BenifitsOfOrganic.jpeg";
import TestimonialsImage from "./Testimonial.jpeg";
import RecipesImage from "./RecipesImage.jpeg";

import "./Home.css";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div>
      <div className="slide">
        <Slide />
      </div>

      <div className="container-row">
        <div className="overlay-container">
          <Link to="/WeeksSpecial">
            <img src={weeklyS} alt="Weekly Special" id="tempBox" />
            <div className="overlay-caption">Weekly Special</div>
          </Link>
        </div>

        <div className="overlay-container">
          <Link to="/Benefits">
            <img src={Benefits} alt="Benefits of Organic" id="tempBoxThreeId" />
            <div className="overlay-caption">Benefits of Organic</div>
          </Link>
        </div>

        <div className="overlay-container">
          <Link to="/Testimonials">
            <img src={TestimonialsImage} alt="Customer Testimonials" id="tempBoxTestimonialsId" />
            <div className="overlay-caption">Customer Testimonials</div>
          </Link>
        </div>

        <div className="overlay-container">
          <Link to="/Recipes">
          <img src={RecipesImage} alt="Recipes" id="tempBoxRecipesId" />
            <div className="small-container-content">
         
            </div>
            <div className="overlay-caption">Recipies</div>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default Home;