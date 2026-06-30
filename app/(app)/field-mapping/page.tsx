"use client";
import dynamic from "next/dynamic";
import CropDistributionChart from "@/components/crop-distribution-chart";
const FieldMap = dynamic(() => import("@/components/field-map"), {
  ssr: false,
});

export default function FieldMappingPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-5xl font-bold text-white">Field Mapping</h1>

      <p className="text-slate-400">Draw farm boundaries and calculate area.</p>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-2xl font-bold">Farm Area</h2>

        <p className="mt-4 text-5xl font-bold">12.4 Acres</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Crop</h3>
          <p className="mt-3 text-3xl font-bold">Wheat</p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Soil Type</h3>
          <p className="mt-3 text-3xl font-bold">Loamy</p>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <h3 className="text-slate-400">Health Score</h3>
          <p className="mt-3 text-3xl font-bold text-green-400">92%</p>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="text-2xl font-bold">GPS Coordinates</h2>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <div>
            <p className="text-slate-400">Latitude</p>
            <p className="text-xl font-bold">28.6139</p>
          </div>

          <div>
            <p className="text-slate-400">Longitude</p>
            <p className="text-xl font-bold">77.2090</p>
          </div>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-4">
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <p className="text-slate-400">Total Plants</p>
          <h3 className="mt-2 text-3xl font-bold">12,450</h3>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <p className="text-slate-400">Healthy Plants</p>
          <h3 className="mt-2 text-3xl font-bold text-green-400">11,454</h3>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <p className="text-slate-400">Diseased Plants</p>
          <h3 className="mt-2 text-3xl font-bold text-red-400">996</h3>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
          <p className="text-slate-400">Irrigation Zones</p>
          <h3 className="mt-2 text-3xl font-bold text-blue-400">8</h3>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">Crop Distribution</h2>

        <CropDistributionChart />
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-6 text-2xl font-bold">Field Activity Timeline</h2>

        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-4">
            <div>
              <p className="font-semibold">🌱 Planting Completed</p>
              <p className="text-sm text-slate-400">
                Wheat planted across all zones
              </p>
            </div>
            <span className="text-green-400">01 Jun 2026</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-4">
            <div>
              <p className="font-semibold">💧 Irrigation Completed</p>
              <p className="text-sm text-slate-400">
                Zone A & Zone B irrigated
              </p>
            </div>
            <span className="text-blue-400">15 Jun 2026</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-4">
            <div>
              <p className="font-semibold">🌿 Fertilizer Applied</p>
              <p className="text-sm text-slate-400">
                Nitrogen fertilizer added
              </p>
            </div>
            <span className="text-yellow-400">18 Jun 2026</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-4">
            <div>
              <p className="font-semibold">🔍 Disease Scan</p>
              <p className="text-sm text-slate-400">
                No major disease detected
              </p>
            </div>
            <span className="text-green-400">20 Jun 2026</span>
          </div>

          <div className="flex items-center justify-between rounded-xl bg-slate-800/40 p-4">
            <div>
              <p className="font-semibold">🚜 Harvest Schedule</p>
              <p className="text-sm text-slate-400">Estimated harvest date</p>
            </div>
            <span className="text-orange-400">15 Oct 2026</span>
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">Satellite Insights</h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-slate-400">NDVI Score</p>

            <p className="mt-2 text-4xl font-bold text-green-400">0.82</p>
          </div>

          <div>
            <p className="text-slate-400">Vegetation Health</p>

            <p className="mt-2 text-4xl font-bold text-green-400">Excellent</p>
          </div>

          <div>
            <p className="text-slate-400">Risk Level</p>

            <p className="mt-2 text-4xl font-bold text-yellow-400">Low</p>
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">NDVI Health Index</h2>

        <div className="h-5 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full bg-green-500" style={{ width: "82%" }} />
        </div>

        <p className="mt-3 text-green-400">82% Crop Health</p>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">Weather Impact</h2>

        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <p className="text-slate-400">Rainfall</p>

            <p className="text-3xl font-bold">24 mm</p>
          </div>

          <div>
            <p className="text-slate-400">Temperature</p>

            <p className="text-3xl font-bold">38°C</p>
          </div>

          <div>
            <p className="text-slate-400">Soil Moisture</p>

            <p className="text-3xl font-bold text-blue-400">67%</p>
          </div>
        </div>
      </div>
      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <h2 className="mb-4 text-2xl font-bold">Farm Performance</h2>

        <ul className="space-y-3">
          <li>✅ Yield Prediction Accuracy: 92%</li>
          <li>✅ Irrigation Efficiency: 85%</li>
          <li>✅ Disease Detection Accuracy: 96%</li>
          <li>✅ Crop Health Score: 82%</li>
        </ul>
      </div>

      <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6">
        <FieldMap />
      </div>
    </div>
  );
}
