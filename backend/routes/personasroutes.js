import express from "express";
import {getpersonas } from "../controllers/personasController.js";

const router = express.Router();

router.get("/read", getpersonas);

export default router;