import { useEffect, useState } from "react";
import api from "../api/api";

function Dashboard() {

    const [inventory, setInventory] = useState([]); //guarda el inventario que viene de Node

    const [loading, setLoading] = useState(true); //Mientras espera la respuesta del servidor.

    useEffect(() => { //se ejecuta una sola vez cuando la página carga.

        const fetchInventory = async () => {

            try {

                const response = await api.get("/inventory"); //petición al backend

                console.log(response.data); //permitire inspeccionar la respuesta antes de construir la tabla

                setInventory(response.data.data);

            } catch (error) {

                console.error(error);

            } finally {

                setLoading(false);

            }

        };

        fetchInventory();

    }, []);

    return (

        <div>

            <h1>Inventory Sync System</h1>

            {

                loading ?

                    <p>Loading...</p>

                    :

                    <pre>

                    {JSON.stringify(inventory, null, 2)}

                </pre>

            }

        </div>

    );

}

export default Dashboard;