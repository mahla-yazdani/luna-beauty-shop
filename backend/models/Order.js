const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        customer: {
            name: {
                type: String,
                required: true
            },

            phone: {
                type: String,
                required: true
            },

            city: {
                type: String,
                required: true
            },

            postalCode: {
                type: String,
                required: true
            },

            address: {
                type: String,
                required: true
            }
        },

        items: [
            {
                name: {
                    type: String,
                    required: true
                },

                price: {
                    type: Number,
                    required: true
                },

                quantity: {
                    type: Number,
                    required: true,
                    default: 1
                }
            }
        ],

        subtotal: {
            type: Number,
            required: true
        },

        shippingCost: {
            type: Number,
            required: true
        },

        finalTotal: {
            type: Number,
            required: true
        },

        shippingMethod: {
            type: String,
            required: true
        },

        paymentMethod: {
            type: String,
            required: true
        },

        paymentStatus: {
            type: String,
            default: "pending"
        },

        orderStatus: {
            type: String,
            default: "processing"
        }
    },
    {
        timestamps: true
    }
);

const Order = mongoose.model("Order", orderSchema);

module.exports = Order;