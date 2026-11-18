package com.storecomp.taura.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.storecomp.taura.domain.Store;

public interface StoreRepository extends JpaRepository<Store,Long>{
}
