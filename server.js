require("dotenv").config();
const express = require("express");
const Razorpay = require("razorpay");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const razorpay = new Razorpay({
    key_id: (process.env.RAZORPAY_KEY_ID || "").trim(),
    key_secret: (process.env.RAZORPAY_KEY_SECRET || "").trim()
});

console.log("Razorpay Key ID loaded:", process.env.RAZORPAY_KEY_ID ? `${process.env.RAZORPAY_KEY_ID.trim().substring(0, 8)}...` : "NOT FOUND");

app.post("/create-order", async (req, res) => {
    try {
        const options = {
            amount: req.body.amount || 1000, // amount in paise (₹10)
            currency: req.body.currency || "INR",
            receipt: `receipt_order_${Date.now()}`,
            notes: {
                order_id: req.body.order_id || "123",
                user_id: req.body.user_id || "USER_001"
            }
        };

        const order = await razorpay.orders.create(options);
        res.json(order);
    } catch (error) {
        console.error("Error creating order:", error);
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});