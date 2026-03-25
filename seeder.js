import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Wireless Headphones",
    price: 5500,
    description: "Noise-canceling over-ear headphones with 30 hours battery.",
    image: "https://via.placeholder.com/400x250?text=Wireless+Headphones",
    countInStock: 15,
  },
  {
    name: "Smartwatch Pro",
    price: 9999,
    description: "Health tracking and smart notifications in one sleek watch.",
    image: "https://via.placeholder.com/400x250?text=Smartwatch+Pro",
    countInStock: 10,
  },
  {
    name: "Wireless Speaker",
    price: 3299,
    description:
      "Portable Bluetooth speaker with enhanced bass and IPX7 water-resistance.",
    image: "https://via.placeholder.com/400x250?text=Wireless+Speaker",
    countInStock: 22,
  },
  {
    name: "Smart Home Camera",
    price: 7199,
    description: "1080p security camera with night vision and mobile alerts.",
    image: "https://via.placeholder.com/400x250?text=Smart+Home+Camera",
    countInStock: 7,
  },
  {
    name: "Pink Phone Case",
    price: 999,
    description: "Cute pink phone case with soft silicone material.",
    image: "https://via.placeholder.com/400x250?text=Pink+Phone+Case",
    countInStock: 50,
  },
  {
    name: "Wireless Earbuds",
    price: 4499,
    description: "Cute pink wireless earbuds with noise cancellation.",
    image: "https://via.placeholder.com/400x250?text=Wireless+Earbuds",
    countInStock: 25,
  },
  {
    name: "LED Ring Light",
    price: 2199,
    description: "Cute LED ring light for streaming and content creation.",
    image: "https://via.placeholder.com/400x250?text=LED+Ring+Light",
    countInStock: 18,
  },
  {
    name: "Portable Power Bank",
    price: 2199,
    description: "20000mAh portable power bank with fast charging.",
    image: "https://via.placeholder.com/400x250?text=Power+Bank",
    countInStock: 30,
  },
  {
    name: "Keyboard & Mouse Set",
    price: 3899,
    description: "Mechanical keyboard and wireless mouse combo set.",
    image: "https://via.placeholder.com/400x250?text=Keyboard+Mouse",
    countInStock: 12,
  },
  {
    name: "USB-C Hub",
    price: 2749,
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.",
    image: "https://via.placeholder.com/400x250?text=USB+Hub",
    countInStock: 20,
  },
  {
    name: "Webcam HD",
    price: 3299,
    description: "1080p HD webcam with microphone and auto-focus.",
    image: "https://via.placeholder.com/400x250?text=Webcam+HD",
    countInStock: 16,
  },
  {
    name: "Phone Stand",
    price: 799,
    description: "Adjustable phone stand for desk or table.",
    image: "https://via.placeholder.com/400x250?text=Phone+Stand",
    countInStock: 40,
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
