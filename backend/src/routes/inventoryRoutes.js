import express from "express";

import apiKeyAuth from "../middleware/apiKeyAuth.js";

import inventoryController from "../controllers/inventoryController.js";

const router = express.Router();

router.post(
    "/report-stock",
    apiKeyAuth,
    inventoryController.reportStock
);

router.get(

    "/inventory",

    inventoryController.getInventory

);

export default router;