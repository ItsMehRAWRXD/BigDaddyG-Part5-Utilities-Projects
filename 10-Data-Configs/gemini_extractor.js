// Gemini History Downloader
(async function() {
    console.log('Starting Gemini history download...');
    
    function extractGeminiConversations() {
        const conversations = [];
        
        // Look for Gemini conversation elements
        const conversationElements = document.querySelectorAll('[data-testid="conversation"], .conversation, .chat-item');
        
        conversationElements.forEach((element, index) => {
            try {
                const conversation = {
                    id: element.getAttribute('data-conversation-id') || gemini_conv__,
                    timestamp: new Date().toISOString(),
                    messages: []
                };
                
                // Extract messages
                const messageElements = element.querySelectorAll('.message, .user-message, .assistant-message');
                messageElements.forEach(msgEl => {
                    const isUser = msgEl.classList.contains('user-message') || 
                                  msgEl.querySelector('.user-avatar') !== null;
                    const role = isUser ? 'user' : 'assistant';
                    const content = msgEl.textContent?.trim() || '';
                    
                    if (content) {
                        conversation.messages.push({
                            role: role,
                            content: content,
                            timestamp: new Date().toISOString()
                        });
                    }
                });
                
                if (conversation.messages.length > 0) {
                    conversations.push(conversation);
                }
            } catch (error) {
                console.error('Error extracting Gemini conversation:', error);
            }
        });
        
        return conversations;
    }
    
    const conversations = extractGeminiConversations();
    console.log(Found \ Gemini conversations);
    
    // Download
    const dataStr = JSON.stringify(conversations, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = gemini_history_\.json;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    return conversations.length;
})();
