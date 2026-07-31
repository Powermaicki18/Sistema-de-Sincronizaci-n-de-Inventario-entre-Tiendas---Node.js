import { supabase } from "../config/supabase.js";

/**
 * Reporta un movimiento de inventario
 */
const reportStock = async ({
                               storeId,
                               productId,
                               movementType,
                               quantity
                           }) => {

    if (quantity <= 0) {
        const error = new Error("Quantity must be greater than zero");
        error.status = 400;
        throw error;
    }

    // Buscar inventario actual
    const { data: inventory, error: inventoryError } = await supabase
        .from("inventory")
        .select("*")
        .eq("store_id", storeId)
        .eq("product_id", productId)
        .single();

    if (inventoryError) {
        throw inventoryError;
    }

    let newQuantity = inventory.quantity;

    if (movementType === "IN") {
        newQuantity += quantity;
    }

    else if (movementType === "OUT") {
        if (inventory.quantity < quantity) {
            const error = new Error("Insufficient stock");
            error.status = 400;
            throw error;
        }

        newQuantity -= quantity;
    }

    else {
        const error = new Error("Invalid movement type");
        error.status = 400;
        throw error;
    }

    // Actualizar inventario
    const { error: updateError } = await supabase
        .from("inventory")
        .update({
            quantity: newQuantity,
            updated_at: new Date()
        })
        .eq("id", inventory.id);

    if (updateError) {
        throw updateError;
    }

    // Registrar movimiento
    const { error: movementError } = await supabase
        .from("stock_movements")
        .insert({
            inventory_id: inventory.id,
            movement_type: movementType,
            quantity
        });

    if (movementError) {
        throw movementError;
    }

    return {
        message: "Inventory updated successfully",
        quantity: newQuantity
    };

};

/**
 * Obtener inventario
 */
const getInventory = async (storeId, productId) => {

    let query = supabase
        .from("inventory")
        .select(`
            quantity,
            stores (
                id,
                name
            ),
            products (
                id,
                name,
                low_stock_threshold
            )
        `);

    if (storeId) {
        query = query.eq("store_id", storeId);
    }

    if (productId) {
        query = query.eq("product_id", productId);
    }

    const { data, error } = await query;

    if (error) {
        throw error;
    }

    return data.map(item => ({
        storeId: item.stores.id,
        storeName: item.stores.name,
        productId: item.products.id,
        productName: item.products.name,
        quantity: item.quantity,
        lowStockThreshold: item.products.low_stock_threshold,
        lowStock:
            item.quantity <= item.products.low_stock_threshold
    }));
};

/**
 * Obtener todas las tiendas
 */
const getStores = async () => {

    const { data, error } = await supabase
        .from("stores")
        .select("id, name")
        .order("name");

    if (error) {
        throw error;
    }

    return data;
};

/**
 * Obtener todos los productos
 */
const getProducts = async () => {

    const { data, error } = await supabase
        .from("products")
        .select("id, name")
        .order("name");

    if (error) {
        throw error;
    }

    return data;
};

export default {
    reportStock,
    getInventory,
    getStores,
    getProducts
};