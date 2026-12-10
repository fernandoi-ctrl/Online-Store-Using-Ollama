package com.storecomp.taura.service.dto;

import java.math.BigDecimal;

public record ProductDTO(
	    Long id,
	    String name,
	    BigDecimal price,
	    Integer stock,
	    String storeName
	) {}