module.exports = (express, app) => {
    const controller = require("../controllers/customer.controllers.js");
    const router = express.Router();
  

    router.get("/", controller.all);

    // Create a new user.
    router.post("/", controller.create);

    //Login a user
    router.post("/login", controller.login);

    router.post("/:username", controller.details);

    //need to add apis for delete, edit

    router.put("/:username/edit", controller.edit);

    router.delete("/:username/delete", controller.delete);

    //Get a customer id
    router.get("/Id", controller.getCustomerId);
    
  
    // Add routes to server.
    app.use("/api/customers", router);
  };
  