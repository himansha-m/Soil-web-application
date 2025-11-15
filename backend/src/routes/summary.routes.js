module.exports = (express, app) => {
    const controller = require("../controllers/summary.controllers.js");
    const router = express.Router();

    router.get("/", controller.all);

    // create new summary interaction
    router.post("/create", controller.create);

    // Get the summary for specific user
    router.get("/:customer_id", controller.userSummary);


    // Add routes to server.
    app.use("/api/summary", router);
  }