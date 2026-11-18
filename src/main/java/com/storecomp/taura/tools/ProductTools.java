package com.storecomp.taura.tools;

import com.storecomp.taura.domain.Product;
import com.storecomp.taura.repository.ProductRepository;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;
import java.util.List;

@Component
public class ProductTools {

    private final ProductRepository productRepo;

    public ProductTools(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }

    @Tool(description = "Obtiene todos los productos desde la base de datos")
    public List<Product> getAllProducts() {
        return productRepo.findAll();
    }

    @Tool(description = "Obtiene los productos desde la base de datos por nombre")
    public List<Product> findProductsByName(String name) {
        return productRepo.findAllByName(name);
    }
}