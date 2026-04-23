# Sign Language to Text Conversion - Web Application

A modern web-based sign language recognition system that converts hand gestures to text in real-time using computer vision and machine learning.

## Features

- **Real-time Hand Recognition**: Uses computer vision to detect and interpret sign language gestures
- **Live Webcam Feed**: Displays camera feed with hand landmark visualization
- **Character & Sentence Output**: Shows recognized characters and builds sentences in real-time
- **Modern UI**: Clean, responsive design with two-panel layout
- **AJAX Updates**: Smooth real-time updates without page refreshes
- **Production Ready**: Includes deployment configuration for Render/Railway

## Project Structure

```
Sign-Language-To-Text-and-Speech-Conversion-master/
|
|-- app.py                 # Flask backend application
|-- final_pred.py          # Original prediction logic (unchanged)
|-- requirements.txt       # Python dependencies
|-- templates/
|   |-- index.html        # Modern HTML template
|-- static/
|   |-- style.css         # Modern CSS styling
|   |-- script.js         # JavaScript for AJAX predictions
|-- cnn8grps_rad1_model.h5 # Trained ML model
|-- white.jpg             # Background image for hand visualization
```

## Installation

### Prerequisites

- Python 3.8+
- Webcam
- pip package manager

### Setup

1. **Clone or download the project** to your local machine

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the application**:
   ```bash
   python app.py
   ```

4. **Open your browser** and navigate to:
   ```
   http://localhost:5000
   ```

## Usage

1. **Allow camera access** when prompted by your browser
2. **Position your hand** clearly in front of the camera
3. **Make sign language gestures** - the system will recognize them and display the corresponding text
4. **View results** in real-time:
   - Current character appears in the left panel
   - Complete sentence builds in the right panel
5. **Clear sentence** using the "Clear Sentence" button when needed

## Web Application Endpoints

- `GET /` - Main web interface
- `GET /video_feed` - Live webcam stream (MJPEG)
- `GET /prediction` - JSON API for current prediction
  ```json
  {
    "character": "A",
    "sentence": "hello world"
  }
  ```
- `GET /clear_sentence` - Clear the current sentence
- `GET /status` - System status and component availability

## Deployment

### For Production (Render/Railway)

1. **Install gunicorn** (included in requirements.txt):
   ```bash
   pip install gunicorn
   ```

2. **Run with gunicorn**:
   ```bash
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

3. **Environment variables** (optional):
   ```bash
   export FLASK_ENV=production
   export CUDA_VISIBLE_DEVICES=-1  # Force CPU usage
   ```

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM python:3.9-slim

WORKDIR /app

# Install system dependencies
RUN apt-get update && apt-get install -y \
    libgl1-mesa-glx \
    libglib2.0-0 \
    libsm6 \
    libxext6 \
    libxrender-dev \
    libgomp1

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

## Configuration

### Camera Settings

The application uses default camera settings:
- Resolution: 320x240
- Camera index: 0 (default webcam)
- Flip: Horizontal (mirror effect)

To modify camera settings, edit `app.py`:

```python
self.vs.set(3, 640)  # Width
self.vs.set(4, 480)  # Height
```

### Model Settings

The application automatically detects and loads:
- **CNN Model**: `cnn8grps_rad1_model.h5`
- **Hand Detection**: MediaPipe via cvzone
- **Spell Check**: PyEnchant (English dictionary)

If any component fails to load, the application gracefully degrades to demo mode.

## Troubleshooting

### Common Issues

1. **Camera not working**:
   - Check camera permissions in browser
   - Ensure no other application is using the camera
   - Try refreshing the page

2. **Model loading errors**:
   - Ensure `cnn8grps_rad1_model.h5` exists in the project directory
   - Check TensorFlow compatibility with your Python version

3. **Hand detection not working**:
   - The application will fall back to demo mode
   - Check lighting conditions
   - Ensure hand is clearly visible in camera

4. **Dependency conflicts**:
   ```bash
   pip install --upgrade pip
   pip install -r requirements.txt --force-reinstall
   ```

### Performance Optimization

1. **Reduce prediction frequency**:
   Edit `static/script.js`:
   ```javascript
   this.pollingInterval = setInterval(() => {
       this.fetchPrediction();
   }, 500); // Increase from 300ms to 500ms
   ```

2. **Lower video resolution**:
   Edit `app.py`:
   ```python
   self.vs.set(3, 160)  # Lower width
   self.vs.set(4, 120)  # Lower height
   ```

## Development

### Adding New Features

1. **New endpoints**: Add routes in `app.py`
2. **UI changes**: Modify `templates/index.html` and `static/style.css`
3. **JavaScript functionality**: Update `static/script.js`

### Testing

Run the development server:
```bash
python app.py
```

The server will start at `http://localhost:5000` with debug mode enabled.

## License

This project maintains the same license as the original Sign Language to Text Conversion project.

## Acknowledgments

- Original GUI application logic preserved in `final_pred.py`
- Uses OpenCV for computer vision
- MediaPipe for hand tracking (via cvzone)
- TensorFlow/Keras for machine learning inference
- Flask for web framework
- Modern web technologies for responsive UI
