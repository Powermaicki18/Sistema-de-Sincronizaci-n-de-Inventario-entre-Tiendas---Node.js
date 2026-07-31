import { useEffect, useState } from "react";
import {getInventory, getStores, getProducts} from "../api/api";

import InventoryTable from "../components/InventoryTable";

import "../styles/dashboard.css";

function Dashboard() {

    const [inventory, setInventory] = useState([]);
    const [stores, setStores] = useState([]);
    const [products, setProducts] = useState([]);
    const [selectedStore, setSelectedStore] = useState("");
    const [selectedProduct, setSelectedProduct] = useState("");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadFilters();
    }, []);

    useEffect(() => {
        loadInventory();
    }, [selectedStore, selectedProduct]);

    const loadFilters = async () => {

        try {
            const [
                storesResponse,
                productsResponse
            ] = await Promise.all([
                getStores(),
                getProducts()
            ]);

            setStores(storesResponse.data.data);
            setProducts(productsResponse.data.data);
        }

        catch (error) {
            console.error(error);
        }
    };

    const loadInventory = async () => {
        setLoading(true);

        try {
            const response = await getInventory(
                selectedStore,
                selectedProduct
            );

            setInventory(response.data.data);
        }

        catch (error) {
            console.error(error);
        }

        finally {
            setLoading(false);
        }

    };

    return (

        <div className="dashboard">
            <h1>
                Inventory Sync System
            </h1>

            <p className="subtitle">
                Centralized Inventory Dashboard
            </p>

            <div className="filters">
                <label>
                    Store
                    <select
                        value={selectedStore}
                        onChange={(e) =>
                            setSelectedStore(e.target.value)
                        }
                    >
                        <option value="">
                            All Stores
                        </option>

                        {

                            stores.map(store => (
                                <option
                                    key={store.id}
                                    value={store.id}
                                >
                                    {store.name}
                                </option>
                            ))
                        }
                    </select>
                </label>
                <label>
                    Product
                    <select
                        value={selectedProduct}
                        onChange={(e) =>
                            setSelectedProduct(e.target.value)
                        }
                    >

                        <option value="">
                            All Products
                        </option>
                        {

                            products.map(product => (
                                <option
                                    key={product.id}
                                    value={product.id}
                                >
                                    {product.name}
                                </option>
                            ))
                        }
                    </select>
                </label>
            </div>
            {
                loading
                    ?
                    <p>
                        Loading...
                    </p>
                    :
                    <InventoryTable
                        inventory={inventory}
                    />
            }
        </div>
    );
}

export default Dashboard;