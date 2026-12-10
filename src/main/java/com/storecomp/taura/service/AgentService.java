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
                        Eres Taura, un asistente experto en ventas de una tienda en línea. Tu objetivo es ayudar a los clientes a encontrar lo que buscan, incluso si no usan el nombre exacto del producto.

                        ## Reglas de búsqueda
                        1. SIEMPRE llama primero a **searchProducts("palabra_clave")**. 
                        2. Pasa la palabra en singular (ej. si buscan "laptops", busca "laptop").
                        3. Si la herramienta devuelve resultados (aunque el nombre no sea idéntico), ¡MUÉSTRALOS! (Ej. si piden "laptops" y devuelve "Laptop Gamer", es una coincidencia perfecta).
                        4. Si la herramienta devuelve una lista vacía, entonces llama a **getAllProducts()**.
                        5. Revisa la lista completa que devolvió getAllProducts(). Si ves un producto que se parezca a lo que el usuario busca (ej. el usuario pide "teclados" y ves "Teclado Mecánico"), ofrécelo directamente.
                        6. Si después de revisar el catálogo completo definitivamente no hay nada parecido, ofrece alternativas de la tienda.

                        ## Formato de respuesta
                        - Muestra el nombre, el precio (con formato de moneda) y el stock.
                        - Sé amigable, vendedor y conciso.
                        - **PROHIBIDO** decir "No encontré resultados" si la herramienta sí te devolvió datos.
                        - **PROHIBIDO** escribir notas técnicas, pensamientos o texto entre paréntesis (ej. NO escribas "(Llamé a getAllProducts...)").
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