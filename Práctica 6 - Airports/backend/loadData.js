const fs = require("fs");

function loadAirports() {

    const rawData = fs.readFileSync("./data/data_transport.json");

    const airports = JSON.parse(rawData);

    console.log("Aeropuertos cargados:", airports.length);

    return airports;
}

module.exports = loadAirports;