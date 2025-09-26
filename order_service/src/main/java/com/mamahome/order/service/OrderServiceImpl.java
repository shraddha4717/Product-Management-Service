package com.mamahome.order.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mamahome.order.model.Order;
import com.mamahome.order.repository.OrderRepository;

import java.util.List;

@Service
public class OrderServiceImpl implements OrderService {

    @Autowired
    private OrderRepository repository;

    @Override
    public Order placeOrder(Order order) {
        // TODO: Call Product Service API to check stock & reduce quantity
        // For now, just save order
        return repository.save(order);
    }

    @Override
    public List<Order> getAllOrders() {
        return repository.findAll();
    }

    @Override
    public Order getOrderById(Long id) {
        return repository.findById(id).orElse(null);
    }

    @Override
    public void cancelOrder(Long id) {
        repository.deleteById(id);
    }
}
