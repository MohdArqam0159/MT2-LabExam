import express from "express";

const app = express();
const PORT = 5000;

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
});

app.use(express.json());

let dishes = [
    { id: 1, name: "Veg Burger", cuisine: "Western", category: "Snacks", price: 90, quantityAvailable: 20 },
    { id: 2, name: "Paneer Wrap", cuisine: "Indian", category: "Snacks", price: 120, quantityAvailable: 0 },
    { id: 3, name: "Masala Dosa", cuisine: "South Indian", category: "Breakfast", price: 80, quantityAvailable: 15 }
];

app.get("/", (req, res) => {
    res.status(200).send("<h1>Welcome to College Canteen</h1>");
});

app.get("/timings", (req, res) => {
    res.status(200).send("<h1>College Canteen</h1><p>Serving Hours: 8 AM - 5 PM</p>");
});

app.get("/dishes", (req, res) => {
    const { category } = req.query;

    if (category) {
        const filteredDishes = dishes.filter(
            dish => dish.category.toLowerCase() === String(category).toLowerCase()
        );
        return res.status(200).json(filteredDishes);
    }

    res.status(200).json(dishes);
});

app.get("/dishes/:id", (req, res) => {
    const dish = dishes.find(item => item.id === Number(req.params.id));

    if (!dish) {
        return res.status(404).json({ message: "Dish not found" });
    }

    res.status(200).json(dish);
});

app.post("/dishes", (req, res) => {
    const { id, name, cuisine, category, price, quantityAvailable } = req.body ?? {};

    if ([id, name, cuisine, category, price, quantityAvailable].some(
        value => value === undefined || value === null || value === ""
    )) {
        return res.status(400).json({ message: "All dish fields are required" });
    }

    if (!Number.isInteger(Number(id)) || Number(id) <= 0 ||
        typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
        return res.status(400).json({ message: "Invalid ID or price" });
    }

    if (dishes.some(dish => dish.id === Number(id))) {
        return res.status(409).json({ message: "Dish ID already exists" });
    }

    const newDish = {
        id: Number(id),
        name: String(name),
        cuisine: String(cuisine),
        category: String(category),
        price,
        quantityAvailable: Number(quantityAvailable)
    };

    dishes.push(newDish);
    res.status(201).json({ message: "Dish added successfully", dish: newDish });
});

app.put("/dishes/:id", (req, res) => {
    const dish = dishes.find(item => item.id === Number(req.params.id));

    if (!dish) {
        return res.status(404).json({ message: "Dish not found" });
    }

    const { id, ...updates } = req.body ?? {};

    if (updates.price !== undefined &&
        (typeof updates.price !== "number" || !Number.isFinite(updates.price) || updates.price <= 0)) {
        return res.status(400).json({ message: "Price must be a positive number" });
    }

    if (updates.name !== undefined) dish.name = String(updates.name);
    if (updates.cuisine !== undefined) dish.cuisine = String(updates.cuisine);
    if (updates.category !== undefined) dish.category = String(updates.category);
    if (updates.price !== undefined) dish.price = updates.price;
    if (updates.quantityAvailable !== undefined) dish.quantityAvailable = Number(updates.quantityAvailable);

    res.status(200).json({ message: "Dish updated successfully", dish });
});

app.delete("/dishes/:id", (req, res) => {
    const index = dishes.findIndex(item => item.id === Number(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: "Dish not found" });
    }

    const deletedDish = dishes.splice(index, 1)[0];
    res.status(200).json({ message: "Dish deleted successfully", dish: deletedDish });
});

app.use((req, res) => {
    res.status(404).json({ message: "Route not found" });
});

app.use((err, req, res, next) => {
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        return res.status(400).json({ message: "Invalid JSON in request body" });
    }

    console.error(err);
    res.status(500).json({ message: "Internal server error" });
});

app.listen(PORT, () => {
    console.log(`Express Server running at http://localhost:${PORT}`);
});
