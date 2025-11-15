module.exports = (express, app) => {
    const controller = require("../controllers/cart.controllers.js");
    const router = express.Router();

    router.get("/", controller.all);

    // Create a new cart.
    router.post("/create", controller.create);

    //Get the products for specific user from the cart 
    router.get("/OnlineCart/:customer_id", controller.userCart);

    // Get the cart ids for specific user
    router.get("/OnlineCart/:customer_id/cartIds", controller.cartIds);

    //Delete the product from the cart
    router.delete("/delete/:customer_id/:product_id", controller.delete);

    // Update the quantity of a product in the cart
    router.put("/update/:customer_id/:product_id", controller.update);

    // Get the product image link
    router.get("/OnlineCart/:productId/productImagelink", controller.productImagelink);

    // Destroy the specific customers cart
    router.delete("/:customer_id", controller.destroyCart);
    
  
    // Add routes to server.
    app.use("/api/carts", router);
  }