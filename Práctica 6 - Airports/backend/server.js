const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const airportRoutes = require("./routes/airports");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/airport_db")
    .then(() => console.log("Mongo conectado"))
    .catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("API Airports funcionando");
});

app.use("/airports", airportRoutes);

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});