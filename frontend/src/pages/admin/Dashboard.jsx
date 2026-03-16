import { useEffect, useState } from "react";
import { ShoppingBag, Clock, Package, TrendingUp } from "lucide-react";
import { motion } from "framer-motion";

import { getDashboardStats } from "../../api/adminApi";

export default function AdminDashboard() {

  const [stats, setStats] = useState([]);

  useEffect(() => {

    async function loadStats() {

      try {

        const data = await getDashboardStats();

        console.log("Dashboard API:", data);

        setStats([
          {
            label: "Total Orders Today",
            value: data.total_orders_today ?? 0,
            icon: <ShoppingBag className="h-5 w-5" />,
          },
          {
            label: "Pending Orders",
            value: data.pending_orders ?? 0,
            icon: <Clock className="h-5 w-5" />,
          },
          {
            label: "Low Stock Items",
            value: data.low_stock_items?.length ?? 0,
            icon: <Package className="h-5 w-5" />,
          },
          {
            label: "Revenue Today",
            value: `₹${Number(data.revenue_today ?? 0).toFixed(2)}`,
            icon: <TrendingUp className="h-5 w-5" />,
          },
        ]);

      } catch (error) {

        console.error("Failed to load dashboard stats", error);

      }

    }

    loadStats();

  }, []);


  return (
    <div className="space-y-6 animate-fade-in">

      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Dashboard
        </h1>

        <p className="text-sm text-muted-foreground">
          Overview of your canteen operations
        </p>
      </div>


      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">

        {stats.map((stat, i) => (

          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="stat-card"
          >

            <div className="flex items-center justify-between">

              <div className="rounded-lg bg-primary/10 p-2.5 text-primary">
                {stat.icon}
              </div>

            </div>


            <div className="mt-3">

              <p className="text-2xl font-display font-bold text-foreground">
                {stat.value}
              </p>

              <p className="text-xs text-muted-foreground">
                {stat.label}
              </p>

            </div>

          </motion.div>

        ))}

      </div>


      <div className="card-elevated p-6">

        <h2 className="font-display font-semibold text-foreground mb-2">
          Quick Actions
        </h2>

        <p className="text-sm text-muted-foreground">
          Use the sidebar to manage menu items, view orders, configure discounts,
          or check demand predictions.
        </p>

      </div>

    </div>
  );

}