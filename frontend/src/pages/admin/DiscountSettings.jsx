import { useState, useEffect } from "react";

import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";

import { toast } from "sonner";

import { BadgePercent, Info, Zap } from "lucide-react";

import {
  fetchDiscountSettings,
  updateDiscountSettings,
  applyDiscountNow
} from "../../api/discountApi";


export default function DiscountSettings() {

  const [discountPercent, setDiscountPercent] = useState(10);
  const [minStockPercent, setMinStockPercent] = useState(50);

  const [saving, setSaving] = useState(false);
  const [applying, setApplying] = useState(false);
  const [loading, setLoading] = useState(true);


  /* ===============================
     LOAD EXISTING SETTINGS
  =============================== */

  useEffect(() => {

    async function loadSettings() {

      try {

        const data = await fetchDiscountSettings();

        if (data) {
          setDiscountPercent(data.discount_percent ?? 10);
          setMinStockPercent(data.sales_threshold_percent ?? 50);
        }

      } catch (err) {

        toast.error("Failed to load discount settings");

      } finally {

        setLoading(false);

      }

    }

    loadSettings();

  }, []);


  /* ===============================
     SAVE SETTINGS
  =============================== */

  const handleSave = async () => {

    try {

      setSaving(true);

     await updateDiscountSettings({
  sales_threshold_percent: minStockPercent,
  discount_percent: discountPercent
});

      toast.success(
        `${discountPercent}% discount will apply when more than ${minStockPercent}% stock remains after 3 PM`
      );

    } catch (err) {

      toast.error("Failed to save settings");

    } finally {

      setSaving(false);

    }

  };


  /* ===============================
     APPLY DISCOUNT IMMEDIATELY
  =============================== */

  const handleApplyNow = async () => {

    try {

      setApplying(true);

      await applyDiscountNow();

      toast.success("Dynamic discount applied successfully");

    } catch (err) {

      toast.error("Failed to apply discount");

    } finally {

      setApplying(false);

    }

  };


  if (loading) {
    return (
      <div className="p-6 text-muted-foreground">
        Loading discount settings...
      </div>
    );
  }


  return (
    <div className="space-y-6 animate-fade-in">

      <div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Discount Settings
        </h1>

        <p className="text-sm text-muted-foreground">
          Configure automatic discount rules
        </p>
      </div>

      <div className="card-elevated p-6 max-w-md space-y-6">

        <div className="flex items-start gap-3 rounded-lg bg-primary/5 p-4">
          <Info className="h-5 w-5 text-primary mt-0.5 shrink-0" />

          <p className="text-sm text-foreground">
            After <strong>3:00 PM</strong>, if more than <strong>Y%</strong> of
            stock remains for an item, apply <strong>X%</strong> discount
            automatically.
          </p>
        </div>


        <div className="space-y-4">

          <div className="space-y-2">
            <Label htmlFor="discount">Discount Percentage (X%)</Label>

            <div className="relative">

              <Input
                id="discount"
                type="number"
                min={0}
                max={100}
                value={discountPercent}
                onChange={(e) =>
                  setDiscountPercent(parseInt(e.target.value) || 0)
                }
              />

              <BadgePercent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

            </div>
          </div>


          <div className="space-y-2">
            <Label htmlFor="stock">Minimum Remaining Stock (Y%)</Label>

            <div className="relative">

              <Input
                id="stock"
                type="number"
                min={0}
                max={100}
                value={minStockPercent}
                onChange={(e) =>
                  setMinStockPercent(parseInt(e.target.value) || 0)
                }
              />

              <BadgePercent className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />

            </div>
          </div>

        </div>


        {/* ACTION BUTTONS */}

        <div className="flex gap-3">

          <Button
            onClick={handleSave}
            disabled={saving}
            className="flex-1"
          >
            {saving ? "Saving..." : "Save Settings"}
          </Button>

          <Button
            onClick={handleApplyNow}
            disabled={applying}
            variant="secondary"
            className="flex-1 flex items-center gap-2"
          >
            <Zap className="h-4 w-4" />
            {applying ? "Applying..." : "Apply Now"}
          </Button>

        </div>

      </div>

    </div>
  );

}