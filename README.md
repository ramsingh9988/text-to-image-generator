# 🎨 AI Text-to-Image Generator | AI टेक्स्ट से इमेज जेनरेटर

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![Stable Diffusion](https://img.shields.io/badge/Model-Stable%20Diffusion%20XL-purple)](https://huggingface.co/stabilityai/stable-diffusion-xl-base-1.0)
[![Hugging Face](https://img.shields.io/badge/API-Hugging%20Face-yellow)](https://huggingface.co/)

A beautiful, modern, and fully responsive web application that generates stunning AI images from text prompts using Stable Diffusion XL model via Hugging Face's free Inference API.

एक सुंदर, आधुनिक और पूरी तरह से रिस्पॉन्सिव वेब एप्लिकेशन जो Hugging Face के फ्री Inference API के माध्यम से Stable Diffusion XL मॉडल का उपयोग करके टेक्स्ट प्रॉम्प्ट्स से शानदार AI इमेज जेनरेट करता है।

![Demo Screenshot](https://via.placeholder.com/800x400/667eea/ffffff?text=AI+Image+Generator+Demo)

---

## ✨ Features | विशेषताएं

### 🚀 Core Features
- **AI Image Generation** - Generate high-quality images from text descriptions
- **Bilingual Support** - Works with both English and Hindi prompts
- **Free to Use** - Uses Hugging Face's free Inference API
- **No Registration Required** - Just need a free Hugging Face API token
- **Instant Download** - Download generated images with one click
- **Generation History** - Keep track of your last 10 generated images

### 🎨 Design Features
- **Modern UI/UX** - Beautiful gradient-based design with smooth animations
- **Dark/Light Mode** - Toggle between themes for comfortable viewing
- **Fully Responsive** - Works perfectly on desktop, tablet, and mobile devices
- **Loading Animations** - Elegant loading states during image generation
- **Sample Prompts** - Pre-made prompts to get you started quickly

### 🛠️ Technical Features
- **Pure Vanilla JS** - No frameworks, just modern JavaScript
- **LocalStorage** - Saves API key and generation history locally
- **Error Handling** - User-friendly error messages
- **CORS Compatible** - Proper API integration with CORS support
- **Optimized Performance** - Fast loading and smooth interactions

---

## 🎯 Live Demo

Open `index.html` in your browser to start using the application!

---

## 📋 Prerequisites | आवश्यक शर्तें

Before using this application, you need:

1. **A Hugging Face Account** (Free)
   - Go to [huggingface.co](https://huggingface.co/) and sign up

2. **Hugging Face API Token** (Free)
   - Visit [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)
   - Click "New token"
   - Give it a name (e.g., "Image Generator")
   - Select "Read" role
   - Copy the generated token (starts with `hf_`)

---

## 🚀 Getting Started | शुरुआत कैसे करें

### Method 1: Direct Usage (Recommended)

1. **Clone or Download** this repository
   ```bash
   git clone https://github.com/ramsingh9988/text-to-image-generator.git
   cd text-to-image-generator
   ```

2. **Open the application**
   - Simply open `index.html` in your web browser
   - No build process or server required!

3. **Enter your API key**
   - Paste your Hugging Face API token in the API Key field
   - Click "Save Key" (it will be stored in your browser's localStorage)

4. **Start generating images!**
   - Enter a text prompt describing what you want to see
   - Click "Generate Image"
   - Wait 10-30 seconds for your image to be created

### Method 2: Using a Local Server (Optional)

If you prefer to run it on a local server:

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (with http-server)
npx http-server -p 8000

# Using PHP
php -S localhost:8000
```

Then open `http://localhost:8000` in your browser.

---

## 📖 Usage Guide | उपयोग गाइड

### 1. API Key Setup
- Enter your Hugging Face API token in the "API Key" section
- Click "Save Key" to store it locally
- The eye icon (👁️) toggles visibility of your API key

### 2. Generating Images
- **Write a prompt**: Describe the image you want in the text area
  - Example: "A beautiful sunset over mountains, digital art"
  - Example: "एक सुंदर बगीचे में रंगीन तितलियाँ"
  
- **Use sample prompts**: Click on any sample prompt chip to try pre-made prompts

- **Generate**: Click the "Generate Image" button and wait

- **First generation**: The model may take 20-30 seconds to load initially. Subsequent generations are faster (10-15 seconds).

### 3. After Generation
- **Download**: Click "⬇️ Download Image" to save the image
- **Copy Prompt**: Click "📋 Copy Prompt" to copy the used prompt
- **Generate New**: Start a new generation
- **View History**: Your last 10 generations are saved in the History section

### 4. Theme Toggle
- Click the sun/moon icon in the top-right to switch between light and dark modes

---

## 🎨 Sample Prompts | नमूना प्रॉम्प्ट्स

### English Prompts
- "A beautiful sunset over mountains, digital art, 4k"
- "Cute cat wearing sunglasses, cartoon style, vibrant colors"
- "Futuristic city with flying cars, cyberpunk style, neon lights"
- "Astronaut floating in colorful nebula, space art, highly detailed"
- "Magical forest with glowing mushrooms, fantasy art, ethereal"

### Hindi Prompts (हिंदी प्रॉम्प्ट्स)
- "एक सुंदर बगीचे में रंगीन तितलियाँ, realistic style"
- "भारतीय महल में मोर नृत्य करते हुए, traditional art"
- "हिमालय पर्वत की चोटी पर सूर्योदय, landscape photography"
- "एक जादुई जंगल में परियाँ, fantasy art"
- "भारतीय गाँव का दृश्य, watercolor painting"

---

## 🛠️ Technical Details | तकनीकी विवरण

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients, flexbox, and animations
- **JavaScript (ES6+)** - Vanilla JavaScript with modern features
- **Hugging Face Inference API** - AI model integration
- **LocalStorage API** - Client-side data persistence

### API Information
- **Model**: `stabilityai/stable-diffusion-xl-base-1.0`
- **Endpoint**: `https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0`
- **Method**: POST
- **Authentication**: Bearer Token (Hugging Face API Key)

### Browser Compatibility
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 📁 Project Structure | प्रोजेक्ट संरचना

```
text-to-image-generator/
│
├── index.html          # Main HTML file with complete structure
├── style.css           # Comprehensive CSS with responsive design
├── script.js           # JavaScript with API integration and logic
└── README.md           # This file - documentation
```

---

## 🎯 How It Works | यह कैसे काम करता है

1. **User Input**: User enters a text prompt describing the desired image
2. **API Request**: JavaScript sends a POST request to Hugging Face Inference API
3. **Model Processing**: Stable Diffusion XL model processes the prompt
4. **Image Generation**: AI generates the image based on the prompt
5. **Blob Handling**: Response is received as a binary blob
6. **Display**: Image blob is converted to a URL and displayed
7. **Download**: User can download the image or save it to history

---

## ⚙️ Configuration | कॉन्फ़िगरेशन

### Customization Options

You can customize the application by modifying these variables in `script.js`:

```javascript
// Change the AI model (must be compatible with Hugging Face)
const API_URL = 'https://api-inference.huggingface.co/models/stabilityai/stable-diffusion-xl-base-1.0';

// Change maximum history items
const MAX_HISTORY_ITEMS = 10;
```

### Styling Customization

Modify CSS variables in `style.css` to change the color scheme:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    --secondary-gradient: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    /* ... more variables */
}
```

---

## 🐛 Troubleshooting | समस्या निवारण

### Common Issues and Solutions

**Issue**: "Model is currently loading" error
- **Solution**: Wait 20-30 seconds and try again. The model loads on first use.

**Issue**: "Invalid API key" error
- **Solution**: Check that your API key starts with `hf_` and has read permissions

**Issue**: Image not displaying
- **Solution**: Check browser console for errors. Ensure CORS is not blocked.

**Issue**: Slow generation
- **Solution**: This is normal. Generation can take 10-30 seconds depending on server load.

**Issue**: Dark mode not saving
- **Solution**: Check if your browser allows localStorage. Clear cache and try again.

---

## 🔒 Privacy & Security | गोपनीयता और सुरक्षा

- **API Key Storage**: Your API key is stored in your browser's localStorage in plain text. **Do not use this application on shared or public computers.** The key is never sent to any server except Hugging Face's API.
- **No Tracking**: This application doesn't track or collect any user data
- **Local Storage**: All data (API key, history) is stored locally on your device
- **Open Source**: Code is fully transparent and can be audited

**Security Recommendation**: If using on a shared computer, clear your browser's localStorage after use or use the browser's private/incognito mode.

---

## 📝 License | लाइसेंस

This project is licensed under the MIT License - see below for details:

```
MIT License

Copyright (c) 2024 Text-to-Image Generator

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🤝 Contributing | योगदान

Contributions are welcome! Here's how you can help:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add some amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

---

## 🙏 Acknowledgments | आभार

- **Stability AI** - For the amazing Stable Diffusion model
- **Hugging Face** - For providing free API access
- **Open Source Community** - For inspiration and support

---

## 📧 Contact | संपर्क

For questions, suggestions, or issues:
- Open an issue on GitHub
- Visit the repository: [text-to-image-generator](https://github.com/ramsingh9988/text-to-image-generator)

---

## 🌟 Show Your Support | समर्थन दिखाएं

If you find this project useful, please consider:
- ⭐ Starring the repository
- 🐛 Reporting bugs
- 💡 Suggesting new features
- 🔀 Contributing code

---

**Made with ❤️ using AI and Open Source**

**AI और Open Source का उपयोग करके ❤️ के साथ बनाया गया**