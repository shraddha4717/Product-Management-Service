package com.mamahome.product.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Entity
@NoArgsConstructor
@AllArgsConstructor
public class Inventory 
{
	@Id
	@GeneratedValue(strategy=GenerationType.IDENTITY)
  
	private Long id;
    private String name;
    private String description;
    private Double price;
    private String category;

    private Long vendorId;
    private Integer quantity;
    private Integer reserved = 0;
}