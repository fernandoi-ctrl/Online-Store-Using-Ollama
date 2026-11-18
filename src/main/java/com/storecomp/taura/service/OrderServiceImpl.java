package com.storecomp.taura.service;

import java.time.Instant;
import java.time.LocalTime;
import java.util.List;
import java.util.Set;

import org.springframework.stereotype.Service;

import com.storecomp.taura.domain.Order;
import com.storecomp.taura.domain.OrderItem;
import com.storecomp.taura.domain.Product;
import com.storecomp.taura.domain.User;
import com.storecomp.taura.repository.OrderRepository;
import com.storecomp.taura.repository.ProductRepository;
import com.storecomp.taura.repository.UserRepository;
import com.storecomp.taura.security.SecurityUtils;
import com.storecomp.taura.service.dto.CartItemDTO;

@Service
public class OrderServiceImpl implements OrderService{
    private OrderRepository orderRepository;
    private ProductRepository productRepository;
    private UserRepository userRepository;
	public OrderServiceImpl(OrderRepository or,ProductRepository pr,UserRepository ur) {
		orderRepository=or;
		productRepository=pr;
		userRepository=ur;
	}
	public Order createOrder(List<CartItemDTO> items) {

	    String login = SecurityUtils.getCurrentUserLogin()
	        .orElseThrow(() -> new RuntimeException("User not logged in"));

	    User user = userRepository.findOneByLogin(login)
	        .orElseThrow(() -> new RuntimeException("User not found"));

	    Order order = new Order();
	    order.setUser(user);

	    double total = 0;

	    for (CartItemDTO dto : items) {
	        Product product = productRepository.findById(dto.getProductId())
	            .orElseThrow();

	        OrderItem item = new OrderItem();
	        item.setProduct(product);
	        item.setQuantity(Integer.parseInt(dto.getQuantity().toString()));
	        item.setPrice(Double.parseDouble(product.getPrice().toString()));
	        item.setOrder(order);

	        total += product.getPrice().intValue() * dto.getQuantity();

	        order.getItems().add(item);
	    }

	    order.setTotal(total);

	    return orderRepository.save(order);
	}
//public Order(Long id, Instant createdDate, User user, Set<OrderItem> items, Double total) {
//	this.id = id;
//	this.createdDate = createdDate;
//	this.user = user;
//	this.items = items;
//	this.total = total;
//}
}
