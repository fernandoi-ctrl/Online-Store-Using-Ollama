import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import './chatwidgets.scss'; // Crearemos este archivo después

interface ChatMessage {
  sender: 'user' | 'agent';
  text: string;
}

const ChatWidget = () => {
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [inputMessage, setInputMessage] = useState<string>('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);
  const [sessionId] = useState(() => crypto.randomUUID());

  // Referencia para hacer auto-scroll hacia el último mensaje
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isAiLoading]);

  const handleSendMessage = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!inputMessage.trim() || isAiLoading) return;

    const userText = inputMessage;
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMessage('');
    setIsAiLoading(true);

    try {
      const response = await axios.get<string>('api/v1/ai-agent/chat', {
        params: { message: userText, sessionId },
        timeout: 180000,
      });
      setMessages(prev => [...prev, { sender: 'agent', text: response.data }]);
    } catch (error: any) {
      console.error('Error al comunicarse con el agente de IA:', error);

      // Intentamos extraer el mensaje real del backend si es que hay uno
      let errorMsg = 'Lo siento, hubo un problema al conectar con el servidor.';
      if (error.response && error.response.data && error.response.data.message) {
        errorMsg = `Error del servidor: ${error.response.data.message}`;
      } else if (error.code === 'ECONNABORTED') {
        errorMsg = 'El asistente tardó demasiado en responder. ¿Podrías intentarlo de nuevo?';
      }

      setMessages(prev => [...prev, { sender: 'agent', text: errorMsg }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  return (
    <div className="chat-widget-container">
      {isChatOpen && (
        <div className="chat-window">
          <div className="chat-header">
            <div className="chat-header-title">
              <span className="status-dot"></span>
              Asistente Taura
            </div>
            <button onClick={() => setIsChatOpen(false)} className="close-btn">
              ×
            </button>
          </div>

          <div className="chat-body">
            <div className="message-wrapper agent">
              <div className="message-bubble agent">¡Hola! Soy Taura. ¿En qué puedo ayudarte hoy? 😊</div>
            </div>

            {messages.map((msg, idx) => (
              <div key={idx} className={`message-wrapper ${msg.sender}`}>
                <div className={`message-bubble ${msg.sender}`}>{msg.text}</div>
              </div>
            ))}

            {isAiLoading && (
              <div className="message-wrapper agent">
                <div className="message-bubble agent typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="chat-footer" onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Escribe tu mensaje..."
              className="chat-input"
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              disabled={isAiLoading}
            />
            <button type="submit" className="send-btn" disabled={isAiLoading || !inputMessage.trim()}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
        </div>
      )}

      <button className={`chat-toggle-btn ${isChatOpen ? 'open' : ''}`} onClick={() => setIsChatOpen(!isChatOpen)}>
        {isChatOpen ? (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
          </svg>
        )}
      </button>
    </div>
  );
};

export default ChatWidget;
