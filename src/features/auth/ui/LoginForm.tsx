// import { useState } from "react"
import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router-dom"

import { loginSchema, type LoginFormValues } from "@shared/lib/validators/auth"
import { Input } from "@shared/ui/Input"
import { PasswordInput } from "@shared/ui/Input/ui/PasswordInput"
import { Button } from "@shared/ui/Button"
import { Checkbox } from "@shared/ui/Checkbox/ui/Checkbox"
import googleIconUrl from "@shared/assets/icons/google.svg"

import styles from "../styles/AuthForm.module.scss"

export default function LoginForm() {
  //   const [showPassword, setShowPassword] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema), // без дженериков
    mode: "onTouched",
    defaultValues: {
      email: "",
      password: "",
      remember: true, // дефолт — тут, а не в схеме
    },
  })

  const onSubmit = (data: LoginFormValues) => {
    // STEP 3: без API — просто лог
    console.log("login submit:", data)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1 className={styles.title}>Войти в ваш аккаунт</h1>

      {/* Email */}
      <div>
        <Input
          label="Email"
          type="email"
          placeholder="you@example.com"
          autoComplete="email"
          required
          showAsterisk
          size="lg"
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      {/* Password */}
      <div className={styles.passwordField}>
        <PasswordInput
          label="Пароль"
          size="lg"
          required={true}
          showAsterisk={true}
          error={errors.password?.message}
          autoComplete="current-password"
          {...register("password")}
        />
      </div>

      {/* Remember + Forgot */}
      <div className={styles.row}>
        <Controller
          name="remember"
          control={control}
          render={({ field }) => (
            <Checkbox
              label="Запомнить меня"
              checked={!!field.value}
              onChange={(checked) => field.onChange(checked)}
              onBlur={field.onBlur}
              name={field.name}
            />
          )}
        />
        <Link className={styles.link} to="/auth/forgot">
          Забыли пароль?
        </Link>
      </div>

      {/* Submit */}
      <Button size="lg" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        Войти
      </Button>

      {/* Divider */}
      <div className={styles.divider} aria-hidden="true">
        Или
      </div>

      {/* OAuth placeholder */}
      <Button size="lg" type="button" visualStyle="outline" className={styles.googleButton}>
        <img src={googleIconUrl} alt="Google Icon" width={20} height={20} />
        Войти через Google
      </Button>

      {/* Footer */}
      <div className={styles.footerRow}>
        <span>Нет аккаунта?</span>
        <Link className={styles.link} to="/auth/register">
          Зарегистрироваться
        </Link>
      </div>
    </form>
  )
}
