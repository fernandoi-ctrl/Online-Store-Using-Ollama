package com.storecomp.taura.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.storecomp.taura.domain.Product;
import com.storecomp.taura.domain.Store;

public interface ProductRepository extends JpaRepository<Product,Long> {
      List<Product> findByStoreId(Long id); // exactos (los que ya tenías)
      List<Product> findAllByName(String name);

      // coincidencia parcial en nombre O descripción
      // Búsqueda parcial: "jarabe" encontrará "Jarabe para la tos", "JARABE", etc.
      List<Product> findByNameContainingIgnoreCase(String name);
}
