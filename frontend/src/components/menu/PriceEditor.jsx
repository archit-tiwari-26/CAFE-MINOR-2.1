import { useState } from "react";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Check, X } from "lucide-react";

export function PriceEditor({ currentPrice, onSave }) {

  const price = Number(currentPrice) || 0;

  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(price.toString());

  if (!editing) {
    return (
      <button
        onClick={() => {
          setValue(price.toString());
          setEditing(true);
        }}
        className="text-sm font-medium text-foreground hover:text-primary transition-colors cursor-pointer"
      >
        ₹{price.toFixed(2)}
      </button>
    );
  }

  return (
    <div className="flex items-center gap-1">

      <Input
        type="number"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        className="h-7 w-24 text-sm"
        min={0}
        step={0.5}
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