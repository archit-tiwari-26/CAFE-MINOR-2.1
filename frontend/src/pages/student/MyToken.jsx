import { useEffect, useState } from "react";

import { fetchMyOrders } from "../../api/orderApi";

import { TokenCard } from "../../components/orders/TokenCard";
import { Ticket } from "lucide-react";

export default function MyToken() {

  const [orders, setOrders] = useState([]);

  useEffect(() => {

    async function loadTokens() {

      try {

        const data = await fetchMyOrders();

        // Only keep pending tokens
        const pending = data.filter(order => order.status === "pending");

        setOrders(pending);

      } catch (err) {

        console.error("Failed to fetch tokens", err);

      }

    }

    loadTokens();

  }, []);

  return (
    <div className="space-y-4 animate-fade-in">

      <h1 className="font-display text-xl font-bold text-foreground">
        My Token
      </h1>

      {orders.length > 0 ? (

        orders.map(order => (
          <TokenCard key={order.id} order={order} />
        ))

      ) : (

        <div className="card-elevated p-12 text-center">

          <Ticket className="mx-auto h-12 w-12 text-muted-foreground/40" />

          <p className="mt-3 text-muted-foreground">
            No active token
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Place an order from the menu to get a token
          </p>

        </div>

      )}

    </div>
  );

}