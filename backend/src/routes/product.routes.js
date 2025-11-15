module.exports = (express, app) => {
    const controller = require("../controllers/product.controllers.js");
    const router = express.Router();

    router.get("/", controller.all);

    // Create a new user.
    router.post("/create", controller.create);
  
    // Add routes to server.
    app.use("/api/products", router);
  };
  