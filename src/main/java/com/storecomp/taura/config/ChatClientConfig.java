package com.storecomp.taura.config;

import java.nio.charset.Charset;
import java.util.List;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Description;
import org.springframework.core.io.Resource;
import com.storecomp.taura.advisors.ContextAdvisor;
import com.storecomp.taura.domain.Product;
import com.storecomp.taura.repository.ProductRepository;
import com.storecomp.taura.tools.ProductTools;

import org.springframework.ai.chat.memory.ChatMemory;
import org.springframework.ai.chat.memory.ChatMemoryRepository;
import org.springframework.ai.chat.memory.InMemoryChatMemoryRepository;
import org.springframework.ai.chat.memory.MessageWindowChatMemory;
@Configuration
public class ChatClientConfig {
//    private final ProductRepository productRepo;
//
//    public ChatClientConfig(ProductRepository pr) {
//        this.productRepo = pr;
//    }

    @Bean
    public ChatClient chatClient(ChatModel model,ProductTools productTools) {
    	return ChatClient.builder(model)
    	        .defaultAdvisors(new ContextAdvisor())
    	        .defaultTools(productTools)
    	        .build();
    }
    @Bean
    public ChatMemoryRepository chatMemoryRepository() {
        return new InMemoryChatMemoryRepository();
    }

    // 2. Estrategia que lee del repositorio y limita el tamaño del contexto
    @Bean
    public ChatMemory chatMemory(ChatMemoryRepository chatMemoryRepository) {
        return MessageWindowChatMemory.builder()
                .chatMemoryRepository(chatMemoryRepository)
                .maxMessages(20) // Guarda solo los últimos 20 mensajes de la conversación
                .build();
    }
//    @Bean
//    @Description("Obtiene los productos desde la base de datos") // Crítico: el LLM lee esto para saber cuándo usar la herramienta
//    public List<Product> productsTool() {
//        return this.productRepo.findAll();
//    }
//    @Bean
//    @Description("Obtiene los productos desde la base de datos por nombre") // Crítico: el LLM lee esto para saber cuándo usar la herramienta
//    public List<Product> findProductsByNameTool(String name) {
//        return this.productRepo.findAllByName(name);
//    }
}
