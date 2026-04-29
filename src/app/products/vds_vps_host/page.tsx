"use client";
import { useState } from "react";
import SignIn from "../../client/sign-in/page";
import SignUp from "../../client/sign-up/page";
import Link from "next/link";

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
    id: 3,
    name: "W-2",
    price: 560,
    cpu: "2 vCPU AMD Ryzen 9 5950X",
    ram: "4 GB DDR4",
    ssd: "120 GB NVMe SSD",
    speed: "До 1 Gbit/s",
    category: "ryzen",
  },
  {
    id: 4,
    name: "W-3",
    price: 850,
    cpu: "4 vCPU AMD Ryzen 9 5950X",
    ram: "8 GB DDR4",
    ssd: "150 GB NVMe SSD",
    speed: "До 1 Gbit/s",
    category: "ryzen",
  },
  {
    id: 5,
    name: "W-4",
    price: 1340,
    cpu: "6 vCPU AMD Ryzen 9 5950X",
    ram: "16 GB DDR4",
    ssd: "200 GB NVMe SSD",
    speed: "До 1 Gbit/s",
    category: "ryzen",
  },
  {
    id: 6,
    name: "W-5",
    price: 1830,
    cpu: "8 vCPU AMD Ryzen 9 5950X",
    ram: "24 GB DDR4",
    ssd: "250 GB NVMe SSD",
    speed: "До 1 Gbit/s",
    category: "ryzen",
  },
  {
    id: 7,
    name: "W-6",
    price: 2380,
    cpu: "12 vCPU AMD Ryzen 9 5950X",
    ram: "32 GB DDR4",
    ssd: "300 GB NVMe SSD",
    speed: "До 1 Gbit/s",
    category: "ryzen",
  },
  {
    id: 8,
    name: "W-7",
    price: 3360,
    cpu: "16 vCPU AMD Ryzen 9 5950X",
    ram: "48 GB DDR4",
    ssd: "480 GB NVMe SSD",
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
    id: 11,
    name: "W-LOAD-2",
    price: 780,
    cpu: "2 vCPU AMD Ryzen 9 9950X",
    ram: "4 GB DDR4",
    ssd: "120 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "hi-load",
  },
  {
    id: 12,
    name: "W-LOAD-3",
    price: 1290,
    cpu: "4 vCPU AMD Ryzen 9 9950X",
    ram: "8 GB DDR4",
    ssd: "150 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "hi-load",
  },
  {
    id: 13,
    name: "W-LOAD-4",
    price: 2080,
    cpu: "6 vCPU AMD Ryzen 9 9950X",
    ram: "16 GB DDR4",
    ssd: "200 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "hi-load",
  },
  {
    id: 14,
    name: "W-LOAD-5",
    price: 2870,
    cpu: "8 vCPU AMD Ryzen 9 9950X",
    ram: "24 GB DDR4",
    ssd: "350 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "hi-load",
  },
  {
    id: 15,
    name: "W-LOAD-6",
    price: 3660,
    cpu: "10 vCPU AMD Ryzen 9 9950X",
    ram: "32 GB DDR4",
    ssd: "300 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "hi-load",
  },
  {
    id: 16,
    name: "W-LOAD-7",
    price: 5040,
    cpu: "12 vCPU AMD Ryzen 9 9950X",
    ram: "48 GB DDR4",
    ssd: "400 GB NVMe SSD",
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
    id: 18,
    name: "W-STORAGE-2",
    price: 2100,
    cpu: "2 vCPU AMD Ryzen 7 3700X",
    ram: "4 GB DDR4",
    ssd: "4TB Enterprise HDD",
    speed: "До 800 Bbit/s",
    category: "storage",
  },
  {
    id: 19,
    name: "W-STORAGE-3",
    price: 4200,
    cpu: "4 vCPU AMD Ryzen 7 3700X",
    ram: "8 GB DDR4",
    ssd: "8TB Enterprise HDD",
    speed: "До 800 Bbit/s",
    category: "storage",
  },
  {
    id: 20,
    name: "W-STORAGE-4",
    price: 8400,
    cpu: "6 vCPU AMD Ryzen 7 3700X",
    ram: "12 GB DDR4",
    ssd: "12TB Enterprise HDD",
    speed: "До 800 Bbit/s",
    category: "storage",
  },
  {
    id: 21,
    name: "W-STORAGE-5",
    price: 10500,
    cpu: "12 vCPU AMD Ryzen 7 3700X",
    ram: "16 GB DDR4",
    ssd: "16TB Enterprise HDD",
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
  {
    id: 23,
    name: "W-LC-2",
    price: 280,
    cpu: "2 vCPU AMD Intel Xeon",
    ram: "4 GB DDR4",
    ssd: "60 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "low-cost",
  },
  {
    id: 24,
    name: "W-LC-3",
    price: 480,
    cpu: "4 vCPU AMD Intel Xeon",
    ram: "8 GB DDR4",
    ssd: "80 GB NVMe SSD",
    speed: "До 10Gbit/s",
    category: "low-cost",
  },
  {
    id: 25,
    name: "W-LC-4",
    price: 760,
    cpu: "6 vCPU AMD Intel Xeon",
    ram: "16 GB DDR4",
    ssd: "100 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "low-cost",
  },
  {
    id: 26,
    name: "W-LC-5",
    price: 1040,
    cpu: "8 vCPU AMD Intel Xeon",
    ram: "24 GB DDR4",
    ssd: "120 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "low-cost",
  },
  {
    id: 27,
    name: "W-LC-6",
    price: 1420,
    cpu: "12 vCPU AMD Intel Xeon",
    ram: "32 GB DDR4",
    ssd: "150 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "low-cost",
  },
  {
    id: 28,
    name: "W-LC-7",
    price: 2000,
    cpu: "16 vCPU AMD Intel Xeon",
    ram: "48 GB DDR4",
    ssd: "200 GB NVMe SSD",
    speed: "До 10 Gbit/s",
    category: "low-cost",
  },
  // Добавьте остальные тарифы по аналогии
];

const CATEGORIES = [
  { id: "all", label: "Все" },
  { id: "promo", label: "PROMO" },
  { id: "ryzen", label: "AMD RYZEN" },
  { id: "low-cost", label: "LOW-COST" },
  { id: "hi-load", label: "HI-LOAD" },
  { id: "storage", label: "STORAGE" },
];

export default function VpsStore() {
  const [selected, setSelected] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("all");

  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  const filteredTariffs =
    activeTab === "all"
      ? TARIFFS
      : TARIFFS.filter((t) => t.category === activeTab);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans">
      {/* Навигация */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">
              W
            </div>
            <span className="text-xl font-bold tracking-tight">
              <a href="/">WursdVDS</a>{" "}
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-slate-400">
            <nav className="relative  ">
              <div className="max-w-7xl mx-auto px-4">
                <div className="">
                  <button
                    onMouseEnter={() => setIsOpen(true)}
                    className="hover:text-blue-400 transition px-3 py-2 text-sm font-medium"
                  >
                    <a href="vds_vps_host">Виртуальные сервера</a>
                  </button>
                </div>
              </div>
            </nav>

            <nav className="relative  ">
              <div className="max-w-7xl mx-auto px-4">
                <div className="">
                  <button className="hover:text-blue-400 transition cursor-pointer px-3 py-2 text-sm font-medium">
                    Выделенные сервера
                  </button>
                </div>
              </div>
            </nav>
            <nav className="relative  ">
              <div className="max-w-7xl mx-auto px-4">
                <div className="">
                  {/* Кнопка открытия меню */}
                  <button
                    onMouseEnter={() => setIsOpen(true)}
                    className="hover:text-blue-400 transition px-3 py-2 text-sm font-medium"
                  >
                    Поддержка
                  </button>
                </div>
              </div>

              {/* Само выпадающее меню */}
              {isOpen && (
                <div
                  onMouseLeave={() => setIsOpen(false)}
                  className="absolute left-0 w-full bg-blue shadow-lg border-t "
                >
                  <div className="max-w-xl mx-auto py-6 grid grid-cols-1 gap-y-4 ">
                    <a
                      href="not_found/not_found_404.tsx"
                      className="hover:text-blue-500 text-sm"
                    >
                      404
                    </a>
                    {/* Добавьте остальные пункты как на скриншоте */}
                  </div>
                </div>
              )}
            </nav>
          </div>
          <div className="flex gap-4">
            <button
              onClick={() => setIsSignInOpen(true)}
              className="px-6 py-2 cursor-pointer bg-blue-600 text-white rounded-full font-medium hover:bg-blue-700 transition"
            >
              Sign in
            </button>
            <SignIn
              isOpenIn={isSignInOpen}
              onClose={() => setIsSignInOpen(false)}
            />
            <button
              onClick={() => setIsSignUpOpen(true)}
              className="px-6 py-2 cursor-pointer bg-transparent border border-gray-500 text-white rounded-full font-medium hover:bg-white/10 transition"
            >
              Sign up
            </button>
            <SignUp
              isOpenUp={isSignUpOpen}
              onClose={() => setIsSignUpOpen(false)}
            />
          </div>
        </div>
      </nav>

      {/* Hero-секция */}
      <header className="max-w-4xl mx-auto text-center py-20 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Аренда современных виртуальных VDS \ VPS серверов
        </h1>

        <p className="text-slate-400 p-3 text-lg">
          Быстрая активация за 2 минуты, NVMe диски и защита от DDoS атак
          включены по умолчанию.
        </p>
      </header>

      {/* Сетка тарифов */}
      <main className="max-w-6xl mx-auto px-6 pb-24">
        <div className="pb-12 shadow-xl bg-slate-900 text-white p-8 font-sans">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-center text-gray-400 mb-8">
              Выберите тот тариф, который подходит именно вам.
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

            {/* Сетка тарифов */}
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

                  {/* Характеристики */}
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

                  <button className="w-full cursor-pointer py-3 bg-zinc-800 hover:bg-zinc-700 rounded-lg text-sm font-medium transition-colors">
                    Перейти к покупке
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="h-175 pt-75 flex flex-row items-center justify-center gap-25">
          <div className="flex justify-between items-center ">
            <div className="w-10 h-10 text-2xl bg-blue-600 rounded-lg flex items-center justify-center font-bold">
              W
            </div>
            <span className="text-3xl font-bold tracking-tight p-5">
              WursdVDS
            </span>
          </div>
          <nav>
            <li className="list-none text-xl text-blue-600 hover:text-blue-400 transition">
              <a href="/">Discord сервер</a>
            </li>
            <li className="list-none text-xl text-blue-600 hover:text-blue-400 transition">
              <a href="/">Telegram канал</a>
            </li>
            <li className="list-none text-xl text-blue-600 hover:text-blue-400 transition">
              <a href="/">Группа вк</a>
            </li>
          </nav>
        </div>
        <div>
          <h1></h1>
        </div>
        <div className="flex flex-col-reverse divide-y-3 divide-y-reverse divide-blue-500 pt-20">
          <span></span>
          <span></span>
        </div>
        <div className="flex justify-between align-center pt-8">
          <h1 className="hover:text-blue-400 transition">
            ©2026 WURSDVDS Все права защищены.
          </h1>
          <li className="list-none">
            <a
              href="not_found/not_found_404.tsx"
              className="hover:text-blue-400 transition"
            >
              Политика конфиденциальности
            </a>
          </li>
        </div>
      </main>
    </div>
  );
}
