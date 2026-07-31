import asyncHandler from "../middleware/asyncHandler.js";
import inventoryService from "../services/inventoryService.js";

/**
 * Reportar movimiento de inventario
 */
const reportStock = asyncHandler(async (req, res) => {

    const {
        productId,
        movementType,
        quantity
    } = req.body;

    if (!productId || !movementType || quantity === undefined) {
        return res.status(400).json({
            success: false,
            message: "Missing required fields"
        });
    }

    const result = await inventoryService.reportStock({

        storeId: req.auth.storeId,
        productId,
        movementType,
        quantity
    });

    return res.status(200).json({
        success: true,
        data: result
    });
});

/**
 * Obtener inventario
 */
const getInventory = asyncHandler(async (req, res) => {

    const {
        storeId,
        productId
    } = req.query;

    const inventory = await inventoryService.getInventory(
        storeId,
        productId
    );

    return res.status(200).json({
        success: true,
        data: inventory
    });
});

/**
 * Obtener tiendas
 */
const getStores = asyncHandler(async (req, res) => {
    const stores = await inventoryService.getStores();

    return res.status(200).json({
        success: true,
        data: stores
    });
});

/**
 * Obtener productos
 */
const getProducts = asyncHandler(async (req, res) => {
    const products = await inventoryService.getProducts();

    return res.status(200).json({
        success: true,
        data: products
    });
});

export {
    getInventory,
    getStores,
    getProducts
};

export default {
    reportStock,
    getInventory
};