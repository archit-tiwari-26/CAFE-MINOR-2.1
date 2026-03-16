import { useEffect, useState } from "react";

import { fetchMyOrders } from "../../api/orderApi";

import { OrderCard } from "../../components/orders/OrderCard";
import { Loader } from "../../components/common/Loader";

import { History } from "lucide-react";

export default function OrderHistory() {

  const [orders, setOrders] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadHistory() {

      try {
        const data = await fetchMyOrders();
        setOrders(data);
      } catch (error) {
        console.error("Failed to fetch order history", error);
      } finally {
        setLoading(false);
      }

    }

    loadHistory();

  }, []);


  if (loading) return <Loader />;


  return (
    <div className="space-y-4 animate-fade-in">

      <h1 className="font-display text-xl font-bold text-foreground">
        Order History
      </h1>


      {orders.length === 0 ? (

        <div className="card-elevated p-12 text-center">

          <History className="mx-auto h-12 w-12 text-muted-foreground/40" />

          <p className="mt-3 text-muted-foreground">
            No order history
          </p>

        </div>

      ) : (

        <div className="grid gap-3">

          {orders.map(order => (

            <OrderCard
              key={order.id}
              order={order}
            />

          ))}

        </div>

      )}

    </div>
  );
}