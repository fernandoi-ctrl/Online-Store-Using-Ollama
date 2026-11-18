package com.storecomp.taura.service;

import java.util.List;

import com.storecomp.taura.domain.Order;
import com.storecomp.taura.service.dto.CartItemDTO;

public interface OrderService {
      Order createOrder(List<CartItemDTO> order);
}
