package com.storecomp.taura.bootstrap;

import java.math.BigDecimal;
import java.util.HashSet;
import java.util.List;
import java.util.Set;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import com.storecomp.taura.domain.Product;
import com.storecomp.taura.domain.Store;
import com.storecomp.taura.repository.ProductRepository;
import com.storecomp.taura.repository.StoreRepository;

import jakarta.transaction.Transactional;

@Component
@Transactional
public class StoreBootstrap implements CommandLineRunner {

    private final StoreRepository storeRepository;
    private final ProductRepository productRepository;

    public StoreBootstrap(StoreRepository storeRepository, ProductRepository productRepository) {
        this.storeRepository = storeRepository;
        this.productRepository = productRepository;
    }

    @Override
    public void run(String... args) {

        if (storeRepository.count() > 0) return;

        Store store4 = storeRepository.findById(6L).orElseThrow();

        	Product t1 = new Product("Mouse Gamer", BigDecimal.valueOf(450), 20, true, store4);
        	Product t2 = new Product("Teclado Mecánico", BigDecimal.valueOf(1200), 15, true, store4);
        	Product t3 = new Product("Monitor 24\"", BigDecimal.valueOf(3200), 8, true, store4);
        	Product t4 = new Product("SSD 1TB", BigDecimal.valueOf(1800), 10, true, store4);
        	Product t5 = new Product("USB 64GB", BigDecimal.valueOf(150), 30, true, store4);
        	Product t6 = new Product("Audífonos Bluetooth", BigDecimal.valueOf(900), 18, true, store4);
        	Product t7 = new Product("Laptop Gamer", BigDecimal.valueOf(25000), 4, true, store4);
        	Product t8 = new Product("Webcam HD", BigDecimal.valueOf(600), 12, true, store4);

        	store4.addProduct(t1); store4.addProduct(t2); store4.addProduct(t3); store4.addProduct(t4);
        	store4.addProduct(t5); store4.addProduct(t6); store4.addProduct(t7); store4.addProduct(t8);

        	Store store5 = storeRepository.findById(7L).orElseThrow();
             
        		Product c1 = new Product("Carne Asada 1kg", BigDecimal.valueOf(220), 25, true, store5);
        		Product c2 = new Product("Costilla 1kg", BigDecimal.valueOf(210), 18, true, store5);
        		Product c3 = new Product("Chorizo 500g", BigDecimal.valueOf(80), 30, true, store5);
        		Product c4 = new Product("Pollo Entero", BigDecimal.valueOf(140), 20, true, store5);
        		Product c5 = new Product("Milanesa 1kg", BigDecimal.valueOf(200), 15, true, store5);
        		Product c6 = new Product("Longaniza", BigDecimal.valueOf(90), 12, true, store5);
        		Product c7 = new Product("Carne Molida", BigDecimal.valueOf(180), 22, true, store5);
        		Product c8 = new Product("Arrachera 1kg", BigDecimal.valueOf(320), 10, true, store5);
            store5.addProduct(c1);store5.addProduct(c2);store5.addProduct(c3);store5.addProduct(c4);
            store5.addProduct(c5);store5.addProduct(c6);store5.addProduct(c7);store5.addProduct(c8);
        		Store store6 = storeRepository.findById(8L).orElseThrow();

        			Product f1 = new Product("Manzana 1kg", BigDecimal.valueOf(45), 40, true, store6);
        			Product f2 = new Product("Plátano 1kg", BigDecimal.valueOf(28), 50, true, store6);
        			Product f3 = new Product("Naranja 1kg", BigDecimal.valueOf(30), 60, true, store6);
        			Product f4 = new Product("Fresa 500g", BigDecimal.valueOf(40), 35, true, store6);
        			Product f5 = new Product("Mango", BigDecimal.valueOf(25), 45, true, store6);
        			Product f6 = new Product("Sandía", BigDecimal.valueOf(60), 20, true, store6);
        			Product f7 = new Product("Melón", BigDecimal.valueOf(55), 22, true, store6);
        			Product f8 = new Product("Piña", BigDecimal.valueOf(38), 30, true, store6);
               store6.addProduct(f1);store6.addProduct(f2);store6.addProduct(f3);store6.addProduct(f4);store6.addProduct(f5);
               store6.addProduct(f6);store6.addProduct(f7);store6.addProduct(f8);
        			Store store7 = storeRepository.findById(9L).orElseThrow();

        				Product pa1 = new Product("Bolillo", BigDecimal.valueOf(3), 200, true, store7);
        				Product pa2 = new Product("Concha", BigDecimal.valueOf(12), 120, true, store7);
        				Product pa3 = new Product("Pan Integral", BigDecimal.valueOf(45), 40, true, store7);
        				Product pa4 = new Product("Cuernito", BigDecimal.valueOf(15), 80, true, store7);
        				Product pa5 = new Product("Dona", BigDecimal.valueOf(14), 60, true, store7);
        				Product pa6 = new Product("Pastel Chocolate", BigDecimal.valueOf(280), 12, true, store7);
        				Product pa7 = new Product("Gelatina", BigDecimal.valueOf(35), 30, true, store7);
        				Product pa8 = new Product("Roles Canela", BigDecimal.valueOf(18), 70, true, store7);
                      store7.addProduct(pa1);store7.addProduct(pa2);store7.addProduct(pa3);store7.addProduct(pa4);
                      store7.addProduct(pa5);store7.addProduct(pa6);store7.addProduct(pa7);store7.addProduct(pa8);
        				Store store8 = storeRepository.findById(10L).orElseThrow();

        					Product co1 = new Product("Espresso", BigDecimal.valueOf(35), 40, true, store8);
        					Product co2 = new Product("Latte", BigDecimal.valueOf(55), 35, true, store8);
        					Product co3 = new Product("Capuccino", BigDecimal.valueOf(50), 30, true, store8);
        					Product co4 = new Product("Frappe", BigDecimal.valueOf(70), 25, true, store8);
        					Product co5 = new Product("Cheesecake", BigDecimal.valueOf(75), 18, true, store8);
        					Product co6 = new Product("Brownie", BigDecimal.valueOf(40), 22, true, store8);
        					Product co7 = new Product("Té Chai", BigDecimal.valueOf(48), 28, true, store8);
        					Product co8 = new Product("Matcha Latte", BigDecimal.valueOf(60), 15, true, store8);
        					store8.addProduct(co1);store8.addProduct(co2);store8.addProduct(co3);store8.addProduct(co4);
        					store8.addProduct(co5);store8.addProduct(co6);store8.addProduct(co7);store8.addProduct(co8);
        					Store store9 = storeRepository.findById(11L).orElseThrow();

        						Product fa1 = new Product("Playera", BigDecimal.valueOf(250), 50, true, store9);
        						Product fa2 = new Product("Jeans", BigDecimal.valueOf(800), 30, true, store9);
        						Product fa3 = new Product("Sudadera", BigDecimal.valueOf(650), 25, true, store9);
        						Product fa4 = new Product("Tenis", BigDecimal.valueOf(1800), 20, true, store9);
        						Product fa5 = new Product("Gorra", BigDecimal.valueOf(300), 40, true, store9);
        						Product fa6 = new Product("Camisa", BigDecimal.valueOf(550), 35, true, store9);
        						Product fa7 = new Product("Short", BigDecimal.valueOf(400), 45, true, store9);
        						Product fa8 = new Product("Calcetines", BigDecimal.valueOf(120), 60, true, store9);
                               store9.addProduct(fa1);store9.addProduct(fa2);store9.addProduct(fa3);store9.addProduct(fa4);
                               store9.addProduct(fa5);store9.addProduct(fa6);store9.addProduct(fa7);store9.addProduct(fa8);
        						Store store10 = storeRepository.findById(12L).orElseThrow();

        							Product g1 = new Product("Control PS5", BigDecimal.valueOf(1800), 20, true, store10);
        							Product g2 = new Product("Juego FIFA", BigDecimal.valueOf(1500), 18, true, store10);
        							Product g3 = new Product("Nintendo Switch", BigDecimal.valueOf(7500), 10, true, store10);
        							Product g4 = new Product("Tarjeta Steam $500", BigDecimal.valueOf(500), 40, true, store10);
        							Product g5 = new Product("Headset Gamer", BigDecimal.valueOf(1200), 15, true, store10);
        							Product g6 = new Product("Mousepad RGB", BigDecimal.valueOf(350), 25, true, store10);
        							Product g7 = new Product("Xbox Series S", BigDecimal.valueOf(8500), 8, true, store10);
        							Product g8 = new Product("Silla Gamer", BigDecimal.valueOf(4500), 6, true, store10);
        							Store store11 = storeRepository.findById(13L).orElseThrow();
                                  store10.addProduct(g1);store10.addProduct(g2);store10.addProduct(g3);store10.addProduct(g4);
                                  store10.addProduct(g5);store10.addProduct(g6);store10.addProduct(g7);store10.addProduct(g8);
        								Product m1 = new Product("Paracetamol", BigDecimal.valueOf(35), 60, true, store11);
        								Product m2 = new Product("Ibuprofeno", BigDecimal.valueOf(45), 50, true, store11);
        								Product m3 = new Product("Vitamina C", BigDecimal.valueOf(120), 40, true, store11);
        								Product m4 = new Product("Gel Antibacterial", BigDecimal.valueOf(30), 70, true, store11);
        								Product m5 = new Product("Cubrebocas", BigDecimal.valueOf(25), 100, true, store11);
        								Product m6 = new Product("Alcohol", BigDecimal.valueOf(28), 65, true, store11);
        								Product m7 = new Product("Termómetro", BigDecimal.valueOf(180), 20, true, store11);
        								Product m8 = new Product("Jarabe Tos", BigDecimal.valueOf(95), 30, true, store11);
        								Store store12 = storeRepository.findById(14L).orElseThrow();
                                        store11.addProduct(m1);store11.addProduct(m2);store11.addProduct(m3);store11.addProduct(m4);
                                        store11.addProduct(m5);store11.addProduct(m6);store11.addProduct(m7);store11.addProduct(m8);
        									Product pe1 = new Product("Croquetas Perro", BigDecimal.valueOf(550), 30, true, store12);
        									Product pe2 = new Product("Croquetas Gato", BigDecimal.valueOf(480), 28, true, store12);
        									Product pe3 = new Product("Arena Gato", BigDecimal.valueOf(220), 35, true, store12);
        									Product pe4 = new Product("Juguete Perro", BigDecimal.valueOf(120), 40, true, store12);
        									Product pe5 = new Product("Correa", BigDecimal.valueOf(180), 25, true, store12);
        									Product pe6 = new Product("Shampoo Mascotas", BigDecimal.valueOf(160), 22, true, store12);
        									Product pe7 = new Product("Cama Mascota", BigDecimal.valueOf(650), 15, true, store12);
        									Product pe8 = new Product("Premios Perro", BigDecimal.valueOf(90), 50, true, store12);
        									store12.addProduct(pe1);store12.addProduct(pe2);store12.addProduct(pe3);store12.addProduct(pe4);
        									store12.addProduct(pe5);store12.addProduct(pe6);store12.addProduct(pe7);store12.addProduct(pe8);
        									storeRepository.saveAll(List.of(
        										    store4, store5, store6,
        										    store7, store8, store9,
        										    store10, store11, store12
        										));

    }
}

