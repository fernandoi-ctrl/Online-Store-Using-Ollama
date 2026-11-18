package com.storecomp.taura.domain;


import jakarta.persistence.*;
import java.io.Serializable;
import java.math.BigDecimal;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;

@Entity
@Table(name = "product")
public class Product implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "price", precision = 21, scale = 2, nullable = false)
    private BigDecimal price;

    @Column(name = "stock")
    private Integer stock;
    @Column(name = "image_url")
    private String imageUrl;
    @Column(name = "active")
    private Boolean active = true;

    @ManyToOne(optional = false)
    @JoinColumn(name = "store_id", nullable = false)
    @JsonIgnoreProperties("products")
    private Store store;
	public String getImageUrl() {
		return imageUrl;
	}

	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
	}

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public BigDecimal getPrice() {
		return price;
	}

	public void setPrice(BigDecimal price) {
		this.price = price;
	}

	public Integer getStock() {
		return stock;
	}

	public void setStock(Integer stock) {
		this.stock = stock;
	}

	public Boolean getActive() {
		return active;
	}

	public void setActive(Boolean active) {
		this.active = active;
	}

	public Store getStore() {
		return store;
	}

	public void setStore(Store store) {
		this.store = store;
	}
	public Product() {}

	public Product(String name, BigDecimal price, Integer stock, Boolean active, Store store) {
		this.name = name;
		this.price = price;
		this.stock = stock;
		this.active = active;
		this.store = store;
	}

	@Override
	public String toString() {
		return "Product [id=" + id + ", name=" + name + ", price=" + price + ", stock=" + stock + ", active=" + active
				+ ", store=" + store + "]";
	}

    
    
}
