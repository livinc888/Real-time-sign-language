# Sign Language Dashboard

A unified interface for integrating three sign language interpretation modules using iframes.

## Project Structure

```
sign-language-dashboard/
├── index.html          # Main dashboard HTML
├── styles.css          # Dark theme styling
├── script.js           # JavaScript functionality
└── README.md           # This file
```

## Integrated Modules

1. **Text → Animation** (localhost:4200)
   - Angular + Ionic application
   - Converts text to animated sign language

2. **Text → Sign** (localhost:5173)
   - React + Vite application
   - Converts text to sign language images

3. **Sign → Text** (localhost:5000)
   - Python Flask application
   - Converts sign language to text

## Features

- **Modern Dark Theme UI**: Clean, professional interface with smooth animations
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Loading Indicators**: Visual feedback while modules load
- **Error Handling**: Graceful handling when modules are unavailable
- **Keyboard Shortcuts**: 
  - `Ctrl+1`: Load Text → Animation
  - `Ctrl+2`: Load Text → Sign
  - `Ctrl+3`: Load Sign → Text
  - `Ctrl+0`: Return to welcome screen
- **Auto-status Checking**: Periodically checks module availability
- **Smooth Transitions**: Animated switching between modules

## Setup Instructions

### Prerequisites

Make sure all three modules are running on their respective ports:

1. **translate-master** (Angular + Ionic)
   ```bash
   cd translate-master
   npm install
   ionic serve --port 4200
   ```

2. **sign-language-app** (React + Vite)
   ```bash
   cd sign-language-app
   npm install
   npm run dev -- --port 5173
   ```

3. **text-gin** (Python Flask)
   ```bash
   cd text-gin
   pip install -r requirements.txt
   python app.py  # or main.py
   ```

### Running the Dashboard

1. Open `index.html` in a web browser:
   ```bash
   # Simply open the file in your browser
   start index.html
   ```

   Or serve it with a simple HTTP server:
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (if you have http-server)
   npx http-server -p 8000
   ```

2. Navigate to `http://localhost:8000` (if using a server) or open the HTML file directly

## Usage

1. **Welcome Screen**: Initial screen showing all available modules
2. **Module Selection**: Click on tabs or info cards to load modules
3. **Module Loading**: Shows loading indicator while the module loads
4. **Error Handling**: If a module is unavailable, shows helpful error message

## Technical Details

### Architecture

- **Iframe-based Integration**: Each module runs in its own iframe
- **No Code Modification**: Existing modules remain unchanged
- **Event-driven Communication**: JavaScript handles all interactions
- **Responsive CSS Grid**: Flexible layout that adapts to screen size

### Key Components

1. **Dashboard Class**: Main JavaScript class managing the application
2. **Module Configuration**: Centralized module URLs and metadata
3. **Loading States**: Visual feedback during module transitions
4. **Error Recovery**: Graceful handling of unavailable modules

### Browser Compatibility

- Chrome/Edge 88+
- Firefox 85+
- Safari 14+
- Mobile browsers (iOS Safari, Android Chrome)

## Troubleshooting

### Module Not Loading

1. **Check Server Status**: Ensure the module server is running on the correct port
2. **CORS Issues**: Some modules may need CORS headers for iframe embedding
3. **Network Issues**: Check firewall and network connectivity

### Performance Issues

1. **Module Size**: Large modules may take longer to load
2. **Browser Resources**: Close unnecessary tabs to free up memory
3. **Network Speed**: Slow connections may affect loading times

### Common Errors

- **CORS Policy**: Add appropriate headers to module servers if needed
- **Port Conflicts**: Ensure no other applications are using the same ports
- **Browser Cache**: Clear cache if modules don't update after changes

## Development

### Customization

- **Colors**: Modify CSS variables in `styles.css`
- **Modules**: Update module configuration in `script.js`
- **Layout**: Adjust CSS grid and flexbox properties

### Adding New Modules

1. Add module configuration to `script.js`:
   ```javascript
   newModule: {
       url: 'http://localhost:PORT',
       name: 'Module Name',
       icon: 'fa-icon-name'
   }
   ```

2. Add corresponding HTML elements and CSS styles

## Security Considerations

- **Iframe Security**: Modules run in isolated iframes
- **XSS Protection**: Basic protection against cross-site scripting
- **CORS Policies**: Respects browser security policies

## License

This dashboard interface is created to integrate existing sign language modules. Please respect the licenses of the individual modules being integrated.
