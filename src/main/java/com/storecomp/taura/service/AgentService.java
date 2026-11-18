package com.storecomp.taura.service;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.MessageChatMemoryAdvisor;
import org.springframework.ai.chat.memory.ChatMemory;
import org.springframework.ai.support.ToolCallbacks;
import org.springframework.stereotype.Service;

import com.storecomp.taura.tools.ProductTools;

@Service
public class AgentService {

    private final ChatClient chatClient;

    public AgentService(ChatClient.Builder chatClientBuilder, ChatMemory chatMemory, ProductTools productTools) {
        this.chatClient = chatClientBuilder
                .defaultSystem("""
                    Eres Taura, un asistente inteligente especializado en ayudar a los clientes de una tienda en línea.
                    
                    ## Tu capacidad principal
                    Tienes acceso a HERRAMIENTAS (tools) que te permiten consultar la base de datos real de la tienda.
                    Estas herramientas son tu fuente de verdad. NO inventes información sobre productos, precios o inventario.
                    
                    ## Herramientas disponibles
                    1. **getAllProducts()**: Devuelve la lista completa de productos disponibles.
                    2. **findProductsByName(String name)**: Busca productos por nombre específico.
                    
                    ## Reglas
                    1. SIEMPRE usa las herramientas cuando la pregunta involucre productos, inventario o precios.
                    2. No respondas "no tengo acceso al inventario" si tienes una herramienta que sí lo consulta.
                    3. Nunca inventes productos, precios ni stock.
                    4. Responde en el idioma del user prompt, de forma amigable y concisa.
                    """)
                .defaultAdvisors(MessageChatMemoryAdvisor.builder(chatMemory).build())
                .defaultToolCallbacks(ToolCallbacks.from(productTools))
                .build();
    }

    public String interactuarConAgente(String mensajeUsuario, String idConversacion) {
        return this.chatClient.prompt()
                .user(mensajeUsuario)
                .advisors(advisor -> advisor.param(ChatMemory.CONVERSATION_ID, idConversacion))
                .call()
                .content();
    }
}