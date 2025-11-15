import React from "react";
import "./Recipes.css";

function Recipes() {
  const recipes = [
    {
      name: "Spaghetti Carbonara",
      description: "A classic Italian pasta dish made with eggs, cheese, pancetta, and pepper.",
      image: "https://www.foodnetwork.com/content/dam/images/food/fullset/2009/6/12/2/FO1D41_23785_s4x3.jpg",
      ingredients: ["200g spaghetti", "100g pancetta", "2 large eggs", "50g pecorino cheese", "50g parmesan", "Black pepper"],
      steps: [
        "Cook the spaghetti.",
        "Fry the pancetta until crispy.",
        "Beat the eggs and mix with grated cheese.",
        "Combine pasta, pancetta, and egg mixture.",
        "Serve with extra cheese and pepper."
      ]
    },
    {
      name: "Avocado Toast",
      description: "A simple and healthy breakfast option with mashed avocado on toast.",
      image: "https://www.eatingbirdfood.com/wp-content/uploads/2023/12/avocado-toast-hero-cropped.jpg",
      ingredients: ["1 ripe avocado", "2 slices of bread", "Salt", "Pepper", "Lemon juice"],
      steps: [
        "Toast the bread.",
        "Mash the avocado and season with salt, pepper, and lemon juice.",
        "Spread the avocado on toast.",
        "Serve immediately."
      ]
    },
    {
      name: "Chicken Caesar Salad",
      description: "A fresh salad with grilled chicken, romaine lettuce, croutons, and Caesar dressing.",
      image: "https://www.erinliveswhole.com/wp-content/uploads/2021/03/chicken-caesar-salad-6.jpg",
      ingredients: ["2 chicken breasts", "1 romaine lettuce", "Croutons", "Caesar dressing", "Parmesan cheese"],
      steps: [
        "Grill the chicken and slice.",
        "Chop the lettuce and mix with croutons and dressing.",
        "Top with chicken slices and parmesan.",
        "Serve immediately."
      ]
    },
    {
        name: "Grilled Salmon with Avocado Salsa",
        description: "A healthy and delicious grilled salmon served with fresh avocado salsa.",
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdJUmCiMbnRQRu8a7TnQt0bY-JKrxt41wh1g&s",
        ingredients: ["4 salmon fillets", "2 tablespoons olive oil", "Salt", "Pepper", "1 avocado", "1 small tomato", "1/4 cup red onion", "1 tablespoon lime juice", "Cilantro"],
        steps: [
          "Preheat the grill to medium-high heat.",
          "Brush the salmon fillets with olive oil and season with salt and pepper.",
          "Grill the salmon for about 4-5 minutes on each side until cooked through.",
          "In a bowl, combine diced avocado, chopped tomato, red onion, lime juice, and cilantro to make the salsa.",
          "Serve the grilled salmon topped with avocado salsa."
        ]
      },
    {
        name: "Quinoa Salad",
        description: "A nutritious salad with quinoa, vegetables, and a light lemon dressing.",
        image: "https://www.skinnytaste.com/wp-content/uploads/2022/04/Avocado-Quinoa-Salad-4.jpg",
        ingredients: ["1 cup quinoa", "2 cups water", "1 cucumber", "1 bell pepper", "1 red onion", "1/4 cup olive oil", "Juice of 1 lemon", "Salt", "Pepper"],
        steps: [
          "Cook the quinoa in water until fluffy.",
          "Chop the vegetables.",
          "Mix quinoa, vegetables, olive oil, and lemon juice.",
          "Season with salt and pepper.",
          "Serve chilled."
        ]
      },
      {
        name: "Smoothie Bowl",
        description: "A refreshing smoothie bowl topped with fruits and granola.",
        image: "https://images.immediate.co.uk/production/volatile/sites/30/2022/12/Smoothie-bowl-16df176.jpg",
        ingredients: ["1 banana", "1/2 cup frozen berries", "1/2 cup yogurt", "1/4 cup granola", "Fresh fruit for topping", "Honey"],
        steps: [
          "Blend banana, berries, and yogurt until smooth.",
          "Pour into a bowl.",
          "Top with granola and fresh fruit.",
          "Drizzle with honey.",
          "Serve immediately."
        ]
      }
  ];

  return (
    <div className="recipes-page">
      <h1>Healthy Food Recipes</h1>
      <div className="recipes-container">
        {recipes.map((recipe, index) => (
          <div className="recipe-card" key={index}>
            <img src={recipe.image} alt={recipe.name} className="recipe-image" />
            <h3>{recipe.name}</h3>
            <p>{recipe.description}</p>
            <div className="recipe-details">
              <h4>Ingredients:</h4>
              <ul>
                {recipe.ingredients.map((ingredient, idx) => (
                  <li key={idx}>{ingredient}</li>
                ))}
              </ul>
              <h4>Steps:</h4>
              <ol>
                {recipe.steps.map((step, idx) => (
                  <li key={idx}>{step}</li>
                ))}
              </ol>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Recipes;
