import React, { useState, useRef, useEffect } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as cocoSsd from '@tensorflow-models/coco-ssd';
import './App.css';

function App() {
  const [image, setImage] = useState(null);
  const [predictions, setPredictions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [modelLoaded, setModelLoaded] = useState(false);
  const imgRef = useRef(null);
  const canvasRef = useRef(null);
  const modelRef = useRef(null);

  // Load COCO-SSD model on component mount
  useEffect(() => {
    const loadModel = async () => {
      try {
        console.log('Loading model...');
        modelRef.current = await cocoSsd.load();
        setModelLoaded(true);
        console.log('Model loaded successfully!');
      } catch (error) {
        console.error('Error loading model:', error);
      }
    };
    loadModel();
  }, []);

  // Handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setImage(event.target.result);
        setPredictions([]);
        setSearchTerm('');
      };
      reader.readAsDataURL(file);
    }
  };

  // Detect objects in the image
  const detectObjects = async () => {
    if (!image || !modelRef.current || !imgRef.current) return;

    setLoading(true);
    try {
      // Run detection
      const predictions = await modelRef.current.detect(imgRef.current);
      setPredictions(predictions);
      drawPredictions(predictions);
    } catch (error) {
      console.error('Error during detection:', error);
    } finally {
      setLoading(false);
    }
  };

  // Draw bounding boxes on canvas
  const drawPredictions = (preds) => {
    if (!canvasRef.current || !imgRef.current) return;

    const img = imgRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    // Set canvas size to match image
    canvas.width = img.width;
    canvas.height = img.height;

    // Draw image
    ctx.drawImage(img, 0, 0);

    // Filter predictions based on search term
    const filteredPreds = searchTerm
      ? preds.filter((pred) =>
          pred.class.toLowerCase().includes(searchTerm.toLowerCase())
        )
      : preds;

    // Draw bounding boxes
    filteredPreds.forEach((prediction) => {
      const [x, y, width, height] = prediction.bbox;
      const score = (prediction.score * 100).toFixed(2);

      // Draw rectangle
      ctx.strokeStyle = '#00FF00';
      ctx.lineWidth = 2;
      ctx.strokeRect(x, y, width, height);

      // Draw label background
      ctx.fillStyle = '#00FF00';
      ctx.fillRect(x, y - 25, width, 25);

      // Draw label text
      ctx.fillStyle = '#000000';
      ctx.font = '16px Arial';
      ctx.fillText(`${prediction.class} (${score}%)`, x + 5, y - 7);
    });
  };

  // Handle search input change
  const handleSearchChange = (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    if (predictions.length > 0) {
      drawPredictions(predictions);
    }
  };

  // Filter predictions for display
  const filteredPredictions = searchTerm
    ? predictions.filter((pred) =>
        pred.class.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : predictions;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🔍 Object Detection App</h1>
          <p>Upload an image and detect objects in real-time</p>
        </header>

        {!modelLoaded && (
          <div className="loading-banner">
            ⏳ Loading TensorFlow model... This may take a moment.
          </div>
        )}

        <div className="main-content">
          <div className="upload-section">
            <label className="upload-label">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={!modelLoaded}
              />
              <span>📤 Choose Image</span>
            </label>
            <button
              onClick={detectObjects}
              disabled={!image || loading || !modelLoaded}
              className="detect-btn"
            >
              {loading ? '🔄 Detecting...' : '🎯 Detect Objects'}
            </button>
          </div>

          {predictions.length > 0 && (
            <div className="search-section">
              <input
                type="text"
                placeholder="Search objects (e.g., 'person', 'car', 'dog')..."
                value={searchTerm}
                onChange={handleSearchChange}
                className="search-input"
              />
            </div>
          )}

          {image && (
            <div className="image-section">
              <div className="canvas-container">
                <img
                  ref={imgRef}
                  src={image}
                  alt="uploaded"
                  style={{ display: 'none' }}
                />
                <canvas ref={canvasRef} className="detection-canvas" />
              </div>
            </div>
          )}

          {predictions.length > 0 && (
            <div className="results-section">
              <h2>
                📊 Detected Objects
                {searchTerm && ` - Matching "${searchTerm}"`}
              </h2>
              {filteredPredictions.length > 0 ? (
                <ul className="predictions-list">
                  {filteredPredictions.map((pred, idx) => (
                    <li key={idx} className="prediction-item">
                      <span className="object-name">{pred.class}</span>
                      <span className="confidence">
                        {(pred.score * 100).toFixed(2)}% confident
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="no-results">
                  No objects found matching "{searchTerm}"
                </p>
              )}
              <p className="total-detected">
                Total: {filteredPredictions.length} out of {predictions.length} detected
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
