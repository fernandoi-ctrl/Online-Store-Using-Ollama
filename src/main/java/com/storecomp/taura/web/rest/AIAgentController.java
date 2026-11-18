package com.storecomp.taura.web.rest;

import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.storecomp.taura.service.AgentService;
@RestController
@RequestMapping("api/v1/ai-agent")
public class AIAgentController {
	private final AgentService agentService;
	public AIAgentController(AgentService chatClient) {
		this.agentService=chatClient;
	}
	@GetMapping("/chat")
	public String chat(
	    @RequestParam("message") String message, 
	    @RequestParam("sessionId") String sessionId) {
	    
	    return agentService.interactuarConAgente(message, sessionId);
	}

    
}
