package com.mamahome.order.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import com.mamahome.order.model.Order;
import com.mamahome.order.service.OrderService;

import java.util.List;

@RestController
@CrossOrigin("*")
public class OrderController {

    @Autowired
    private OrderService service;

    // ✅ Place a new order
    @PostMapping("/order")
    public Order placeOrder(@RequestBody Order order) {
        return service.placeOrder(order);
    }

    // ✅ Get all orders
    @GetMapping("/order")
    public List<Order> getAllOrders() {
        return service.getAllOrders();
    }

    // ✅ Get order by ID
    @GetMapping("order/{id}")
    public Order getOrder(@PathVariable Long id) {
        return service.getOrderById(id);
    }

    // ✅ Cancel order
    @DeleteMapping("order/{id}")
    public String cancelOrder(@PathVariable Long id) {
        service.cancelOrder(id);
        return "Order cancelled successfully";
    }

    // Optional: Update order status (e.g., COMPLETED, CANCELLED)
    @PutMapping("order/{id}/status")
    public Order updateOrderStatus(@PathVariable Long id, @RequestParam String status) {
        Order order = service.getOrderById(id);
        if (order != null) {
            order.setStatus(status.toUpperCase());
            return service.placeOrder(order); // save updated order
        }
        return null;
    }
}
