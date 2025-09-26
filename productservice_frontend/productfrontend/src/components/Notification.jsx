import React, { useState } from "react";
import axios from "axios";

const NotificationPage = () => {
  const [vendorId, setVendorId] = useState("");
  const [notifications, setNotifications] = useState([]);
  const [error, setError] = useState("");

  // Fetch notifications by vendor ID
  const fetchNotifications = async () => {
    if (!vendorId) {
      setError("Please provide a vendor ID.");
      setNotifications([]);
      return;
    }

    try {
      setError("");
      const response = await axios.get(
        `http://localhost:8082/notifications/vendor/${vendorId}`
      );
      setNotifications(response.data);
    } catch (err) {
      console.error("Error fetching notifications:", err);
      setError("Failed to fetch notifications. Try again.");
      setNotifications([]);
    }
  };

  // Mark a notification as read
  const markAsRead = async (id) => {
    try {
      await axios.put(`http://localhost:8082/notifications/${id}/read`);
      // Update frontend state
      setNotifications((prev) =>
        prev.map((n) => (n.id === id ? { ...n, read: true } : n))
      );
    } catch (err) {
      console.error("Error marking as read:", err);
      setError("Failed to mark notification as read.");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h2>Notifications</h2>

      <input
        type="number"
        placeholder="Enter Vendor ID"
        value={vendorId}
        onChange={(e) => setVendorId(e.target.value)}
        style={{ padding: "5px", marginRight: "10px" }}
      />
      <button onClick={fetchNotifications} style={{ padding: "5px 10px" }}>
        Fetch Notifications
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {notifications.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {notifications.map((n) => (
            <li
              key={n.id}
              style={{
                padding: "10px",
                marginBottom: "5px",
                border: "1px solid #ccc",
                borderRadius: "5px",
                backgroundColor: n.read ? "#e0ffe0" : "#fff3e0",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span>
                {n.message} - <strong>{n.read ? "Read" : "Unread"}</strong>
              </span>
              {!n.read && (
                <button
                  onClick={() => markAsRead(n.id)}
                  style={{ padding: "5px 10px" }}
                >
                  Mark as Read
                </button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No notifications to display.</p>
      )}
    </div>
  );
};

export default NotificationPage;
