import React, { useEffect, useState } from "react";
import axios from "axios";
import './Summary.css';

function Summary() {
    const localEmail = localStorage.getItem('SignUp'); // getting the email from the local storage
    const api = "http://localhost:8000/api"; 

    const [customerName, setCustomerName] = useState(""); // setting the customerName state to an empty string
    const [totalPrice, setTotalPrice] = useState(0); // setting the totalPrice state to 0
    const [loginCustomer, setLoginCustomer] = useState("");
    const [customerData, setCustomerData] = useState(null); // Use null initially to indicate no data
    const [summaryData, setSummaryData] = useState([]);
    const [loading, setLoading] = useState(true);

    // Fetching customer data from the database
    const fetchData = async () => {
        console.log("Local Email: ", localEmail);
        try {
            const response = await axios.post(`${api}/customers/Id`, {
                params:{
                    email: localEmail,
                } // Change params to data
            });
            const data = response.data;
            console.log("data: ", data);
            console.log("Customer Id: ", data.first_name); 
            setCustomerName(data.first_name); // setting the customerName state to the first name   
            setCustomerData(data.customer_id);
        } catch (error) {
            console.error("Error fetching user details:", error);
        }
    };

    // Fetching data from summary table
    const fetchSummaryData = async () => {
        if (!customerData) return; // Avoid making the request if customerData is not set
        console.log("Customer Data: ", customerData);
        try {
            const response = await axios.get(`${api}/summary/${customerData}`);
            const data = response.data;
            console.log("Summary Data: ", data);
            setSummaryData(data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching summary data:", error);
        }
    };

    useEffect(() => {
        let price = 0;
        for (let i = 0; i < summaryData.length; i++) {
            price += (summaryData[i].cart.itemPrice * summaryData[i].cart.quantity);
        }
        console.log("Price: ", price);
        setTotalPrice(price);
    },[summaryData]);

    // Destroy the cart
    const destroyCart = async () => {
        console.log("Customer Data: ", customerData);
        try {
            const response = await axios.delete(`${api}/carts/${customerData}`);
            console.log("Cart Destroyed: ", response.data);
            window.location.href = "/"; // Redirect to the home page
        } catch (error) {
            console.error("Error destroying cart:", error);
        }
    }

    useEffect(() => {
        const login = localStorage.getItem("SignUp");
        setLoginCustomer(login);
        if (login !== null) {
            fetchData().then(customerData => {
                fetchSummaryData(customerData)});
        }
    }, [customerData]);

    return (
        <div className="SummaryContainer">
            {loading ? ( // Conditionally render the loading circle
                <div className="LoadingCircle"></div>
            ) : (
                <>
                    <div className="PurchaseSummary">
                        <h2>Purchase Summary</h2>
                        <p><h3>Customer Name: </h3>{customerName}</p> {/* displaying the customer name */}
                    </div>
                    <div className="InnerdetailContainer">
                        {summaryData.map((item) =>  // mapping through the data
                            <div className="BoxC" key={item.id}> 
                                <img src={item.imageId} alt="Image" id="SummaryImage"/>
                                <div className="SummaryTitle">
                                    <h3>Product Name:</h3>
                                    {item.ProductName} {/* displaying the product name */}
                                </div>
                                <div className="SummaryAmount">
                                    <h3>Quantity:</h3>
                                    {item.cart.quantity} {/* displaying the amount */}
                                </div>
                                <div className="SummaryItemPrice">
                                    <h3>Item Price:</h3>
                                    {item.price} {/* displaying the price */}
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="PriceSummary">
                        <p className="PricePriceSummary">Total amount Paid</p>
                        <div>A$ {totalPrice}</div> 
                    </div>
                    <button className="DoneButton" onClick={destroyCart}>Done</button> {/* Done button */}
                </>
            )}
        </div>
    );
}

export default Summary;
