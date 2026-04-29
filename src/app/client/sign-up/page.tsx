"use client";
import { registerUser } from "@/app/actions/auth";
import { useState } from "react";
export default function SignUp({
  isOpenUp,
  onClose,
}: {
  isOpenUp: boolean;
  onClose: () => void;
}) {
  if (!isOpenUp) return null;

  const [error, setError] = useState("");

  const clientAction = async (formData: FormData) => {
  const result = await registerUser(formData);
  if (result?.error) {
     setError(result.error);
  } else {
     window.location.href = "/dashboard";
  }
};

  return (
    <div
      className="fixed inset-0 pt-150 z-50 flex items-center justify-center backdrop-blur-3xl"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-[#1a1a1a] ring-3 ring-blue-400 p-8 rounded-2xl shadow-2xl "
        onClick={(e) => e.stopPropagation()}
      >
        <h2 className="text-2xl font-bold text-white mb-6">
          Зарегистрироваться
        </h2>
        {error && <p className="text-red-500">{error}</p>}

        <form action={clientAction} className="flex flex-col gap-4 ">
          <input
            type="name"
            placeholder="Введите имя пользователя"
            className="bg-[#2a2a2a] border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="email"
            placeholder="Введите почту"
            className="bg-[#2a2a2a] border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Введите пароль"
            className="bg-[#2a2a2a] border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Повторите ваш пароль пароль"
            className="bg-[#2a2a2a] border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500"
            required
          />
          <nav className="flex justify-center items-center">
            <input
              type="checkbox"
              className="w-3 h-3 border-blue-400 text-yellow-500"
              required
            />
            <li className="list-none p-2">
              <a
                className="text-white-400 hover:text-blue-500 text-lg"
                href="/"
              >
                Договор оферты{" "}
              </a>
              <a
                className="text-white-400 hover:text-blue-500 text-lg"
                href="/"
              >
                Условия пользования{" "}
              </a>
              <a
                className="text-white-400 hover:text-blue-500 text-lg"
                href="/"
              >
                Политика конфиденциальности
              </a>
            </li>
          </nav>

          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
            Sign Up
          </button>
        </form>

        <button
          onClick={onClose}
          className="mt-4 text-gray-400 hover:text-white text-sm w-full text-center"
        >
          Отмена
        </button>
      </div>
    </div>
  );
}
