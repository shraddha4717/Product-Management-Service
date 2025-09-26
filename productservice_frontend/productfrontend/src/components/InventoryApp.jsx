import React, { useEffect, useState } from "react";
import axios from "axios";

const API_BASE = "http://localhost:8080/inventory"; // backend URL

const InventoryApp = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    vendorId: "",
    quantity: "",
    reserved: "",
  });

  const [editItem, setEditItem] = useState(null);

  // Fetch all products
  const fetchInventory = async () => {
    try {
      const response = await axios.get(API_BASE);
      setInventory(response.data || []);
    } catch (err) {
      console.error("Error fetching inventory:", err);
      setError("Failed to fetch inventory");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add new product
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(API_BASE, formData);
      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        vendorId: "",
        quantity: "",
        reserved: "",
      });
      fetchInventory();
    } catch (err) {
      console.error("Error adding product:", err);
      alert("Failed to add product");
    }
  };

  // Edit product
  const handleEdit = (item) => {
    setEditItem(item);
    setFormData({
      name: item.name || "",
      description: item.description || "",
      price: item.price || "",
      category: item.category || "",
      vendorId: item.vendorId || "",
      quantity: item.quantity || "",
      reserved: item.reserved || "",
    });
  };

  // Cancel edit
  const handleCancel = () => {
    setEditItem(null);
    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      vendorId: "",
      quantity: "",
      reserved: "",
    });
  };

  // Update product
  const handleUpdate = async () => {
    try {
      await axios.put(`${API_BASE}/${editItem.id}`, formData);
      alert("Product updated successfully!");
      handleCancel();
      fetchInventory();
    } catch (err) {
      console.error("Error updating product:", err);
      alert("Failed to update product");
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await axios.delete(`${API_BASE}/${id}`);
      fetchInventory();
    } catch (err) {
      console.error("Error deleting product:", err);
      alert("Failed to delete product");
    }
  };

  if (loading) return <p>Loading inventory...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>📦 Product Inventory</h2>

      {/* Add / Edit Form */}
      <form onSubmit={editItem ? handleUpdate : handleAdd} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="category"
          placeholder="Category"
          value={formData.category}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="vendorId"
          placeholder="Vendor ID"
          value={formData.vendorId}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={formData.quantity}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="reserved"
          placeholder="Reserved"
          value={formData.reserved}
          onChange={handleChange}
        />
        <button type="submit">{editItem ? "Update" : "Add"} Product</button>
        {editItem && <button type="button" onClick={handleCancel} style={{ marginLeft: "10px" }}>Cancel</button>}
      </form>

      {/* Product Table */}
      <table border="1" cellPadding="8" style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Price</th>
            <th>Category</th>
            <th>Vendor ID</th>
            <th>Quantity</th>
            <th>Reserved</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {inventory.length > 0 ? (
            inventory.map((item) => (
              <tr key={item.id}>
                <td>{item.id}</td>
                <td>{item.name}</td>
                <td>{item.description}</td>
                <td>{item.price}</td>
                <td>{item.category}</td>
                <td>{item.vendorId}</td>
                <td>{item.quantity}</td>
                <td>{item.reserved}</td>
                <td>
                  <button onClick={() => handleEdit(item)}>✏ Edit</button>
                  <button onClick={() => handleDelete(item.id)} style={{ marginLeft: "5px" }}>🗑 Delete</button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No products found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default InventoryApp;
