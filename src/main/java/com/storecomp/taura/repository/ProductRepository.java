package com.storecomp.taura.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.storecomp.taura.domain.Product;
import com.storecomp.taura.domain.Store;

public interface ProductRepository extends JpaRepository<Product,Long> {
      List<Product> findByStoreId(Long id);
      List<Product> findAllByName(String productName);
}
