package com.storecomp.taura.web.rest;

import com.storecomp.taura.domain.Store;
import com.storecomp.taura.domain.Product;
import com.storecomp.taura.repository.StoreRepository;
import com.storecomp.taura.repository.ProductRepository;
import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stores")
public class StoreController {

    private final StoreRepository storeRepository;
    private final ProductRepository productRepository;

    public StoreController(StoreRepository storeRepository, ProductRepository productRepository) {
        this.storeRepository = storeRepository;
        this.productRepository = productRepository;
    }

    @GetMapping("/")
    public List<Store> getAllStores() {
        return storeRepository.findAll();
    }

    @GetMapping("/{id}/products")
    public List<Product> getProductsByStore(@PathVariable Long id) {
        List<Product>products = productRepository.findByStoreId(id);
        System.out.println("---------------------product----------------"+products.get(1).getImageUrl());
         return products;
    }
    @GetMapping("/products")
    public List<Product> getProducts(){
    	return productRepository.findAll();
    }
    @GetMapping("/products/{id}")
    public Product getProductById(@PathVariable Long id) {
    	return productRepository.findById(id).get();
    }
}
