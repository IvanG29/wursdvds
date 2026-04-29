"use client";
import { useState } from "react";
import Link from "next/link";

const SERVERS = [
  {
    id: "one",
    name: "W-1",
    cpu: "1 vCPU",
    ram: "1 GB",
    ip: "1 IPv4",
    ssd: "40 GB NVMe",
    price: 550,
    popular: false,
  },
  {
    id: "improved",
    name: "W-improved",
    cpu: "2 vCPU",
    ram: "4 GB",
    ip: "1 IPv4",
    ssd: "60 GB NVMe",
    price: 999,
    popular: true,
  },
  {
    id: "best",
    name: "W-best",
    cpu: "8 vCPU",
    ram: "12 GB",
    ip: "1 IPv4",
    ssd: "120 GB NVMe",
    price: 2800,
    popular: false,
  },
];

export default function VpsStore() {
  const [selected, setSelected] = useState<string | null>(null);
  const [isOpen, setIsOpen] = useState(false);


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
                  {/* Кнопка открытия меню */}
                  <button 
                    onMouseEnter={() => setIsOpen(true)}
                    className="hover:text-blue-400 transition cursor-pointer px-3 py-2 text-sm font-medium"
                  >
                    Виртуальные сервера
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
                      href=""
                      className="hover:text-blue-500 text-sm"
                    >
                      Готовые сервера
                    </a>
                    <a
                      href="not_found/not_found_404.tsx"
                      className="hover:text-blue-500 text-sm"
                    >
                      
                      <p>

                      </p>
                    </a>
                    <a
                      href="not_found/not_found_404.tsx"
                      className="hover:text-blue-500 text-sm"
                    >
                      
                    </a>
                    {/* Добавьте остальные пункты как на скриншоте */}
                  </div>
                </div>
              )}
            </nav>

            <nav className="relative  ">
              <div className="max-w-7xl mx-auto px-4">
                <div className="">
                  <button
                    className="hover:text-blue-400 transition cursor-pointer px-3 py-2 text-sm font-medium"
                  >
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
                    className="hover:text-blue-400 transition cursor-pointer px-3 py-2 text-sm font-medium"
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
          <button className="bg-blue-600 hover:bg-blue-500 px-5 py-2 rounded-full text-sm font-medium transition">
            <a href="">Личный кабинет</a>
          </button>
        </div>
      </nav>

      {/* Hero-секция */}
      <header className="max-w-4xl mx-auto text-center py-20 px-6">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
          Аренда современных виртуальных VDS \ VPS серверов
        </h1>
        <p className="text-slate-400 p-4 text-lg">
          Готовые конфигурации для быстрого начала работы.
        </p>
        <p className="text-slate-400 p-3 text-lg">
          Быстрая активация за 2 минуты, NVMe диски и защита от DDoS атак
          включены по умолчанию.
        </p>
        <p className="text-slate-400 text-lg">
          При выборе тарифа учитывайте нагрузку вашего проекта. Чем мощнее
          сервер, тем стабильнее и быстрее работает сайт или сервис, размещённый
          на нём.
        </p>
      </header>

      {/* Сетка тарифов */}
      <main className="max-w-6xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVERS.map((server) => (
            <div
              key={server.id}
              className={`relative flex flex-col p-8 rounded-3xl border transition-all duration-300 ${
                server.popular
                  ? "border-blue-500 bg-slate-800/50 shadow-2xl shadow-blue-500/10 scale-105"
                  : "border-slate-800 bg-slate-800/30 hover:border-slate-700"
              }`}
            >
              {server.popular && (
                <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                  Популярный
                </span>
              )}

              <h3 className="text-2xl font-bold mb-2">{server.name}</h3>
              <div className="flex items-baseline gap-1 mb-8">
                <span className="text-4xl font-bold">{server.price}₽</span>
                <span className="text-slate-500">/мес</span>
              </div>

              <ul className="space-y-4 mb-10 flex-grow">
                <li className="flex items-center gap-3 text-slate-300">
                  <span className="text-blue-500">✔</span> {server.cpu}
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <span className="text-blue-500">✔</span> {server.ram} RAM
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <span className="text-blue-500">✔</span> {server.ip} IP
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <span className="text-blue-500">✔</span> {server.ssd}
                </li>
                <li className="flex items-center gap-3 text-slate-300">
                  <span className="text-blue-500">✔</span> 100 Мбит/с безлимит
                </li>
              </ul>

              <button
                onClick={() => setSelected(server.id)}
                className={`w-full py-4 rounded-xl font-bold transition ${
                  server.popular
                    ? "bg-blue-600 hover:bg-blue-500 text-white"
                    : "bg-slate-700 hover:bg-slate-600 text-slate-100"
                }`}
              >
                {selected === server.id ? "Выбрано" : "Заказать"}
              </button>
            </div>
          ))}
        </div>
        <div className="pt-8 flex justify-center align-center text-xl pb-5">
          <h1 className="font-serif">
            Серверы на базе процессоров Intel Xeon Scalable до 4.1 ГГц и AMD
            EPYC до 4.5 ГГц. Виртуализация KVM
          </h1>
        </div>
        <div className="flex justify-center align-center pb-75">
          <nav className="grid grid-cols-2">
            <a
              href="not_found/not_found_404.tsx"
              className="hover:text-blue-500 font-mono transition"
            >
              Подробнее о готовых тарифах
            </a>
            <a
              href="not_found/not_found_404.tsx"
              className="hover:text-blue-500 font-mono transition"
            >
              Как списываются деньги за услуги?
            </a>
          </nav>
        </div>
        
        <div className="h-100 flex flex-row items-start justify-between gap-25">
          <div className="flex justify-between items-center ">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold">
              W
            </div>
            <span className="text-xl font-bold tracking-tight p-5">
              WursdVDS
            </span>
          </div>

          <nav className=" p-5 flex-col flex justify-center ">
            <li className="list-none text-2xl mb-8"> VPS\VDS Сервера</li>

            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                VDS в Германии
              </a>
            </li>
            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                VDS в Финляднии
              </a>
            </li>
            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                VDS в России
              </a>
            </li>
            <a
              href="not_found/not_found_404.tsx"
              className="hover:text-blue-400 transition"
            >
              Готовые сервера
            </a>
            <a
              href="not_found/not_found_404.tsx"
              className="hover:text-blue-400 transition"
            >
              Виртуальные сервера
            </a>
            <a
              href="not_found/not_found_404.tsx"
              className="hover:text-blue-400 transition"
            >
              Выделенные сервера
            </a>
          </nav>
          <nav className="p-5 flex-col flex justify-center ">
            <li className="list-none text-2xl pb-8"> Клиентам</li>

            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                О компании
              </a>
            </li>
            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                Контакты
              </a>
            </li>
            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                Документы
              </a>
            </li>
            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                Отзывы
              </a>
            </li>
            <li className="list-none">
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                Программа лояльности
              </a>
            </li>
          </nav>
          <div className="p-5 flex-col flex justify-center">
            <nav className="">
              <li className="list-none text-2xl pb-8">Услуги</li>
              <a
                href="not_found/not_found_404.tsx"
                className="hover:text-blue-400 transition"
              >
                Тех. сопровождение
              </a>
            </nav>
            <nav className="pt-5">
              <li className="list-none text-2xl pb-8">Блог</li>
              <li className="list-none">
                <a
                  href="not_found/not_found_404.tsx"
                  className="hover:text-blue-400 transition"
                >
                  Новости
                </a>
              </li>
              <li className="list-none">
                <a
                  href="not_found/not_found_404.tsx"
                  className="hover:text-blue-400 transition"
                >
                  Статьи
                </a>
              </li>
            </nav>
            <nav className="pt-5">
              <li className="list-none text-2xl pb-8">Помощь</li>
              <li className="list-none">
                <a
                  href="not_found/not_found_404.tsx"
                  className="hover:text-blue-400 transition"
                >
                  База знаний
                </a>
              </li>
              <li className="list-none">
                <a
                  href="not_found/not_found_404.tsx"
                  className="hover:text-blue-400 transition"
                >
                  Служба поддержки
                </a>
              </li>
              <li className="list-none">
                <a
                  href="not_found/not_found_404.tsx"
                  className="hover:text-blue-400 transition"
                >
                  Автоплатёж
                </a>
              </li>
              <li className="list-none">
                <a
                  href="not_found/not_found_404.tsx#"
                  className="hover:text-blue-400 transition"
                >
                  Вакансии
                </a>
              </li>
            </nav>
          </div>
        </div>

        <div>
          <h1 className="hover:text-blue-400 transition">
            Доступно по всей России 24\7
          </h1>
          <a
            href="tel:+88000000000"
            className="hover:text-blue-400 transition text-xl"
          >
            8-962-205-5486
          </a>
        </div>
        <div className="flex flex-col-reverse divide-y-4 divide-y-reverse divide-blue-400 pt-20">
          <span></span>
          <span></span>
        </div>
        <div className="flex justify-between align-center pt-8">
          <h1 className="hover:text-blue-400 transition">
            ©2026 WURSDVDS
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
