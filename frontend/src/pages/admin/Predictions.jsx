import { useEffect, useState } from "react";

import { fetchPredictions } from "../../api/predictionApi";
import { fetchMenu } from "../../api/menuApi";

import { PredictionChart } from "../../components/predictions/PredictionChart";
import { Loader } from "../../components/common/Loader";

import { Badge } from "../../components/ui/badge";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

export default function Predictions() {

  const [predictions, setPredictions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadPredictions() {

      try {

        const [predictionData, menuItems] = await Promise.all([
          fetchPredictions(),
          fetchMenu()
        ]);

        if (!Array.isArray(predictionData)) {
          setPredictions([]);
          return;
        }

        // Create itemId → itemName map
        const itemNameMap = {};
        menuItems.forEach(item => {
          itemNameMap[item.id] = item.name;
        });

        const normalized = predictionData.map((item) => {

          const filteredHours = (item.hourly_predictions || []).filter(
            (h) => h.hour >= 9 && h.hour <= 15
          );

          const totalDemand = filteredHours.reduce(
            (sum, h) => sum + (h.predicted_demand || 0),
            0
          );

          return {
            itemId: item.item_id,
            itemName: itemNameMap[item.item_id] || `Item ${item.item_id}`,
            predictedDemand: totalDemand,
            confidence: 90 // placeholder since backend doesn't provide it
          };

        });

        setPredictions(normalized);

      } catch (error) {

        console.error("Failed to load predictions", error);
        setPredictions([]);

      } finally {

        setLoading(false);

      }

    }

    loadPredictions();

  }, []);

  if (loading) return <Loader />;

  return (
    <div className="space-y-6 animate-fade-in">

      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Demand Predictions
        </h1>

        <p className="text-sm text-muted-foreground">
          AI-generated demand forecasts (9 AM – 3 PM)
        </p>
      </div>

      {/* Chart */}
      <PredictionChart predictions={predictions} />

      {/* Table */}
      <div className="card-elevated overflow-hidden">

        <Table>

          <TableHeader>
            <TableRow>
              <TableHead>Item</TableHead>
              <TableHead>Predicted Demand (9–3)</TableHead>
              <TableHead>Confidence</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>

            {predictions.length === 0 ? (

              <TableRow>
                <TableCell
                  colSpan={3}
                  className="text-center text-muted-foreground py-6"
                >
                  No predictions available
                </TableCell>
              </TableRow>

            ) : (

              predictions.map((p) => (

                <TableRow key={p.itemId}>

                  <TableCell className="font-medium">
                    {p.itemName}
                  </TableCell>

                  <TableCell>
                    {p.predictedDemand} units
                  </TableCell>

                  <TableCell>
                    <Badge
                      variant={p.confidence >= 85 ? "default" : "secondary"}
                    >
                      {p.confidence}%
                    </Badge>
                  </TableCell>

                </TableRow>

              ))

            )}

          </TableBody>

        </Table>

      </div>

    </div>
  );
}