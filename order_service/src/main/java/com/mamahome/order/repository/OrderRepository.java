package com.mamahome.order.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mamahome.order.model.Order;

@Repository
public interface OrderRepository extends JpaRepository<Order, Long> {
    // Optional: findByVendorId, findByStatus etc.
}
