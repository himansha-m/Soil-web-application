import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import LoginPng from "./Login.png";
import "./OnlineCart.css";

function OnlineCart({ cart = [], setCart, handleChange }) {
  const [price, setPrice] = useState(0);
  const [saveNotification, setSaveNotification] = useState(false);
  const [loginCheck, setLoginCheck] = useState(false);
  const [cartEmpty, setCartEmpty] = useState(false);
  const [imageLinks, setImageLinks] = useState({});

  const { customer_id } = useParams();
  const api = "http://localhost:8000/api/carts";

  // Delete product from cart
  const deleteProduct = async (product_id, customer_id) => {
    try {
      await axios.delete(`${api}/delete/${customer_id}/${product_id}`, {
        params: { product_id, customer_id },
      });
      const updatedCart = cart.filter(
        (item) => item.product_id !== product_id || item.customer_id !== customer_id
      );
      setCart(updatedCart);
    } catch (error) {
      console.log("Error deleting product:", error);
    }
  };

  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await axios.get(`${api}/OnlineCart/${customer_id}`);
        setCart(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchCart();
  }, [customer_id, setCart]); // Add setCart as a dependency

  useEffect(() => {
    const fetchImageLinks = async () => {
      const links = {};
      for (const item of cart) {
        try {
          const response = await axios.get(
            `${api}/OnlineCart/${item.product_id}/productImagelink`,
            { params: { productId: item.product_id } }
          );
          links[item.product_id] = response.data;
        } catch (error) {
          console.error("Error fetching image link:", error);
        }
      }
      setImageLinks(links);
    };

    if (cart.length > 0) {
      fetchImageLinks();
    }
  }, [cart]);

  useEffect(() => {
    let totalPrice = 0;
    cart.forEach((item) => {
      totalPrice += item.quantity * item.itemPrice;
    });
    setPrice(totalPrice);
    setCartEmpty(cart.length === 0);
  }, [cart]); // Add cart as a dependency

  useEffect(() => {
    const login = localStorage.getItem("SignUp");
    if (login) {
      setLoginCheck(true);
    }
  }, []);

  const handleRemove = (id) => {
    deleteProduct(id, customer_id);
    window.location.reload();
  };

  // Save cart to local storage
  const handleSave = () => {
    const login = localStorage.getItem("SignUp");
    localStorage.setItem(`${login}Cart`, JSON.stringify(cart));
    localStorage.setItem(`${login}Price`, price);
    setSaveNotification(true);
    setTimeout(() => setSaveNotification(false), 2000);
  };

  const handlePay = () => {
    const login = localStorage.getItem("SignUp");
  };

  return (
    <article className="article">
      {cart.map((item) => (
        <div className="cart_box" key={item.product_id}>
          <div className="cart_img">
            {imageLinks[item.product_id] ? (
              <img src={imageLinks[item.product_id]} alt={`Picture of ${item.itemName}`} />
            ) : (
              <p>Loading image...</p>
            )}
            <p>{item.itemName}</p>
          </div>
          <div>
            <button onClick={() => handleChange(item, 1)}> + </button>
            <button>{item.quantity}</button>
            <button onClick={() => handleChange(item, -1)}> - </button>
          </div>
          <div>
            <span>{item.itemPrice}</span>
            <button onClick={() => handleRemove(item.product_id)}>Remove</button>
          </div>
        </div>
      ))}
      <div className="total">
        {loginCheck ? (
          cartEmpty ? (
            <p>Your cart is empty</p>
          ) : (
            <>
              <span data-testid="totalPrice">Total price of your Cart:  {`${price}`}</span>
              {/* <span data-testid="totalPriceNo">${price}</span> */}
            </>
          )
        ) : (
          <img src={LoginPng} alt="Login Image" id="LoginCartImg" />
        )}
      </div>
      <div>
        {loginCheck && !cartEmpty && (
          <>
            <button onClick={handleSave} className="SaveButton">Save</button>
            {saveNotification && <div className="ItemsSaved">Items Saved</div>}
            <Link to="/CreditCard">
              <button onClick={handlePay} className="PayButton">Pay</button>
            </Link>
          </>
        )}
      </div>
    </article>
  );
}

export default OnlineCart;
