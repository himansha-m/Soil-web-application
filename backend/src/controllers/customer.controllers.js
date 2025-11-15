const db = require("../database");
const express = require("express");
const argon2i = require("argon2");
const crypto = require("crypto");
const bodyParser = require("body-parser");


exports.all = async (req, res) => {
    const customers = await db.customer.findAll();
    res.json(customers);
  };
// Create a customer in the database.
exports.create = async (req, res) => {
  try{
    const password = req.body.password;
    // const salt = crypto.randomBytes(32);
    const hash = await argon2i.hash(password);
    const customer = await db.customer.create({
      first_name: req.body.firstName,
      last_name: req.body.lastName,
      email: req.body.email,
      password: hash
      });
      return res.json(customer);
  }
  catch(e){
    console.log(e);
  }
  
  };

// Login a customer.
exports.login = async (req, res) => {
  try {
    // Check if email and password are provided in the request body
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // Fetch the customer by email from the database
    const customer = await db.customer.findOne({
      where: {
        email: email,
      },
    });

    // Check if the customer exists
    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    // Verify the password
    const valid = await argon2i.verify(customer.password, password);
    if (!valid) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // Return the customer details as a response
    console.log(customer);
    return res.json(customer);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: "Internal server error" });
  }
};

// Get a single customer by UserName
exports.details = async (req, res) => {
  console.log("Request body:", req.body);
  const { email } = req.body.params;
  if (!email) {
    console.log("Email is required");
      return res.status(400).json({ message: "Email is required" });
  }
  
  try {
      const customer = await db.customer.findOne({
          where: {
              email: email,
          },
      });
      if (!customer) {
          return res.status(404).json({ message: "Customer not found" });
      }
      return res.json(customer);
  } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
  }
};

// Edit a customer in the database.
exports.edit = async (req, res) => {
  const { email } = req.body.params;
  if (!email) {
      return res.status(400).json({ message: "Email is required" });
  }
  try {
      const customer = await db.customer.findOne({
          where: {
              email: email,
          },
      });
      if (!customer) {
          return res.status(404).json({ message: "Customer not found" });
      }
      const password = req.body.password;
      const hash = await argon2i.hash(password);
      const updatedCustomer = await customer.update({
          first_name: req.body.firstName,
          last_name: req.body.lastName,
          email: req.body.email,
          password: hash,
      });
      return res.json(updatedCustomer);
  } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
  }
};

// Delete a customer from the database.

exports.delete = async (req, res) => {
  try {
      // Access the email from req.body directly
      const email = req.body.email;

      // Validate if email exists
      if (!email) {
          return res.status(400).json({ message: "Email is required" });
      }

      // Find the customer by email
      const customer = await db.customer.findOne({
          where: {
              email: email,
          },
      });

      // If customer not found, return error response
      if (!customer) {
          return res.status(404).json({ message: "Customer not found" });
      }

      // Delete the customer and send success response
      await customer.destroy();
      return res.json({ message: "Customer deleted successfully" });
  } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
  }
};




// Get the Customerid of the customer by username

exports.getCustomerId = async (req, res) => {
  const { email } = req.query; // Use req.query to access email from URL parameters
  console.log("Email:", email);
  if (!email) {
      return res.status(400).json({ message: "Email is required" });
  }

  try {
      const customer = await db.customer.findOne({
          where: {
              email: email,
          },
      });
      if (!customer) {
          return res.status(404).json({ message: "Customer not found" });
      }
      return res.json(customer);
  } catch (error) {
      console.error(error);
      return res.status(500).json({ message: "Internal server error" });
  }
};






