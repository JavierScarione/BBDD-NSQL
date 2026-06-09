const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const airportRoutes = require("./routes/airports");
const app = express();
const loadAirports = require("./loadData");

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://mongo:27017/airport_db")
    .then(async () => {

        console.log("Mongo conectado");

        try {
            await loadAirports();
        } catch (err) {
            console.error("Error cargando datos:", err);
        }

    })
    .catch(err => console.log(err));

app.get("/", (req, res) => {
    res.send("API Airports funcionando");
});


app.use("/airports", airportRoutes);

app.listen(3000, () => {
    console.log("Servidor en puerto 3000");
});