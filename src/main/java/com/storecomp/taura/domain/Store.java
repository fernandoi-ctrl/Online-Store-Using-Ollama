package com.storecomp.taura.domain;

import jakarta.persistence.*;
import java.io.Serializable;
import java.util.HashSet;
import java.util.Set;

import com.fasterxml.jackson.annotation.JsonIgnore;

@Entity
@Table(name = "store")
public class Store implements Serializable {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "name", nullable = false)
    private String name;

    @Column(name = "address")
    private String address;

    @Column(name = "image_url")
    private String imageUrl;
    

	@Column(name = "active")
    private Boolean active = true;

    @OneToMany(mappedBy = "store", cascade = CascadeType.ALL, orphanRemoval = true)
    @JsonIgnore
    private Set<Product> products = new HashSet<>();
    
	public Long getId() {
		return id;
	}
	public String getImageUrl() {
		return imageUrl;
	}
	
	public void setImageUrl(String imageUrl) {
		this.imageUrl = imageUrl;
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

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public Boolean getActive() {
		return active;
	}

	public void setActive(Boolean active) {
		this.active = active;
	}

	public Set<Product> getProducts() {
		return products;
	}
	public void addProduct(Product product) {
		products.add(product);
	}

	public void setProducts(Set<Product> products) {
		this.products = products;
	}
	public Store( String name, String address, String imageUrl, Boolean active, Set<Product> products) {
		this.name = name;
		this.address = address;
		this.imageUrl = imageUrl;
		this.active = active;
		this.products = products;
	}
public Store() {}
   
    
}
