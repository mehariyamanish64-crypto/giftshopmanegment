import Order from "../models/Order.js";

export const createOrder = async (req, res) => {
  const { products, totalAmount } = req.body;

  const order = await Order.create({
    user: req.user._id,
    products,
    totalAmount,
  });

  res.json(order);
};