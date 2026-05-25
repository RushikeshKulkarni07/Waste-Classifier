import io
import os
from pathlib import Path
from typing import Dict

import numpy as np
from PIL import Image
import tensorflow as tf

BASE_DIR = Path(__file__).resolve().parent
MODEL_PATH = BASE_DIR / "waste_classifier.h5"
CLASS_NAMES_PATH = BASE_DIR / "class_names.txt"
IMG_SIZE = 128

_model = None
_class_names = []


def _load_class_names() -> list[str]:
    if not CLASS_NAMES_PATH.exists():
        raise FileNotFoundError(
            f"Class names file not found: {CLASS_NAMES_PATH}. "
            "Run train_model.py first to create the saved model and class list."
        )
    with open(CLASS_NAMES_PATH, 'r', encoding='utf-8') as f:
        return [line.strip() for line in f if line.strip()]


def load_model_and_classes() -> None:
    global _model, _class_names
    if _model is not None and _class_names:
        return
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Model file not found: {MODEL_PATH}. "
            "Run train_model.py first to create the saved model."
        )
    _model = tf.keras.models.load_model(str(MODEL_PATH))
    _class_names = _load_class_names()


def _prepare_image(image: Image.Image) -> np.ndarray:
    image = image.convert('RGB')
    image = image.resize((IMG_SIZE, IMG_SIZE))
    arr = np.asarray(image).astype('float32') / 255.0
    return np.expand_dims(arr, 0)


def predict_image_bytes(image_bytes: bytes) -> Dict[str, object]:
    load_model_and_classes()
    image = Image.open(io.BytesIO(image_bytes))
    image_tensor = _prepare_image(image)

    predictions = _model.predict(image_tensor, verbose=0)[0]
    best_index = int(np.argmax(predictions))
    class_name = _class_names[best_index]
    confidence = float(predictions[best_index]) * 100.0

    return {
        'class': class_name,
        'confidence': round(confidence, 2),
        'scores': {name: round(float(score) * 100.0, 2) for name, score in zip(_class_names, predictions)}
    }


def get_class_names() -> list[str]:
    load_model_and_classes()
    return _class_names
