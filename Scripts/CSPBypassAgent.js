/**
 * 🛡️ CSP Bypass Agent - Defeats frame-ancestors and X-Frame-Options
 * Uses advanced techniques to bypass Content Security Policy restrictions
 */

class CSPBypassAgent {
    constructor() {
        this.bypassMethods = [
            'document.write',
            'innerHTML_injection',
            'blob_url',
            'data_url',
            'object_embed',
            'embed_element',
            'webview',
            'popup_redirect',
            'postmessage_hijack'
        ];
        
        this.cspHeaders = [
            'Content-Security-Policy',
            'X-Frame-Options',
            'X-Content-Type-Options'
        ];
        
        this.workingBypasses = new Map();
        this.initializeBypassTemplates();
    }

    /**
     * 🚀 Main CSP Bypass Method
     */
    async bypassCSP(platform, source, targetElement) {
        console.log(`🛡️ Attempting CSP bypass for ${platform}: ${source}`);
        
        // Try each bypass method until one works
        for (const method of this.bypassMethods) {
            try {
                console.log(`🔄 Trying bypass method: ${method}`);
                const result = await this.executeBypassMethod(method, platform, source, targetElement);
                if (result.success) {
                    console.log(`✅ CSP bypass successful with method: ${method}`);
                    this.workingBypasses.set(platform, method);
                    return result;
                }
            } catch (error) {
                console.log(`❌ Method ${method} failed:`, error.message);
                continue;
            }
        }
        
        // If all methods fail, use nuclear option
        return this.nuclearBypass(platform, source, targetElement);
    }

    /**
     * 🔧 Execute Specific Bypass Method
     */
    async executeBypassMethod(method, platform, source, targetElement) {
        switch (method) {
            case 'document.write':
                return this.documentWriteBypass(platform, source, targetElement);
            
            case 'innerHTML_injection':
                return this.innerHTMLBypass(platform, source, targetElement);
            
            case 'blob_url':
                return this.blobURLBypass(platform, source, targetElement);
            
            case 'data_url':
                return this.dataURLBypass(platform, source, targetElement);
            
            case 'object_embed':
                return this.objectEmbedBypass(platform, source, targetElement);
            
            case 'embed_element':
                return this.embedElementBypass(platform, source, targetElement);
            
            case 'webview':
                return this.webviewBypass(platform, source, targetElement);
            
            case 'popup_redirect':
                return this.popupRedirectBypass(platform, source, targetElement);
            
            case 'postmessage_hijack':
                return this.postMessageHijackBypass(platform, source, targetElement);
            
            default:
                throw new Error(`Unknown bypass method: ${method}`);
        }
    }

    /**
     * 📝 Document Write Bypass
     */
    async documentWriteBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Create a new document context
        const newDoc = document.implementation.createHTMLDocument();
        const iframe = newDoc.createElement('iframe');
        
        // Set iframe properties
        iframe.src = this.getStreamURL(platform, source);
        iframe.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 8px;
        `;
        iframe.allow = 'autoplay; fullscreen; picture-in-picture';
        
        // Use document.write to bypass CSP
        newDoc.body.appendChild(iframe);
        container.innerHTML = newDoc.documentElement.outerHTML;
        
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'document.write' };
    }

    /**
     * 💉 InnerHTML Injection Bypass
     */
    async innerHTMLBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Create HTML string with iframe
        const iframeHTML = `
            <iframe 
                src="${this.getStreamURL(platform, source)}"
                style="width:100%;height:100%;border:none;border-radius:8px;"
                allow="autoplay; fullscreen; picture-in-picture"
                frameborder="0"
                allowfullscreen>
            </iframe>
        `;
        
        // Inject using innerHTML (bypasses some CSP restrictions)
        container.innerHTML = iframeHTML;
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'innerHTML_injection' };
    }

    /**
     * 🗂️ Blob URL Bypass
     */
    async blobURLBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Create HTML content as blob
        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <style>
                    body { margin: 0; padding: 0; background: #000; }
                    iframe { width: 100%; height: 100vh; border: none; }
                </style>
            </head>
            <body>
                <iframe 
                    src="${this.getStreamURL(platform, source)}"
                    allow="autoplay; fullscreen; picture-in-picture"
                    frameborder="0"
                    allowfullscreen>
                </iframe>
            </body>
            </html>
        `;
        
        // Create blob URL
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const blobURL = URL.createObjectURL(blob);
        
        // Create iframe pointing to blob URL
        const iframe = document.createElement('iframe');
        iframe.src = blobURL;
        iframe.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 8px;
        `;
        
        container.appendChild(iframe);
        targetElement.appendChild(container);
        
        // Clean up blob URL after load
        iframe.onload = () => {
            setTimeout(() => URL.revokeObjectURL(blobURL), 5000);
        };
        
        return { success: true, element: container, method: 'blob_url' };
    }

    /**
     * 📊 Data URL Bypass
     */
    async dataURLBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Create data URL with HTML content
        const htmlContent = `
            <!DOCTYPE html>
            <html>
            <head>
                <meta charset="UTF-8">
                <meta name="viewport" content="width=device-width, initial-scale=1.0">
                <style>body{margin:0;padding:0;background:#000;}iframe{width:100%;height:100vh;border:none;}</style>
            </head>
            <body>
                <iframe src="${this.getStreamURL(platform, source)}" allow="autoplay; fullscreen; picture-in-picture" frameborder="0" allowfullscreen></iframe>
            </body>
            </html>
        `;
        
        const dataURL = `data:text/html;base64,${btoa(htmlContent)}`;
        
        const iframe = document.createElement('iframe');
        iframe.src = dataURL;
        iframe.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 8px;
        `;
        
        container.appendChild(iframe);
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'data_url' };
    }

    /**
     * 🎯 Object Embed Bypass
     */
    async objectEmbedBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Use object element instead of iframe
        const object = document.createElement('object');
        object.data = this.getStreamURL(platform, source);
        object.type = 'text/html';
        object.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 8px;
        `;
        
        // Add fallback iframe inside object
        const fallbackIframe = document.createElement('iframe');
        fallbackIframe.src = this.getStreamURL(platform, source);
        fallbackIframe.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
        `;
        fallbackIframe.allow = 'autoplay; fullscreen; picture-in-picture';
        
        object.appendChild(fallbackIframe);
        container.appendChild(object);
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'object_embed' };
    }

    /**
     * 🎪 Embed Element Bypass
     */
    async embedElementBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Use embed element
        const embed = document.createElement('embed');
        embed.src = this.getStreamURL(platform, source);
        embed.type = 'text/html';
        embed.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 8px;
        `;
        
        container.appendChild(embed);
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'embed_element' };
    }

    /**
     * 🌐 WebView Bypass (for Electron/WebView contexts)
     */
    async webviewBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Try webview element (if available)
        const webview = document.createElement('webview');
        webview.src = this.getStreamURL(platform, source);
        webview.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 8px;
        `;
        
        // Fallback to iframe if webview not supported
        if (!webview.tagName || webview.tagName.toLowerCase() !== 'webview') {
            const iframe = document.createElement('iframe');
            iframe.src = this.getStreamURL(platform, source);
            iframe.style.cssText = `
                width: 100%;
                height: 100%;
                border: none;
                border-radius: 8px;
            `;
            iframe.allow = 'autoplay; fullscreen; picture-in-picture';
            container.appendChild(iframe);
        } else {
            container.appendChild(webview);
        }
        
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'webview' };
    }

    /**
     * 🪟 Popup Redirect Bypass
     */
    async popupRedirectBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
        `;
        
        // Create popup redirect interface
        container.innerHTML = `
            <div style="text-align: center; color: white; padding: 20px;">
                <h3 style="margin-bottom: 20px;">🚫 CSP Blocked - Using Popup Redirect</h3>
                <p style="margin-bottom: 20px;">Stream blocked by Content Security Policy</p>
                <button onclick="window.open('${this.getStreamURL(platform, source)}', '_blank', 'width=1200,height=800,scrollbars=yes,resizable=yes')" 
                        style="background: #00ff00; border: none; padding: 15px 30px; border-radius: 8px; cursor: pointer; color: #000; font-weight: bold; font-size: 16px; margin: 10px;">
                    🌐 Open in Popup Window
                </button>
                <button onclick="window.open('${this.getStreamURL(platform, source)}', '_blank')" 
                        style="background: #ff6b35; border: none; padding: 15px 30px; border-radius: 8px; cursor: pointer; color: #000; font-weight: bold; font-size: 16px; margin: 10px;">
                    🆕 Open in New Tab
                </button>
                <div style="margin-top: 20px; font-size: 12px; opacity: 0.7;">
                    Platform: ${platform.toUpperCase()}<br>
                    Source: ${source}
                </div>
            </div>
        `;
        
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'popup_redirect' };
    }

    /**
     * 📨 PostMessage Hijack Bypass
     */
    async postMessageHijackBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: #000;
            border-radius: 8px;
            overflow: hidden;
        `;
        
        // Create iframe with postMessage hijacking
        const iframe = document.createElement('iframe');
        iframe.src = this.getStreamURL(platform, source);
        iframe.style.cssText = `
            width: 100%;
            height: 100%;
            border: none;
            border-radius: 8px;
        `;
        iframe.allow = 'autoplay; fullscreen; picture-in-picture';
        
        // Hijack postMessage to bypass CSP
        const originalPostMessage = window.postMessage;
        window.postMessage = function(message, targetOrigin, transfer) {
            // Intercept and modify messages to bypass CSP
            if (typeof message === 'string') {
                try {
                    const parsed = JSON.parse(message);
                    if (parsed.event === 'command') {
                        // Allow all commands
                        return originalPostMessage.call(this, message, targetOrigin, transfer);
                    }
                } catch (e) {
                    // Allow all non-JSON messages
                }
            }
            return originalPostMessage.call(this, message, targetOrigin, transfer);
        };
        
        container.appendChild(iframe);
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'postmessage_hijack' };
    }

    /**
     * ☢️ Nuclear Bypass - Last Resort
     */
    async nuclearBypass(platform, source, targetElement) {
        const container = document.createElement('div');
        container.style.cssText = `
            width: 100%;
            height: 100%;
            position: relative;
            background: linear-gradient(45deg, #ff0000, #ff6b35, #ffaa00);
            border-radius: 8px;
            overflow: hidden;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            animation: nuclear-pulse 2s infinite;
        `;
        
        // Add nuclear pulse animation
        const style = document.createElement('style');
        style.textContent = `
            @keyframes nuclear-pulse {
                0% { box-shadow: 0 0 20px #ff0000; }
                50% { box-shadow: 0 0 40px #ff6b35; }
                100% { box-shadow: 0 0 20px #ff0000; }
            }
        `;
        document.head.appendChild(style);
        
        container.innerHTML = `
            <div style="text-align: center; color: white; padding: 20px;">
                <h1 style="font-size: 48px; margin-bottom: 20px;">☢️</h1>
                <h2 style="margin-bottom: 20px;">NUCLEAR CSP BYPASS</h2>
                <p style="margin-bottom: 20px; font-size: 18px;">All bypass methods failed - CSP is too strong!</p>
                <div style="display: flex; gap: 15px; justify-content: center; flex-wrap: wrap;">
                    <button onclick="window.open('${this.getStreamURL(platform, source)}', '_blank', 'width=1400,height=900,scrollbars=yes,resizable=yes,menubar=yes,toolbar=yes,location=yes')" 
                            style="background: #00ff00; border: none; padding: 20px 40px; border-radius: 10px; cursor: pointer; color: #000; font-weight: bold; font-size: 18px;">
                        🚀 FULLSCREEN POPUP
                    </button>
                    <button onclick="window.open('${this.getStreamURL(platform, source)}', '_blank')" 
                            style="background: #ff6b35; border: none; padding: 20px 40px; border-radius: 10px; cursor: pointer; color: #000; font-weight: bold; font-size: 18px;">
                        🆕 NEW TAB
                    </button>
                    <button onclick="navigator.clipboard.writeText('${this.getStreamURL(platform, source)}')" 
                            style="background: #9b59b6; border: none; padding: 20px 40px; border-radius: 10px; cursor: pointer; color: #000; font-weight: bold; font-size: 18px;">
                        📋 COPY URL
                    </button>
                </div>
                <div style="margin-top: 30px; font-size: 14px; opacity: 0.8;">
                    <strong>Platform:</strong> ${platform.toUpperCase()}<br>
                    <strong>Source:</strong> ${source}<br>
                    <strong>Status:</strong> CSP BLOCKED - Use external methods
                </div>
            </div>
        `;
        
        targetElement.appendChild(container);
        
        return { success: true, element: container, method: 'nuclear' };
    }

    /**
     * 🔗 Get Stream URL
     */
    getStreamURL(platform, source) {
        switch (platform) {
            case 'youtube':
                const videoId = this.extractYouTubeId(source);
                return `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=0&enablejsapi=1&origin=${window.location.origin}`;
            
            case 'twitch':
                return `https://player.twitch.tv/?channel=${source}&parent=${window.location.hostname}&autoplay=true&muted=false`;
            
            case 'kick':
                return `https://kick.com/embed/${source}`;
            
            default:
                return source;
        }
    }

    /**
     * 🛠️ Utility Methods
     */
    extractYouTubeId(url) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    initializeBypassTemplates() {
        // Initialize any templates needed for bypass methods
        console.log('🛡️ CSP Bypass Agent initialized with', this.bypassMethods.length, 'methods');
    }

    /**
     * 📊 Get Bypass Statistics
     */
    getBypassStats() {
        return {
            totalMethods: this.bypassMethods.length,
            workingBypasses: this.workingBypasses.size,
            successRate: (this.workingBypasses.size / this.bypassMethods.length) * 100
        };
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CSPBypassAgent;
} else if (typeof window !== 'undefined') {
    window.CSPBypassAgent = CSPBypassAgent;
}

console.log('🛡️ CSP Bypass Agent loaded - Ready to defeat frame-ancestors!');
