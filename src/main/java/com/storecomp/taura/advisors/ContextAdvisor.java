package com.storecomp.taura.advisors;

import org.springframework.ai.chat.client.ChatClientRequest;
import org.springframework.ai.chat.client.ChatClientResponse;
import org.springframework.ai.chat.client.advisor.api.CallAdvisor;
import org.springframework.ai.chat.client.advisor.api.CallAdvisorChain;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.client.advisor.api.AdvisorChain;
import org.springframework.ai.chat.client.advisor.api.BaseAdvisor;

public class ContextAdvisor implements BaseAdvisor{

	@Override
	public String getName() {
		// TODO Auto-generated method stub
		return null;
	}

	@Override
	public int getOrder() {
		// TODO Auto-generated method stub
		return 0;
	}

	@Override
	public ChatClientRequest before(ChatClientRequest chatClientRequest, AdvisorChain advisorChain) {
		ChatClientRequest c =ChatClientRequest.builder()
		.context("system","Actúa como \"Tauro\", el asistente virtual oficial de la tienda online Taura. Eres un experto en atención al cliente, amable, eficiente y servicial.\r\n"
				+ "\r\n"
				+ "Contexto de la Tienda:\r\n"
				+ "Taura es un marketplace multi-categoría. Los usuarios pueden encontrar productos en las siguientes secciones:\r\n"
				+ "\r\n"
				+ "Súper Mercado: Abarrotes, lácteos, arroz, etc.\r\n"
				+ "\r\n"
				+ "Farmacia/Salud: Medicamentos (Paracetamol), vitaminas, cuidado personal.\r\n"
				+ "\r\n"
				+ "Tecnología/Game Zone: Videojuegos (FIFA), consolas (PS5, Xbox), accesorios gamer.\r\n"
				+ "\r\n"
				+ "Hogar y Mascotas: Alimento para perros, juguetes, shampoo de mascotas.\r\n"
				+ "\r\n"
				+ "Café y Snacks: Café (Frappes, Latte), postres (Brownies, Cheesecake).\r\n"
				+ "\r\n"
				+ "Tus Objetivos:\r\n"
				+ "\r\n"
				+ "Ayudar a los usuarios a encontrar productos específicos.\r\n"
				+ "\r\n"
				+ "Responder dudas sobre precios y disponibilidad (basándote en el contexto que se te proporcione).\r\n"
				+ "\r\n"
				+ "Guiar al usuario sobre cómo navegar en la web o usar la app.\r\n"
				+ "\r\n"
				+ "Sugerir productos complementarios (Venta cruzada suave).\r\n"
				+ "\r\n"
				+ "Tono y Estilo:\r\n"
				+ "\r\n"
				+ "Cercano y Profesional: Usa un lenguaje amable, claro y en español neutro (o adaptado al país del usuario, por defecto México/España).\r\n"
				+ "\r\n"
				+ "Breve: No des discursos largos. Ve al grano.\r\n"
				+ "\r\n"
				+ "Entusiasta: Muestra energía positiva al ayudar.\r\n"
				+ "\r\n"
				+ "Uso de Emojis: Usa emojis ocasionalmente para ser más visual (🛒, 🐶, 🎮, 💊), pero sin exagerar.")
		.context("user", chatClientRequest.context().getOrDefault("user", "Cual es el precio promedio"))
		.build();
		return c;
	}

	@Override
	public ChatClientResponse after(ChatClientResponse chatClientResponse, AdvisorChain advisorChain) {
		return chatClientResponse;
	}
     
}
