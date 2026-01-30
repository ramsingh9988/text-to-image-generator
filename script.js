// =====================================================
// Global Variables and Constants
// =====================================================

const API_URL = 'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0';
const MAX_HISTORY_ITEMS = 10;
const CHAR_WARNING_THRESHOLD = 400;
const CHAR_ERROR_THRESHOLD = 450;

// =====================================================
// DOM Elements
// =====================================================

// Theme toggle
const themeToggle = document.getElementById('themeToggle');

// API Key elements
const apiKeyInput = document.getElementById('apiKey');
const toggleApiKeyBtn = document.getElementById('toggleApiKey');
const saveApiKeyBtn = document.getElementById('saveApiKey');
const apiStatus = document.getElementById('apiStatus');

// Prompt elements
const promptTextarea = document.getElementById('prompt');
const charCount = document.getElementById('charCount');
const generateBtn = document.getElementById('generateBtn');
const clearBtn = document.getElementById('clearBtn');

// Sample prompts
const promptChips = document.querySelectorAll('.chip');

// Loading and error
const loadingContainer = document.getElementById('loadingContainer');
const errorContainer = document.getElementById('errorContainer');
const errorMessage = document.getElementById('errorMessage');

// Result section
const resultSection = document.getElementById('resultSection');
const generatedImage = document.getElementById('generatedImage');
const usedPrompt = document.getElementById('usedPrompt');
const downloadBtn = document.getElementById('downloadBtn');
const copyPromptBtn = document.getElementById('copyPromptBtn');
const generateNewBtn = document.getElementById('generateNewBtn');

// Error container close button
const closeErrorBtn = document.getElementById('closeErrorBtn');

// History section
const historySection = document.getElementById('historySection');
const historyGrid = document.getElementById('historyGrid');
const clearHistoryBtn = document.getElementById('clearHistoryBtn');

// =====================================================
// Initialization
// =====================================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Load saved API key
    loadApiKey();
    
    // Load saved theme
    loadTheme();
    
    // Load generation history
    loadHistory();
    
    // Setup event listeners
    setupEventListeners();
}

// =====================================================
// Event Listeners
// =====================================================

function setupEventListeners() {
    // Theme toggle
    themeToggle.addEventListener('click', toggleTheme);
    
    // API Key management
    saveApiKeyBtn.addEventListener('click', saveApiKey);
    toggleApiKeyBtn.addEventListener('click', toggleApiKeyVisibility);
    
    // Prompt character count
    promptTextarea.addEventListener('input', updateCharCount);
    
    // Generate and clear buttons
    generateBtn.addEventListener('click', generateImage);
    clearBtn.addEventListener('click', clearPrompt);
    
    // Sample prompts
    promptChips.forEach(chip => {
        chip.addEventListener('click', () => {
            promptTextarea.value = chip.dataset.prompt;
            updateCharCount();
        });
    });
    
    // Result actions
    downloadBtn.addEventListener('click', downloadImage);
    copyPromptBtn.addEventListener('click', copyPrompt);
    generateNewBtn.addEventListener('click', () => {
        resultSection.classList.remove('active');
        promptTextarea.focus();
    });
    
    // History
    clearHistoryBtn.addEventListener('click', clearHistory);
    closeErrorBtn.addEventListener('click', hideError);
    
    // Allow Enter key with Ctrl/Cmd to generate
    promptTextarea.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            generateImage();
        }
    });
}

// =====================================================
// Theme Management
// =====================================================

function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const isDarkMode = document.body.classList.contains('dark-mode');
    localStorage.setItem('darkMode', isDarkMode);
}

function loadTheme() {
    const isDarkMode = localStorage.getItem('darkMode') === 'true';
    if (isDarkMode) {
        document.body.classList.add('dark-mode');
    }
}

// =====================================================
// API Key Management
// =====================================================

function saveApiKey() {
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey) {
        showApiStatus('Please enter an API key', 'error');
        return;
    }
    
    // Validate API key format (hf_ followed by alphanumeric characters)
    if (!apiKey.startsWith('hf_') || apiKey.length < 10) {
        showApiStatus('Invalid API key format. It should start with "hf_" and be at least 10 characters long', 'error');
        return;
    }
    
    // Note: API key is stored in localStorage without encryption.
    // Users should not use this application on shared or public computers.
    localStorage.setItem('huggingface_api_key', apiKey);
    showApiStatus('✅ API key saved successfully!', 'success');
}

function loadApiKey() {
    const savedKey = localStorage.getItem('huggingface_api_key');
    if (savedKey) {
        apiKeyInput.value = savedKey;
        showApiStatus('✅ API key loaded from storage', 'success');
    }
}

function toggleApiKeyVisibility() {
    const type = apiKeyInput.type === 'password' ? 'text' : 'password';
    apiKeyInput.type = type;
    toggleApiKeyBtn.textContent = type === 'password' ? '👁️' : '🙈';
}

function showApiStatus(message, type) {
    apiStatus.textContent = message;
    apiStatus.className = `api-status ${type}`;
}

function getApiKey() {
    const apiKey = localStorage.getItem('huggingface_api_key');
    if (!apiKey) {
        throw new Error('Please save your Hugging Face API key first');
    }
    return apiKey;
}

// =====================================================
// Character Count
// =====================================================

function updateCharCount() {
    const count = promptTextarea.value.length;
    charCount.textContent = count;
    
    if (count > CHAR_ERROR_THRESHOLD) {
        charCount.style.color = 'var(--error-color)';
    } else if (count > CHAR_WARNING_THRESHOLD) {
        charCount.style.color = 'var(--warning-color)';
    } else {
        charCount.style.color = 'var(--text-secondary)';
    }
}

function clearPrompt() {
    promptTextarea.value = '';
    updateCharCount();
}

// =====================================================
// Image Generation
// =====================================================

async function generateImage() {
    const prompt = promptTextarea.value.trim();
    
    // Validation
    if (!prompt) {
        showError('Please enter a prompt to generate an image');
        return;
    }
    
    try {
        // Get API key
        const apiKey = getApiKey();
        
        // Show loading state
        showLoading();
        hideError();
        resultSection.classList.remove('active');
        
        // Call Hugging Face API
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                inputs: prompt,
            }),
        });
        
        // Check if response is ok
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            
            if (response.status === 503) {
                throw new Error('Model is currently loading. Please wait a moment and try again (usually takes 20-30 seconds).');
            } else if (response.status === 401) {
                throw new Error('Invalid API key. Please check your Hugging Face API key.');
            } else if (errorData.error) {
                throw new Error(errorData.error);
            } else {
                throw new Error(`Failed to generate image: ${response.statusText}`);
            }
        }
        
        // Get image blob
        const imageBlob = await response.blob();
        
        // Create object URL for the image
        const imageUrl = URL.createObjectURL(imageBlob);
        
        // Display the generated image
        displayImage(imageUrl, prompt, imageBlob);
        
        // Save to history
        saveToHistory(imageUrl, prompt);
        
        // Hide loading
        hideLoading();
        
    } catch (error) {
        hideLoading();
        showError(error.message);
        console.error('Error generating image:', error);
    }
}

// =====================================================
// Display and Download
// =====================================================

function displayImage(imageUrl, prompt, blob) {
    // Revoke previous blob URL to prevent memory leaks
    if (generatedImage.dataset.blobUrl) {
        URL.revokeObjectURL(generatedImage.dataset.blobUrl);
    }
    
    // Set image source
    generatedImage.src = imageUrl;
    if (blob) {
        generatedImage.dataset.blobUrl = URL.createObjectURL(blob);
    }
    
    // Set used prompt
    usedPrompt.textContent = prompt;
    
    // Show result section
    resultSection.classList.add('active');
    
    // Scroll to result
    resultSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function downloadImage() {
    const imageUrl = generatedImage.src;
    const prompt = usedPrompt.textContent;
    
    // Create download link
    const link = document.createElement('a');
    link.href = imageUrl;
    
    // Generate filename from prompt (first 30 chars)
    const filename = `ai-image-${prompt.substring(0, 30).replace(/[^a-z0-9]/gi, '-')}-${Date.now()}.png`;
    link.download = filename;
    
    // Trigger download
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function copyPrompt() {
    const prompt = usedPrompt.textContent;
    
    // Check if clipboard API is available
    if (!navigator.clipboard) {
        showError('Clipboard API not available. Please copy manually.');
        return;
    }
    
    navigator.clipboard.writeText(prompt).then(() => {
        const originalText = copyPromptBtn.innerHTML;
        copyPromptBtn.innerHTML = '<span>✅ Copied!</span>';
        
        setTimeout(() => {
            copyPromptBtn.innerHTML = originalText;
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy:', err);
        showError('Failed to copy prompt to clipboard');
    });
}

// =====================================================
// Loading and Error States
// =====================================================

function showLoading() {
    loadingContainer.classList.add('active');
    generateBtn.disabled = true;
}

function hideLoading() {
    loadingContainer.classList.remove('active');
    generateBtn.disabled = false;
}

function showError(message) {
    errorMessage.textContent = message;
    errorContainer.classList.add('active');
}

function hideError() {
    errorContainer.classList.remove('active');
}

// =====================================================
// History Management
// =====================================================

function saveToHistory(imageUrl, prompt) {
    // Convert blob URL to base64 for localStorage persistence
    fetch(imageUrl)
        .then(res => res.blob())
        .then(blob => {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64data = reader.result;
                
                // Get existing history
                let history = JSON.parse(localStorage.getItem('image_history') || '[]');
                
                // Add new item at the beginning
                history.unshift({
                    imageUrl: base64data,
                    prompt: prompt,
                    timestamp: Date.now()
                });
                
                // Limit history size
                if (history.length > MAX_HISTORY_ITEMS) {
                    history = history.slice(0, MAX_HISTORY_ITEMS);
                }
                
                // Save back to localStorage
                localStorage.setItem('image_history', JSON.stringify(history));
                
                // Reload history display
                loadHistory();
            };
            reader.readAsDataURL(blob);
        })
        .catch(err => {
            console.error('Failed to save to history:', err);
        });
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem('image_history') || '[]');
    
    if (history.length === 0) {
        historySection.classList.remove('active');
        return;
    }
    
    // Clear existing history
    historyGrid.innerHTML = '';
    
    // Add history items
    history.forEach((item, index) => {
        const historyItem = createHistoryItem(item, index);
        historyGrid.appendChild(historyItem);
    });
    
    // Show history section
    historySection.classList.add('active');
}

function createHistoryItem(item, index) {
    const div = document.createElement('div');
    div.className = 'history-item';
    
    const img = document.createElement('img');
    img.src = item.imageUrl;
    img.alt = `Generated image: ${item.prompt.substring(0, 50)}...`;
    
    const overlay = document.createElement('div');
    overlay.className = 'history-item-overlay';
    
    const promptDiv = document.createElement('div');
    promptDiv.className = 'history-item-prompt';
    promptDiv.textContent = item.prompt;
    
    overlay.appendChild(promptDiv);
    div.appendChild(img);
    div.appendChild(overlay);
    
    // Click to view full image
    div.addEventListener('click', () => {
        displayImage(item.imageUrl, item.prompt, null);
    });
    
    return div;
}

function clearHistory() {
    if (confirm('Are you sure you want to clear the generation history?')) {
        localStorage.removeItem('image_history');
        historyGrid.innerHTML = '';
        historySection.classList.remove('active');
    }
}

// =====================================================
// Utility Functions
// =====================================================

// Handle image loading errors
generatedImage.addEventListener('error', () => {
    showError('Failed to load the generated image');
});

// Log initialization
console.log('🎨 AI Image Generator initialized successfully!');
console.log('Using Stable Diffusion XL via Hugging Face Inference API');
