package com.storecomp.taura.tools;

import com.storecomp.taura.domain.Product;
import com.storecomp.taura.repository.ProductRepository;
import com.storecomp.taura.service.dto.ProductDTO;
import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class ProductTools {

    private final ProductRepository productRepo;

    public ProductTools(ProductRepository productRepo) {
        this.productRepo = productRepo;
    }

    private ProductDTO mapToDTO(Product product) {
        return new ProductDTO(
            product.getId(),
            product.getName(),
            product.getPrice(),
            product.getStock(),
            product.getStore() != null ? product.getStore().getName() : "Tienda Desconocida"
        );
    }

    @Tool(description = """
        Busca productos por coincidencia parcial. Úsalo SIEMPRE primero.
        Si el usuario busca en plural (ej. "laptops"), busca en singular (ej. "laptop").
        """)
    public List<ProductDTO> searchProducts(String query) {
        String searchTerm = query.trim().toLowerCase();
        
        // 1. Intentar buscar tal cual lo escribió el usuario
        List<Product> results = productRepo.findByNameContainingIgnoreCase(searchTerm);
        
        // 2. Si no hay resultados y termina en 's' (plural), intentar en singular
        if (results.isEmpty() && searchTerm.endsWith("s")) {
            String singular = searchTerm.substring(0, searchTerm.length() - 1);
            results = productRepo.findByNameContainingIgnoreCase(singular);
        }
        
        // 3. Si aún no hay resultados, intentar buscar solo con la primera palabra (ej. "laptop gamer" -> "laptop")
        if (results.isEmpty() && searchTerm.contains(" ")) {
            String firstWord = searchTerm.split(" ")[0];
            results = productRepo.findByNameContainingIgnoreCase(firstWord);
        }

        return results.stream()
                .limit(10)
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }

    @Tool(description = "Obtiene el catálogo completo de productos (hasta 100). Úsalo SOLO como último recurso si searchProducts no encuentra nada.")
    public List<ProductDTO> getAllProducts() {
        return productRepo.findAll()
                .stream()
                .limit(100)
                .map(this::mapToDTO)
                .collect(Collectors.toList());
    }
}