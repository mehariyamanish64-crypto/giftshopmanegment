import Razorpay from "razorpay";

if (!process.env.RAZORPAY_KEY || !process.env.RAZORPAY_SECRET) {
  console.error("❌ Razorpay keys missing in .env file");
  process.exit(1);
}

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY,
  key_secret: process.env.RAZORPAY_SECRET,
});

export default razorpay;