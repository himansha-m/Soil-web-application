import React, { useEffect } from "react";
import {Link} from "react-router-dom";
import Logo from './Logo.png';
import userProfile from './userprofile.png'
import shoppingCart from './shoppingcart.png'
import axios from "axios";
import { useState } from "react";
import "./Navbar.css";

/*
Top Navigation Bar for the website where we used react router dom to navigate to different pages.
Updating the cart size and user name in the navigation bar.
*/ 

function Navbar({name, size}) {

    const apiUrl = "http://localhost:8000/api"; // Define API URL

    const [userData, setUserData] = useState([]);

    console.log("userData", userData);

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
            setUserData(data);
            console.log(data);
        } catch (error) {
            console.error("Error fetching user details:", error);
        }
    };

    useEffect(() => {
        userDetails();
    }, []);

    const localEmail = localStorage.getItem("SignUp")
    // const name = localStorage.getItem(`Name_${localEmail}`)

    return(
        <nav>
            <Link to='/' className="title"><img src={Logo} alt="Logo"></img></Link>
            <ul className="titleName">
                <li><input type="text" placeholder="Search.." className="SearchBar"/></li>
                <li>
                    <Link to='/SignUp'>
                        <div className="LoginSignUp">
                            <img src={userProfile} alt="userProfile" />
                            {localEmail != null?(
                                <>{name}</>
                            ):(<p>
                                Login/SignUp
                            </p>)}
                        </div>
                    </Link>
                    </li>
                <li>
                    <Link to={`/OnlineCart/${userData.customer_id}`}>
                        <div className="shoppingCart">
                            <img src={shoppingCart} alt="shopping Cart" />
                            Shopping Cart
                        </div>
                        <span className="cartCounter">{size}</span>
                    </Link>
                </li>
            </ul>
        </nav>
    )
}

export default Navbar;