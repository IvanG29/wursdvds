"use client";

import { Home } from "./home";
import { MyServers } from "./myServers";
import { Support } from "./support";
import { ActiveServers } from "./activeServers";
import { AvailableServers } from "./availableServers";
import { ServerTraffics } from "./serverTraffics";
import { Statistics } from "./statistics";
import { Analytics } from "./analytics";
import Link from "next/link";
import { auth } from "@/auth"
import { redirect } from "next/navigation"

import React, { useState } from "react";
import {
  User,
  Settings,
  LogOut,
  Globe,
  LayoutDashboard,
  ChevronDown,
} from "lucide-react";

// Типизация для пользователя
interface UserData {
  name: string;
  role: string;
  avatar?: string;
}

export default async function Dashboard() {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");
  const session = await auth()

   if (!session) {
    redirect("/sign-in") // Если не вошел — отправляем на вход
  }

  const user: UserData = {
    name: "slyrxse",
    role: "Администратор",
  };

  return (
    <div className="min-h-screen bg-[#121212] text-gray-300 flex flex-col">
      <header className="h-16 bg-[#1a1a1a] border-b border-blue-500 drop-shadow-2xl/50 flex items-center justify-between px-6 sticky top-0 z-50">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">
              W
            </div>
            <span className="text-white font-bold text-lg tracking-tight">
              WursdVDS
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
            <a
              href=""
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <LayoutDashboard size={18} /> Панель управления
            </a>
            <Link
              href="/"
              className="flex items-center gap-2 hover:text-white transition-colors"
            >
              <Globe size={18} /> Главная
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-blue-500 uppercase tracking-widest">
              {user.role}
            </p>
          </div>

          <div className="relative">
            <button
              onClick={() => setIsProfileOpen(!isProfileOpen)}
              className="flex items-center gap-3 p-1.5 hover:bg-gray-800 rounded-xl transition-all border border-transparent hover:border-gray-700"
            >
              <div className="w-8 h-8 bg-gray-700 rounded-lg flex items-center justify-center border border-gray-600 text-gray-300">
                <User size={20} />
              </div>
              <span className="font-medium text-white text-sm">
                {user.name}
              </span>
              <ChevronDown
                size={16}
                className={`transition-transform ${isProfileOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isProfileOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setIsProfileOpen(false)}
                ></div>

                <div className="absolute right-0 mt-2 w-56 bg-[#1a1a1a] border border-blue-500 rounded-2xl shadow-2xl z-20 overflow-hidden py-2 animate-in fade-in zoom-in duration-150">
                  <div className="px-4 py-2 border-b border-blue-500 mb-2">
                    <p className="text-xs text-gray-500 uppercase font-bold">
                      Управление
                    </p>
                  </div>

                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm hover:bg-blue-500 transition-colors text-left">
                    <Settings size={16} /> Настройка профиля
                  </button>

                  <div className="h-[1px] bg-blue-500 my-1"></div>

                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-orange-400 hover:bg-orange-400/10 transition-colors text-left">
                    <LogOut size={16} /> Выйти везде
                  </button>

                  <button className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-500 hover:bg-red-500/10 transition-colors text-left font-semibold">
                    <LogOut size={16} /> Выйти
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <div className="flex flex-1 ">
        <aside className="w-64 bg-[#161616] border-r border-blue-500 hidden lg:block ">
          <div className="p-4">
            <Link href={"/dashboard"} onClick={() => setActiveTab("home")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Главная
              </div>
            </Link>
            <Link href={""} onClick={() => setActiveTab("servers")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Мои сервера, {session.user?.email}
              </div>
            </Link>

            <Link href={""} onClick={() => setActiveTab("support")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Поддержка
              </div>
            </Link>

            <span className="underline flex w-55 mt-10 border-b-1 border-blue-500 "></span>
            <Link href={""} onClick={() => setActiveTab("availableServers")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Доступные сервера
              </div>
            </Link>
            <Link href={""} onClick={() => setActiveTab("activeServers")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Активные сервера
              </div>
            </Link>
            <Link href={""} onClick={() => setActiveTab("statistics")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Статистика
              </div>
            </Link>
            <Link href={""} onClick={() => setActiveTab("serverTraffics")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Трафик по серверам
              </div>
            </Link>
            <Link href={""} onClick={() => setActiveTab("analytics")}>
              <div className="text-xl text-blue-500 hover:text-purple-700/70 cursor-pointer p-2">
                Аналитика
              </div>
            </Link>
          </div>
        </aside>

        <main className="flex-1 p-8 bg-[#121212]">
          <div className="max-w-6xl mx-auto">
            <div className="border-2 border-dashed border-blue-500 rounded-3xl h-full py-10 px-10 flex  text-gray-600">
              {activeTab === "home" && <Home />}
              {activeTab === "servers" && <MyServers />}
              {activeTab === "support" && <Support />}
              {activeTab === "availableServers" && <AvailableServers />}{" "}
              {activeTab === "activeServers" && <ActiveServers />}
              {activeTab === "serverTraffics" && <ServerTraffics />}
              {activeTab === "analytics" && <Analytics />}
              {activeTab === "statistics" && <Statistics />}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
