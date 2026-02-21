const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
const PORT = 5000;

let properties = [
    {id: 1, name: "Deche Apartments", location: "Karen"},
    {id: 2, name: "Muthaiga Apartments", location: "Muthaiga"}
];

app.get("/api/properties", (req, res) => {
    res.json(properties);
});

app.post("/api/properties", (req, res) => {
    const {name, location} = req.body || {};

        if (!name || !location) {
            return res.status(400).json({message: "Name and Location are required"});

        }

        const newProperty = {
            id: Date.now(),
            name: String(name).trim(),
            location: String(location).trim()
        };


        properties.push(newProperty);
        res.status(201).json(newProperty);
     });

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});