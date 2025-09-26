package com.mamahome.order.service;

import com.mamahome.order.model.Order;
import java.util.List;

public interface OrderService {
    Order placeOrder(Order order);
    List<Order> getAllOrders();
    Order getOrderById(Long id);
    void cancelOrder(Long id);
}
