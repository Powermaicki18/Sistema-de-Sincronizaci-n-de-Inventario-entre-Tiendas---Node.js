import { supabase } from "../config/supabase.js";

const apiKeyAuth = async (req, res, next) => {

    const apiKey = req.header("x-api-key");

    if (!apiKey) {
        return res.status(401).json({
            success: false,
            message: "Missing API Key"
        });
    }

    const { data: store, error } = await supabase
        .from("stores")
        .select("id, name")
        .eq("api_key", apiKey)
        .single();

    if (error || !store) {

        return res.status(401).json({
            success: false,
            message: "Invalid API Key"
        });
    }

    req.auth = {
        storeId: store.id,
        storeName: store.name
    };

    next();
};

export default apiKeyAuth;