import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { Link } from "react-router-dom"

import { registerSchema, type RegisterFormValues } from "@shared/lib/validators/auth"
import { Input } from "@shared/ui/Input"
import { PasswordInput } from "@shared/ui/Input/ui/PasswordInput"
import { Button } from "@shared/ui/Button"
import { Checkbox } from "@shared/ui/Checkbox/ui/Checkbox"
import googleIconUrl from "@shared/assets/icons/google.svg"

import styles from "../styles/AuthForm.module.scss"

import UserIcon from "@shared/assets/icons/userIcon.svg?react"
import MailIcon from "@shared/assets/icons/mail.svg?react"

export default function RegisterForm() {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema), // без generic
    mode: "onTouched",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirm: "",
      agree: false,
    },
  })

  const onSubmit = (data: RegisterFormValues) => {
    // STEP 3: без API — просто лог
    console.log("register submit:", data)
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <h1 className={styles.title}>Регистрация</h1>

      <Input
        label="Имя"
        placeholder="Александр"
        required
        showAsterisk
        iconRight={<UserIcon />}
        size="lg"
        error={errors.firstName?.message}
        {...register("firstName")}
      />
      <Input
        label="Фамилия"
        placeholder="Иванов"
        required
        showAsterisk
        iconRight={<UserIcon />}
        size="lg"
        error={errors.lastName?.message}
        {...register("lastName")}
      />

      {/* Email */}
      <Input
        label="Email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        required
        showAsterisk
        iconRight={<MailIcon />}
        size="lg"
        error={errors.email?.message}
        {...register("email")}
      />

      {/* Пароль */}
      <PasswordInput
        label="Пароль"
        size="lg"
        required
        showAsterisk
        autoComplete="new-password"
        error={errors.password?.message}
        {...register("password")}
      />

      {/* Подтверждение пароля */}
      <PasswordInput
        label="Подтвердите пароль"
        size="lg"
        required
        showAsterisk
        autoComplete="new-password"
        error={errors.confirm?.message}
        {...register("confirm")}
      />

      {/* Согласие */}
      <Controller
        name="agree"
        control={control}
        render={({ field }) => (
          <>
            <Checkbox
              checked={!!field.value}
              onChange={(checked) => field.onChange(checked)}
              onBlur={field.onBlur}
              name={field.name}
              label={
                <span>
                  Я согласен с{" "}
                  <a href="/terms" className={styles.link}>
                    Условиями использования
                  </a>{" "}
                  и{" "}
                  <a href="/privacy" className={styles.link}>
                    Политикой конфиденциальности
                  </a>
                </span>
              }
            />
            {/* {errors.agree && (
              <p role="alert" aria-live="polite" className={styles.error}>
                {errors.agree.message as string}
              </p>
            )} */}
          </>
        )}
      />

      {/* Submit */}
      <Button size="lg" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
        Зарегистрироваться
      </Button>

      {/* Divider */}
      <div className={styles.divider} aria-hidden="true">
        Или
      </div>

      {/* OAuth placeholder */}
      <Button size="lg" type="button" visualStyle="outline" className={styles.googleButton}>
        <img src={googleIconUrl} alt="Google Icon" width={20} height={20} />
        Продолжить с Google
      </Button>

      {/* Footer */}
      <div className={styles.footerRow}>
        <span>Уже есть аккаунт?</span>
        <Link className={styles.link} to="/auth/login">
          Войти
        </Link>
      </div>
    </form>
  )
}
