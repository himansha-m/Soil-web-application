const db = require("../database");

// Get all follows.
exports.all = async (req, res) => {
  try {
    const follows = await db.follow.findAll();
    return res.json(follows);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};


// Create a new follow.
exports.create = async (req, res) => {
  const { customerId, followingId } = req.params;
  console.log("Adding new follower:");
  console.log("Customer ID:", customerId);
  console.log("Following ID:", followingId);

  if (!customerId || !followingId) {
      return res.status(400).json({ message: "All fields are required" });
  }

  try {
      // Check if the follow relationship already exists
      const existingFollow = await db.followers.findOne({
          where: {
              customer_id: customerId,
              follower_id: followingId
          }
      });

      if (existingFollow) {
          console.log("Follow relationship already exists:", existingFollow);

          const follow = await db.followers.update(
              { followStatus: true },
              { where: { 
                  customer_id: customerId,
                  follower_id: followingId
              } }
          );
          console.log("Follow updated successfully:", follow);

          // return res.status(409).json({ message: "Follow relationship already exists" }, follow);
          return res.json(follow);
      }

      // Create the new follow relationship
      const follow = await db.followers.create({
          customer_id: customerId,
          follower_id: followingId,
          followStatus: true,
          createdAt: new Date(),
          updatedAt: new Date()
      });

      console.log("Creating a new follow:", follow);
      console.log("Follow created successfully:", follow);
      return res.json(follow);
  } catch (error) {
      console.error("Error while creating follow:", error);
      return res.status(500).json({ message: "Internal server error" });
  }
};


  // fetch all followers of a customer according to follower id 

    exports.getFollowings = async (req, res) => {
        const { customerId, followingId } = req.params;
        console.log("Follower ID:", followingId);
        console.log("Customer ID:", customerId);
        
        if (!customerId || !followingId) {
          return res.status(400).json({ message: "All fields are required" });
        }
        if(customerId === followingId){
            return
        }
        try {
            const followersOne = await db.followers.findOne(
            { where: { 
                customer_id: customerId,
                follower_id: followingId
            } }
            );
            
            return res.json(followersOne.followStatus);
        }
        catch (error) {
            console.error(error);
            return res.status(500).json({ message: "Internal server error" });
        }
        }

// unfollow a customer
exports.unfollow = async (req, res) => {
    const { customerId, followingId } = req.params;
    console.log("Unfollowing ID:", followingId);
    console.log("Customer ID:", customerId);
    
    if (!customerId || !followingId) {
      return res.status(400).json({ message: "All fields are required" });
    }
    if(customerId === followingId){
        return
    }
    try {
        const follow = await db.followers.update(
        { followStatus: false },
        { where: { 
            customer_id: customerId,
            follower_id: followingId
        } }
        );
        
        return res.json(follow);
    }
    catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
    }

  