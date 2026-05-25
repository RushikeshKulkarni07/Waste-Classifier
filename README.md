# Waste Classifier Frontend Integration

This project adds a simple web frontend to the waste classification model from `Project_ISE (1).ipynb`.

## Files added
- `train_model.py` — trains and saves the TensorFlow model to `waste_classifier.h5`
- `waste_predictor.py` — loads the saved model and performs image predictions
- `app.py` — Flask web server with React frontend support
- `frontend/` — React application for login, upload, prediction, and dashboards
- `requirements.txt` — Python dependencies

## Setup

> Important: TensorFlow packages are only supported on specific Python versions. Use Python 3.12 or 3.11 on Windows.

1. Create a virtual environment with Python 3.12:
   ```powershell
   py -3.12 -m venv .venv
   .\.venv\Scripts\Activate
   ```
2. Install backend dependencies:
   ```powershell
   pip install -r requirements.txt
   ```
3. Install frontend dependencies and build React:
   ```powershell
   cd frontend
   npm install
   npm run build
   cd ..
   ```
4. Train the model once, if not already saved:
   ```powershell
   python train_model.py
   ```
   This saves `waste_classifier.h5` and `class_names.txt` in the project root.
5. Start the web app:
   ```powershell
   python app.py
   ```
6. Open the browser at `http://127.0.0.1:5000`

## Usage
- Upload a waste image
- The app returns the predicted category and the confidence score

## Notes
- Make sure the dataset exists under `garbage-classification/Garbage classification`
- If training is slow, run the training step once and then use `app.py` for prediction

## Tech Stack

- **Backend:** Python, Flask
- **ML / Model:** TensorFlow / Keras (saved model `waste_classifier.h5`)
- **Image processing:** Pillow (PIL), NumPy
- **Frontend:** React (Vite)
- **Dev tooling:** npm, pip, venv

## Model / Project Overview

This repository contains a convolutional neural network trained to classify images into waste categories. The model files are saved to `waste_classifier.h5` and the class labels are stored in `class_names.txt`.

- Input: an RGB image (PNG/JPG/JPEG/BMP). Images are resized to 128x128 and normalized to [0,1].
- Output: predicted class label, confidence score, and per-class scores.

## Prediction Output (detailed)

When you POST an image to the backend `/predict` endpoint the response is JSON. The keys and meanings are:

- `class` (string): the predicted label with the highest probability.
- `confidence` (number): the model's confidence for the predicted class, expressed as a percentage (e.g., 92.34).
- `scores` (object): mapping of each class name to its confidence percentage. Example:

```json
{
   "class": "plastic",
   "confidence": 92.34,
   "scores": {
      "cardboard": 0.12,
      "glass": 0.34,
      "metal": 1.23,
      "paper": 3.45,
      "plastic": 92.34,
      "trash": 2.52
   }
}
```

If the backend cannot load the model or the request is invalid, the server returns JSON with an `error` key and an appropriate HTTP status code (4xx for client errors, 5xx for server errors). Example:

```json
{ "error": "Model not loaded: Model file not found: ..." }
```

## API Endpoints

- `GET /classes` — returns `{"classes": [ ... ]}` with available class names.
- `POST /predict` — accepts a form file field named `image` and returns the JSON prediction described above.

## Running locally (dev)

Backend (use Python 3.12 on Windows for TensorFlow compatibility):

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate
python -m pip install -r requirements.txt
python app.py
```

Frontend (dev server with Vite):

```bash
cd frontend
npm install
npm run dev
```

When running the frontend dev server (`npm run dev`), Vite proxies `/predict` and `/classes` to the Flask backend at `http://127.0.0.1:5000` (see `frontend/vite.config.js`). If the backend is not running, the frontend may fail to parse JSON responses and show errors like `Unexpected end of JSON input`.

---

If you'd like, I can also add a short troubleshooting section or create a `run_app.bat` helper (already present) to make launching the correct Python interpreter easier.
