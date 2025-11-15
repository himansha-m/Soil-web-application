import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import bananaImg from "./Assets/banana.jpeg";
import axios from "axios";

function WeekSpecial({ handleClick }) {
  // const [items, setItems] = useState([]);
  const [loginChenck, setStat] = useState(false); // setting the loginCheck state to false
  const [items, setItems] = useState([]);
  const login = localStorage.getItem("SignUp"); // getting the login data from the local storage
  console.log(login);

  const api = "http://localhost:8000/api/products";

  //Fetch the data from the databse which are special products and set the items
  const fetchData = async () => {
    try {
      const response = await axios.get(api);
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    const login = localStorage.getItem("SignUp"); // getting the login data from the local storage
    if (login !== null) {
      setStat(true);
    }
    fetchData();
  }, []);

  /* */
  return (
    <div className="container">
      {items
        .filter((item) => item.isOffer)
        .map((item) => (
          <div className="box" key={item.id}>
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
              <Link to={`/products/${item.id}`}>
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

export default WeekSpecial;
