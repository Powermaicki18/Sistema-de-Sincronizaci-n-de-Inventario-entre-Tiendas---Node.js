import supabase from "../config/supabase.js";

const reportStock = async ({
                               storeId,
                               productId,
                               movementType,
                               quantity
                           }) => {

    const { data, error } = await supabase.rpc("report_stock", {
        p_store_id: storeId,
        p_product_id: productId,
        p_movement_type: movementType,
        p_quantity: quantity
    });

    if (error) {
        throw error;
    }

    return data;
};

const getInventory = async ({ storeId, productId }) => {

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

export default {
    reportStock,
    getInventory
};