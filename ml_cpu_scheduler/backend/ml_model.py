import pandas as pd
from sklearn.ensemble import RandomForestClassifier
import joblib
import os

MODEL_PATH = "scheduler_model.pkl"

def train_model():
    # Hardcoded dummy training data to fulfill requirements
    data = {
        'num_processes': [5, 3, 6, 4, 10, 2, 8, 7],
        'avg_burst_time': [4.5, 8.0, 2.5, 5.0, 1.2, 10.0, 3.5, 6.0],
        'arrival_distribution': [1.2, 0.5, 2.5, 0.8, 3.0, 0.2, 1.5, 1.0],
        'best_algorithm': ['SJF', 'FCFS', 'RR', 'Priority', 'RR', 'FCFS', 'SJF', 'Priority']
    }
    df = pd.DataFrame(data)
    
    X = df[['num_processes', 'avg_burst_time', 'arrival_distribution']]
    y = df['best_algorithm']
    
    clf = RandomForestClassifier(n_estimators=10, random_state=42)
    clf.fit(X, y)
    
    joblib.dump(clf, MODEL_PATH)
    return "Model trained successfully."

def predict_best_algorithm(num_processes, avg_burst_time, arrival_distribution):
    if not os.path.exists(MODEL_PATH):
        train_model()
    
    clf = joblib.load(MODEL_PATH)
    prediction = clf.predict([[num_processes, avg_burst_time, arrival_distribution]])
    return prediction[0]

if __name__ == "__main__":
    train_model()
    print("Model ready.")
