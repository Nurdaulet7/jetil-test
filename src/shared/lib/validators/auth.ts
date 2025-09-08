import { z } from "zod"

export const NAME_MIN = 2
export const NAME_MAX = 50
export const PASSWORD_MIN = 8
export const PASSWORD_MAX = 72
export const EMAIL_MAX = 254

const normalize = (v: string) => v.trim().replace(/\s+/g, " ")

// Email
const emailField = z
  .string()
  .min(1, "Введите email") // обязательно
  .max(EMAIL_MAX, "Слишком длинный email")
  .transform(normalize)
  .pipe(z.email("Неверный формат email"))

// Имя/Фамилия
const nameField = z
  .string()
  .min(1, "Поле обязательно")
  .transform(normalize)
  .pipe(
    z
      .string()
      .min(NAME_MIN, `Минимум ${NAME_MIN} символов`)
      .max(NAME_MAX, `Максимум ${NAME_MAX} символов`),
  )

// Пароль
const passwordField = z
  .string()
  .min(1, "Введите пароль")
  .max(PASSWORD_MAX, `Максимум ${PASSWORD_MAX} символов`)
  .refine((v) => /\S/.test(v), "Пароль не может состоять только из пробелов")
  .refine((v) => v.trim().length >= PASSWORD_MIN, `Минимум ${PASSWORD_MIN} символов`)

// =========================
// Login
export const loginSchema = z
  .object({
    email: emailField,
    password: passwordField,
    remember: z.boolean(),
  })
  .strict()
export type LoginFormValues = z.infer<typeof loginSchema>

// =========================
// Register
export const registerSchema = z
  .object({
    firstName: nameField,
    lastName: nameField,
    email: emailField,
    password: passwordField,
    confirm: z.string().min(1, "Подтвердите пароль"),
    agree: z
      .boolean()
      .refine((v) => v === true, { message: "Требуется согласие с условиями", path: ["agree"] }),
  })
  .strict()
  .refine((data) => data.password === data.confirm, {
    message: "Пароли не совпадают",
    path: ["confirm"],
  })
export type RegisterFormValues = z.infer<typeof registerSchema>

// =========================
// Forgot
export const forgotSchema = z
  .object({
    email: emailField,
  })
  .strict()
export type ForgotFormValues = z.infer<typeof forgotSchema>
