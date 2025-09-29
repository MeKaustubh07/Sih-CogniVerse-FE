import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import { 
    FaMicrophone, 
    FaPaperPlane, 
    FaMicrophoneSlash,
    FaBullhorn,
    FaExclamationTriangle,
    FaWater,
    FaFlag,
    FaGlobe,
    FaTimes,
    FaHistory,
    FaTrash
} from 'react-icons/fa';

const Landing = () => {
    const API_BASE_URL = 'http://127.0.0.1:5001';
    
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [voiceFeedback, setVoiceFeedback] = useState('');
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [queryHistory, setQueryHistory] = useState([]);

    // Load query history from localStorage on component mount
    useEffect(() => {
        const savedHistory = localStorage.getItem('ingres-query-history');
        if (savedHistory) {
            try {
                const parsedHistory = JSON.parse(savedHistory);
                setQueryHistory(parsedHistory);
            } catch (error) {
                console.error('Error parsing saved history:', error);
            }
        }
    }, []);

    // Save query history to localStorage whenever it changes
    useEffect(() => {
        localStorage.setItem('ingres-query-history', JSON.stringify(queryHistory));
    }, [queryHistory]);
    
    const chatMessagesRef = useRef(null);
    const chatInputRef = useRef(null);
    const recognitionRef = useRef(null);
    
    // Initialize speech recognition
    useEffect(() => {
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            recognitionRef.current = new SpeechRecognition();
            
            const recognition = recognitionRef.current;
            recognition.continuous = false;
            recognition.interimResults = true;
            recognition.lang = 'en-US';
            recognition.maxAlternatives = 1;

            recognition.onstart = () => {
                setIsListening(true);
                showVoiceFeedback('Listening... Speak now');
            };

            recognition.onresult = (event) => {
                let transcript = '';
                for (let i = event.resultIndex; i < event.results.length; i++) {
                    if (event.results[i].isFinal) {
                        transcript += event.results[i][0].transcript;
                    } else {
                        const interimTranscript = event.results[i][0].transcript;
                        showVoiceFeedback(`"${interimTranscript}"`);
                    }
                }
                
                if (transcript.trim()) {
                    setInputValue(transcript.trim());
                    showVoiceFeedback('Voice input complete');
                    setTimeout(() => hideVoiceFeedback(), 2000);
                }
            };

            recognition.onerror = (event) => {
                setIsListening(false);
                
                let errorMessage = 'Voice recognition error';
                switch(event.error) {
                    case 'no-speech':
                        errorMessage = '❌ No speech detected';
                        break;
                    case 'audio-capture':
                        errorMessage = '❌ Microphone not available';
                        break;
                    case 'not-allowed':
                        if (window.location.protocol === 'http:') {
                            errorMessage = '🔒 HTTPS required for microphone access';
                        } else {
                            errorMessage = '❌ Microphone permission denied - Please allow in browser settings';
                        }
                        break;
                    case 'network':
                        errorMessage = '❌ Network error';
                        break;
                    default:
                        errorMessage = `❌ ${event.error}`;
                }
                
                showVoiceFeedback(errorMessage);
                setTimeout(() => hideVoiceFeedback(), 3000);
            };

            recognition.onend = () => {
                setIsListening(false);
            };
        }

        // Initialize Google Translate (only if not already loaded)
        if (!window.google || !window.google.translate) {
            window.googleTranslateElementInit = googleTranslateElementInit;
            
            // Load Google Translate script only if it doesn't exist
            let script = document.querySelector('script[src*="translate_a/element.js"]');
            if (!script) {
                script = document.createElement('script');
                script.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
                document.body.appendChild(script);
            }

            return () => {
                // Clean up: remove script and clear translate element
                const translateElement = document.getElementById('google_translate_element');
                if (translateElement) {
                    translateElement.innerHTML = '';
                }
                if (script && script.parentNode) {
                    script.parentNode.removeChild(script);
                }
                // Clear the global callback
                delete window.googleTranslateElementInit;
            };
        } else {
            // If Google Translate is already loaded, just initialize the element
            setTimeout(() => {
                googleTranslateElementInit();
            }, 100);
        }

        // Focus on input when component loads
        setTimeout(() => {
            if (chatInputRef.current) {
                chatInputRef.current.focus();
            }
        }, 200);
    }, []);

    // Auto-scroll to bottom when messages change
    useEffect(() => {
        if (chatMessagesRef.current) {
            chatMessagesRef.current.scrollTop = chatMessagesRef.current.scrollHeight;
        }
    }, [messages]);

    const googleTranslateElementInit = () => {
        const translateElement = document.getElementById('google_translate_element');
        
        // Clear any existing content to prevent duplicates
        if (translateElement) {
            translateElement.innerHTML = '';
        }

        // Check if Google Translate API is loaded
        if (window.google && window.google.translate) {
            try {
                new window.google.translate.TranslateElement({
                    pageLanguage: 'en',
                    includedLanguages: 'en,hi,bn,te,mr,ta,ur,gu,kn,ml,or,pa,as',
                    layout: window.google.translate.TranslateElement.InlineLayout.SIMPLE,
                    autoDisplay: false,
                    multilanguagePage: true
                }, 'google_translate_element');
            } catch (error) {
                console.error('Google Translate initialization error:', error);
            }
        }
    };

    const showVoiceFeedback = (message) => {
        setVoiceFeedback(message);
    };

    const hideVoiceFeedback = () => {
        setVoiceFeedback('');
    };

    const toggleVoiceInput = () => {
        if (!recognitionRef.current) {
            showVoiceFeedback('❌ Voice input not supported');
            setTimeout(() => hideVoiceFeedback(), 3000);
            return;
        }

        if (isListening) {
            recognitionRef.current.stop();
            showVoiceFeedback('🛑 Stopping...');
        } else {
            recognitionRef.current.start();
        }
    };

    const askSampleQuestion = (question) => {
        setInputValue(question);
        sendMessage(question);
    };

    const addMessage = (content, sender, data = null) => {
        const newMessage = {
            id: Date.now(),
            content,
            sender,
            data,
            timestamp: new Date()
        };
        setMessages(prev => [...prev, newMessage]);
    };

    const addTypingIndicator = () => {
        const typingMessage = {
            id: 'typing-' + Date.now(),
            sender: 'typing',
            timestamp: new Date()
        };
        setMessages(prev => [...prev, typingMessage]);
        return typingMessage.id;
    };

    const removeTypingIndicator = (typingId) => {
        setMessages(prev => prev.filter(msg => msg.id !== typingId));
    };

    const sendMessage = async (query = null) => {
        const messageQuery = query || inputValue.trim();
        if (!messageQuery) return;

        // Add to query history
        const historyItem = {
            id: Date.now(),
            query: messageQuery,
            timestamp: new Date().toLocaleString()
        };
        setQueryHistory(prev => [historyItem, ...prev]);

        // Clear input and show loading
        setInputValue('');
        setIsLoading(true);

        // Add user message
        addMessage(messageQuery, 'user');

        // Add typing indicator
        const typingId = addTypingIndicator();

        try {
            const response = await fetch(`${API_BASE_URL}/question`, {
             method: 'POST',
             headers: { 'Content-Type': 'application/json' },
             body: JSON.stringify({
             ques: messageQuery,
                 k: 5,
                 return_audio: false
             })
         });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            
            // Remove typing indicator
            removeTypingIndicator(typingId);
            
            // Add AI response
           const aiResponse = data.response || data.responce || data.answer || "No response received";
            addMessage(aiResponse, 'ai', data);

        } catch (error) {
            console.error('Error:', error);
            removeTypingIndicator(typingId);
            addMessage('We apologize for the technical difficulty. Our system is temporarily experiencing issues. Please try again in a few moments or contact technical support if the problem persists.', 'ai');
        }

        setIsLoading(false);
    };

    const submitFeedback = async (queryId, correct) => {
        try {
            const response = await fetch(`${API_BASE_URL}/feedback`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                mode: 'cors',
                body: JSON.stringify({
                    query_id: queryId,
                    correct: correct,
                    notes: ''
                })
            });

            if (response.ok) {
                const confirmationMsg = correct ? 
                    'Thank you! Your feedback helps improve our service.' : 
                    '📝 Thank you for your feedback. We will work on improvements.';
                // You might want to show this confirmation in a toast or update the UI
                console.log(confirmationMsg);
            }
        } catch (error) {
            console.error('Feedback submission error:', error);
        }
    };

    const getLanguageName = (code) => {
        const languages = {
            'hi': 'Hindi',
            'bn': 'Bengali',
            'te': 'Telugu',
            'mr': 'Marathi',
            'ta': 'Tamil',
            'ur': 'Urdu',
            'gu': 'Gujarati',
            'kn': 'Kannada',
            'ml': 'Malayalam',
            'pa': 'Punjabi'
        };
        return languages[code] || code.toUpperCase();
    };

    // Sidebar management functions
    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    const closeSidebar = () => {
        setSidebarOpen(false);
    };

    const clearHistory = () => {
        setQueryHistory([]);
    };

    const selectHistoryQuery = (query) => {
        setInputValue(query);
        closeSidebar();
        // Focus on input after selecting
        if (chatInputRef.current) {
            chatInputRef.current.focus();
        }
    };

    const handleInputChange = (e) => {
        setInputValue(e.target.value);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    };

    const renderMessage = (message) => {
        if (message.sender === 'typing') {
            return (
                <div key={message.id} className="typing-indicator">
                    <div className="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            );
        }

        const isAI = message.sender === 'ai';
        const isUser = message.sender === 'user';

        return (
            <div key={message.id} className={`message ${message.sender}-message`}>
                {isAI && message.data?.language_detected && message.data.language_detected !== 'en' && (
                    <div className="language-indicator">
                        <FaGlobe style={{marginRight: '6px', color: '#3b82f6'}} />
                        Language detected: {getLanguageName(message.data.language_detected)}
                    </div>
                )}
                
                <div>{message.content}</div>
                
                {isAI && message.data?.sources && message.data.sources.length > 0 && (
                    <div className="sources-section">
                        <div className="sources-title">
                            📚 Official Sources Referenced ({message.data.total_sources} documents):
                        </div>
                        {message.data.sources.map((source, index) => (
                            <div key={index} className="source">
                                <div className="source-title">{source.title}</div>
                                <div className="source-preview">{source.chunk_preview}</div>
                                <div className="relevance-score">
                                    Relevance: {(source.relevance_score * 100).toFixed(1)}% | Document {index + 1}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
                
                {isAI && message.data?.query_id && (
                    <div className="feedback-buttons">
                        <button 
                            className="feedback-btn positive" 
                            onClick={() => submitFeedback(message.data.query_id, true)}
                        >
                            👍 Helpful Response
                        </button>
                        <button 
                            className="feedback-btn negative" 
                            onClick={() => submitFeedback(message.data.query_id, false)}
                        >
                            👎 Needs Improvement
                        </button>
                    </div>
                )}
            </div>
        );
    };

    const sampleQuestions = [
        "What is Aquifer?",
        "Government water conservation schemes",
        "What is Dynamic Groundwater?",
        "India's total groundwater resource"
    ];

    return (
        <div className="chat-container">
            <div className="header">
                <div className="header-content">
                    <div className="header-left">
                        <div className="logo" onClick={toggleSidebar} title="View Query History">
                            <img 
                                src="https://ingres.iith.ac.in/assets/images/cgwb_updated2.png" 
                                alt="CGWB Logo" 
                                className="logo-img"
                            />
                        </div>
                        <div className="header-title">
                            <h1>GRES Chat </h1>
                            <p>Indian Groundwater Resources Estimation System</p>
                        </div>
                    </div>
                    <div className="header-right">
                        <div className="gov-badge">
                            <a 
                                href="https://cgwb.gov.in/" 
                                target="_blank" 
                                rel="noopener noreferrer"
                                className="badge-link"
                            >
                                <span className="badge-text">Central Ground Water Board</span>
                            </a>
                        </div>
                        <div className="language-selector">
                            <FaGlobe className="language-icon" />
                            <div id="google_translate_element"></div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Sidebar */}
            <div className={`sidebar ${sidebarOpen ? 'sidebar-open' : ''}`}>
                <div className="sidebar-header">
                    <div className="sidebar-title">
                        <FaHistory className="sidebar-icon" />
                        <h3>Query History</h3>
                    </div>
                    <button className="sidebar-close" onClick={closeSidebar}>
                        <FaTimes />
                    </button>
                </div>
                
                <div className="sidebar-content">
                    <div className="sidebar-actions">
                        <button 
                            className="clear-history-btn" 
                            onClick={clearHistory}
                            disabled={queryHistory.length === 0}
                        >
                            <FaTrash /> Clear History
                        </button>
                    </div>
                    
                    <div className="history-list">
                        {queryHistory.length === 0 ? (
                            <div className="no-history">
                                <p>No queries yet. Start asking questions!</p>
                            </div>
                        ) : (
                            queryHistory.map((item) => (
                                <div 
                                    key={item.id} 
                                    className="history-item"
                                    onClick={() => selectHistoryQuery(item.query)}
                                >
                                    <div className="history-query">{item.query}</div>
                                    <div className="history-timestamp">{item.timestamp}</div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>

            {/* Sidebar Overlay */}
            {sidebarOpen && <div className="sidebar-overlay" onClick={closeSidebar}></div>}

            <div className="moving-text-bar">
                <motion.div
                    initial={{ x: "100%" }}
                    animate={{ x: "-100%" }}
                    transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                    className="moving-text-content"
                >
                    <span><FaBullhorn style={{marginRight: '8px', color: '#3b82f6'}} />Official Government Portal: This AI assistant provides information based on official groundwater data and government policies</span>
                    <span><FaExclamationTriangle style={{marginRight: '8px', color: '#f59e0b'}} />For critical decisions, please consult with local authorities</span>
                    <span><FaWater style={{marginRight: '8px', color: '#06b6d4'}} />IN-GRES Portal - Your trusted source for groundwater information</span>
                    <span><FaFlag style={{marginRight: '8px', color: '#ff7e00'}} />Powered by Central Ground Water Board, Government of India</span>
                </motion.div>
            </div>
            
            <div className="chat-messages" ref={chatMessagesRef}>
                {messages.length === 0 ? (
                    <div className="welcome-message">
                        <h2>Welcome to GRES Chat</h2>
                        <p>Your official AI assistant for India's groundwater resources information. Get accurate data on water levels, conservation policies, government schemes, and technical guidance with the help of IN-GRES Portal</p>
                        
                        <div className="sample-questions">
                            {sampleQuestions.map((question, index) => (
                                <div 
                                    key={index}
                                    className="sample-question" 
                                    onClick={() => askSampleQuestion(question)}
                                >
                                    {question}
                                </div>
                            ))}
                        </div>
                    </div>
                ) : (
                    messages.map(renderMessage)
                )}
            </div>
            
            <div className="input-container">
                <div className="input-wrapper">
                    <textarea 
                        ref={chatInputRef}
                        value={inputValue}
                        onChange={handleInputChange}
                        onKeyDown={handleKeyDown}
                        className="chat-input" 
                        placeholder="Ask anything"
                        rows="1"
                    />
                    <div className="input-actions-right">
                        <button 
                            className={`voice-button ${isListening ? 'listening' : ''}`}
                            onClick={toggleVoiceInput} 
                            title={isListening ? "Stop Listening" : "Voice Input"}
                            disabled={!recognitionRef.current}
                        >
                            {isListening ? <FaMicrophoneSlash /> : <FaMicrophone />}
                            {voiceFeedback && (
                                <div className={`voice-feedback ${voiceFeedback ? 'show' : ''}`}>
                                    {voiceFeedback}
                                </div>
                            )}
                        </button>
                        <button 
                            className="send-button" 
                            onClick={() => sendMessage()}
                            disabled={isLoading || !inputValue.trim()}
                        >
                            <FaPaperPlane />
                        </button>
                    </div>
                </div>
            </div>

            <div className="status-bar">
                <div className="status-indicator">
                    <div className="status-dot"></div>
                    <span>System Online</span>
                </div>
                <div className="footer-middle">
                    For Detailed Queries Visit{' '}
                    <a 
                        href="https://ingres.iith.ac.in/gecdataonline/gis/INDIA;parentLocName=INDIA;locname=INDIA;loctype=COUNTRY;view=ADMIN;locuuid=ffce954d-24e1-494b-ba7e-0931d8ad6085;year=2024-2025;computationType=normal;component=recharge;period=annual;category=safe;mapOnClickParams=false"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ingres-link"
                    >
                        IN-GRES Portal
                    </a>
                </div>
                <div className="footer-powered">
                    Powered by Government of India
                </div>
            </div>
        </div>
    );
};

export default Landing;