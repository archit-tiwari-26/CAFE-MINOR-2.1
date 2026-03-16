import { useEffect, useState } from "react";

import { useOrders } from "../../contexts/OrderContext";
import { fetchAdminOrders, updateOrderStatus } from "../../api/orderApi";

import { OrderCard } from "../../components/orders/OrderCard";
import { Loader } from "../../components/common/Loader";

import { toast } from "sonner";

import { AnimatePresence } from "framer-motion";
import { ClipboardList } from "lucide-react";

export default function AdminOrders() {
  const { orders, setOrders } = useOrders();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadOrders() {
      try {
        const data = await fetchAdminOrders();
        setOrders(data);
      } catch {
        toast.error("Failed to load orders");
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [setOrders]);

  const handleCollect = async (orderId) => {
    try {
      const updated = await updateOrderStatus(orderId, "collected");

      setOrders((prev) =>
        prev.map((o) => (o.id === orderId ? updated : o))
      );

      toast.success("Order marked as collected");
    } catch {
      toast.error("Failed to update order");
    }
  };

  const handleDelete = (orderId) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));

    toast.error("Order removed");
  };

  if (loading) return <Loader />;

  const activeOrders = orders.filter((o) => o.status !== "collected");

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Active Orders
        </h1>

        <p className="text-sm text-muted-foreground">
          {activeOrders.length} orders pending
        </p>
      </div>

      {activeOrders.length === 0 ? (
        <div className="card-elevated p-12 text-center">
          <ClipboardList className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <p className="mt-3 text-muted-foreground">No active orders</p>
        </div>
      ) : (
        <div className="grid gap-3">
          <AnimatePresence>
            {activeOrders.map((order) => (
              <OrderCard
                key={order.id}
                order={order}
                isAdmin
                onCollect={handleCollect}
                onDelete={handleDelete}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}