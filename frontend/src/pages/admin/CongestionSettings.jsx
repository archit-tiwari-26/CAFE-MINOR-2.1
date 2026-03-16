import { useEffect, useState } from "react";

import {
  fetchCongestionSettings,
  updateCongestionSettings
} from "../../api/congestionApi";


export default function CongestionSettings() {

  const [settings, setSettings] = useState({
    max_orders: "",
    time_window_minutes: ""
  });

  const [loading, setLoading] = useState(true);


  useEffect(() => {
    loadSettings();
  }, []);


  async function loadSettings() {

    try {

      const data = await fetchCongestionSettings();

      setSettings({
        max_orders: data.max_orders,
        time_window_minutes: data.time_window_minutes
      });

    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  }


  async function handleSave() {

    try {

      await updateCongestionSettings(settings);

      alert("Congestion settings updated");

    } catch (err) {

      console.error(err);
      alert("Update failed");

    }
  }


  if (loading) {
    return <div>Loading...</div>;
  }


  return (
    <div className="p-6 max-w-lg">

      <h2 className="text-2xl font-semibold mb-6">
        Congestion Settings
      </h2>


      <div className="space-y-4">

        <div>
          <label className="block mb-1">
            Max Orders
          </label>

          <input
            type="number"
            value={settings.max_orders}
            onChange={(e) =>
              setSettings({
                ...settings,
                max_orders: e.target.value
              })
            }
            className="border p-2 w-full"
          />
        </div>


        <div>
          <label className="block mb-1">
            Time Window (Minutes)
          </label>

          <input
            type="number"
            value={settings.time_window_minutes}
            onChange={(e) =>
              setSettings({
                ...settings,
                time_window_minutes: e.target.value
              })
            }
            className="border p-2 w-full"
          />
        </div>


        <button
          onClick={handleSave}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Save
        </button>

      </div>

    </div>
  );
}