import express from "express";
import apiKeyAuth from "../middleware/apiKeyAuth.js";
import inventoryController, {getStores, getProducts} from "../controllers/inventoryController.js";

const router = express.Router();

/**
 * Reportar movimiento
 */
router.post(
    "/report-stock",
    apiKeyAuth,
    inventoryController.reportStock
);

/**
 * Consultar inventario
 */
router.get(
    "/inventory",
    inventoryController.getInventory
);

/**
 * Consultar tiendas
 */
router.get(
    "/stores",
    getStores
);

/**
 * Consultar productos
 */
router.get(
    "/products",
    getProducts
);

export default router;