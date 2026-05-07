import express from "express";
import Hero from "../models/Hero.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const heroes = await Hero.find();
  res.json(heroes);
});

router.get("/marvel", async (req, res) => {
  const heroes = await Hero.find({ house: "Marvel" });
  res.json(heroes);
});

router.get("/dc", async (req, res) => {
  const heroes = await Hero.find({ house: "DC" });
  res.json(heroes);
});

router.get("/:id", async (req, res) => {
  const hero = await Hero.findById(req.params.id);
  res.json(hero);
});

router.post("/", async (req, res) => {
  try {
    const hero = new Hero(req.body);

    await hero.save();

    res.json({
      success: true,
      message: "Superhéroe creado"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al crear"
    });
  }
});

router.put("/:id", async (req, res) => {
  try {
    await Hero.findByIdAndUpdate(req.params.id, req.body);

    res.json({
      success: true,
      message: "Actualizado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al actualizar"
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await Hero.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: "Eliminado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Error al eliminar"
    });
  }
});

export default router;