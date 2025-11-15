const db = require("../database");

// Get all products.
exports.all = async (req, res) => {
  try {
    const products = await db.product.findAll();
    return res.json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Create a new product.
exports.create = async (req, res) => {
    const {
        ProductName,
        imageId,
        price,
        Description,
        amount,
        isVegetable,
        isFruits,
        isOrganicDrinks,
        isDairyProducts,
        isOffer
    } = req.body;

    // Check for required fields
    // if (!ProductName || !Description || !price || !amount) {
    //     return res.status(400).json({ message: "All fields are required" });
    // }

    try {
        console.log('Creating a new product:', req.body);
        const product = await db.product.create({
            ProductName,
            imageId,
            price,
            Description,
            amount,
            isVegetable,
            isFruits,
            isOrganicDrinks,
            isDairyProducts,
            isOffer,
        });

        console.log('Product created successfully:', product);
        return res.json(product);
    } catch (error) {
        console.error('Error while creating product:', error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

