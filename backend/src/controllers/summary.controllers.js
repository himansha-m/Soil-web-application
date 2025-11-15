const { where } = require("sequelize");
const db = require("../database");

// Get all summaries.
exports.all = async (req, res) => {
  try {
    const summaries = await db.summary.findAll();
    return res.json(summaries);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Create a new summary.

exports.create = async (req, res) => {
    const {
        customer_id,
        cart_id,
    } = req.body;

    // Check for required fields
    if (!customer_id || !cart_id) {
        return res.status(400).json({ message: "All fields are required" });
    }

    try {
        console.log('Creating a new summary:', req.body);
        const summary = await db.summary.create({
            customer_id,
            cart_id,
            createdAt : new Date(),
            updatedAt : new Date(),
        });

        console.log('Summary created successfully:', summary);
        return res.json(summary);
    } catch (error) {
        console.error('Error while creating summary:', error);
        return res.status(500).json({ message: "Internal server error" });
    }
}

// Get a single summary by id

exports.userSummary = async (req, res) => {
    const { customer_id } = req.params;
    if (!customer_id) {
        return res.status(400).json({ message: "Customer ID is required" });
    }

    try {
        const summaries = await db.summary.findAll({
            // where: { customer_id },
            where: {
                customer_id: customer_id,
            },
            include:[
                {
                    model: db.customer,
                    include:[
                        {
                            model: db.product,
                            through: db.cart,
                        }
                    ]
                }
            ]
            // include: { model: db.product },
        });

        if (!summaries || summaries.length === 0) {
            return res.status(404).json({ message: "Summary not found" });
        }

        // const products = summaries.flatMap(summary => summary.cart ? summary.cart.products : []);
        return res.json(summaries[0].customer.products);
    } catch (error) {
        console.error(error);
        return res.status(500).json({ message: "Internal server error" });
    }
};

