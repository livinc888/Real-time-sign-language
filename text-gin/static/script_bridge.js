// Sign Language to Text Conversion - Bridge Version JavaScript
// This version reads from shared state updated by original final_pred.py

class SignLanguageBridgeApp {
    constructor() {
        this.predictionCount = 0;
        this.lastCharacter = '';
        this.lastSentence = '';
        this.isVideoLoaded = false;
        this.pollingInterval = null;
        
        this.initializeElements();
        this.bindEvents();
        this.startPredictionPolling();
        this.initializeVideoFeed();
        this.checkSystemStatus();
    }

    initializeElements() {
        // Video elements
        this.videoFeed = document.getElementById('video-feed');
        this.videoOverlay = document.getElementById('video-overlay');
        this.cameraStatus = document.getElementById('camera-status');
        
        // Output elements
        this.characterDisplay = document.getElementById('character');
        this.sentenceDisplay = document.getElementById('sentence');
        this.predictionCountDisplay = document.getElementById('prediction-count');
        this.charCountDisplay = document.getElementById('char-count');
        
        // Buttons
        this.clearButton = document.getElementById('clear-btn');
        this.refreshButton = document.getElementById('refresh-btn');
    }

    bindEvents() {
        // Clear button event
        this.clearButton.addEventListener('click', () => this.clearSentence());
        
        // Refresh button event
        this.refreshButton.addEventListener('click', () => this.refreshConnection());
        
        // Video load event
        this.videoFeed.addEventListener('load', () => this.onVideoLoaded());
        this.videoFeed.addEventListener('error', () => this.onVideoError());
        
        // Page visibility change - pause/resume polling when tab is not visible
        document.addEventListener('visibilitychange', () => {
            if (document.hidden) {
                this.stopPredictionPolling();
            } else {
                this.startPredictionPolling();
            }
        });
        
        // Window before unload - cleanup
        window.addEventListener('beforeunload', () => {
            this.cleanup();
        });
    }

    initializeVideoFeed() {
        // Hide overlay after a short delay to allow video to load
        setTimeout(() => {
            if (this.isVideoLoaded) {
                this.hideVideoOverlay();
            }
        }, 3000);
    }

    onVideoLoaded() {
        this.isVideoLoaded = true;
        this.hideVideoOverlay();
        this.updateCameraStatus('Camera Active', true);
    }

    onVideoError() {
        this.isVideoLoaded = false;
        this.showVideoError();
        this.updateCameraStatus('Camera Error', false);
    }

    hideVideoOverlay() {
        if (this.videoOverlay) {
            this.videoOverlay.classList.add('hidden');
        }
    }

    showVideoError() {
        if (this.videoOverlay) {
            this.videoOverlay.classList.remove('hidden');
            this.videoOverlay.innerHTML = `
                <div class="error-icon">!</div>
                <p>Camera connection failed. Please check camera permissions.</p>
                <button onclick="location.reload()" class="retry-btn">Retry</button>
            `;
        }
    }

    updateCameraStatus(text, isActive) {
        if (this.cameraStatus) {
            const statusText = this.cameraStatus.querySelector('.status-text');
            const statusDot = this.cameraStatus.querySelector('.status-dot');
            
            if (statusText) statusText.textContent = text;
            if (statusDot) {
                statusDot.style.backgroundColor = isActive ? '#4CAF50' : '#ff6b6b';
            }
        }
    }

    startPredictionPolling() {
        if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
        }
        
        // Poll every 300ms as requested
        this.pollingInterval = setInterval(() => {
            this.fetchPrediction();
        }, 300);
    }

    stopPredictionPolling() {
        if (this.pollingInterval) {
            clearInterval(this.pollingInterval);
            this.pollingInterval = null;
        }
    }

    async fetchPrediction() {
        try {
            const response = await fetch('/prediction');
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const data = await response.json();
            this.updateDisplay(data);
            
        } catch (error) {
            console.error('Error fetching prediction:', error);
            // Don't show error to user immediately, just log it
            // Could implement retry logic here if needed
        }
    }

    updateDisplay(data) {
        const { char, sentence } = data;
        
        // Update character display
        if (char !== this.lastCharacter) {
            this.updateCharacter(char);
            this.lastCharacter = char;
        }
        
        // Update sentence display
        if (sentence !== this.lastSentence) {
            this.updateSentence(sentence);
            this.lastSentence = sentence;
        }
        
        // Update statistics
        this.updateStatistics();
    }

    updateCharacter(character) {
        if (this.characterDisplay) {
            // Remove animation class
            this.characterDisplay.classList.remove('updated');
            
            // Trigger reflow to restart animation
            void this.characterDisplay.offsetWidth;
            
            // Add animation class and update text
            this.characterDisplay.classList.add('updated');
            this.characterDisplay.textContent = character || '-';
            
            // Remove animation class after animation completes
            setTimeout(() => {
                this.characterDisplay.classList.remove('updated');
            }, 500);
        }
    }

    updateSentence(sentence) {
        if (this.sentenceDisplay) {
            // Remove animation class
            this.sentenceDisplay.classList.remove('updated');
            
            // Trigger reflow to restart animation
            void this.sentenceDisplay.offsetWidth;
            
            // Add animation class and update text
            this.sentenceDisplay.classList.add('updated');
            
            // Display sentence with proper formatting
            const displayText = sentence && sentence.trim() ? sentence.trim() : 'Start signing to see text...';
            this.sentenceDisplay.textContent = displayText;
            
            // Remove animation class after animation completes
            setTimeout(() => {
                this.sentenceDisplay.classList.remove('updated');
            }, 300);
        }
    }

    updateStatistics() {
        // Update prediction count
        this.predictionCount++;
        if (this.predictionCountDisplay) {
            this.predictionCountDisplay.textContent = this.predictionCount;
        }
        
        // Update character count
        const charCount = this.lastSentence ? this.lastSentence.trim().length : 0;
        if (this.charCountDisplay) {
            this.charCountDisplay.textContent = charCount;
        }
    }

    async clearSentence() {
        try {
            // Show loading state
            this.clearButton.textContent = 'Clearing...';
            this.clearButton.disabled = true;
            
            // Call clear endpoint
            const response = await fetch('/clear_sentence', {
                method: 'GET'
            });
            
            if (response.ok) {
                // Reset local variables
                this.lastSentence = '';
                this.lastCharacter = '';
                
                // Update displays immediately
                this.updateCharacter('');
                this.updateSentence('');
                
                // Reset statistics
                this.predictionCount = 0;
                this.updateStatistics();
                
                // Show success feedback
                this.showTemporaryMessage('Sentence cleared!', 'success');
            } else {
                throw new Error('Failed to clear sentence');
            }
            
        } catch (error) {
            console.error('Error clearing sentence:', error);
            this.showTemporaryMessage('Failed to clear sentence', 'error');
        } finally {
            // Reset button
            this.clearButton.textContent = 'Clear Sentence';
            this.clearButton.disabled = false;
        }
    }

    async refreshConnection() {
        try {
            // Show loading state
            this.refreshButton.textContent = 'Refreshing...';
            this.refreshButton.disabled = true;
            
            // Check system status
            const response = await fetch('/status');
            const data = await response.json();
            
            if (data.camera_active) {
                this.showTemporaryMessage('Connection refreshed!', 'success');
                this.updateCameraStatus('Camera Active', true);
            } else {
                this.showTemporaryMessage('Camera not active', 'warning');
                this.updateCameraStatus('Camera Inactive', false);
            }
            
        } catch (error) {
            console.error('Error refreshing connection:', error);
            this.showTemporaryMessage('Failed to refresh connection', 'error');
        } finally {
            // Reset button
            this.refreshButton.textContent = 'Refresh Connection';
            this.refreshButton.disabled = false;
        }
    }

    async checkSystemStatus() {
        try {
            const response = await fetch('/status');
            const data = await response.json();
            
            this.updateCameraStatus(
                data.camera_active ? 'Camera Active' : 'Camera Inactive', 
                data.camera_active
            );
            
            if (data.camera_active) {
                this.updateCharacter(data.character);
                this.updateSentence(data.sentence);
            }
            
        } catch (error) {
            console.error('Error checking system status:', error);
            this.updateCameraStatus('Connection Error', false);
        }
    }

    showTemporaryMessage(message, type) {
        // Create temporary message element
        const messageEl = document.createElement('div');
        messageEl.className = type;
        messageEl.textContent = message;
        messageEl.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 1000;
            padding: 15px 20px;
            border-radius: 10px;
            color: white;
            font-weight: 600;
            animation: slideIn 0.3s ease;
        `;
        
        // Set color based on type
        if (type === 'success') {
            messageEl.style.backgroundColor = '#4CAF50';
        } else if (type === 'error') {
            messageEl.style.backgroundColor = '#ff6b6b';
        } else if (type === 'warning') {
            messageEl.style.backgroundColor = '#ff9800';
        }
        
        // Add to page
        document.body.appendChild(messageEl);
        
        // Remove after 3 seconds
        setTimeout(() => {
            messageEl.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => {
                if (messageEl.parentNode) {
                    messageEl.parentNode.removeChild(messageEl);
                }
            }, 300);
        }, 3000);
    }

    cleanup() {
        // Stop polling when page is unloaded
        this.stopPredictionPolling();
    }

    // Utility method to check if the app is working
    isHealthy() {
        return this.isVideoLoaded && this.pollingInterval !== null;
    }
}

// Add CSS animations dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .error-icon {
        font-size: 3rem;
        font-weight: bold;
        color: #ff6b6b;
        margin-bottom: 15px;
        border: 3px solid #ff6b6b;
        width: 80px;
        height: 80px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto 15px auto;
    }
    
    .retry-btn {
        background: #667eea;
        color: white;
        border: none;
        padding: 10px 20px;
        border-radius: 20px;
        cursor: pointer;
        font-weight: 600;
        margin-top: 15px;
        transition: all 0.3s ease;
    }
    
    .retry-btn:hover {
        background: #5a6fd8;
        transform: translateY(-2px);
    }
`;
document.head.appendChild(style);

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.signLanguageApp = new SignLanguageBridgeApp();
    
    // Add global error handler
    window.addEventListener('error', (event) => {
        console.error('Global error:', event.error);
    });
    
    // Add unhandled promise rejection handler
    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
    });
    
    console.log('Sign Language to Text Bridge App initialized');
    console.log('Using original final_pred.py logic unchanged');
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SignLanguageBridgeApp;
}
