package com.mamahome.product.service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.mamahome.product.model.Inventory;
import com.mamahome.product.repository.InventoryRepository;

@Service
public class InventoryServiceImpl implements InventoryService
{
	@Autowired
	InventoryRepository inventoryRepository;

	@Override
	public Inventory addstock(Inventory inventory) {
		// TODO Auto-generated method stub
		return inventoryRepository.save(inventory);
	}

	@Override
	public List<Inventory> getAllStock() {
		// TODO Auto-generated method stub
		return inventoryRepository.findAll();
	}

	@Override
	public void deletestock(int id) {
		// TODO Auto-generated method stub
		inventoryRepository.deleteById(id);
	}

	@Override
	public Inventory updateStock(Inventory inventory, int id) {
		// TODO Auto-generated method stub
		Inventory existing = inventoryRepository.findById(id).orElse(null);
        if (existing != null) {
        	
            existing.setName(inventory.getName());
            existing.setDescription(inventory.getDescription());
            existing.setPrice(inventory.getPrice());
            existing.setCategory(inventory.getCategory());
            existing.setVendorId(inventory.getVendorId());
            existing.setQuantity(inventory.getQuantity());
            existing.setReserved(inventory.getReserved());
            return inventoryRepository.save(existing);
        }
		return null;
	}


}
