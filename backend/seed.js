const mongoose = require('mongoose');
const Dish = require('./models/Dish');
require('dotenv').config();

const dishes = [
  { dishId: "1", dishName: "Margherita Pizza", imageUrl: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=400", isPublished: true },
  { dishId: "2", dishName: "Pasta Carbonara", imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400", isPublished: false },
  { dishId: "3", dishName: "Caesar Salad", imageUrl: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400", isPublished: true },
  { dishId: "4", dishName: "Beef Burger", imageUrl: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400", isPublished: true },
  { dishId: "5", dishName: "Sushi Platter", imageUrl: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400", isPublished: false },
  { dishId: "6", dishName: "Chicken Tikka Masala", imageUrl: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400", isPublished: true },
  { dishId: "7", dishName: "Greek Moussaka", imageUrl: "https://images.unsplash.com/photo-1620374645498-af6bd681a0bd?w=400", isPublished: false },
  { dishId: "8", dishName: "Tom Yum Soup", imageUrl: "https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?w=400", isPublished: true },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI, { family: 4 });
    console.log('Connected to MongoDB');
    await Dish.deleteMany({});
    await Dish.insertMany(dishes);
    console.log(`✅ Seeded ${dishes.length} dishes successfully`);
    process.exit(0);
  } catch (err) {
    console.error('Seed error:', err.message);
    process.exit(1);
  }
}

seed();
