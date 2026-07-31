import supabase from "../config/supabase.js"; //acceso a supabase

const apiKeyAuth = async (req, res, next) => {

    try {

        const apiKey = req.header("x-api-key"); //leer headers

        if (!apiKey) { //validar existencia
            return res.status(401).json({
                success: false,
                message: "Missing API Key"
            });
        }

        const { data: store, error } = await supabase //buscar la tienda
            .from("stores")
            .select("id, name")
            .eq("api_key", apiKey)
            .single(); //esperar un resultado puntual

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

        console.log(
            `Store authenticated: ${store.name} (${store.id})`
        );

        next();

    } catch (err) {
        console.error("Authentication error:", err);
        return res.status(500).json({
            success: false,
            message: "Authentication error"
        });

    }

};

export default apiKeyAuth;