import { formatTime } from "../../utils/helpers";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Check, Trash2, Clock } from "lucide-react";
import { motion } from "framer-motion";

export function OrderCard({ order, onCollect, onDelete, isAdmin = false }) {

  if (!order) return null;

  const statusColors = {
    pending: "bg-warning/10 text-warning border-warning/20",
    ready: "bg-info/10 text-info border-info/20",
    collected: "bg-success/10 text-success border-success/20",
    cancelled: "bg-destructive/10 text-destructive border-destructive/20",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="card-elevated p-4"
    >
      <div className="flex items-start justify-between">

        <div>

          {/* Token */}
          <div className="flex items-center gap-2">
            <span className="font-display text-lg font-bold text-primary">
              #{order.pickup_token}
            </span>

            <Badge
              variant="outline"
              className={statusColors[order.status] || ""}
            >
              {order.status}
            </Badge>
          </div>

          {/* Items */}
          {order.items?.length > 0 && (
            <div className="mt-2 space-y-0.5">
              {order.items.map((item, i) => (
                <p key={i} className="text-sm text-foreground">
                  {item.quantity}× {item.name}
                </p>
              ))}
            </div>
          )}

          {/* Total */}
          <div className="mt-2 font-semibold text-primary">
            Total: ₹{Number(order.total_price || 0).toFixed(2)}
          </div>

          {/* Time */}
          {order.created_at && (
            <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {formatTime(order.created_at)}
            </div>
          )}

        </div>

        {/* Admin buttons */}
        {isAdmin && order.status !== "collected" && (
          <div className="flex gap-1.5">

            <Button
              size="sm"
              variant="outline"
              onClick={() => onCollect?.(order.id)}
              className="gap-1"
            >
              <Check className="h-3.5 w-3.5" />
              Collect
            </Button>

            <Button
              size="sm"
              variant="ghost"
              onClick={() => onDelete?.(order.id)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>

          </div>
        )}

      </div>
    </motion.div>
  );
}