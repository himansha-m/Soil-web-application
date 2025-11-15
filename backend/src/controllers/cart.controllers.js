const { and, where, Model } = require("sequelize");
const db = require("../database");


// Get all carts.
exports.all = async (req, res) => {
  try {
    const carts = await db.cart.findAll();
    return res.json(carts);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Create a new cart.
exports.create = async (req, res) => {
  const {
    session_id,
    customer_id,
    product_id,
    quantity,
    itemPrice,
    itemName,
    createdAt,
    updatedAt,
  } = req.body;

  // Check for required fields
  if (
    !customer_id ||
    !product_id ||
    !quantity ||
    !itemPrice ||
    !itemName ||
    !session_id
  ) {
    return res.status(400).json({ message: "All fields are required" });
  }

  console.log("Creating a new cart:", req.body);
  console.log("Test");

  try {
    console.log("Creating a new cart:", req.body);
    const cart = await db.cart.create({
      session_id,
      customer_id,
      product_id,
      quantity,
      itemPrice,
      itemName,
      createdAt,
      updatedAt,
    });

    console.log("Cart created successfully:", cart);
    return res.json(cart);
  } catch (error) {
    console.error("Error while creating cart:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get the products for specific user from the cart

exports.userCart = async (req, res) => {
  const { customer_id } = req.params;
  console.log("Getting cart for user:", customer_id);

  try {

    const carts = await db.cart.findAll({
      where: {
        customer_id: customer_id,
      },
      
    });
    
    // console.log(`carts: ${carts}`)

    return res.json(carts);
  } catch (error) {
    console.error("Error while getting cart for user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Delete the product from the cart

exports.delete = async (req, res) => {
  const { product_id, customer_id } = req.params;
  console.log("Deleting product from cart:", customer_id, product_id);

  try {
    const cart = await db.cart.findOne({
      where: {
        customer_id: customer_id,
        product_id: product_id,
      },
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    await cart.destroy();
    return res.json({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Error while deleting product from cart:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Update the quantity of a product in the cart

exports.update = async (req, res) => {
  const { product_id, customer_id } = req.params;
  const { quantity } = req.body;
  console.log("Updating product in cart:", customer_id, product_id);
  console.log("Quantity: ", quantity);

  try {
    const cart = await db.cart.findOne({
      where: {
        customer_id: customer_id,
        product_id: product_id,
      },
    });

    if (!cart) {
      return res.status(404).json({ message: "Cart not found" });
    }

    const updatedCart = await db.cart.update(
      {
        quantity: quantity,
        updatedAt: new Date(),
      },
      {
        where: {
          customer_id: customer_id,
          product_id: product_id,
        },
      }
    );
    // await cart.save();
    return res.json(updatedCart);
  } catch (error) {
    console.error("Error while updating product in cart:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get the image link of the product

exports.productImagelink = async (req, res) => {
  const { productId } = req.params;
  console.log("Getting product image link:", productId);

  try {
    const product = await db.product.findOne({
      where: {
        product_id: productId,
      },

    });
    console.log("Changes")
    console.log("Product: ", product.imageId);
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.json(product.imageId);
  } catch (error) {
    console.error("Error while getting product image link:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// get the all the cart ID of the user

exports.cartIds = async (req, res) => {
  const { customer_id } = req.params;
  console.log("Getting cart for user:", customer_id);

  try {
    const cartsId = await db.cart.findAll({
      where: {
        customer_id: customer_id,
      },
      attributes: ["cart_id"],
      raw: true, // Add this line to ensure plain objects are returned
    });

    // Extract cart IDs into an array
    const cartIds = cartsId.map(cart => cart.cart_id);
    console.log('carts:', cartIds);

    // Return the array of cart IDs in the JSON response
    return res.json(cartIds);
  } catch (error) {
    console.error("Error while getting cart for user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

// Destroy the specific customers cart

exports.destroyCart = async (req, res) => {
  const { customer_id } = req.params;
  console.log("Destroying cart for user:", customer_id);

  try {
    const summary = await db.summary.destroy({
      where: {
        customer_id: customer_id,
      }
    });

    try {
      const cart = await db.cart.destroy({
        where: {
          customer_id: customer_id,
        },
      });
      return res.json({ message: "Cart destroyed successfully"});
    } catch (error) {
      // Handle error
      console.log("Error while destroying cart for user:", error);
      return res.status(500).json({ message: "Internal server error for cart" });
    }
  } catch (error) {
    console.error("Error while destroying summary for user:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
