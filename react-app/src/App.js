import { Route, Routes } from "react-router-dom";
import "./App.css";
import NavBar from "./components/NavigationTop/Navbar.jsx";
import Home from "./pages/Home.jsx";
import Profile from "./pages/Profile.jsx";
import OnlineCart from "./pages/OnlineCart.jsx";
import ListBar from "./components/NavigationMiddle/listBar.jsx";
import Fruits from "./pages/Fruits.jsx";
import Vegetables from "./pages/Vegetables.jsx";
import OrganicDrinks from "./pages/OrganicDrinks.jsx";
import DairyProducts from "./pages/DairyProducts.jsx";
import MyMealPlan from "./pages/MyMealPlan.jsx";
import BrowseProducts from "./pages/BrowseProducts.jsx";
import ContactUs from "./pages/ContactUs.jsx";
import HelpCentre from "./pages/HelpCentre.jsx";
import IntroducingUs from "./pages/IntroducingUs.jsx";
import OurHistory from "./pages/OurHistory.jsx";
import StoresNearYou from "./pages/StoresNearYou.jsx";
import FooTer from "./footer/Footer.jsx";
import SignUp from "./pages/SignUp.jsx";
import ProductDetails from "./pages/ProductDetail.jsx";
import StoringData from "./storingData.jsx";
import { useEffect, useState } from "react";
import CreditCard from "./pages/CreditCard.jsx";
import Summary from "./pages/Summary.jsx";
import WeekSpecial from "./pages/WeeksSpecial.jsx";
import Benefits from "./pages/Benefits.jsx";
import Testimonials from "./pages/Testimonials.jsx";
import Recipes from "./pages/Recipes.jsx";
import axios from "axios";



function App() { 

  // API to get the name of the user from database

  const apiUrl = "http://localhost:8000/api"; // Define API URL


  const localEmail = localStorage.getItem("SignUp");
  const [cart, setCart] = useState([]);
  const [warning, setWarning] = useState(false);
  const [count, setCount] = useState();
  const [localName, setLocalName] = useState("");
  const [userData, setUserData] = useState([]);
  const [sessionId, setSessionId] = useState("");
  const [errorMsg, setErrorMsg] = useState("");


  const name = localEmail ? localStorage.getItem(localName) : null;

  // Generate a unique session id for the cart

  useEffect(() => {
    const sessionId = Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    setSessionId(sessionId);
  }, []);

  console.log("sessionId", sessionId);

  // Get the user details from the database

  const userDetails = async () => {
    try {
        const localEmail = localStorage.getItem("SignUp");
        
        if (!localEmail) {
            console.error("No email found in local storage");
            return;
        }
        
        const response = await axios.post(`${apiUrl}/customers/username`,{
            params: {
                email: localEmail,
            },
        });
        const data = response.data;
        setLocalName(data.first_name);
        setUserData(data);
        console.log(data);
    } catch (error) {
        console.error("Error fetching user details:", error);
    }
};

  useEffect(() => {
    userDetails();
    console.log("New Date: ", new Date());
  }, []);

  // Create a cart function that will be used to add the items to the cart and also to check if the item is already present in the cart or not and

  const addToCart = async (item) => {
    try {
      const response = await axios.post(`${apiUrl}/carts/create`, {
        session_id: sessionId,
        customer_id: userData.customer_id,
        product_id: item.product_id,
        quantity: item.amount,
        itemPrice: item.price,
        itemName: item.ProductName,
        createdAt: new Date(),
        updatedAt: new Date(),
      });
      console.log("Console: ", response.data);
      setCount(response.data.length);
    } catch (error) {
      setErrorMsg("Error adding item to cart");
    }
  };

  /* 
  Below is the cart function that is used to add the items to the cart and also to check if the item is already present in the cart or not
  */
  const handleClick = (item) => { 
    let isPresent = false;
    cart.forEach((product) => {
      console.log("product", product);
      console.log("item", item);
      if (item.product_id === product.product_id) {
        isPresent = true;
      }
    });
    if (isPresent) {
      setWarning(true);
      setTimeout(() => {
        setWarning(false);
      }, 2000);
      return;
    }
    setCart([...cart, item]);
    console.log("Test2: ")
    imageLink(item);
    addToCart(item);
    
  };
  

  // console.log("cart", cart);

  const updateProduct = async (item, d) => {
    console.log("Item amont", item.amount);
    try {
      const response = await axios.put(`${apiUrl}/carts/update/${userData.customer_id}/${item.product_id}`, {
        where:
        {
          customer_id: userData.customer_id,
          product_id: item.product_id,
        },
        quantity: item.quantity,
        updatedAt: new Date(),
      });
      console.log("response", response);
    } catch (error) {
      // Handle the error here
    }
  };

  // Fetching the image link of the product
  const imageLink = async (item) => {
    console.log("Item", item.product_id);
    try {
      const response = await axios.get(`${apiUrl}/carts/OnlineCart/${item.product_id}/productImagelink`,{
        body: {
          productId: item.product_id,
        },
      });
      console.log("ImageLink", response.data);
    }
    catch (error) {
      console.error("Error fetching image link:", error);
    }
  }

  // Function to handle the change in the quantity of the product
  const handleChange = (item, d) => {
    let ind = -1;
    console.log("Item", item);
    cart.forEach((data, index) => {
      if (data.product_id === item.product_id) 
      ind = index;
      console.log("Index", index);
    });
    const tempArr = cart;
    tempArr[ind].quantity += d;
    console.log("TempArr", tempArr);

    if (tempArr[ind].amount === 0) tempArr[ind].amount = 1;
    if(tempArr[ind].quantity < 0) tempArr[ind].quantity = 0;
    updateProduct(item, d);
    console.log("Image")
    setCart([...tempArr]);
  };

  return (
    <div className="App">
      <NavBar name={localName} size={cart.length}></NavBar>
      <ListBar></ListBar>
      <StoringData></StoringData>
      {warning && (
        <div className="warning"> Item is already added to the cart</div>
      )}
      {/* <Login /> */}
      <Routes>
        <Route path="/" element={<Home />}></Route>
        <Route path="/SignUp" element={<SignUp />}></Route> 
        <Route 
          path="/OnlineCart/:customer_id"
          element={
            <OnlineCart
              cart={cart} // passing the cart state to the OnlineCart component as a prop
              setCart={setCart}
              handleChange={handleChange}
              count={count}
            />
          }
        ></Route>
        <Route path="/DairyProducts" element={<DairyProducts handleClick={handleClick} />}></Route>
        <Route path="/Fruits" element={<Fruits handleClick={handleClick}/>}></Route>
        <Route path="/MyMealPlan" element={<MyMealPlan />}></Route>
        <Route path="/OrganicDrinks" element={<OrganicDrinks handleClick={handleClick}/>}></Route>
        <Route
          path="/Vegetables"
          element={<Vegetables handleClick={handleClick} />}
        ></Route>
        <Route path="/BrowseProducts" element={<BrowseProducts handleClick={handleClick}/>}></Route>
        <Route path="/ContactUs" element={<ContactUs />}></Route>
        
        <Route path="/HelpCentre" element={<HelpCentre />}></Route>
        <Route path="/IntroducingUs" element={<IntroducingUs />}></Route>
        <Route path="/OurHistory" element={<OurHistory />}></Route>
        <Route path="/StoresNearYou" element={<StoresNearYou />}></Route>
        <Route path="/products/:product_id" element={<ProductDetails handleClick={handleClick}/>}></Route>
        <Route path="/CreditCard" element=
        {<CreditCard 
        handleClick = {handleClick}
        cart = {cart}
        setCart = {setCart}
        />}></Route>
        <Route path="/Summary" element={<Summary 
        cart = {cart}
        />}></Route>
        <Route
          path="/WeeksSpecial"
          element={<WeekSpecial handleClick={handleClick} />}
        ></Route>
        <Route path="/Benefits" element={<Benefits />}></Route>
        <Route path="/Testimonials" element={<Testimonials />}></Route> 
        <Route path="/Testimonials" element={<Testimonials />}></Route> 
        <Route path="/Recipes" element={<Recipes />}></Route> 
      </Routes>
      <FooTer></FooTer>
    </div>
  );
}

export default App;

//TODO:
//Fixed the bug of the cart that shows 0 in homepage when we refreshed the page  
// HD Task 

//NOTICE FOR THE MARKER:
// If you refreshed the paged the items on the cart will be removed unless you saved it in the cart page
// Didnt added any signifcant comments in to the static pages as they are just static pages
