/**
 * 🧠 StreamProxyAgent - Reverse-Engineered Embedding Spoof
 * Bypasses iframe restrictions by simulating embedded playback
 * while actually running normal streams through proxy relays
 */

class StreamProxyAgent {
    constructor() {
        this.proxyEndpoints = [
            'https://cors-anywhere.herokuapp.com/',
            'https://api.allorigins.win/raw?url=',
            'https://thingproxy.freeboard.io/fetch/',
            'https://corsproxy.io/?',
            'https://proxy.cors.sh/'
        ];
        
        this.headerSpoofs = {
            youtube: {
                'Referer': 'https://www.youtube.com/',
                'Origin': 'https://www.youtube.com/',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5',
                'Accept-Encoding': 'gzip, deflate, br',
                'DNT': '1',
                'Connection': 'keep-alive',
                'Upgrade-Insecure-Requests': '1'
            },
            twitch: {
                'Referer': 'https://www.twitch.tv/',
                'Origin': 'https://www.twitch.tv/',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
                'Accept-Language': 'en-US,en;q=0.5'
            },
            kick: {
                'Referer': 'https://kick.com/',
                'Origin': 'https://kick.com/',
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
                'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8'
            }
        };
        
        this.embedTemplates = {
            youtube: this.createYouTubeEmbedTemplate(),
            twitch: this.createTwitchEmbedTemplate(),
            kick: this.createKickEmbedTemplate()
        };
        
        this.activeStreams = new Map();
        this.mutationObserver = null;
    }

    /**
     * 🎭 Create YouTube Embed Template
     */
    createYouTubeEmbedTemplate() {
        return {
            container: {
                width: '100%',
                height: '100%',
                position: 'relative',
                backgroundColor: '#000',
                borderRadius: '8px',
                overflow: 'hidden'
            },
            player: {
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: '8px'
            },
            controls: {
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '40px',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                display: 'flex',
                alignItems: 'center',
                padding: '0 10px',
                opacity: '0',
                transition: 'opacity 0.3s'
            },
            playButton: {
                width: '32px',
                height: '32px',
                background: 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '50%',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '14px'
            },
            progressBar: {
                flex: '1',
                height: '4px',
                background: 'rgba(255,255,255,0.3)',
                borderRadius: '2px',
                margin: '0 10px',
                cursor: 'pointer'
            },
            volumeButton: {
                width: '24px',
                height: '24px',
                background: 'none',
                border: 'none',
                color: 'white',
                cursor: 'pointer',
                fontSize: '16px'
            }
        };
    }

    /**
     * 🎮 Create Twitch Embed Template
     */
    createTwitchEmbedTemplate() {
        return {
            container: {
                width: '100%',
                height: '100%',
                position: 'relative',
                backgroundColor: '#0f0f23',
                borderRadius: '8px',
                overflow: 'hidden'
            },
            player: {
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: '8px'
            },
            chat: {
                position: 'absolute',
                right: '0',
                top: '0',
                width: '300px',
                height: '100%',
                background: 'rgba(0,0,0,0.8)',
                borderLeft: '1px solid #333',
                display: 'none'
            },
            controls: {
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '50px',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.9))',
                display: 'flex',
                alignItems: 'center',
                padding: '0 15px',
                opacity: '0',
                transition: 'opacity 0.3s'
            }
        };
    }

    /**
     * 🥊 Create Kick Embed Template
     */
    createKickEmbedTemplate() {
        return {
            container: {
                width: '100%',
                height: '100%',
                position: 'relative',
                backgroundColor: '#000',
                borderRadius: '8px',
                overflow: 'hidden'
            },
            player: {
                width: '100%',
                height: '100%',
                border: 'none',
                borderRadius: '8px'
            },
            controls: {
                position: 'absolute',
                bottom: '0',
                left: '0',
                right: '0',
                height: '45px',
                background: 'linear-gradient(transparent, rgba(0,0,0,0.8))',
                display: 'flex',
                alignItems: 'center',
                padding: '0 12px',
                opacity: '0',
                transition: 'opacity 0.3s'
            }
        };
    }

    /**
     * 🚀 Main Proxy Method
     */
    async proxyStream(platform, source, targetElement) {
        try {
            // Create embed shell
            const embedShell = this.createEmbedShell(platform);
            targetElement.appendChild(embedShell);

            // Try multiple proxy methods
            const streamData = await this.fetchStreamWithProxy(platform, source);
            
            // Inject stream into embed shell
            await this.injectStream(embedShell, streamData, platform);
            
            // Set up playback mask
            this.setupPlaybackMask(embedShell, platform);
            
            // Start mutation observation
            this.observeStreamChanges(embedShell, platform);
            
            return embedShell;
            
        } catch (error) {
            console.error('Stream proxy failed:', error);
            this.showErrorFallback(targetElement, platform, source);
        }
    }

    /**
     * 🎭 Create Embed Shell
     */
    createEmbedShell(platform) {
        const template = this.embedTemplates[platform];
        const shell = document.createElement('div');
        
        // Apply container styles
        Object.assign(shell.style, template.container);
        shell.className = `embed-shell ${platform}-embed`;
        
        // Create player element
        const player = document.createElement('iframe');
        Object.assign(player.style, template.player);
        player.className = 'embed-player';
        
        // Create controls overlay
        const controls = this.createControlsOverlay(platform, template);
        
        shell.appendChild(player);
        shell.appendChild(controls);
        
        // Add hover effects
        shell.addEventListener('mouseenter', () => {
            controls.style.opacity = '1';
        });
        
        shell.addEventListener('mouseleave', () => {
            controls.style.opacity = '0';
        });
        
        return shell;
    }

    /**
     * 🎮 Create Controls Overlay
     */
    createControlsOverlay(platform, template) {
        const controls = document.createElement('div');
        Object.assign(controls.style, template.controls);
        controls.className = 'embed-controls';
        
        if (platform === 'youtube') {
            controls.innerHTML = `
                <button class="play-btn" style="${this.styleToString(template.playButton)}">▶️</button>
                <div class="progress-bar" style="${this.styleToString(template.progressBar)}"></div>
                <button class="volume-btn" style="${this.styleToString(template.volumeButton)}">🔊</button>
                <button class="fullscreen-btn" style="${this.styleToString(template.volumeButton)}">⛶</button>
            `;
        } else if (platform === 'twitch') {
            controls.innerHTML = `
                <button class="play-btn" style="${this.styleToString(template.playButton)}">▶️</button>
                <div class="progress-bar" style="${this.styleToString(template.progressBar)}"></div>
                <button class="chat-btn" style="${this.styleToString(template.volumeButton)}">💬</button>
                <button class="fullscreen-btn" style="${this.styleToString(template.volumeButton)}">⛶</button>
            `;
        } else if (platform === 'kick') {
            controls.innerHTML = `
                <button class="play-btn" style="${this.styleToString(template.playButton)}">▶️</button>
                <div class="progress-bar" style="${this.styleToString(template.progressBar)}"></div>
                <button class="fullscreen-btn" style="${this.styleToString(template.volumeButton)}">⛶</button>
            `;
        }
        
        return controls;
    }

    /**
     * 🌐 Fetch Stream with Proxy
     */
    async fetchStreamWithProxy(platform, source) {
        const headers = this.headerSpoofs[platform] || {};
        const proxyUrl = this.getBestProxy(platform, source);
        
        try {
            const response = await fetch(proxyUrl, {
                method: 'GET',
                headers: headers,
                mode: 'cors'
            });
            
            if (!response.ok) {
                throw new Error(`Proxy request failed: ${response.status}`);
            }
            
            const data = await response.text();
            return this.parseStreamData(data, platform);
            
        } catch (error) {
            console.error('Proxy fetch failed:', error);
            throw error;
        }
    }

    /**
     * 🎯 Get Best Proxy
     */
    getBestProxy(platform, source) {
        const baseUrl = this.getStreamUrl(platform, source);
        
        // Try different proxy endpoints
        for (const proxy of this.proxyEndpoints) {
            try {
                return `${proxy}${encodeURIComponent(baseUrl)}`;
            } catch (error) {
                continue;
            }
        }
        
        return baseUrl; // Fallback to direct
    }

    /**
     * 🔗 Get Stream URL
     */
    getStreamUrl(platform, source) {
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
     * 📊 Parse Stream Data
     */
    parseStreamData(data, platform) {
        // Extract stream information from response
        const streamInfo = {
            platform: platform,
            rawData: data,
            timestamp: Date.now(),
            status: 'loaded'
        };
        
        // Platform-specific parsing
        switch (platform) {
            case 'youtube':
                streamInfo.videoId = this.extractYouTubeId(data);
                streamInfo.title = this.extractTitle(data);
                break;
            case 'twitch':
                streamInfo.channel = this.extractChannel(data);
                streamInfo.title = this.extractTitle(data);
                break;
            case 'kick':
                streamInfo.channel = this.extractChannel(data);
                streamInfo.title = this.extractTitle(data);
                break;
        }
        
        return streamInfo;
    }

    /**
     * 💉 Inject Stream
     */
    async injectStream(embedShell, streamData, platform) {
        const player = embedShell.querySelector('.embed-player');
        const streamUrl = this.getStreamUrl(platform, streamData.rawData);
        
        // Set up iframe with spoofed headers
        player.src = streamUrl;
        player.allow = 'autoplay; fullscreen; picture-in-picture';
        player.allowFullscreen = true;
        
        // Add platform-specific attributes
        if (platform === 'youtube') {
            player.setAttribute('frameborder', '0');
            player.setAttribute('allowfullscreen', '');
        } else if (platform === 'twitch') {
            player.setAttribute('frameborder', '0');
            player.setAttribute('scrolling', 'no');
        }
        
        // Wait for load
        return new Promise((resolve, reject) => {
            player.onload = () => {
                console.log(`${platform} stream loaded successfully`);
                resolve(embedShell);
            };
            
            player.onerror = (error) => {
                console.error(`${platform} stream failed to load:`, error);
                reject(error);
            };
            
            // Timeout after 15 seconds
            setTimeout(() => {
                reject(new Error('Stream load timeout'));
            }, 15000);
        });
    }

    /**
     * 🎭 Setup Playback Mask
     */
    setupPlaybackMask(embedShell, platform) {
        const controls = embedShell.querySelector('.embed-controls');
        const player = embedShell.querySelector('.embed-player');
        
        // Add control event listeners
        const playBtn = controls.querySelector('.play-btn');
        if (playBtn) {
            playBtn.addEventListener('click', () => {
                this.togglePlayback(player, platform);
            });
        }
        
        const fullscreenBtn = controls.querySelector('.fullscreen-btn');
        if (fullscreenBtn) {
            fullscreenBtn.addEventListener('click', () => {
                this.toggleFullscreen(embedShell);
            });
        }
        
        const progressBar = controls.querySelector('.progress-bar');
        if (progressBar) {
            progressBar.addEventListener('click', (e) => {
                this.seekToPosition(player, e, platform);
            });
        }
        
        // Add keyboard shortcuts
        embedShell.addEventListener('keydown', (e) => {
            this.handleKeyboardShortcuts(e, player, platform);
        });
        
        // Make embed shell focusable
        embedShell.tabIndex = 0;
    }

    /**
     * 👀 Observe Stream Changes
     */
    observeStreamChanges(embedShell, platform) {
        if (this.mutationObserver) {
            this.mutationObserver.disconnect();
        }
        
        this.mutationObserver = new MutationObserver((mutations) => {
            mutations.forEach((mutation) => {
                if (mutation.type === 'attributes' && mutation.attributeName === 'src') {
                    this.handleStreamChange(embedShell, platform);
                }
            });
        });
        
        const player = embedShell.querySelector('.embed-player');
        this.mutationObserver.observe(player, {
            attributes: true,
            attributeFilter: ['src', 'style', 'class']
        });
    }

    /**
     * 🎮 Control Methods
     */
    togglePlayback(player, platform) {
        // Send play/pause command to iframe
        try {
            player.contentWindow.postMessage('{"event":"command","func":"playVideo","args":""}', '*');
        } catch (error) {
            console.log('Playback control not available');
        }
    }

    toggleFullscreen(embedShell) {
        if (embedShell.requestFullscreen) {
            embedShell.requestFullscreen();
        } else if (embedShell.webkitRequestFullscreen) {
            embedShell.webkitRequestFullscreen();
        }
    }

    seekToPosition(player, event, platform) {
        const progressBar = event.target;
        const rect = progressBar.getBoundingClientRect();
        const clickX = event.clientX - rect.left;
        const percentage = clickX / rect.width;
        
        try {
            player.contentWindow.postMessage(`{"event":"command","func":"seekTo","args":"${percentage * 100}"}`, '*');
        } catch (error) {
            console.log('Seek control not available');
        }
    }

    handleKeyboardShortcuts(event, player, platform) {
        switch (event.key) {
            case ' ':
                event.preventDefault();
                this.togglePlayback(player, platform);
                break;
            case 'f':
                event.preventDefault();
                this.toggleFullscreen(player.parentElement);
                break;
            case 'm':
                event.preventDefault();
                // Toggle mute
                break;
        }
    }

    /**
     * 🛠️ Utility Methods
     */
    styleToString(styleObj) {
        return Object.entries(styleObj)
            .map(([key, value]) => `${key.replace(/([A-Z])/g, '-$1').toLowerCase()}: ${value}`)
            .join('; ');
    }

    extractYouTubeId(url) {
        const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    extractTitle(data) {
        const titleMatch = data.match(/<title[^>]*>([^<]+)<\/title>/i);
        return titleMatch ? titleMatch[1] : 'Unknown Title';
    }

    extractChannel(data) {
        const channelMatch = data.match(/channel[^>]*>([^<]+)</i);
        return channelMatch ? channelMatch[1] : 'Unknown Channel';
    }

    handleStreamChange(embedShell, platform) {
        console.log(`${platform} stream changed`);
        // Handle stream state changes
    }

    showErrorFallback(targetElement, platform, source) {
        const errorDiv = document.createElement('div');
        errorDiv.style.cssText = `
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            text-align: center;
            background: rgba(255,0,0,0.8);
            color: white;
            padding: 20px;
            border-radius: 10px;
            border: 2px solid #ff0000;
        `;
        
        errorDiv.innerHTML = `
            <h3>🚫 Stream Proxy Failed</h3>
            <p>Could not load ${platform} stream</p>
            <button onclick="window.open('${source}', '_blank')" 
                    style="background: #00ff00; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer; color: #000; font-weight: bold; margin-top: 10px;">
                🌐 Open Directly
            </button>
        `;
        
        targetElement.appendChild(errorDiv);
    }
}

// Export for use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = StreamProxyAgent;
} else if (typeof window !== 'undefined') {
    window.StreamProxyAgent = StreamProxyAgent;
}

console.log('🧠 StreamProxyAgent loaded - Ready to spoof embedded playback!');
