

module.exports = (express, app) => {
    const controller = require("../controllers/review.controllers.js");
    const router = express.Router();

    router.get("/", controller.all);

    // Get a review by ID.
    router.get("/:id", controller.byId);

    // Create a new review.
    router.post("/create", controller.create);

    // Update a review.
    router.put("/update/:review_id", controller.update);

    // Delete a review.
    router.delete("/delete/:review_id", controller.delete);
  
    // Add routes to server.
    app.use("/api/reviews", router);
  }