module.exports = (express, app) => {
    const controller = require("../controllers/follow.controllers.js");
    const router = express.Router();

    router.get("/", controller.all);

    // create new following interaction
    router.post("/create/:customerId/:followingId", controller.create);

    // get all followings of a customer
    router.get("/followings/:customerId/:followingId", controller.getFollowings); 

    // Unfollow a customer
    router.put("/unfollow/:customerId/:followingId", controller.unfollow);


    app.use("/api/follows", router);
};