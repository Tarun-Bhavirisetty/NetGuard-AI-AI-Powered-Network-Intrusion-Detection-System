from sklearn.ensemble import RandomForestClassifier
import numpy as np
from app.ml.dataset_loader import dataset_loader

class MLModel:
    def __init__(self):
        self.model = RandomForestClassifier(n_estimators=100, random_state=42)
        self.is_trained = False

    def train(self):
        df = dataset_loader.load_dataset("SYNTHETIC")
        X = df[["src_port", "dst_port", "packet_size"]]
        y = df["label"]
        self.model.fit(X, y)
        self.is_trained = True
        print("ML Model trained successfully.")

    def predict(self, features: list) -> tuple[int, float]:
        """
        features: [src_port, dst_port, packet_size]
        Returns: (prediction, probability)
        """
        if not self.is_trained:
            self.train()
        
        import pandas as pd
        features_df = pd.DataFrame([features], columns=["src_port", "dst_port", "packet_size"])
        pred = self.model.predict(features_df)[0]
        prob = self.model.predict_proba(features_df)[0][pred]
        return int(pred), float(prob)

ml_model = MLModel()
# Trigger initial training
ml_model.train()
