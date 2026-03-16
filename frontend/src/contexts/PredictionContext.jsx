import React, { createContext, useContext, useState } from "react";

const PredictionContext = createContext(undefined);

export function PredictionProvider({ children }) {
  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(false);

  return (
    <PredictionContext.Provider
      value={{ predictions, setPredictions, loading, setLoading }}
    >
      {children}
    </PredictionContext.Provider>
  );
}

export function usePredictions() {
  const context = useContext(PredictionContext);

  if (!context) {
    throw new Error("usePredictions must be used within PredictionProvider");
  }

  return context;
}