"use client";
import { loginUser } from "@/app/actions/auth";
import { useState } from "react";

export default function SignIn({
  isOpenIn,
  onClose,
}: {
  isOpenIn: boolean;
  onClose: () => void;
}) {
  if (!isOpenIn) return null;
  const [error, setError] = useState("");

  async function clientAction(formData: FormData) {
    const result = await loginUser(formData);

    // Если экшен вернул ошибку, выводим её
    if (result?.error) {
      setError(result.error);
    }
    // Если всё успешно, редирект произойдет автоматически внутри loginUser (через redirect)
    // Либо, если ты убрал redirect из экшена, можно сделать его здесь:
    else {
      window.location.href = "/dashboard";
    }
  }

  return (
    // Backdrop с размытием (backdrop-blur)
    <div
      className="fixed inset-0 pt-150 z-50 flex items-center justify-center drop-shadow-xl backdrop-blur-3xl"
      onClick={onClose} // Закрытие при клике на фон
    >
      {/* Само окно */}
      <div
        className="w-full max-w-md bg-[#1a1a1a] ring-3 ring-blue-400 p-8 rounded-2xl shadow-2xl "
        onClick={(e) => e.stopPropagation()} // Чтобы клик внутри формы не закрывал её
      >
        <h2 className="text-2xl font-bold text-white mb-6">Войти в аккаунт</h2>
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded">
            {error}
          </div>
        )}

        <form action={clientAction} className="flex flex-col gap-4">
          <input
            type="email"
            placeholder="Email"
            className="bg-[#2a2a2a] border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500"
            required
          />
          <input
            type="password"
            placeholder="Пароль"
            className="bg-[#2a2a2a] border border-gray-600 rounded-lg p-3 text-white focus:outline-none focus:border-blue-500"
            required
          />
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition">
            Sign In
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
