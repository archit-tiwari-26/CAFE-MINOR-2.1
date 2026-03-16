import { formatPrice } from "../../utils/helpers";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Plus, AlertTriangle } from "lucide-react";
import { motion } from "framer-motion";

export function MenuItemCard({ item, onAddToCart, showAddButton = true }) {
  const hasDiscount = item.discount && item.discount > 0;

  const discountedPrice = hasDiscount
    ? item.price * (1 - (item.discount ?? 0) / 100)
    : item.price;

  const outOfStock = item.stock <= 0;
  const lowStock = item.stock > 0 && item.stock <= 5;

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className={`card-elevated p-4 transition-all ${
        outOfStock ? "opacity-60" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="font-display font-semibold text-foreground truncate">
            {item.name}
          </h3>

          <div className="mt-1 flex items-center gap-2">
            {hasDiscount ? (
              <>
                <span className="text-lg font-bold text-primary">
                  {formatPrice(discountedPrice)}
                </span>
                <span className="text-sm text-muted-foreground line-through">
                  {formatPrice(item.price)}
                </span>
              </>
            ) : (
              <span className="text-lg font-bold text-foreground">
                {formatPrice(item.price)}
              </span>
            )}
          </div>

          <div className="mt-2 flex items-center gap-2">
            {outOfStock ? (
              <Badge variant="destructive" className="text-xs">
                Out of Stock
              </Badge>
            ) : lowStock ? (
              <Badge
                variant="outline"
                className="gap-1 border-warning text-warning text-xs"
              >
                <AlertTriangle className="h-3 w-3" /> {item.stock} left
              </Badge>
            ) : (
              <span className="text-xs text-muted-foreground">
                {item.stock} in stock
              </span>
            )}

            {hasDiscount && (
              <Badge className="bg-accent text-accent-foreground text-xs">
                {item.discount}% OFF
              </Badge>
            )}
          </div>
        </div>

        {showAddButton && !outOfStock && (
          <Button size="sm" onClick={() => onAddToCart?.(item)} className="shrink-0">
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        )}
      </div>
    </motion.div>
  );
}