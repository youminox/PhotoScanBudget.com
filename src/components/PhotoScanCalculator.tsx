"use client";

import { useMemo, useState } from "react";
import AmazonButton from "./AmazonButton";
import { CATALOG } from "@/lib/amazon";
import { openChat } from "@/lib/chat-constants";

interface ScannerPreset {
  id: string;
  label: string;
  price: number;
  resale: number;
  photosPerHour: number;
  note: string;
}

interface ServicePreset {
  id: string;
  label: string;
  perPhoto: number;
  shipping: number;
}

const SCANNER_PRESETS: ScannerPreset[] = [
  {
    id: "fastfoto",
    label: "Auto-Feed (Epson FastFoto FF-680W)",
    price: 599,
    resale: 380,
    photosPerHour: 900,
    note: "~900 prints/hr · Best for 1,500+ loose photos",
  },
  {
    id: "plustek",
    label: "Fast Compact (Plustek ePhoto Z300)",
    price: 199,
    resale: 95,
    photosPerHour: 450,
    note: "~450 prints/hr · Best budget fast feeder",
  },
  {
    id: "flatbed",
    label: "CCD Flatbed (Epson Perfection V600)",
    price: 329,
    resale: 190,
    photosPerHour: 95,
    note: "~95 prints/hr · Best for fragile prints & slides",
  },
  {
    id: "entry",
    label: "Slim Flatbed (Canon LiDE 400)",
    price: 99,
    resale: 35,
    photosPerHour: 70,
    note: "~70 prints/hr · Best under $100 for small batches",
  },
];

const SERVICE_PRESETS: ServicePreset[] = [
  { id: "avg", label: "Typical US Mail-In Service ($0.38/photo)", perPhoto: 0.38, shipping: 34 },
  { id: "scancafe", label: "ScanCafe / Boutique ($0.49/photo)", perPhoto: 0.49, shipping: 39 },
  { id: "capture", label: "Capture / iMemories ($0.35/photo)", perPhoto: 0.35, shipping: 29 },
  { id: "legacybox", label: "Legacybox Bundle Avg ($0.55/photo)", perPhoto: 0.55, shipping: 35 },
];

export default function PhotoScanCalculator() {
  const [photoCount, setPhotoCount] = useState(2500);
  const [scannerPresetId, setScannerPresetId] = useState("fastfoto");
  const [scannerPrice, setScannerPrice] = useState(599);
  const [resaleValue, setResaleValue] = useState(380);
  const [includeResale, setIncludeResale] = useState(false);
  const [photosPerHour, setPhotosPerHour] = useState(900);

  const [servicePresetId, setServicePresetId] = useState("avg");
  const [perPhotoFee, setPerPhotoFee] = useState(0.38);
  const [shippingCost, setShippingCost] = useState(34);
  const [hourlyTimeValue, setHourlyTimeValue] = useState(20);

  const handleScannerPreset = (id: string) => {
    setScannerPresetId(id);
    const found = SCANNER_PRESETS.find((p) => p.id === id);
    if (found) {
      setScannerPrice(found.price);
      setResaleValue(found.resale);
      setPhotosPerHour(found.photosPerHour);
    }
  };

  const handleServicePreset = (id: string) => {
    setServicePresetId(id);
    const found = SERVICE_PRESETS.find((p) => p.id === id);
    if (found) {
      setPerPhotoFee(found.perPhoto);
      setShippingCost(found.shipping);
    }
  };

  const calc = useMemo(() => {
    const netHardwareCost = Math.max(
      0,
      scannerPrice - (includeResale ? resaleValue : 0)
    );
    const diyHours = photoCount / Math.max(10, photosPerHour);
    const timeCost = diyHours * hourlyTimeValue;
    const diyTotalCost = netHardwareCost + timeCost;
    const serviceTotalCost = photoCount * perPhotoFee + shippingCost;

    const savings = serviceTotalCost - diyTotalCost;
    const diyTimeCostPerPhoto = hourlyTimeValue / Math.max(10, photosPerHour);
    const marginalDiff = perPhotoFee - diyTimeCostPerPhoto;

    let breakEvenPhotos: number | null = null;
    if (marginalDiff > 0.001) {
      breakEvenPhotos = Math.max(
        1,
        Math.ceil((netHardwareCost - shippingCost) / marginalDiff)
      );
    }

    const diyWins = savings > 0;
    const maxBar = Math.max(diyTotalCost, serviceTotalCost, 1);

    const recommendedProduct =
      photoCount >= 1800
        ? CATALOG.EPSON_FASTFOTO_FF680W
        : photoCount >= 600
        ? CATALOG.PLUSTEK_EPHOTO_Z300
        : CATALOG.CANON_LIDE_400;

    return {
      netHardwareCost,
      diyHours,
      timeCost,
      diyTotalCost,
      serviceTotalCost,
      savings,
      breakEvenPhotos,
      diyWins,
      diyPct: Math.min(100, Math.round((diyTotalCost / maxBar) * 100)),
      servicePct: Math.min(100, Math.round((serviceTotalCost / maxBar) * 100)),
      recommendedProduct,
    };
  }, [
    photoCount,
    scannerPrice,
    resaleValue,
    includeResale,
    photosPerHour,
    perPhotoFee,
    shippingCost,
    hourlyTimeValue,
  ]);

  return (
    <section
      id="calculator"
      aria-label="DIY Photo Scanner vs Scanning Service Break-Even Calculator"
      className="rounded-3xl border border-[#e5dfd3] bg-white p-5 sm:p-8 shadow-lg"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#f2eee6] pb-4">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#fdf1eb] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#c85a2b]">
            Interactive Break-Even Calculator
          </span>
          <h2 className="mt-2 font-display text-2xl font-bold text-[#171a1c] sm:text-3xl">
            Buy a Photo Scanner vs. Hire a Scanning Service
          </h2>
          <p className="mt-1 text-sm text-[#52595f]">
            Adjust your print count, equipment cost, per-photo service fee, shipping, and hourly time value to see your exact break-even threshold.
          </p>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-5 lg:col-span-7">
          {/* Photo count */}
          <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-4">
            <div className="flex items-center justify-between gap-3">
              <label
                htmlFor="photo-count"
                className="text-sm font-bold text-[#171a1c]"
              >
                1. Printed Photos to Digitize
              </label>
              <div className="flex items-center gap-2">
                <input
                  id="photo-count-num"
                  type="number"
                  min={100}
                  max={30000}
                  step={100}
                  value={photoCount}
                  onChange={(e) =>
                    setPhotoCount(Math.max(50, Number(e.target.value) || 50))
                  }
                  className="w-24 rounded-lg border border-[#d6cfc2] bg-white px-2.5 py-1 text-right text-sm font-bold text-[#173a2c]"
                />
                <span className="text-xs font-medium text-[#52595f]">prints</span>
              </div>
            </div>
            <input
              id="photo-count"
              type="range"
              min={100}
              max={15000}
              step={100}
              value={Math.min(15000, photoCount)}
              onChange={(e) => setPhotoCount(Number(e.target.value))}
              className="mt-3 w-full accent-[#173a2c] cursor-pointer"
            />
            <div className="mt-1 flex justify-between text-[11px] text-[#6d747a]">
              <span>100</span>
              <span>2,500 (typical family)</span>
              <span>7,500</span>
              <span>15,000+</span>
            </div>
          </div>

          {/* DIY Scanner Settings */}
          <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-4 space-y-4">
            <div>
              <label
                htmlFor="scanner-preset"
                className="block text-sm font-bold text-[#171a1c]"
              >
                2. Home Scanner Option
              </label>
              <select
                id="scanner-preset"
                value={scannerPresetId}
                onChange={(e) => handleScannerPreset(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-white px-3 py-2 text-sm font-medium text-[#171a1c]"
              >
                {SCANNER_PRESETS.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.label} — ${p.price}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-[#52595f]">
                  Scanner Price ($)
                </label>
                <input
                  type="number"
                  min={40}
                  max={2500}
                  value={scannerPrice}
                  onChange={(e) => setScannerPrice(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1 w-full rounded-lg border border-[#d6cfc2] bg-white px-2.5 py-1.5 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#52595f]">
                  Speed (photos/hr)
                </label>
                <input
                  type="number"
                  min={20}
                  max={2500}
                  value={photosPerHour}
                  onChange={(e) => setPhotosPerHour(Math.max(10, Number(e.target.value) || 10))}
                  className="mt-1 w-full rounded-lg border border-[#d6cfc2] bg-white px-2.5 py-1.5 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#52595f]">
                  Your Time ($/hr)
                </label>
                <input
                  type="number"
                  min={0}
                  max={150}
                  value={hourlyTimeValue}
                  onChange={(e) => setHourlyTimeValue(Math.max(0, Number(e.target.value) || 0))}
                  className="mt-1 w-full rounded-lg border border-[#d6cfc2] bg-white px-2.5 py-1.5 text-sm font-semibold"
                />
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs font-medium text-[#171a1c] cursor-pointer">
              <input
                type="checkbox"
                checked={includeResale}
                onChange={(e) => setIncludeResale(e.target.checked)}
                className="h-4 w-4 rounded accent-[#173a2c]"
              />
              <span>
                Resell scanner after project (est.{" "}
                <strong>${resaleValue}</strong> recovered)
              </span>
            </label>
          </div>

          {/* Service Settings */}
          <div className="rounded-2xl border border-[#e5dfd3] bg-[#faf8f4] p-4 space-y-4">
            <div>
              <label
                htmlFor="service-preset"
                className="block text-sm font-bold text-[#171a1c]"
              >
                3. Photo Scanning Service Benchmark
              </label>
              <select
                id="service-preset"
                value={servicePresetId}
                onChange={(e) => handleServicePreset(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-[#d6cfc2] bg-white px-3 py-2 text-sm font-medium text-[#171a1c]"
              >
                {SERVICE_PRESETS.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-[#52595f]">
                  Service Rate ($ / photo)
                </label>
                <input
                  type="number"
                  min={0.05}
                  max={2.5}
                  step={0.01}
                  value={perPhotoFee}
                  onChange={(e) =>
                    setPerPhotoFee(Math.max(0.01, Number(e.target.value) || 0.01))
                  }
                  className="mt-1 w-full rounded-lg border border-[#d6cfc2] bg-white px-2.5 py-1.5 text-sm font-semibold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#52595f]">
                  Round-Trip Insured Shipping ($)
                </label>
                <input
                  type="number"
                  min={0}
                  max={300}
                  value={shippingCost}
                  onChange={(e) =>
                    setShippingCost(Math.max(0, Number(e.target.value) || 0))
                  }
                  className="mt-1 w-full rounded-lg border border-[#d6cfc2] bg-white px-2.5 py-1.5 text-sm font-semibold"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Output Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#d6cfc2] bg-[#142e24] p-6 text-white lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9cb0a6]">
                Break-Even Verdict
              </span>
              <span
                className={`rounded-full px-3 py-0.5 text-xs font-bold ${
                  calc.diyWins
                    ? "bg-emerald-400/20 text-emerald-200"
                    : "bg-amber-400/20 text-amber-200"
                }`}
              >
                {calc.diyWins ? "DIY Scanner Wins" : "Service Wins"}
              </span>
            </div>

            <div className="mt-4">
              <p className="text-xs text-[#c6d1cb]">
                {calc.diyWins
                  ? "Estimated net savings by scanning at home:"
                  : "Estimated savings by mailing to a service:"}
              </p>
              <p className="mt-1 font-display text-4xl font-bold tracking-tight text-white">
                ${Math.abs(Math.round(calc.savings)).toLocaleString("en-US")}
              </p>
            </div>

            <div className="mt-5 space-y-3 rounded-xl bg-[#0e221a] p-4 text-sm">
              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>DIY Home Scanning ({calc.diyHours.toFixed(1)} hrs)</span>
                  <span>${Math.round(calc.diyTotalCost).toLocaleString("en-US")}</span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#1f4234]">
                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all duration-300"
                    style={{ width: `${calc.diyPct}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#9cb0a6]">
                  ${Math.round(calc.netHardwareCost)} net gear + ${Math.round(calc.timeCost)} time value
                </p>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold">
                  <span>Mail-In Scanning Service</span>
                  <span>
                    ${Math.round(calc.serviceTotalCost).toLocaleString("en-US")}
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#1f4234]">
                  <div
                    className="h-full rounded-full bg-[#e37d51] transition-all duration-300"
                    style={{ width: `${calc.servicePct}%` }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-[#9cb0a6]">
                  {photoCount.toLocaleString("en-US")} × ${perPhotoFee.toFixed(2)} + ${shippingCost} shipping
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[#264d3d] bg-[#19382b] p-3.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9cb0a6]">
                Exact Break-Even Threshold
              </p>
              <p className="mt-1 text-base font-bold text-white">
                {calc.breakEvenPhotos
                  ? `${calc.breakEvenPhotos.toLocaleString("en-US")} printed photos`
                  : "Time cost exceeds service rate at this speed"}
              </p>
              <p className="mt-0.5 text-xs text-[#c6d1cb]">
                {calc.breakEvenPhotos
                  ? `Above ${calc.breakEvenPhotos.toLocaleString("en-US")} prints, owning this scanner costs less than outsourcing.`
                  : "Switch to a faster auto-feed scanner or lower hourly rate to beat the service."}
              </p>
            </div>
          </div>

          <div className="mt-6 space-y-2.5 border-t border-[#264d3d] pt-4">
            <p className="text-xs font-semibold text-[#c6d1cb]">
              Best-fit Amazon pick for {photoCount.toLocaleString("en-US")} prints:
            </p>
            <p className="text-sm font-bold text-white">
              {calc.recommendedProduct.title}
            </p>
            <AmazonButton
              queryUS={calc.recommendedProduct.queryUS}
              queryES={calc.recommendedProduct.queryES}
              asinUS={calc.recommendedProduct.asinUS}
              asinES={calc.recommendedProduct.asinES}
              label="View Recommended Scanner"
              className="w-full"
            />
            <button
              type="button"
              onClick={() =>
                openChat(
                  `I have ${photoCount} printed photos. Should I buy the ${calc.recommendedProduct.title} or use a scanning service?`
                )
              }
              className="w-full rounded-xl border border-[#3a6b57] px-4 py-2 text-xs font-semibold text-[#e8e4da] transition hover:bg-[#1f4234] cursor-pointer"
            >
              Ask AI Advisor About This Result
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
