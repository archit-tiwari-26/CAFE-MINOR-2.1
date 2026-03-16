
import { useEffect, useState } from "react";

import { useMenu } from "../../contexts/MenuContext";
import { useOrders } from "../../contexts/OrderContext";

import { fetchMenu } from "../../api/menuApi";
import { createOrder } from "../../api/orderApi";

import { MenuItemCard } from "../../components/menu/MenuItemCard";

import { Button } from "../../components/ui/button";
import { Badge } from "../../components/ui/badge";
import { Loader } from "../../components/common/Loader";

import {
  ShoppingCart,
  X,
  Minus,
  Plus
} from "lucide-react";

import { toast } from "sonner";

import { formatPrice } from "../../utils/helpers";

import { motion, AnimatePresence } from "framer-motion";

import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "../../components/ui/sheet";

export default function StudentMenu() {

  const {
    menuItems,
    setMenuItems,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    cartTotal,
    cartCount
  } = useMenu();

  const { setActiveToken } = useOrders();

  const [loading, setLoading] = useState(true);


  useEffect(() => {

    async function loadMenu() {
      try {
        const items = await fetchMenu();
        setMenuItems(items);
      } catch {
        toast.error("Failed to load menu");
      } finally {
        setLoading(false);
      }
    }

    loadMenu();

  }, [setMenuItems]);



  const handlePlaceOrder = async () => {

    if (cart.length === 0) return;

    try {

      const items = cart.map(c => ({
        item_id: c.menuItem.id,
        quantity: c.quantity
      }));

      const order = await createOrder(items);

      setActiveToken({
  orderId: order.order_id,
  token: order.pickup_token,
  total: order.total_price
});

      clearCart();

      toast.success(`Token #${order.pickup_token} — Order placed successfully!`);

    } catch {

      toast.error("Could not place order");

    }

  };


  if (loading) return <Loader />;


  return (
    <div className="space-y-4 animate-fade-in">

      <div className="flex items-center justify-between">

        <div>
          <h1 className="font-display text-xl font-bold text-foreground">
            Menu
          </h1>

          <p className="text-xs text-muted-foreground">
            {menuItems.filter(i => i.stock > 0).length} items available
          </p>
        </div>


        <Sheet>

          <SheetTrigger asChild>

            <Button size="sm" className="relative gap-1.5">

              <ShoppingCart className="h-4 w-4" />
              Cart

              {cartCount > 0 && (
                <Badge className="absolute -right-1.5 -top-1.5 h-5 w-5 rounded-full p-0 flex items-center justify-center text-[10px]">
                  {cartCount}
                </Badge>
              )}

            </Button>

          </SheetTrigger>


          <SheetContent className="flex flex-col">

            <SheetHeader>
              <SheetTitle className="font-display">
                Your Cart
              </SheetTitle>
            </SheetHeader>


            <div className="flex-1 overflow-y-auto py-4 space-y-3">

              {cart.length === 0 ? (

                <p className="text-center text-sm text-muted-foreground py-8">
                  Your cart is empty
                </p>

              ) : (

                <AnimatePresence>

                  {cart.map((item) => (

                    <motion.div
                      key={item.menuItem.id}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="flex items-center justify-between rounded-lg bg-secondary p-3"
                    >

                      <div className="min-w-0 flex-1">

                        <p className="text-sm font-medium truncate text-foreground">
                          {item.menuItem.name}
                        </p>

                        <p className="text-xs text-muted-foreground">
                          {formatPrice(item.menuItem.price)} each
                        </p>

                      </div>


                      <div className="flex items-center gap-2">

                        <Button
                          size="icon"
                          variant="outline"
                          className="h-7 w-7"
                          onClick={() =>
                            updateCartQuantity(
                              item.menuItem.id,
                              item.quantity - 1
                            )
                          }
                        >
                          <Minus className="h-3 w-3" />
                        </Button>


                        <span className="w-6 text-center text-sm font-medium">
                          {item.quantity}
                        </span>


                        <Button
                          size="icon"
                          variant="outline"
                          className="h-7 w-7"
                          onClick={() =>
                            updateCartQuantity(
                              item.menuItem.id,
                              item.quantity + 1
                            )
                          }
                        >
                          <Plus className="h-3 w-3" />
                        </Button>


                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-7 w-7 text-destructive"
                          onClick={() =>
                            removeFromCart(item.menuItem.id)
                          }
                        >
                          <X className="h-3 w-3" />
                        </Button>

                      </div>

                    </motion.div>

                  ))}

                </AnimatePresence>

              )}

            </div>


            {cart.length > 0 && (

              <div className="border-t pt-4 space-y-3">

                <div className="flex justify-between font-display font-bold text-lg">
                  <span>Total</span>
                  <span className="text-primary">
                    {formatPrice(cartTotal)}
                  </span>
                </div>


                <Button
                  className="w-full"
                  size="lg"
                  onClick={handlePlaceOrder}
                >
                  Place Order
                </Button>

              </div>

            )}

          </SheetContent>

        </Sheet>

      </div>


      <div className="grid gap-3">

        {menuItems.map((item) => (

          <MenuItemCard
            key={item.id}
            item={item}
            onAddToCart={addToCart}
          />

        ))}

      </div>

    </div>
  );
}

