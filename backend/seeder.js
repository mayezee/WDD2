import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Wireless Headphones",
    price: 99.99,
    description: "Noise-canceling over-ear headphones with 30 hours battery.",
    image: "https://via.placeholder.com/400x250?text=Wireless+Headphones",
    countInStock: 15,
  },
  {
    name: "Smartwatch Pro",
    price: 179.99,
    description: "Health tracking and smart notifications in one sleek watch.",
    image: "https://via.placeholder.com/400x250?text=Smartwatch+Pro",
    countInStock: 10,
  },
  {
    name: "Wireless Speaker",
    price: 59.99,
    description:
      "Portable Bluetooth speaker with enhanced bass and IPX7 water-resistance.",
    image: "https://via.placeholder.com/400x250?text=Wireless+Speaker",
    countInStock: 22,
  },
  {
    name: "Smart Home Camera",
    price: 129.99,
    description: "1080p security camera with night vision and mobile alerts.",
    image: "https://via.placeholder.com/400x250?text=Smart+Home+Camera",
    countInStock: 7,
  },
];

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Data Imported!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Product.deleteMany();
    console.log("Data Destroyed!");
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === "-d") {
  destroyData();
} else {
  importData();
}
