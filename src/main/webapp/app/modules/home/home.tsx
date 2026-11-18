import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './home.scss';
import { useNavigate } from 'react-router-dom';
import { FeaturedSection, Product, Store } from '../../types';

// Definimos la estructura para almacenar el historial de mensajes
interface ChatMessage {
  sender: 'user' | 'agent';
  text: string;
}

const Home = () => {
  const [sections, setSections] = useState<FeaturedSection[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Nuevo: Estado para el mensaje que escribe el usuario actualmente
  const [inputMessage, setInputMessage] = useState<string>('');
  // Nuevo: Historial completo de mensajes para pintar en la UI
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  // Nuevo: Estado de carga individual para la IA mientras responde
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);

  // Nuevo: Genera un identificador único por pestaña. Spring AI usará esto como ChatMemory ID.
  const [sessionId] = useState(() => crypto.randomUUID());

  const navigate = useNavigate();

  const getRandomHalfStores = (stores: Store[]): Store[] => {
    const shuffled = [...stores].sort(() => 0.5 - Math.random());
    const halfLength = Math.ceil(stores.length / 2);
    return shuffled.slice(0, halfLength);
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const storeResponse = await axios.get<Store[]>('/api/stores/');
        const stores = getRandomHalfStores(storeResponse.data);
        const sectionsData: FeaturedSection[] = [];

        for (const store of stores) {
          const productResponse = await axios.get<Product[]>(`/api/stores/${store.id}/products`);

          sectionsData.push({
            id: store.id.toString(),
            title: store.name,
            products: productResponse.data.slice(0, 4),
          });
        }

        setSections(sectionsData);
      } catch (error) {
        console.error('Error loading home data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Función manejadora para enviar el mensaje a Spring AI
  const handleSendMessage = async (event: React.FormEvent) => {
    event.preventDefault(); // Evita que la página web se recargue por completo

    if (!inputMessage.trim() || isAiLoading) return;

    const userText = inputMessage;

    // 1. Añadimos el mensaje del usuario de manera inmediata a la interfaz
    setMessages(prev => [...prev, { sender: 'user', text: userText }]);
    setInputMessage('');
    setIsAiLoading(true);

    try {
      // 2. Consumimos el endpoint mandando los parámetros requeridos por Spring AI
      const response = await axios.get<string>('api/v1/ai-agent/chat', {
        params: {
          message: userText,
          sessionId,
        },
        timeout: 180000, // 120 segundos
      });

      // 3. Añadimos la respuesta definitiva devuelta por la IA al historial
      setMessages(prev => [...prev, { sender: 'agent', text: response.data }]);
    } catch (error) {
      console.error('Error al comunicarse con el agente de IA:', error);
      setMessages(prev => [...prev, { sender: 'agent', text: 'Lo siento, hubo un problema al conectar con el servidor.' }]);
    } finally {
      setIsAiLoading(false);
    }
  };

  if (loading) {
    return <div className="home">Cargando...</div>;
  }

  return (
    <div className="home">
      <div className="home__container">
        <div className="home__grid">
          {sections.map(section => (
            <div key={section.id} className="home__card">
              <h2>{section.title}</h2>

              <div className="home__products">
                {section.products.map(product => (
                  <div key={product.id} className="product">
                    <img src={`${product.imageUrl}`} alt={product.name} onClick={e => navigate('/stores/product/' + product.id)} />
                    <p>{product.name}</p>
                    <span>${product.price}</span>
                  </div>
                ))}
              </div>

              <a href={`/stores/${section.id}/products`}>Ver más</a>
            </div>
          ))}
        </div>
      </div>

      {/* --- INICIO: INTERFAZ DEL CHAT BOT --- */}
      {isChatOpen && (
        <div style={styles.chatWindow}>
          <div style={styles.chatHeader}>
            <span>Asistente Virtual</span>
            <button onClick={() => setIsChatOpen(false)} style={styles.closeBtn}>
              ×
            </button>
          </div>

          {/* El body ahora procesa de forma dinámica el arreglo del historial */}
          <div style={styles.chatBody}>
            <p style={{ color: '#666', fontStyle: 'italic', marginBottom: '12px' }}>¡Hola! Soy tu asistente. ¿En qué puedo ayudarte hoy?</p>

            {messages.map((msg, idx) => (
              <div
                key={idx}
                style={{
                  textAlign: msg.sender === 'user' ? 'right' : 'left',
                  margin: '8px 0',
                }}
              >
                <span
                  style={{
                    background: msg.sender === 'user' ? '#0071dc' : '#e9e9eb',
                    color: msg.sender === 'user' ? '#fff' : '#333',
                    padding: '8px 14px',
                    borderRadius: '16px',
                    display: 'inline-block',
                    maxWidth: '80%',
                    wordBreak: 'break-word',
                    textAlign: 'left',
                  }}
                >
                  {msg.text}
                </span>
              </div>
            ))}
            {isAiLoading && <p style={{ color: '#aaa', fontStyle: 'italic', fontSize: '12px' }}>Asistente respondiendo...</p>}
          </div>

          {/* El footer se cambió a <form> para interceptar el Submit del teclado de forma nativa */}
          <form style={styles.chatFooter} onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Escribe un mensaje..."
              style={styles.chatInput}
              value={inputMessage}
              onChange={e => setInputMessage(e.target.value)}
              disabled={isAiLoading}
            />
            <button type="submit" style={{ display: 'none' }}>
              Enviar
            </button>
          </form>
        </div>
      )}

      {/* Botón Flotante */}
      <button style={styles.chatButton} onClick={() => setIsChatOpen(!isChatOpen)} aria-label="Abrir chat">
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
        <span style={styles.chatText}>Chat</span>
      </button>
      {/* --- FIN: INTERFAZ DEL CHAT BOT --- */}
    </div>
  );
};

// Estilos actualizados con soporte de scroll y flexbox para los mensajes
const styles = {
  chatButton: {
    position: 'fixed' as const,
    bottom: '20px',
    right: '20px',
    backgroundColor: '#0071dc', // Azul Walmart
    color: 'white',
    border: 'none',
    borderRadius: '50px',
    padding: '12px 24px',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    cursor: 'pointer',
    boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
    zIndex: 1000,
    fontWeight: 'bold' as const,
    transition: 'transform 0.2s ease',
  },
  chatText: {
    fontSize: '16px',
  },
  chatWindow: {
    position: 'fixed' as const,
    bottom: '90px',
    right: '20px',
    width: '320px',
    height: '400px',
    backgroundColor: 'white',
    borderRadius: '12px',
    boxShadow: '0 8px 24px rgba(0,0,0,0.2)',
    display: 'flex',
    flexDirection: 'column' as const,
    overflow: 'hidden',
    zIndex: 1000,
    border: '1px solid #e0e0e0',
  },
  chatHeader: {
    backgroundColor: '#0071dc',
    color: 'white',
    padding: '15px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    fontWeight: 'bold' as const,
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    color: 'white',
    fontSize: '20px',
    cursor: 'pointer',
  },
  chatBody: {
    flex: 1,
    padding: '15px',
    backgroundColor: '#f5f5f5',
    fontSize: '14px',
    color: '#333',
    overflowY: 'auto' as const, // Permite scroll vertical cuando hay muchos mensajes
    display: 'flex' as const,
    flexDirection: 'column' as const,
  },
  chatFooter: {
    padding: '10px',
    borderTop: '1px solid #ddd',
    backgroundColor: 'white',
    display: 'flex',
  },
  chatInput: {
    width: '100%',
    padding: '8px',
    borderRadius: '4px',
    border: '1px solid #ccc',
    outline: 'none',
  },
};

export default Home;
