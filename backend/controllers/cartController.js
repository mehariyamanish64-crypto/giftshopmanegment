import Cart from "../models/Cart.js";

export const addToCart = async (req, res) => {
  const { productId, quantity } = req.body;

  let cart = await Cart.findOne({ user: req.user._id });

  if (!cart) {
    cart = await Cart.create({
      user: req.user._id,
      products: [{ product: productId, quantity }],
    });
  } else {
    cart.products.push({ product: productId, quantity });
    await cart.save();
  }

  res.json(cart);
};