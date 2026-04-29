"use client";
import { useState } from "react";

const TARIFFS = [
  {
    id: 1,
    name: "W-PROMO",
    price: 119,
    cpu: "1 vCPU AMD Ryzen 9 5950X",
    ram: "2 GB DDR4",
    ssd: "50 GB NVMe SSD",
    speed: "До 100 Mbit/s",
    category: "promo",
  },
  {
    id: 2,
    name: "W-1",
    price: 340,
    cpu: "1 vCPU AMD Ryzen 9 5950X",
    ram: "2 GB DDR4",
    ssd: "80 GB NVMe SSD",
    speed: "До 1 Gbit/s",
    category: "ryzen",
  },
  {
    id: 10,
    name: "W-LOAD-1",
    price: 450,
    cpu: "1 vCPU AMD Ryzen 9 9950X",
    ram: "2 GB DDR5",
    ssd: "80 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "hi-load",
  },
  {
    id: 17,
    name: "W-STORAGE-1",
    price: 1050,
    cpu: "1 vCPU AMD Ryzen 7 3700X",
    ram: "2 GB DDR4",
    ssd: "2TB Enterprise HDD",
    speed: "До 800 Bbit/s",
    category: "storage",
  },
  {
    id: 22,
    name: "W-LC-1",
    price: 189,
    cpu: "1 vCPU AMD Intel Xeon",
    ram: "2 GB DDR4",
    ssd: "40 GB NVMe SSD",
    speed: "До 5 Gbit/s",
    category: "low-cost",
  },
];

const CATEGORIES = [
  { id: "all", label: "Все" },
  { id: "promo", label: "PROMO" },
  { id: "ryzen", label: "AMD RYZEN" },
  { id: "low-cost", label: "LOW-COST" },
  { id: "hi-load", label: "HI-LOAD" },
  { id: "storage", label: "STORAGE" },
];

export const MyServers = () => {
  const [activeTab, setActiveTab] = useState("all");
  const filteredTariffs =
    activeTab === "all"
      ? TARIFFS
      : TARIFFS.filter((t) => t.category === activeTab);

  return (
    <div className=" bg-gradient-to-r from-blue-500 to-blue-800 text-white p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-center text-gray-400 mb-8">
          Ваши активные тарифы
        </h1>

        {/* Навигация (Фильтры) */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-6 py-2 rounded-md transition-all border border-transparent ${
                activeTab === cat.id
                  ? "bg-zinc-800 border-zinc-600 text-white cursor-pointer"
                  : "hover:text-blue-500 font-mono transition cursor-pointer"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTariffs.map((tariff) => (
            <div
              key={tariff.id}
              className="bg-[#151515] border border-zinc-800 rounded-xl p-6 hover:border-blue-400/50 transition-colors group"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="text-xl font-bold tracking-tight">
                  {tariff.name}
                </h3>
                <div className="w-2 h-2 bg-blue-600 rounded-full shadow-[0_0_8px_rgba(239,68,68,0.8)]">
                  <img src="./images/country-germany" alt="" />
                </div>
              </div>

              <div className="text-2xl font-bold mb-6">
                {tariff.price}₽{" "}
                <span className="text-sm text-gray-500 font-normal">
                  / мес.
                </span>
              </div>

              <div className="space-y-4 text-sm mb-8">
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold">
                    Процессор
                  </p>
                  <p className="hover:text-blue-500 font-mono transition">
                    {tariff.cpu}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold">
                    Оперативная память
                  </p>
                  <p className="hover:text-blue-500 font-mono transition">
                    {tariff.ram}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold">
                    Скорость сети
                  </p>
                  <p className="hover:text-blue-500 font-mono transition">
                    {tariff.speed}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400 uppercase text-[10px] font-bold">
                    Хранилище
                  </p>
                  <p className="hover:text-blue-500 font-mono transition">
                    {tariff.ssd}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
