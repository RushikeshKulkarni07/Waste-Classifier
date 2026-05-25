import os
from pathlib import Path
import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.callbacks import ModelCheckpoint, EarlyStopping

BASE_DIR = Path(__file__).resolve().parent
DATA_DIR = BASE_DIR / "garbage-classification" / "Garbage classification"
MODEL_PATH = BASE_DIR / "waste_classifier.h5"
CLASS_NAMES_PATH = BASE_DIR / "class_names.txt"
IMG_SIZE = 128
BATCH_SIZE = 32
EPOCHS = 10


def build_model(num_classes: int) -> tf.keras.Model:
    model = models.Sequential([
        layers.Conv2D(32, (3, 3), activation='relu', input_shape=(IMG_SIZE, IMG_SIZE, 3)),
        layers.MaxPooling2D(2, 2),
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.MaxPooling2D(2, 2),
        layers.Conv2D(128, (3, 3), activation='relu'),
        layers.MaxPooling2D(2, 2),
        layers.Flatten(),
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.4),
        layers.Dense(num_classes, activation='softmax')
    ])
    model.compile(optimizer='adam', loss='categorical_crossentropy', metrics=['accuracy'])
    return model


def train_and_save():
    if not DATA_DIR.exists() or not any(DATA_DIR.iterdir()):
        raise FileNotFoundError(
            f"Dataset directory not found or empty: {DATA_DIR}\n" \
            "Please unzip the dataset into the 'garbage-classification/Garbage classification' folder."
        )

    train_gen = ImageDataGenerator(
        rescale=1.0 / 255.0,
        validation_split=0.2,
        horizontal_flip=True,
        zoom_range=0.2
    )

    train_data = train_gen.flow_from_directory(
        str(DATA_DIR),
        target_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        subset='training',
        seed=42
    )

    val_data = train_gen.flow_from_directory(
        str(DATA_DIR),
        target_size=(IMG_SIZE, IMG_SIZE),
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        subset='validation',
        seed=42
    )

    class_names = list(train_data.class_indices.keys())
    print("Classes:", class_names)

    model = build_model(len(class_names))
    model.summary()

    checkpoint = ModelCheckpoint(
        str(MODEL_PATH), save_best_only=True, monitor='val_accuracy', mode='max'
    )
    early_stop = EarlyStopping(monitor='val_loss', patience=3, restore_best_weights=True)

    model.fit(
        train_data,
        validation_data=val_data,
        epochs=EPOCHS,
        callbacks=[checkpoint, early_stop]
    )

    model.save(str(MODEL_PATH))
    with open(CLASS_NAMES_PATH, 'w', encoding='utf-8') as f:
        f.write('\n'.join(class_names))

    print(f"Model saved to: {MODEL_PATH}")
    print(f"Class names saved to: {CLASS_NAMES_PATH}")


if __name__ == '__main__':
    train_and_save()
