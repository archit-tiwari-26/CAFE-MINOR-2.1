import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Check, X } from "lucide-react";

export function StockEditor({ currentStock, onSave }) {

  const stock = Number(currentStock) || 0;

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(stock.toString());

  if (!editing) {
    return (
      <button
        onClick={() => {
          setValue(stock.toString());
          setEditing(true);
        }}
        className="text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
      >
        {stock}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1">

      <Input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-7 w-20 text-sm"
        min={0}
        autoFocus
      />

      <Button
        size="icon"
        variant="ghost"
        className="h-7 w-7"
        onClick={() => {
          onSave(Number(value) || 0);
          setEditing(false);
        }}
      >
        <Check className="h-3.5 w-3.5 text-success" />
      </Button>

      <Button
        size="icon"
        variant="ghost"
        className="h-7 w-7"
        onClick={() => setEditing(false)}
      >
        <X className="h-3.5 w-3.5 text-destructive" />
      </Button>

    </div>
  );
}