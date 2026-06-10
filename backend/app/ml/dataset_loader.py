import pandas as pd
import numpy as np

class DatasetLoader:
    """
    Extensible architecture to import standard datasets
    like CICIDS2017 or UNSW-NB15 in the future.
    """
    def __init__(self):
        self.supported_datasets = ["CICIDS2017", "UNSW-NB15", "SYNTHETIC"]

    def load_dataset(self, name: str, filepath: str = None) -> pd.DataFrame:
        if name not in self.supported_datasets:
            raise ValueError(f"Dataset {name} not supported.")
        
        if name == "SYNTHETIC":
            return self._generate_synthetic_dataset()
        
        # Future implementation for real datasets
        return pd.read_csv(filepath)

    def validate_dataset(self, df: pd.DataFrame) -> bool:
        required_cols = ["src_port", "dst_port", "packet_size", "label"]
        return all(col in df.columns for col in required_cols)

    def _generate_synthetic_dataset(self) -> pd.DataFrame:
        # Generate 1000 normal packets and 200 malicious ones
        np.random.seed(42)
        normal = pd.DataFrame({
            "src_port": np.random.randint(1024, 65535, 1000),
            "dst_port": np.random.choice([80, 443, 53], 1000),
            "packet_size": np.random.normal(500, 100, 1000),
            "label": 0
        })
        malicious = pd.DataFrame({
            "src_port": np.random.randint(1024, 65535, 200),
            "dst_port": np.random.choice([22, 3306, 21], 200),
            "packet_size": np.random.normal(1200, 50, 200), # larger packets
            "label": 1
        })
        return pd.concat([normal, malicious]).sample(frac=1).reset_index(drop=True)

dataset_loader = DatasetLoader()
