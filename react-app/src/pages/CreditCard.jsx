import React, { useEffect, useState } from "react";
import Cards from "react-credit-cards";
import 'react-credit-cards/es/styles-compiled.css';
import './CreditCard.css';
import axios from "axios";
import { Link } from "react-router-dom";

function CreditCard({ handleClick, cart, setCart }) {
    const [number, setNumber] = useState('');
    const [name, setName] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const [focus, setFocus] = useState('');
    const [payProceed, setPayProceed] = useState(false);
    const [purchaseDone, setPurchaseDone] = useState(false);
    const [validatedCard, setValidatedCard] = useState(false);
    const [customerId, setCustomerId] = useState(null);
    const [customerName, setCustomerName] = useState("Anonymous");
    const [cartIds, setCartIds] = useState([]);
    const [createReview, setCreateReview] = useState(false);

    const api = "http://localhost:8000/api";

    // Create a summary for the cart
    const createSummary = async (cartId) => {
        try {
            const response = await axios.post(`${api}/summary/create`, {
                customer_id: customerId,
                cart_id: cartId
            });
            console.log("Summary created:", response.data);
        } catch (error) {
            console.error("Error creating summary:", error);
        }
    }

    // Fetch the customer id
    const fetchCustomerId = async () => {
        try {
            const localEmail = localStorage.getItem("SignUp");
            const response = await axios.get(`${api}/customers/Id`, {
                params: { email: localEmail }
            });
            setCustomerId(response.data.customer_id);
            setCustomerName(response.data.first_name + " " + response.data.last_name);
        } catch (error) {
            console.error("Error fetching customer id:", error);
        }
    };


    // Pay now
    const PayNow = async () => {
        console.log("Customer Id: ", customerId);

        try {
            const response = await axios.get(`${api}/carts/OnlineCart/${customerId}/cartIds`, {});
            const data = response.data;
            console.log("Cartdata: ", data);
            setCartIds(data);
            setCreateReview(true);
            data.forEach(cartId => {
                createSummary(cartId);
            });
        } catch (error) {
            console.error("Error fetching user details:", error);
        }
    }

    //VALIDATING THE CREDIT CARD
    const getLength = (number) => number.toString().length;
    const checkLength = (number) => getLength(number) >= 13 && getLength(number) <= 16;
    const getDigits = (number) => {
        if (number < 9) return number;
        return Math.floor(number / 10) + (number % 10);
    }
    const getPrefix = (number, length) => {
        if (getLength(number) > length) {
            let num = number.toString();
            return parseInt(num.substring(0, length));
        }
        return number;
    }
    const prefixMatched = (number, d) => getPrefix(number, getLength(d.toString())) === d;
    const sumOfDoubleEvenPlace = (number) => {
        let sum = 0;
        let num = number.toString();
        for (let i = getLength(number) - 2; i >= 0; i -= 2) {
            sum += getDigits(parseInt(num.charAt(i)) * 2);
        }
        return sum;
    }
    const sumOfOddPlace = (number) => {
        let sum = 0;
        let num = number.toString();
        for (let i = getLength(number) - 1; i >= 0; i -= 2) {
            sum += parseInt(num.charAt(i));
        }
        return sum;
    }
    const isValid = (number) => {
        return (
            checkLength(number) &&
            (prefixMatched(number, 4) || prefixMatched(number, 5) || prefixMatched(number, 37) || prefixMatched(number, 6)) &&
            (sumOfDoubleEvenPlace(number) + sumOfOddPlace(number)) % 10 === 0
        );
    }

    const GoBack = () => window.history.back();

    useEffect(() => {
        if (number && name && expiry && cvc) {
            if (expiry.length === 4) {
                console.log("Expiry Date is valid");
                if (isValid(number)) {
                    console.log("Valid Card");
                    setValidatedCard(true);
                    setPayProceed(true);
                    setPurchaseDone(true);
                }
            }
        } else {
            setPayProceed(false);
        }
    }, [number, name, expiry, cvc]);

    useEffect(() => {
        fetchCustomerId();
    }, []);

    return (
        <div className="credit-card-form">
            <Cards
                number={number}
                name={name}
                expiry={expiry}
                cvc={cvc}
                focused={focus}
            />
            <form>
                <div className="CardNumberDiv">
                    Card Number:
                    <input
                        className="tel"
                        type="tel"
                        name="number"
                        placeholder="Card Number"
                        value={number}
                        onChange={e => setNumber(e.target.value)}
                        onFocus={e => setFocus(e.target.name)}
                    />
                </div>
                <div className="NameDiv">
                    Cardholder's Name:
                    <input
                        className="text"
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={name}
                        onChange={e => setName(e.target.value)}
                        onFocus={e => setFocus(e.target.name)}
                    />
                </div>
                <div className="ExpiryDateDiv">
                    Expiry date:
                    <input
                        className="textEx"
                        type="text"
                        name="expiry"
                        placeholder="MM/YY Expiry"
                        value={expiry}
                        onChange={e => setExpiry(e.target.value)}
                        onFocus={e => setFocus(e.target.name)}
                    />
                </div>
                <div className="cvcDiv">
                    Enter your CVC:
                    <input
                        className="cvcTel"
                        type="tel"
                        name="cvc"
                        placeholder="CVC"
                        value={cvc}
                        onChange={e => setCvc(e.target.value)}
                        onFocus={e => setFocus(e.target.name)}
                    />
                </div>
            </form>
            <div className="buttonContainer">
                <button onClick={GoBack} className="CancelButton">
                    Cancel
                </button>
                {payProceed &&
                    <Link to='/summary'>
                        <button className="PayNowButton" onClick={() => PayNow()}>
                            Pay now
                        </button>
                    </Link>
                }
            </div>
        </div>
    );
}

export default CreditCard;
