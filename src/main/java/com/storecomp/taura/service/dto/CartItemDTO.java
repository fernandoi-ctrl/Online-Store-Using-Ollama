package com.storecomp.taura.service.dto;

import java.util.Objects;

import com.storecomp.taura.domain.Product;

public class CartItemDTO {
    private Long productId;
    private Long quantity;
	
	public Long getQuantity() {
		return quantity;
	}
	public void setQuantity(Long quantity) {
		this.quantity = quantity;
	}
	public CartItemDTO(Long productId, Long quantity) {
		this.productId = productId;
		this.quantity = quantity;
	}
	public Long getProductId() {
		return productId;
	}
	@Override
	public String toString() {
		return "CartItemDTO [product=" + productId + ", quantity=" + quantity + "]";
	}
	@Override
	public int hashCode() {
		return Objects.hash(productId, quantity);
	}
	@Override
	public boolean equals(Object obj) {
		if (this == obj)
			return true;
		if (obj == null)
			return false;
		if (getClass() != obj.getClass())
			return false;
		CartItemDTO other = (CartItemDTO) obj;
		return Objects.equals(productId, other.productId) && Objects.equals(quantity, other.quantity);
	}
    
}
