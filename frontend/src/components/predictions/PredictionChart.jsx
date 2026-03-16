import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from "recharts";

export function PredictionChart({ predictions = [] }) {

  // Normalize backend data formats
  const data = (predictions || []).map((p) => {

    const itemName = p.itemName || p.name || "Item";
    const demand = p.predictedDemand ?? p.predicted_demand ?? 0;
    const confidence = p.confidence ?? 0;

    return {
      name:
        itemName.length > 12
          ? itemName.slice(0, 12) + "…"
          : itemName,
      demand,
      confidence,
    };

  });

  if (data.length === 0) {
    return (
      <div className="card-elevated p-6 text-center text-muted-foreground">
        No prediction data available
      </div>
    );
  }

  return (
    <div className="card-elevated p-4">
      <h3 className="font-display font-semibold text-foreground mb-4">
        Predicted Demand
      </h3>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={data}
            margin={{ top: 5, right: 20, left: 0, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              className="stroke-border"
            />

            <XAxis
              dataKey="name"
              className="text-xs fill-muted-foreground"
            />

            <YAxis className="text-xs fill-muted-foreground" />

            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />

            <Bar dataKey="demand" radius={[6, 6, 0, 0]}>
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={`hsl(24, 90%, ${45 + index * 3}%)`}
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}