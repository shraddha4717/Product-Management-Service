package com.mamahome.product.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.mamahome.product.model.Inventory;
import com.mamahome.product.service.InventoryService;

@RestController
@CrossOrigin("*")
public class InventoryController 
{
	@Autowired
	InventoryService service;
	
	@PostMapping("/inventory")
	public ResponseEntity<Inventory> addStock(@RequestBody Inventory inventory) 
	{
		Inventory inventor= service.addstock(inventory);
		return new ResponseEntity<Inventory>(inventor,HttpStatus.CREATED);
	}
	@GetMapping("/inventory")
	public ResponseEntity<List<Inventory>> getAllStock() 
	{
		List<Inventory> allstock = service.getAllStock();
		return new ResponseEntity<List<Inventory>>(allstock,HttpStatus.OK);
	}
	
	@DeleteMapping("inventory/{id}")
	public ResponseEntity<String> deleteStock(@PathVariable int id) 
	{
		service.deletestock(id);
		return new ResponseEntity<String>("Stock Deleted...",HttpStatus.OK);
		
	}
	
	@PutMapping("inventory/{id}")
	public ResponseEntity<Inventory> updateStock(@RequestBody Inventory inventory, @PathVariable int id) 
	{
		Inventory invento= service.updateStock(inventory,id);
		return new ResponseEntity<Inventory>(invento,HttpStatus.OK);
		
	}
	

}
