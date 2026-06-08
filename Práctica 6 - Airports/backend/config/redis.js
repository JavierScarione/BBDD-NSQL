const { createClient } = require("redis");

const geoClient = createClient({
    url: "redis://redis-geo:6379"
});

const popClient = createClient({
    url: "redis://redis-pop:6379"
});

geoClient.connect();
popClient.connect();

geoClient.on("error", (err) => {
    console.log("Redis GEO error:", err);
});

popClient.on("error", (err) => {
    console.log("Redis POP error:", err);
});

module.exports = {
    geoClient,
    popClient
};