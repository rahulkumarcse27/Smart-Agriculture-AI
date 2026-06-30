import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras import layers, models
import json

IMG_SIZE = (224, 224)
BATCH_SIZE = 32

dataset_path = "PlantVillage"

datagen = ImageDataGenerator(
    rescale=1./255,
    validation_split=0.2,
    rotation_range=20,
    zoom_range=0.2,
    shear_range=0.2,
    horizontal_flip=True
)
train_data = datagen.flow_from_directory(
    dataset_path,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="training"
)

val_data = datagen.flow_from_directory(
    dataset_path,
    target_size=IMG_SIZE,
    batch_size=BATCH_SIZE,
    class_mode="categorical",
    subset="validation"
)

model = models.Sequential([
    layers.Conv2D(32, (3,3), activation="relu", input_shape=(224,224,3)),
    layers.MaxPooling2D(),

    layers.Conv2D(64, (3,3), activation="relu"),
    layers.MaxPooling2D(),

    layers.Conv2D(128, (3,3), activation="relu"),
    layers.MaxPooling2D(),

    layers.Flatten(),

layers.Dense(256, activation="relu"),
layers.Dropout(0.4),

layers.Dense(128, activation="relu"),
layers.Dropout(0.3),

layers.Dense(
    train_data.num_classes,
    activation="softmax"
)
])

model.compile(
    optimizer="adam",
    loss="categorical_crossentropy",
    metrics=["accuracy"]
)

history = model.fit(
    train_data,
    validation_data=val_data,
    epochs=15
)

model.save("plant_disease_model.h5")

print("Model Saved Successfully")

metrics = {
    "train_accuracy": float(history.history["accuracy"][-1]),
    "val_accuracy": float(history.history["val_accuracy"][-1])
}

with open("metrics.json", "w") as f:
    json.dump(metrics, f)

print("Metrics Saved")

import json

with open("class_names.json", "w") as f:
    json.dump(list(train_data.class_indices.keys()), f)

print("Class Names Saved")