const mongoose = require("mongoose");
const Product = require("./models/Product");
const Order = require("./models/Order");
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());

app.use(express.json());

const PORT = 5000;

mongoose
    .connect("mongodb://localhost:27017/luna_beauty")
    .then(function () {
        console.log("MongoDB connected successfully");
    })
    .catch(function (error) {
        console.log("MongoDB connection error:", error);
    });


// صفحه اصلی API
app.get("/", function (req, res) {
    res.send("Luna Beauty API is running");
});


// گرفتن همه محصولات از MongoDB
app.get("/api/products", async function (req, res) {
    try {
        const products = await Product.find();

        res.json(products);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching products",
            error: error.message
        });
    }
});


// گرفتن یک محصول با MongoDB _id
app.get("/api/products/:id", async function (req, res) {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(product);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching product",
            error: error.message
        });
    }
});


// ساخت محصول جدید
app.post("/api/products", async function (req, res) {
    try {
        const newProduct = await Product.create({
            name: req.body.name,
            price: req.body.price,
            category: req.body.category
        });

        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({
            message: "Error creating product",
            error: error.message
        });
    }
});


// ویرایش محصول
app.patch("/api/products/:id", async function (req, res) {
    try {
        const updatedProduct = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name: req.body.name,
                price: req.body.price,
                category: req.body.category
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json(updatedProduct);
    } catch (error) {
        res.status(500).json({
            message: "Error updating product",
            error: error.message
        });
    }
});


// حذف محصول
app.delete("/api/products/:id", async function (req, res) {
    try {
        const deletedProduct = await Product.findByIdAndDelete(
            req.params.id
        );

        if (!deletedProduct) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        res.json({
            message: "Product deleted successfully",
            product: deletedProduct
        });
    } catch (error) {
        res.status(500).json({
            message: "Error deleting product",
            error: error.message
        });
    }
});

app.post("/api/orders", async function (req, res) {
    try {
        const newOrder = await Order.create({
            customer: req.body.customer,
            items: req.body.items,
            subtotal: req.body.subtotal,
            shippingCost: req.body.shippingCost,
            finalTotal: req.body.finalTotal,
            shippingMethod: req.body.shippingMethod,
            paymentMethod: req.body.paymentMethod,
            paymentStatus: req.body.paymentStatus || "pending",
            orderStatus: req.body.orderStatus || "processing"
        });

        res.status(201).json(newOrder);
    } catch (error) {
        res.status(500).json({
            message: "Error creating order",
            error: error.message
        });
    }
});
app.get("/api/orders", async function (req, res) {
    try {
        const orders = await Order.find().sort({
            createdAt: -1
        });

        res.json(orders);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching orders",
            error: error.message
        });
    }
});
// اجرای سرور
app.listen(PORT, function () {
    console.log(`Server is running on port ${PORT}`);
});