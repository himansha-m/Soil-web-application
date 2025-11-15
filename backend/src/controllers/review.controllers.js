const db = require("../database");

// Get all reviews.
exports.all = async (req, res) => {
  try {
    const reviews = await db.review.findAll();
    return res.json(reviews);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get a review by ID.

exports.byId = async (req, res) => {
  const { id } = req.params;

  try {
    const review = await db.review.findAll(
      { where: { 
        product_id: id 
      } }
    );
    return res.json(review);
  }
  catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}


// Create a new review.

exports.create = async (req, res) => {
  const {
    customer_name,
    rating,
    review,
    customer_id,
    product_id,
  } = req.body;

  // Check for required fields
  if (!rating || !review || !customer_id || !product_id) {
    return res.status(400).json({ message: "All fields are required" });
  }

  console.log("Creating a new review:", req.body);

  try {
    console.log("Creating a new review:", req.body);
    const reviews = await db.review.create({
      customer_name,
      rating,
      review,
      customer_id,
      product_id,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    console.log("Review created successfully:", reviews);
    return res.json(reviews);
  } catch (error) {
    console.error("Error while creating review:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// Update a review by customer ID and product ID.

exports.update = async (req, res) => {
  const { review_id } = req.params;
  const { rating, review } = req.body;
  console.log("Update Body:", req.body);

  if (!rating || !review) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const review = await db.review.findOne({
      where: {
        review_id: review_id,
      },
    });

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }

    const updatedReview = await review.update({
      rating: req.body.rating,
      review: req.body.review,
      updatedAt: new Date(),
    });

    await updatedReview.save();
    return res.json(updatedReview);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// Delete a review by review ID.
exports.delete = async (req, res) => {
  const { review_id } = req.params;
  console.log("Deleting review with ID:", review_id);

  try {
    const review = await db.review.findByPk(review_id);

    if (!review) {
      return res.status(404).json({ message: "Review not found" });
    }
    console.log("Deleting review:", review);
    await review.destroy();
    return res.json({ message: "Review deleted successfully" });
  } 
  catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
