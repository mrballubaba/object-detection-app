# Object Detection App 🔍

A real-time object detection web application built with React and TensorFlow.js. Upload an image and detect objects instantly in your browser!

## Features ✨

- 📤 **Image Upload** - Upload images from your device
- 🎯 **Real-time Detection** - Detect objects using pre-trained COCO-SSD model
- 🔍 **Search & Filter** - Search for specific objects in detected results
- 📊 **Confidence Scores** - View detection confidence percentages
- 🎨 **Visual Bounding Boxes** - See detected objects highlighted on canvas
- ⚡ **Browser-based** - Runs entirely in your browser, no server needed
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile

## Tech Stack 🛠️

- **React** - UI framework
- **TensorFlow.js** - Machine learning library
- **COCO-SSD** - Pre-trained object detection model
- **CSS3** - Styling

## Getting Started 🚀

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/mrballubaba/object-detection-app.git
   cd object-detection-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000` in your browser.

## Usage 📖

1. **Upload an Image**
   - Click the "📤 Choose Image" button
   - Select an image from your computer

2. **Detect Objects**
   - Click the "🎯 Detect Objects" button
   - Wait for the model to process the image
   - Bounding boxes will appear around detected objects

3. **Search for Specific Objects**
   - Use the search box to filter results
   - Type object names like "person", "car", "dog", etc.
   - Results update in real-time

4. **View Results**
   - See detected objects with confidence scores
   - View visual bounding boxes on the canvas
   - Check total count of detected objects

## Detectable Objects 🎯

The COCO-SSD model can detect 90 different object classes including:

- **People**: person
- **Animals**: dog, cat, bird, horse, sheep, cow, elephant, bear, zebra, giraffe
- **Vehicles**: car, motorcycle, airplane, bus, train, truck, boat
- **Furniture**: chair, couch, bed, dining table, toilet
- **Appliances**: TV, laptop, mouse, keyboard, microwave, oven, refrigerator
- **Food**: apple, banana, orange, broccoli, carrot, hot dog, pizza, donut, cake
- **Sports**: baseball, basketball, baseball bat, tennis racket, skateboard, kite, surfboard, tennis racket
- **And more...**

## How It Works 🧠

1. **Model Loading** - COCO-SSD model is loaded when the app starts
2. **Image Processing** - Your image is processed by TensorFlow.js
3. **Object Detection** - The model identifies objects and their locations
4. **Visualization** - Bounding boxes are drawn on a canvas with labels
5. **Filtering** - Search results are filtered based on your input

## Performance Notes ⚡

- **First load**: Model download (~50MB) may take 30-60 seconds
- **Subsequent loads**: Much faster due to browser caching
- **Detection speed**: 2-5 seconds per image depending on image size and complexity
- **Privacy**: All processing happens in your browser - no data is sent to servers

## Browser Compatibility 🌐

- Chrome/Chromium (recommended)
- Firefox
- Safari
- Edge

## Build for Production 📦

```bash
npm run build
```

This creates an optimized build in the `build/` folder ready for deployment.

## Deployment 🌐

You can deploy this app to various platforms:

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=build
```

### GitHub Pages
```bash
npm install --save-dev gh-pages
# Update package.json with: "homepage": "https://mrballubaba.github.io/object-detection-app"
npm run build
npm run deploy
```

## Project Structure 📁

```
object-detection-app/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── App.js           # Main component
│   ├── App.css          # Styling
│   ├── index.js         # Entry point
│   └── index.css        # Global styles
├── package.json         # Dependencies
└── README.md            # This file
```

## Troubleshooting 🔧

### Model not loading
- Check your internet connection
- Clear browser cache and reload
- Try a different browser

### Detection not working
- Ensure the image is in a common format (JPG, PNG, etc.)
- Try a different image
- Check browser console for errors

### Performance issues
- Use a smaller image
- Close other browser tabs
- Try a more powerful device

## Future Enhancements 🚀

- [ ] Video/webcam detection
- [ ] Multiple model options
- [ ] Image editing tools
- [ ] Detection history
- [ ] Export results
- [ ] Real-time performance metrics
- [ ] Custom model upload

## License 📄

This project is open source and available under the MIT License.

## Contributing 🤝

Contributions are welcome! Feel free to open issues or submit pull requests.

## Resources 📚

- [TensorFlow.js Documentation](https://www.tensorflow.org/js)
- [COCO-SSD Model](https://github.com/tensorflow/tfjs-models/tree/master/coco-ssd)
- [React Documentation](https://react.dev)

## Support 💬

If you encounter any issues, please open an issue on GitHub!

---

**Happy Detecting! 🎉**
