import { Badge } from "../ui/badge";
import { motion } from "framer-motion";
import { Ticket, Clock } from "lucide-react";

export function TokenCard({ order }) {

  if (!order) return null;

  const isCollected = order.status === "collected";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="card-elevated overflow-hidden"
    >
      <div className="gradient-primary p-6 text-center">
        <Ticket className="mx-auto h-10 w-10 text-primary-foreground mb-2" />

        <p className="text-sm font-medium text-primary-foreground/80">
          Your Token
        </p>

        <p className="font-display text-4xl font-bold text-primary-foreground">
          #{order.pickup_token}
        </p>
      </div>

      <div className="p-4 space-y-3">

        {/* Status */}
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Status</span>

          <Badge
            variant={isCollected ? "default" : "secondary"}
            className={isCollected ? "bg-success" : ""}
          >
            {isCollected ? "Collected" : "Waiting"}
          </Badge>
        </div>

        {/* Items */}
        {order.items?.length > 0 && (
          <div className="border-t pt-3 space-y-1">
            {order.items.map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-foreground">
                  {item.quantity}× {item.name}
                </span>

                <span className="text-muted-foreground">
                  ₹{(item.price * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Total */}
        <div className="flex items-center justify-between border-t pt-3">
          <span className="font-semibold text-foreground">Total</span>

          <span className="font-display font-bold text-lg text-primary">
            ₹{Number(order.total_price || 0).toFixed(2)}
          </span>
        </div>

        {/* Date + Time */}
        {order.created_at && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            Ordered on{" "}
            {new Date(order.created_at).toLocaleString("en-IN", {
              day: "numeric",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        )}

      </div>
    </motion.div>
  );
}