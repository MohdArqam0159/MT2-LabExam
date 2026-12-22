use canteenDB

db.dishes.insertMany([
    { id: 1, name: "Veg Burger", cuisine: "Western", category: "Snacks", price: 90, quantityAvailable: 20 },
    { id: 2, name: "Paneer Wrap", cuisine: "Indian", category: "Snacks", price: 120, quantityAvailable: 0 },
    { id: 3, name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 80, quantityAvailable: 15 },
    { id: 4, name: "Idli Sambar", cuisine: "South Indian", category: "Breakfast", price: 60, quantityAvailable: 10 },
    { id: 5, name: "Cold Coffee", cuisine: "Cafe", category: "Beverages", price: 70, quantityAvailable: 25 },
    { id: 6, name: "Chole Bhature", cuisine: "Indian", category: "Main Course", price: 110, quantityAvailable: 0 }
])

db.dishes.insertOne({
    id: 7,
    name: "Veg Sandwich",
    cuisine: "Western",
    category: "Snacks",
    price: 65,
    quantityAvailable: 30
})

db.dishes.find({ category: "Snacks" })

db.dishes.find(
    { price: { $gte: 70, $lte: 110 } },
    { _id: 0, name: 1, price: 1 }
)

db.dishes.find({
    category: { $in: ["Breakfast", "Beverages"] },
    quantityAvailable: { $gt: 0 }
}).sort({ price: 1 })

db.dishes.updateMany(
    { category: "Snacks" },
    { $inc: { price: 10 } }
)

db.dishes.updateOne(
    { id: 3 },
    { $addToSet: { tags: "chef-special" } }
)

db.dishes.bulkWrite([
    {
        insertOne: {
            document: {
                id: 8,
                name: "Fruit Juice",
                cuisine: "Indian",
                category: "Beverages",
                price: 50,
                quantityAvailable: 20
            }
        }
    },
    {
        updateOne: {
            filter: { id: 5 },
            update: { $inc: { quantityAvailable: -5 } }
        }
    },
    {
        updateOne: {
            filter: { id: 15 },
            update: { $set: { price: 99 } },
            upsert: true
        }
    },
    {
        deleteMany: {
            filter: { quantityAvailable: 0 }
        }
    }
])
