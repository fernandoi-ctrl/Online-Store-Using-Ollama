package com.storecomp.taura.web.rest;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.storecomp.taura.domain.Order;
import com.storecomp.taura.repository.OrderRepository;
import com.storecomp.taura.security.SecurityUtils;
import com.storecomp.taura.service.OrderService;
import com.storecomp.taura.service.dto.CartItemDTO;

@RestController
@RequestMapping("/api/orders")
public class OrderResource {

    private final OrderService orderService;
    private final OrderRepository orderRepository;

    public OrderResource(OrderService orderService,OrderRepository or) {
        this.orderService = orderService;
        this.orderRepository=or;
    }

    @PostMapping("/checkout")
    public ResponseEntity<Order> checkout(@RequestBody List<CartItemDTO> items) {
        Order order = orderService.createOrder(items);
        return ResponseEntity.ok(order);
    }
    @GetMapping
    @PreAuthorize("hasRole('ADMIN') or hasRole('USER')")
    public ResponseEntity<List<Order>> getOrders() {

        if (SecurityUtils.hasCurrentUserThisAuthority("ROLE_ADMIN")) {
            return ResponseEntity.ok(orderRepository.findAllWithItems());
        }

        String login = SecurityUtils.getCurrentUserLogin()
            .orElseThrow(() -> new RuntimeException("User not logged"));

        return ResponseEntity.ok(orderRepository.findAllByUser_Login(login));
    }
}