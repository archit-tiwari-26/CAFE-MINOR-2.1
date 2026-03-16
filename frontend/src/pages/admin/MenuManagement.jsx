import { useEffect, useState } from "react";

import { useMenu } from "../../contexts/MenuContext";

import {
  fetchMenu,
  updatePrice,
  updateStock,
  addMenuItem as addItem,
  deleteItem,
} from "../../api/menuApi";

import { StockEditor } from "../../components/menu/StockEditor";
import { PriceEditor } from "../../components/menu/PriceEditor";

import { Badge } from "../../components/ui/badge";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";

import { Loader } from "../../components/common/Loader";

import { toast } from "sonner";

import { Plus, Trash2 } from "lucide-react";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/ui/table";

export default function MenuManagement() {

  const { menuItems, setMenuItems } = useMenu();

  const [loading, setLoading] = useState(true);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");


  useEffect(() => {

    async function loadMenu() {

      try {

        const items = await fetchMenu();

        // map backend current_stock → frontend stock
        const formatted = items.map((item) => ({
          ...item,
          stock: item.current_stock,
        }));

        setMenuItems(formatted);

      } catch {

        toast.error("Failed to load menu");

      } finally {

        setLoading(false);

      }

    }

    loadMenu();

  }, [setMenuItems]);


  /* ------------------------------
     ADD ITEM
  ------------------------------ */

  const handleAddItem = async () => {

    if (!name || !price || !stock) {
      toast.error("Please fill all fields");
      return;
    }

    try {

      const newItem = await addItem({
        name,
        price: Number(price),
        initial_stock: Number(stock),
      });

      setMenuItems((prev) => [
        ...prev,
        { ...newItem, stock: newItem.current_stock }
      ]);

      setName("");
      setPrice("");
      setStock("");

      toast.success("Item added successfully");

    } catch {

      toast.error("Failed to add item");

    }

  };


  /* ------------------------------
     UPDATE PRICE
  ------------------------------ */

  const handlePriceUpdate = async (id, price) => {

    try {

      const updated = await updatePrice(id, price);

      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...updated, stock: updated.current_stock }
            : item
        )
      );

      toast.success(`Price updated — ₹${price.toFixed(2)}`);

    } catch {

      toast.error("Failed to update price");

    }

  };


  /* ------------------------------
     UPDATE STOCK
  ------------------------------ */

  const handleStockUpdate = async (id, stock) => {

    try {

      const updated = await updateStock(id, stock);

      setMenuItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...updated, stock: updated.current_stock }
            : item
        )
      );

      toast.success(`Stock updated — ${stock}`);

    } catch {

      toast.error("Failed to update stock");

    }

  };


  /* ------------------------------
     DELETE ITEM
  ------------------------------ */

  const handleDelete = async (id) => {

    try {

      await deleteItem(id);

      setMenuItems((prev) =>
        prev.filter((item) => item.id !== id)
      );

      toast.success("Item deleted");

    } catch {

      toast.error("Failed to delete item");

    }

  };


  if (loading) return <Loader />;


  return (

    <div className="space-y-6 animate-fade-in">

      <div>

        <h1 className="font-display text-2xl font-bold text-foreground">
          Menu Management
        </h1>

        <p className="text-sm text-muted-foreground">
          Add, update or remove menu items
        </p>

      </div>


      {/* ADD ITEM */}

      <div className="card-elevated p-4 flex gap-3 flex-wrap">

        <Input
          placeholder="Item name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="max-w-xs"
        />

        <Input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="max-w-30"
        />

        <Input
          type="number"
          placeholder="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="max-w-30"
        />

        <Button onClick={handleAddItem} className="gap-2">

          <Plus className="h-4 w-4" />

          Add Item

        </Button>

      </div>


      {/* MENU TABLE */}

      <div className="card-elevated overflow-hidden">

        <Table>

          <TableHeader>

            <TableRow>

              <TableHead>Item</TableHead>
              <TableHead>Price</TableHead>
              <TableHead>Stock</TableHead>
              <TableHead>Status</TableHead>
              <TableHead></TableHead>

            </TableRow>

          </TableHeader>


          <TableBody>

            {menuItems.map((item) => (

              <TableRow key={item.id}>

                <TableCell className="font-medium">
                  {item.name}
                </TableCell>


                <TableCell>

                  <PriceEditor
                    currentPrice={item.price}
                    onSave={(p) => handlePriceUpdate(item.id, p)}
                  />

                </TableCell>


                <TableCell>

                  <StockEditor
                    currentStock={item.stock}
                    onSave={(s) => handleStockUpdate(item.id, s)}
                  />

                </TableCell>


                <TableCell>

                  {item.stock === 0 ? (

                    <Badge variant="destructive">
                      Out of Stock
                    </Badge>

                  ) : item.stock <= 5 ? (

                    <Badge
                      variant="outline"
                      className="border-warning text-warning"
                    >
                      Low
                    </Badge>

                  ) : (

                    <Badge variant="secondary">
                      In Stock
                    </Badge>

                  )}

                </TableCell>


                <TableCell>

                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => handleDelete(item.id)}
                  >

                    <Trash2 className="h-4 w-4 text-destructive" />

                  </Button>

                </TableCell>

              </TableRow>

            ))}

          </TableBody>

        </Table>

      </div>

    </div>

  );

}