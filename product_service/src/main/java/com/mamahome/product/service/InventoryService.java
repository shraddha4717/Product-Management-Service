package com.mamahome.product.service;

import java.util.List;

import com.mamahome.product.model.Inventory;

public interface InventoryService {

	Inventory addstock(Inventory inventory);

	List<Inventory> getAllStock();

	void deletestock(int id);

	Inventory updateStock(Inventory inventory, int id);


}
