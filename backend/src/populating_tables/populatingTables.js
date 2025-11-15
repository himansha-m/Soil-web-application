const axios = require('axios');
const fs = require('fs');

const jsonFilePath = './db.json'; // Specify the path to your JSON file

console.log('Reading JSON file...');

// Read the JSON file
const jsonDataString = fs.readFileSync(jsonFilePath, 'utf8');

// Parse the JSON string to an object
const jsonData = JSON.parse(jsonDataString);

// API URL
const apiUrl = 'http://localhost:8000/api/products';

// Function to create a product
const createProduct = async (product) => {
    try {
        const response = await axios.post(`${apiUrl}/create`, {
            ProductName: product.tittle,
            imageId: product.imageId,
            Description: product.Description,
            price: product.price,
            amount: product.amount,
            isVegetable: product.isVegetable,
            isFruits: product.isFruits,
            isOrganicDrinks: product.isOrganicDrinks,
            isDairyProducts: product.isDairyProducts,
            isOffer: product.isOffer,
        });
        //console.log(`Product ${product.name} created successfully`);
        console.log(response.data);
    } catch (error) {
        console.log("Error");
        console.error(`Error creating product ${product.name}:`, error);
    }
};

// Loop through and create products
jsonData.products.forEach((product) => {
    createProduct(product);
});
