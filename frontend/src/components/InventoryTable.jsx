import "../styles/table.css";

function InventoryTable({ inventory }) {

    return (
        <table className="inventory-table">
            <thead>
            <tr>
                <th>Store</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Status</th>
            </tr>
            </thead>
            <tbody>
            {
                inventory.map((item, index) => (
                    <tr
                        key={index}
                        className={item.lowStock ? "low-stock" : ""}
                    >
                        <td>{item.storeName}</td>
                        <td>{item.productName}</td>
                        <td>{item.quantity}</td>
                        <td>
                            {
                                item.lowStock
                                    ? "⚠️ Low Stock"
                                    : "✅ OK"
                            }
                        </td>
                    </tr>
                ))
            }
            </tbody>
        </table>
    );
}

export default InventoryTable;