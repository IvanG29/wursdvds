"use server";
import db from "@prisma/client/index.js";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function loginUser(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // 1. Ищем пользователя
  const user = await db.user.findUnique({ where: { email } });
  if (!user) return { error: "Пользователь не найден" };

  // 2. Проверяем пароль
  const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
  if (!isPasswordValid) return { error: "Неверный пароль" };

  // 3. Здесь обычно создается сессия (например через NextAuth или куки)
  // Для простоты пока просто делаем редирект
  redirect("/dashboard");
}

export async function registerUser(formData: FormData) {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  // Хешируем пароль
  const hashedPassword = await bcrypt.hash(password, 10);

  try {
    const newUser = await db.name.create({
      data: {
        email: email,
        passwordHash: hashedPassword,
        balance: 0,
      },
    });
    return { success: true, user: newUser };
  } catch (error) {
    return { error: "Ошибка при регистрации" };
  }
}
