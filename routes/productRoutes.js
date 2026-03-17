const express = require('express');
const router = express.Router();
const Product = require('../models/Product'); // Ensure path is correct

// Product Add karne ka route
router.post('/add', async (req, res) => {
    try {
        const { name, price, description, category, stock } = req.body;

        const newProduct = new Product({
            name,
            price,
            description,
            category,
            stock
        });

        await newProduct.save(); // Ye line database mein save karegi
        res.status(201).json({ message: "Product Added Successfully! ✅", product: newProduct });
    } catch (error) {
        res.status(500).json({ message: "Error saving product", error: error.message });
    }
});

module.exports = router;