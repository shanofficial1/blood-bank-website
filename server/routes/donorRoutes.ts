import { Router } from "express";
import { registerDonor, searchDonors, getDonorById } from "../controllers/donorController.js";

const router = Router();

// POST /api/donors - Register a new donor
router.post("/", registerDonor);

// GET /api/donors - Search for donors with filters
router.get("/", searchDonors);

// GET /api/donors/:id - Get a donor by id
router.get("/:id", getDonorById);

export default router;
