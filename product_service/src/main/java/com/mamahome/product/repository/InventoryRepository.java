package com.mamahome.product.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.mamahome.product.model.Inventory;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Integer>{

}
