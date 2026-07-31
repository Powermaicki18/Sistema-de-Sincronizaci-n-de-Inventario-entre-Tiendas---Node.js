import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:3000/api"
});

//Obtener inventario
export const getInventory = (storeId = "", productId = "") => {

    return api.get("/inventory", {
        params: {
            storeId,
            productId
        }
    });
};

//Obtener tiendas
export const getStores = () => {
    return api.get("/stores");
};

//Obtener productos
export const getProducts = () => {
    return api.get("/products");
};

export default api;