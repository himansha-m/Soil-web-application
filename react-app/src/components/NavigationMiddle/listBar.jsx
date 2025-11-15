import React from "react";
import { Link } from "react-router-dom";
import DairyProducts from "./DairyProducts.jpg";
import Fruits from "./Fruits.png";
import Vegetables from "./Vegetables.png";
import OrganicDrinks from "./OrganicDrinks.png";
import MyMealPlan from "./MyMealPlan.png";
import './listBar.css'

/* 
Implementing 2nd Navigational Bar for the website where we used react router dom to navigate to different pages.
*/

function ListBar() {
  return (
    <div>
      <nav className="navBar">
        <ul>
          <li>
            <Link to="/Fruits">
                <div className="FruitsDiv">
                    <img src={Fruits} alt="fruits" />
                    Fruits
                </div>
            </Link>
          </li>
          <li>
            <Link to="/Vegetables">
                <div className="vegetablesDiv">
                    <img src={Vegetables} alt="Vegetables" />
                    Vegetables
                </div>
            </Link>
          </li>
          <li>
            <Link to="/OrganicDrinks">
                <div className="OrganicDrinks">
                    <img src={OrganicDrinks} alt="Organic Drinks" />
                    Organic Drinks
                </div>
            </Link>
          </li>
          <li>
            <Link to="/DairyProducts">
                <div className="DairyDiv">
                    <img src={DairyProducts} alt="Dairy Products" />
                    Dairy Products
                </div>
            </Link>
          </li>
          <li>
            <Link to="/MyMealPlan">
                <div className="MealPalnDiv">
                    <img src={MyMealPlan} alt="Meal Plan" />
                    My Meal Plan
                </div>
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
}

export default ListBar;
