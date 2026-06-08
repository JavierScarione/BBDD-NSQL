const express = require("express");
const router = express.Router();

const { geoClient, popClient } = require("../config/redis");
const Airport = require("../models/Airport");

router.get("/", async (req, res) => {

    const airports = await Airport.find();

    res.json(airports);

});

router.get("/nearby/search", async (req, res) => {

    const { lat, lng, radius } = req.query;

    const nearby = await geoClient.geoSearch(
        "airports-geo",
        {
            latitude: parseFloat(lat),
            longitude: parseFloat(lng)
        },
        {
            radius: parseFloat(radius),
            unit: "km"
        }
    );

    res.json(nearby);

});

router.get("/popular/top", async (req, res) => {

    const popular = await popClient.zRangeWithScores(
        "airport_popularity",
        0,
        9,
        {
            REV: true
        }
    );

    res.json(popular);

});

router.get("/:iata", async (req, res) => {

    const airport = await Airport.findOne({
        iata_faa: req.params.iata
    });

    if (!airport) {
        return res.status(404).json({
            error: "Aeropuerto no encontrado"
        });
    }

    await popClient.zIncrBy(
        "airport_popularity",
        1,
        airport.iata_faa
    );

    await popClient.expire(
        "airport_popularity",
        86400
    );

    res.json(airport);

});

router.post("/", async (req, res) => {

    const airport = new Airport(req.body);

    await airport.save();

    await geoClient.geoAdd(
        "airports-geo",
        {
            longitude: airport.lng,
            latitude: airport.lat,
            member: airport.iata_faa
        }
    );

    res.json(airport);

});

router.put("/:iata", async (req, res) => {

    const airport = await Airport.findOneAndUpdate(
        { iata_faa: req.params.iata },
        req.body,
        { new: true }
    );

    if (!airport) {
        return res.status(404).json({
            error: "Aeropuerto no encontrado"
        });
    }

    await geoClient.geoAdd(
        "airports-geo",
        {
            longitude: airport.lng,
            latitude: airport.lat,
            member: airport.iata_faa
        }
    );

    res.json(airport);

});

router.delete("/:iata", async (req, res) => {

    await Airport.findOneAndDelete({
        iata_faa: req.params.iata
    });

    await geoClient.zRem(
        "airports-geo",
        req.params.iata
    );

    await popClient.zRem(
        "airport_popularity",
        req.params.iata
    );

    res.json({
        message: "Aeropuerto eliminado"
    });

});

module.exports = router;