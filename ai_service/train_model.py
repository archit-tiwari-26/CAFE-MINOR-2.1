import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
import joblib

# Fake training dataset
data = []

for item in range(1,6):
    for day in range(7):
        for hour in range(8,21):

            demand = np.random.randint(5,50)

            data.append({
                "item_id": item,
                "day": day,
                "hour": hour,
                "demand": demand
            })

df = pd.DataFrame(data)

X = df[["item_id","day","hour"]]
y = df["demand"]

model = RandomForestRegressor()

model.fit(X,y)

joblib.dump(model,"model/demand_model.joblib")

print("Model trained and saved")