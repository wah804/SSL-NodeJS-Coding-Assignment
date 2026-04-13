const express = require("express");
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory data storage (array) pre-populated with the IDs mentioned
let users = [
    { id: 9, name: "Alice", email: "alice@example.com" },
    { id: 45, name: "Bob", email: "bob@example.com" },
    { id: 89, name: "Charlie", email: "charlie@example.com" }
];

// Actuator message
app.get("/", (req, res)  => {
    res.status(200).send("Service is up")
})

// GET - Retrieve all items
app.get("/users", (req, res) => {
    // Returns a 200 OK status code with all the users
    res.status(200).json(users);
});

// GET by ID - Retrieve a single item by its ID
app.get("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const user = users.find(u => u.id === id);
    
    if (!user) {
        // Returns a 404 Not Found if the user doesn't exist
        return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(user);
});

// POST - Create a new item
app.post("/users", (req, res) => {
    const newUser = {
        id: req.body.id || Math.floor(Math.random() * 1000) + 100, 
        name: req.body.name,
        email: req.body.email
    };
    users.push(newUser);
    // Returns a 201 Created status when successfully making a new resource
    res.status(201).json({ message: "User created", user: newUser });
});

// PUT by ID - Update an existing item (also supports PATCH operations)
app.put("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }
    
    // Update fields but retain the same ID
    users[index] = { ...users[index], ...req.body, id }; 
    res.status(200).json({ message: "User updated", user: users[index] });
});

// DELETE by ID - Delete an item
app.delete("/users/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = users.findIndex(u => u.id === id);
    
    if (index === -1) {
        return res.status(404).json({ message: "User not found" });
    }
    
    const deletedUser = users.splice(index, 1);
    res.status(200).json({ message: "User deleted", user: deletedUser[0] });
});

module.exports = app;