import React, { useEffect, useState } from "react";
import "./SignUp.css";
import Logo from "./Logo.png";
import NameImage from "./nameImage.png";
import EmailImage from "./emailImage.png";
import PasswordImage from "./passwordImage.png";
import Profile from "./Profile.jsx";
import axios from "axios";

function SignUp() {
    // States
    const [action, setAction] = useState("Sign Up");
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [verifyPassword, setVerifyPassword] = useState("");
    const [errorMessage, setErrorMessage] = useState("");
    const [showProfile, setShowProfile] = useState(false);
    const [loading, setLoading] = useState(true); // Add loading state
    const [loggedIn, setLoggedIn] = useState(false); // Add loggedIn state

    const apiUrl = "http://localhost:8000/api/customers";

    useEffect(() => {
        const localSignUp = localStorage.getItem("SignUp");
        if (localSignUp) {
            setShowProfile(true);
            setLoggedIn(true); // Set loggedIn to true if user is logged in
        }
        setLoading(false); // Hide loading spinner once the check is complete
    }, [localStorage.getItem("SignUp")]);

    // Validate email
    const isEmailValid = (email) => {
        const regEx = /[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/g;
        return regEx.test(email);
    };

    // Handle Sign Up
    const handleSignUp = async () => {
        if (firstName && lastName && email && password && verifyPassword && isEmailValid(email)) {
            if (password !== verifyPassword) {
                alert("Passwords do not match.");
                setErrorMessage("Passwords do not match.");
                return;
            }

            try {
                const response = await axios.post(apiUrl, {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    password: password,
                });
                alert(`Welcome, ${response.data.first_name}!`);
                localStorage.setItem("SignUp", email);
                setShowProfile(true);
                setLoggedIn(true); // Set loggedIn to true after successful sign up
            } catch (error) {
                console.error(error);
                setErrorMessage("Sign Up failed. Please try again.");
            }
        } else {
            setErrorMessage("Please fill in all fields with valid inputs.");
        }
    };

    // Handle Login
    const handleLogin = async () => {
        try {
            const requestPayload = {
                email: email,
                password: password,
            };

            const response = await axios.post(`${apiUrl}/login`, requestPayload);
            console.log(response);

            alert(`Welcome back, ${response.data.first_name}!`);
            localStorage.setItem("SignUp", email);
            setShowProfile(true);
            setLoggedIn(true); // Set loggedIn to true after successful login
            window.location.reload();
        } catch (error) {
            console.error("Error logging in:", error);
            setErrorMessage("Login failed. Please check your credentials or try again later.");
        }
    };

    // Toggle action
    const toggleAction = () => {
        setAction(action === "Sign Up" ? "Login" : "Sign Up");
        setErrorMessage(""); // Clear error message on toggle
    };

    // Handle submit
    const handleSubmit = () => {
        if (action === "Sign Up") {
            handleSignUp();
        } else {
            handleLogin();
        }
    };

    return (
        <div>
            {loading ? ( // Show loading spinner if loading state is true
                <div className="loading-spinner">Loading...</div>
            ) : (
                showProfile ? (
                    <Profile />
                ) : (
                    <div className="containerLKLK">
                        {loggedIn && ( // Display welcome message if user is logged in
                            <div className="welcome-message">Welcome back!</div>
                        )}
                        <div className="second-header">
                            <div className="text">
                                <img src={Logo} alt="logo" />
                                <div className="logo-tit">{action}</div>
                            </div>
                        </div>

                        <div className="inputs">
                            {action === "Sign Up" && (
                                <>
                                    <div className="input">
                                        <img src={NameImage} alt="First Name Icon" />
                                        <input
                                            type="text"
                                            placeholder="First Name"
                                            value={firstName}
                                            onChange={(e) => setFirstName(e.target.value)}
                                        />
                                    </div>
                                    <div className="input">
                                        <img src={NameImage} alt="Last Name Icon" />
                                        <input
                                            type="text"
                                            placeholder="Last Name"
                                            value={lastName}
                                            onChange={(e) => setLastName(e.target.value)}
                                        />
                                    </div>
                                </>
                            )}

                            <div className="input">
                                <img src={EmailImage} alt="Email Icon" />
                                <input
                                    type="email"
                                    placeholder="Email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>

                            <div className="input">
                                <img src={PasswordImage} alt="Password Icon" />
                                <input
                                    type="password"
                                    placeholder="Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>

                            {action === "Sign Up" && (
                                <div className="input">
                                    <img src={PasswordImage} alt="Verify Password Icon" />
                                    <input
                                        type="password"
                                        placeholder="Verify Password"
                                        value={verifyPassword}
                                        onChange={(e) => setVerifyPassword(e.target.value)}
                                    />
                                </div>
                            )}

                            {errorMessage && <p className="error">{errorMessage}</p>}
                        </div>

                        <div className="submit-container">
                            <button className="submit" onClick={handleSubmit}>
                                {action}
                            </button>
                        </div>

                        <div className={`already-member ${action}`}>
                            {action === "Sign Up" ? (
                                <p>
                                    Already have an account?
                                    <span onClick={toggleAction}> Login</span>
                                </p>
                            ) : (
                                <p>
                                    Don't have an account?
                                    <span onClick={toggleAction}> Sign Up</span>
                                </p>
                            )}
                        </div>
                    </div>
                )
            )}
        </div>
    );
}

export default SignUp;
