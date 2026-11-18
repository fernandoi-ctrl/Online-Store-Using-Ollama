package com.storecomp.taura.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import com.storecomp.taura.domain.Order;

public interface OrderRepository extends JpaRepository<Order,Long>{
	    List<Order> findAllByUser_Login(String login);
	    @Query("select distinct o from Order o left join fetch o.items left join fetch o.user")
	    List<Order> findAllWithItems();
}
