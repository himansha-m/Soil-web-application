import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import bananaImg from "./Assets/banana.jpeg";
import "./Fruits.css";

function Vegetables({ handleClick }) {
  const [items, setItems] = useState([]); // setting the items state to an empty array
  const [loginChenck, setStat] = useState(false); // setting the loginCheck state to false

  const api = "http://localhost:8000/api/products";

  // Fetch the data from the databse which is vegetables
  const fetchData = async () => {
    try {
      const response = await axios.get(api);
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  // console.log("items", items);
  useEffect(() => {
    const login = localStorage.getItem("SignUp");
    if (login !== null) {
      setStat(true);
      
    }
    fetchData();
  }, []);


  return (
    <div className="container">
      {items
        .filter((item) => item.isVegetable) // filtering the data to display only the vegetables
        .map((item) => ( // mapping through the data
          <div className="box" key={item.product_id}> 
            {item.isOffer && ( // checking if the item is on offer
              <div className="offer-strip">
                <span className="offer-text">Offer</span>
              </div>
            )}
            <img src={item.imageId} alt="tempBox" id="BananaImage" />
            <div className="Name">
              <p>{item.ProductName}</p>
            </div>
            <div className="Price">${item.price.toFixed(2)}</div>
            <div className="buttons">
              <Link to={`/products/${item.product_id}`}> {/* linking to the product page */}
                <button className="button" id="1">
                  View
                </button>
              </Link>
              {loginChenck && (
                <button
                  className="button"
                  id="AddtoCartButton1"
                  onClick={() => handleClick(item)} // calling the handleClick function
                >
                  {" "}
                  Add to Cart{" "}
                </button>
              )}
            </div>
          </div>
        ))}
    </div>
  );
}

export default Vegetables;
