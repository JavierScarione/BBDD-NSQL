const fs = require("fs");

const Airport = require("./models/Airport");

const { geoClient } = require("./config/redis");

async function loadAirports() {

    const count = await Airport.countDocuments();

    if (count > 0) {
        console.log("Los aeropuertos ya fueron cargados");
        return;
    }

    const rawData = fs.readFileSync(
        "./data/data_transport.json"
    );

    const airports = JSON.parse(rawData);

    await Airport.insertMany(airports);

    console.log("Datos insertados en Mongo");

    for (const airport of airports) {

        if (airport.lat && airport.lng && airport.iata_faa) {

            await geoClient.geoAdd(
                "airports-geo",
                {
                    longitude: airport.lng,
                    latitude: airport.lat,
                    member: airport.iata_faa
                }
            );

        }

    }

    console.log("Datos GEO insertados en Redis");

}

module.exports = loadAirports;