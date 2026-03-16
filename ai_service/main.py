from fastapi import FastAPI
import joblib
import pandas as pd
from datetime import datetime

app = FastAPI()

# Load model once
model = joblib.load("model/demand_model.joblib")

@app.get("/")
def root():
    return {"message":"AI Prediction Service Running"}


@app.get("/predict")
def predict_demand():

    now = datetime.now()

    day = now.weekday()

    predictions = []

    # Example items
    items = [1,2,3,4,5]

    for item in items:

        hourly_predictions = []

        for hour in range(8,21):

            X = pd.DataFrame({
                "item_id":[item],
                "day":[day],
                "hour":[hour]
            })

            demand = model.predict(X)[0]

            hourly_predictions.append({
                "hour":hour,
                "predicted_demand":int(demand)
            })

        predictions.append({
            "item_id":item,
            "hourly_predictions":hourly_predictions
        })

    return predictions