"use client";
import { useState } from "react";
import SignIn from "./client/sign-in/page";
import SignUp from "./client/sign-up/page";

export default function VpsStore() {
  const [isOpen, setIsOpen] = useState(false);
  const [isSignInOpen, setIsSignInOpen] = useState(false);
  const [isSignUpOpen, setIsSignUpOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans overflow-hidden  ">
      {/* Навигация */}
      <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-2 py-4 flex justify-between items-center">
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
                    <a href="products/vds_vps_host">Виртуальные сервера</a>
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
                  <button
                    onMouseEnter={() => setIsOpen(true)}
                    className="hover:text-blue-400 transition cursor-pointer px-3 py-2 text-sm font-medium"
                  >
                    Поддержка
                  </button>
                </div>
              </div>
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
      <header className="max-w-4xl mx-auto text-center py-20 px-6 pt-50">
        <h1 className="text-5xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 to-indigo-400 bg-clip-text text-transparent">
          Современный хостинг VPS/VDS
        </h1>
        <div className="pb-25 flex justify-center align-center">
          <nav className="bg-slate-900 shadow-xl  px-325 py-30">
            <p className="text-3xl font-bold  font-mono bg-gradient-to-r from-blue-100 to-indigo-200 bg-clip-text text-transparent w-125 pb-5">
              Wursd Mission
            </p>
            <p className="font-mono text-xl bg-gradient-to-r from-blue-200 to-indigo-300 bg-clip-text text-transparent  ">
              Новые и мощные по производительности сервера по лучшей цене,
              которые подойдут для задач любой сложности. Регулярно апгрейдим
              оборудование и обновляем тарифы виртуальных серверов.
            </p>
            <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-slate-800 pt-12 text-center md:text-left ">
              <div>
                <h4 className="font-bold text-lg mb-2">Локации</h4>
                <p className="text-sm text-blue-300">
                  Германия, Финляндия, Россия
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Оплата</h4>
                <p className="text-sm text-blue-300">Банковские карты, СБП</p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-2">Поддержка</h4>
                <p className="text-sm text-blue-300">
                  Среднее время ответа тикета — 30 минут.
                </p>
              </div>
            </div>
          </nav>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pb-24">
        {/* Футер-инфо */}

        <div className="h-100 flex flex-row items-center justify-center gap-25">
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
          <h1 className="hover:text-blue-400 transition">©2026 WURSDVDS Все права защищены.</h1>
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
