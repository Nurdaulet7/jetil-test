import type { FC } from "react"
import styles from "../styles/Select.module.scss"

interface SelectErrorMessageProps {
  error?: string
  errorId: string
}

export const SelectErrorMessage: FC<SelectErrorMessageProps> = ({ error, errorId }) => {
  if (!error) return null

  return (
    <p id={errorId} className={styles.errorMessage}>
      {error}
    </p>
  )
}
