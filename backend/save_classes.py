from tensorflow.keras.preprocessing.image import ImageDataGenerator
import json

datagen = ImageDataGenerator(rescale=1./255)

train_data = datagen.flow_from_directory(
    "PlantVillage",
    target_size=(224,224),
    batch_size=32,
    class_mode="categorical"
)

with open("class_names.json", "w") as f:
    json.dump(list(train_data.class_indices.keys()), f)

print("Class Names Saved")