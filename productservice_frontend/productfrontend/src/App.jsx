import React from "react";
import InventoryApp from "./components/InventoryApp";
import OrderApp from "./components/OrderApp";
import NotificationPage from "./components/Notification";

function App() {
  return (
    <div>
      <h1>MamaHome Inventory</h1>
      <InventoryApp />
      <OrderApp></OrderApp>
      <NotificationPage></NotificationPage>
    </div>
  );
}

export default App;
