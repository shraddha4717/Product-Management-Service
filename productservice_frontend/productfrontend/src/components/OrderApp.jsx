import React, { useEffect, useState } from "react";
import axios from "axios";

const PRODUCT_API = "http://localhost:8080/inventory"; // Product Service
const ORDER_API = "http://localhost:8081/order";     // Order Service

const OrderApp = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [selectedProductId, setSelectedProductId] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch products and orders
  const fetchProducts = async () => {
    try {
      const res = await axios.get(PRODUCT_API);
      setProducts(res.data || []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setError("Failed to fetch products");
    }
  };

  const fetchOrders = async () => {
    try {
      const res = await axios.get(ORDER_API);
      setOrders(res.data || []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setError("Failed to fetch orders");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  // Place order
  const handlePlaceOrder = async () => {
    if (!selectedProductId || quantity <= 0) {
      alert("Select product and enter a valid quantity!");
      return;
    }

    const product = products.find(p => p.id === parseInt(selectedProductId));
    if (!product) {
      alert("Product not found!");
      return;
    }

    if (quantity > product.quantity - product.reserved) {
      alert("Not enough stock available!");
      return;
    }

    const orderData = {
      productId: product.id,
      vendorId: product.vendorId,
      quantityOrdered: parseInt(quantity),
      totalPrice: product.price * quantity
    };

    try {
      await axios.post(ORDER_API, orderData);
      alert("Order placed successfully!");
      setQuantity(1);
      setSelectedProductId("");
      fetchOrders();
      fetchProducts(); // optional: refresh products
    } catch (err) {
      console.error("Error placing order:", err);
      alert("Failed to place order");
    }
  };

  // Cancel order
  const handleCancelOrder = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this order?")) return;

    try {
      await axios.delete(`${ORDER_API}/${id}`);
      alert("Order cancelled!");
      fetchOrders();
    } catch (err) {
      console.error("Error cancelling order:", err);
      alert("Failed to cancel order");
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Place an Order</h2>

      {/* Order Form */}
      <div style={{ marginBottom: "20px" }}>
        <select
          value={selectedProductId}
          onChange={(e) => setSelectedProductId(e.target.value)}
        >
          <option value="">Select Product</option>
          {products.map(p => (
            <option key={p.id} value={p.id}>
              {p.name} (Available: {p.quantity - p.reserved})
            </option>
          ))}
        </select>

        <input
          type="number"
          min="1"
          value={quantity}
          onChange={(e) => setQuantity(e.target.value)}
          style={{ marginLeft: "10px" }}
        />
        <button onClick={handlePlaceOrder} style={{ marginLeft: "10px" }}>
          Place Order
        </button>
      </div>

      {/* Orders Table */}
      <h3>📋 My Orders</h3>
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Product ID</th>
            <th>Vendor ID</th>
            <th>Quantity</th>
            <th>Total Price</th>
            <th>Status</th>
            <th>Order Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length > 0 ? (
            orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.productId}</td>
                <td>{o.vendorId}</td>
                <td>{o.quantityOrdered}</td>
                <td>{o.totalPrice}</td>
                <td>{o.status}</td>
                <td>{new Date(o.orderDate).toLocaleString()}</td>
                <td>
                  {o.status === "PENDING" && (
                    <button onClick={() => handleCancelOrder(o.id)}>Cancel</button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No orders found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default OrderApp;
