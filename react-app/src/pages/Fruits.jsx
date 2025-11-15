import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import bananaImg from "./Assets/banana.jpeg";
import "./Fruits.css";

function Fruits({ handleClick }) {
  const [items, setItems] = useState([]);
  const [loginChenck, setStat] = useState(false);
  


  const api = "http://localhost:8000/api/products";

  const fetchData = async () => {
    try {
      const response = await axios.get(api);
      // console.log("response", response);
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
        .filter((item) => item.isFruits)
        .map((item) => (
          <div className="box" key={item.product_id}>
            {item.isOffer && (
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
              <Link to={`/products/${item.product_id}`}>
                {/* {console.log(item.product_id)} */}
                <button className="button" id="1">
                  View
                </button>
              </Link>
              {loginChenck && (
                <button
                  className="button"
                  id="AddtoCartButton1"
                  onClick={() => handleClick(item)}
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

export default Fruits;
