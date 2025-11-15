import React, { useEffect, useState } from "react";
import UserProfileForm from "./UserProfileForm";
import axios from "axios";
import "./MyMealPlan.css";

function MyMealPlan(){

    const [loginCheck, setLoginCheck] = useState(false);
    const [loginName, setLoginName] = useState("");
    const [userData, setUserData] = useState(null);
    const [mealPlan, setMealPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [visibility, setVisibility] = useState(true);

    const handleFormSubmit = (data) => {
        setUserData(data);
        setVisibility(false);
    };

    useEffect(() => {
        const login = localStorage.getItem("SignUp");
        setLoginName(login);
        if (login !== null) {
          setLoginCheck(true);
        }

        // Fetch meal plan when userData is set
        if(userData) {
            setLoading(true);
            fetchMealPlan();
        }
    }, [userData]);

    const fetchMealPlan = async () => {
        try {
            const response = await axios.post(
                apiUrl,
                JSON.stringify({
                    max_tokens: 2048,
                    model: 'gpt-3.5-turbo',
                    messages:[
                            {
                                role:  'system', content: 'You are a helpful assistant.'},
                            {
                                role: 'user',
                                content: `Create a personalized diet plan based on the following user information and output should be in 3 meals Breakfast lunch and Dinner(Should definetly include 3 meals otherwise run again) and the whatever in all the three meals should be descriptive not just few lines \n\n${JSON.stringify(
                                    userData
                                    )}
                                            give a descriptive and attractive meal and output it as JSON Object and the structure is like {"Breakfast: ", String, "Lunch: " String, "Dinner: " String}:
                                            Minimum words per meal: 100 words`, 
                            },
                            
                    ],
                }
            ),{
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': apiKey,
                },
            });
            const gptData = response.data.choices[0].message.content
            const ParsedMeal = JSON.parse(gptData);
            setMealPlan(ParsedMeal);
            setLoading(false);

            //TODO: Set meal plan in local storage
        } catch (error) {
            // Handle error here
            console.error('Error fetching meal plan:', error);
            setLoading(false);
        }
    };

    const breakfast = mealPlan ? mealPlan.Breakfast: "";
    const lunch = mealPlan? mealPlan.Lunch: "";
    const dinner = mealPlan? mealPlan.Dinner: "";

    //console.log(`userData ${userData}`);
   

    return(
        <div>
            {loading ? (
                <div>
                    <div className="loading-spinner"></div>
                    <p className="loading-text">Loading...</p>
                </div>
            ) : (
                loginCheck ? (
                    visibility ? (
                        <div>
                            <h1>{`Welcome ${localStorage.getItem(`Name_${localStorage.getItem("SignUp")}`)}`}</h1>
                        <UserProfileForm onSubmit={handleFormSubmit}/>
                        </div>
                        
                   
                    ):(
                        <div>
                             <div className="MealPlanContainer">
                            <h1>{`${localStorage.getItem(`Name_${localStorage.getItem("SignUp")}`)} Here is your meal Plan`} </h1>
                            </div>
                        <div className="ThreeMealsContainer">
                            
    {mealPlan && (
      <div className="MealContainer">
        <h2 className="MealTitle">Breakfast</h2>
        <p className="MealContent">{mealPlan.Breakfast}</p>
      </div>
    )}
    {mealPlan && (
      <div className="MealContainer">
        <h2 className="MealTitle">Lunch</h2>
        <p className="MealContent">{mealPlan.Lunch}</p>
      </div>
    )}
    {mealPlan && (
      <div className="MealContainer">
        <h2 className="MealTitle">Dinner</h2>
        <p className="MealContent">{mealPlan.Dinner}</p>
      </div>
    )}
  </div>
                        </div>
                    )
                    
                ) : (
                    <h1>Please Login to view your meal plan</h1>
                )
            )}
        </div>
    )
}

export default MyMealPlan;

//
